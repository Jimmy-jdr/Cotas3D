import json
from pathlib import Path
from functools import lru_cache

@lru_cache(maxsize=1)
def catalogo():
    return json.loads(Path(__file__).with_suffix(".json").read_text(encoding="utf-8"))

def ficha(tipo):
    datos=catalogo()
    plantilla=datos["plantillas"][tipo]
    return {"reglas":plantilla["reglas"],"impresion_fdm":{**datos["fdm"],"orientacion":plantilla["orientacion"]}}
