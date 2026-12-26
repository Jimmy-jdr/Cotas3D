"""Fase 2: las diez plantillas que llegaban como bloque, con su árbol nativo y sin Node.js.

1. La receta nativa coincide con el motor del Taller (Node) en mínimos, máximos y valores al azar.
2. «Probar las 19 plantillas» sin Node: pasan todas.
3. Los FCStd de esas diez plantillas creados con el banco 1.4.0 se abren y se editan con Node,
   y sin Node conservan su geometría y explican qué falta.

Uso: python fase2-piloto.py CARPETA_DE_SALIDA [PARTE ...]  (con el Python de FreeCAD; necesita git y Node.js 22).
Partes: nombres de plantilla, «sin-node» (punto 2) y «documentos» (punto 3). Sin partes, se ejecuta todo.
"""
import FreeCAD as App
import Part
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
from cotas3d_catalogo import ErrorOrden, NATIVAS, REQUIEREN_NODE, REGENERABLES, PLANTILLAS_EDITABLES
from cotas3d_fc import modelo, node, operaciones, parametricas, prueba19, receta, regenerador, servidor
from cotas3d_fc.adaptador import compartir
from cotas3d_fc.contrato import SCHEMA
from cotas3d_fc.medicion import envolvente

EDICION_140 = "ea1cc6a"  # main publicada: banco de FreeCAD 1.4.0
PILOTO = ("escuadra", "carril", "corredera", "bisagra", "caja", "carcasa", "garita", "calibre",
          "llavero", "engranaje")
LETRAS = "ABCÑÓÚabcgíjpqüyz0123456789 -"
SIN_NODE = dict(ok=False, ruta=None, version=None,
                detalle="Se necesita Node.js 22 o posterior. (Simulación de equipo sin Node.)")
destino = Path(sys.argv[1]).resolve()
destino.mkdir(parents=True, exist_ok=True)
PARTES = sys.argv[2:] or [*PILOTO, "sin-node", "documentos"]
assert set(PILOTO) == NATIVAS == set(REGENERABLES) and REQUIEREN_NODE == []
assert node.detectar()["ok"], "Esta prueba compara con el motor del Taller: necesita Node.js 22 o posterior."


def diseno(tipo, v):
    v = dict(v)
    extra = {"placements": json.loads(v.pop("Distribucion"))} if tipo == "carcasa" else {}
    return dict(schema=1, units="mm", templateRevision=1, id=tipo, values=v, plate="X1 / P1",
                bed=[256, 256, 256], rotation=0, tolerance=.2, nozzle=.4, layer=.2, material="PLA", **extra)


def distribucion(azar):
    """De uno a tres componentes, girados y desplazados."""
    base = json.loads((BANCO / "ensayos-c/carcasa.json").read_text(encoding="utf-8"))["placements"][0]
    return json.dumps([dict(base, x=i * 90, y=azar.choice([0, 10, -20]), turn=azar.choice([0, 90, 180, 270]))
                       for i in range(azar.randint(1, 3))])


def casos(tipo, n, azar):
    """Mínimos, máximos y n diseños al azar, con todas las opciones. Descarta los que el Taller no admite."""
    reglas = next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"] == tipo)["properties"]["values"]["properties"]
    reparto = distribucion(azar)

    def valor(p, modo):
        if "enum" in p:
            return azar.choice(p["enum"])
        if p["type"] == "string":
            return "".join(azar.choice(LETRAS) for _ in range({"minimum": 1, "maximum": 12}.get(modo) or azar.randint(1, 12)))
        if modo != "azar":
            return p[modo]
        return azar.randint(p["minimum"], p["maximum"]) if p["type"] == "integer" else round(azar.uniform(p["minimum"], p["maximum"]), 2)

    lista = []
    modos = ["minimum", "maximum"] + ["azar"] * n
    for intento in range(4000):
        if not modos:
            break
        v = {k: valor(p, modos[0]) for k, p in reglas.items()}
        if tipo == "carcasa":
            v["Distribucion"] = reparto
        try:
            lista.append(parametricas.comprobar(tipo, v))
        except ErrorOrden:
            # Los extremos solo se reintentan mientras tengan opciones que variar.
            if modos[0] == "azar" or intento < 200:
                continue
        modos.pop(0)
    assert len(lista) >= n, (tipo, "faltan diseños admitidos", len(lista))
    return lista


def cuerpos(doc):
    datos = []
    for body in receta.cuerpos(doc):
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
for tipo in [t for t in PILOTO if t in PARTES]:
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
    for tipo in [t for t in PILOTO if t in PARTES]:
        lista = casos(tipo, 4, random.Random(tipo))
        for i, v in enumerate(lista):
            ruta = destino / f"{tipo}-{i}.json"
            ruta.write_text(json.dumps(diseno(tipo, v)), encoding="utf-8")
            doc = modelo.importar(ruta, compartida=True)
            try:
                with patch.object(regenerador, "detectar", node.detectar):
                    ref, _ = regenerador.calcular(tipo, v)
                igual(cuerpos(doc), ref, f"pieza enviada {tipo} {v}")
                # Cambiar todas las cotas y opciones de la pieza también reproduce la geometría del Taller.
                w = dict(lista[(i + 3) % len(lista)])
                v = modelo.valores_actuales(doc, tipo)
                if tipo == "carcasa":
                    w["Distribucion"] = v["Distribucion"]
                compartir(doc, f"{tipo}-{i}", v, tipo)
                parametricas.aplicar(doc, tipo, w, [], [], {"herramienta": "aplicar_cambio"})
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
    if "sin-node" in PARTES:
        carpeta = prueba19.ejecutar(destino)
        informe = prueba19.leer(carpeta / "resultados.json")
        estados = {t: c["estado"] for t, c in informe["plantillas"].items()}
        assert set(estados) == set(PLANTILLAS_EDITABLES) and len(estados) == informe["correctas"] == 19, \
            {t: c.get("detalle") for t, c in informe["plantillas"].items() if c["estado"] != "OK"}
        assert not llamadas, llamadas
        print("Sin Node: pasan las 19 plantillas.", flush=True)

# 3. Documentos creados con el banco 1.4.0 ------------------------------------------------
if "documentos" not in PARTES:
    print("Partes correctas:", ", ".join(PARTES))
    sys.exit()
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
for tipo in {[*PILOTO, "termica"]!r}:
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

termica = creados.pop("termica")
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
    # Sobre un bloque, lo propio va en otro cuerpo apoyado en él.
    propio = None
    if tipo in ("llavero", "engranaje"):
        propio = doc.addObject("PartDesign::Body", "Body")
        propio.Label, propio.BaseFeature = "Mi versión", doc.Cuerpo
        doc.recompute()
        antes = propio.Shape.Volume
    sim = orden("simular_cambio", dato["pieza_id"], cambios={campo: nuevo})
    res = orden("aplicar_cambio", dato["pieza_id"], simulacion_id=sim["simulacion_id"])
    assert "error" not in res and res["revision"] == 1 and res["parametros"][campo] == nuevo, res
    prueba19.comprobar_medidas(res["medidas"], sim["previsto"])
    if propio:
        assert res["medidas"]["cuerpos_propios"] == ["Mi versión"] and abs(propio.Shape.Volume - antes) > .01, res["medidas"]
    App.closeDocument(doc.Name)
print("FCStd del banco 1.4.0: sin Node se abren y conservan la forma; con Node se editan como antes.")

# La caja térmica ya tenía árbol en la 1.4.0, con la posición de las tapas dentro de los croquis.
with patch.object(regenerador, "detectar", return_value=SIN_NODE):
    doc = App.openDocument(termica["archivo"])
    ident = termica["pieza_id"]
    tapa = receta.cuerpos(doc)[1]
    assert not hasattr(tapa, "OrigenX") and tapa.Label.startswith("Tapa superior"), tapa.Label
    caja = tapa.Shape.BoundBox
    croquis = tapa.newObject("Sketcher::SketchObject", "Sketch")
    croquis.addGeometry(Part.Circle(App.Vector(caja.XMin + 20, caja.YMin + 15, 0), App.Vector(0, 0, 1), .8))
    taladro = tapa.newObject("PartDesign::Pocket", "Pocket")
    taladro.Profile, taladro.Type, taladro.Midplane = croquis, 1, True
    doc.recompute()
    revision = 0
    for cambios in ({"holgura_mm": .35}, {"cierre": "A presión"}, {"cierre": "M3 con insertos"}):
        sim = orden("simular_cambio", ident, cambios=cambios)
        assert "error" not in sim, sim
        res = orden("aplicar_cambio", ident, simulacion_id=sim["simulacion_id"])
        revision += 1
        assert "error" not in res and res["revision"] == revision, res
        assert res["medidas"]["operaciones_propias"] == [taladro.Label] and tapa.Tip is taladro, res["medidas"]
    assert not hasattr(tapa, "OrigenX")
    App.closeDocument(doc.Name)
print("Caja térmica del banco 1.4.0: se edita con operaciones propias en la tapa.")
print("Fase 2, plantillas nativas: correcta.")
