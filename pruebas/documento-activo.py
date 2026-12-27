"""Cliente MCP y adaptador reales, con documentos y geometría de prueba."""
import json,sys,tempfile
from pathlib import Path
from types import SimpleNamespace as NS
from unittest.mock import patch
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"complementos/freecad/Cotas3D"))
docs={}
app=NS(listDocuments=lambda:docs,ActiveDocument=None)
sys.modules.update({"FreeCAD":app,"Part":NS(),"cotas3d_fc.modelo":NS()})
from cotas3d_fc import adaptador,parametricas
from cotas3d_catalogo import PLANTILLAS_EDITABLES,herramientas
from cotas3d_mcp import Servidor,ADAPTADORES
def documento(tipo):
    diseno=json.loads((ROOT/f"ejemplos/intercambio/{tipo}.json").read_text());v=diseno["values"]
    if tipo=="carcasa":v["Distribucion"]=json.dumps(diseno["placements"]) # Un documento real siempre la lleva.
    h=NS(Cad="freecad",PiezaId=adaptador.uuid_nuevo(),PlantillaContrato=tipo,ContratoCotas=json.dumps(v),
         RevisionCotas="0",DeshacerCotas="[]",HistorialCotas="[]")
    if tipo not in PLANTILLAS_EDITABLES:h.TipoCotas="solido_step"
    docs[tipo]=NS(Label=tipo,Name=tipo,Parametros=h)
    return docs[tipo]
with tempfile.TemporaryDirectory() as carpeta:
    motor=adaptador.Adaptador(carpeta)
    cliente=Servidor();cliente.estado="listo"
    ADAPTADORES["freecad"]=motor.ejecutar
    def llamar(n,**args):
        res=cliente.despachar("tools/call",{"name":n,"arguments":{"cad":"freecad",**args}})
        return json.loads(res["content"][0]["text"])
    with patch.object(adaptador.modelo,"valores_actuales",lambda d,t:json.loads(d.Parametros.ContratoCotas),create=True),patch.object(adaptador,"medir",lambda d,v:{"solidos":1}),patch.object(adaptador,"medidas_step",lambda h:{"solidos":2}),patch.object(parametricas,"medir",lambda d,t,v:{"solidos":1}):
        piezas=[documento(p.stem) for p in (ROOT/"ejemplos/intercambio").glob("*.json")]
        assert len(piezas)==20
        for d in piezas:
            app.ActiveDocument=d
            res=llamar("medir")
            assert (res["pieza_id"],res["documento"])==(d.Parametros.PiezaId,d.Label),res
            assert [p["nombre"] for p in llamar("listar_piezas")["piezas"] if p["activa"]]==[d.Label]
        for tipo,(campo,cota) in {
            "casquillo":("taladro_mm",7),"hex":("entre_caras_mm",14),"viga":("largo_mm",130),
            "puente":("angulo_grados",50),"abrazadera":("diametro_tubo_mm",20),"organizador":("columnas",4)
        }.items():
            app.ActiveDocument=docs[tipo]
            antes=llamar("estado_pieza")
            assert campo in llamar("describir_parametros")["parametros"]
            sim=llamar("simular_cambio",cambios={campo:cota})
            assert sim["pieza_id"]==antes["pieza_id"] and sim["parametros"][campo]==cota,sim
            assert llamar("estado_pieza")["valores_taller"]==antes["valores_taller"]
            app.ActiveDocument=docs["arandela"]
            assert llamar("aplicar_cambio",simulacion_id=sim["simulacion_id"])["error"]=="datos_incoherentes"
        app.ActiveDocument=docs["arandela"]
        sim=llamar("simular_cambio",cambios={"diametro_exterior_mm":30})["simulacion_id"]
        app.ActiveDocument=docs["termica"]
        assert llamar("aplicar_cambio",simulacion_id=sim)["error"]=="datos_incoherentes"
        assert docs["arandela"].Parametros.RevisionCotas==docs["termica"].Parametros.RevisionCotas=="0"
        assert llamar("medir",pieza_id=docs["arandela"].Parametros.PiezaId)["plantilla"]=="arandela"
        for activo in (NS(Label="Privado"),None):
            app.ActiveDocument=activo
            assert llamar("medir")["error"]=="pieza_desconocida"
            assert llamar("estado_conexion")["pieza_activa"] is None
        docs["copia"]=NS(Label="copia",Parametros=docs["arandela"].Parametros);app.ActiveDocument=docs["copia"]
        assert llamar("medir")["error"]=="datos_incoherentes"
        assert llamar("crear_pieza")["error"]=="faltan_datos"
        assert motor.ejecutar({"protocolo":"1.0","herramienta":"medir","argumentos":{"cad":"freecad"}})["error"]=="faltan_datos"
        reqs=[json.loads(l)["peticion"] for l in (Path(carpeta)/"historial.jsonl").read_text().splitlines()]
        assert any(o.get("destino")=="activo" and o["argumentos"].get("pieza_id")==docs["termica"].Parametros.PiezaId for o in reqs)
print("19 destinos activos, destino explícito, cambio entre simulación y aplicación, duplicado, documento privado y cierre verificados.")
