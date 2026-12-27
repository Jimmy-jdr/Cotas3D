"""Simulación y despacho del adaptador con una hoja nativa de prueba."""
import json,sys,tempfile
from pathlib import Path
from unittest.mock import patch
from types import SimpleNamespace as NS
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/"complementos/freecad/Cotas3D"))
from cotas3d_fc.parametricas import previsto,comprobar
from cotas3d_catalogo import herramientas
docs={}
sys.modules.update({"FreeCAD":NS(listDocuments=lambda:docs),"Part":NS(),"cotas3d_fc.modelo":NS(valores_actuales=lambda d,t:json.loads(d.Parametros.ContratoCotas))})
from cotas3d_fc.adaptador import Adaptador,uuid_nuevo
from cotas3d_fc import parametricas
def aplicar(doc,t,v,hist,pila,orden):
    h=doc.Parametros;h.ContratoCotas=json.dumps(v);h.RevisionCotas=str(1+int(h.RevisionCotas));h.DeshacerCotas=json.dumps(pila)
    return previsto(t,v)
with tempfile.TemporaryDirectory() as carpeta, patch.object(parametricas,"medir",lambda d,t,v:previsto(t,v)),patch.object(parametricas,"aplicar",aplicar):
    motor=Adaptador(carpeta)
    for tipo,campo,cambio in [("arandela","diametro_exterior_mm",30),("termica","pared_mm",3)]:
        v=json.loads((root/f"ejemplos/intercambio/{tipo}.json").read_text())["values"];ident=uuid_nuevo()
        docs[ident]=NS(Label=tipo,Parametros=NS(Cad="freecad",PiezaId=ident,PlantillaContrato=tipo,RevisionCotas="0",ContratoCotas=json.dumps(v),DeshacerCotas="[]",HistorialCotas="[]"))
        def orden(n,**a):
            return motor.ejecutar({"protocolo":"1.0","herramienta":n,"argumentos":{"cad":"freecad","pieza_id":ident,**a}})
        assert campo in orden("describir_parametros")["parametros"]
        assert orden("simular_cambio",cambios={campo:1999})["error"]=="fuera_de_rango"
        assert orden("simular_cambio",cambios={campo:cambio},supuestos={campo:"ejemplo"})["error"]=="faltan_datos"
        sim=orden("simular_cambio",cambios={campo:cambio})
        assert orden("estado_pieza")["valores_taller"]==v
        otra=uuid_nuevo()
        assert orden("aplicar_cambio",simulacion_id=otra)["error"]=="datos_incoherentes"
        res=orden("aplicar_cambio",simulacion_id=sim["simulacion_id"])
        assert res["medidas"]==sim["previsto"] and res["revision"]==1
        assert orden("aplicar_cambio",simulacion_id=sim["simulacion_id"])["error"]=="datos_incoherentes"
        assert orden("deshacer",revision=1)["valores_taller"]==v
        if tipo=="termica":
            assert orden("simular_cambio",cambios={"grabado":"ABC"})["error"]=="regla_incumplida"
            assert orden("simular_cambio",cambios={"centro_usb_mm":1,"alto_usb_mm":10,"altura_apoyo_mm":3})["error"]=="regla_incumplida"
        else:assert orden("simular_cambio",cambios={"taladro_mm":v["outer"],"diametro_exterior_mm":v["outer"]})["error"] in ("fuera_de_rango","regla_incumplida")
# Mismo simulador utilizado por el servidor, con datos para comparar contra el B-rep del Taller.
casos=[]
for tipo,cambios in [("arandela",{}),("arandela",{"outer":30}),("termica",{}),("termica",{"wall":3}),("termica",{"mount":"Sin orejetas","fasten":"A presión","grille":"Hexágonos"}),("termica",{"boardW":20,"sensorL":42,"opening":5,"gland":"Pasacables"})]:
    v=json.loads((root/f"ejemplos/intercambio/{tipo}.json").read_text())["values"];v.update(cambios)
    casos.append({"id":tipo,"values":v,"esperado":previsto(tipo,comprobar(tipo,v))})
print(json.dumps(casos))
