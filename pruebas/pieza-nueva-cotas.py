"""«Pieza nueva»: cada cota y cada opción se cambian a mano en la hoja de FreeCAD y la pieza queda como en el Taller.
Uso, con el Python de FreeCAD: python pruebas/pieza-nueva-cotas.py [BASE...]
Sin bases, las prueba todas, varias a la vez."""
import json, os, subprocess, sys, tempfile, uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "complementos/freecad/Cotas3D"))
import FreeCAD as App
from cotas3d_fc import libre
from cotas3d_fc.adaptador import Adaptador, adoptar_hoja
from cotas3d_fc.conexion import Sesion

EJEMPLO = json.loads((RAIZ / "ejemplos/intercambio/libre.json").read_text(encoding="utf-8"))
def base(nombre, **cambios):
    return {"base": nombre, **{p["id"]: p["value"] for p in libre.CATALOGO["bases"][nombre]}, **cambios}
def op(n, tipo, cara, **cambios):
    d = {"type": tipo, **{p["id"]: p["value"] for p in libre.CATALOGO["operaciones"][tipo]}, "face": cara, **cambios}
    return {"op%d_%s" % (n, k): x for k, x in d.items()}
BORDES = dict(top="Chaflán", topR=1, bottom="Redondeo", bottomR=1)
PIEZAS = {
    "Placa": {**base("Placa", height=16, corner="Redondeo", cornerR=5, **BORDES),
              **op(1, "Taladro", "Superior", place="En las esquinas", margin=9, seat="Avellanado"), **op(2, "Saliente", "Superior", bore="Con taladro", place="Desde los bordes", x=30, y=25, cols=2, px=26),
              **op(3, "Texto", "Frontal", size=7), **op(4, "Hueco", "Derecha", w=12, l=5, end="Ciego", depth=4, shape="Redondeados", cols=2, px=16), **op(5, "Rejilla", "Izquierda", w=20, l=7)},
    "Cilindro": {**base("Cilindro", outer=70, height=12, **BORDES),
                 **op(1, "Taladro", "Superior", place="En círculo", pcd=54, seat="Avellanado", sink=8), **op(2, "Saliente", "Superior", form="Cilíndrico", d=12, bore="Con taladro", end="Ciego", depth=9, bd=5),
                 **op(3, "Texto", "Superior", place="Desde el centro", x=0, y=-15, size=7, mode="Grabado"), **op(4, "Hueco", "Superior", place="Desde el centro", x=-3, y=14, w=6, l=4, cols=2, px=9)},
    "Hexágono": {**base("Hexágono", flat=60, height=20, **BORDES),
                 **op(1, "Taladro", "Superior", d=14, end="Ciego", depth=8), **op(2, "Saliente", "Lado 2", w=9, l=6, cols=2, px=13), **op(3, "Texto", "Lado 4", size=8, mode="Grabado"),
                 **op(4, "Rejilla", "Lado 6", w=20, l=10, mesh="Agujeros", place="Desde los bordes", x=17, y=10), **op(5, "Hueco", "Lado 3", w=8, l=5, end="Ciego", depth=6)},
    "Perfil en L": {**base("Perfil en L", width=50, inner="Redondeo", innerR=4, corner="Chaflán", cornerR=5),
                    **op(1, "Taladro", "Ala horizontal", cols=2, px=40, d=6, seat="Avellanado", sink=10), **op(2, "Taladro", "Ala vertical", place="En las esquinas", margin=9),
                    **op(3, "Saliente", "Ala vertical", w=14, l=8, bore="Con taladro", end="Ciego", depth=7), **op(4, "Texto", "Ala horizontal", place="Desde los bordes", x=40, y=12, size=8)},
    "Caja abierta": {**base("Caja abierta", corner="Redondeo", cornerR=4, bottom="Chaflán", bottomR=1.5),
                     **op(1, "Saliente", "Suelo", place="En las esquinas", margin=8, form="Cilíndrico", d=7, bore="Con taladro", end="Ciego", depth=5), **op(2, "Rejilla", "Suelo", w=30, l=14),
                     **op(3, "Hueco", "Izquierda", w=12, l=6, rows=2, py=9), **op(4, "Texto", "Frontal", mode="Grabado", carve=.6), **op(5, "Taladro", "Trasera", d=4, cols=3, px=9),
                     **op(6, "Pestaña", "Suelo", place="Desde los bordes", x=62, y=20, rows=2, py=11)},
}


def distintas(v, clave, p):
    """Otros valores válidos para esa cota: uno cercano, otra cara o todas las demás opciones."""
    if "choices" in p: pruebas = [x for x in p["choices"] if x != v[clave]]
    elif "min" not in p: pruebas = ["Ñu 8"]
    elif p["step"] == 1: pruebas = [v[clave] + 1, v[clave] - 1]
    else: pruebas = [round(v[clave] + d, 2) for d in (.7, -.7, .2, -.2)]
    buenas = []
    for x in pruebas:
        try: libre.solido(libre.validar({**v, clave: x}))
        except ValueError: continue  # No cabe, o dos huecos que se cruzan partirían la pieza.
        buenas.append(x)
        if "choices" not in p or clave.endswith("_face"): break
    return buenas


if len(sys.argv) == 1:
    def una(b):
        # FreeCAD 26.3, al importarse por primera vez, borra nombres del script principal: se importa antes.
        lanzar = "import FreeCAD,runpy,sys;sys.argv=sys.argv[1:];runpy.run_path(sys.argv[0],run_name='__main__')"
        return b, subprocess.run([sys.executable, "-B", "-c", lanzar, os.path.abspath(__file__), b], capture_output=True, text=True, encoding="utf-8", errors="replace", env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    with ThreadPoolExecutor(max(1, min(4, os.cpu_count() or 1))) as grupo: salidas = list(grupo.map(una, sorted(PIEZAS, key=lambda b: b != "Placa")))
    for b, r in salidas: print(r.stdout.strip() if r.returncode == 0 else "%s: FALLO\n%s\n%s" % (b, r.stdout, r.stderr[-3000:]), flush=True)
    sys.exit(any(r.returncode for _, r in salidas))

cotas = opciones = 0; quietas = []
with tempfile.TemporaryDirectory() as carpeta:
    s = Sesion.__new__(Sesion); s.adaptador = Adaptador(carpeta); s.doc = None
    for nombre in sys.argv[1:] or PIEZAS:
        v = libre.validar(PIEZAS[nombre]); ident = str(uuid.uuid4())
        s.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": ident, "revision": None, "accion": "enviar", "diseno": {**EJEMPLO, "values": v}})
        doc = s.adaptador.documento(ident); h = doc.Parametros
        def comprobar(cambios, adoptar):
            for clave, x in cambios: h.set(h.getCellFromAlias(libre.alias(clave)), libre._texto(clave, x))
            doc.recompute()
            try:
                if adoptar: assert adoptar_hoja(doc)
                malas = [o.Label for o in doc.Objects if "Invalid" in o.State]; assert not malas, malas
                assert libre.leer_hoja(h) == v
                libre.verificar(doc.Cuerpo.Shape, v)
            except Exception as exc: raise AssertionError("%s · %s: %s" % (nombre, cambios, exc)) from exc
        # Las cotas se aplican al recalcular: van de cinco en cinco. Las opciones y las repeticiones se aplican
        # cuando Taller lee la pieza: van de una en una, cada una sobre lo anterior.
        grupo = []; reglas = [(k, p) for k, p in libre.parametros(v) if k != "base" and not k.endswith("_type")]
        directa = lambda p: "choices" not in p and p.get("step") != 1
        for clave, p in [c for c in reglas if directa(c[1])]:
            nuevos = distintas(v, clave, p)
            if not nuevos: quietas.append(nombre + "." + clave); continue
            v = {**v, clave: nuevos[0]}; grupo.append((clave, nuevos[0])); cotas += 1
            if len(grupo) == 5: comprobar(grupo, False); grupo = []
        if grupo: comprobar(grupo, False)
        adoptar_hoja(doc)
        for clave, p in [c for c in reglas if not directa(c[1])]:
            nuevos = distintas(v, clave, p)
            if not nuevos: quietas.append(nombre + "." + clave)
            for x in nuevos:
                v = {**v, clave: x}; opciones += 1; comprobar([(clave, x)], True)
        App.closeDocument(doc.Name); print(nombre + ": correcta", flush=True)
print("Cambiadas a mano en la hoja: %d cotas y %d opciones o repeticiones. Sin otro valor posible en estas piezas: %s" % (cotas, opciones, ", ".join(quietas) or "ninguna"))
print("Cotas de la pieza nueva en FreeCAD " + ".".join(App.Version()[:3]) + ": correctas")
