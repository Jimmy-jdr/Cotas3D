"""Restauración y separación de permisos en el controlador de FreeCAD, con Qt simulado."""
import sys,tempfile
from pathlib import Path
from unittest.mock import patch,Mock
from types import SimpleNamespace as NS
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"complementos/freecad/Cotas3D"))
qt=Mock()
sys.modules.update({"FreeCAD":NS(),"FreeCADGui":NS(getMainWindow=lambda:Mock()),"PySide":NS(QtCore=qt,QtWidgets=qt),"cotas3d_fc.modelo":NS()})
from cotas3d_fc import conexion,preferencias,ajustes_gui
with tempfile.TemporaryDirectory() as carpeta,patch.object(Path,"home",return_value=Path(carpeta)):
    c=conexion.Conectar();a=ajustes_gui.Ajustes(c);c.ajustes=a
    assert not qt.QTimer.singleShot.called
    preferencias.modificar(lambda d:d.update(autoconectar=True,modo_ia="proponer"))
    a=ajustes_gui.Ajustes(c);c.ajustes=a
    qt.QTimer.singleShot.assert_called_once()
    s=conexion.Sesion.__new__(conexion.Sesion)
    s.adaptador=NS(modo="preguntar",reservas={},simulaciones={})
    s.servidor=NS(edicion=None);s.archivo_edicion=Path(carpeta)/".cotas3d/edicion.key"
    with patch.object(conexion,"Sesion",return_value=s):
        qt.QTimer.singleShot.call_args.args[1]()
    antigua=s.servidor.edicion
    assert antigua and s.adaptador.modo=="proponer"
    a.indicador.setText.assert_called_with("Cotas3D · IA proponer")
    s.revocar_edicion()
    assert not s.archivo_edicion.exists() and s.servidor.edicion is None
    s.autorizar_edicion("preguntar")
    assert s.servidor.edicion!=antigua
    cmd=conexion.EdicionIA(c)
    qt.QInputDialog.getItem.return_value=("Desactivada",True)
    cmd.Activated()
    assert not preferencias.leer().get("modo_ia") and s.servidor.edicion is None
    a.indicador.setText.assert_called_with("Cotas3D · IA desactivada")
print("Inicio desactivado por defecto, restauración opcional, rotación de clave, indicador y retirada.")
