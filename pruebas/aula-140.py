"""Prueba del controlador con Qt real y un enlace de Taller simulado."""
import FreeCAD
import os,sys,tempfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch,Mock
from PySide import QtGui,QtWidgets
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'complementos/freecad/Cotas3D'))
from cotas3d_fc import aula,preferencias
from cotas3d_fc.bienvenida import Bienvenida
from cotas3d_fc.uso import mostrar_guia
app=QtWidgets.QApplication.instance() or QtWidgets.QApplication([])
principal=QtWidgets.QMainWindow()
menu=principal.menuBar().addMenu("IA: Preguntar")
for nombre in (*aula.IA,"Cotas3D_Conectar"):
    a=menu.addAction(nombre);a.setObjectName(nombre)
with tempfile.TemporaryDirectory() as t, patch.object(preferencias,"archivo",return_value=Path(t)/"config.json"),patch.object(aula.Gui,"getMainWindow",return_value=principal,create=True):
    assert preferencias.migrar()["modo_ia"]=="preguntar"
    preferencias.archivo().write_text('{"modo_ia":"Desactivada","talleres":{"perfil":"Aula"},"otro":9}')
    datos=preferencias.migrar()
    assert datos["modo_ia"]=="Desactivada" and datos["confirmar_modo_ia"]
    preferencias.elegir_modo("Desactivada")
    assert preferencias.migrar()["origen_modo_ia"]=="elegido"
    preferencias.elegir_modo("preguntar")
    assert preferencias.leer()["otro"]==9
    control=aula.Aula()
    sesion=Mock()
    sesion.servidor=SimpleNamespace(ultimo_contacto=(0,None),lectura=None,edicion=None)
    sesion.activar_lectura.side_effect=lambda:setattr(sesion.servidor,"lectura","lectura")
    sesion.autorizar_edicion.side_effect=lambda modo:setattr(sesion.servidor,"edicion",modo)
    with patch.object(aula,"Sesion",side_effect=[OSError("ocupado"),sesion]) as abrir,patch.object(aula.time,"monotonic",return_value=100) as reloj:
        control.iniciar()
        assert control.ultimo_estado=="reintentando" and control.proximo==102
        reloj.return_value=101;control.pulso();assert abrir.call_count==1
        reloj.return_value=102;control.pulso();assert abrir.call_count==2 and sesion.servidor.lectura
        sesion.servidor.ultimo_contacto=(102,"perfil");control.pulso()
        assert "● conectado" in control.indicador.text() and menu.actions()[1].isChecked()
        reloj.return_value=150;control.pulso();assert "reintentando" in menu.actions()[-1].text()
        sesion.servidor.ultimo_contacto=(151,"perfil");reloj.return_value=151;control.pulso()
        assert control.ultimo_estado=="conectado"
        control.conectar();assert "○ desconectado" in control.indicador.text()
    guia=Bienvenida(control)
    assert len(guia.pageIds())==3 and guia.botones["preguntar"].isChecked()
    guia.reject();assert mostrar_guia(preferencias.leer())
    guia.ocultar(QtWidgets.QWizard.CustomButton1);assert not mostrar_guia(preferencias.leer())
    control.cerrar()
print("Modos y migración, tres estados, corte y recuperación, menú dinámico y asistente correctos.")
