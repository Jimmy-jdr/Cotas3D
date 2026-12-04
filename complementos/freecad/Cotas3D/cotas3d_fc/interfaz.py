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
                from cotas3d_catalogo import REGENERABLES
                from .contrato import leer
                compartida=False
                if leer(ruta)[0] in REGENERABLES:
                    eleccion,ok=QtWidgets.QInputDialog.getItem(Gui.getMainWindow(),"Importar diseño","Tipo de modelo",["Para edición con IA","Importación clásica"],0,False)
                    if not ok:return
                    compartida=eleccion=="Para edición con IA"
                modelo.importar(ruta,compartida=compartida)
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

class ProbarPlaca:
    def GetResources(self):
        return {"MenuText":"Probar placa de referencia", "ToolTip":"Editar el paso, guardar y reabrir una placa de seis taladros"}

    def Activated(self):
        from .ensayo import probar_placa
        destino = QtWidgets.QFileDialog.getExistingDirectory(Gui.getMainWindow(), "Carpeta para la placa y el informe")
        if destino:
            try:
                ruta, estado = probar_placa(destino)
                QtWidgets.QMessageBox.information(Gui.getMainWindow(), "Prueba de placa", f"{estado}\nInforme: {ruta}")
            except Exception as exc:
                QtWidgets.QMessageBox.warning(Gui.getMainWindow(), "Ensayo interrumpido", str(exc))


class ComprobarNode:
    def GetResources(self):
        return {"MenuText":"Comprobar Node.js","ToolTip":"Volver a buscar Node y mostrar ruta y versión"}

    def Activated(self):
        from .node import detectar
        detectar.cache_clear()
        estado = detectar()
        mostrar = QtWidgets.QMessageBox.information if estado["ok"] else QtWidgets.QMessageBox.warning
        mostrar(Gui.getMainWindow(),"Node.js · Cotas3D",estado["detalle"])


class AdoptarHoja:
    def GetResources(self):
        return {"MenuText":"Adoptar cambios de la hoja","ToolTip":"Validar las cotas manuales y registrar una revisión"}

    def IsActive(self):
        return hasattr(getattr(App.ActiveDocument,"Parametros",None),"ContratoCotas")

    def Activated(self):
        from .adaptador import adoptar_hoja
        try:
            doc=App.ActiveDocument
            cambio=adoptar_hoja(doc)
            mensaje="Revisión "+str(doc.Parametros.RevisionCotas)+" registrada." if cambio else "Las cotas coinciden con la revisión actual."
            QtWidgets.QMessageBox.information(Gui.getMainWindow(),"Cotas3D",mensaje)
        except Exception as exc:
            QtWidgets.QMessageBox.warning(Gui.getMainWindow(),"Revisa los cambios de la hoja",str(exc))
