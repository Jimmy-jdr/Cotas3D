"""Ventilación girada y con texto en FreeCAD, comparada con el Taller.

Uso: python ventilacion.py CARPETA_DE_SALIDA [PARTE ...]   (con el Python de FreeCAD; necesita git y Node.js 22).
Partes: «reglas» (qué se admite y cuánto aire pasa), «termica», «cajas» y «libre» (la misma pieza al crearla y al
cambiarla), «claude» (órdenes) y «anterior-termica», «anterior-caja», «anterior-carcasa» y «anterior-libre» (documentos
hechos con el banco publicado antes de estas cotas). Sin partes, se ejecuta todo.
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
from cotas3d_fc import contrato, libre, modelo, node, parametricas, receta, ventilacion
from cotas3d_fc.adaptador import Adaptador, compartir
from cotas3d_fc.conexion import Sesion
from cotas3d_fc.medicion import envolvente

ANTERIOR = "041ddc1"  # main publicada antes de estas cotas
TODAS = ["reglas", "termica", "cajas", "libre", "claude", "anterior-termica", "anterior-caja", "anterior-carcasa", "anterior-libre"]
destino = Path(sys.argv[1]).resolve()
destino.mkdir(parents=True, exist_ok=True)
PARTES = sys.argv[2:] or TODAS
assert set(PARTES) <= set(TODAS), PARTES
NODE = node.detectar()["ruta"]
EJEMPLO = {i: json.loads((RAIZ / f"ejemplos/intercambio/{i}.json").read_text(encoding="utf-8")) for i in ("termica", "caja", "carcasa", "libre")}


def con(tipo, **cambios):
    d = json.loads(json.dumps(EJEMPLO[tipo]))
    d["values"].update(cambios)
    return d


def taller(disenos):
    entrada = [{k: d[k] for k in ("id", "values", "placements") if k in d} for d in disenos]
    p = subprocess.run([NODE, str(RAIZ / "pruebas/motor-aislado.mjs"), str(BANCO / "motor/js/engine.js")], input=json.dumps(entrada),
                       capture_output=True, text=True, check=True, encoding="utf-8", cwd=RAIZ)
    return json.loads(p.stdout)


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
            assert abs(x - y) < .001, (caso, body.Label, x, y)


def importar(d, nombre):
    ruta = destino / f"{nombre}-{os.getpid()}.json"
    ruta.write_text(json.dumps(d), encoding="utf-8")
    return modelo.importar(ruta, compartida=True)


def secuencia(nombre, disenos):
    """La primera pieza se crea y las demás salen de cambiarla."""
    refs = taller(disenos)
    tipo = disenos[0]["id"]
    doc = importar(disenos[0], nombre)
    igual(doc, refs[0], (nombre, 0))
    v = modelo.valores_actuales(doc, tipo)
    compartir(doc, str(uuid.uuid4()), v, tipo)
    for i, (d, ref) in enumerate(zip(disenos[1:], refs[1:]), 1):
        w = {**d["values"], **({"Distribucion": v["Distribucion"]} if tipo == "carcasa" else {})}
        parametricas.aplicar(doc, tipo, w, [], [], {"herramienta": "aplicar_cambio"})
        igual(doc, ref, (nombre, i, d["values"]))
        assert modelo.valores_actuales(doc, tipo) == w, (nombre, i)
    App.closeDocument(doc.Name)
    print(nombre + ":", len(disenos), "piezas iguales a las del Taller.", flush=True)


class Pieza:
    """Un documento abierto al que Taller y Claude mandan órdenes."""

    def __init__(self, tipo, ident):
        self.tipo, self.ident = tipo, ident
        self.adaptador = Adaptador(destino / f"ordenes-{os.getpid()}-{tipo}")
        self.sesion = Sesion.__new__(Sesion)
        self.sesion.adaptador, self.sesion.doc = self.adaptador, None

    def pedir(self, nombre, **extra):
        return self.adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre, "argumentos": dict(extra, cad="freecad", pieza_id=self.ident)})

    def orden(self, nombre, **extra):
        r = self.pedir(nombre, **extra)
        assert "error" not in r, r
        return r

    def enviar(self, revision="actual", **cambios):
        """Taller envía siempre el diseño completo."""
        d = con(self.tipo)
        if revision == "actual":
            r = self.orden("estado_pieza")
            revision, d["values"] = r["revision"], r["valores_taller"]
        d["values"] = {**d["values"], **cambios}
        return self.sesion.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": self.ident, "revision": revision, "accion": "enviar", "diseno": d})

    def cambiar(self, **extra):
        s = self.orden("simular_cambio", **extra)
        return self.orden("aplicar_cambio", simulacion_id=s["simulacion_id"])

    @property
    def doc(self):
        return self.adaptador.documento(self.ident)


if "reglas" in PARTES:
    p = subprocess.run([NODE, "pruebas/ventilacion-casos.mjs", "11", "3000"], cwd=RAIZ, capture_output=True, check=True, encoding="utf-8")
    casos = json.loads(p.stdout)
    distintas = []
    for c in casos:
        d = c["diseno"]
        tipo = d["id"]
        try:
            v = contrato.validar_cotas(tipo, d["values"])
            if tipo == "carcasa":
                v["Distribucion"] = contrato.distribucion(d)
                ventilacion.comprobar(tipo, v)
            aire = ventilacion.paso_aire(tipo, v)
            bien = c["mensaje"] is None and abs(aire - c["aire"]) < 1e-6
            salida = aire
        except ValueError as exc:
            salida = str(exc)
            # Los límites de cada cota los redacta cada programa; los de la ventilación con texto son los mismos.
            bien = c["mensaje"] is not None and ("calado en la tapa" not in salida + c["mensaje"] or salida == c["mensaje"])
        if not bien:
            distintas.append((tipo, c["mensaje"], c["aire"], salida, d["values"]))
    assert not distintas, (len(distintas), distintas[:3])
    validas = sum(c["mensaje"] is None for c in casos)
    assert validas > 300 and sum("calado en la tapa" in (c["mensaje"] or "") for c in casos) > 300, validas
    print("Reglas:", len(casos), "cajas,", validas, "válidas; todas con la misma respuesta.", flush=True)

if "termica" in PARTES:
    secuencia("termica", [con("termica", ventA=30, wallA=-45), con("termica", grille="Texto", vent_text="ESP32", wallA=45),
                          con("termica", grille="Texto", vent_text="DHT22", ventSize=8, fasten="A presión", hold="Pestañas"), con("termica")])

if "cajas" in PARTES:
    secuencia("caja", [con("caja", ventA=45), con("caja", vent="Texto", ventSize=12), con("caja", vent="Texto", vent_text="BOX", closure="Tornillos", width=70),
                       con("caja", vent="Texto", vent_text="ROD 8", length=40, width=100), con("caja", ventA=-90), con("caja", vent="Cerrada"), con("caja")])
    secuencia("carcasa", [con("carcasa", vent="Texto"), con("carcasa", ventA=-30), con("carcasa", vent="Texto", vent_text="Ñu 7", ventSize=14), con("carcasa")])

if "libre" in PARTES:
    pared = next(c for c in libre.CARAS["Placa"] if libre.es_pared("Placa", c))
    alta = dict(height=40, length=120, width=80, op2_w=40, op2_l=20)
    secuencia("libre", [con("libre", **alta, op2_ang=30), con("libre", **alta, op2_ang=-75, op2_opening=4), con("libre", **alta, op2_mesh="Texto", op2_text="ÁÓáéó", op2_size=12),
                        con("libre", **alta, op2_face=pared, op2_ang=45), con("libre", **alta, op2_face=pared, op2_mesh="Texto", op2_text="R8", op2_size=18),
                        con("libre", **alta, op2_mesh="Agujeros"), con("libre", **alta)])

if "claude" in PARTES:
    pared = next(c for c in libre.CARAS["Placa"] if libre.es_pared("Placa", c))

    def rechaza(p, codigo, texto, cambios):
        r = p.pedir("simular_cambio", cambios=cambios)
        assert r.get("error") == codigo and texto in r["mensaje"], (cambios, r)

    p = Pieza("libre", str(uuid.uuid4()))
    p.enviar(None, height=40, length=120, width=80)
    aire = p.orden("medir")["paso_aire_mm2"]
    r = p.cambiar(cambios={"operaciones": [{"operacion": 2, "angulo_ranuras_grados": 30}]})
    assert r["valores_taller"]["op2_ang"] == 30 and r["paso_aire_mm2"] != aire, r
    igual(p.doc, taller([con("libre", **r["valores_taller"])])[0], "Claude gira las ranuras")
    rechaza(p, "faltan_datos", "tamano_letra_mm", {"operaciones": [{"operacion": 2, "dibujo": "Texto", "texto": "AIRE"}]})
    r = p.cambiar(cambios={"operaciones": [{"operacion": 2, "dibujo": "Texto", "texto": "AIRE", "tamano_letra_mm": 14}]})
    assert "abertura_mm" not in r["parametros"]["operaciones"][1], r["parametros"]
    igual(p.doc, taller([con("libre", **r["valores_taller"])])[0], "Claude pone texto calado")
    rechaza(p, "regla_incumplida", "El tamaño máximo es", {"operaciones": [{"operacion": 2, "tamano_letra_mm": 90}]})
    nueva = {"tipo": "Rejilla", "cara": pared, "dibujo": "Ranuras", "medida_x_mm": 30, "medida_y_mm": 16, "abertura_mm": 2, "separacion_mm": 2, "colocacion": "Centrado"}
    rechaza(p, "regla_incumplida", "se descolgaría", {"operaciones": [{**nueva, "angulo_ranuras_grados": 60}]})
    rechaza(p, "regla_incumplida", "se descolgaría", {"operaciones": [{**nueva, "sentido": "A lo largo de X"}]})
    r = p.cambiar(cambios={"operaciones": [{**nueva, "angulo_ranuras_grados": -45}]})
    igual(p.doc, taller([con("libre", **r["valores_taller"])])[0], "Claude añade una rejilla en la pared")
    r = p.orden("deshacer", revision=r["revision"])
    assert "op3_type" not in r["valores_taller"]
    App.closeDocument(p.doc.Name)

    p = Pieza("termica", str(uuid.uuid4()))
    p.enviar(None)
    r = p.cambiar(cambios={"rejilla": "Texto", "texto_calado": "ESP32", "tamano_texto_mm": 9, "angulo_paredes_grados": 45})
    assert [r["valores_taller"][k] for k in ("grille", "vent_text", "ventSize", "wallA")] == ["Texto", "ESP32", 9, 45] and r["paso_aire_mm2"] > 0, r
    igual(p.doc, taller([con("termica", **r["valores_taller"])])[0], "Claude, caja con texto")
    rechaza(p, "fuera_de_rango", "se descolgaría", {"angulo_paredes_grados": 50})
    rechaza(p, "regla_incumplida", "El tamaño máximo es", {"tamano_texto_mm": 40})
    r = p.orden("deshacer", revision=r["revision"])
    assert r["valores_taller"] == EJEMPLO["termica"]["values"]
    App.closeDocument(p.doc.Name)
    print("Claude gira, pone texto, respeta los 45° y deshace.", flush=True)

for tipo in ("termica", "caja", "carcasa", "libre"):
    if "anterior-" + tipo not in PARTES:
        continue
    antiguo = destino / f"banco-anterior-{tipo}"
    if not antiguo.exists():
        datos = subprocess.run(["git", "archive", ANTERIOR, "complementos/freecad/Cotas3D"], cwd=RAIZ, capture_output=True, check=True).stdout
        with tarfile.open(fileobj=io.BytesIO(datos)) as tar:
            tar.extractall(antiguo, filter="data")
    NUEVAS = libre.nuevas(EJEMPLO["libre"]["values"]) if tipo == "libre" else contrato.cotas_nuevas(tipo)
    CELDAS = [libre.alias(k) if tipo == "libre" else contrato.PARAM.get(k, "Opcion" + k) for k in NUEVAS]
    d = con(tipo)
    d["values"] = {k: x for k, x in d["values"].items() if k not in NUEVAS}
    p = Pieza(tipo, str(uuid.uuid4()))
    diseno, archivo = destino / f"anterior-{tipo}.json", destino / f"anterior-{tipo}-{os.getpid()}.FCStd"
    diseno.write_text(json.dumps(d), encoding="utf-8")
    crear = f"""
import FreeCAD, sys
sys.path.insert(0, {str(antiguo / "complementos/freecad/Cotas3D")!r})
from cotas3d_fc import modelo
from cotas3d_fc.adaptador import compartir
doc = modelo.importar({str(diseno)!r}, compartida=True)
compartir(doc, {p.ident!r}, modelo.valores_actuales(doc, {tipo!r}), {tipo!r})
doc.saveAs({str(archivo)!r})
"""
    r = subprocess.run([sys.executable, "-c", crear], capture_output=True, text=True, timeout=300, env=dict(os.environ, PYTHONDONTWRITEBYTECODE="1"))
    assert archivo.exists(), r.stderr[-2000:]
    doc = App.openDocument(str(archivo))
    arbol = lambda: [o.Name for o in doc.Objects]
    en_hoja = lambda: [bool(doc.Parametros.getCellFromAlias(a)) for a in CELDAS]
    partida = {k: x for k, x in EJEMPLO[tipo]["values"].items()}
    inicio = arbol()
    r = p.orden("estado_pieza")
    assert r["revision"] == 0 and r["valores_taller"] == partida, (r["valores_taller"], partida)
    # Un cambio de siempre no rehace nada ni añade filas.
    clave, valor = ("height", 6) if tipo == "libre" else ("wall", 2.5)
    r = p.enviar(**{clave: valor})
    assert arbol() == inicio and not any(en_hoja()), (tipo, set(arbol()) ^ set(inicio), en_hoja())
    # Al girar las ranuras, el documento se pone al día.
    giro = {"op2_ang": 30} if tipo == "libre" else {"ventA": 30}
    r = p.enviar(**giro)
    assert all(en_hoja()) if tipo != "libre" else any(en_hoja()), (tipo, dict(zip(CELDAS, en_hoja())))
    v = {**partida, clave: valor, **giro}
    igual(doc, taller([con(tipo, **v)])[0], tipo + " anterior con ranuras giradas")
    # El ángulo y el texto también se cambian en la hoja.
    hoja = doc.Parametros
    angulo, opcion, texto, tamano = ("Op2Angulo", libre.alias("op2_mesh"), libre.alias("op2_text"), libre.alias("op2_size")) if tipo == "libre" else \
        ("AnguloRanuras", "Opciongrille" if tipo == "termica" else "Opcionvent", "Opcionvent_text", "TamanoTextoCalado")
    claves = ("op2_ang", "op2_mesh", "op2_text", "op2_size") if tipo == "libre" else ("ventA", "grille" if tipo == "termica" else "vent", "vent_text", "ventSize")
    hoja.set(hoja.getCellFromAlias(angulo), "=-20 deg")
    doc.recompute()
    r = p.orden("medir")
    v[claves[0]] = -20
    assert r["valores_taller"] == v, r["valores_taller"]
    igual(doc, taller([con(tipo, **v)])[0], tipo + ", ángulo en la hoja")
    hoja.set(hoja.getCellFromAlias(opcion), "'Texto")
    hoja.set(hoja.getCellFromAlias(texto), "'R8")
    hoja.set(hoja.getCellFromAlias(tamano), "9 mm")
    doc.recompute()
    r = p.orden("medir")
    v.update(zip(claves[1:], ("Texto", "R8", 9)))
    assert r["valores_taller"] == v, r["valores_taller"]
    igual(doc, taller([con(tipo, **v)])[0], tipo + ", texto en la hoja")
    # Deshacer todo devuelve la pieza de partida, y guardada se abre igual.
    while p.orden("estado_pieza")["valores_taller"] != partida:
        p.orden("deshacer", revision=p.orden("estado_pieza")["revision"])
    igual(doc, taller([con(tipo)])[0], tipo + ", deshecho")
    p.enviar(**giro)
    ruta = destino / f"guardada-{tipo}-{os.getpid()}.FCStd"
    doc.saveAs(str(ruta))
    App.closeDocument(doc.Name)
    doc = App.openDocument(str(ruta))
    assert p.orden("estado_pieza")["valores_taller"] == {**partida, **giro}
    App.closeDocument(doc.Name)
    print("Documento anterior de", tipo + ": conserva su árbol, admite las cotas nuevas, la hoja y deshacer.", flush=True)
