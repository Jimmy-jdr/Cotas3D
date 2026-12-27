"""Prueba de aceptación del contrato en documentos aislados de FreeCAD."""
import hashlib
import json
import math
import platform
import shutil
import subprocess
import uuid
from datetime import datetime, timezone
from pathlib import Path

import cotas3d_fc
import FreeCAD as App
from cotas3d_catalogo import PLANTILLAS_EDITABLES
from .adaptador import Adaptador
from .conexion import Sesion
from .contrato import completar, cotas_nuevas

CAMBIOS = {
    "placa": ("paso_mm", 20), "arandela": ("diametro_exterior_mm", 30),
    "casquillo": ("taladro_mm", 7), "hex": ("entre_caras_mm", 14),
    "viga": ("largo_mm", 130), "puente": ("angulo_grados", 50),
    "abrazadera": ("diametro_tubo_mm", 20), "organizador": ("columnas", 4),
    "termica": ("pared_mm", 3), "escuadra": ("largo_mm", 65),
    "carril": ("ancho_mm", 22), "bisagra": ("ancho_hoja_mm", 24),
    "corredera": ("largo_mm", 85), "caja": ("largo_mm", 83),
    "garita": ("numero_platos", 5), "engranaje": ("altura_mm", 7),
    "carcasa": ("margen_mm", 9), "llavero": ("inscripcion", "UT3"),
    "calibre": ("altura_mm", 5),
}
PASOS = ("enviar", "medir", "simular", "aplicar", "guardar", "cerrar", "reabrir", "deshacer")
CRUCE = ("comprobar_origen", "copiar", "reabrir", "deshacer")
BANCO = Path(__file__).resolve().parents[1]


def exigir(condicion, mensaje):
    if not condicion:
        raise ValueError(mensaje)


def leer(ruta):
    return json.loads(ruta.read_text(encoding="utf-8"))


def sha(ruta):
    return hashlib.sha256(ruta.read_bytes()).hexdigest()


def comprobar_medidas(actual, previsto):
    for campo in ("solidos", "taladros", "compartimentos"):
        if campo in previsto:
            exigir(actual.get(campo) == previsto[campo], campo + " diferente")
    real, nominal = actual["envolvente_mm"], previsto["envolvente_mm"]
    exigir(len(real) == len(nominal) == 3 and all(
        math.isclose(x, y, abs_tol=.01, rel_tol=0) for x, y in zip(real, nominal)),
        "Envolvente medida %s, esperada %s mm" % (real, nominal))
    if "volumen_mm3" in previsto:
        exigir(math.isclose(actual["volumen_mm3"], previsto["volumen_mm3"],
                            abs_tol=.01, rel_tol=1e-5), "Volumen distinto del esperado")


def comprobar_estado(estado, esperado):
    for campo in ("pieza_id", "plantilla", "revision", "parametros"):
        exigir(estado[campo] == esperado[campo], "Difiere " + campo)
    comprobar_medidas(estado["medidas"], esperado["medidas"])


def completar_estado(tipo, estado):
    """Un informe del banco anterior no trae las cotas añadidas después: valen su valor de partida."""
    nuevas = cotas_nuevas(tipo)
    partida = {externo: nuevas[interno] for externo, interno in PLANTILLAS_EDITABLES[tipo].items() if interno in nuevas}
    return dict(estado, parametros={**partida, **estado["parametros"]})


def entorno():
    try:
        from .node import detectar
    except ImportError:
        ruta = shutil.which("node")
        node = {"ruta": ruta, "version": subprocess.check_output(
            [ruta, "--version"], text=True).strip() if ruta else None, "fuente": "PATH"}
    else:
        node = detectar()
    return {"sistema": platform.system(), "plataforma": platform.platform(),
            "arquitectura": platform.machine(), "freecad": list(App.Version())[:3],
            "node": node, "banco": str(Path(cotas3d_fc.__file__).resolve().parents[1])}


def guardar_informe(destino, informe):
    temporal = destino / "resultados.tmp"
    temporal.write_text(json.dumps(informe, ensure_ascii=False, indent=2), encoding="utf-8")
    temporal.replace(destino / "resultados.json")
    lineas = [informe["modo"] + " · " + informe["entorno"]["plataforma"]]
    for tipo, caso in informe["plantillas"].items():
        lineas.extend(["", tipo + " · " + caso["estado"]])
        for nombre, paso in caso["pasos"].items():
            lineas.append("  " + nombre + " · " + paso["estado"] + " " + paso.get("detalle", ""))
    (destino / "resumen.txt").write_text("\n".join(lineas) + "\n", encoding="utf-8")


class Caso:
    def __init__(self, sesion, caso, guardar, ident):
        self.sesion, self.caso, self.guardar, self.ident = sesion, caso, guardar, ident
        self.abiertos = set()

    def paso(self, nombre, funcion):
        try:
            valor = funcion()
        except Exception as exc:
            self.caso["pasos"][nombre] = {"estado": "ERROR", "detalle": str(exc)}
            raise
        self.caso["pasos"][nombre] = {"estado": "OK"}
        self.guardar()
        return valor

    def orden(self, nombre, **args):
        res = self.sesion.adaptador.ejecutar({"protocolo": "1.0", "herramienta": nombre,
            "argumentos": dict(args, cad="freecad", pieza_id=self.ident)})
        if "error" in res:
            raise ValueError(res["error"] + " · " + res.get("mensaje", ""))
        return res

    def verificar_archivo(self, ruta, esperado):
        doc = App.openDocument(str(ruta))
        self.abiertos.add(doc.Name)
        exigir(doc.Parametros.PiezaId == self.ident, "UUID diferente tras abrir")
        doc.recompute()
        comprobar_estado(self.orden("estado_pieza"), esperado)

    def deshacer(self, inicial, editado):
        self.orden("deshacer", revision=editado["revision"])
        esperado = dict(inicial, revision=editado["revision"] + 1)
        comprobar_estado(self.orden("estado_pieza"), esperado)

    def local(self, tipo, destino, ejemplos):
        def enviar():
            diseno = leer(ejemplos / (tipo + ".json"))
            exigir(diseno["id"] == tipo, "El ejemplo corresponde a otra plantilla")
            estado = self.sesion.contrato({"protocolo": "1.0", "cad": "freecad",
                "pieza_id": self.ident, "revision": None, "accion": "enviar", "diseno": diseno})
            exigir(estado["revision"] == 0 and estado["plantilla"] == tipo
                   and estado["pieza_id"] == self.ident, "Identidad o revisión inicial incorrecta")
            valores = completar(tipo, diseno["values"])
            for externo, interno in PLANTILLAS_EDITABLES[tipo].items():
                exigir(estado["parametros"][externo] == valores[interno],
                       "El nominal difiere del ejemplo en " + externo)
            return estado
        inicial = self.paso("enviar", enviar)
        self.caso["nominal"] = inicial
        def medir():
            medidas = self.orden("medir")["medidas"]
            comprobar_medidas(medidas, inicial["medidas"])
            exigir(medidas["volumen_mm3"] > 0, "Sólido sin volumen")
        self.paso("medir", medir)
        campo, nuevo = CAMBIOS[tipo]
        esperado = dict(inicial["parametros"], **{campo: nuevo})
        def simular():
            exigir(inicial["parametros"][campo] != nuevo, "El cambio coincide con el nominal")
            sim = self.orden("simular_cambio", cambios={campo: nuevo})
            exigir(sim["parametros"] == esperado, "Cotas simuladas incorrectas")
            comprobar_estado(self.orden("estado_pieza"), inicial)
            return sim
        sim = self.paso("simular", simular)
        self.caso["prevision"] = sim["previsto"]
        def aplicar():
            self.orden("aplicar_cambio", simulacion_id=sim["simulacion_id"])
            estado = self.orden("estado_pieza")
            referencia = dict(inicial, revision=inicial["revision"]+1, parametros=esperado,
                              medidas=sim["previsto"])
            comprobar_estado(estado, referencia)
            exigir(not math.isclose(estado["medidas"]["volumen_mm3"], inicial["medidas"]["volumen_mm3"],
                                    abs_tol=.01, rel_tol=1e-7), "El sólido conserva su volumen nominal")
            return estado
        editado = self.paso("aplicar", aplicar)
        self.caso["editado"] = editado
        def guardar():
            ruta = Path(self.orden("guardar")["archivo"]).resolve()
            exigir(destino.resolve() in ruta.parents and ruta.is_file(), "No se creó el FCStd de prueba")
            self.caso.update(archivo=ruta.relative_to(destino.resolve()).as_posix(), sha256=sha(ruta))
            return ruta
        ruta = self.paso("guardar", guardar)
        self.paso("cerrar", lambda: App.closeDocument(self.sesion.adaptador.documento(self.ident).Name))
        self.paso("reabrir", lambda: self.verificar_archivo(ruta, editado))
        self.paso("deshacer", lambda: self.deshacer(inicial, editado))

    def cruzado(self, tipo, destino, carpeta, fuente):
        def comprobar():
            fila = fuente["plantillas"][tipo]
            exigir(fila["estado"] == "OK", "La plantilla no pasó la prueba de origen")
            self.ident = str(uuid.UUID(fila["editado"]["pieza_id"]))
            exigir(all(doc.Parametros.PiezaId != self.ident for doc in self.sesion.adaptador.docs()),
                   "Cierra primero el documento con este UUID")
            ruta = (carpeta / fila["archivo"]).resolve()
            exigir(carpeta.resolve() in ruta.parents and ruta.suffix.lower() == ".fcstd"
                   and sha(ruta) == fila["sha256"], "FCStd ausente o huella incorrecta")
            return fila, ruta
        fila, ruta = self.paso("comprobar_origen", comprobar)
        nominal, editado = (completar_estado(tipo, fila[k]) for k in ("nominal", "editado"))
        copia = self.paso("copiar", lambda: shutil.copyfile(ruta, destino / (tipo + ".FCStd")))
        self.paso("reabrir", lambda: self.verificar_archivo(copia, editado))
        self.paso("deshacer", lambda: self.deshacer(nominal, editado))


def ejecutar(carpeta, origen=None, ejemplos=None):
    info = entorno()
    fuente = leer(Path(origen) / "resultados.json") if origen else None
    if origen:
        exigir(fuente["modo"] == "local" and fuente["formato"] == 1, "Selecciona un informe local de fase C")
        exigir(set(fuente["plantillas"]) == set(CAMBIOS) and "correctas" in fuente and
               all(fila["estado"] in ("OK","ERROR") for fila in fuente["plantillas"].values()),
               "El ensayo de origen todavía no tiene un informe final")
        exigir(set(fuente["plantillas"]) == set(CAMBIOS) and "correctas" in fuente and
               all(fila["estado"] in ("OK", "ERROR") for fila in fuente["plantillas"].values()),
               "El ensayo de origen todavía no tiene un informe final de las 19 plantillas")
    destino = Path(carpeta) / ("Cotas3D-C-" + platform.system() + "-" + uuid.uuid4().hex[:8])
    destino.mkdir(parents=True)
    sesion = Sesion.__new__(Sesion)
    sesion.adaptador = Adaptador(destino)
    sesion.doc = None
    informe = {"formato": 1, "fecha_utc": datetime.now(timezone.utc).isoformat(),
               "modo": "reapertura" if origen else "local", "entorno": info, "plantillas": {}}
    if origen:
        informe["sistema_origen"] = fuente["entorno"]["sistema"]
        informe["cruce_mac_windows"] = {informe["sistema_origen"], info["sistema"]} == {"Darwin", "Windows"}
    exigir(set(CAMBIOS) == set(PLANTILLAS_EDITABLES), "El banco instalado debe ofrecer las 19 plantillas de Cotas3D")
    guardar = lambda: guardar_informe(destino, informe)
    activo = getattr(App.ActiveDocument, "Name", None)
    for tipo in CAMBIOS:
        caso = {"estado": "EN CURSO", "pasos": {p: {"estado": "OMITIDO"} for p in (CRUCE if origen else PASOS)}}
        informe["plantillas"][tipo] = caso
        ensayo = Caso(sesion, caso, guardar, str(uuid.uuid4()))
        previos = set(App.listDocuments())
        try:
            if origen:
                ensayo.cruzado(tipo, destino, Path(origen), fuente)
            else:
                ensayo.local(tipo, destino, Path(ejemplos) if ejemplos else BANCO / "ensayos-c")
            caso["estado"] = "OK"
        except Exception as exc:
            caso.update(estado="ERROR", detalle=str(exc))
        finally:
            for nombre, doc in list(App.listDocuments().items()):
                meta = getattr(doc, "Parametros", None)
                if nombre not in previos and (nombre in ensayo.abiertos or
                                               getattr(meta, "PiezaId", None) == ensayo.ident):
                    App.closeDocument(nombre)
            sesion.doc = None
            if activo and activo in App.listDocuments():
                App.setActiveDocument(activo)
            guardar()
        App.Console.PrintMessage("Cotas3D · %s · %s\n" % (tipo, caso["estado"]))
    informe["correctas"] = sum(c["estado"] == "OK" for c in informe["plantillas"].values())
    guardar()
    return destino


class Probar19:
    def GetResources(self):
        return {"MenuText": "Probar las 19 plantillas", "ToolTip": "Comprobar edición, persistencia y deshacer en FreeCAD"}

    def Activated(self):
        import FreeCADGui as Gui
        from PySide import QtWidgets
        ventana = Gui.getMainWindow()
        opciones = ["Generar y probar las 19 plantillas", "Comprobar archivos de otro equipo"]
        opcion, ok = QtWidgets.QInputDialog.getItem(ventana, "Cotas3D", "Prueba", opciones, 0, False)
        if not ok:
            return
        origen = None
        if opcion == opciones[1]:
            origen = QtWidgets.QFileDialog.getExistingDirectory(ventana, "Carpeta que contiene resultados.json y los FCStd")
            if not origen:
                return
        carpeta = QtWidgets.QFileDialog.getExistingDirectory(ventana, "Dónde guardar el nuevo informe")
        if not carpeta:
            return
        try:
            ruta = ejecutar(carpeta, origen)
            n = leer(ruta / "resultados.json")["correctas"]
            QtWidgets.QMessageBox.information(ventana, "Cotas3D", "%s/19 correctas.\n%s" % (n, ruta))
        except Exception as exc:
            QtWidgets.QMessageBox.warning(ventana, "Cotas3D", str(exc))
