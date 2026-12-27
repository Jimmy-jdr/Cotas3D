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
        self.menus = getattr(self,"menus",[]) + [(nombre, comandos)]

gui = ModuleType("FreeCADGui")
gui.Workbench = Workbench
gui.addWorkbench = workbenches.append
gui.addCommand = commands.__setitem__
package = ModuleType("cotas3d_fc")
package.__file__ = str(root / "cotas3d_fc" / "__init__.py")
package.interfaz = SimpleNamespace(Importar=lambda modo:object(), Verificar=object, Ensayar=object, ProbarPlaca=object, Imprimir=object, ComprobarNode=object, AdoptarHoja=object)

ia=("Cotas3D_IASin","Cotas3D_IAPreguntar","Cotas3D_IAProponer")
class Aula:
    def __getattr__(self,n):return lambda:None
aula=SimpleNamespace(Aula=Aula,Orden=lambda *args:args,IA=ia,MODOS=("Desactivada","preguntar","proponer"))
with patch.dict(sys.modules,{"FreeCADGui":gui,"cotas3d_fc":package,"cotas3d_fc.aula":aula,"cotas3d_fc.prueba19":SimpleNamespace(Probar19=object)}):
    exec(compile((root/"InitGui.py").read_text(encoding="utf8"),"InitGui.py","exec"),{}, {})
    wb=workbenches[0]
    wb.Initialize()
    diario=["Cotas3D_Importar","Cotas3D_Verificar","Cotas3D_Conectar"]
    assert wb.toolbar==("Cotas3D",diario)
    assert wb.menus==[("Cotas3D",diario),(["Cotas3D","IA: Preguntar"],list(ia)),("Cotas3D",["Cotas3D_Imprimir","Cotas3D_AdoptarHoja","Cotas3D_Ajustes"]),(["Cotas3D","Herramientas de prueba"],["Cotas3D_Probar19","Cotas3D_ProbarPlaca","Cotas3D_Ensayar","Cotas3D_ComprobarNode","Cotas3D_CompartirSolidos"])]
    assert all(c in commands for _,lista in wb.menus for c in lista)
print("Orden del menú y barra de herramientas verificados.")
