"""Pestañas de «Pieza nueva»: la misma pieza que en el Taller, la placa entra sin tocar nada y no puede salir.
Uso, con el Python de FreeCAD: python pruebas/pestanas.py"""
import copy, json, os, subprocess, sys, tempfile, uuid
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
import FreeCAD as App
import Part
from cotas3d_fc import libre, modelo
from cotas3d_fc.adaptador import Adaptador, adoptar_hoja
from cotas3d_fc.conexion import Sesion
V = App.Vector
EJEMPLO = json.loads((RAIZ / "ejemplos/intercambio/libre.json").read_text(encoding="utf-8"))
casos = json.loads(subprocess.run([os.environ.get("NODE", "node"), "pruebas/pestanas-casos.mjs"], cwd=RAIZ, stdout=subprocess.PIPE, check=True, encoding="utf-8").stdout)


def placa(o, x, y, largo=20):
    """Una placa electrónica apoyada, con el borde en (x, y) y centrada con la pestaña."""
    dx, dy = libre.pestana(o)["fuera"]; a = o["tw"] / 2 + 2
    p = [V(x - dx * d + -dy * b, y - dy * d + dx * b, 0) for d, b in ((0, -a), (largo, -a), (largo, a), (0, a))]
    return Part.Face(Part.makePolygon(p + p[:1])).extrude(V(0, 0, o["board"]))


with tempfile.TemporaryDirectory() as carpeta:
    s = Sesion.__new__(Sesion); s.adaptador = Adaptador(carpeta); s.doc = None
    def enviar(ident, revision, valores):
        d = copy.deepcopy(EJEMPLO); d["values"] = valores
        return s.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": ident, "revision": revision, "accion": "enviar", "diseno": d})["revision"]
    for caso in casos:
        v = caso["values"]; medida = caso["medida"]["parts"][0]; ident = str(uuid.uuid4())
        revision = enviar(ident, None, v); doc = s.adaptador.documento(ident)
        leer = lambda: modelo.valores_actuales(doc, "libre")
        volumen = modelo.verificar(doc, "libre", leer())
        assert abs(volumen - medida["volumeMm3"]) < max(.01, volumen * 1e-6), (caso["nombre"], volumen, medida)
        b = doc.Cuerpo.Shape.BoundBox; aqui = [b.XMin, b.YMin, b.ZMin, b.XMax, b.YMax, b.ZMax]
        taller = json.dumps(medida["boundsMm"]); planos = [float(x) for x in __import__("re").findall(r"-?\d+(?:\.\d+)?(?:e-?\d+)?", taller)]
        assert max(abs(p - q) for p, q in zip(sorted(aqui), sorted(planos))) < .01, (caso["nombre"], aqui, taller)
        # La placa apoyada no toca la pieza; al levantarla 0,5 mm, choca con cada gancho.
        n = next(n for n in libre.numeros(v) if v["op%d_type" % n] == "Pestaña"); o = libre.operacion(v, n); suelo = libre.cara(v, o)["o"][2]
        for x, y in libre.centros(v, o):
            p = placa(o, x, y, 6); p.translate(V(0, 0, suelo + o["under"]))
            assert p.common(doc.Cuerpo.Shape).Volume < 1e-6, (caso["nombre"], "la placa no entra")
            p.translate(V(0, 0, .5)); assert p.common(doc.Cuerpo.Shape).Volume > .01, (caso["nombre"], "el gancho no sujeta")
        # Cada cota de la pestaña se puede cambiar a mano en la hoja.
        if caso["nombre"] in ("Caja para una placa", "Hacia Detrás"):
            for k, x in (("under", 8), ("board", 1.2), ("tw", 5.5), ("tt", 1.3), ("hook", .5), ("gap", .2)):
                clave = "op%d_%s" % (n, k); hoja = doc.Parametros
                hoja.set(hoja.getCellFromAlias(libre.alias(clave)), str(x) + " mm"); doc.recompute()
                adoptar_hoja(doc); assert leer()[clave] == x, (clave, leer()[clave]); modelo.verificar(doc, "libre", leer())
            revision = int(doc.Parametros.RevisionCotas)
        # Y girarla o quitarla desde el Taller.
        otro = {**leer(), "op%d_look" % n: "Delante" if o["look"] != "Delante" else "Izquierda"}
        try: libre.validar(otro)
        except ValueError: otro = leer()
        revision = enviar(ident, revision, otro); modelo.verificar(doc, "libre", leer())
        enviar(ident, revision, {k: x for k, x in otro.items() if not k.startswith("op%d_" % n)}); modelo.verificar(doc, "libre", leer())
        App.closeDocument(doc.Name)
        print(caso["nombre"], "correcta", flush=True)
print("Pestañas en FreeCAD", ".".join(App.Version()[:3]) + ": correctas")
