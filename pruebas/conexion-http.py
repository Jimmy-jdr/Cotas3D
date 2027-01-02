"""Prueba las peticiones HTTP completas sobre streams de memoria, sin FreeCAD."""
import io
import json
import queue
import sys
import threading
from pathlib import Path
from types import SimpleNamespace
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'complementos/freecad/Cotas3D'))
from cotas3d_fc.servidor import ORIGEN, ORIGENES, PUERTO, Peticion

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
# Las dos direcciones publicadas conectan, y cada una recibe su propio permiso. Las parecidas, no.
assert set(ORIGENES)=={'https://cotas3d.jaimakes.com','https://jimmy-jdr.github.io'}
for origen in ORIGENES:
    for respuesta in (procesar(origen=origen),procesar('OPTIONS',origen=origen),procesar('GET',ruta='/estado',origen=origen)):
        cabeceras=respuesta.split(b'\r\n\r\n')[0].split(b'\r\n')
        assert b'200 OK' in cabeceras[0],respuesta
        assert [c for c in cabeceras if c.startswith(b'Access-Control-Allow-Origin:')]==[b'Access-Control-Allow-Origin: '+origen.encode()],cabeceras
        assert b'Vary: Origin' in cabeceras
for origen in ('https://cotas3d.jaimakes.com.otro.example','http://cotas3d.jaimakes.com','https://jaimakes.com','https://radioenlace.jaimakes.com','null'):
    for respuesta in (procesar(origen=origen),procesar('OPTIONS',origen=origen)):
        assert b'403 Forbidden' in respuesta and b'Access-Control-Allow-Origin' not in respuesta,(origen,respuesta)
print('HTTP: envío, preflight, autenticación, origen, destino, ruta, formato y tamaño comprobados sobre streams.')

from unittest.mock import patch
for disponible in (False,True):
    version="v22.1.0" if disponible else None
    with patch("cotas3d_fc.servidor.detectar",return_value=dict(ok=disponible,version=version)):
        raw=procesar("GET",ruta="/estado")
        estado=json.loads(raw.split(b"\r\n\r\n")[1])
        assert estado["node_ok"] is disponible and estado["node_version"]==version
        assert len(set(estado["parametricas"]))==20 and "libre" in estado["parametricas"] and estado["requieren_node"]==[]
print("Estado autenticado: 19 plantillas y «Pieza nueva», con Node y sin él.")

# Una sesión de Taller puede solicitar un alta. Una credencial persistente
# funciona en Taller, pero no da permiso para dar de alta perfiles adicionales.
with patch("cotas3d_fc.servidor.recordado",side_effect=lambda s:s=="perfil-valido"):
    assert b"200 OK" in procesar("GET",ruta="/estado",clave="perfil-valido")
    assert b"200 OK" in procesar(clave="perfil-valido")
    assert b"401 Unauthorized" in procesar(ruta="/emparejar",clave="perfil-valido")
    assert b"200 OK" in procesar(ruta="/emparejar",clave="prueba")
    assert b"403 Forbidden" in procesar(ruta="/emparejar",origen="https://otro.example")
print("Las autorizaciones de navegador se mantienen separadas del alta de perfiles.")
