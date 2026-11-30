from pathlib import Path
import FreeCAD as App
import FreeCADGui as Gui
from PySide import QtWidgets
from . import modelo

RAIZ=Path(__file__).resolve().parents[1]
ICONO=str(RAIZ/"logo.svg")

class Importar:
    def GetResources(self):
        return {"Pixmap":ICONO,"MenuText":"Importar diseño Cotas3D","ToolTip":"Crear una pieza a partir de un archivo JSON local"}

    def Activated(self):
        ruta,_=QtWidgets.QFileDialog.getOpenFileName(Gui.getMainWindow(),"Importar diseño Cotas3D","","Diseños Cotas3D (*.json)")
        if ruta:
            try:
                modelo.importar(ruta)
                Gui.activeDocument().activeView().viewAxonometric()
                Gui.activeDocument().activeView().fitAll()
            except Exception as exc:
                QtWidgets.QMessageBox.warning(Gui.getMainWindow(),"Importación Cotas3D","No se pudo crear la pieza.\n"+str(exc))

class Verificar:
    def GetResources(self):
        return {"MenuText":"Comprobar pieza actual","ToolTip":"Revisar las cotas, los croquis y el sólido después de editar"}

    def IsActive(self):
        return bool(App.ActiveDocument and hasattr(App.ActiveDocument.getObject("Cuerpo"),"PlantillaCotas3D"))

    def Activated(self):
        try:
            doc=App.ActiveDocument
            pieza=doc.Cuerpo.PlantillaCotas3D
            v=modelo.valores_actuales(doc,pieza)
            vol=modelo.verificar(doc,pieza,v)
            QtWidgets.QMessageBox.information(Gui.getMainWindow(),"Cotas3D",f"Pieza válida. Volumen {vol:.3f} mm³.")
        except Exception as exc:
            QtWidgets.QMessageBox.warning(Gui.getMainWindow(),"Revisa los parámetros",str(exc))

class Ensayar:
    def GetResources(self):
        return {"MenuText":"Probar los diseños de ejemplo","ToolTip":"Guardar, reabrir y modificar las piezas de prueba"}

    def Activated(self):
        from .ensayo import ejecutar
        destino=QtWidgets.QFileDialog.getExistingDirectory(Gui.getMainWindow(),"Elige dónde guardar las piezas y el informe")
        if destino:
            try:
                ruta,fallos=ejecutar(destino)
                QtWidgets.QMessageBox.information(Gui.getMainWindow(),"Ensayo Cotas3D",f"Casos con incidencias: {fallos}. Informe: {ruta}")
            except Exception as exc:
                QtWidgets.QMessageBox.warning(Gui.getMainWindow(),"Ensayo interrumpido",str(exc))
