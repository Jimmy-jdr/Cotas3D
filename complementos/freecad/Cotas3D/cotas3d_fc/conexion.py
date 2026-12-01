"""La cola se atiende en el hilo de la interfaz de FreeCAD."""
import os
import secrets
import json
import queue
import tempfile
import threading
from pathlib import Path
import FreeCAD as App
import FreeCADGui as Gui
from PySide import QtCore, QtWidgets
from . import modelo
from .contrato import leer
from .servidor import Local

class Sesion:
    def __init__(self):
        self.doc = None
        self.servidor = Local()
        self.timer = QtCore.QTimer()
        self.timer.timeout.connect(self.atender)
        self.timer.start(100)
        threading.Thread(target=self.servidor.serve_forever, daemon=True).start()

    def cerrar(self):
        if self.servidor.lectura:
            self.desactivar_lectura()
        self.timer.stop()
        self.servidor.activo.clear()
        self.servidor.shutdown()
        self.servidor.server_close()

    archivo = Path.home() / ".cotas3d" / "consulta.key"

    def activar_lectura(self):
        self.archivo.parent.mkdir(mode=0o700, exist_ok=True)
        clave = secrets.token_urlsafe(32)
        with tempfile.NamedTemporaryFile(mode="w", dir=self.archivo.parent, delete=False) as salida:
            nombre = salida.name
            salida.write(clave)
        try:
            os.replace(nombre, self.archivo)
        finally:
            Path(nombre).unlink(missing_ok=True)
        self.servidor.lectura = clave

    def desactivar_lectura(self):
        self.servidor.lectura = None
        self.archivo.unlink(missing_ok=True)

    def consultar(self):
        if not self.servidor.lectura:
            raise ValueError("La autorización de lectura ha terminado.")
        if self.doc is None or self.doc not in App.listDocuments().values():
            raise ValueError("Envía una placa desde Taller y mantén abierto ese documento.")
        hoja = self.doc.Parametros
        forma = self.doc.Cuerpo.Shape
        if forma.isNull():
            raise ValueError("La placa carece de sólido.")
        caja = forma.BoundBox
        return {"programa":"FreeCAD", "documento":self.doc.Label,
                "parametros":{"columnas":int(hoja.Columnas), "filas":int(hoja.Filas),
                              **{k:getattr(hoja,k).getValueAs("mm").Value for k in
                                 ("Paso","DiametroTaladro","DiametroAvellanado","Altura")}},
                "envolvente_mm":[caja.XLength,caja.YLength,caja.ZLength],
                "volumen_mm3":forma.Volume, "solidos":len(forma.Solids), "valido":forma.isValid()}

    def atender(self):
        try:
            tarea = self.servidor.cola.get_nowait()
        except queue.Empty:
            return
        try:
            tarea.resultado = (200, self.consultar() if tarea.datos is None else self.placa(tarea.datos))
        except Exception as exc:
            tarea.resultado = (422, {"error":str(exc)})
        finally:
            tarea.fin.set()

    def placa(self, datos):
        with tempfile.TemporaryDirectory() as carpeta:
            archivo = Path(carpeta)/"placa.json"
            archivo.write_text(json.dumps(datos), encoding="utf-8")
            tipo, v = leer(archivo)
            if tipo != "placa":
                raise ValueError("Esta conexión admite la plantilla Placa perforada.")
            if self.doc is None:
                self.doc = modelo.importar(archivo)
                Gui.activeDocument().activeView().viewAxonometric()
                Gui.activeDocument().activeView().fitAll()
            else:
                if self.doc not in App.listDocuments().values():
                    raise ValueError("El documento se ha cerrado. Reinicia la conexión en FreeCAD.")
                actuales = modelo.valores_actuales(self.doc,tipo)
                if any(actuales[k]!=v[k] for k in v if k!="pitch"):
                    raise ValueError("Durante esta sesión puedes editar Paso. Para crear otra placa, desconecta y vuelve a conectar.")
                self.doc.openTransaction("Actualizar paso desde Cotas3D")
                try:
                    hoja = self.doc.Parametros
                    hoja.set(hoja.getCellFromAlias("Paso"),str(v["pitch"])+" mm")
                    self.doc.recompute()
                    if modelo.valores_actuales(self.doc,tipo)!=v:
                        raise ValueError("Las cotas del documento difieren de las enviadas.")
                    modelo.verificar(self.doc,tipo,v)
                    self.doc.commitTransaction()
                except Exception:
                    self.doc.abortTransaction()
                    self.doc.recompute()
                    raise
        forma = self.doc.Cuerpo.Shape
        b = forma.BoundBox
        return {"documento":self.doc.Label,"dimensiones":[b.XLength,b.YLength,b.ZLength],
                "volumen":forma.Volume,"paso":modelo.valores_actuales(self.doc,tipo)["pitch"]}

class Conectar:
    sesion = None

    def GetResources(self):
        return {"MenuText":"Conectar o desconectar Taller","ToolTip":"Compartir una placa con Cotas3D en este ordenador"}

    def Activated(self):
        ventana = Gui.getMainWindow()
        if self.sesion is not None:
            self.sesion.cerrar()
            self.sesion = None
            QtWidgets.QMessageBox.information(ventana,"Cotas3D","Conexión finalizada. El documento sigue abierto.")
            return
        try:
            self.sesion = Sesion()
        except OSError as exc:
            QtWidgets.QMessageBox.warning(ventana,"Cotas3D","No se pudo abrir la conexión local. "+str(exc))
            return
        texto = QtWidgets.QMessageBox(ventana)
        texto.setWindowTitle("Conectar Taller")
        texto.setText("Introduce este código en Taller → Diseño. Para desconectar, vuelve a pulsar el mismo comando.")
        texto.setInformativeText(self.sesion.servidor.clave)
        texto.setTextInteractionFlags(QtCore.Qt.TextSelectableByMouse)
        copiar = texto.addButton("Copiar código", QtWidgets.QMessageBox.ActionRole)
        texto.addButton(QtWidgets.QMessageBox.Ok)
        texto.exec_()
        if texto.clickedButton() == copiar:
            QtWidgets.QApplication.clipboard().setText(self.sesion.servidor.clave)


class ConsultasIA:
    def __init__(self, conectar):
        self.conectar = conectar

    def GetResources(self):
        return {"MenuText":"Activar o desactivar consultas IA", "ToolTip":"Autorizar al cliente MCP local a leer la placa de Taller"}

    def Activated(self):
        sesion = self.conectar.sesion
        if sesion is None:
            mensaje = "Primero conecta Taller desde el menú Cotas3D."
        else:
            try:
                if sesion.servidor.lectura:
                    sesion.desactivar_lectura()
                    mensaje = "Consultas IA desactivadas."
                else:
                    sesion.activar_lectura()
                    mensaje = "Consultas IA activadas para la placa de esta sesión."
            except OSError as exc:
                mensaje = "No se pudo actualizar el permiso de consulta: " + str(exc)
        QtWidgets.QMessageBox.information(Gui.getMainWindow(), "Cotas3D", mensaje)
