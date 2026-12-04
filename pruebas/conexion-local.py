"""Transporte real por loopback y lógica de sesión con un documento CAD simulado."""
import json, sys, threading
from http.client import HTTPConnection
from pathlib import Path
from types import ModuleType, SimpleNamespace
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'complementos/freecad/Cotas3D'))
from cotas3d_fc.contrato import leer, volumen
from cotas3d_fc.servidor import Local, ORIGEN

class Placa:
    Label="Placa de prueba"
    def __init__(self,v):
        self.v=v.copy()
        self.Parametros=SimpleNamespace(getCellFromAlias=lambda key:"B3",set=self.set)
        self.recompute()
    def set(self,celda,val):
        self.v["pitch"]=float(val.split()[0])
    def openTransaction(self,nombre):
        self.prev=self.v.copy()
    def commitTransaction(self): pass
    def abortTransaction(self):self.v=self.prev
    def recompute(self):
        v=self.v
        self.Cuerpo=SimpleNamespace(Shape=SimpleNamespace(Volume=volumen("placa",v),BoundBox=SimpleNamespace(
            XLength=v["cols"]*v["pitch"],YLength=v["rows"]*v["pitch"],ZLength=v["height"])))

        self.Cuerpo.Shape.optimalBoundingBox=lambda triangular:self.Cuerpo.Shape.BoundBox

docs={}
def importar(path):
    assert not docs
    docs['unico']=Placa(leer(path)[1])
    return docs['unico']
def verificar(doc,tipo,v):
    if v['pitch']==19:raise ValueError('Fallo de regeneración simulado.')
    return doc.Cuerpo.Shape.Volume

modelo=SimpleNamespace(importar=importar,verificar=verificar,valores_actuales=lambda doc,t:doc.v.copy())
vista=SimpleNamespace(viewAxonometric=lambda:None,fitAll=lambda:None)
with patch.dict(sys.modules,{'FreeCAD':SimpleNamespace(listDocuments=lambda:docs),
  'FreeCADGui':SimpleNamespace(activeDocument=lambda:SimpleNamespace(activeView=lambda:vista)),
  'PySide':SimpleNamespace(QtCore=None,QtWidgets=None),'cotas3d_fc.modelo':modelo}):
    from cotas3d_fc.conexion import Sesion

server=Local(0)
t=threading.Thread(target=server.serve_forever,daemon=True)
t.start()
sesion=Sesion.__new__(Sesion)
sesion.doc=None
sesion.servidor=server
base=json.loads((ROOT/'ejemplos/intercambio/placa.json').read_text())
def enviar(paso):
    base['values']['pitch']=paso
    conn=HTTPConnection('127.0.0.1',server.server_port,timeout=5)
    conn.request('POST','/placa',json.dumps(base),{'Origin':ORIGEN,'Authorization':'Bearer '+server.clave,'Content-Type':'application/json'})
    r=conn.getresponse()
    status,datos=r.status,json.load(r)
    conn.close()
    return status,datos
from concurrent.futures import ThreadPoolExecutor
import time
try:
    with ThreadPoolExecutor(max_workers=1) as pool:
        for paso,estado,medidas in [(15,200,[45,30,4]),(20,200,[60,40,4]),(19,422,None),(15,200,[45,30,4])]:
            job=pool.submit(enviar,paso)
            while not job.done():
                sesion.atender()
                time.sleep(.005)
            status,datos=job.result()
            assert status==estado,(status,datos)
            if estado==200:assert datos['dimensiones']==medidas and datos['paso']==paso and datos['volumen']>0
            else:assert sesion.doc.v['pitch']==20
    assert len(docs)==1
finally:
    server.activo.clear()
    server.shutdown()
    server.server_close()
print('Loopback real: importación, edición del mismo documento simulado, medición, reversión y segundo envío correctos.')
