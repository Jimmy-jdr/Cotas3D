"""Interfaz del banco para el aula. Todas las operaciones de FreeCAD se ejecutan en Qt."""
import threading
import time
from pathlib import Path

import FreeCAD as App
import FreeCADGui as Gui
from PySide import QtCore, QtGui, QtWidgets

from . import modelo, preferencias
from .conexion import Sesion
from .uso import ESPERAS, ESTADOS, MODOS, estado, mostrar_guia

BANCO = Path(__file__).resolve().parents[1]
IA = ("Cotas3D_IASin", "Cotas3D_IAPreguntar", "Cotas3D_IAProponer")


class Orden:
    def __init__(self, titulo, accion, descripcion="", icono=None):
        self.titulo = titulo
        self.accion = accion
        self.descripcion = descripcion or titulo
        self.icono = icono

    def GetResources(self):
        recursos = {"MenuText": self.titulo, "ToolTip": self.descripcion}
        if self.icono:
            recursos["Pixmap"] = str(BANCO / self.icono)
        return recursos

    def Activated(self):
        self.accion()


def reconocer(doc):
    from cotas3d_catalogo import PLANTILLAS_EDITABLES
    from . import adaptador, modelo, parametricas
    if doc is None or doc.Name in modelo.documentos_en_construccion or not doc.Objects:
        return None
    hoja = doc.getObject("Parametros")
    if getattr(hoja, "PiezaId", None):
        return hoja.PiezaId
    tipo = getattr(doc.getObject("Cuerpo"), "PlantillaCotas3D", None)
    if hoja and tipo in PLANTILLAS_EDITABLES:
        valores = modelo.valores_actuales(doc, tipo)
        if tipo == "placa":
            adaptador.medir(doc, valores)
        else:
            parametricas.medir(doc, tipo, valores)
        ident = adaptador.uuid_nuevo()
        doc.openTransaction("Identificar pieza de Cotas3D")
        try:
            adaptador.compartir(doc, ident, valores, tipo)
            doc.commitTransaction()
        except Exception:
            doc.abortTransaction()
            raise
        return ident
    if not hoja and all(o.TypeId == "Part::Feature" for o in doc.Objects):
        return adaptador.compartir_solidos(doc)
    return None


class Aula:
    def __init__(self):
        self.ventana = Gui.getMainWindow()
        self.indicador = QtWidgets.QToolButton(self.ventana)
        self.indicador.setAutoRaise(True)
        self.indicador.clicked.connect(self.preferencias)
        self.indicador.setToolTip("Abrir las preferencias de Cotas3D")
        self.ventana.statusBar().addPermanentWidget(self.indicador)
        self.temporizador = QtCore.QTimer(self.indicador)
        self.temporizador.timeout.connect(self.pulso)
        self.sesion = None
        self.datos = {}
        self.deseado = False
        self.activo = False
        self.inicializado = False
        self.ultimo_estado = None
        self.intentos = 0
        self.proximo = 0
        self.documento = None
        self.asistente = None
        self.guia_ofrecida = False
        self.nodo = None
        self.nodo_avisado = False
        self.ultimo_perfil = None
        self.avisos_errores = set()
        self.iconos = {}
        QtWidgets.QApplication.instance().aboutToQuit.connect(self.cerrar)

    def modo(self):
        return self.datos.get("modo_ia", "Desactivada")

    def iniciar(self):
        self.activo = True
        self.indicador.show()
        if not self.inicializado:
            try:
                copias = BANCO.parent.parent / "Copias-Cotas3D"
                antiguo = copias.is_dir() and any(copias.glob("Banco-*/InitGui.py"))
                self.datos = preferencias.migrar(antiguo)
                self.inicializado = True
                self.deseado = self.datos["autoconectar"]
            except (OSError,ValueError) as exc:
                self.aviso("Revisa los permisos de .cotas3d y vuelve a activar el banco. " + str(exc))
                self.refrescar("desconectado")
                return
            def comprobar_node():
                from .node import detectar
                self.nodo = detectar()
            threading.Thread(target=comprobar_node, daemon=True).start()
        self.temporizador.start(750)
        self.pulso()
        QtCore.QTimer.singleShot(0,self.actualizar_acciones)
        if mostrar_guia(self.datos) and not self.guia_ofrecida:
            self.guia_ofrecida = True
            QtCore.QTimer.singleShot(0,self.guia)

    def salir(self):
        self.activo = False
        # El usuario puede seguir utilizando Claude mientras trabaja en otro banco.
        if self.sesion is None:
            self.temporizador.stop()

    def cerrar(self):
        self.temporizador.stop()
        self.deseado = False
        self.detener()

    def detener(self):
        sesion, self.sesion = self.sesion, None
        self.documento = None
        if sesion:
            sesion.cerrar()

    def aviso(self, texto):
        self.ventana.statusBar().showMessage(texto, 6500)

    def activar_permisos(self):
        if not self.sesion:
            return
        s = self.sesion
        if self.modo() == "Desactivada":
            s.desactivar_lectura()
            s.revocar_edicion()
        else:
            try:
                if not s.servidor.lectura:
                    s.activar_lectura()
                s.autorizar_edicion(self.modo())
            except Exception:
                s.desactivar_lectura()
                s.revocar_edicion()
                raise
        self.documento = None

    def aplicar_modo(self, modo):
        try:
            preferencias.elegir_modo(modo)
            self.datos = preferencias.leer()
            self.activar_permisos()
            self.aviso("IA en modo " + modo.capitalize())
        except (ValueError,OSError) as exc:
            self.aviso("Comprueba los permisos del perfil y vuelve a elegir el modo de IA. " + str(exc))
        self.actualizar_acciones()
        self.refrescar(self.ultimo_estado or "desconectado")

    def conectar(self):
        if self.ultimo_estado in ("conectado","reintentando"):
            self.deseado = False
            self.detener()
            self.refrescar("desconectado")
            self.aviso("Taller desconectado. Puedes volver a conectarlo desde el menú.")
        else:
            self.deseado = True
            self.intentos = 0
            self.proximo = 0
            self.pulso()
            if self.sesion and not self.datos.get("talleres"):
                self.codigo()

    def pulso(self):
        ahora = time.monotonic()
        if self.deseado and self.sesion is None and ahora >= self.proximo:
            try:
                self.sesion = Sesion()
                self.sesion.seguir_activa = True
                self.activar_permisos()
                self.intentos = 0
            except (ValueError,OSError) as exc:
                self.detener()
                self.proximo = ahora + ESPERAS[min(self.intentos,len(ESPERAS)-1)]
                if self.intentos == 0:
                    self.aviso("No se pudo iniciar la conexión. Comprueba el perfil y si hay otro FreeCAD abierto. " + str(exc))
                self.intentos += 1
        ultimo, perfil = self.sesion.servidor.ultimo_contacto if self.sesion else (0,None)
        nuevo = estado(ahora, ultimo, self.deseado and (self.intentos or self.datos.get("talleres") or ultimo))
        if nuevo != self.ultimo_estado:
            if nuevo == "conectado":
                self.aviso("Taller conectado")
            elif self.ultimo_estado == "conectado":
                self.aviso("Taller desconectado. Se reintentará automáticamente.")
            self.refrescar(nuevo)
        if perfil and perfil != self.ultimo_perfil:
            self.ultimo_perfil = perfil
            try:
                if preferencias.leer().get("ultimo_taller") != perfil:
                    preferencias.modificar(lambda d:d.update(ultimo_taller=perfil))
                self.datos = preferencias.leer()
            except (ValueError,OSError) as exc:
                self.aviso("No se pudo recordar el último Taller. " + str(exc))
        if self.sesion and self.sesion.servidor.edicion:
            doc = App.ActiveDocument
            firma = (doc,len(doc.Objects)) if doc else None
            if firma != self.documento and (doc is None or doc.Name not in modelo.documentos_en_construccion):
                self.documento = firma
                self.compartir(False)
        if self.nodo is not None and not self.nodo["ok"] and not self.nodo_avisado:
            self.nodo_avisado = True
            self.aviso("Instala Node.js 22 o posterior y pulsa Herramientas de prueba → Comprobar Node.js.")

    def compartir(self, manual=True):
        if not self.sesion or not self.sesion.servidor.edicion:
            if manual:
                self.aviso("Conecta el banco y elige Preguntar o Proponer para compartir la pieza.")
            return
        try:
            ident = reconocer(App.ActiveDocument)
            if manual:
                self.aviso("Pieza disponible para la IA." if ident else "Abre un diseño de Cotas3D o un documento STEP de sólidos.")
        except Exception as exc:
            self.aviso("Revisa la pieza activa antes de compartirla. " + str(exc))

    def refrescar(self, nuevo):
        self.ultimo_estado = nuevo
        simbolo, color, _ = ESTADOS[nuevo]
        texto = "Cotas3D · Taller " + simbolo + " " + nuevo + " · IA " + self.modo().lower()
        if self.modo() != "Desactivada" and (not self.sesion or not self.sesion.servidor.edicion):
            texto += " (en espera)"
        self.indicador.setText(texto)
        self.indicador.setAccessibleName(texto)
        self.indicador.setStyleSheet("QToolButton {color:"+color+"; padding: 2px 6px;}")
        self.actualizar_acciones()

    def actualizar_acciones(self):
        if not self.activo:
            return
        accion_qt = getattr(QtGui,"QAction",None) or QtWidgets.QAction
        acciones = self.ventana.findChildren(accion_qt)
        nuevo = self.ultimo_estado or "desconectado"
        _, color, texto = ESTADOS[nuevo]
        if nuevo not in self.iconos:
            imagen = QtGui.QPixmap(24,24)
            imagen.fill(QtCore.Qt.transparent)
            pintor = QtGui.QPainter(imagen)
            pintor.setRenderHint(QtGui.QPainter.Antialiasing)
            pintor.setBrush(QtGui.QColor(color))
            pintor.setPen(QtGui.QColor(color))
            pintor.drawEllipse(3,3,18,18)
            pintor.setPen(QtGui.QColor("white"))
            pintor.drawText(imagen.rect(),QtCore.Qt.AlignCenter,{"conectado":"✓","desconectado":"○","reintentando":"…"}[nuevo])
            pintor.end()
            self.iconos[nuevo] = QtGui.QIcon(imagen)
        for accion in acciones:
            nombre = accion.objectName()
            if nombre == "Cotas3D_Conectar" or accion.text().replace("&","") in [e[2] for e in ESTADOS.values()]:
                accion.setText(texto)
                accion.setIcon(self.iconos[nuevo])
            elif nombre in IA:
                accion.setCheckable(True)
                accion.setChecked(MODOS[IA.index(nombre)] == self.modo())
        for menu in self.ventana.findChildren(QtWidgets.QMenu):
            if any(a.objectName() in IA for a in menu.actions()):
                menu.setTitle("IA: " + self.modo().capitalize())

    def codigo(self):
        if self.sesion:
            QtWidgets.QApplication.clipboard().setText(self.sesion.servidor.clave)
            self.aviso("Código copiado. Pégalo en Taller → Diseño → Enviar a FreeCAD y pulsa Recordar Taller.")
        else:
            self.aviso("Activa la conexión con Taller para obtener un código.")

    def preparar_emparejamiento(self):
        self.deseado = True
        self.proximo = 0
        self.pulso()
        self.codigo()

    def preferencias(self):
        try:
            self.datos = preferencias.leer()
            self.mostrar_preferencias()
        except (ValueError,OSError) as exc:
            self.aviso("Revisa el archivo de preferencias. " + str(exc))

    def mostrar_preferencias(self):
        dlg = QtWidgets.QDialog(self.ventana)
        dlg.setWindowTitle("Preferencias de Cotas3D")
        layout = QtWidgets.QVBoxLayout(dlg)
        auto = QtWidgets.QCheckBox("Conectar con el Taller al activar el banco")
        auto.setChecked(bool(self.datos.get("autoconectar",True)))
        layout.addWidget(auto)
        layout.addWidget(QtWidgets.QLabel("Talleres recordados en este ordenador"))
        perfiles = QtWidgets.QComboBox()
        for huella,nombre in self.datos.get("talleres",{}).items():
            perfiles.addItem(nombre,huella)
        indice = perfiles.findData(self.datos.get("ultimo_taller",""))
        if indice >= 0:
            perfiles.setCurrentIndex(indice)
        layout.addWidget(perfiles)
        revocar = QtWidgets.QPushButton("Olvidar el Taller seleccionado")
        revocar.setEnabled(perfiles.count()>0)
        def olvidar():
            clave = perfiles.currentData()
            if clave and QtWidgets.QMessageBox.question(dlg,"Olvidar Taller","¿Retirar el acceso de este Taller?") == QtWidgets.QMessageBox.Yes:
                preferencias.revocar(clave)
                perfiles.removeItem(perfiles.currentIndex())
                revocar.setEnabled(perfiles.count()>0)
                self.datos = preferencias.leer()
                if self.sesion and self.sesion.servidor.ultimo_contacto[1] == clave:
                    self.sesion.servidor.ultimo_contacto = (0,None)
        revocar.clicked.connect(olvidar)
        layout.addWidget(revocar)
        codigo = QtWidgets.QPushButton("Copiar código para emparejar otro Taller")
        codigo.clicked.connect(self.preparar_emparejamiento)
        layout.addWidget(codigo)
        guia = QtWidgets.QPushButton("Abrir el asistente de inicio")
        guia.clicked.connect(lambda: (dlg.reject(),self.guia()))
        layout.addWidget(guia)
        botones = QtWidgets.QDialogButtonBox(QtWidgets.QDialogButtonBox.Save|QtWidgets.QDialogButtonBox.Cancel)
        botones.accepted.connect(dlg.accept)
        botones.rejected.connect(dlg.reject)
        layout.addWidget(botones)
        if dlg.exec_():
            preferencias.modificar(lambda d:d.update(autoconectar=auto.isChecked()))
            self.datos = preferencias.leer()
            if auto.isChecked() and not self.deseado:
                self.deseado = True
                self.proximo = 0
            elif not auto.isChecked() and self.ultimo_estado != "conectado":
                self.deseado = False
                self.detener()
            self.pulso()

    def guia(self):
        if self.asistente:
            self.asistente.raise_()
            return
        from .bienvenida import Bienvenida
        self.asistente = Bienvenida(self)
        self.asistente.finished.connect(self.fin_guia)
        self.asistente.open()

    def fin_guia(self, resultado):
        self.asistente.deleteLater()
        self.asistente = None
