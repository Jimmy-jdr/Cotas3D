"""Piezas del tamaño de la cama en FreeCAD, comparadas con el Taller.

Uso: python medidas.py CARPETA_DE_SALIDA [PARTE ...]   (con el Python de FreeCAD; necesita git y Node.js 22).
Partes: una por plantilla y «libre» (la pieza de siempre, su mayor tamaño en X1 / P1 y vuelta), «claude» (órdenes,
hoja e impresoras en las que cabe) y «anterior» (documento hecho con el banco publicado antes de ampliar las medidas).
"""
import FreeCAD as App
import io
import json
import os
import subprocess
import sys
import tarfile
import uuid
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
from cotas3d_fc import camas, modelo, node, parametricas, receta
from cotas3d_fc.adaptador import Adaptador, compartir
from cotas3d_fc.medicion import envolvente

ANTERIOR = "041ddc1"  # main publicada con los límites de antes
NODE = node.detectar()["ruta"]
destino = Path(sys.argv[1]).resolve()
destino.mkdir(parents=True, exist_ok=True)


def nodo(*args, **extra):
    return json.loads(subprocess.run([NODE, *args], capture_output=True, text=True, check=True, encoding="utf-8", cwd=RAIZ, **extra).stdout)


GRANDES = {d["id"]: d for d in nodo("pruebas/medidas-casos.mjs", "X1 / P1")}
EJEMPLO = {i: json.loads((RAIZ / f"ejemplos/intercambio/{i}.json").read_text(encoding="utf-8")) for i in GRANDES}
TODAS = [*GRANDES, "claude", "anterior"]
PARTES = sys.argv[2:] or TODAS
assert set(PARTES) <= set(TODAS), PARTES


def taller(disenos):
    entrada = [{k: d[k] for k in ("id", "values", "placements") if k in d} for d in disenos]
    return nodo("pruebas/motor-aislado.mjs", str(BANCO / "motor/js/engine.js"), input=json.dumps(entrada))


def igual(doc, ref, caso):
    assert "error" not in ref, (caso, ref)
    lista = receta.cuerpos(doc)
    assert len(lista) == len(ref["parts"]), caso
    for body, p in zip(lista, ref["parts"]):
        forma = receta.forma(doc, body)
        b = envolvente(forma)
        assert len(forma.Solids) == 1 and forma.isValid(), (caso, body.Label)
        assert abs(forma.Volume - p["volumeMm3"]) < max(.01, p["volumeMm3"] * 1e-5), (caso, body.Label, forma.Volume, p)
        for x, y in zip((b.XMin, b.YMin, b.ZMin, b.XMax, b.YMax, b.ZMax), sum(p["boundsMm"], [])):
            assert abs(x - y) < .002, (caso, body.Label, x, y)


def importar(d, nombre):
    ruta = destino / f"{nombre}-{os.getpid()}.json"
    ruta.write_text(json.dumps(d), encoding="utf-8")
    return modelo.importar(ruta, compartida=True)


for tipo in [t for t in GRANDES if t in PARTES]:
    pequena, enorme = EJEMPLO[tipo], GRANDES[tipo]
    refs = taller([pequena, enorme])
    doc = importar(pequena, tipo)
    igual(doc, refs[0], (tipo, "de siempre"))
    v = modelo.valores_actuales(doc, tipo)
    compartir(doc, str(uuid.uuid4()), v, tipo)
    reparto = {"Distribucion": v["Distribucion"]} if tipo == "carcasa" else {}
    for d, ref, caso in ((enorme, refs[1], "al máximo"), (pequena, refs[0], "de vuelta")):
        if tipo == "placa":
            from cotas3d_fc import adaptador
            adaptador.actualizar(doc, modelo.valores_actuales(doc, tipo), d["values"], [], {"herramienta": "aplicar_cambio"})
        else:
            parametricas.aplicar(doc, tipo, {**d["values"], **reparto}, [], [], {"herramienta": "aplicar_cambio"})
        igual(doc, ref, (tipo, caso))
    App.closeDocument(doc.Name)
    print(tipo + ": crece hasta la cama y vuelve, igual que en el Taller.", flush=True)


class Pieza:
    def __init__(self, ident):
        self.ident, self.adaptador = ident, Adaptador(destino / f"ordenes-{os.getpid()}-{ident[:8]}")

    def pedir(self, nombre, **extra):
        return self.adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre, "argumentos": dict(extra, cad="freecad", pieza_id=self.ident)})

    def orden(self, nombre, **extra):
        r = self.pedir(nombre, **extra)
        assert "error" not in r, r
        return r

    def cambiar(self, **cambios):
        return self.orden("aplicar_cambio", simulacion_id=self.orden("simular_cambio", cambios=cambios)["simulacion_id"])


if "claude" in PARTES:
    assert list(camas.CAMAS) == ["X1 / P1", "A1", "A1 mini", "H2D · una boquilla"]
    doc = importar(EJEMPLO["abrazadera"], "claude")
    p = Pieza(str(uuid.uuid4()))
    compartir(doc, p.ident, modelo.valores_actuales(doc, "abrazadera"), "abrazadera")
    r = p.orden("medir")
    assert len(r["impresoras"]) == 4 and "aviso_impresion" not in r, r
    r = p.cambiar(ancho_axial_mm=100)
    igual(doc, taller([{"id": "abrazadera", "values": r["valores_taller"]}])[0], "Claude, 100 mm")
    assert len(r["impresoras"]) == 4 and "alta y estrecha" in r["aviso_impresion"], r
    s = p.orden("simular_cambio", cambios={"ancho_axial_mm": 300})
    assert s["impresoras"] == ["H2D · una boquilla"], s
    s = p.orden("simular_cambio", cambios={"ancho_axial_mm": 900})
    assert s["impresoras"] == [] and "No cabe en ninguna" in s["aviso_impresion"], s
    assert p.pedir("simular_cambio", cambios={"ancho_axial_mm": 1001})["error"] == "fuera_de_rango"
    # En la hoja, igual.
    hoja = doc.Parametros
    hoja.set(hoja.getCellFromAlias("Ancho"), "180 mm")
    doc.recompute()
    r = p.orden("medir")
    assert r["valores_taller"]["width"] == 180 and abs(r["medidas"]["envolvente_mm"][2] - 180) < .01, r
    App.closeDocument(doc.Name)
    print("Claude y la hoja llegan a las medidas nuevas y se sabe en qué impresoras cabe.", flush=True)

if "anterior" in PARTES:
    antiguo = destino / "banco-anterior"
    if not antiguo.exists():
        datos = subprocess.run(["git", "archive", ANTERIOR, "complementos/freecad/Cotas3D"], cwd=RAIZ, capture_output=True, check=True).stdout
        with tarfile.open(fileobj=io.BytesIO(datos)) as tar:
            tar.extractall(antiguo, filter="data")
    p = Pieza(str(uuid.uuid4()))
    diseno, archivo = destino / "anterior.json", destino / f"anterior-{os.getpid()}.FCStd"
    diseno.write_text(json.dumps(EJEMPLO["abrazadera"]), encoding="utf-8")
    crear = f"""
import FreeCAD, sys
sys.path.insert(0, {str(antiguo / "complementos/freecad/Cotas3D")!r})
from cotas3d_fc import modelo
from cotas3d_fc.adaptador import compartir
doc = modelo.importar({str(diseno)!r}, compartida=True)
compartir(doc, {p.ident!r}, modelo.valores_actuales(doc, "abrazadera"), "abrazadera")
doc.saveAs({str(archivo)!r})
"""
    r = subprocess.run([sys.executable, "-c", crear], capture_output=True, text=True, timeout=300, env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"))
    assert archivo.exists(), r.stderr[-2000:]
    doc = App.openDocument(str(archivo))
    arbol = [o.Name for o in doc.Objects]
    r = p.cambiar(ancho_axial_mm=100, diametro_tubo_mm=60)
    assert [o.Name for o in doc.Objects] == arbol
    igual(doc, taller([{"id": "abrazadera", "values": r["valores_taller"]}])[0], "documento anterior")
    App.closeDocument(doc.Name)
    print("Un documento anterior admite las medidas nuevas sin rehacer su árbol.", flush=True)
