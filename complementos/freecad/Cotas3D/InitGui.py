import FreeCADGui as Gui

class Cotas3DWorkbench(Gui.Workbench):
    MenuText = "Cotas3D"
    ToolTip = "Importar diseños paramétricos de Cotas3D"

    # FreeCAD ejecuta InitGui.py con ámbitos global y local separados.
    # El icono se resuelve en este ámbito; los comandos se cargan al activar.
    from pathlib import Path as _Path
    import cotas3d_fc as _paquete
    Icon = str(_Path(_paquete.__file__).resolve().parents[1] / "logo.svg")
    del _Path, _paquete

    def Initialize(self):
        import FreeCADGui as Gui
        from cotas3d_fc import interfaz

        from cotas3d_fc.aula import Aula, Orden, IA, MODOS
        self.aula = Aula()
        Gui.addCommand("Cotas3D_Importar", interfaz.Importar(self.aula.modo))
        Gui.addCommand("Cotas3D_Verificar", interfaz.Verificar())
        Gui.addCommand("Cotas3D_Ensayar", interfaz.Ensayar())
        Gui.addCommand("Cotas3D_ProbarPlaca", interfaz.ProbarPlaca())
        Gui.addCommand("Cotas3D_Conectar", Orden("Conectar con Taller (○ desconectado)",self.aula.conectar,
                                                "Cambiar la conexión con el Taller", "conexion.svg"))
        for identificador, modo in zip(IA, MODOS):
            Gui.addCommand(identificador, Orden(modo.capitalize(),lambda m=modo:self.aula.aplicar_modo(m)))
        Gui.addCommand("Cotas3D_CompartirSolidos", Orden("Compartir la pieza activa con la IA",self.aula.compartir))
        Gui.addCommand("Cotas3D_ComprobarNode", interfaz.ComprobarNode())
        Gui.addCommand("Cotas3D_Ajustes",Orden("Preferencias…",self.aula.preferencias))
        Gui.addCommand("Cotas3D_AdoptarHoja",interfaz.AdoptarHoja())
        Gui.addCommand("Cotas3D_Imprimir",interfaz.Imprimir())
        diario = ["Cotas3D_Importar","Cotas3D_Verificar","Cotas3D_Conectar"]
        self.appendToolbar("Cotas3D", diario)
        from cotas3d_fc.prueba19 import Probar19
        Gui.addCommand("Cotas3D_Probar19", Probar19())
        self.appendMenu("Cotas3D", diario)
        self.appendMenu(["Cotas3D","IA: Preguntar"], list(IA))
        self.appendMenu("Cotas3D", ["Cotas3D_Imprimir","Cotas3D_AdoptarHoja","Cotas3D_Ajustes"])
        self.appendMenu(["Cotas3D","Herramientas de prueba"], ["Cotas3D_Probar19","Cotas3D_ProbarPlaca",
                        "Cotas3D_Ensayar","Cotas3D_ComprobarNode","Cotas3D_CompartirSolidos"])

    def Activated(self):
        self.aula.iniciar()

    def Deactivated(self):
        self.aula.salir()

    def GetClassName(self):
        return "Gui::PythonWorkbench"

Gui.addWorkbench(Cotas3DWorkbench())
