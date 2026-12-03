"""Datos y previsiones del mismo contrato que utiliza el banco de FreeCAD."""
import json,sys
from pathlib import Path
raiz=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(raiz/"complementos/freecad/Cotas3D"))
from cotas3d_catalogo import PLANTILLAS_EDITABLES,ErrorOrden,herramientas
from cotas3d_fc.parametricas import comprobar,previsto,describir
casos=[]
for tipo,cambios in {
 "casquillo":[{"bore":7},{"outer":25,"height":18}],
 "hex":[{"flat":14},{"bore":5,"height":15}],
 "viga":[{"length":130},{"height":15,"width":22}],
 "puente":[{"angle":50},{"height":18,"span":45}],
 "abrazadera":[{"tube":20},{"width":15,"gap":.5,"wall":3}],
 "organizador":[{"cols":4},{"cols":1,"rows":1},{"wall":3,"length":80},{"cols":6,"rows":5,"wall":4,"width":20,"length":30}]
}.items():
    ini=json.loads((raiz/f"ejemplos/intercambio/{tipo}.json").read_text())["values"]
    campos=PLANTILLAS_EDITABLES[tipo];assert set(campos.values())==set(ini)
    assert set(describir(tipo))==set(campos)
    for cambio in [{},*cambios]:
        v=comprobar(tipo,{**ini,**cambio})
        casos.append(dict(id=tipo,values=v,esperado=previsto(tipo,v)))
    for clave,r in describir(tipo).items():
        try:comprobar(tipo,{**ini,campos[clave]:r["maximum"]+1})
        except ErrorOrden as e:assert e.codigo=="fuera_de_rango"
        else:raise AssertionError(clave)
    if tipo in ("hex","casquillo","organizador","puente"):
        mal={"hex":{"bore":12},"casquillo":{"bore":22},"organizador":{"cols":2.5},"puente":{"angle":35.5}}[tipo]
        try:comprobar(tipo,{**ini,**mal})
        except ErrorOrden as e:assert e.codigo=="regla_incumplida"
        else:raise AssertionError(mal)
assert len(PLANTILLAS_EDITABLES)>=9
print(json.dumps(casos))
