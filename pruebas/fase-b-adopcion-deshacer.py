"""Revisión y deshacer reales del adaptador, con hoja y medición CAD simuladas."""
import json,sys,tempfile
from pathlib import Path
from types import SimpleNamespace as NS
from unittest.mock import patch
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"complementos/freecad/Cotas3D"))
from cotas3d_fc.contrato import PARAM
nom=json.loads((root/"ejemplos/intercambio/placa.json").read_text())["values"]
actual={**nom,"pitch":20}
modelo=NS(valores_actuales=lambda doc,t:dict(actual))
ident="9da8c69f-761c-4111-be21-a226d3a570ed"
h=NS(PiezaId=ident,Cad="freecad",PlantillaContrato="placa",RevisionCotas="0",ContratoCotas=json.dumps(nom),HistorialCotas="[]",DeshacerCotas="[]",
     getCellFromAlias=lambda alias:next(k for k in nom if PARAM[k]==alias),set=lambda k,v:actual.update({k:float(v.split()[0])}))
doc=NS(Parametros=h,Objects=[],findObjects=lambda t:[],getObject=lambda n:h if n=="Parametros" else None,Label="Ensayo",openTransaction=lambda n:None,commitTransaction=lambda:None,abortTransaction=lambda:None,recompute=lambda:None)
sys.modules.update({"FreeCAD":NS(listDocuments=lambda:{"placa":doc}),"Part":NS(),"cotas3d_fc.modelo":modelo})
from cotas3d_fc import adaptador
with tempfile.TemporaryDirectory() as tmp,patch.object(adaptador,"medir",side_effect=lambda d,v:adaptador.prevision(v)):
    motor=adaptador.Adaptador(tmp)
    assert adaptador.adoptar_hoja(doc)
    assert h.RevisionCotas=="1" and json.loads(h.HistorialCotas)[0]["origen"]=="FreeCAD (manual)"
    r=motor.ejecutar({"protocolo":"1.0","herramienta":"deshacer","argumentos":{"cad":"freecad","pieza_id":ident,"revision":1}})
    assert r["revision"]==2 and actual==nom and h.PiezaId==ident and len(json.loads(h.HistorialCotas))==2
print("Hoja de placa: adopción en revisión 1, historial con origen, deshacer en revisión 2 y UUID intacto.")
