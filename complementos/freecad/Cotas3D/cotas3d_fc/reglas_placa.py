from cotas3d_catalogo import CAMPOS, ErrorOrden
from .contrato import SCHEMA, validar_cotas

LIMITES = next(r["properties"]["values"]["properties"] for r in SCHEMA["oneOf"]
               if r["properties"]["id"]["const"]=="placa")

def validar_placa(v):
    for k,regla in LIMITES.items():
        n=v[k]
        if type(n) not in (int,float) or not regla["minimum"]<=n<=regla["maximum"]:
            raise ErrorOrden("fuera_de_rango",f"{externo(k)}: {n}. Intervalo de {regla['minimum']} a {regla['maximum']}.")
        if regla["type"]=="integer" and int(n)!=n:
            raise ErrorOrden("datos_incoherentes",externo(k)+" debe ser entero.")
    if v["sink"]<v["bore"]:
        raise ErrorOrden("regla_incumplida",f"Avellanado {v['sink']} mm inferior al taladro de {v['bore']} mm.")
    if v["sink"]>=v["pitch"]:
        raise ErrorOrden("regla_incumplida",f"Avellanado {v['sink']} mm: debe ser menor que el paso de {v['pitch']} mm.")
    if (v["sink"]-v["bore"])/2>=v["height"]:
        raise ErrorOrden("regla_incumplida","La profundidad del asiento alcanza el espesor de la placa.")
    return validar_cotas("placa",v)

def externo(k):
    return next(nombre for nombre,clave in CAMPOS.items() if clave==k)

