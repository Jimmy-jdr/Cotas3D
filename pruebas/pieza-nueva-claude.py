"""«Pieza nueva» creada y cambiada por Claude: servidor MCP y adaptador reales, en FreeCAD.
Uso, con el Python de FreeCAD: python pruebas/pieza-nueva-claude.py"""
import json, sys, tempfile, uuid
from pathlib import Path
RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "complementos/freecad/Cotas3D"))
import FreeCAD as App
import Part
import cotas3d_mcp
from cotas3d_fc import libre, libre_ordenes
from cotas3d_fc.adaptador import Adaptador
from cotas3d_fc.conexion import Sesion

V = App.Vector
with tempfile.TemporaryDirectory() as carpeta:
    motor = Adaptador(carpeta); cotas3d_mcp.ADAPTADORES["freecad"] = motor.ejecutar
    servidor = cotas3d_mcp.Servidor()
    servidor.despachar("initialize", {"protocolVersion": "2025-11-25"}); servidor.estado = "listo"
    def claude(nombre, **args):
        r = servidor.despachar("tools/call", {"name": nombre, "arguments": {"cad": "freecad", **args}})
        return json.loads(json.dumps(json.loads(r["content"][0]["text"])))
    def bien(nombre, **args):
        r = claude(nombre, **args); assert "error" not in r, (nombre, r); return r
    def mal(codigo, texto, nombre, **args):
        r = claude(nombre, **args); assert r.get("error") == codigo and texto in r["mensaje"], (nombre, r); return r
    def nueva(**parametros):
        return bien("crear_pieza", pieza_id=bien("listar_plantillas")["pieza_id"], plantilla="libre", parametros=parametros)
    def cambia(**cambios):
        s = bien("simular_cambio", cambios=cambios); r = bien("aplicar_cambio", simulacion_id=s["simulacion_id"])
        assert r["parametros"] == s["parametros"]
        assert all(abs(a - b) < .01 for a, b in zip(r["medidas"]["envolvente_mm"], s["previsto"]["envolvente_mm"])), (r, s)
        return r
    doc = lambda: App.ActiveDocument
    def sana(v=None):
        malas = [o.Label for o in doc().Objects if "Invalid" in o.State]; assert not malas, malas
        libre.verificar(doc().Cuerpo.Shape, v or json.loads(doc().Parametros.ContratoCotas))

    # La lista incluye la pieza nueva con sus límites y consejos.
    lista = bien("listar_plantillas"); assert len(lista["plantillas"]) == 20
    ficha = next(p for p in lista["plantillas"] if p["id"] == "libre")
    assert ficha["nombre"] == "Pieza nueva" and ficha["reglas"] and ficha["parametros"]["operaciones"]["Taladro"]["diametro_mm"]["maximum"] == 1000

    # «Haz una caja de 80 × 50 con cuatro salientes para tornillos»: primero pregunta y no abre nada.
    antes = len(App.listDocuments())
    mal("faltan_datos", "altura_mm", "crear_pieza", pieza_id=lista["pieza_id"], plantilla="libre", parametros={"base": "Caja abierta", "largo_mm": 80, "ancho_mm": 50, "operaciones": [{"tipo": "Saliente"}]})
    mal("regla_incumplida", "Saliente 1", "crear_pieza", pieza_id=lista["pieza_id"], plantilla="libre", parametros={"base": "Caja abierta", "largo_mm": 80, "ancho_mm": 50, "altura_mm": 30, "pared_mm": 2, "suelo_mm": 2,
        "operaciones": [{"tipo": "Saliente", "cara": "Suelo", "forma": "Cilíndrico", "diametro_mm": 7, "altura_saliente_mm": 8, "colocacion": "En las esquinas", "margen_mm": 3}]})
    assert len(App.listDocuments()) == antes
    CAJA = {"base": "Caja abierta", "largo_mm": 80, "ancho_mm": 50, "altura_mm": 30, "pared_mm": 2, "suelo_mm": 2, "operaciones": [
        {"tipo": "Saliente", "cara": "Suelo", "forma": "Cilíndrico", "diametro_mm": 7, "altura_saliente_mm": 8, "interior": "Con taladro", "diametro_interior_mm": 2.5,
         "fondo": "Ciego", "profundidad_mm": 7, "colocacion": "En las esquinas", "margen_mm": 8}]}
    r = bien("crear_pieza", pieza_id=lista["pieza_id"], plantilla="libre", parametros=CAJA); ident = r["pieza_id"]
    assert r["revision"] == 0 and r["supuestos"] == {} and r["parametros"]["operaciones"][0]["operacion"] == 1
    assert [round(x, 3) for x in r["medidas"]["envolvente_mm"]] == [80, 50, 30] and r["enlace_taller"].startswith("https://jimmy-jdr.github.io/Cotas3D/#d1="); sana()
    assert doc().Parametros.Op1Diametro.Value == 7 and any(o.Label.startswith("Saliente 1") for o in doc().Cuerpo.Group)
    d = bien("describir_parametros"); assert d["parametros"]["largo_mm"] == {"valor": 80, "minimum": 5, "maximum": 1000, "celda": "Largo"}, d["parametros"]["largo_mm"]
    assert set(d["catalogo"]["bases"]) == {"Caja abierta"} and d["parametros"]["operaciones"][0]["campos"]["cara"]["valor"] == "Suelo"
    print("Crear: pregunta, avisa y construye.", flush=True)

    # Cambios: una cota, añadir, editar y quitar a la vez.
    r = cambia(largo_mm=100); assert r["revision"] == 1 and round(r["medidas"]["envolvente_mm"][0], 3) == 100; sana()
    r = cambia(operaciones=[{"tipo": "Rejilla", "cara": "Frontal", "medida_x_mm": 40, "medida_y_mm": 12, "dibujo": "Ranuras", "sentido": "A lo largo de Y", "abertura_mm": 2, "separacion_mm": 2, "colocacion": "Centrado"},
                            {"tipo": "Texto", "cara": "Derecha", "texto": "Aula 3", "tamano_letra_mm": 8, "acabado": "Grabado", "relieve_mm": .6, "colocacion": "Centrado"}])
    assert [o["operacion"] for o in r["parametros"]["operaciones"]] == [1, 2, 3]; sana()
    r = cambia(borde_inferior="Chaflán", borde_inferior_mm=1, operaciones=[{"operacion": 2, "quitar": True}, {"operacion": 1, "diametro_interior_mm": 3},
        {"tipo": "Taladro", "cara": "Trasera", "diametro_mm": 6, "fondo": "Ciego", "profundidad_mm": 1.2, "colocacion": "Centrado"}])
    assert [o["operacion"] for o in r["parametros"]["operaciones"]] == [1, 3, 4]; sana()
    previo = json.loads(doc().Parametros.ContratoCotas); rev = r["revision"]
    # Lo que no vale no toca la pieza.
    nombres = [o.Name for o in doc().Objects]
    mal("faltan_datos", "operaciones[4].avellanado_mm", "simular_cambio", cambios={"operaciones": [{"operacion": 4, "boca": "Avellanado"}]})
    mal("faltan_datos", "largo_mm", "simular_cambio", cambios={"largo_mm": 90}, supuestos={"largo_mm": "Parece mejor."})
    mal("datos_incoherentes", "Saliente 1", "simular_cambio", cambios={"operaciones": [{"operacion": 2, "quitar": True}]})
    mal("regla_incumplida", "Saliente 1", "simular_cambio", cambios={"ancho_mm": 12}); mal("datos_incoherentes", "pared", "simular_cambio", cambios={"paso_mm": 12})
    mal("datos_incoherentes", "simular", "aplicar_cambio", simulacion_id=str(uuid.uuid4()))
    assert nombres == [o.Name for o in doc().Objects] and json.loads(doc().Parametros.ContratoCotas) == previo
    r = bien("deshacer", revision=rev); assert [o["operacion"] for o in r["parametros"]["operaciones"]] == [1, 2, 3]; sana()
    print("Cambiar: editar, añadir, quitar, rechazar y deshacer.", flush=True)

    # Lo que añade el alumno se conserva, y su cambio en la hoja se adopta antes que el de Claude.
    c = doc().Cuerpo; sk = c.newObject("Sketcher::SketchObject", "Croquis"); sk.addGeometry(Part.Circle(V(50, 25, 0), V(0, 0, 1), 3))
    mio = c.newObject("PartDesign::Pocket", "MiVaciado"); mio.Profile, mio.Type, mio.Midplane = sk, 1, True; doc().recompute(); assert "Invalid" not in mio.State
    h = doc().Parametros; h.set(h.getCellFromAlias("Altura"), "35 mm"); doc().recompute()
    m = bien("medir"); assert m["parametros"]["altura_mm"] == 35 and m["medidas"]["operaciones_propias"] == ["MiVaciado"], m
    r = cambia(ancho_mm=60, operaciones=[{"operacion": 2, "quitar": True}]); assert r["parametros"]["altura_mm"] == 35 and r["medidas"]["operaciones_propias"] == ["MiVaciado"]
    assert c.Tip is mio and not [o.Label for o in doc().Objects if "Invalid" in o.State]
    # Taller lee la misma pieza y la cambia; Claude sigue desde ahí.
    sesion = Sesion.__new__(Sesion); sesion.adaptador = motor; sesion.doc = None
    pide = lambda **x: sesion.contrato({"protocolo": "1.0", "cad": "freecad", "pieza_id": ident, **x})
    e = pide(accion="leer"); v = e["valores_taller"]; assert v["width"] == 60 and libre.validar(v) == v
    diseno = {**json.loads((RAIZ / "ejemplos/intercambio/libre.json").read_text(encoding="utf-8")), "values": {**v, "length": 110}}
    assert pide(accion="enviar", revision=e["revision"], diseno=diseno)["revision"] == e["revision"] + 1
    assert pide(accion="enviar", revision=e["revision"] + 1, diseno=diseno)["revision"] == e["revision"] + 1, "Sin cambios no hay revisión nueva"
    s = bien("simular_cambio", cambios={"largo_mm": 90}); assert s["parametros"]["ancho_mm"] == 60
    diseno["values"]["length"] = 115; pide(accion="enviar", revision=e["revision"] + 1, diseno=diseno)
    mal("datos_incoherentes", "simular", "aplicar_cambio", simulacion_id=s["simulacion_id"])
    archivo = bien("guardar")["archivo"]; App.closeDocument(doc().Name); App.openDocument(archivo); assert bien("medir")["parametros"]["largo_mm"] == 115
    r = cambia(largo_mm=95); assert r["pieza_id"] == ident and r["medidas"]["operaciones_propias"] == ["MiVaciado"]; App.closeDocument(doc().Name)
    print("Alumno, Taller y Claude sobre la misma pieza.", flush=True)

    # En «proponer» rellena, lo declara y todas las bases y operaciones salen bien.
    motor.modo = "proponer"
    for base in libre.CATALOGO["bases"]:
        r = nueva(base=base); assert r["supuestos"] and r["parametros"]["base"] == base; sana()
        for tipo, extra in {"Taladro": {"diametro_mm": 3}, "Hueco": {"medida_x_mm": 6, "medida_y_mm": 4}, "Saliente": {"medida_x_mm": 8, "medida_y_mm": 6}, "Texto": {"texto": "A1"}, "Pestaña": {"altura_apoyos_mm": 6}, "Rejilla": {"medida_x_mm": 16, "medida_y_mm": 12}}.items():
            r = cambia(operaciones=[{"tipo": tipo, **extra}]); n = r["parametros"]["operaciones"][-1]["operacion"]; sana()
            cambia(operaciones=[{"operacion": n, "quitar": True}]); sana()
        App.closeDocument(doc().Name)
    # Otra base para la misma pieza.
    nueva(base="Placa", operaciones=[{"tipo": "Taladro", "cara": "Frontal", "diametro_mm": 2, "colocacion": "Centrado"}])
    s = bien("simular_cambio", cambios={"base": "Cilindro", "diametro_exterior_mm": 40}); assert "operaciones[1].fondo" not in s["supuestos"] and s["parametros"]["altura_mm"] == 5, s
    r = bien("aplicar_cambio", simulacion_id=s["simulacion_id"]); assert r["parametros"]["base"] == "Cilindro"; sana(); App.closeDocument(doc().Name)
print("Claude y «Pieza nueva» en FreeCAD " + ".".join(App.Version()[:3]) + ": correcto")
