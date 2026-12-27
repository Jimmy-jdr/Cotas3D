"""«Exportar para imprimir» de FreeCAD: la misma postura que el Taller, un archivo por placa y el documento sin mover.

Uso: python postura.py CARPETA_DE_SALIDA [PARTE ...]   (con el Python de FreeCAD; necesita Node.js 22).
Partes: «plantillas», «nuevas» y «uso» (postura a mano, añadidos del alumno, archivos, impresora recordada y errores).
"""
import os
import tempfile
os.environ["HOME"] = os.environ["USERPROFILE"] = tempfile.mkdtemp()  # Preferencias propias de la prueba.
import FreeCAD as App
import Part
import json
import subprocess
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "complementos/freecad/Cotas3D"))
from cotas3d_fc import camas, impresion, modelo, node, postura, preferencias

NODE = node.detectar()["ruta"]
destino = Path(sys.argv[1]).resolve()
destino.mkdir(parents=True, exist_ok=True)
PARTES = sys.argv[2:] or ["plantillas", "nuevas", "uso"]


def nodo(*args, entrada=None):
    r = subprocess.run([NODE, "pruebas/postura-casos.mjs", *args], capture_output=True, text=True, encoding="utf-8", cwd=RAIZ, input=entrada)
    assert r.returncode == 0, r.stderr[-2000:]
    return json.loads(r.stdout)


CASOS = nodo("--disenos")
assert CASOS["reglas"] == postura.REGLAS, "Los umbrales de js/postura.js y postura.py no coinciden."


def abrir(d, nombre="diseno"):
    ruta = destino / f"{nombre}-{os.getpid()}.json"
    ruta.write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
    try:
        return modelo.importar(ruta)
    finally:
        ruta.unlink()


NS = {"m": "http://schemas.microsoft.com/3dmanufacturing/core/2015/02"}


def leer3mf(ruta):
    with zipfile.ZipFile(ruta) as z:
        assert z.testzip() is None and set(z.namelist()) == {"[Content_Types].xml", "_rels/.rels", "3D/3dmodel.model"}
        x = ElementTree.fromstring(z.read("3D/3dmodel.model"))
    objetos = []
    for o in x.iterfind(".//m:object", NS):
        V = [tuple(float(v.get(k)) for k in "xyz") for v in o.iterfind(".//m:vertex", NS)]
        T = [tuple(int(t.get(k)) for k in ("v1", "v2", "v3")) for t in o.iterfind(".//m:triangle", NS)]
        aristas = {}
        for t in T:
            for a, b in zip(t, (*t[1:], t[0])):
                aristas[a, b] = aristas.get((a, b), 0) + 1
        assert all(aristas.get((b, a)) == n for (a, b), n in aristas.items()), (ruta, o.get("name"), "malla abierta")
        vol = sum(V[a][0] * (V[b][1] * V[c][2] - V[b][2] * V[c][1]) + V[a][1] * (V[b][2] * V[c][0] - V[b][0] * V[c][2]) + V[a][2] * (V[b][0] * V[c][1] - V[b][1] * V[c][0]) for a, b, c in T) / 6
        objetos.append({"nombre": o.get("name"), "caja": [(min(v[k] for v in V), max(v[k] for v in V)) for k in range(3)], "volumen": vol})
    assert len(objetos) == len(x.findall(".//m:item", NS)) and all(set(i.keys()) == {"objectid"} for i in x.iterfind(".//m:item", NS))
    return objetos


def revisar(doc, plate, caso, ref=None):
    """Exporta el documento, relee los archivos y compara con el Taller."""
    antes = [(o.Name, o.Placement.toMatrix().A) for o in doc.Objects if hasattr(o, "Placement")]
    cama = camas.CAMAS[plate]
    plan = impresion.colocar(doc, cama)
    assert not plan["fuera"], (caso, plan["fuera"])
    archivos = impresion.escribir(destino / f"{caso.replace(' ', '-')}.3mf", plan)
    todos = []
    for ruta in archivos:
        objetos = leer3mf(ruta)
        for i, o in enumerate(objetos):
            assert o["caja"][2][0] == 0 and o["caja"][2][1] <= cama[2] + .01, (caso, o)
            assert all(o["caja"][k][0] >= -.01 and o["caja"][k][1] <= cama[k] + .01 for k in (0, 1)), (caso, o)
            for p in objetos[:i]:
                assert any(o["caja"][k][0] - p["caja"][k][1] >= 4.9 or p["caja"][k][0] - o["caja"][k][1] >= 4.9 for k in (0, 1)), (caso, o, p)
        todos += objetos
    assert abs(sum(o["volumen"] for o in todos) - sum(p.Shape.Volume for p in impresion.piezas(doc))) < .003 * sum(o["volumen"] for o in todos), caso
    assert antes == [(o.Name, o.Placement.toMatrix().A) for o in doc.Objects if hasattr(o, "Placement")], (caso, "se ha movido el documento")
    if ref:
        aqui = {b["nombre"]: b for b in plan["bloques"]}
        assert sorted(aqui) == sorted(c["nombre"] for c in ref["cuerpos"]) or len(aqui) == 1, (caso, sorted(aqui), [c["nombre"] for c in ref["cuerpos"]])
        assert len(plan["placas"]) == len(ref["placas"]), (caso, len(plan["placas"]), len(ref["placas"]))
        for c in ref["cuerpos"]:
            b = aqui.get(c["nombre"]) or plan["bloques"][0]
            m = b["medidas"][b["clave"]]
            assert (b["clave"], b["motivo"]) == (c["clave"], c["motivo"]), (caso, c["nombre"], b["clave"], b["motivo"], c)
            assert all(abs(x - y) < .06 for x, y in zip(m["tam"], c["tam"])), (caso, m["tam"], c["tam"])
            assert abs(m["soporte"] - c["soporte"]) <= max(10, .1 * c["soporte"]), (caso, c["nombre"], m["soporte"], c["soporte"])
            assert bool(postura.pide(m)) == any("Necesita soportes" in f for f in c["frases"]) or b["tipo"] == "puente", (caso, c)
    return plan, archivos


def lote(disenos, plate, nombre):
    refs = nodo(plate, entrada=json.dumps(disenos))
    for i, (d, ref) in enumerate(zip(disenos, refs)):
        doc = abrir(d)
        revisar(doc, plate, f"{nombre}-{d['id']}-{i + 1}", ref)
        App.closeDocument(doc.Name)
    print(f"{len(disenos)} diseños en {plate}: la misma postura y las mismas placas que el Taller; los archivos tocan la cama, caben y no se solapan.", flush=True)


if "plantillas" in PARTES:
    lote(CASOS["plantillas"], "A1 mini", "plantilla")
if "nuevas" in PARTES:
    lote([CASOS["repisa"], *CASOS["nuevas"]], "X1 / P1", "nueva")
if "uso" in PARTES:
    repisa = CASOS["repisa"]
    # Lo cambiado a mano en Taller se respeta, también después de guardar y abrir el documento.
    doc = abrir({**repisa, "postura": [{"cuerpo": "Pieza nueva", "arriba": "+Z"}], "plate": "A1 mini", "bed": [180, 180, 180]})
    assert impresion.impresoras(doc)[1] == "A1 mini"
    plan, _ = revisar(doc, "A1 mini", "a mano")
    assert plan["bloques"][0]["clave"] == "+Z" and plan["bloques"][0]["manual"], plan["bloques"][0]["clave"]
    texto = " ".join(plan["textos"][0][1])
    assert "La has cambiado a mano." in texto and "La postura recomendada no los necesita." in texto, texto
    ruta = destino / "a-mano.FCStd"
    doc.saveAs(str(ruta))
    App.closeDocument(doc.Name)
    doc = App.openDocument(str(ruta))
    assert impresion.colocar(doc, [256, 256, 256])["bloques"][0]["clave"] == "+Z"
    # Un documento de un banco anterior no lleva la nota: se calcula.
    doc.Parametros.removeProperty("ImpresionCotas3D")
    plan = impresion.colocar(doc, [256, 256, 256])
    assert plan["bloques"][0]["clave"] == "-Y" and "no necesita soportes" in plan["textos"][0][1][0], plan["textos"]
    # Lo que añade el alumno cuenta: un sólido suelto va aparte, y uno muy grande avisa de que no cabe.
    caja = doc.addObject("Part::Box", "Caja")
    caja.Label = "Tope <1> & «2»"
    caja.Placement.Base = App.Vector(200, 0, 50)
    doc.recompute()
    plan, archivos = revisar(doc, "X1 / P1", "con añadido")
    assert sorted(o["nombre"] for o in leer3mf(archivos[0])) == sorted(["Tope <1> & «2»", doc.Cuerpo.Label]), archivos
    for formato in ("3mf", "stl"):  # Tal como está, sin colocar.
        impresion.exportar(doc, destino / ("tal-como-esta." + formato))
    import Mesh
    [stl] = impresion.escribir(destino / "colocada.stl", plan)
    malla = Mesh.Mesh(str(stl))
    assert abs(malla.BoundBox.ZMin) < 1e-6 and abs(malla.Volume - sum(p.Shape.Volume for p in impresion.piezas(doc))) < 5, malla
    caja.Length = 500
    doc.recompute()
    plan = impresion.colocar(doc, [256, 256, 256])
    try:
        impresion.escribir(destino / "no-cabe.3mf", plan)
        raise AssertionError("Exporta algo que no cabe.")
    except ValueError as exc:
        assert "No cabe en la impresora elegida: Tope <1> & «2»." == str(exc), exc
    assert not list(destino.glob("no-cabe*"))
    App.closeDocument(doc.Name)
    # Un añadido en el propio cuerpo puede cambiar la postura: el banco mide la pieza real y no la que envió Taller.
    placa = next(d for d in CASOS["plantillas"] if d["id"] == "placa")
    doc = abrir(placa)
    assert impresion.colocar(doc, [256] * 3)["bloques"][0]["clave"] == "+Z"
    # Aquí el cuerpo se llama «Cuerpo» y no como en Taller: la postura a mano le llega igual.
    otro = abrir({**placa, "postura": [{"cuerpo": "Placa perforada", "arriba": "-Z"}]}, "otra")
    plan = impresion.colocar(otro, [256] * 3)
    assert plan["bloques"][0]["clave"] == "-Z" and plan["textos"][0][0] == otro.Label, plan["textos"]
    App.closeDocument(otro.Name)
    cuerpo = doc.Cuerpo
    b = cuerpo.Shape.BoundBox
    perfil = cuerpo.newObject("Sketcher::SketchObject", "Pie")
    p = [App.Vector(b.XMin + x, b.YMin + y, 0) for x, y in ((2, 2), (8, 2), (8, b.YLength - 2), (2, b.YLength - 2))]
    for a, c in zip(p, (*p[1:], p[0])):
        perfil.addGeometry(Part.LineSegment(a, c), False)
    extra = cuerpo.newObject("PartDesign::Pad", "Extra")
    extra.Profile = perfil
    extra.Length = 6
    extra.Reversed = True
    doc.recompute()
    if abs(cuerpo.Shape.BoundBox.ZMin + 6) > .01:
        extra.Reversed = False
        doc.recompute()
    assert abs(cuerpo.Shape.BoundBox.ZMin + 6) < .01, cuerpo.Shape.BoundBox
    plan, _ = revisar(doc, "X1 / P1", "pie por debajo")
    assert plan["bloques"][0]["clave"] == "-Z" and "No necesita soportes." in plan["textos"][0][1][0], (plan["bloques"][0]["clave"], plan["textos"])
    App.closeDocument(doc.Name)
    # La impresora se recuerda y no toca el resto de las preferencias.
    preferencias.modificar(lambda d: d.update(otra=1, impresora="H2D · una boquilla"))
    doc = abrir(placa)
    assert impresion.impresoras(doc)[1] == "H2D · una boquilla" and preferencias.leer()["otra"] == 1
    App.closeDocument(doc.Name)
    doc = abrir({**placa, "plate": "Personalizada", "bed": [120, 130, 140]})
    assert impresion.impresoras(doc)[0]["Personalizada"] == [120, 130, 140]
    App.closeDocument(doc.Name)
    # Una postura dañada se rechaza antes de crear nada.
    abiertos = set(App.listDocuments())
    for mala in ("-Z", {}, [1], [{"cuerpo": "A", "arriba": "Z"}], [{"cuerpo": "", "arriba": "+Z"}], [{"cuerpo": 5, "arriba": "+Z"}], [{"cuerpo": "A", "arriba": "+Z"}] * 41, None):
        try:
            abrir({**placa, "postura": mala})
            raise AssertionError(mala)
        except ValueError as exc:
            assert "postura de impresión no es válida" in str(exc), exc
    assert set(App.listDocuments()) == abiertos
    print("Postura a mano, documentos anteriores, añadidos del alumno, archivos, impresora recordada y errores: correctos.", flush=True)
print("Postura de impresión en FreeCAD " + ".".join(App.Version()[:3]) + ": correcta")
