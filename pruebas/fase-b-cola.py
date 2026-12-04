"""Comprueba la autorización del docente y la revocación antes de despachar trabajos."""
import sys,tempfile,threading,queue
from types import SimpleNamespace as NS
from pathlib import Path
from unittest.mock import Mock,patch
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
qt=Mock()
sys.modules.update({"FreeCAD":NS(),"FreeCADGui":NS(getMainWindow=lambda:None),"PySide":NS(QtCore=qt,QtWidgets=qt),"cotas3d_fc.modelo":NS()})
from cotas3d_fc import conexion,preferencias
from cotas3d_fc.servidor import Trabajo
with tempfile.TemporaryDirectory() as tmp,patch.object(Path,"home",return_value=Path(tmp)):
    s=conexion.Sesion.__new__(conexion.Sesion)
    s.servidor=NS(clave="sesion-prueba",cola=queue.Queue(),activo=threading.Event())
    s.servidor.activo.set()
    def orden(ruta,permiso,datos):
        t=Trabajo(datos);t.ruta=ruta;t.permiso=permiso
        s.servidor.cola.put(t);s.atender()
        assert t.fin.is_set()
        return t.resultado
    qt.QMessageBox.Yes=1;qt.QMessageBox.No=2;qt.QMessageBox.question.return_value=2
    assert orden("/emparejar","sesion-prueba",{"nombre":"Aula"})[0]==403 and not preferencias.leer()
    qt.QMessageBox.question.return_value=1
    code,res=orden("/emparejar","sesion-prueba",{"nombre":"Aula"})
    assert code==200
    token=res["credencial"];assert preferencias.recordado(token)
    preferencias.revocar(next(iter(preferencias.leer()["talleres"])))
    s.contrato=Mock()
    assert orden("/contrato",token,{})[0]==401 and not s.contrato.called
print("Alta denegada o aprobada por el docente; un trabajo con perfil revocado se rechaza antes de modificar el CAD.")
