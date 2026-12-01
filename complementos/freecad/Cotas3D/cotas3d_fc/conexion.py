"""La cola se atiende en el hilo de la interfaz de FreeCAD."""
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
        self.timer.stop()
        self.servidor.activo.clear()
        self.servidor.shutdown()
        self.servidor.server_close()

    def atender(self):
        try:
            tarea = self.servidor.cola.get_nowait()
        except queue.Empty:
            return
        try:
            tarea.resultado = (200, self.placa(tarea.datos))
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
        texto.exec_()
