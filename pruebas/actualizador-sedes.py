"""Cadena completa del actualizador con las dos direcciones de Cotas3D: la actual y la de siempre, que se queda en la versión puente.
Dos servidores locales hacen de dirección nueva y antigua. El de la nueva rechaza, como Cloudflare, el nombre con el que se presenta Python.
Uso: python3 pruebas/actualizador-sedes.py   (sin red; necesita el historial de Git para el actualizador 1.4.0 publicado)"""
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import hashlib,io,json,os,subprocess,sys,tempfile,threading,zipfile

raiz=Path(__file__).resolve().parents[1]
NUEVA="https://cotas3d.jaimakes.com/descargas/"
ANTIGUA="https://jimmy-jdr.github.io/Cotas3D/descargas/"
git=subprocess.run(["git","-C",str(raiz),"show","aba7149:complementos/actualizador/actualizar.py"],capture_output=True)
if git.returncode:
    print("Omitida: falta en el historial el actualizador 1.4.0 publicado.");sys.exit(77)
version=json.loads((raiz/"package.json").read_text(encoding="utf-8"))["version"]
banco=(raiz/"descargas"/f"Cotas3D-FreeCAD-{version}.zip").read_bytes()

def con_version(v):
    """El banco publicado, con otro número de versión."""
    salida=io.BytesIO()
    with zipfile.ZipFile(io.BytesIO(banco)) as a,zipfile.ZipFile(salida,"w",zipfile.ZIP_STORED) as b:
        for i in a.infolist():
            datos=a.read(i)
            if i.filename=="Cotas3D/package.xml":
                marca=f"<version>{version}</version>".encode();assert datos.count(marca)==1;datos=datos.replace(marca,f"<version>{v}</version>".encode())
            b.writestr(i,datos)
    return salida.getvalue()

sitios={"antigua":{},"nueva":{}};pedidos=[];caida=set()
def servidor(nombre):
    class Peticion(BaseHTTPRequestHandler):
        def log_message(self,*a):pass
        def do_GET(self):
            archivo=self.path.rsplit("/",1)[1];datos=sitios[nombre].get(archivo);estado=200 if datos else 404
            if nombre in caida: estado,datos=503,None
            elif nombre=="nueva" and self.headers.get("User-Agent","").startswith("Python-urllib"): estado,datos=403,None
            pedidos.append((nombre,archivo,estado))
            self.send_response(estado);self.send_header("Content-Length",str(len(datos or b"")));self.end_headers();self.wfile.write(datos or b"")
    s=ThreadingHTTPServer(("127.0.0.1",0),Peticion);threading.Thread(target=s.serve_forever,daemon=True).start()
    return f"http://127.0.0.1:{s.server_port}/descargas/"
local={NUEVA:servidor("nueva"),ANTIGUA:servidor("antigua")}

def adaptar(codigo,direcciones):
    for d in direcciones:
        assert codigo.count(d.encode())==1,"Se esperaba una vez "+d
        codigo=codigo.replace(d.encode(),local[d].encode())
    compile(codigo,"actualizar.py","exec");return codigo
publicado140=adaptar(git.stdout,[ANTIGUA])
actual=adaptar((raiz/"complementos/actualizador/actualizar.py").read_bytes(),[NUEVA,ANTIGUA])

def publicar(sitio,v,actualizador=actual):
    zip_banco=con_version(v);paquete=io.BytesIO()
    with zipfile.ZipFile(paquete,"w") as z:z.writestr("actualizador/actualizar.py",actualizador)
    manifiesto=dict(version=v,sha256=hashlib.sha256(zip_banco).hexdigest(),actualizador=hashlib.sha256(actualizador).hexdigest())
    sitios[sitio]={"cotas3d-estable.json":json.dumps(manifiesto).encode(),f"Cotas3D-FreeCAD-{v}.zip":zip_banco,"Cotas3D-Actualizador-escritorio.zip":paquete.getvalue()}

class Equipo:
    """Un ordenador del aula con su actualizador y un perfil de FreeCAD vacío."""
    def __init__(self,h,actualizador):
        self.h=h;self.archivo=Path(h)/"Documentos/Cotas3D-Actualizador/actualizar.py";self.archivo.parent.mkdir(parents=True);self.archivo.write_bytes(actualizador)
        self.mod=Path(h)/"perfil/Mod";self.mod.mkdir(parents=True)
        self.claude=Path(h)/"claude_desktop_config.json";self.claude.write_text('{"mcpServers":{}}')
    def pasar(self):
        pedidos.clear();h=self.h
        entorno={k:v for k,v in os.environ.items() if k!="COTAS3D_AUTOACTUALIZADO" and "proxy" not in k.lower()}
        r=subprocess.run([sys.executable,"-B",str(self.archivo),"--perfil",str(self.mod.parent),"--claude",str(self.claude)],cwd=h,capture_output=True,text=True,
                         env={**entorno,"HOME":h,"USERPROFILE":h,"APPDATA":h,"LOCALAPPDATA":h})
        marca=self.mod/"Cotas3D/publicacion-cotas3d.json"
        self.version=json.loads(marca.read_text(encoding="utf-8"))["version"] if marca.exists() else None
        self.texto=r.stdout+r.stderr;self.bien=r.returncode==0;self.renovado=self.archivo.read_bytes()==actual
        return self
    def comprobar(self,v,sitios_usados):
        assert self.bien and self.version==v and self.renovado,(self.version,self.renovado,pedidos,self.texto)
        assert {s for s,_,e in pedidos if e==200}==set(sitios_usados),(pedidos,self.texto)

# 1. Equipo con el actualizador de la 1.4.0: se renueva y pone la versión puente desde la dirección de siempre.
with tempfile.TemporaryDirectory() as h:
    publicar("antigua","1.5.0");aula=Equipo(h,publicado140);aula.pasar().comprobar("1.5.0",["antigua"])
    # 2. La versión siguiente solo está en la dirección nueva, y la encuentra.
    publicar("nueva","1.5.1");aula.pasar().comprobar("1.5.1",["nueva"])
    # 3. Dirección nueva caída: consulta la de siempre y no baja de versión.
    caida.add("nueva");aula.pasar().comprobar("1.5.1",["antigua"]);assert "versión posterior" in aula.texto;caida.clear()
    # 4. Una página que no es el manifiesto (un filtro de la red, por ejemplo) tampoco lo detiene.
    bueno=dict(sitios["nueva"]);sitios["nueva"]["cotas3d-estable.json"]=b"<!doctype html><title>Acceso restringido</title>"
    aula.pasar().comprobar("1.5.1",["nueva","antigua"]);sitios["nueva"]=bueno

# 5. Equipo que llega meses después con el actualizador de la 1.4.0: salta directamente a la última versión.
with tempfile.TemporaryDirectory() as h:
    Equipo(h,publicado140).pasar().comprobar("1.5.1",["antigua","nueva"])

# 6. Un actualizador anterior, que no sabe renovarse, pone la versión puente, que ya conecta con la dirección nueva.
with tempfile.TemporaryDirectory() as h:
    sin_renovar=publicado140.replace(b'if os.environ.get("COTAS3D_AUTOACTUALIZADO") or',b"if True or");assert sin_renovar!=publicado140
    viejo=Equipo(h,sin_renovar).pasar();assert viejo.bien and viejo.version=="1.5.0" and {s for s,_,_ in pedidos}=={"antigua"},(viejo.version,pedidos,viejo.texto)

# 7. El banco de una dirección nunca se mezcla con el manifiesto de la otra, aunque la primera falle a mitad.
with tempfile.TemporaryDirectory() as h:
    roto=dict(sitios["nueva"]);del sitios["nueva"]["Cotas3D-FreeCAD-1.5.1.zip"]
    mitad=Equipo(h,actual).pasar();assert not mitad.bien and mitad.version is None and {s for s,_,_ in pedidos}=={"nueva"},(mitad.version,pedidos,mitad.texto);sitios["nueva"]=roto
print("Actualizador con dos direcciones: puente, versión siguiente, dirección caída o filtrada, equipos atrasados y descargas sin mezclar.")
