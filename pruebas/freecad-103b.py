"""Repetir con FreeCAD abierto o con su intérprete. Solo cierra la placa del ensayo."""
import sys,tempfile,json,base64
from pathlib import Path
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
import FreeCAD as App
from cotas3d_fc.adaptador import Adaptador
def ejecutar():
    with tempfile.TemporaryDirectory() as carpeta:
        motor=Adaptador(carpeta)
        def orden(n,**a):
            return motor.ejecutar(dict(protocolo="1.0",herramienta=n,argumentos=dict(cad="freecad",**a)))
        ident=orden("listar_plantillas")["pieza_id"]
        valores=dict(largo_mm=60,ancho_mm=40,altura_mm=4,columnas=3,filas=2)
        def crear(**cambios):
            return orden("crear_pieza",pieza_id=ident,plantilla="placa",parametros={**valores,**cambios})
        anteriores=set(App.listDocuments())
        try:
            assert crear()["error"]=="faltan_datos"
            assert crear(ancho_mm=45)["error"]=="datos_incoherentes"
            assert set(App.listDocuments())==anteriores
            with patch("cotas3d_fc.adaptador.medir",side_effect=ValueError("fallo inducido")):
                assert crear(taladro_mm=4,avellanado_mm=8)["error"]=="regeneracion_fallida"
            assert set(App.listDocuments())==anteriores
            res=crear(taladro_mm=4,avellanado_mm=8)
            assert "medidas" in res,res
            assert res["medidas"]["taladros"]==6 and all(abs(x-y)<=.01 for x,y in zip(res["medidas"]["envolvente_mm"],[60,40,4]))
            enlace=res["enlace_taller"].split("#d1=")[1];diseno=json.loads(base64.urlsafe_b64decode(enlace+"==="))
            assert diseno["pieza_id"]==ident and diseno["values"]["pitch"]==20
            assert crear(taladro_mm=4,avellanado_mm=8)["error"]=="datos_incoherentes"
            archivo=orden("guardar",pieza_id=ident)["archivo"]
            App.closeDocument(motor.documento(ident).Name);App.openDocument(archivo)
            assert orden("medir",pieza_id=ident)["medidas"]["taladros"]==6
            print("Conformidad 10.3B nativa correcta.")
        finally:
            for d in motor.docs():
                if d.Parametros.PiezaId==ident:App.closeDocument(d.Name)
if __name__=="__main__":ejecutar()
