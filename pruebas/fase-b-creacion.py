"""Entrada real del adaptador; solo la construcción y medición CAD usan dobles."""
import json,sys,tempfile
from pathlib import Path
from unittest.mock import patch
from types import SimpleNamespace as NS
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"complementos/freecad/Cotas3D"))
from cotas3d_fc.contrato import leer
docs={}
def importar(ruta,compartida=False):
    tipo,v=leer(ruta)
    assert tipo=="placa" or compartida
    doc=NS(Name=tipo,Label=tipo,Parametros=NS(),v=v)
    docs[tipo]=doc
    return doc
app=NS(listDocuments=lambda:docs,GuiUp=False,closeDocument=lambda n:docs.pop(n))
sys.modules.update({"FreeCAD":app,"Part":NS(),"cotas3d_fc.modelo":NS(importar=importar)})
from cotas3d_fc import adaptador,parametricas
def compartir(doc,ident,v,tipo="placa"):
    assert doc.v==v
    doc.Parametros.PiezaId=ident
    doc.Parametros.Cad="freecad"
links={}
with tempfile.TemporaryDirectory() as carpeta, patch.object(adaptador,"compartir",compartir),patch.object(adaptador,"medir",return_value={}),patch.object(parametricas,"medir",return_value={}):
    motor=adaptador.Adaptador(carpeta)
    for tipo in adaptador.EDITABLES:
        def orden(n,**a):
            r=motor.ejecutar({"protocolo":"1.0","herramienta":n,"argumentos":{"cad":"freecad",**a}})
            assert "error" not in r,r
            return r
        info=orden("listar_plantillas")
        assert len(info["plantillas"])==20
        ident=info["pieza_id"]
        ejemplo=json.loads((root/f"ejemplos/intercambio/{tipo}.json").read_text())
        if tipo=="libre":
            from cotas3d_fc.libre_ordenes import externo
            p=externo(ejemplo["values"])
            for o in p["operaciones"]:del o["operacion"]
        else:p={k:ejemplo["values"][alias] for k,alias in adaptador.PLANTILLAS_EDITABLES[tipo].items()}
        if tipo=="carcasa":p["componentes"]=ejemplo["placements"]
        r=orden("crear_pieza",pieza_id=ident,plantilla=tipo,parametros=p)
        assert r["revision"]==0 and docs[tipo].Parametros.PiezaId==ident
        links[tipo]=[r["enlace_taller"],ident]
print(json.dumps(links))
