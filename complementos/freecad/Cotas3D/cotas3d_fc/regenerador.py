"""Regeneración por contrato con el motor publicado del Taller, sin macros."""
from .medicion import envolvente, valida
import os
import json
import hashlib
from .node import detectar
import subprocess
import tempfile
from functools import lru_cache
from pathlib import Path
from cotas3d_catalogo import ErrorOrden

MOTOR = Path(__file__).resolve().parents[1] / "motor" / "generar.mjs"

def calcular(tipo, valores):
    return generar(tipo,json.dumps(valores,sort_keys=True,ensure_ascii=False))

@lru_cache(maxsize=4)
def generar(tipo, contenido):
    estado = detectar()
    if not estado["ok"]:
        raise ErrorOrden("regeneracion_fallida",estado["detalle"])
    node = estado["ruta"]
    valores=json.loads(contenido)
    diseno=dict(schema=1,units="mm",templateRevision=1,id=tipo,values=valores,plate="X1 / P1",bed=[256,256,256],rotation=0,tolerance=.2,nozzle=.4,layer=.2,material="PLA")
    if tipo=="carcasa":diseno["placements"]=json.loads(valores.pop("Distribucion"))
    with tempfile.TemporaryDirectory() as carpeta:
        ruta=Path(carpeta)
        proceso=subprocess.run([node,str(MOTOR)],input=json.dumps(diseno),encoding="utf-8",cwd=ruta,capture_output=True,timeout=140,creationflags=subprocess.CREATE_NO_WINDOW if os.name=="nt" else 0)
        if proceso.returncode:
            detalle=proceso.stderr.strip().splitlines()
            raise ErrorOrden("regla_incumplida",detalle[-1] if detalle else "El motor no pudo construir la pieza.")
        return json.loads((ruta/"medidas.json").read_text(encoding="utf-8")),(ruta/"pieza.step").read_bytes()

class ModeloContrato:
    """Objeto persistente. El enlace a la hoja activa el recálculo de FreeCAD."""
    def execute(self,obj):
        import Part
        from .modelo import valores_actuales
        valores=valores_actuales(obj.Document,obj.PlantillaCotas3D,recalcular=False)
        _,step=calcular(obj.PlantillaCotas3D,valores)
        with tempfile.TemporaryDirectory() as carpeta:
            archivo=Path(carpeta)/"modelo.step"
            archivo.write_bytes(step)
            forma=Part.read(str(archivo))
        verificar(forma,obj.PlantillaCotas3D,valores)
        obj.Shape=forma
        obj.HuellaContrato=huella(valores)

def huella(v):
    return hashlib.sha256(json.dumps(v,sort_keys=True,ensure_ascii=False).encode()).hexdigest()

def verificar(forma,tipo,v):
    if forma.isNull() or not valida(forma):raise ValueError("El B-rep regenerado es inválido.")
    referencia,_=calcular(tipo,v)
    disponibles=list(forma.Solids)
    if len(disponibles)!=len(referencia):raise ValueError("Número de sólidos incorrecto.")
    cuerpos=[]
    for p in referencia:
        encontrado=None
        for indice,s in enumerate(disponibles):
            b=envolvente(s)
            limites=[b.XMin,b.YMin,b.ZMin,b.XMax,b.YMax,b.ZMax]
            if max(abs(x-y) for x,y in zip(limites,sum(p["boundsMm"],[])))<=.01 and abs(s.Volume-p["volumeMm3"])<=max(.01,p["volumeMm3"]*1e-5):
                encontrado=indice
                break
        if encontrado is None:raise ValueError("Medidas fuera de tolerancia en "+p["name"])
        disponibles.pop(encontrado)
        cuerpos.append({"nombre":p["name"],"envolvente_mm":[b.XLength,b.YLength,b.ZLength],"volumen_mm3":s.Volume})
    b=envolvente(forma)
    return {"solidos":len(cuerpos),"envolvente_mm":[b.XLength,b.YLength,b.ZLength],"volumen_mm3":forma.Volume,"cuerpos":cuerpos}
