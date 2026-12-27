"""Conformidad nativa. Se puede ejecutar desde la consola Python de FreeCAD con runpy."""
from pathlib import Path
import tempfile
import json
import sys
import uuid
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
import FreeCAD as App
from cotas3d_fc import modelo, adaptador
from cotas3d_fc.adaptador import Adaptador, compartir

def ejecutar():
    abiertos=[]
    with tempfile.TemporaryDirectory() as carpeta:
        motor=Adaptador(carpeta)
        def placa():
            doc=modelo.importar(ROOT/"ejemplos/intercambio/placa.json");abiertos.append(doc.Name)
            ident=str(uuid.uuid4());compartir(doc,ident,modelo.valores_actuales(doc,"placa"))
            return ident,doc
        def llamar(n,id=None,**args):
            if id:args["pieza_id"]=id
            return motor.ejecutar({"protocolo":"1.0","herramienta":n,"argumentos":{"cad":"freecad",**args}})
        def cambiar(id,**cotas):
            s=llamar("simular_cambio",id,cambios=cotas);assert "simulacion_id" in s,s
            res=llamar("aplicar_cambio",id,simulacion_id=s["simulacion_id"]);assert "medidas" in res,res
            return res
        def comprobar(id,caja,agujeros):
            res=llamar("medir",id);assert "medidas" in res,res
            m=res["medidas"];assert m["taladros"]==agujeros and max(abs(x-y) for x,y in zip(caja,m["envolvente_mm"]))<.01,m
        try:
            a,doc=placa();comprobar(a,[45,30,4],6)
            with patch.object(modelo,"valores_actuales",side_effect=AssertionError("La simulación intentó recalcular el CAD")):
                sim=llamar("simular_cambio",a,cambios={"paso_mm":18})
                assert sim["previsto"]["envolvente_mm"]==[54,36,4]
            comprobar(a,[45,30,4],6)
            cambiar(a,paso_mm=18);comprobar(a,[54,36,4],6)
            cambiar(a,columnas=4);comprobar(a,[72,36,4],8)
            assert llamar("simular_cambio",a,cambios={"avellanado_mm":3})["error"]=="regla_incumplida"
            assert llamar("simular_cambio",a,cambios={"paso_mm":1500})["error"]=="fuera_de_rango"
            comprobar(a,[72,36,4],8)
            assert llamar("deshacer",a,revision=2)["revision"]==3
            comprobar(a,[54,36,4],6)
            nombre=llamar("guardar",a)["archivo"];App.closeDocument(doc.Name)
            doc=App.openDocument(nombre);abiertos.append(doc.Name);comprobar(a,[54,36,4],6)
            b,otro=placa();cambiar(b,altura_mm=5);comprobar(a,[54,36,4],6);comprobar(b,[45,30,5],6)
            sim=llamar("simular_cambio",a,cambios={"paso_mm":17})["simulacion_id"]
            assert llamar("aplicar_cambio",b,simulacion_id=sim)["error"]=="datos_incoherentes"
            with patch.object(adaptador,"medir",side_effect=ValueError("Fallo de prueba")):
                assert llamar("aplicar_cambio",a,simulacion_id=sim)["error"]=="regeneracion_fallida"
            comprobar(a,[54,36,4],6)
            cambiar(a,columnas=1,filas=1,avellanado_mm=4);comprobar(a,[18,18,4],1)
            cambiar(a,columnas=3,filas=2,avellanado_mm=8);comprobar(a,[54,36,4],6)
            assert llamar("aplicar_cambio",a,simulacion_id=sim)["error"]=="datos_incoherentes"
            sup={"paso_mm":"Estimación de aula"}
            assert llamar("simular_cambio",a,cambios={"paso_mm":17},supuestos=sup)["error"]=="faltan_datos"
            motor.modo="proponer"
            assert llamar("simular_cambio",a,cambios={"paso_mm":17},supuestos=sup)["supuestos"]==sup
            assert motor.ejecutar({"protocolo":"9"})["error"]=="version_incompatible"
            assert llamar("medir",str(uuid.uuid4()))["error"]=="pieza_desconocida"
            assert all("peticion" in json.loads(x) for x in (Path(carpeta)/"historial.jsonl").read_text().splitlines())
            print("FreeCAD",App.Version()[:3],"· casos 1–8, rollback, topología, UUID, revisión y modos correctos.")
        finally:
            for n in set(abiertos):
                if n in App.listDocuments():App.closeDocument(n)
if __name__=="__main__":ejecutar()
