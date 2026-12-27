"""«Pieza nueva» en el uso diario: hoja a mano, operaciones propias, deshacer, guardar, reabrir, abrir el JSON y medir con Claude.
Uso, con el Python de FreeCAD: python pruebas/pieza-nueva-uso.py"""
import copy, json, sys, tempfile, uuid
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
import FreeCAD as App
import Part
from cotas3d_catalogo import ErrorOrden
from cotas3d_fc import contrato, libre, modelo
from cotas3d_fc.adaptador import Adaptador, adoptar_hoja
from cotas3d_fc.aula import reconocer
from cotas3d_fc.conexion import Sesion

V = App.Vector
EJEMPLO = json.loads((RAIZ / "ejemplos/intercambio/libre.json").read_text(encoding="utf-8"))
def op(n, tipo, **cambios):
    """Operación con las cotas de partida del catálogo."""
    d = {"type": tipo, **{p["id"]: p["value"] for p in libre.CATALOGO["operaciones"][tipo]}, **cambios}
    return {"op%d_%s" % (n, k): x for k, x in d.items()}
PLACA = {"base": "Placa", **{p["id"]: p["value"] for p in libre.CATALOGO["bases"]["Placa"]}}
PIEZA = {**PLACA, "length": 80, "width": 50, "height": 5, "corner": "Redondeo", "cornerR": 4, "top": "Chaflán", "topR": 1,
         **op(1, "Taladro", d=5, place="En las esquinas", margin=9), **op(2, "Rejilla", w=36, l=20, place="Centrado")}


class Banco:
    def __init__(self, carpeta):
        self.s = Sesion.__new__(Sesion); self.s.adaptador = Adaptador(carpeta); self.s.doc = None
        self.id, self.rev = str(uuid.uuid4()), None
    @property
    def doc(self): return self.s.adaptador.documento(self.id)
    def enviar(self, valores):
        d = copy.deepcopy(EJEMPLO); d["values"] = valores
        e = self.s.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": self.id, "revision": self.rev, "accion": "enviar", "diseno": d})
        self.rev = e["revision"]; return e
    def orden(self, nombre, **extra):
        return self.s.adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre, "argumentos": {"cad": "freecad", "pieza_id": self.id, **extra}})


def mia(doc, x, y, nombre="MiTaladro", radio=1):
    c = doc.Cuerpo; sk = c.newObject("Sketcher::SketchObject", "Sketch")
    sk.Placement.Base = V(0, 0, 2); sk.addGeometry(Part.Circle(V(x, y, 0), V(0, 0, 1), radio))
    o = c.newObject("PartDesign::Pocket", "Pocket"); o.Label, o.Profile, o.Type, o.Midplane = nombre, sk, 1, True
    doc.recompute(); assert "Invalid" not in o.State; return o
def sana(doc):
    malas = [o.Label for o in doc.Objects if "Invalid" in o.State]; assert not malas, malas
def rechaza(hacer, *textos):
    try: hacer()
    except (ErrorOrden, ValueError) as x:
        assert all(t in str(x) for t in textos), x; return
    raise AssertionError("Debía rechazarse: " + str(textos))


with tempfile.TemporaryDirectory() as carpeta:
    # Cada base sola, sin operaciones: tal como viene, con todos sus bordes y otra vez sin ellos.
    for nombre, cotas in libre.CATALOGO["bases"].items():
        sola = {"base": nombre, **{p["id"]: p["value"] for p in cotas}}
        bordes = {**sola, **{p["id"]: "Chaflán" for p in cotas if "choices" in p}}
        b = Banco(carpeta)
        for v in (sola, bordes, sola):
            b.enviar(v); libre.verificar(b.doc.Cuerpo.Shape, v); assert "error" not in b.orden("medir")
        App.closeDocument(b.doc.Name)
        b = Banco(carpeta); b.enviar(bordes); libre.verificar(b.doc.Cuerpo.Shape, bordes); App.closeDocument(b.doc.Name)
    print("Las bases, sin operaciones.", flush=True)

    # La hoja se lee bien y manda: cambiarla a mano recalcula la pieza y se adopta.
    b = Banco(carpeta); e = b.enviar(PIEZA); doc = b.doc; h = doc.Parametros
    assert e["valores_taller"] == libre.validar(PIEZA), e["valores_taller"]
    assert [round(x, 3) for x in e["medidas"]["envolvente_mm"]] == [80, 50, 5]
    celda = lambda alias: next(c for c in h.getUsedCells() if h.getAlias(c) == alias)
    print([o.Label for o in doc.Cuerpo.Group if o.isDerivedFrom("PartDesign::Feature")])
    h.set(celda("Largo"), "90 mm"); h.set(celda("Op1Diametro"), "6 mm"); h.set(celda("Altura"), "7 mm"); doc.recompute()
    assert adoptar_hoja(doc) and int(h.RevisionCotas) == 1
    nuevo = {**PIEZA, "length": 90, "op1_d": 6, "height": 7}
    libre.verificar(doc.Cuerpo.Shape, nuevo); sana(doc)
    # Una opción cambiada en la hoja rehace lo que haga falta.
    h.set(celda("Opcionop2_mesh"), "'Agujeros"); h.set(celda("Opciontop"), "'Redondeo"); h.set(celda("Opcionop1_seat"), "'Avellanado"); h.set(celda("Op1Avellanado"), "9 mm"); doc.recompute()
    assert adoptar_hoja(doc)
    nuevo.update(op2_mesh="Agujeros", top="Redondeo", op1_seat="Avellanado", op1_sink=9)
    libre.verificar(doc.Cuerpo.Shape, nuevo); sana(doc)
    # Una cota imposible se rechaza con el aviso del Taller y no se adopta.
    previa = h.ContratoCotas; h.set(celda("Op1Margen"), "2 mm"); doc.recompute()
    rechaza(lambda: adoptar_hoja(doc), "Taladro 1", "No cabe"); assert h.ContratoCotas == previa
    h.set(celda("Op1Margen"), "9 mm"); doc.recompute(); b.rev = int(h.RevisionCotas)
    # Tecleado como lo haría un alumno: negativo, con coma o sin unidad.
    c = Banco(carpeta); cil = {"base": "Cilindro", **{p["id"]: p["value"] for p in libre.CATALOGO["bases"]["Cilindro"]}, **op(1, "Hueco", w=6, l=4, place="Desde el centro", x=-8, y=5)}
    c.enviar(cil); hc = c.doc.Parametros; cc = lambda alias: next(k for k in hc.getUsedCells() if hc.getAlias(k) == alias)
    hc.set(cc("Op1PosicionX"), "-12 mm"); hc.set(cc("Op1PosicionY"), "-3,5 mm"); hc.set(cc("Altura"), "6"); c.doc.recompute()
    assert adoptar_hoja(c.doc); libre.verificar(c.doc.Cuerpo.Shape, {**cil, "op1_x": -12, "op1_y": -3.5, "height": 6}); sana(c.doc)
    hc.set(cc("Op1PosicionX"), "=-10 mm"); hc.set(cc("Op1MedidaX"), "7 mm"); c.doc.recompute(); assert adoptar_hoja(c.doc); sana(c.doc)
    libre.verificar(c.doc.Cuerpo.Shape, {**cil, "op1_x": -10, "op1_y": -3.5, "op1_w": 7, "height": 6}); App.closeDocument(c.doc.Name)
    print("Hoja: cotas, opciones y avisos correctos.", flush=True)

    # Operaciones propias: siguen al final al cambiar, añadir, quitar y deshacer.
    mio = mia(doc, 15, 25)
    for cambio in ({**nuevo, "length": 100}, {**nuevo, "length": 100, **op(3, "Hueco", w=8, l=4, shape="Redondeados", place="Desde los bordes", x=80, y=25)},
                   {k: x for k, x in nuevo.items() if not k.startswith("op1_")}, {**nuevo, "corner": "Chaflán"}):
        e = b.enviar(cambio); assert e["medidas"]["operaciones_propias"] == ["MiTaladro"], e
        assert doc.Cuerpo.Tip is mio and doc.Cuerpo.Group[-1] is mio; sana(doc)
        assert e["medidas"]["volumen_mm3"] < e["medidas"]["receta"]["volumen_mm3"] - 1
        assert len({h.getAlias(c) for c in h.getUsedCells() if h.getAlias(c)}) == len(libre.parametros(cambio)), "Sobran filas en la hoja"
    for _ in range(4):
        d = b.orden("deshacer", revision=b.rev); assert "error" not in d, d
        b.rev = d["revision"]; assert d["medidas"]["operaciones_propias"] == ["MiTaladro"]; sana(doc)
    assert json.loads(h.ContratoCotas) == libre.validar(nuevo)
    print("Operaciones propias conservadas al cambiar, añadir, quitar y deshacer.", flush=True)

    # Ctrl+Z de FreeCAD, guardar, cerrar, reabrir y seguir.
    b.enviar({**nuevo, "width": 60}); doc.undo(); doc.recompute()
    assert json.loads(h.ContratoCotas) == libre.validar(nuevo), "Ctrl+Z no devuelve la pieza"
    antes = b.rev; b.rev = b.s.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": b.id, "accion": "leer"})["revision"]; sana(doc)
    assert b.rev > antes, "Taller no hace caso de una revisión anterior a la suya"
    g = b.orden("guardar"); assert "error" not in g, g
    App.closeDocument(doc.Name); App.openDocument(g["archivo"]); doc = b.doc; h = doc.Parametros
    e = b.enviar({**nuevo, "width": 60, **op(3, "Taladro", d=3, place="Desde los bordes", x=15, y=45)})
    assert e["medidas"]["operaciones_propias"] == ["MiTaladro"]; sana(doc)
    # Un diseño imposible no toca nada.
    nombres, texto = [o.Name for o in doc.Objects], h.ContratoCotas
    rechaza(lambda: b.enviar({**nuevo, "op2_w": 95}), "Rejilla 2")
    rechaza(lambda: b.enviar({**PLACA, **op(1, "Rejilla"), "op1_opening": 50}), "Rejilla 1", "Abertura")
    rechaza(lambda: b.enviar({**PLACA, **op(1, "Rejilla"), **op(2, "Rejilla", dir="A lo largo de X")}), "Rejilla 2", "una sola pieza")
    rechaza(lambda: b.enviar({**nuevo, "op1_d": "5"}), "Taladro 1", "Diámetro")
    assert [o.Name for o in doc.Objects] == nombres and h.ContratoCotas == texto
    print("Ctrl+Z, guardar, reabrir y rechazos correctos.", flush=True)

    # Claude la mide y la lee; con un nombre que no existe, el aviso es claro y no pasa nada.
    m = b.orden("medir"); assert "error" not in m and m["plantilla"] == "libre", m
    p = b.orden("describir_parametros"); assert "error" not in p, p
    c = b.orden("simular_cambio", cambios={"length": 85}); assert "largo_mm" in c.get("mensaje", ""), c
    assert h.ContratoCotas == texto; print("Claude, al pedir un cambio:", c["error"], flush=True)
    App.closeDocument(doc.Name)

    # El mismo diseño, abierto desde su archivo JSON y reconocido después.
    ruta = Path(carpeta) / "pieza.json"; ruta.write_text(json.dumps({**EJEMPLO, "values": PIEZA}), encoding="utf-8")
    pieza, valores = contrato.leer(ruta); assert pieza == "libre"
    doc = modelo.importar(ruta); assert doc and reconocer(doc); libre.verificar(doc.Cuerpo.Shape, PIEZA)
    App.closeDocument(doc.Name)
print("Uso de «Pieza nueva» en FreeCAD " + ".".join(App.Version()[:3]) + ": correcto")
