from pathlib import Path
import json
import FreeCAD as App
import FreeCADGui as Gui
from PySide import QtCore, QtWidgets
from . import modelo

RAIZ=Path(__file__).resolve().parents[1]
ICONO=str(RAIZ/"logo.svg")

class Importar:
    def __init__(self, modo=lambda: "preguntar"):
        self.modo = modo

    def GetResources(self):
        return {"Pixmap":ICONO,"MenuText":"Abrir pieza de Cotas3D…","ToolTip":"Abrir un diseño JSON en un documento nuevo de FreeCAD"}

    def Activated(self):
        ruta,_=QtWidgets.QFileDialog.getOpenFileName(Gui.getMainWindow(),"Abrir pieza de Cotas3D","","Diseños Cotas3D (*.json)")
        if ruta:
            try:
                modelo.importar(ruta,compartida=self.modo()!="Desactivada")
                Gui.activeDocument().activeView().viewAxonometric()
                Gui.activeDocument().activeView().fitAll()
            except Exception as exc:
                QtWidgets.QMessageBox.warning(Gui.getMainWindow(),"Importación Cotas3D","No se pudo crear la pieza.\n"+str(exc))

class Verificar:
    def GetResources(self):
        return {"Pixmap":str(RAIZ/"comprobar.svg"),"MenuText":"Comprobar pieza","ToolTip":"Validar la geometría y revisar los cambios manuales de cotas"}

    def IsActive(self):
        return bool(App.ActiveDocument and hasattr(App.ActiveDocument.getObject("Cuerpo"),"PlantillaCotas3D"))

    def Activated(self):
        try:
            doc=App.ActiveDocument
            pieza=doc.Cuerpo.PlantillaCotas3D
            v=modelo.valores_actuales(doc,pieza)
            if hasattr(doc.Parametros,"ContratoCotas"):
                from .uso import diferencias
                from .adaptador import adoptar_hoja
                from .contrato import PARAM
                nombre=lambda k:PARAM.get(k,k)
                cambios=diferencias(json.loads(doc.Parametros.ContratoCotas),v)
                if cambios:
                    if pieza=="libre":
                        from .libre import describir
                        texto=describir(json.loads(doc.Parametros.ContratoCotas),v)
                    else:texto="\n".join(f"{nombre(k)}: {a} → {b}" for k,a,b in cambios)
                    respuesta=QtWidgets.QMessageBox.question(Gui.getMainWindow(),"Comprobar pieza",
                        texto+"\n\n¿Adoptar estos cambios?",QtWidgets.QMessageBox.Yes|QtWidgets.QMessageBox.Cancel,
                        QtWidgets.QMessageBox.Cancel)
                    if respuesta!=QtWidgets.QMessageBox.Yes:
                        return
                    adoptar_hoja(doc)
            vol=modelo.verificar(doc,pieza,v)
            Gui.getMainWindow().statusBar().showMessage(f"Pieza válida. Volumen {vol:.3f} mm³.",5000)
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


class Imprimir:
    def GetResources(self):
        return {"MenuText":"Exportar para imprimir (3MF)…","ToolTip":"Colocar en la cama la pieza que hay en FreeCAD, con tus cambios, y guardarla para Bambu Studio"}

    def IsActive(self):
        return bool(App.ActiveDocument and App.ActiveDocument.Objects)

    def preguntar(self,doc):
        """Impresora y si se coloca. Devuelve None si se cancela."""
        from .impresion import impresoras
        camas,elegida=impresoras(doc)
        d=QtWidgets.QDialog(Gui.getMainWindow());d.setWindowTitle("Exportar para imprimir");caja=QtWidgets.QVBoxLayout(d)
        lista=QtWidgets.QComboBox(d);lista.addItems([n+" · "+" × ".join(f"{x:g}" for x in c)+" mm" for n,c in camas.items()]);lista.setCurrentIndex(list(camas).index(elegida))
        rotulo=QtWidgets.QLabel("&Impresora",d);rotulo.setBuddy(lista)
        igual=QtWidgets.QCheckBox("Exportar &tal como está en FreeCAD, sin colocarla",d);igual.toggled.connect(lista.setDisabled)
        botones=QtWidgets.QDialogButtonBox(QtWidgets.QDialogButtonBox.Ok|QtWidgets.QDialogButtonBox.Cancel,d)
        botones.button(QtWidgets.QDialogButtonBox.Ok).setText("Guardar…");botones.button(QtWidgets.QDialogButtonBox.Cancel).setText("Cancelar")
        botones.accepted.connect(d.accept);botones.rejected.connect(d.reject)
        for w in (rotulo,lista,igual,botones):caja.addWidget(w)
        if (d.exec if hasattr(d,"exec") else d.exec_)()!=QtWidgets.QDialog.Accepted:return None
        nombre=list(camas)[lista.currentIndex()]
        return nombre,camas[nombre],igual.isChecked()

    def Activated(self):
        from . import impresion, preferencias
        ventana=Gui.getMainWindow();titulo="Exportar para imprimir"
        try:
            doc=App.ActiveDocument
            respuesta=self.preguntar(doc)
            if respuesta is None:return
            nombre,cama,igual=respuesta
            doc.recompute()
            plan=None
            if not igual:
                QtWidgets.QApplication.setOverrideCursor(QtCore.Qt.WaitCursor)
                try:plan=impresion.colocar(doc,cama)
                except ImportError:
                    QtWidgets.QMessageBox.warning(ventana,titulo,"Esta versión de FreeCAD no trae numpy y la postura no se puede calcular. La pieza se guardará tal como está.")
                finally:QtWidgets.QApplication.restoreOverrideCursor()
                if plan and plan["fuera"]:raise ValueError("No cabe en la "+nombre+": "+", ".join(plan["bloques"][i]["nombre"] for i in plan["fuera"])+". Elige otra impresora o cambia las cotas.")
            carpeta=Path(doc.FileName).parent if doc.FileName else Path.home()
            ruta,filtro=QtWidgets.QFileDialog.getSaveFileName(ventana,titulo,str(carpeta/(doc.Label+".3mf")),"3MF (*.3mf);;STL (*.stl)")
            if not ruta:return
            if Path(ruta).suffix.lower() not in (".3mf",".stl"):ruta+=".stl" if "stl" in filtro else ".3mf"
            if plan is None:
                impresion.exportar(doc,ruta)
                ventana.statusBar().showMessage("Archivo guardado: "+ruta,10000);return
            existen=[r.name for r in impresion.rutas(ruta,plan) if r.exists()] if len(plan["placas"])>1 else []
            if existen and QtWidgets.QMessageBox.question(ventana,titulo,"Ya existen: "+", ".join(existen)+". ¿Reemplazarlos?")!=QtWidgets.QMessageBox.Yes:return
            archivos=impresion.escribir(ruta,plan)
            preferencias.modificar(lambda d:d.update(impresora=nombre))
            varias=f"Las piezas no caben juntas: hay {len(archivos)} archivos, uno por placa.\n\n" if len(archivos)>1 else ""
            texto="\n\n".join((n+"\n" if len(plan["textos"])>1 else "")+" ".join(f) for n,f in plan["textos"])
            aviso=QtWidgets.QMessageBox(QtWidgets.QMessageBox.Information,titulo,"",QtWidgets.QMessageBox.Ok,ventana)
            aviso.setTextFormat(QtCore.Qt.PlainText) # Los nombres de los cuerpos se muestran como texto.
            aviso.setText(varias+texto+"\n\nGuardado: "+", ".join(r.name for r in archivos));(aviso.exec if hasattr(aviso,"exec") else aviso.exec_)()
        except Exception as exc:
            QtWidgets.QMessageBox.warning(ventana,titulo,"No se pudo exportar la pieza.\n"+str(exc))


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
