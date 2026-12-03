"""Conformidad sobre documentos de ensayo en FreeCAD, desde la consola con runpy."""
from pathlib import Path
import tempfile,sys,json
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
import FreeCAD as App
from cotas3d_fc import modelo,adaptador,parametricas
def ejecutar():
    with tempfile.TemporaryDirectory() as tmp:
        motor=adaptador.Adaptador(tmp)
        for tipo,clave,valor,esperado in [("arandela","diametro_exterior_mm",30,[30,30,2]),("termica","pared_mm",3,[105.4,180.2,31]),
              ("casquillo","taladro_mm",7,[22,22,12]),("hex","entre_caras_mm",14,[14,28/(3**.5),12]),
              ("viga","largo_mm",130,[130,20,10]),("puente","angulo_grados",50,[47.301,10,16]),
              ("abrazadera","diametro_tubo_mm",20,[24.5,23.13,10]),("organizador","columnas",4,[60,40,30])]:
            doc=None
            try:
                ruta=ROOT/f"ejemplos/intercambio/{tipo}.json"
                doc=modelo.importar(ruta)
                v=json.loads(ruta.read_text())["values"]; ident=adaptador.uuid_nuevo()
                adaptador.compartir(doc,ident,v,tipo)
                def orden(n,**a):
                    return motor.ejecutar({"protocolo":"1.0","herramienta":n,"argumentos":{"cad":"freecad","pieza_id":ident,**a}})
                inicial=orden("medir")["medidas"]
                with patch.object(modelo,"valores_actuales",side_effect=AssertionError("Intento de recalcular durante la simulación")):
                    sim=orden("simular_cambio",cambios={clave:valor})["simulacion_id"]
                with patch.object(parametricas,"medir",side_effect=ValueError("Fallo de ensayo")):
                    assert orden("aplicar_cambio",simulacion_id=sim)["error"]=="regeneracion_fallida"
                assert orden("medir")["medidas"]==inicial
                res=orden("aplicar_cambio",simulacion_id=sim)
                assert "medidas" in res,res
                assert all(abs(a-b)<=.01 for a,b in zip(res["medidas"]["envolvente_mm"],esperado))
                assert len(res["medidas"]["cuerpos"])==(3 if tipo=="termica" else 1)
                if tipo=="organizador":assert res["medidas"]["compartimentos"]==8
                ruta=orden("guardar")["archivo"]
                App.closeDocument(doc.Name);doc=None
                doc=App.openDocument(ruta);assert motor.documento(ident).Name==doc.Name
                assert orden("estado_pieza")["parametros"][clave]==valor
                assert orden("deshacer",revision=1)["valores_taller"]==v
                print(tipo,"· simulación, reversión, medida, UUID, reapertura y deshacer correctos.")
            finally:
                if doc is not None:App.closeDocument(doc.Name)
ejecutar()
