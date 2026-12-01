"""Transporte local de la conexión de Taller. No importa módulos CAD."""
import hmac
import json
import queue
import secrets
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PUERTO = 49321
ORIGEN = "https://jimmy-jdr.github.io"

class Trabajo:
    def __init__(self, datos):
        self.datos = datos
        self.fin = threading.Event()
        self.resultado = None

class Local(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, puerto=PUERTO):
        self.clave = secrets.token_urlsafe(18)
        self.cola = queue.Queue(maxsize=1)
        self.activo = threading.Event()
        self.activo.set()
        super().__init__(("127.0.0.1", puerto), Peticion)

class Peticion(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def setup(self):
        super().setup()
        self.connection.settimeout(8)

    def permitido(self):
        return (self.path == "/placa" and self.headers.get("Origin") == ORIGEN and
                self.headers.get("Host") == "127.0.0.1:"+str(self.server.server_port))

    def responder(self, estado, contenido):
        datos = json.dumps(contenido, ensure_ascii=False).encode("utf-8")
        self.send_response(estado)
        if self.permitido():
            self.send_header("Access-Control-Allow-Origin", ORIGEN)
            self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(datos)))
        self.end_headers()
        self.wfile.write(datos)

    def do_OPTIONS(self):
        self.responder(200 if self.permitido() else 403, {})

    def do_POST(self):
        if not self.permitido():
            return self.responder(403, {"error":"Origen o destino incorrecto."})
        esperado = ("Bearer "+self.server.clave).encode()
        if not hmac.compare_digest(self.headers.get("Authorization","").encode(), esperado):
            return self.responder(401, {"error":"El código no coincide. Copia el código de la sesión de FreeCAD."})
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if not 0 < n <= 100000 or self.headers.get_content_type() != "application/json":
                raise ValueError()
            datos = json.loads(self.rfile.read(n))
            if not isinstance(datos, dict):
                raise ValueError()
        except (ValueError, RecursionError):
            return self.responder(400, {"error":"El diseño debe ser un JSON válido de hasta 100 kB."})
        tarea = Trabajo(datos)
        try:
            self.server.cola.put_nowait(tarea)
        except queue.Full:
            return self.responder(409, {"error":"FreeCAD está ocupado."})
        while self.server.activo.is_set():
            if tarea.fin.wait(.2):
                return self.responder(*tarea.resultado)
        self.responder(503, {"error":"Conexión finalizada."})
