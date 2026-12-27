"""Contratos MCP y resolución de las 19 recetas sin abrir documentos CAD."""
import json,sys
from pathlib import Path
raiz=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(raiz/"complementos/freecad/Cotas3D"))
from cotas3d_catalogo import esquema,PLANTILLAS_EDITABLES,EDITABLES,ErrorOrden
from cotas3d_fc.creacion import resolver
s=esquema("crear_pieza")
assert set(s["properties"]["plantilla"]["enum"])==set(EDITABLES)=={*PLANTILLAS_EDITABLES,"libre"}
from cotas3d_fc.orientaciones import ficha
for tipo, campos in PLANTILLAS_EDITABLES.items():
    d=json.loads((raiz/f"ejemplos/intercambio/{tipo}.json").read_text())
    p={nombre:d["values"][alias] for nombre,alias in campos.items()}
    if tipo=="carcasa":p["componentes"]=d["placements"]
    args={"plantilla":tipo,"parametros":p}
    v,sup=resolver(args,"preguntar")
    assert all(v[k]==x for k,x in d["values"].items()) and not sup
    assert ficha(tipo)["reglas"] and ficha(tipo)["impresion_fdm"]["orientacion"]
    if tipo!="placa":
        try:resolver({"plantilla":tipo,"parametros":{}},"preguntar")
        except ErrorOrden as exc:assert exc.codigo=="faltan_datos"
        else:raise AssertionError(tipo)
        _,sup=resolver({"plantilla":tipo,"parametros":{}},"proponer")
        assert set(sup)==set(p)
# Las cotas añadidas a la caja ESP32 no se preguntan; si se piden pestañas, se declaran las medidas supuestas.
from cotas3d_catalogo import campos_creacion as _campos, PLANTILLAS_EDITABLES as _plantillas
from cotas3d_fc.contrato import cotas_nuevas as _nuevas
from cotas3d_fc.creacion import resolver as _resolver
_p={k:_campos("termica")[k]["default"] for k,alias in _plantillas["termica"].items() if alias not in _nuevas("termica")}
_v,_sup=_resolver({"plantilla":"termica","parametros":_p},"preguntar")
assert _sup=={} and _v["hold"]=="Bridas" and _v["boxH"]==24
_v,_sup=_resolver({"plantilla":"termica","parametros":{**_p,"sujecion_placa":"Pestañas","grosor_placa_mm":1.2}},"preguntar")
assert _v["boardT"]==1.2 and set(_sup)=={"ancho_pestana_mm","grosor_pestana_mm","gancho_mm"}
print("19 contratos MCP, límites, relaciones, FDM, supuestos y valores nominales verificados.")
