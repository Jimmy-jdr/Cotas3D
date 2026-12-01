"""Prueba las peticiones HTTP completas sobre streams de memoria, sin FreeCAD."""
import io
import json
import queue
import sys
import threading
from pathlib import Path
from types import SimpleNamespace
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'complementos/freecad/Cotas3D'))
from cotas3d_fc.servidor import ORIGEN, PUERTO, Peticion

def procesar(metodo='POST',origen=ORIGEN,host=None,clave='prueba',body=b'{"id":"placa"}', ruta='/placa'):
    cabecera = (f'{metodo} {ruta} HTTP/1.1\r\nHost: {host or "127.0.0.1:"+str(PUERTO)}\r\n'
        f'Origin: {origen}\r\nAuthorization: Bearer {clave}\r\nContent-Type: application/json\r\n'
        f'Content-Length: {len(body)}\r\n\r\n').encode()
    class Handler(Peticion):
        def setup(self):
            self.rfile=io.BytesIO(cabecera+body)
            self.wfile=io.BytesIO()
        def finish(self):
            self.respuesta=self.wfile.getvalue()
    class Cola(queue.Queue):
        def put_nowait(self,t):
            assert t.datos=={'id':'placa'}
            t.resultado=200,{'documento':'Placa'}
            t.fin.set()
    activo=threading.Event()
    activo.set()
    server=SimpleNamespace(clave='prueba',server_port=PUERTO,activo=activo,cola=Cola())
    return Handler(None,('127.0.0.1',1),server).respuesta
assert b'200 OK' in procesar() and b'Placa' in procesar()
assert b'Access-Control-Allow-Origin: '+ORIGEN.encode() in procesar('OPTIONS')
assert b'401 Unauthorized' in procesar(clave='otro')
assert b'403 Forbidden' in procesar(host='otro.example')
assert b'403 Forbidden' in procesar(ruta='/otro')
assert b'Access-Control-Allow-Origin:' not in procesar(origen='https://otro.example')
assert b'400 Bad Request' in procesar(body=b'x')
assert b'400 Bad Request' in procesar(body=b'x'*100001)
print('HTTP: envío, preflight, autenticación, origen, destino, ruta, formato y tamaño comprobados sobre streams.')
