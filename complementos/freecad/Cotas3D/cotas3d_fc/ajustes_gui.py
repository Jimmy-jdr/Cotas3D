"""Comandos de preferencias locales y estado visible del permiso IA."""
from PySide import QtCore, QtWidgets
import FreeCADGui as Gui
from . import preferencias

class Ajustes:
    def __init__(self,conectar):
        self.conectar=conectar
        self.indicador=QtWidgets.QLabel()
        Gui.getMainWindow().statusBar().addPermanentWidget(self.indicador)
        self.actualizar()
        QtWidgets.QApplication.instance().aboutToQuit.connect(self.cerrar)
        try:
            if preferencias.leer().get("autoconectar") is True:
                QtCore.QTimer.singleShot(0,self.iniciar)
        except (ValueError,OSError) as exc:self.avisar(exc)

    def iniciar(self):
        if self.conectar.sesion is None:
            self.conectar.abrir(mostrar_codigo=False)

    def cerrar(self):
        if self.conectar.sesion:
            self.conectar.sesion.cerrar()
            self.conectar.sesion=None

    def actualizar(self):
        sesion=self.conectar.sesion
        modo=sesion.adaptador.modo if sesion and sesion.servidor.edicion else "desactivada"
        self.indicador.setText("Cotas3D · IA "+modo)

    def avisar(self,exc):
        QtWidgets.QMessageBox.warning(Gui.getMainWindow(),"Preferencias Cotas3D",str(exc))

    def GetResources(self):
        return {"MenuText":"Preferencias y Talleres recordados","ToolTip":"Gestionar inicio automático, perfiles y edición IA"}

    def Activated(self):
        try:self.mostrar()
        except (ValueError,OSError) as exc:self.avisar(exc)

    def mostrar(self):
        datos=preferencias.leer()
        dlg=QtWidgets.QDialog(Gui.getMainWindow())
        dlg.setWindowTitle("Preferencias de Cotas3D")
        layout=QtWidgets.QVBoxLayout(dlg)
        auto=QtWidgets.QCheckBox("Conectar Taller al cargar el banco")
        auto.setChecked(datos.get("autoconectar") is True);layout.addWidget(auto)
        layout.addWidget(QtWidgets.QLabel("Modo de edición IA al iniciar la conexión"))
        modo=QtWidgets.QComboBox()
        modo.addItems(["Desactivada","preguntar","proponer"])
        modo.setCurrentText(datos.get("modo_ia","Desactivada"));layout.addWidget(modo)
        olvidar=QtWidgets.QPushButton("Desactivar y olvidar la edición IA")
        def desactivar():
            try:
                if self.conectar.sesion:self.conectar.sesion.revocar_edicion()
                self.actualizar()
                preferencias.modificar(lambda c:c.pop("modo_ia",None))
                modo.setCurrentText("Desactivada")
            except (ValueError,OSError) as exc:self.avisar(exc)
        olvidar.clicked.connect(desactivar);layout.addWidget(olvidar)
        layout.addWidget(QtWidgets.QLabel("Talleres recordados en este ordenador"))
        perfiles=QtWidgets.QComboBox()
        for huella,nombre in datos.get("talleres",{}).items():
            perfiles.addItem(nombre+" · "+huella[:8],huella)
        layout.addWidget(perfiles)
        revocar=QtWidgets.QPushButton("Revocar el perfil seleccionado")
        revocar.setEnabled(perfiles.count()>0)
        def quitar():
            try:
                preferencias.revocar(perfiles.currentData())
                perfiles.removeItem(perfiles.currentIndex())
                revocar.setEnabled(perfiles.count()>0)
            except (ValueError,OSError) as exc:self.avisar(exc)
        revocar.clicked.connect(quitar);layout.addWidget(revocar)
        if self.conectar.sesion:
            codigo=QtWidgets.QPushButton("Mostrar código de la sesión")
            codigo.clicked.connect(self.conectar.mostrar_codigo);layout.addWidget(codigo)
        botones=QtWidgets.QDialogButtonBox(QtWidgets.QDialogButtonBox.Save|QtWidgets.QDialogButtonBox.Cancel)
        botones.accepted.connect(dlg.accept);botones.rejected.connect(dlg.reject);layout.addWidget(botones)
        if dlg.exec_():
            elegido=modo.currentText()
            preferencias.modificar(lambda c:c.update(autoconectar=auto.isChecked(),modo_ia=elegido))
            if self.conectar.sesion and elegido!=datos.get("modo_ia","Desactivada"):
                if elegido=="Desactivada":self.conectar.sesion.revocar_edicion()
                else:self.conectar.sesion.autorizar_edicion(elegido)
            self.actualizar()
