"""«Pieza nueva» en las órdenes de Claude, sin FreeCAD: nombres, datos que faltan, supuestos, cambios y avisos."""
import json, sys
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "complementos/freecad/Cotas3D"))
from cotas3d_catalogo import EDITABLES, ErrorOrden, esquema, LIBRE_BASE, LIBRE_OPERACION
from cotas3d_fc import libre, libre_ordenes as o
from cotas3d_fc.creacion import resolver

def crear(modo="preguntar", supuestos=None, **p):
    return resolver({"plantilla": "libre", "parametros": p, "supuestos": supuestos or {}}, modo)
def falla(codigo, hacer, *textos):
    try: r = hacer()
    except ErrorOrden as x:
        assert x.codigo == codigo and all(t in str(x) for t in textos), (x.codigo, str(x)); return str(x)
    raise AssertionError(("Debía rechazarse", codigo, textos, r))

# El cliente ve la plantilla, cada cota con su nombre y las operaciones.
for nombre in ("crear_pieza", "simular_cambio"):
    p = esquema(nombre)["properties"]; campos = p["parametros" if nombre == "crear_pieza" else "cambios"]["properties"]
    assert set(LIBRE_BASE) | {"base", "operaciones"} <= set(campos)
    item = campos["operaciones"]["items"]["properties"]
    assert set(LIBRE_OPERACION) <= set(item) and ("quitar" in item) == (nombre == "simular_cambio")
assert esquema("crear_pieza")["properties"]["plantilla"]["enum"] == EDITABLES
ids = {p["id"] for l in libre.CATALOGO["bases"].values() for p in l}; assert ids == set(LIBRE_BASE.values())
ids = {p["id"] for l in libre.CATALOGO["operaciones"].values() for p in l} | {"type"}; assert ids == set(LIBRE_OPERACION.values())

# «Una caja de 80 × 50 con cuatro salientes para tornillos.»
CAJA = dict(base="Caja abierta", largo_mm=80, ancho_mm=50, altura_mm=30, pared_mm=2, suelo_mm=2, operaciones=[
    dict(tipo="Saliente", cara="Suelo", forma="Cilíndrico", diametro_mm=7, altura_saliente_mm=8, interior="Con taladro",
         diametro_interior_mm=2.5, fondo="Ciego", profundidad_mm=7, colocacion="En las esquinas", margen_mm=8)])
v, sup = crear(**CAJA); assert not sup
assert v == libre.validar(v) and v["op1_d"] == 7 and v["op1_face"] == "Suelo" and v["corner"] == "Sin borde"
fuera = o.externo(v)
assert fuera["operaciones"][0] == {"operacion": 1, **CAJA["operaciones"][0]}, fuera
# Lo que se lee sirve para crear otra igual.
otra = {**fuera, "operaciones": [{k: x for k, x in fuera["operaciones"][0].items() if k != "operacion"}]}
assert crear(**otra)[0] == v

# Preguntar: pide lo que falta y afecta a la pieza, y nada más.
falla("faltan_datos", lambda: crear(largo_mm=80), "base")
t = falla("faltan_datos", lambda: crear(base="Placa", largo_mm=80, operaciones=[dict(tipo="Taladro", diametro_mm=5, colocacion="Desde los bordes")]),
          "ancho_mm", "altura_mm", "operaciones[1].cara", "operaciones[1].fondo", "operaciones[1].x_mm", "operaciones[1].y_mm")
assert not any(x in t for x in ("esquinas", "avellanado", "margen", "columnas", "paso_x", "circulo", "largo")), t
falla("faltan_datos", lambda: crear(base="Placa", largo_mm=80, ancho_mm=50, altura_mm=5, esquinas="Redondeo"), "esquinas_mm")
falla("faltan_datos", lambda: crear(base="Placa", largo_mm=80, ancho_mm=50, altura_mm=5, supuestos={"altura_mm": "Lo habitual."}), "altura_mm")
# Proponer: rellena y declara cada valor.
v, sup = crear("proponer", base="Placa", largo_mm=80, operaciones=[dict(tipo="Taladro", diametro_mm=5, supuestos={"diametro_mm": "Paso para M5."})])
assert set(sup) == {"ancho_mm", "altura_mm", "operaciones[1].diametro_mm", "operaciones[1].cara", "operaciones[1].fondo", "operaciones[1].colocacion"}, sup
assert sup["operaciones[1].diametro_mm"] == "Paso para M5." and v["op1_place"] == "Centrado" and v["length"] == 80

# Errores claros.
B = dict(base="Placa", largo_mm=80, ancho_mm=50, altura_mm=5); T = dict(tipo="Taladro", cara="Superior", diametro_mm=5, fondo="Pasante", colocacion="Centrado")
falla("datos_incoherentes", lambda: crear(**B, pared_mm=2), "pared_mm", "Placa")
falla("datos_incoherentes", lambda: crear(**B, esquinas_mm=3), "esquinas_mm", "esquinas")
falla("datos_incoherentes", lambda: crear(**B, operaciones=[{**T, "margen_mm": 7}]), "margen_mm", "En las esquinas")
falla("datos_incoherentes", lambda: crear(**B, operaciones=[{**T, "medida_x_mm": 7}]), "medida_x_mm", "Taladro")
falla("datos_incoherentes", lambda: crear(**B, operaciones=[{**T, "operacion": 1}]), "operacion")
falla("datos_incoherentes", lambda: crear(**B, operaciones=[{**T, "tipo": "Rosca"}]), "Taladro", "Texto")
falla("datos_incoherentes", lambda: crear(**B, supuestos={"operaciones": "x"}))
falla("datos_incoherentes", lambda: crear(**B, operaciones=[{**T, "supuestos": {"margen_mm": "x"}}]))
falla("datos_incoherentes", lambda: crear(**{**B, "base": "Esfera"}), "Placa", "Caja abierta")
for raro in ("x", {}, [1], [None], [[]], [{"tipo": []}], [{"tipo": "Taladro", "supuestos": 3}]):
    falla("datos_incoherentes", lambda: crear(**B, operaciones=raro))
for raro in (None, [], True, "80", float("nan"), 1e9): falla("regla_incumplida", lambda: crear(**{**B, "largo_mm": raro}), "Largo")
falla("regla_incumplida", lambda: crear(**B, operaciones=[{**T, "cara": "Suelo"}]), "Taladro 1", "Superior")
falla("regla_incumplida", lambda: crear(**B, operaciones=[{**T, "diametro_mm": 60}]), "Taladro 1", "No cabe")

# Cambios: solo lo pedido.
def cambia(antes, modo="preguntar", supuestos=None, **c): return o.cambiar(antes, c, supuestos or {}, modo)
P, _ = crear(**B, operaciones=[{**T, "colocacion": "En las esquinas", "margen_mm": 8}, dict(tipo="Rejilla", cara="Superior", medida_x_mm=30, medida_y_mm=20, dibujo="Agujeros", abertura_mm=3, separacion_mm=2, colocacion="Centrado")])
assert cambia(P, largo_mm=100) == ({**P, "length": 100}, {})
assert cambia(P, operaciones=[{"operacion": 1, "diametro_mm": 6}]) == ({**P, "op1_d": 6}, {})
v, _ = cambia(P, operaciones=[{"operacion": 1, "quitar": True}, {**T, "colocacion": "Desde los bordes", "x_mm": 8, "y_mm": 8}])
assert libre.numeros(v) == [2, 3] and v["op3_x"] == 8 and {k: x for k, x in v.items() if k.startswith("op2_")} == {k: x for k, x in P.items() if k.startswith("op2_")}
# Una opción que hace falta concretar se pregunta, aunque la cota guarde un valor.
falla("faltan_datos", lambda: cambia(P, borde_superior="Chaflán"), "borde_superior_mm")
falla("faltan_datos", lambda: cambia(P, operaciones=[{"operacion": 1, "boca": "Avellanado"}]), "operaciones[1].avellanado_mm")
v, sup = cambia(P, "proponer", operaciones=[{"operacion": 1, "boca": "Avellanado"}]); assert set(sup) == {"operaciones[1].avellanado_mm"} and v["op1_seat"] == "Avellanado"
# El avellanado por las dos caras lleva un solo diámetro y necesita un taladro pasante.
DOS = {"boca": "Avellanado por las dos caras"}
falla("faltan_datos", lambda: cambia(P, operaciones=[{"operacion": 1, **DOS}]), "operaciones[1].avellanado_mm")
v, _ = cambia(P, operaciones=[{"operacion": 1, **DOS, "avellanado_mm": 8}]); assert v["op1_seat"] == DOS["boca"] and v["op1_sink"] == 8 and o.externo(v)["operaciones"][0]["avellanado_mm"] == 8
falla("regla_incumplida", lambda: cambia(P, operaciones=[{"operacion": 1, **DOS, "avellanado_mm": 8, "fondo": "Ciego", "profundidad_mm": 3}]), "Taladro 1", "pasante")
falla("regla_incumplida", lambda: cambia(P, operaciones=[{"operacion": 1, **DOS, "avellanado_mm": 10}]), "Taladro 1", "suman 5 mm")
falla("faltan_datos", lambda: cambia(P, supuestos={"largo_mm": "a ojo"}, largo_mm=90), "largo_mm")
# Otra base: conserva lo que comparten y pide lo demás, también las caras que ya no existen.
falla("faltan_datos", lambda: cambia(P, base="Caja abierta"), "altura_mm", "pared_mm", "suelo_mm", "operaciones[1].cara", "operaciones[2].cara")
v, sup = cambia(P, "proponer", base="Cilindro", diametro_exterior_mm=70); assert v["base"] == "Cilindro" and "length" not in v and "operaciones[1].colocacion" in sup and v["height"] == 5
falla("datos_incoherentes", lambda: cambia(P, operaciones=[{"operacion": 7, "diametro_mm": 6}]), "7", "1", "Taladro")
falla("datos_incoherentes", lambda: cambia(P, operaciones=[{"operacion": 1, "tipo": "Hueco"}]), "quita")
falla("datos_incoherentes", lambda: cambia(P, operaciones=[{"operacion": 1, "quitar": True, "diametro_mm": 3}]))
falla("datos_incoherentes", lambda: cambia(P, operaciones=[{"operacion": 1, "diametro_mm": 3}, {"operacion": 1, "quitar": True}]))
falla("datos_incoherentes", lambda: cambia(P, operaciones=[{"operacion": True, "diametro_mm": 3}]))
falla("datos_incoherentes", lambda: cambia(P, operaciones=[{"operacion": 1}]))
falla("datos_incoherentes", lambda: cambia(P, op1_d=6)); falla("faltan_datos", lambda: cambia(P)); falla("faltan_datos", lambda: cambia(P, operaciones=[]))

# Pestañas: pregunta lo que depende de la placa; el grosor, el gancho y la holgura tienen un valor de partida que vale.
C = dict(base="Caja abierta", largo_mm=66, ancho_mm=34, altura_mm=28, pared_mm=2, suelo_mm=2)
falla("faltan_datos", lambda: crear(**C, operaciones=[{"tipo": "Pestaña"}]), "gancho_hacia", "altura_apoyos_mm", "grosor_placa_mm", "colocacion")
G = {"tipo": "Pestaña", "gancho_hacia": "Izquierda", "altura_apoyos_mm": 6, "grosor_placa_mm": 1.6, "colocacion": "Desde los bordes", "x_mm": 54, "y_mm": 8, "filas": 2, "paso_y_mm": 18}
v, sup = crear(**C, operaciones=[G]); assert not sup and v["op1_face"] == "Suelo" and v["op1_hook"] == .6
falla("regla_incumplida", lambda: crear(**C, operaciones=[{**G, "cara": "Frontal"}]), "Pestaña 1", "Suelo")
falla("regla_incumplida", lambda: crear(**C, operaciones=[{**G, "altura_apoyos_mm": 1}]), "se partiría")

# El catálogo explica todo lo que se puede enviar, con sus límites, y sus valores de partida valen.
c = o.catalogo(); assert set(c["bases"]) == set(libre.CATALOGO["bases"]) and set(c["operaciones"]) == set(libre.CATALOGO["operaciones"])
assert c["bases"]["Placa"]["largo_mm"]["maximum"] == 1000 and c["operaciones"]["Taladro"]["avellanado_mm"]["solo_si"] == "boca distinta de Sin avellanar"
for base in c["bases"]:
    v, sup = crear("proponer", base=base); assert libre.validar(v) and len(sup) >= 2
    assert set(c["caras"][base]) == set(libre.CARAS[base])
assert len(json.dumps(c, ensure_ascii=False)) < 17500, len(json.dumps(c, ensure_ascii=False))
d = o.describir(P); assert d["largo_mm"]["valor"] == 80 and d["largo_mm"]["celda"] == "Largo" and d["operaciones"][0]["campos"]["diametro_mm"]["celda"] == "Op1Diametro"
# El enlace a Taller solo lleva lo que cambia respecto a los valores de partida.
r = o.resumida(P); assert r["base"] == "Placa" and r["op1_type"] == "Taladro" and "length" not in r and r["op2_w"] == 30
print("Órdenes de «Pieza nueva» para Claude: nombres, preguntas, supuestos, cambios y avisos correctos.")
