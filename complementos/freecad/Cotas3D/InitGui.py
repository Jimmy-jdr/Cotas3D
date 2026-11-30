import FreeCADGui as Gui
from cotas3d_fc import interfaz

class Cotas3DWorkbench(Gui.Workbench):
    MenuText = "Cotas3D"
    ToolTip = "Importar diseños paramétricos de Cotas3D"
    Icon = interfaz.ICONO

    def Initialize(self):
        Gui.addCommand("Cotas3D_Importar", interfaz.Importar())
        Gui.addCommand("Cotas3D_Verificar", interfaz.Verificar())
        Gui.addCommand("Cotas3D_Ensayar", interfaz.Ensayar())
        self.appendToolbar("Cotas3D", ["Cotas3D_Importar"])
        self.appendMenu("Cotas3D", ["Cotas3D_Importar","Cotas3D_Verificar","Cotas3D_Ensayar"])

    def GetClassName(self):
        return "Gui::PythonWorkbench"

Gui.addWorkbench(Cotas3DWorkbench())
