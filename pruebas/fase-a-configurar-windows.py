"""En Windows prueba las dos ramas del lanzador con configuración de Claude temporal."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
if os.name!="nt":
    raise SystemExit("Ejecutar en Windows con py -3 y python instalados.")
banco=Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"
cmd=Path(os.environ["SystemRoot"])/"System32/cmd.exe"
for nombre,arg in (("py","-3"),("python","")):
    ruta=shutil.which(nombre)
    if not ruta:raise SystemExit("Falta "+nombre+" para comprobar las dos ramas.")
    with tempfile.TemporaryDirectory() as tmp:
        base=Path(tmp)
        env=dict(os.environ,APPDATA=str(base/"perfil de prueba"),PATH=str(Path(ruta).parent))
        if nombre=="python" and shutil.which("py",path=env["PATH"]):
            raise SystemExit("Para ensayar la alternativa, selecciona un Python en una carpeta sin py.exe.")
        env["PATH"]+=os.pathsep+str(cmd.parent)
        conf=Path(env["APPDATA"])/"Claude/claude_desktop_config.json"
        conf.parent.mkdir(parents=True)
        conf.write_text('{"mcpServers":{"existente":{}}}',encoding="utf-8")
        res=subprocess.run([str(cmd),"/d","/c","Configurar-Claude-Windows.cmd"],cwd=banco,
                           input=b"\r\n",env=env,capture_output=True,timeout=30)
        assert res.returncode==0,res.stderr
        datos=json.loads(conf.read_text(encoding="utf-8"))
        exe=subprocess.check_output([ruta]+([arg] if arg else [])+["-c","import sys;print(sys.executable)"],text=True).strip()
        assert Path(datos["mcpServers"]["cotas3d-mcp"]["command"])==Path(exe)
        assert "existente" in datos["mcpServers"]
        print(nombre,"OK")
