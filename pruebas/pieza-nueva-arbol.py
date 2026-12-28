"""«Pieza nueva» cambiada en el árbol de FreeCAD: borrar, suprimir, editar croquis e intercalar operaciones.
Taller y Claude siguen aceptando la pieza y sus cotas se siguen pudiendo cambiar.
Uso, con el Python de FreeCAD: python pruebas/pieza-nueva-arbol.py"""
import copy, json, sys, tempfile, uuid
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(BANCO))
import FreeCAD as App
import Part
from cotas3d_fc import impresion, libre
from cotas3d_fc.adaptador import Adaptador
from cotas3d_fc.conexion import Sesion

V = App.Vector
EJEMPLO = json.loads((RAIZ / "ejemplos/intercambio/libre.json").read_text(encoding="utf-8"))
def op(n, tipo, **cambios):
    d = {"type": tipo, **{p["id"]: p["value"] for p in libre.CATALOGO["operaciones"][tipo]}, **cambios}
    return {"op%d_%s" % (n, k): x for k, x in d.items()}
PIEZA = {"base": "Placa", **{p["id"]: p["value"] for p in libre.CATALOGO["bases"]["Placa"]}, "corner": "Redondeo", "cornerR": 4, "top": "Chaflán",
         **op(1, "Taladro", place="Desde los bordes", x=15, y=12, cols=3, px=12), **op(2, "Hueco", w=10, l=6),
         **op(3, "Taladro", place="Desde los bordes", x=65, y=36, cols=2, px=7, rows=2, py=7)}


class Pieza:
    """Una pieza enviada desde Taller. «leer» y «enviar» son lo que hace Taller; «medir», lo que hace Claude."""
    def __init__(self, valores=PIEZA):
        self.s = Sesion.__new__(Sesion); self.s.adaptador = Adaptador(tempfile.mkdtemp(dir=CARPETA)); self.s.doc = None
        self.id, self.rev = str(uuid.uuid4()), None
        self.enviar(valores)
    @property
    def doc(self): return self.s.adaptador.documento(self.id)
    def _contrato(self, accion, **extra):
        e = self.s.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": self.id, "accion": accion, **extra})
        self.rev = e["revision"]; self.v = e.get("valores_taller") or json.loads(self.doc.Parametros.ContratoCotas); self.m = e["medidas"]; return e
    def enviar(self, valores):
        d = copy.deepcopy(EJEMPLO); d["values"] = valores
        return self._contrato("enviar", revision=self.rev, diseno=d)
    def leer(self):
        self.doc.recompute(); e = self._contrato("leer")
        c = self.s.adaptador.ejecutar({"protocolo": "1.0", "herramienta": "medir", "argumentos": {"cad": "freecad", "pieza_id": self.id}})
        assert "error" not in c and c["medidas"] == self.m, c
        malas = [o.Label for o in self.doc.Objects if "Invalid" in o.State]; assert not malas, malas
        return e
    def borrar(self, *nombres):
        """Como la ventana de FreeCAD, que enlaza la operación siguiente, y como un guion, que no lo hace."""
        for n in nombres:
            o = self.doc.getObject(n)
            if ENLAZAR and o.isDerivedFrom("PartDesign::Feature"):self.doc.Cuerpo.removeObject(o)
            self.doc.removeObject(n)
        self.leer(); return self
    def cerrar(self): App.closeDocument(self.doc.Name)
    def deshacer(self):
        r = self.s.adaptador.ejecutar({"protocolo": "1.0", "herramienta": "deshacer", "argumentos": {"cad": "freecad", "pieza_id": self.id, "revision": self.rev}})
        assert "error" not in r, r; self.leer()
    def exacta(self, valores):
        assert self.v == libre.validar(valores), {k: (self.v.get(k), valores.get(k)) for k in {*self.v, *valores} if self.v.get(k) != valores.get(k)}
        libre.verificar(self.doc.Cuerpo.Shape, valores); assert "operaciones_modificadas" not in self.m, self.m


sin = lambda v, n: {k: x for k, x in v.items() if not k.startswith("op%d_" % n)}
def rechaza(hacer, *textos):
    try: hacer()
    except ValueError as x: assert all(t in str(x) for t in textos), x; return
    raise AssertionError("Debía rechazarse: " + str(textos))


with tempfile.TemporaryDirectory() as CARPETA:
    # Borrar del árbol quita la operación también en Taller, y la pieza sigue viva.
    for ENLAZAR in (True, False):
        p = Pieza(); p.borrar("Corte", "Perfil001"); p.exacta(sin(PIEZA, 2)); p.enviar({**p.v, "length": 90}); p.exacta({**sin(PIEZA, 2), "length": 90})
        p.deshacer(); p.exacta(sin(PIEZA, 2)); p.deshacer(); p.exacta(PIEZA)
        p.borrar("Taladro", "PatronColumnas"); p.exacta(sin(PIEZA, 1)); p.cerrar()
        # Solo la operación, dejando su croquis suelto; el borde; y la última.
        p = Pieza(); p.borrar("Corte"); p.exacta(sin(PIEZA, 2)); p.borrar("Borde001"); p.exacta({**sin(PIEZA, 2), "top": "Sin borde"})
        p.borrar("Borde"); p.exacta({**sin(PIEZA, 2), "top": "Sin borde", "corner": "Sin borde"}); p.cerrar()
        # Sin la repetición queda el primer agujero, donde estaba.
        p = Pieza(); p.borrar("PatronColumnas"); p.exacta({**PIEZA, "op1_cols": 1}); p.borrar("Matriz"); p.exacta({**PIEZA, "op1_cols": 1, "op3_cols": 1, "op3_rows": 1}); p.cerrar()
    centrada = {**PIEZA, **op(1, "Taladro", cols=3, px=12, d=3), **op(2, "Hueco", w=10, l=3, place="Desde los bordes", x=20, y=40)}
    p = Pieza(centrada); p.borrar("PatronColumnas"); p.exacta({**centrada, "op1_cols": 1, "op1_place": "Desde los bordes", "op1_x": 28, "op1_y": 25}); p.cerrar()
    disco = {"base": "Cilindro", **{x["id"]: x["value"] for x in libre.CATALOGO["bases"]["Cilindro"]}, **op(1, "Taladro", place="En círculo", pcd=30)}
    p = Pieza(disco); p.borrar("PatronCirculo"); p.exacta({**disco, "op1_place": "Desde el centro", "op1_x": 15, "op1_y": 0}); p.cerrar()
    p = Pieza(); p.doc.removeObject("Base"); rechaza(p.leer, "base", "Ctrl+Z"); p.cerrar()
    print("Borrar en el árbol: Taller recibe la pieza sin esa operación.", flush=True)

    # Lo mismo en las demás bases y caras: salientes, su taladro, textos, bordes y repeticiones.
    base = lambda b, **c: {"base": b, **{x["id"]: x["value"] for x in libre.CATALOGO["bases"][b]}, **c}
    CAJA = {**base("Caja abierta", corner="Redondeo", cornerR=3), **op(1, "Saliente", face="Suelo", form="Cilíndrico", bore="Con taladro", place="En las esquinas", margin=9),
            **op(2, "Texto", face="Frontal"), **op(3, "Hueco", face="Izquierda", w=8, l=5, cols=2, px=12)}
    p = Pieza(CAJA); p.exacta(CAJA); p.borrar("Texto"); p.exacta(sin(CAJA, 2)); p.enviar({**p.v, "height": 34, "wall": 3}); p.exacta({**sin(CAJA, 2), "height": 34, "wall": 3})
    p.borrar("PatronColumnas"); p.exacta({**sin(CAJA, 2), "height": 34, "wall": 3, "op3_cols": 1, "op3_place": "Desde los bordes", "op3_x": 19, "op3_y": 17})
    p.borrar("Borde"); assert p.v["corner"] == "Sin borde"; p.cerrar()
    maciza = {**CAJA, "op1_bore": "Macizo"}
    p = Pieza(CAJA); p.borrar("Corte"); p.exacta(maciza); p.enviar({**p.v, "op1_d": 9, "length": 90}); p.exacta({**maciza, "op1_d": 9, "length": 90}); p.enviar({**p.v, "op1_bore": "Con taladro"}); p.leer(); p.cerrar()
    DOBLE = {**CAJA, **op(1, "Saliente", face="Suelo", form="Cilíndrico", bore="Con taladro", cols=2, px=20)}
    p = Pieza(DOBLE); p.borrar("Corte"); p.exacta({**DOBLE, "op1_bore": "Macizo"}); p.borrar("PatronColumnas"); p.exacta({**DOBLE, "op1_bore": "Macizo", "op1_cols": 1, "op1_place": "Desde los bordes", "op1_x": 30, "op1_y": 25}); p.cerrar()
    p = Pieza(CAJA); p.borrar("Saliente"); p.exacta(sin(CAJA, 1)); p.enviar({**p.v, "width": 60}); p.exacta({**sin(CAJA, 1), "width": 60}); p.cerrar()
    # Avellanado por las dos caras: al borrar la boca de detrás queda el de delante, suelto o repetido; al borrar el taladro, nada.
    DOS = "Avellanado por las dos caras"
    for ENLAZAR in (True, False):
        for extra in ({"cols": 1}, {"cols": 3, "px": 12}, {"cols": 2, "px": 12, "rows": 2, "py": 14}, {"place": "En las esquinas", "margin": 8}):
            DOBLE = {**sin(PIEZA, 1), **op(1, "Taladro", **{"place": "Desde los bordes", "x": 15, "y": 12, "d": 4, "sink": 7, "seat": DOS, **extra})}
            if extra.get("cols") != 1:DOBLE = sin(DOBLE, 2)
            if extra.get("rows") or extra.get("margin"):DOBLE = sin(DOBLE, 3)
            una = {**DOBLE, "op1_seat": "Avellanado"}
            p = Pieza(DOBLE); p.exacta(DOBLE); taladro = p.doc.Taladro; p.borrar("BocaDetras", "CentrosDetras"); p.exacta(una)
            p.enviar({**p.v, "op1_d": 3.5, "length": 90}); p.exacta({**una, "op1_d": 3.5, "length": 90}); assert p.doc.Taladro.Name == taladro.Name
            p.enviar({**p.v, "op1_seat": DOS}); p.exacta({**DOBLE, "op1_d": 3.5, "length": 90}); p.enviar({**p.v, "op1_seat": "Sin avellanar"}); p.exacta({**DOBLE, "op1_d": 3.5, "length": 90, "op1_seat": "Sin avellanar"}); p.cerrar()
            p = Pieza(DOBLE); p.borrar("BocaDetras"); p.exacta(una); p.cerrar()
            p = Pieza(DOBLE); p.borrar("Taladro"); p.exacta(sin(DOBLE, 1)); p.enviar({**p.v, "length": 90}); p.exacta({**sin(DOBLE, 1), "length": 90}); assert not p.doc.getObject("BocaDetras"); p.cerrar()
    p = Pieza(CAJA); p.doc.removeObject("Hueco"); rechaza(p.leer, "hueco de la caja", "Ctrl+Z"); p.cerrar()
    PERFIL = {**base("Perfil en L", inner="Redondeo", innerR=3, corner="Chaflán", cornerR=4), **op(1, "Taladro", face="Ala vertical", cols=2, px=30), **op(2, "Texto", face="Ala horizontal", mode="Grabado")}
    p = Pieza(PERFIL); p.borrar("Borde"); p.exacta({**PERFIL, "inner": "Sin borde"}); p.borrar("Texto"); p.exacta({**sin(PERFIL, 2), "inner": "Sin borde"})
    p.doc.Centros.addGeometry(Part.Circle(V(15, 8, 0), V(0, 0, 1), 1), False); p.leer(); assert p.m["operaciones_modificadas"] == ["Taladro 1 · repetición"]
    p.enviar({**p.v, "height": 48}); assert p.m["operaciones_modificadas"] and round(p.m["envolvente_mm"][2], 3) == 48; p.cerrar()
    TUERCA = {**base("Hexágono", top="Chaflán"), **op(1, "Saliente", face="Lado 2", w=8, l=5), **op(2, "Taladro", face="Superior", d=16)}
    p = Pieza(TUERCA); p.borrar("Taladro"); p.exacta(sin(TUERCA, 2)); p.borrar("Saliente"); p.exacta(sin(sin(TUERCA, 2), 1)); p.enviar(CAJA); p.exacta(CAJA); p.cerrar()
    print("Borrar en las bases, caras y operaciones nuevas.", flush=True)

    # Un croquis cambiado a mano se conserva, manda en las medidas y admite cambios de cotas.
    p = Pieza(); vol = p.m["volumen_mm3"]; p.doc.Perfil.addGeometry(Part.Circle(V(40, 38, 0), V(0, 0, 1), 2), False); p.leer()
    assert p.v == libre.validar(PIEZA) and p.m["operaciones_modificadas"] == ["Base · Placa"] and p.m["volumen_mm3"] < vol - 50, p.m
    p.enviar({**PIEZA, "length": 90, "op1_d": 4}); assert [round(x, 3) for x in p.m["envolvente_mm"]] == [90, 50, 5] and p.m["operaciones_modificadas"]
    # Quitar, añadir y cambiar otras operaciones desde Taller no toca la cambiada.
    p.enviar({**sin(p.v, 2), **op(4, "Rejilla", w=12, l=8)}); assert p.doc.Perfil.GeometryCount == 5 and p.m["operaciones_modificadas"] == ["Base · Placa"]
    p.enviar({**p.v, "top": "Redondeo"}); p.enviar({**p.v, "bottom": "Chaflán", "bottomR": .5}); p.leer(); assert p.doc.Perfil.GeometryCount == 5
    rechaza(lambda: p.enviar(libre.validar({**disco})), "Base · Placa", "FreeCAD"); assert p.doc.Perfil.GeometryCount == 5; p.leer()
    p.cerrar()
    p = Pieza(); p.doc.Corte.Suppressed = True; p.leer(); assert p.m["operaciones_modificadas"] == ["Hueco o ranura 2"]
    rechaza(lambda: p.enviar({**p.v, "op2_shape": "Redondeados"}), "Hueco o ranura 2", "FreeCAD")
    p.enviar({**p.v, "op1_seat": "Avellanado", "op1_sink": 8}); assert p.doc.Corte.Suppressed; p.doc.Corte.Suppressed = False; p.leer(); assert "operaciones_modificadas" not in p.m
    p.enviar(sin(p.v, 2)); p.cerrar()
    # Un taladro cambiado de tipo y un borde al que se le quita una arista.
    p = Pieza(); p.doc.Taladro001.setExpression("Diameter", None); p.doc.Taladro001.Diameter = 3; p.leer(); assert p.m["operaciones_modificadas"] == ["Taladro 3 · repetición"]; p.cerrar()
    p = Pieza({**PIEZA, "top": "Sin borde"}); b = p.doc.Borde; b.Base = (b.Base[0], list(b.Base[1])[:3]); p.leer(); assert p.m["operaciones_modificadas"] == ["Esquinas · redondeo"]
    p.enviar({**p.v, "width": 60, "op2_w": 12}); assert len(b.Base[1]) == 3 and p.m["operaciones_modificadas"]; p.cerrar()
    print("Croquis y operaciones cambiados a mano: se conservan y mandan.", flush=True)

    # Una operación propia en medio del árbol, y otra al final.
    p = Pieza(); d = p.doc; c = d.Cuerpo; final = c.Tip; c.Tip = d.Borde001
    sk = c.newObject("Sketcher::SketchObject", "Sketch"); sk.addGeometry(Part.Circle(V(40, 40, 0), V(0, 0, 1), 1.5))
    mio = c.newObject("PartDesign::Pocket", "Pocket"); mio.Label, mio.Profile, mio.Type, mio.Midplane = "MiHueco", sk, 1, True
    d.recompute(); c.Tip = final; p.leer(); assert p.m["operaciones_propias"] == ["MiHueco"], p.m
    p.enviar({**p.v, "length": 95, "op1_seat": "Avellanado"}); p.leer(); assert p.m["operaciones_propias"] == ["MiHueco"] and "MiHueco" in [o.Label for o in c.Group]
    p.borrar("Corte", "Perfil001"); p.enviar({**p.v, "corner": "Chaflán"}); p.leer(); assert p.m["operaciones_propias"] == ["MiHueco"]
    # Guardar, cerrar y reabrir conserva lo que se sabe del árbol.
    d.Perfil.addGeometry(Part.Circle(V(60, 12, 0), V(0, 0, 1), 1), False); p.leer(); antes = p.m
    r = p.s.adaptador.ejecutar({"protocolo": "1.0", "herramienta": "guardar", "argumentos": {"cad": "freecad", "pieza_id": p.id}}); assert "error" not in r, r
    p.cerrar(); App.openDocument(r["archivo"]); p.leer(); assert p.m["operaciones_modificadas"] == antes["operaciones_modificadas"] and abs(p.m["volumen_mm3"] - antes["volumen_mm3"]) < .01
    print("Operaciones propias en medio del árbol, guardar y reabrir.", flush=True)

    # Ctrl+Z después de que Taller lea el cambio: vuelve lo borrado, y Taller recibe la pieza anterior.
    def a_mano(d, hacer):
        d.UndoMode = 1; d.openTransaction("A mano"); hacer(); d.commitTransaction(); d.recompute()
    q = Pieza(); d = q.doc; a_mano(d, lambda: [d.removeObject(n) for n in ("Corte", "Perfil001")]); q.leer(); q.exacta(sin(PIEZA, 2)); rev = q.rev
    d.undo(); q.leer(); q.exacta(PIEZA); assert q.rev > rev; rev = q.rev; q.leer(); assert q.rev == rev
    a_mano(d, lambda: d.Parametros.set(d.Parametros.getCellFromAlias("Largo"), "95 mm")); q.leer(); assert q.v["length"] == 95; rev = q.rev
    d.undo(); q.leer(); q.exacta(PIEZA); assert q.rev > rev; q.enviar({**PIEZA, "length": 85}); q.exacta({**PIEZA, "length": 85}); q.cerrar()
    # Igual en las plantillas.
    for nombre, celda in (("placa", "Altura"), ("arandela", "Altura")):
        ruta = RAIZ / ("ejemplos/intercambio/" + nombre + ".json"); q = Pieza.__new__(Pieza); q.s, q.id, q.rev = p.s, str(uuid.uuid4()), None
        dis = json.loads(ruta.read_text(encoding="utf-8")); q._contrato("enviar", revision=None, diseno=dis); v = q.v; d = q.doc; h = d.Parametros
        a_mano(d, lambda: h.set(h.getCellFromAlias(celda), "7 mm")); q.leer(); assert q.v != v; rev = q.rev
        d.undo(); q.leer(); assert q.v == v and q.rev > rev, (nombre, q.v, v); q.cerrar()
    print("Ctrl+Z después de adoptar un cambio: la pieza vuelve y Taller se entera.", flush=True)

    # Para imprimir desde FreeCAD: la malla lleva todo, también lo propio.
    import Mesh
    for formato in ("3mf", "stl"):
        ruta = Path(CARPETA) / ("pieza." + formato); impresion.exportar(p.doc, ruta)
        malla = Mesh.Mesh(str(ruta)); assert malla.isSolid() and abs(malla.Volume - p.doc.Cuerpo.Shape.Volume) < p.doc.Cuerpo.Shape.Volume * .002, (malla.Volume, p.doc.Cuerpo.Shape.Volume)
    p.cerrar()
print("Árbol de la pieza nueva en FreeCAD " + ".".join(App.Version()[:3]) + ": correcto")
