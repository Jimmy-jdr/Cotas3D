"""Prueba de edición, persistencia y aislamiento dentro del núcleo FreeCAD."""
import json,sys,tempfile
from pathlib import Path
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
import FreeCAD as App
from cotas3d_fc import modelo, adaptador, parametricas
def prueba(tipo,campo,valor):
    with tempfile.TemporaryDirectory() as tmp:
        motor=adaptador.Adaptador(tmp)
        ruta=ROOT/f"ejemplos/intercambio/{tipo}.json"
        _,v=modelo.leer(ruta)
        doc=modelo.importar(ruta,compartida=True)
        try:
            ident=adaptador.uuid_nuevo()
            adaptador.compartir(doc,ident,v,tipo)
            def orden(n,**a):
                return motor.ejecutar(dict(protocolo="1.0",herramienta=n,argumentos=dict(cad="freecad",pieza_id=ident,**a)))
            inicial=orden("medir")["medidas"]
            sim=orden("simular_cambio",cambios={campo:valor})
            assert "simulacion_id" in sim,sim
            assert orden("medir")["medidas"]==inicial
            with patch.object(parametricas,"medir",side_effect=ValueError("Ensayo de reversión")):
                assert orden("aplicar_cambio",simulacion_id=sim["simulacion_id"])["error"]=="regeneracion_fallida"
            assert orden("medir")["medidas"]==inicial
            res=orden("aplicar_cambio",simulacion_id=sim["simulacion_id"])
            assert res.get("parametros",{}).get(campo)==valor,res
            ruta=orden("guardar")["archivo"]
            App.closeDocument(doc.Name);doc=None
            doc=App.openDocument(ruta)
            assert doc.Parametros.PiezaId==ident and orden("estado_pieza")["parametros"][campo]==valor
            res=orden("deshacer",revision=1)
            assert res["valores_taller"]=={k:x for k,x in v.items() if k!="Distribucion"},res
            print(tipo,"OK",res["medidas"]["solidos"],flush=True)
        finally:
            if doc:App.closeDocument(doc.Name)
casos={"escuadra":("largo_mm",65),"carril":("ancho_mm",22),"bisagra":("ancho_hoja_mm",24),"corredera":("largo_mm",85),"caja":("largo_mm",83),"garita":("numero_platos",5),"engranaje":("altura_mm",7),"carcasa":("margen_mm",9),"llavero":("inscripcion","UT3"),"calibre":("altura_mm",5)}
for tipo in ([a for a in sys.argv[1:] if a in casos] or casos):prueba(tipo,*casos[tipo])
