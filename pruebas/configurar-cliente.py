import json
import sys
import tempfile
from pathlib import Path
raiz=Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"
sys.path.insert(0,str(raiz))
from configurar_claude import configurar
with tempfile.TemporaryDirectory() as carpeta:
    archivo=Path(carpeta)/"Claude Desktop/config.json";archivo.parent.mkdir()
    previo={"mcpServers":{"otro":{"command":"otro"}},"preferencia":True}
    archivo.write_text(json.dumps(previo))
    configurar(archivo,raiz/"cotas3d_mcp.py")
    datos=json.loads(archivo.read_text())
    assert datos["preferencia"] and datos["mcpServers"]["otro"]==previo["mcpServers"]["otro"]
    assert datos["mcpServers"]["cotas3d-mcp"]["args"]==[str(raiz/"cotas3d_mcp.py")]
    copias=list(archivo.parent.glob("*copia*"))
    assert len(copias)==1 and json.loads(copias[0].read_text())==previo
    configurar(archivo,raiz/"cotas3d_mcp.py")
    assert len(list(archivo.parent.glob("*copia*")))==1
print("Configuración temporal de Claude: rutas, copia, conservación y repetición correctas.")
