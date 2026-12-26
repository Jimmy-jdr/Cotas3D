"""Operaciones propias del alumno: Taller y Claude comprueban la receta de Cotas3D y conservan lo que se añade.
Uso, con el Python de FreeCAD: python pruebas/cambios-propios.py [plantilla ...]"""
import copy, json, os, sys, tempfile, uuid
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
import FreeCAD as App
import Part
from cotas3d_catalogo import PLANTILLAS_EDITABLES, ErrorOrden
from cotas3d_fc import modelo
from cotas3d_fc.adaptador import Adaptador
from cotas3d_fc.conexion import Sesion

V = App.Vector
NATIVAS_CON_ARBOL = ["arandela", "casquillo", "hex", "viga", "puente", "abrazadera", "organizador", "placa",
                     "escuadra", "carril", "corredera", "termica", "bisagra", "caja", "carcasa", "garita", "calibre"]
BLOQUES = ["engranaje", "llavero"]
CAMBIO = {"arandela": {"height": 3}, "casquillo": {"height": 14}, "hex": {"height": 14}, "viga": {"length": 125},
          "puente": {"height": 22}, "abrazadera": {"wall": 3.5}, "organizador": {"height": 32}, "placa": {"pitch": 17},
          "escuadra": {"length": 64}, "carril": {"width": 14}, "corredera": {"height": 28}, "termica": {"gap": .35},
          "bisagra": {"height": 34}, "caja": {"length": 70}, "carcasa": {"margin": 10}, "garita": {"dia": 80},
          "engranaje": {"height": 9}, "llavero": {"height": 3.4}, "calibre": {"height": 5}}


class Pieza:
    """Una pieza enviada desde Taller a un banco sin interfaz."""
    def __init__(self, tipo, carpeta, **valores):
        self.tipo = tipo
        self.sesion = Sesion.__new__(Sesion)
        self.sesion.adaptador = Adaptador(carpeta)
        self.sesion.doc = None
        self.id = str(uuid.uuid4())
        self.diseno = json.loads((BANCO / "ensayos-c" / (tipo + ".json")).read_text(encoding="utf-8"))
        self.diseno["values"].update(valores)
        self.estado = self.enviar(revision=None)

    @property
    def doc(self):
        return self.sesion.adaptador.documento(self.id)

    def enviar(self, revision="actual", **valores):
        d = copy.deepcopy(self.diseno)
        d["values"].update(valores)
        rev = self.estado["revision"] if revision == "actual" else revision
        self.estado = self.sesion.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": self.id,
                                            "revision": rev, "accion": "enviar", "diseno": d})
        self.diseno = d
        return self.estado

    def orden(self, nombre, **extra):
        return self.sesion.adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre,
                                               "argumentos": {"cad": "freecad", "pieza_id": self.id, **extra}})

    def cerrar(self):
        App.closeDocument(self.doc.Name)


def punto_interior(forma, r):
    b = forma.BoundBox
    for z in (.5, .3, .1, .7, .04):
        for i in range(1, 30):
            for j in range(1, 30):
                p = V(b.XMin + b.XLength * i / 30, b.YMin + b.YLength * j / 30, b.ZMin + b.ZLength * z)
                if all(forma.isInside(p + V(x, y, 0), 1e-3, False) for x, y in ((0, 0), (r, 0), (-r, 0), (0, r), (0, -r))):
                    return p
    raise AssertionError("Sin punto interior")


def taladrar(doc, cuerpo, nombre="MiTaladro", punto=None, radio=.4):
    """Como un alumno: croquis nuevo, sin acotar, y vaciado pasante al final del árbol."""
    p = punto or punto_interior(cuerpo.Shape, radio * 1.5)
    antes = cuerpo.Shape.Volume
    croquis = cuerpo.newObject("Sketcher::SketchObject", "Sketch")
    croquis.Placement.Base = V(0, 0, p.z)
    croquis.addGeometry(Part.Circle(V(p.x, p.y, 0), V(0, 0, 1), radio))
    op = cuerpo.newObject("PartDesign::Pocket", "Pocket")
    op.Label, op.Profile, op.Type, op.Midplane = nombre, croquis, 1, True
    doc.recompute()
    assert "Invalid" not in op.State and cuerpo.Shape.Volume < antes - .01, "El taladro de prueba no corta la pieza"
    return op


def sin_errores(doc):
    assert not [o.Label for o in doc.Objects if "Invalid" in o.State], [o.Label for o in doc.Objects if "Invalid" in o.State]


def arbol(tipo, carpeta):
    p = Pieza(tipo, carpeta)
    limpio = p.orden("medir")
    assert "error" not in limpio, limpio
    assert "operaciones_propias" not in limpio["medidas"], limpio["medidas"]
    op = taladrar(p.doc, p.doc.Cuerpo)
    m = p.orden("medir")
    assert "error" not in m, (tipo, m)
    assert m["medidas"]["operaciones_propias"] == ["MiTaladro"], m["medidas"]
    assert m["medidas"]["volumen_mm3"] < limpio["medidas"]["volumen_mm3"] - .01, "Las medidas deben ser las de la pieza final"
    assert abs(m["medidas"]["receta"]["volumen_mm3"] - limpio["medidas"]["volumen_mm3"]) < .01
    # Taller cambia una cota: la pieza cambia y el taladro sigue.
    e = p.enviar(**CAMBIO[tipo])
    assert e["revision"] == 1 and e["medidas"]["operaciones_propias"] == ["MiTaladro"], e
    assert p.doc.getObject(op.Name) is op and p.doc.Cuerpo.Tip is op
    assert e["medidas"]["volumen_mm3"] < e["medidas"]["receta"]["volumen_mm3"] - .01, "El taladro ya no corta"
    sin_errores(p.doc)
    # Claude deshace; se guarda, se cierra, se abre y se vuelve a editar.
    d = p.orden("deshacer", revision=1)
    assert "error" not in d and d["medidas"]["operaciones_propias"] == ["MiTaladro"], d
    assert abs(d["medidas"]["volumen_mm3"] - m["medidas"]["volumen_mm3"]) < .01
    g = p.orden("guardar")
    assert "error" not in g, g
    p.cerrar()
    App.openDocument(g["archivo"])
    p.estado = p.orden("estado_pieza")
    assert "error" not in p.estado and p.estado["medidas"]["operaciones_propias"] == ["MiTaladro"], p.estado
    e = p.enviar(**CAMBIO[tipo])
    assert e["revision"] == 3 and e["medidas"]["operaciones_propias"] == ["MiTaladro"], e
    p.cerrar()
    print(tipo + ": taladro propio conservado al medir, cambiar, deshacer, guardar y reabrir.", flush=True)


def bloque(tipo, carpeta):
    """Las plantillas que aún llegan como bloque admiten operaciones en un cuerpo propio apoyado en el bloque."""
    p = Pieza(tipo, carpeta)
    propio = p.doc.addObject("PartDesign::Body", "Body")
    propio.Label = "Mi versión"
    propio.BaseFeature = p.doc.Cuerpo
    p.doc.recompute()
    taladrar(p.doc, propio)
    m = p.orden("medir")
    assert "error" not in m and m["medidas"]["cuerpos_propios"] == ["Mi versión"], m
    antes = propio.Shape.Volume
    e = p.enviar(**CAMBIO[tipo])
    assert e["revision"] == 1 and abs(propio.Shape.Volume - antes) > .01, "El cuerpo propio no sigue a la pieza"
    sin_errores(p.doc)
    p.cerrar()
    print(tipo + ": cuerpo propio sobre el bloque conservado y actualizado.", flush=True)


def reconstruccion(carpeta):
    """Cambios que obligan a rehacer operaciones de la receta."""
    for tipo, cambio in [("placa", {"cols": 1}), ("placa", {"sink": 4}), ("organizador", {"cols": 2})]:
        p = Pieza(tipo, carpeta)
        # Cerca de la esquina hay material antes y después del cambio.
        op = taladrar(p.doc, p.doc.Cuerpo, punto=V(1, 1, 2), radio=.3)
        e = p.enviar(**cambio)
        assert e["medidas"]["operaciones_propias"] == ["MiTaladro"] and p.doc.Cuerpo.Tip is op, e
        assert e["medidas"]["volumen_mm3"] < e["medidas"]["receta"]["volumen_mm3"] - .1, e["medidas"]
        nombres = [o.Name for o in p.doc.Cuerpo.Group]
        assert nombres[-2:] == [op.Profile[0].Name, op.Name], nombres
        d = p.orden("deshacer", revision=1)
        assert "error" not in d and d["medidas"]["operaciones_propias"] == ["MiTaladro"], d
        sin_errores(p.doc)
        p.cerrar()
        print(f"{tipo} {cambio}: receta rehecha con el taladro propio al final.", flush=True)


def cuerpos_separados(carpeta):
    """Tapas y platos: lo añadido va con su cuerpo, y los cuerpos se añaden o se quitan con las cotas."""
    def taladro_en_tapa(p, op, tapa):
        """El taladro sigue en el mismo punto de la tapa, esté donde esté la tapa."""
        centro = op.Profile[0].Geometry[0].Center
        x, y = tapa.OrigenX.Value + centro.x, tapa.OrigenY.Value + centro.y
        assert not tapa.Shape.isInside(V(x, y, .5), 1e-3, False), "No hay taladro en su sitio de la tapa"
        assert tapa.Shape.isInside(V(x + 1, y, .5), 1e-3, False), "La tapa no está donde debe"
        return x

    for tipo, cambio, otro in [("caja", {"length": 90}, {"closure": "Tornillos"}), ("corredera", {"length": 90}, None),
                               ("carcasa", {"margin": 14}, {"mount": "Orejetas"})]:
        p = Pieza(tipo, carpeta)
        tapa = next(o for o in p.doc.Objects if o.Label.startswith("Tapa") and o.TypeId == "PartDesign::Body")
        op = taladrar(p.doc, tapa, punto=V(6, 6, 1))
        antes = taladro_en_tapa(p, op, tapa)
        e = p.enviar(**cambio)
        assert e["medidas"]["operaciones_propias"] == ["MiTaladro"] and taladro_en_tapa(p, op, tapa) > antes + 5, e
        if otro:
            e = p.enviar(**otro)
            assert e["medidas"]["operaciones_propias"] == ["MiTaladro"] and tapa.Tip is op, e
            taladro_en_tapa(p, op, tapa)
        d = p.orden("deshacer", revision=e["revision"])
        assert "error" not in d and d["medidas"]["operaciones_propias"] == ["MiTaladro"], d
        sin_errores(p.doc)
        p.cerrar()
        print(f"{tipo}: el taladro de la tapa se mueve con ella.", flush=True)

    p = Pieza("garita", carpeta)
    platos = lambda: [o.Label for o in p.doc.Objects if o.TypeId == "PartDesign::Body"]
    techo = next(o for o in p.doc.Objects if o.Label == "Techo")
    op = taladrar(p.doc, techo, punto=V(3, 3, 1))
    total = len(p.doc.Objects)
    for n in (6, 2, 4):
        e = p.enviar(count=n)
        assert e["medidas"]["solidos"] == n + 2 and len(platos()) == n + 2, (n, e, platos())
        assert p.doc.getObject(techo.Name) is techo and techo.Tip is op
        taladro_en_tapa(p, op, techo)
    sin_errores(p.doc)
    assert len(p.doc.Objects) == total, "Quedan restos de los platos quitados"
    ultimo = next(o for o in p.doc.Objects if o.Label == "Plato 4")
    taladrar(p.doc, ultimo, "Taladro del plato", punto=V(p.diseno["values"]["dia"] / 2 - 12.5, 6, 1))
    nombres = [o.Name for o in p.doc.Objects]
    try:
        p.enviar(count=3); raise AssertionError("Debía rechazarse")
    except ErrorOrden as x:
        assert "«Plato 4»" in str(x) and "«Taladro del plato»" in str(x), x
    assert [o.Name for o in p.doc.Objects] == nombres and p.orden("medir")["medidas"]["solidos"] == 6
    g = p.orden("guardar"); p.cerrar(); App.openDocument(g["archivo"])
    p.estado = p.orden("estado_pieza"); p.diseno["values"]["count"] = 4
    e = p.enviar(count=5)
    assert sorted(e["medidas"]["operaciones_propias"]) == ["MiTaladro", "Taladro del plato"], e
    p.cerrar()
    print("garita: platos añadidos y quitados sin tocar lo propio.", flush=True)


def limites(carpeta):
    # Un redondeo apoyado en operaciones que habría que rehacer: se rechaza sin tocar nada y se dice cuál es.
    p = Pieza("placa", carpeta)
    redondeo = p.doc.Cuerpo.newObject("PartDesign::Chamfer", "Chamfer")
    redondeo.Label = "Mi chaflán"
    aristas = [f"Edge{i}" for i, a in enumerate(p.doc.Matriz.Shape.Edges, 1)
               if len(a.Vertexes) == 2 and abs(a.Vertexes[0].Z - a.Vertexes[1].Z) > 3 and a.BoundBox.XMax < .01 and a.BoundBox.YMax < .01]
    redondeo.Base = (p.doc.Matriz, aristas[:1]); redondeo.Size = 1
    p.doc.recompute(); sin_errores(p.doc)
    e = p.enviar(pitch=17)
    assert e["medidas"]["operaciones_propias"] == ["Mi chaflán"], e
    volumen = p.doc.Cuerpo.Shape.Volume; nombres = [o.Name for o in p.doc.Objects]
    try:
        p.enviar(cols=1); raise AssertionError("Debía rechazarse")
    except ErrorOrden as x:
        assert "«Mi chaflán»" in str(x), x
    assert [o.Name for o in p.doc.Objects] == nombres and abs(p.doc.Cuerpo.Shape.Volume - volumen) < 1e-6
    assert p.orden("estado_pieza")["parametros"]["columnas"] == 3
    p.cerrar()

    # Una operación propia que no puede recalcularse con las cotas nuevas: se revierte y se nombra.
    p = Pieza("viga", carpeta)
    chaflan = p.doc.Cuerpo.newObject("PartDesign::Chamfer", "Chamfer")
    chaflan.Label = "Chaflán grande"
    arista = next(f"Edge{i}" for i, a in enumerate(p.doc.Base.Shape.Edges, 1) if a.BoundBox.ZMin > p.diseno["values"]["height"] - .01)
    chaflan.Base = (p.doc.Base, [arista]); chaflan.Size = p.diseno["values"]["height"] - .5
    p.doc.recompute(); sin_errores(p.doc)
    try:
        p.enviar(height=p.diseno["values"]["height"] - 1); raise AssertionError("Debía rechazarse")
    except ErrorOrden as x:
        assert "«Chaflán grande»" in str(x), x
    sin_errores(p.doc)
    # Si la operación propia ya estaba rota, no impide leer la pieza desde Taller.
    chaflan.Size = 500; p.doc.recompute()
    m = p.orden("medir")
    assert "error" not in m and "Chaflán grande" in m["medidas"]["aviso"], m
    p.cerrar()

    # Cambiar la propia receta sí es un conflicto, con una explicación.
    p = Pieza("escuadra", carpeta)
    corte = next(o for o in p.doc.Cuerpo.Group if o.TypeId == "PartDesign::Pocket")
    corte.setExpression("Length", None); corte.Length = 1
    p.doc.recompute()
    m = p.orden("medir")
    assert m.get("error") == "regeneracion_fallida" and "operación nueva" in m["mensaje"], m
    p.cerrar()

    # Un cuerpo propio aparte no estorba.
    p = Pieza("corredera", carpeta)
    aparte = p.doc.addObject("PartDesign::Body", "Body"); aparte.Label = "Soporte mío"
    m = p.orden("medir")
    assert "error" not in m and m["medidas"]["solidos"] == 2 and m["medidas"]["cuerpos_propios"] == ["Soporte mío"], m
    assert p.enviar(**CAMBIO["corredera"])["revision"] == 1
    p.cerrar()
    # Documentos creados con el banco 1.4.0: no llevan el registro de operaciones de la receta.
    for tipo, cambio in (("placa", {"cols": 1}), ("escuadra", {"length": 64})):
        p = Pieza(tipo, carpeta)
        p.doc.Parametros.removeProperty("OperacionesCotas")
        op = taladrar(p.doc, p.doc.Cuerpo, punto=V(1, 1, 2), radio=.3)
        e = p.enviar(**cambio)
        assert e["medidas"]["operaciones_propias"] == ["MiTaladro"] and p.doc.Cuerpo.Tip is op, e
        p.cerrar()
    print("Límites: aviso con el nombre de la operación y pieza intacta.", flush=True)


def main():
    pedidas = sys.argv[1:]
    with tempfile.TemporaryDirectory() as temp:
        carpeta = Path(temp)
        for tipo in pedidas or NATIVAS_CON_ARBOL + BLOQUES + ["reconstruccion", "cuerpos_separados", "limites"]:
            if tipo == "reconstruccion": reconstruccion(carpeta)
            elif tipo == "cuerpos_separados": cuerpos_separados(carpeta)
            elif tipo == "limites": limites(carpeta)
            else: (bloque if tipo in BLOQUES else arbol)(tipo, carpeta)
    print("Operaciones propias del alumno: correctas.", flush=True)


if __name__ == "__main__":
    main()
