"""«Pieza nueva»: el banco acepta y rechaza lo mismo que el Taller y construye la misma pieza al crearla y al cambiarla.
Uso, con el Python de FreeCAD: python pruebas/pieza-nueva.py [CASOS.json]
CASOS sale de pruebas/pieza-nueva-casos.mjs; sin él, se generan 72 diseños con Node.js."""
import copy, json, os, subprocess, sys, tempfile, time, uuid
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
import FreeCAD as App
from cotas3d_fc import libre, libre_ordenes, modelo
from cotas3d_fc.adaptador import Adaptador
from cotas3d_fc.conexion import Sesion

if len(sys.argv) > 1:
    texto = Path(sys.argv[1]).read_text(encoding="utf-8")
else:
    texto = subprocess.run([os.environ.get("NODE", "node"), "pruebas/pieza-nueva-casos.mjs", "2", "24", "3", "1200"], cwd=RAIZ,
                           stdout=subprocess.PIPE, check=True, encoding="utf-8").stdout
datos = json.loads(texto)
fallos = []

# 1. Mismas reglas y mismos avisos.
for caso in datos["reglas"]:
    try:
        libre.validar(caso["values"]); mensaje = None
    except ValueError as exc:
        mensaje = str(exc)
    if mensaje != caso["mensaje"]:
        fallos.append(("regla", caso["mensaje"], mensaje, caso["values"]))
    if [k for k, _ in libre.parametros(caso["values"]) if libre.interviene(caso["values"], k)] != caso["cuentan"] or libre_ordenes.resumida(caso["values"]) != caso["enlace"]:
        fallos.append(("cuentan o enlace", caso["values"]))
print("Reglas comparadas:", len(datos["reglas"]), "· distintas:", len(fallos), flush=True)

# 2. Misma pieza al enviarla y tras cada cambio.
plantilla = json.loads((RAIZ / "ejemplos/intercambio/libre.json").read_text(encoding="utf-8"))
peor = 0; hechos = 0; rechazos = 0
with tempfile.TemporaryDirectory() as carpeta:
    sesion = Sesion.__new__(Sesion); sesion.adaptador = Adaptador(carpeta); sesion.doc = None
    medidas = iter(datos["medidas"])
    for i, lista in enumerate(datos["listas"]):
        ident = str(uuid.uuid4()); revision = None
        for j, valores in enumerate(lista):
            medida = next(medidas)
            d = copy.deepcopy(plantilla); d["values"] = valores
            inicio = time.time()
            try:
                estado = sesion.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": ident, "revision": revision,
                                          "accion": "enviar", "diseno": d})
                revision = estado["revision"]
                doc = sesion.adaptador.documento(ident)
                vol = modelo.verificar(doc, "libre", modelo.valores_actuales(doc, "libre"))
                if "error" in medida:
                    fallos.append(("solo lo rechaza Taller", i, j, medida["error"], valores)); continue
                esperado = medida["parts"][0]["volumeMm3"]
                if abs(vol - esperado) > max(.01, esperado * 1e-5):
                    fallos.append(("volumen", i, j, vol, esperado, valores))
                if modelo.valores_actuales(doc, "libre") != libre.validar(valores):
                    fallos.append(("hoja", i, j, valores))
                hechos += 1
            except Exception as exc:
                if "error" in medida:  # Los dos lo rechazan: la pieza sigue como estaba.
                    rechazos += 1
                    if revision is None:
                        for _ in lista[j + 1:]: next(medidas)
                        break
                    continue
                fallos.append(("envío", i, j, type(exc).__name__ + ": " + str(exc), valores))
                for _ in lista[j + 1:]: next(medidas)
                break
            peor = max(peor, time.time() - inicio)
        try: App.closeDocument(sesion.adaptador.documento(ident).Name)
        except Exception: pass
print("Piezas construidas:", hechos, "de", len(datos["medidas"]), "y", rechazos, "rechazadas también en el Taller · la más lenta %.1f s" % peor)
for f in fallos[:12]: print("FALLO", f)
if fallos: sys.exit(1)
print("Pieza nueva en FreeCAD " + ".".join(App.Version()[:3]) + ": correcta")
