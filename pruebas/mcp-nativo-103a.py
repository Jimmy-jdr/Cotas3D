"""Cliente MCP real por stdio → loopback → cola → documento FreeCAD nativo."""
from pathlib import Path
from http.client import HTTPConnection
from concurrent.futures import ThreadPoolExecutor
import tempfile,sys,json,os,subprocess,threading,time,uuid
ROOT=Path(__file__).resolve().parents[1]
PLUGIN=ROOT/"complementos/freecad/Cotas3D"
sys.path.insert(0,str(PLUGIN))
import FreeCAD as App
from cotas3d_fc.conexion import Sesion
from cotas3d_fc.servidor import Local,ORIGEN
from cotas3d_fc.adaptador import Adaptador

def ejecutar():
    previos=set(App.listDocuments())
    with tempfile.TemporaryDirectory() as temp:
        raiz=Path(temp);server=Local(0);port=server.server_port
        s=Sesion.__new__(Sesion);s.doc=None;s.servidor=server
        s.adaptador=Adaptador(raiz/".cotas3d");s.archivo_edicion=raiz/".cotas3d/edicion.key"
        s.autorizar_edicion("preguntar")
        threading.Thread(target=server.serve_forever,daemon=True).start()
        boot="import sys,runpy;sys.path.insert(0,sys.argv[1]);import cotas3d_mcp as m;m.PUERTO=int(sys.argv[2]);s=m.Servidor()\nfor linea in sys.stdin.buffer:\n r=s.procesar(linea)\n if r is not None:print(m.json.dumps(r),flush=True)"
        proc=subprocess.Popen([sys.executable,"-B","-c",boot,str(PLUGIN),str(port)],stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,text=True,env={**os.environ,"HOME":temp,"USERPROFILE":temp})
        def intercambio(m,p,ident=1):
            req={"jsonrpc":"2.0","method":m,"params":p}
            if ident:req["id"]=ident
            proc.stdin.write(json.dumps(req)+"\n");proc.stdin.flush()
            if ident:return json.loads(proc.stdout.readline())["result"]
        def post(path,data,token,web=True):
            c=HTTPConnection("127.0.0.1",port,timeout=10)
            hdr={"Authorization":"Bearer "+token,"Content-Type":"application/json"}
            if web:hdr["Origin"]=ORIGEN
            c.request("POST",path,json.dumps(data),hdr);r=c.getresponse();out=json.load(r);c.close();return out
        def cliente():
            intercambio("initialize",{"protocolVersion":"2025-11-25"});intercambio("notifications/initialized",{},None)
            assert len(intercambio("tools/list",{})["tools"])==11
            def herramienta(n,id=None,**args):
                if id:args["pieza_id"]=id
                res=intercambio("tools/call",{"name":n,"arguments":{"cad":"freecad",**args}})
                d=json.loads(res["content"][0]["text"]);assert d["protocolo"]=="1.0";return d
            assert herramienta("estado_conexion")["conectado"]
            a,b=str(uuid.uuid4()),str(uuid.uuid4())
            diseno=json.loads((ROOT/"ejemplos/intercambio/placa.json").read_text())
            def taller(id,accion,**extra):return post("/contrato",{"protocolo":"1.0","cad":"freecad","pieza_id":id,"accion":accion,**extra},server.clave)
            for id in (a,b):assert taller(id,"enviar",diseno=diseno)["revision"]==0
            assert {p["pieza_id"] for p in herramienta("listar_piezas")["piezas"]}=={a,b}
            assert herramienta("describir_parametros",a)["parametros"]["paso_mm"]["maximum"]==1000
            def cambio(**cotas):
                sim=herramienta("simular_cambio",a,cambios=cotas)
                return herramienta("aplicar_cambio",a,simulacion_id=sim["simulacion_id"])
            assert herramienta("medir",a)["medidas"]["envolvente_mm"]==[45,30,4]
            assert cambio(paso_mm=18)["medidas"]["envolvente_mm"]==[54,36,4]
            assert cambio(columnas=4)["medidas"]["taladros"]==8
            for cotas,cod in [({"avellanado_mm":3},"regla_incumplida"),({"paso_mm":1500},"fuera_de_rango")]:
                assert herramienta("simular_cambio",a,cambios=cotas)["error"]==cod
            assert herramienta("deshacer",a,revision=2)["medidas"]["envolvente_mm"]==[54,36,4]
            assert Path(herramienta("guardar",a)["archivo"]).is_file()
            assert taller(a,"leer")["parametros"]["paso_mm"]==18
            assert taller(a,"enviar",diseno=diseno,revision=0)["error"]=="datos_incoherentes"
            assert taller(b,"leer")["medidas"]["envolvente_mm"]==[45,30,4]
            nueva=herramienta("crear_pieza",herramienta("listar_plantillas")["pieza_id"],plantilla="libre",parametros={"base":"Cilindro","diametro_exterior_mm":40,"altura_mm":6,
                "operaciones":[{"tipo":"Taladro","diametro_mm":4,"fondo":"Pasante","colocacion":"En círculo","circulo_centros_mm":26,"cantidad":6}]})
            assert nueva["medidas"]["envolvente_mm"]==[40,40,6],nueva
            assert taller(nueva["pieza_id"],"leer")["valores_taller"]["op1_count"]==6
            assert post("/orden",{},server.clave,False)["error"]=="sin_conexion"
            assert post("/orden",{},server.edicion,True)["error"]=="sin_conexion"
            print("MCP stdio, nueve herramientas, autorización separada, sincronización y aislamiento de dos documentos nativos correctos.")
        try:
            with ThreadPoolExecutor(1) as pool:
                job=pool.submit(cliente)
                while not job.done():s.atender();time.sleep(.005)
                job.result()
        finally:
            proc.stdin.close();proc.wait(timeout=10);server.activo.clear();server.shutdown();server.server_close()
            for n in set(App.listDocuments())-previos:App.closeDocument(n)
if __name__=="__main__":ejecutar()
