"""Casos de creación independientes del núcleo CAD y muestra para el motor del Taller."""
import sys,json
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
from cotas3d_fc.creacion import resolver
from cotas3d_catalogo import ErrorOrden,herramientas
base=dict(largo_mm=60,ancho_mm=40,altura_mm=4,columnas=3,filas=2)
def evaluar(modo="preguntar",sup=None,**cotas):
    return resolver(dict(plantilla="placa",parametros={**base,**cotas},supuestos=sup or {}),modo)
def error(codigo,*mensajes,**datos):
    try:evaluar(**datos)
    except ErrorOrden as e:
        assert e.codigo==codigo and all(k in str(e) for k in mensajes),(e.codigo,str(e))
    else:raise AssertionError(datos)
error("faltan_datos","taladro_mm","avellanado_mm")
error("datos_incoherentes","20 mm","22,5 mm",ancho_mm=45)
v,s=evaluar(taladro_mm=4,avellanado_mm=8);assert v==dict(cols=3,rows=2,height=4,pitch=20,bore=4,sink=8) and not s
assert evaluar("proponer")[0]==v and len(evaluar("proponer")[1])==2
error("faltan_datos","taladro_mm",taladro_mm=4,avellanado_mm=8,sup={"taladro_mm":"Estimado"})
error("regla_incumplida",taladro_mm=4,avellanado_mm=3)
error("datos_incoherentes",paso_mm=18)
error("fuera_de_rango",columnas=0)
assert len(herramientas())==11
print(json.dumps(v))
