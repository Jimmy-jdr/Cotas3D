"""Localiza Node para el regenerador sin depender del entorno de la terminal."""
from functools import lru_cache
import json
import os
from pathlib import Path
import re
import shutil
import subprocess

def candidatos(config, home):
    ruta = config.get("node")
    if isinstance(ruta,str) and ruta.strip():
        yield Path(ruta).expanduser()
    encontrado = shutil.which("node")
    if encontrado:
        yield Path(encontrado)
    if os.name == "nt":
        for variable in ("ProgramW6432","ProgramFiles","ProgramFiles(x86)"):
            if os.environ.get(variable):
                yield Path(os.environ[variable]) / "nodejs/node.exe"
        local = Path(os.environ.get("LOCALAPPDATA",home/"AppData/Local"))
        yield Path(os.environ.get("VOLTA_HOME",local/"Volta")) / "bin/node.exe"
        fnm = Path(os.environ.get("FNM_DIR",home/"AppData/Roaming/fnm"))
        yield from sorted(fnm.glob("node-versions/*/installation/node.exe"),reverse=True)
        if os.environ.get("NVM_HOME"):
            yield from sorted(Path(os.environ["NVM_HOME"]).glob("v*/node.exe"),reverse=True)
    else:
        yield Path("/opt/homebrew/bin/node")
        yield Path("/usr/local/bin/node")
        yield Path(os.environ.get("VOLTA_HOME",home/".volta")) / "bin/node"
        yield from sorted(Path(os.environ.get("NVM_DIR",home/".nvm")).glob("versions/node/*/bin/node"),reverse=True)
        for base in (Path(os.environ.get("FNM_DIR",home/".fnm")),home/".local/share/fnm",home/"Library/Application Support/fnm"):
            yield from sorted(base.glob("node-versions/*/installation/bin/node"),reverse=True)

@lru_cache(maxsize=1)
def _detectar():
    home = Path.home()
    archivo = home / ".cotas3d/config.json"
    intentos = []
    config = {}
    if archivo.is_file():
        try:
            config = json.loads(archivo.read_text(encoding="utf-8-sig"))
            if not isinstance(config,dict):
                raise ValueError("Se esperaba un objeto JSON")
        except (ValueError,OSError) as exc:
            config = {}
            intentos.append(str(archivo)+" ("+str(exc)+")")
    for ruta in dict.fromkeys(candidatos(config,home)):
        intentos.append(str(ruta))
        if not ruta.is_absolute() or not ruta.is_file():
            continue
        try:
            proceso = subprocess.run([str(ruta),"--version"],capture_output=True,encoding="utf-8",
                                     errors="replace",timeout=20,stdin=subprocess.DEVNULL,
                                     cwd=str(ruta.parent),
                                     creationflags=subprocess.CREATE_NO_WINDOW if os.name=="nt" else 0)
        except subprocess.TimeoutExpired:
            intentos[-1] += " (no respondió en 20 segundos)"
            continue
        except OSError as exc:
            intentos[-1] += " ("+str(exc)+")"
            continue
        version = proceso.stdout.strip()
        m = re.fullmatch(r"v(\d+)\.\d+\.\d+(?:[-+][\w.-]+)?",version)
        if proceso.returncode==0 and m and int(m[1])>=22:
            return dict(ok=True,ruta=str(ruta),version=version,detalle=str(ruta)+" · "+version)
        intentos[-1] += " ("+(version[:80] or "versión desconocida")+")"
    detalle = ("Se necesita Node.js 22 o posterior. Rutas probadas: "+"; ".join(intentos)+
               ". Indica la ruta absoluta del ejecutable en la clave node de "+str(archivo)+
               " y pulsa Comprobar Node.js.")
    return dict(ok=False,ruta=None,version=None,detalle=detalle)


def detectar():
    estado = _detectar()
    if not estado["ok"]:
        _detectar.cache_clear()
    return estado


detectar.cache_clear = _detectar.cache_clear
