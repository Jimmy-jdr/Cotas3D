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

        Gui.addCommand("Cotas3D_Importar", interfaz.Importar())
        Gui.addCommand("Cotas3D_Verificar", interfaz.Verificar())
        Gui.addCommand("Cotas3D_Ensayar", interfaz.Ensayar())
        Gui.addCommand("Cotas3D_ProbarPlaca", interfaz.ProbarPlaca())
        from cotas3d_fc.conexion import Conectar, ConsultasIA, EdicionIA, CompartirSolidos
        conectar = Conectar()
        Gui.addCommand("Cotas3D_Conectar", conectar)
        Gui.addCommand("Cotas3D_ConsultaIA", ConsultasIA(conectar))
        Gui.addCommand("Cotas3D_EdicionIA", EdicionIA(conectar))
        Gui.addCommand("Cotas3D_CompartirSolidos", CompartirSolidos())
        self.appendToolbar("Cotas3D", ["Cotas3D_Importar"])
        self.appendMenu("Cotas3D", ["Cotas3D_Importar", "Cotas3D_Verificar", "Cotas3D_Ensayar", "Cotas3D_ProbarPlaca", "Cotas3D_Conectar", "Cotas3D_ConsultaIA","Cotas3D_EdicionIA","Cotas3D_CompartirSolidos"])

    def GetClassName(self):
        return "Gui::PythonWorkbench"

Gui.addWorkbench(Cotas3DWorkbench())
