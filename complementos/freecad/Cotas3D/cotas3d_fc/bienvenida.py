"""Primer uso del banco. Omitir conserva el modo y el documento en curso."""
from PySide import QtWidgets
from . import preferencias
from .uso import MODOS


class Bienvenida(QtWidgets.QWizard):
    def __init__(self, aula):
        super().__init__(aula.ventana)
        self.aula = aula
        self.setWindowTitle("Primeros pasos con Cotas3D")
        self.setButtonText(QtWidgets.QWizard.NextButton, "Siguiente")
        self.setButtonText(QtWidgets.QWizard.BackButton, "Atrás")
        self.setButtonText(QtWidgets.QWizard.FinishButton, "Terminar")
        self.setButtonText(QtWidgets.QWizard.CancelButton, "Omitir")
        self.setOption(QtWidgets.QWizard.HaveCustomButton1, True)
        self.setButtonText(QtWidgets.QWizard.CustomButton1, "No volver a mostrar")
        self.customButtonClicked.connect(self.ocultar)
        conexion = self.pagina("Conectar con tu Taller")
        datos = aula.datos
        talleres = datos.get("talleres", {})
        nombre = talleres.get(datos.get("ultimo_taller")) or next(iter(talleres.values()),None)
        self.etiqueta(conexion, ("Abre el Taller recordado «"+nombre+"» en su navegador habitual." if nombre else
                      "Abre el Taller en este ordenador. En Diseño → Enviar a FreeCAD, pega el código y pulsa Recordar Taller."))
        copiar = QtWidgets.QPushButton("Conectar y copiar el código")
        copiar.clicked.connect(aula.preparar_emparejamiento)
        conexion.addWidget(copiar)
        ia = self.pagina("Elegir el modo de IA")
        if datos.get("confirmar_modo_ia"):
            self.etiqueta(ia,"Tu perfil anterior tenía la IA desactivada. Elige cómo quieres utilizarla a partir de ahora.")
        self.botones = {}
        for modo, texto in zip(MODOS,("Desactivada · Trabaja sin dar acceso a la IA.",
                "Preguntar · Lee la pieza y pide las cotas que falten.",
                "Proponer · Sugiere valores y explica los supuestos antes de aplicar cambios.")):
            boton = QtWidgets.QRadioButton(texto)
            boton.setChecked(modo == aula.modo())
            ia.addWidget(boton)
            self.botones[modo] = boton
        ejemplo = self.pagina("Abrir una pieza de ejemplo")
        self.etiqueta(ejemplo,"La placa perforada se abre en un documento nuevo. Puedes guardarla como FCStd cuando quieras.")
        self.abrir = QtWidgets.QCheckBox("Abrir la placa al terminar")
        self.abrir.setChecked(True)
        ejemplo.addWidget(self.abrir)

    def pagina(self, titulo):
        pagina = QtWidgets.QWizardPage()
        pagina.setTitle(titulo)
        layout = QtWidgets.QVBoxLayout(pagina)
        self.addPage(pagina)
        return layout

    def etiqueta(self, layout, texto):
        etiqueta = QtWidgets.QLabel(texto)
        etiqueta.setWordWrap(True)
        layout.addWidget(etiqueta)

    def ocultar(self, boton):
        tipo = QtWidgets.QWizard.CustomButton1
        if boton == tipo or boton == getattr(tipo, "value", tipo):
            try:
                preferencias.modificar(lambda d:d.update(ocultar_asistente=True))
                self.aula.datos = preferencias.leer()
            except (OSError,ValueError) as exc:
                self.aula.aviso("No se pudo guardar la preferencia. " + str(exc))
            self.reject()

    def accept(self):
        from . import modelo
        from .aula import BANCO
        import FreeCADGui as Gui
        modo = next(k for k,b in self.botones.items() if b.isChecked())
        try:
            self.aula.aplicar_modo(modo)
            if self.aula.modo() != modo:
                return
            if self.abrir.isChecked():
                modelo.importar(BANCO/"ensayos-c/placa.json",compartida=modo!="Desactivada")
                Gui.activeDocument().activeView().viewAxonometric()
                Gui.activeDocument().activeView().fitAll()
            preferencias.modificar(lambda d:d.update(asistente_completado=1))
            self.aula.datos = preferencias.leer()
        except Exception as exc:
            self.aula.aviso("No se pudo completar el asistente. " + str(exc))
            return
        super().accept()
