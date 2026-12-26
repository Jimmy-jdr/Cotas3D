"""Cliente stdio en un subproceso, puente loopback real y documento de prueba."""
import json
import os
import subprocess
import sys
import tempfile
import threading
import time
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch
from http.client import HTTPConnection

PLUGIN = Path(__file__).resolve().parents[1] / "complementos/freecad/Cotas3D"
sys.path.insert(0, str(PLUGIN))
from cotas3d_fc.servidor import Local, ORIGEN
from cotas3d_fc import contrato

modulos = {"FreeCAD":SimpleNamespace(listDocuments=lambda:{"placa":doc}),
           "FreeCADGui":SimpleNamespace(),"PySide":SimpleNamespace(QtCore=None, QtWidgets=None),
           "cotas3d_fc.modelo":SimpleNamespace()}
with patch.dict(sys.modules,modulos):
    from cotas3d_fc.conexion import Sesion

def medida(valor):
    return SimpleNamespace(getValueAs=lambda unidad:SimpleNamespace(Value=valor))
hoja = SimpleNamespace(Columnas=3, Filas=2, Paso=medida(15), DiametroTaladro=medida(4),
                       DiametroAvellanado=medida(8), Altura=medida(4))
forma = SimpleNamespace(BoundBox=SimpleNamespace(XLength=45,YLength=30,ZLength=4),
                        Volume=4900, Solids=[1], isNull=lambda:False,isValid=lambda:True,isPartner=lambda otra:False)
forma.optimalBoundingBox=lambda triangular:forma.BoundBox
doc = SimpleNamespace(Label="Ejemplo", Parametros=hoja,Cuerpo=SimpleNamespace(Shape=forma))
with tempfile.TemporaryDirectory() as carpeta:
    servidor = Local(0)
    sesion = Sesion.__new__(Sesion)
    sesion.archivo = Path(carpeta)/".cotas3d/consulta.key"
    sesion.servidor, sesion.doc = servidor, doc
    threading.Thread(target=servidor.serve_forever,daemon=True).start()
    def atender():
        while servidor.activo.is_set():
            sesion.atender()
            time.sleep(.005)
    threading.Thread(target=atender,daemon=True).start()
    # Cambia solo el puerto para no interferir en una sesión del usuario.
    inicio = ("import sys; sys.path.insert(0,sys.argv[1]); import cotas3d_mcp as m;"
              "m.PUERTO=int(sys.argv[2]); s=m.Servidor();"
              "\nfor l in sys.stdin.buffer:\n r=s.procesar(l)\n if r is not None: print(m.json.dumps(r),flush=True)")
    # La pasarela 1.2.4 conserva el cliente publicado de consulta sin concederle edición.
    import zipfile
    legado=Path(carpeta)/"cliente-121"
    with zipfile.ZipFile(PLUGIN.parents[2]/"descargas/Cotas3D-MCP-1.2.1.zip") as z:
        legado.mkdir();(legado/"cotas3d_mcp.py").write_bytes(z.read("cotas3d_mcp.py"))
    with subprocess.Popen([sys.executable,"-c",inicio,str(legado),str(servidor.server_port)],
            stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,
            env={**os.environ,"HOME":carpeta,"USERPROFILE":carpeta}) as cliente:
        def enviar(metodo,params=None,ident=1):
            pet={"jsonrpc":"2.0","method":metodo,"params":params or {}}
            if ident is not None: pet["id"]=ident
            cliente.stdin.write(json.dumps(pet)+"\n")
            cliente.stdin.flush()
            if ident is not None: return json.loads(cliente.stdout.readline())
        def consultar():
            return enviar("tools/call",{"name":"consultar_placa_freecad"})["result"]
        try:
            assert "error" in enviar("tools/list")
            assert enviar("initialize",{"protocolVersion":"2025-11-25"})["result"]["capabilities"]=={"tools":{}}
            enviar("notifications/initialized",ident=None)
            assert len(enviar("tools/list")["result"]["tools"])==1
            assert consultar()["isError"]
            sesion.activar_lectura()
            def http(ruta,metodo,clave,origen):
                c=HTTPConnection("127.0.0.1",servidor.server_port,timeout=2)
                c.request(metodo,ruta,headers={"Authorization":"Bearer "+clave,"Origin":origen})
                r=c.getresponse(); r.read(); c.close()
                return r.status
            assert http("/placa","POST",servidor.lectura,ORIGEN)==401
            assert http("/consulta","GET",servidor.lectura,ORIGEN)==403
            assert http("/estado","GET",servidor.clave,ORIGEN)==200
            assert http("/estado","GET","caducado",ORIGEN)==401
            assert http("/estado","GET",servidor.clave,"https://otro.example")==403
            datos=json.loads(consultar()["content"][0]["text"])
            assert datos["envolvente_mm"]==[45,30,4] and datos["parametros"]["Paso"]==15
            hoja.Paso=medida(20); forma.BoundBox.XLength=60
            assert json.loads(consultar()["content"][0]["text"])["parametros"]["Paso"]==20
            sesion.doc=None
            assert consultar()["isError"]
            assert "error" in enviar("tools/call",{"name":"modificar"})
            sesion.desactivar_lectura()
            assert consultar()["isError"] and not sesion.archivo.exists()
        finally:
            cliente.stdin.close()
            servidor.activo.clear()
            servidor.shutdown()
            servidor.server_close()
print("Correcto: MCP por stdio, puerto local, lectura actual, permisos separados y revocación.")
