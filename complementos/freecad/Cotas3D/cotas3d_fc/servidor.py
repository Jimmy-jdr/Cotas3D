"""Transporte local de la conexión de Taller. No importa módulos CAD."""
from cotas3d_catalogo import EDITABLES, REQUIEREN_NODE
from .node import detectar
from .preferencias import recordado
import hmac
import json
import queue
import secrets
import threading
import time
import hashlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PUERTO = 49321
# Las dos direcciones de Cotas3D: la actual y la de siempre, que se conserva para quien no haya cambiado.
ORIGENES = ("https://cotas3d.jaimakes.com", "https://jimmy-jdr.github.io")
ORIGEN = ORIGENES[0]

class Trabajo:
    def __init__(self, datos):
        self.datos = datos
        self.fin = threading.Event()
        self.resultado = None

class Local(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, puerto=PUERTO):
        self.clave = secrets.token_urlsafe(18)
        self.lectura = None
        self.edicion = None
        self.cola = queue.Queue(maxsize=1)
        self.activo = threading.Event()
        self.activo.set()
        self.ultimo_contacto = (0.0, None)
        super().__init__(("127.0.0.1", puerto), Peticion)

class Peticion(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def setup(self):
        super().setup()
        self.connection.settimeout(8)

    def permitido(self):
        return (self.path in ("/solido", "/placa", "/estado", "/contrato", "/emparejar") and self.headers.get("Origin") in ORIGENES and
                self.headers.get("Host") == "127.0.0.1:"+str(self.server.server_port))

    def responder(self, estado, contenido):
        contenido = {"protocolo":"1.0",**contenido}
        datos = json.dumps(contenido, ensure_ascii=False).encode("utf-8")
        self.send_response(estado)
        if self.permitido():
            self.send_header("Access-Control-Allow-Origin", self.headers.get("Origin"))
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(datos)))
        self.end_headers()
        self.wfile.write(datos)

    def do_OPTIONS(self):
        self.responder(200 if self.permitido() else 403, {})

    def do_GET(self):
        if self.path == "/consulta":
            host = "127.0.0.1:" + str(self.server.server_port)
            clave = self.server.lectura
            if (self.headers.get("Host") != host or self.headers.get("Origin") is not None
                    or not clave or not self.autorizada(clave)):
                return self.responder(403, {"error":"Activa las consultas IA en FreeCAD."})
            return self.encolar(None)
        if self.path != "/estado" or not self.permitido():
            return self.responder(403, {"error":"Origen o destino incorrecto."})
        if not self.taller_autorizado():
            return self.responder(401, {"error":"Introduce el código de la sesión actual."})
        estado = detectar()
        token = self.credencial()
        perfil = hashlib.sha256(token.encode("ascii")).hexdigest() if token.startswith("p1_") else None
        self.server.ultimo_contacto = (time.monotonic(), perfil)
        disponibles = [p for p in EDITABLES if estado["ok"] or p not in REQUIEREN_NODE]
        self.responder(200, {"conexion":"activa","version":"1.4.0","parametricas":disponibles,
                             "requieren_node":list(REQUIEREN_NODE),"node_ok":estado["ok"],
                             "node_version":estado["version"],"envio_solidos":True,"emparejamiento":True,"cotas_termica":True,"ventilacion":True,"medidas_grandes":True,"pestanas":True,"avellanado_doble":True})

    def autorizada(self, clave):
        return hmac.compare_digest(self.headers.get("Authorization", "").encode(), ("Bearer "+clave).encode())

    def credencial(self):
        valor=self.headers.get("Authorization","")
        return valor[7:] if valor.startswith("Bearer ") else ""

    def taller_autorizado(self):
        return self.autorizada(self.server.clave) or recordado(self.credencial())

    def do_POST(self):
        if self.path == "/orden":
            if self.headers.get("Origin") is not None or self.headers.get("Host")!="127.0.0.1:"+str(self.server.server_port):
                return self.responder(403,{"error":"sin_conexion","mensaje":"Acceso reservado al cliente local."})
            clave=self.server.edicion
        else:
            if self.path not in ("/placa","/contrato","/solido","/emparejar") or not self.permitido():
                return self.responder(403, {"error":"Origen o destino incorrecto."})
            clave=self.credencial()
        if self.path=="/orden":
            autorizado=bool(clave) and self.autorizada(clave)
        elif self.path=="/emparejar":
            autorizado=self.autorizada(self.server.clave)
        else:
            autorizado=self.taller_autorizado()
        if not autorizado:
            return self.responder(401,{"error":"sin_conexion","mensaje":"Introduce el código vigente o autoriza la edición IA."})
        if self.path == "/solido":
            try:
                n = int(self.headers.get("Content-Length", "0"))
                if not 0 < n <= 64 * 1024 * 1024 or self.headers.get_content_type() != "application/step":
                    raise ValueError()
                datos = self.rfile.read(n)
                if len(datos) != n or not datos.lstrip().startswith(b"ISO-10303-21;"):
                    raise ValueError()
            except ValueError:
                return self.responder(400, {"error":"Se requiere un sólido STEP válido de hasta 64 MB."})
            return self.encolar(datos, clave)
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if not 0 < n <= 100000 or self.headers.get_content_type() != "application/json":
                raise ValueError()
            datos = json.loads(self.rfile.read(n))
            if not isinstance(datos, dict):
                raise ValueError()
        except (ValueError, RecursionError):
            return self.responder(400, {"error":"El diseño debe ser un JSON válido de hasta 100 kB."})
        return self.encolar(datos,clave)

    def encolar(self, datos, clave=None):
        tarea = Trabajo(datos)
        tarea.ruta = self.path
        tarea.permiso = clave
        try:
            self.server.cola.put_nowait(tarea)
        except queue.Full:
            return self.responder(409, {"error":"FreeCAD está ocupado."})
        while self.server.activo.is_set():
            if tarea.fin.wait(.2):
                return self.responder(*tarea.resultado)
        self.responder(503, {"error":"Conexión finalizada."})
