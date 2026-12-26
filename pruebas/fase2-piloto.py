"""Fase 2 (piloto): escuadra, carril y corredera sin Node.js.

1. La receta nativa coincide con el motor del Taller (Node) en mínimos, máximos y valores al azar.
2. «Probar las 19 plantillas» sin Node: las tres plantillas piloto y las nueve nativas pasan;
   las siete que siguen dependiendo de Node fallan con el aviso de Node, como hoy.
3. Los FCStd de escuadra, carril y corredera creados con el banco 1.4.0 se abren y se editan con Node,
   y sin Node conservan su geometría y explican qué falta.

Uso: python fase2-piloto.py CARPETA_DE_SALIDA  (con el Python de FreeCAD; necesita git y Node.js 22).
"""
import FreeCAD as App
import json
import os
import random
import subprocess
import sys
import tarfile
import io
from pathlib import Path
from unittest.mock import patch

RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
from cotas3d_catalogo import NATIVAS, REQUIEREN_NODE, REGENERABLES, PLANTILLAS_EDITABLES
from cotas3d_fc import modelo, node, operaciones, parametricas, prueba19, regenerador, servidor
from cotas3d_fc.contrato import SCHEMA
from cotas3d_fc.medicion import envolvente

EDICION_140 = "ea1cc6a"  # main publicada: banco de FreeCAD 1.4.0
PILOTO = ("escuadra", "carril", "corredera")
SIN_NODE = dict(ok=False, ruta=None, version=None,
                detalle="Se necesita Node.js 22 o posterior. (Simulación de equipo sin Node.)")
destino = Path(sys.argv[1]).resolve()
destino.mkdir(parents=True, exist_ok=True)
assert set(PILOTO) == NATIVAS and len(REQUIEREN_NODE) == 7 and set(REQUIEREN_NODE) | NATIVAS == set(REGENERABLES)
assert node.detectar()["ok"], "Esta prueba compara con el motor del Taller: necesita Node.js 22 o posterior."


def diseno(tipo, v):
    return dict(schema=1, units="mm", templateRevision=1, id=tipo, values=v, plate="X1 / P1",
                bed=[256, 256, 256], rotation=0, tolerance=.2, nozzle=.4, layer=.2, material="PLA")


def casos(tipo, n, azar):
    reglas = next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"] == tipo)
    rangos = {k: (p["minimum"], p["maximum"]) for k, p in reglas["properties"]["values"]["properties"].items()}
    lista = [{k: a for k, (a, b) in rangos.items()}, {k: b for k, (a, b) in rangos.items()}]
    lista += [{k: round(azar.uniform(a, b), 2) for k, (a, b) in rangos.items()} for _ in range(n)]
    return lista


def cuerpos(doc):
    datos = []
    for body in doc.findObjects("PartDesign::Body"):
        s = body.Shape
        assert not s.isNull() and s.isValid() and len(s.Solids) == 1, body.Label
        b = envolvente(s)
        datos.append((s.Volume, (b.XMin, b.YMin, b.ZMin, b.XMax, b.YMax, b.ZMax)))
    return datos


def igual(medidas, referencia, que):
    assert len(medidas) == len(referencia), (que, len(medidas), len(referencia))
    for (vol, caja), p in zip(medidas, referencia):
        assert abs(vol - p["volumeMm3"]) <= max(.01, p["volumeMm3"] * 1e-5), (que, p["name"], vol, p["volumeMm3"])
        assert max(abs(x - y) for x, y in zip(caja, sum(p["boundsMm"], []))) <= .001, (que, p["name"], caja)


# 1. Receta nativa frente al motor del Taller --------------------------------------------
azar = random.Random(20261213)
referencias = {}
for tipo in PILOTO:
    lista = casos(tipo, 10, azar)
    for i, v in enumerate(lista):
        ref, _ = regenerador.calcular(tipo, v)
        referencias[(tipo, i)] = ref
        prevision = operaciones.ejecutar_plan(tipo, v)
        igual([(vol, caja) for _, vol, caja in prevision], ref, f"previsión {tipo} {v}")
    print(f"{tipo}: la previsión sin Node coincide con el Taller en {len(lista)} combinaciones.", flush=True)

llamadas = []
original = regenerador.generar
def generar_vigilado(tipo, contenido):
    llamadas.append(tipo)
    return original(tipo, contenido)

with patch.object(regenerador, "detectar", return_value=SIN_NODE), \
        patch.object(regenerador, "generar", generar_vigilado), \
        patch.object(servidor, "detectar", return_value=SIN_NODE):
    for tipo in PILOTO:
        lista = casos(tipo, 4, random.Random(tipo))
        for i, v in enumerate(lista):
            ruta = destino / f"{tipo}-{i}.json"
            ruta.write_text(json.dumps(diseno(tipo, v)), encoding="utf-8")
            doc = modelo.importar(ruta, compartida=True)
            try:
                with patch.object(regenerador, "detectar", node.detectar):
                    ref, _ = regenerador.calcular(tipo, v)
                igual(cuerpos(doc), ref, f"pieza enviada {tipo} {v}")
                # Cambiar una cota en la hoja también reproduce la geometría del Taller.
                w = lista[(i + 3) % len(lista)]
                for k, x in w.items():
                    doc.Parametros.set(doc.Parametros.getCellFromAlias(modelo.PARAM[k]), str(x) + " mm")
                doc.recompute()
                with patch.object(regenerador, "detectar", node.detectar):
                    ref, _ = regenerador.calcular(tipo, w)
                igual(cuerpos(doc), ref, f"edición {tipo} {v} -> {w}")
                assert not doc.getObject("Cuerpo").isDerivedFrom("Part::FeaturePython")
            finally:
                App.closeDocument(doc.Name)
        print(f"{tipo}: {len(lista)} piezas enviadas y editadas sin Node coinciden con el Taller.", flush=True)
    # Las llamadas anteriores son las de la referencia, hechas con Node a propósito.
    llamadas.clear()

    # 2. Probar las 19 plantillas sin Node ------------------------------------------------
    carpeta = prueba19.ejecutar(destino)
    informe = prueba19.leer(carpeta / "resultados.json")
    estados = {t: c["estado"] for t, c in informe["plantillas"].items()}
    nativas = [t for t in PLANTILLAS_EDITABLES if t not in REQUIEREN_NODE]
    assert all(estados[t] == "OK" for t in nativas), {t: informe["plantillas"][t].get("detalle") for t in nativas if estados[t] != "OK"}
    for t in REQUIEREN_NODE:
        assert estados[t] == "ERROR" and "Node.js" in informe["plantillas"][t]["detalle"], (t, informe["plantillas"][t])
    assert not set(llamadas) & NATIVAS, llamadas
    print(f"Sin Node: {informe['correctas']}/19. Pasan las 12 nativas (incluidas {', '.join(PILOTO)});"
          f" las 7 que requieren Node avisan de que falta: {', '.join(REQUIEREN_NODE)}.", flush=True)

# 3. Documentos creados con el banco 1.4.0 ------------------------------------------------
antiguo = destino / "banco-1.4.0"
if not antiguo.exists():
    datos = subprocess.run(["git", "archive", EDICION_140, "complementos/freecad/Cotas3D"], cwd=RAIZ,
                           capture_output=True, check=True).stdout
    with tarfile.open(fileobj=io.BytesIO(datos)) as tar:
        tar.extractall(antiguo, filter="data")
fcstd = destino / "fcstd-1.4.0"
fcstd.mkdir(exist_ok=True)
# FreeCAD 26.3 borra nombres del script principal al importarse: va antes que los demás.
crear = f"""
import FreeCAD
import sys, json, uuid
sys.path.insert(0, {str(antiguo / "complementos/freecad/Cotas3D")!r})
import cotas3d_fc.regenerador as r
assert "Hoja" in open(r.__file__, encoding="utf-8").read()
from cotas3d_fc.adaptador import Adaptador
from cotas3d_fc.conexion import Sesion
from cotas3d_fc import prueba19
from pathlib import Path
s = Sesion.__new__(Sesion); s.adaptador = Adaptador(Path({str(fcstd)!r})); s.doc = None
salida = {{}}
for tipo in {list(PILOTO)!r}:
    ident = str(uuid.uuid4())
    d = prueba19.leer(prueba19.BANCO / "ensayos-c" / (tipo + ".json"))
    e = s.contrato({{"protocolo": "1.0", "cad": "freecad", "pieza_id": ident, "revision": None, "accion": "enviar", "diseno": d}})
    g = s.adaptador.ejecutar({{"protocolo": "1.0", "herramienta": "guardar", "argumentos": {{"cad": "freecad", "pieza_id": ident}}}})
    salida[tipo] = {{"archivo": g["archivo"], "pieza_id": ident, "medidas": e["medidas"], "valores": d["values"]}}
print("JSON" + json.dumps(salida))
"""
entorno = dict(os.environ, PYTHONDONTWRITEBYTECODE="1")
proceso = subprocess.run([sys.executable, "-c", crear], capture_output=True, text=True, env=entorno, timeout=900)
assert proceso.returncode == 0, proceso.stderr[-2000:]
creados = json.loads(next(l for l in proceso.stdout.splitlines() if l.startswith("JSON"))[4:])

from cotas3d_fc.adaptador import Adaptador
adaptador = Adaptador(destino / "reabiertos")
(destino / "reabiertos").mkdir(exist_ok=True)

def orden(nombre, ident, **extra):
    return adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre,
                               "argumentos": dict(extra, cad="freecad", pieza_id=ident)})

for tipo, dato in creados.items():
    campo, nuevo = prueba19.CAMBIOS[tipo]
    # Sin Node: se abre, conserva la forma guardada y explica qué falta.
    regenerador.generar.cache_clear()
    with patch.object(regenerador, "detectar", return_value=SIN_NODE):
        doc = App.openDocument(dato["archivo"])
        assert doc.Cuerpo.isDerivedFrom("Part::FeaturePython") and hasattr(doc.Cuerpo, "Hoja")
        assert abs(doc.Cuerpo.Shape.Volume - dato["medidas"]["volumen_mm3"]) <= .01
        res = orden("estado_pieza", dato["pieza_id"])
        assert res.get("error") and "Node.js" in res.get("mensaje", ""), res
        App.closeDocument(doc.Name)
    # Con Node: se edita como en 1.4.0.
    doc = App.openDocument(dato["archivo"])
    estado = orden("estado_pieza", dato["pieza_id"])
    assert "error" not in estado and estado["revision"] == 0, estado
    sim = orden("simular_cambio", dato["pieza_id"], cambios={campo: nuevo})
    res = orden("aplicar_cambio", dato["pieza_id"], simulacion_id=sim["simulacion_id"])
    assert "error" not in res and res["revision"] == 1 and res["parametros"][campo] == nuevo, res
    prueba19.comprobar_medidas(res["medidas"], sim["previsto"])
    App.closeDocument(doc.Name)
print("FCStd del banco 1.4.0: sin Node se abren y conservan la forma; con Node se editan como antes.")
print("Fase 2 (piloto): correcta.")
