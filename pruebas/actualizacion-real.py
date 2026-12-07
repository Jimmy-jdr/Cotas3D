"""Sirve dos ediciones de la PWA en un mismo origen local para ensayar el relevo de caché."""
from argparse import ArgumentParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
from pathlib import Path
from urllib.parse import urlsplit

nueva = Path(__file__).resolve().parents[1]
parser = ArgumentParser(description=__doc__)
parser.add_argument("anterior", type=Path, help="Carpeta con el index.html de la edición 1.2.1 a 1.3.7")
anterior = parser.parse_args().anterior.resolve()
if not (anterior / "package.json").is_file() or json.loads((anterior / "package.json").read_bytes()).get("version") not in ("1.2.1","1.2.2","1.2.3","1.2.4","1.2.5","1.3.0","1.3.1","1.3.2","1.3.3","1.3.4","1.3.5","1.3.6","1.3.7"):
    parser.error("Indica la carpeta que contiene el index.html y el package.json de Cotas3D 1.2.1 a 1.3.7.")


class Ensayo(BaseHTTPRequestHandler):
    def do_GET(self):
        ruta = urlsplit(self.path).path
        if ruta == "/":
            return self.responder((nueva / "pruebas/actualizacion-real.html").read_bytes(), "text/html; charset=utf-8")
        if ruta in ("/mode/actual", "/mode/rota", "/mode/siguiente", "/mode/offline"):
            self.server.edicion = ruta.split("/")[-1]
            return self.responder(b"ok", "text/plain")
        if not ruta.startswith("/Cotas3D/"):
            return self.send_error(404)
        edicion = self.server.edicion
        base = anterior if edicion == "old" else nueva
        relativo = ruta[len("/Cotas3D/"):] or "index.html"
        archivo = (base / relativo).resolve()
        if base not in archivo.parents or not archivo.is_file():
            return self.send_error(404)
        if edicion == "offline" or (edicion == "rota" and relativo == "docs/manual.pdf"):
            return self.send_error(503, "Corte de red de prueba")
        datos = archivo.read_bytes()
        if relativo == "service-worker.js" and edicion in ("rota", "siguiente"):
            datos = datos.replace(b"1.4.0-", b"1.4.0-siguiente-")
        self.responder(datos, mimetypes.guess_type(archivo.name)[0] or "application/octet-stream")

    def responder(self, datos, tipo):
        self.send_response(200)
        self.send_header("Content-Type", tipo)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(datos)))
        self.end_headers()
        try:
            self.wfile.write(datos)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, *_):
        pass


with ThreadingHTTPServer(("127.0.0.1", 0), Ensayo) as servidor:
    servidor.edicion = "old"
    print(f"Abre http://127.0.0.1:{servidor.server_port}/ en tu navegador. Ctrl+C para terminar.", flush=True)
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass
