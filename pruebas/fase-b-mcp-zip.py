"""Verifica el servidor STDIO instalado solo desde su propio ZIP."""
from pathlib import Path
import tempfile,subprocess,json,zipfile,sys
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    with zipfile.ZipFile(root/'descargas/Cotas3D-MCP-1.5.0.zip') as paquete:
        paquete.extractall(tmp)
    peticiones=[
        dict(jsonrpc="2.0",id=1,method="initialize",params={"protocolVersion":"2025-11-25"}),
        dict(jsonrpc="2.0",method="notifications/initialized"),
        dict(jsonrpc="2.0",id=2,method="tools/list")]
    entrada="\n".join(map(json.dumps,peticiones))+"\n"
    r=subprocess.run([sys.executable,"-B",str(Path(tmp)/"cotas3d_mcp.py")],input=entrada,
                     cwd=tmp,text=True,capture_output=True,check=True)
    negociacion,lista=map(json.loads,r.stdout.splitlines())
    herramientas=lista["result"]["tools"]
    crear=next(t for t in herramientas if t["name"]=="crear_pieza")
    assert negociacion["result"]["serverInfo"]["version"]=="1.5.0"
    assert len(herramientas)==11 and len(crear["inputSchema"]["properties"]["plantilla"]["enum"])==20
print("Servidor MCP extraído por separado: initialize, tools/list, 11 herramientas, 19 plantillas y «Pieza nueva».")
