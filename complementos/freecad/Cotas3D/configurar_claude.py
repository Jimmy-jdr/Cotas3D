"""Instala la entrada local de Cotas3D en Claude Desktop y conserva el resto."""
import json
import os
import shutil
import sys
import tempfile
from pathlib import Path
from datetime import datetime

def configurar(archivo,script):
    if not script.is_file() or not (script.parent/"cotas3d_catalogo.py").is_file():
        raise ValueError("Descomprime todo el paquete MCP en una misma carpeta antes de continuar.")
    datos=json.loads(archivo.read_text(encoding="utf-8-sig")) if archivo.exists() else {}
    if not isinstance(datos,dict):raise ValueError("La configuración de Claude debe ser un objeto JSON.")
    servidores=datos.setdefault("mcpServers",{})
    if not isinstance(servidores,dict):raise ValueError("El apartado mcpServers no tiene el formato esperado.")
    entrada={"command":sys.executable,"args":[str(script.resolve())]}
    if servidores.get("cotas3d-mcp")==entrada:return
    archivo.parent.mkdir(parents=True,exist_ok=True)
    if archivo.exists():
        copia=archivo.with_name("claude_desktop_config-copia-"+datetime.now().strftime("%Y%m%d-%H%M%S-%f")+".json")
        shutil.copy2(archivo,copia)
        print("Copia previa:",copia)
    servidores["cotas3d-mcp"]=entrada
    with tempfile.NamedTemporaryFile(mode="w",encoding="utf-8",dir=archivo.parent,delete=False) as f:
        temporal=Path(f.name);json.dump(datos,f,ensure_ascii=False,indent=2);f.write("\n")
    try:os.replace(temporal,archivo)
    finally:temporal.unlink(missing_ok=True)

if __name__=="__main__":
    try:
        if sys.platform=="win32":base=Path(os.environ["APPDATA"])/"Claude"
        elif sys.platform=="darwin":base=Path.home()/"Library/Application Support/Claude"
        else:raise ValueError("En otros clientes, copia la configuración STDIO de la guía.")
        configurar(base/"claude_desktop_config.json",Path(__file__).with_name("cotas3d_mcp.py"))
        print("Configurado. Cierra completamente Claude Desktop y vuelve a abrirlo.")
    except (ValueError,OSError,KeyError) as exc:
        print("Revisa la configuración:",exc);sys.exit(1)
