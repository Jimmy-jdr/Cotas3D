"""Regresión de inicio: FreeCAD ejecuta InitGui con ámbitos independientes."""
from pathlib import Path
from types import ModuleType, SimpleNamespace
import sys
from unittest.mock import patch

root = Path(__file__).resolve().parents[1]
commands = {}
workbenches = []

class Workbench:
    def appendToolbar(self, nombre, comandos):
        self.toolbar = (nombre, comandos)

    def appendMenu(self, nombre, comandos):
        self.menu = (nombre, comandos)

gui = ModuleType("FreeCADGui")
gui.Workbench = Workbench
gui.addWorkbench = workbenches.append
gui.addCommand = commands.__setitem__
package = ModuleType("cotas3d_fc")
package.__file__ = str(root / "cotas3d_fc" / "__init__.py")
package.interfaz = SimpleNamespace(Importar=object, Verificar=object, Ensayar=object, ProbarPlaca=object, ComprobarNode=object, AdoptarHoja=object)

with patch.dict(sys.modules, {"FreeCADGui": gui, "cotas3d_fc": package, "cotas3d_fc.ajustes_gui": SimpleNamespace(Ajustes=lambda c:object()), "cotas3d_fc.conexion": SimpleNamespace(Conectar=SimpleNamespace, CompartirSolidos=object, EdicionIA=lambda conexion:conexion, ConsultasIA=lambda conexion: ("consulta", conexion))}):
    sys.modules["cotas3d_fc.prueba19"] = SimpleNamespace(Probar19=object)
    exec(compile((root / "InitGui.py").read_text(), str(root / "InitGui.py"), "exec"), {}, {})
    assert len(workbenches) == 1
    wb = workbenches[0]
    assert Path(wb.Icon).is_file()
    assert wb.GetClassName() == "Gui::PythonWorkbench"
    wb.Initialize()
    assert set(commands) == {"Cotas3D_Importar", "Cotas3D_Verificar", "Cotas3D_Ensayar", "Cotas3D_ProbarPlaca", "Cotas3D_Conectar", "Cotas3D_ConsultaIA","Cotas3D_EdicionIA","Cotas3D_CompartirSolidos","Cotas3D_ComprobarNode","Cotas3D_Ajustes","Cotas3D_AdoptarHoja", "Cotas3D_Probar19"}
    assert commands["Cotas3D_ConsultaIA"] == ("consulta", commands["Cotas3D_Conectar"])
    assert wb.toolbar == ("Cotas3D", ["Cotas3D_Importar"])
    assert wb.menu == ("Cotas3D", list(commands))
print("Inicialización y registro de los once comandos correctos.")
