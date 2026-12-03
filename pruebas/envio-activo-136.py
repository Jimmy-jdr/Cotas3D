"""Envío desde Taller, reconocimiento de la pieza activa y aislamiento."""
from pathlib import Path
import tempfile,sys,json
from types import SimpleNamespace
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'complementos/freecad/Cotas3D'))
import FreeCAD as App
from cotas3d_fc.conexion import Sesion
from cotas3d_fc.adaptador import Adaptador,uuid_nuevo
from cotas3d_mcp import Servidor,ADAPTADORES
with tempfile.TemporaryDirectory() as carpeta:
    banco=Adaptador(carpeta)
    sesion=SimpleNamespace(adaptador=banco)
    cliente=Servidor();cliente.estado="listo"
    ADAPTADORES["freecad"]=banco.ejecutar
    def pedir(n,**args):
        r=cliente.despachar("tools/call",{"name":n,"arguments":{"cad":"freecad",**args}})
        return json.loads(r["content"][0]["text"])
    abiertos=[]
    try:
        for tipo in ("llavero","escuadra"):
            d=json.loads((root/f"ejemplos/intercambio/{tipo}.json").read_text())
            ident=uuid_nuevo()
            out=Sesion.contrato(sesion,dict(protocolo="1.0",cad="freecad",pieza_id=ident,accion="enviar",revision=None,diseno=d))
            assert out["pieza_id"]==ident and out["valores_taller"]==d["values"]
            abiertos.append((banco.documento(ident).Name,ident))
        App.setActiveDocument(abiertos[0][0])
        sim=pedir("simular_cambio",cambios={"inscripcion":"UT4"})
        assert sim["pieza_id"]==abiertos[0][1]
        App.setActiveDocument(abiertos[1][0])
        assert pedir("aplicar_cambio",simulacion_id=sim["simulacion_id"])["error"]=="datos_incoherentes"
        assert pedir("medir")["pieza_id"]==abiertos[1][1]
        App.setActiveDocument(abiertos[0][0])
        assert pedir("aplicar_cambio",simulacion_id=sim["simulacion_id"])["valores_taller"]["text"]=="UT4"
        print("Envío de dos contratos, destino activo sin UUID, aislamiento y aplicación correctos.")
    finally:
        for n,_ in abiertos:App.closeDocument(n)
