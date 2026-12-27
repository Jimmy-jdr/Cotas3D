"""Caja ESP32 + DHT22 en FreeCAD: pestañas y altura proporcional.

1. Las cajas del banco coinciden con las del motor del Taller, al crearlas y al cambiar sus cotas.
2. Una caja creada con el banco publicado antes de estas cotas conserva su árbol mientras no se usan, y se pone al día
   sola cuando hacen falta: desde Taller, desde Claude y al deshacer.
3. Las cotas nuevas están en la hoja: cambiarlas allí mueve la pieza.

Uso: python caja-pestanas.py CARPETA_DE_SALIDA [PARTE ...]   (con el Python de FreeCAD; necesita git y Node.js 22).
Partes: «taller-0» a «taller-3» y «documentos». Sin partes, se ejecuta todo.
"""
import FreeCAD as App
import io
import json
import os
import random
import subprocess
import sys
import tarfile
import uuid
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
from cotas3d_fc import contrato, modelo, node, parametricas, receta
from cotas3d_fc.adaptador import Adaptador, compartir
from cotas3d_fc.conexion import Sesion
from cotas3d_fc.medicion import envolvente

ANTERIOR = "041ddc1"  # main publicada antes de las pestañas
destino = Path(sys.argv[1]).resolve()
destino.mkdir(parents=True, exist_ok=True)
PARTES = sys.argv[2:] or ["taller-0", "taller-1", "taller-2", "taller-3", "documentos"]
NUEVAS = contrato.cotas_nuevas("termica")
assert set(NUEVAS) == {"boxH", "hold", "boardT", "tabW", "tabT", "tabHook", "ventA", "vent_text", "ventSize", "wallA"}
REGLAS = contrato._reglas("termica")["properties"]
PARTIDA = {k: r["default"] for k, r in REGLAS.items()}


def diseno(v):
    return dict(schema=1, units="mm", templateRevision=1, id="termica", values=v, plate="X1 / P1", bed=[256, 256, 256],
                rotation=0, tolerance=.2, nozzle=.4, layer=.2, material="PLA")


def taller(lista):
    """Lo que construye el motor del Taller con esos mismos valores."""
    motor = subprocess.run([node.detectar()["ruta"], str(RAIZ / "pruebas/motor-aislado.mjs"), str(BANCO / "motor/js/engine.js")],
                           input=json.dumps([{"id": "termica", "values": v} for v in lista]), capture_output=True, text=True,
                           check=True, encoding="utf-8", cwd=RAIZ)
    return json.loads(motor.stdout)


def igual(doc, ref, caso):
    assert "error" not in ref, (caso, ref)
    lista = receta.cuerpos(doc)
    assert len(lista) == len(ref["parts"]) == 3, caso
    for body, p in zip(lista, ref["parts"]):
        forma = receta.forma(doc, body)
        b = envolvente(forma)
        assert abs(forma.Volume - p["volumeMm3"]) < max(.01, p["volumeMm3"] * 1e-5), (caso, body.Label, forma.Volume, p)
        for x, y in zip((b.XMin, b.YMin, b.ZMin, b.XMax, b.YMax, b.ZMax), sum(p["boundsMm"], [])):
            assert abs(x - y) < .001, (caso, body.Label, x, y)


def al_azar(azar, n):
    lista = []
    while len(lista) < n:
        v = {}
        for k, r in REGLAS.items():
            v[k] = r["default"] if k in ("mark", "vent_text") else azar.choice(r["enum"]) if "enum" in r else round(azar.uniform(r["minimum"], r["maximum"]), 2)
        v["hold"] = azar.choice(["Pestañas", "Pestañas", "Bridas"])
        try:
            contrato.validar_cotas("termica", v)
        except ValueError:
            continue
        lista.append(v)
    return lista


elegidos = [int(p[7:]) for p in PARTES if p.startswith("taller-")]
if elegidos:
    casos = [{**PARTIDA, "hold": "Pestañas"}, {**PARTIDA, "hold": "Pestañas", "boxH": 42}, *al_azar(random.Random(7), 2)]
    refs = taller(casos)
    for i in elegidos:
        v, ref = casos[i], refs[i]
        ruta = destino / f"caja-{i}.json"
        ruta.write_text(json.dumps(diseno(v)), encoding="utf-8")
        doc = modelo.importar(ruta, compartida=True)
        igual(doc, ref, v)
        assert modelo.valores_actuales(doc, "termica") == v
        w = casos[(i + 1) % len(casos)]
        compartir(doc, str(i), v, "termica")
        parametricas.aplicar(doc, "termica", w, [], [], {"herramienta": "aplicar_cambio"})
        igual(doc, refs[(i + 1) % len(casos)], ("edición", v, w))
        App.closeDocument(doc.Name)
    print(f"{len(elegidos)} cajas creadas y editadas coinciden con el Taller.", flush=True)

if "documentos" in PARTES:
    # «Probar las 19 plantillas» admite el informe que guardó un banco anterior, sin las cotas nuevas.
    from cotas3d_fc.prueba19 import completar_estado
    informe = completar_estado("termica", {"revision": 1, "parametros": {"pared_mm": 3}})
    assert informe["revision"] == 1 and informe["parametros"] == {"altura_caja_mm": 24, "sujecion_placa": "Bridas",
        "grosor_placa_mm": 1.6, "ancho_pestana_mm": 4, "grosor_pestana_mm": 1, "gancho_mm": .6,
        "angulo_ranuras_grados": 0, "texto_calado": "AIRE", "tamano_texto_mm": 10, "angulo_paredes_grados": 0, "pared_mm": 3}, informe
    antiguo = destino / "banco-anterior"
    if not antiguo.exists():
        datos = subprocess.run(["git", "archive", ANTERIOR, "complementos/freecad/Cotas3D"], cwd=RAIZ,
                               capture_output=True, check=True).stdout
        with tarfile.open(fileobj=io.BytesIO(datos)) as tar:
            tar.extractall(antiguo, filter="data")
    archivo = destino / f"caja-anterior-{os.getpid()}.FCStd"
    ident = str(uuid.uuid4())
    partida = {k: x for k, x in PARTIDA.items() if k not in NUEVAS}
    (destino / "anterior.json").write_text(json.dumps(diseno(partida)), encoding="utf-8")
    crear = f"""
import FreeCAD, sys, json
sys.path.insert(0, {str(antiguo / "complementos/freecad/Cotas3D")!r})
from cotas3d_fc import modelo
from cotas3d_fc.adaptador import compartir
doc = modelo.importar({str(destino / "anterior.json")!r}, compartida=True)
compartir(doc, {ident!r}, json.loads({json.dumps(partida)!r}), "termica")
doc.saveAs({str(archivo)!r})
"""
    p = subprocess.run([sys.executable, "-c", crear], capture_output=True, text=True, timeout=300,
                       env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"))
    assert archivo.exists(), p.stderr[-2000:]
    doc = App.openDocument(str(archivo))
    adaptador = Adaptador(destino / "ordenes")
    sesion = Sesion.__new__(Sesion)
    sesion.adaptador, sesion.doc = adaptador, None

    def orden(nombre, **extra):
        res = adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre,
                                  "argumentos": dict(extra, cad="freecad", pieza_id=ident)})
        assert "error" not in res, res
        return res

    def enviar(**cambios):
        """Taller envía siempre el diseño completo."""
        r = orden("estado_pieza")
        return sesion.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": ident, "revision": r["revision"],
                                "accion": "enviar", "diseno": diseno({**r["valores_taller"], **cambios})})

    def arbol():
        return [o.Name for o in doc.Objects]

    def en_hoja(k):
        return bool(doc.Parametros.getCellFromAlias(contrato.PARAM.get(k, "Opcion" + k)))

    inicio = arbol()
    r = orden("estado_pieza")
    assert r["revision"] == 0 and r["valores_taller"] == PARTIDA and r["parametros"]["sujecion_placa"] == "Bridas", r
    # El alumno añade un taladro a la base, apoyado en los planos del cuerpo.
    cuerpo = receta.cuerpos(doc)[0]
    croquis = cuerpo.newObject("Sketcher::SketchObject", "Croquis")
    import Part
    croquis.addGeometry(Part.Circle(App.Vector(85, 25, 0), App.Vector(0, 0, 1), 1.5), False)
    taladro = cuerpo.newObject("PartDesign::Pocket", "MiTaladro")
    taladro.Profile, taladro.Reversed, taladro.Length = croquis, True, 5
    doc.recompute()
    inicio = arbol()
    # Un cambio de siempre no rehace nada ni añade filas.
    r = enviar(wall=3)
    assert r["medidas"]["receta"]["envolvente_mm"][2] == 31 and arbol() == inicio and not any(map(en_hoja, NUEVAS)), r["medidas"]
    assert r["valores_taller"] == {**PARTIDA, "wall": 3}
    r = enviar(wall=2, tabW=6)
    assert arbol() == inicio and not en_hoja("tabW"), "Con bridas, el ancho de la pestaña no cambia la pieza."
    # Al pedir pestañas y más altura, el documento se pone al día y conserva lo del alumno.
    r = enviar(hold="Pestañas", boxH=42)
    assert r["valores_taller"]["boxH"] == 42 and all(map(en_hoja, NUEVAS)) and r["medidas"]["operaciones_propias"] == ["MiTaladro"], r
    v = {**PARTIDA, "hold": "Pestañas", "boxH": 42}
    igual(doc, taller([v])[0], "documento anterior con pestañas")
    # Claude: simular, aplicar y deshacer.
    sim = orden("simular_cambio", cambios={"altura_caja_mm": 56})
    assert sim["previsto"]["envolvente_mm"][2] == 56, sim
    r = orden("aplicar_cambio", simulacion_id=sim["simulacion_id"])
    assert r["parametros"]["altura_caja_mm"] == 56
    r = orden("deshacer", revision=r["revision"])
    assert r["parametros"]["altura_caja_mm"] == 42
    r = orden("deshacer", revision=r["revision"])
    assert r["valores_taller"] == PARTIDA, r["valores_taller"]
    igual(doc, taller([PARTIDA])[0], "deshecho hasta la caja anterior")
    # En la hoja.
    hoja = doc.Parametros
    hoja.set(hoja.getCellFromAlias("Opcionhold"), "'Pestañas")
    hoja.set(hoja.getCellFromAlias("AlturaCaja"), "35 mm")
    doc.recompute()
    r = orden("medir")
    assert r["valores_taller"] == {**PARTIDA, "hold": "Pestañas", "boxH": 35}, r["valores_taller"]
    igual(doc, taller([r["valores_taller"]])[0], "cambio en la hoja")
    # Una pestaña que se partiría se rechaza y la pieza queda como estaba.
    mal = adaptador.ejecutar({"protocolo": "1.0", "herramienta": "simular_cambio", "argumentos":
                              {"cad": "freecad", "pieza_id": ident, "cambios": {"grosor_pestana_mm": 2, "gancho_mm": 1, "altura_apoyo_mm": 3, "centro_usb_mm": 5}}})
    assert mal.get("error") == "regla_incumplida" and "4 %" in mal["mensaje"], mal
    ruta = destino / f"guardada-{os.getpid()}.FCStd"
    doc.saveAs(str(ruta))
    App.closeDocument(doc.Name)
    doc = App.openDocument(str(ruta))
    assert orden("estado_pieza")["valores_taller"]["boxH"] == 35
    App.closeDocument(doc.Name)
    print("Un documento anterior conserva su árbol, admite las cotas nuevas y se deshace.", flush=True)
