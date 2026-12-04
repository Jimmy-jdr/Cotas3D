import json,sys
from pathlib import Path
from types import SimpleNamespace as NS
from unittest.mock import patch
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"complementos/freecad/Cotas3D"))
nom=json.loads((root/"ejemplos/intercambio/arandela.json").read_text())["values"]
actual={**nom,"outer":30}
modelo=NS(valores_actuales=lambda doc,t:actual)
sys.modules.update({"FreeCAD":NS(),"Part":NS(),"cotas3d_fc.modelo":modelo})
from cotas3d_fc import adaptador,parametricas
h=NS(PlantillaContrato="arandela",PiezaId="prueba",Cad="freecad",ContratoCotas=json.dumps(nom),HistorialCotas="[]",DeshacerCotas="[]",RevisionCotas="0")
doc=NS(Parametros=h)
with patch.object(parametricas,"aplicar") as aplicar:
    adaptador.adoptar_hoja(doc)
    args=aplicar.call_args.args
    assert args[2]==actual and args[4]==[nom] and args[5]["origen"]=="FreeCAD (manual)"
    actual["outer"]=1
    try:adaptador.adoptar_hoja(doc)
    except ValueError:pass
    else:raise AssertionError("Cota manual no válida")
    assert aplicar.call_count==1 and h.RevisionCotas=="0"
print("Adopción explícita, validación previa, origen y estado para deshacer.")
