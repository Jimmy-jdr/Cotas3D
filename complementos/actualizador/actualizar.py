"""Actualizador de escritorio de Cotas3D para el perfil del usuario."""
import argparse
import contextlib
import csv
import hashlib
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import runpy
import shutil
import stat
import subprocess
import sys
import tempfile
import uuid
from urllib.request import build_opener, HTTPRedirectHandler
from xml.etree import ElementTree
from zipfile import ZipFile

PAGES = "https://jimmy-jdr.github.io/Cotas3D/descargas/"
CONFIG = Path.home()/".cotas3d"/"actualizador.json"
ZIP_ACTUALIZADOR = "Cotas3D-Actualizador-escritorio.zip"


class SinRedirecciones(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def descargar(nombre, limite, local):
    if local:
        p = local / nombre
        if p.stat().st_size > limite:
            raise ValueError("Archivo demasiado grande")
        return p.read_bytes()
    with build_opener(SinRedirecciones()).open(PAGES+nombre,timeout=25) as respuesta:
        contenido=respuesta.read(limite+1)
    if len(contenido)>limite:
        raise ValueError("Descarga demasiado grande")
    return contenido


def escribir_json(p, d):
    p.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile("w",encoding="utf-8",dir=p.parent,delete=False) as f:
        temporal=Path(f.name)
        json.dump(d,f,ensure_ascii=False,indent=2)
    try: os.replace(temporal,p)
    finally: temporal.unlink(missing_ok=True)


def elegir(titulo, carpeta=False):
    from tkinter import Tk,filedialog
    root=Tk()
    root.withdraw()
    try:
        ruta=(filedialog.askdirectory if carpeta else filedialog.askopenfilename)(title=titulo)
    finally:
        root.destroy()
    if not ruta: raise ValueError("Selección cancelada")
    return Path(ruta).resolve()


def raiz_freecad():
    return Path(os.environ["APPDATA"])/"FreeCAD" if os.name=="nt" else Path.home()/"Library/Application Support/FreeCAD"


def version_perfil(d):
    m=re.fullmatch(r"v([0-9]+)-([0-9]+)",d.name)
    return tuple(map(int,m.groups())) if m else (0,)


def perfiles(raiz=None):
    """Todos los perfiles de FreeCAD del equipo, del más antiguo al más reciente. Cada versión de FreeCAD
    (1.1, 26.3…) usa su propia carpeta vX-Y; la raíz solo cuenta si es un perfil de FreeCAD 0.x."""
    raiz=raiz_freecad() if raiz is None else raiz
    if not raiz.is_dir(): return []
    candidatos=[raiz,*(d for d in raiz.iterdir() if d.is_dir() and version_perfil(d)!=(0,))]
    return sorted((d for d in candidatos if (d/"Mod").is_dir() or (d/"user.cfg").is_file()),key=version_perfil)


FREECAD=("freecad","freecad.exe","freecadcmd","freecadcmd.exe")
# Claude Code también se llama claude.exe: se reconoce por la carpeta de su ejecutable.
CLAUDE_CODE=("/.local/bin/","/.local/share/claude/","claude-code","claudecode","@anthropic-ai","/.claude/")


def leer_procesos_windows(texto):
    return [tuple((linea.split("|",1)+[""])[:2]) for linea in texto.splitlines() if linea.strip()]


def procesos_windows(salida, codificacion="mbcs"):
    """tasklist da los nombres; PowerShell solo añade la ruta de cada claude.exe.
    Si no se obtiene la ruta, ese proceso cuenta como Claude Desktop, por prudencia."""
    texto=salida(["tasklist","/FO","CSV","/NH"]).decode(codificacion,errors="replace")
    nombres=[r[0] for r in csv.reader(texto.splitlines()) if r]
    lista=[(n,"") for n in nombres if n.lower()!="claude.exe"]
    if len(lista)==len(nombres): return lista
    try:
        rutas=[p for p in leer_procesos_windows(salida(["powershell","-NoProfile","-NonInteractive","-Command",
            "[Console]::OutputEncoding=[Text.Encoding]::UTF8; "
            "Get-CimInstance Win32_Process | Where-Object Name -eq 'claude.exe' | ForEach-Object { $_.Name + '|' + $_.ExecutablePath }"]
            ).decode("utf-8",errors="replace")) if p[0].lower()=="claude.exe"]
    except (OSError,subprocess.SubprocessError):
        rutas=[]
    return lista+(rutas or [(n,"") for n in nombres if n.lower()=="claude.exe"])


def procesos():
    """Nombre y ruta del ejecutable de cada proceso. La ruta queda vacía si el sistema no la da."""
    if os.name=="nt":
        return procesos_windows(lambda orden:subprocess.check_output(orden,stderr=subprocess.DEVNULL,timeout=60))
    if sys.platform.startswith("linux"):
        lista=[]
        for d in Path("/proc").iterdir():
            if not d.name.isdigit(): continue
            try: nombre=(d/"comm").read_text().strip()
            except OSError: continue
            try: ruta=os.readlink(d/"exe")
            except OSError: ruta=""
            lista.append((nombre,ruta))
        return lista
    texto=subprocess.check_output(["ps","-A","-o","comm="],text=True)
    return [(Path(s.strip()).name,s.strip()) for s in texto.splitlines() if s.strip()]


def es_claude_desktop(nombre, ruta):
    if nombre.lower() not in ("claude","claude.exe"): return False
    ruta=ruta.replace("\\","/").lower()
    return not any(marca in ruta for marca in CLAUDE_CODE)


def programas_abiertos(lista=None):
    """Programas que deben cerrarse antes de instalar: FreeCAD y Claude Desktop. Claude Code puede seguir abierto."""
    lista=procesos() if lista is None else lista
    abiertos=[]
    if any(nombre.lower() in FREECAD for nombre,_ in lista): abiertos.append("FreeCAD")
    if any(es_claude_desktop(nombre,ruta) for nombre,ruta in lista): abiertos.append("Claude Desktop")
    return abiertos


def configs_claude(entorno=None, sistema=None, inicio=None):
    """Todas las configuraciones de Claude Desktop del usuario, sin preguntar: la carpeta clásica,
    la de la versión de Microsoft Store y cada perfil Claude-Data\\claude_* de las versiones recientes."""
    entorno=os.environ if entorno is None else entorno
    sistema=os.name if sistema is None else sistema
    if sistema=="nt":
        carpetas=[]
        if entorno.get("APPDATA"): carpetas.append(Path(entorno["APPDATA"])/"Claude")
        if entorno.get("LOCALAPPDATA"):
            local=Path(entorno["LOCALAPPDATA"])
            carpetas+=sorted(local.glob("Packages/Claude*/LocalCache/Roaming/Claude"))
            carpetas+=sorted(local.glob("Claude-Data/claude_*"))
    else:
        soporte=(Path.home() if inicio is None else inicio)/"Library/Application Support"
        carpetas=[soporte/"Claude",*sorted(soporte.glob("Claude-Data/claude_*"))]
    return unicos(d/"claude_desktop_config.json" for d in carpetas if d.is_dir())


def unicos(rutas):
    vistos=set();lista=[]
    for r in rutas:
        clave=os.path.normcase(str(r))
        if clave not in vistos: vistos.add(clave);lista.append(r)
    return lista


def falta_cotas(archivo, banco):
    """Indica si este archivo de Claude Desktop todavía no apunta al servidor de este banco."""
    try: datos=json.loads(archivo.read_text(encoding="utf-8-sig"))
    except (OSError,ValueError): return True
    entrada={"command":sys.executable,"args":[str((banco/"cotas3d_mcp.py").resolve())]}
    return not isinstance(datos,dict) or not isinstance(datos.get("mcpServers"),dict) or datos["mcpServers"].get("cotas3d-mcp")!=entrada


def extraer(datos, carpeta, version):
    with ZipFile(io.BytesIO(datos)) as z:
        if sum(i.file_size for i in z.infolist())>220_000_000: raise ValueError("ZIP demasiado grande")
        usados=set()
        for i in z.infolist():
            p=PurePosixPath(i.filename)
            if (not p.parts or p.parts[0]!="Cotas3D" or ".." in p.parts or ":" in i.filename or "\\" in i.filename
                    or stat.S_ISLNK(i.external_attr>>16)):
                raise ValueError("Ruta no admitida en el banco")
            if i.is_dir(): continue
            if len(p.parts)<2 or i.filename.casefold() in usados: raise ValueError("Nombre duplicado o incorrecto")
            usados.add(i.filename.casefold())
            salida=carpeta.joinpath(*p.parts[1:])
            salida.parent.mkdir(parents=True,exist_ok=True)
            with z.open(i) as entrada,salida.open("xb") as f: shutil.copyfileobj(entrada,f)
            if i.external_attr>>16 & 0o111: salida.chmod(0o755)
    for n in ("InitGui.py","cotas3d_mcp.py","cotas3d_catalogo.py","configurar_claude.py","motor/generar.mjs","cotas3d_fc/prueba19.py"):
        if not (carpeta/n).is_file(): raise ValueError("Banco incompleto: "+n)
    if ElementTree.parse(carpeta/"package.xml").findtext("{*}version")!=version:
        raise ValueError("La versión del ZIP difiere de la publicación")


def instalar(mod, blob, manifiesto, claude):
    if hashlib.sha256(blob).hexdigest()!=manifiesto["sha256"]: raise ValueError("La huella del banco no coincide")
    destino=mod/"Cotas3D"
    if destino.is_symlink() or (destino.exists() and not (destino/"InitGui.py").is_file()):
        raise ValueError("Revisa manualmente el destino "+str(destino))
    mod.mkdir(exist_ok=True,parents=True)
    copias=mod.parent/"Copias-Cotas3D"
    copias.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=copias) as tmp:
        nuevo=Path(tmp)/"Cotas3D"
        nuevo.mkdir()
        extraer(blob,nuevo,manifiesto["version"])
        escribir_json(nuevo/"publicacion-cotas3d.json",manifiesto)
        copia=copias/("Banco-"+uuid.uuid4().hex)
        if destino.exists(): destino.rename(copia)
        try:
            nuevo.rename(destino)
            if (destino/"cotas3d_fc/uso.py").is_file():
                subprocess.run([sys.executable,"-B","-c",
                    "from cotas3d_fc.preferencias import migrar; import sys; migrar(sys.argv[1]=='anterior')",
                    "anterior" if copia.exists() else "nuevo"],cwd=destino,check=True)
            configurar(claude,destino)
        except BaseException:
            if destino.exists(): destino.rename(Path(tmp)/"fallido")
            if copia.exists(): copia.rename(destino)
            raise
    print("Banco instalado en",destino)
    if copia.exists(): print("Copia previa en",copia)


def configurar(archivos,banco):
    """Añade cotas3d-mcp a cada configuración de Claude Desktop. Un archivo dañado no impide los demás ni la instalación."""
    if not archivos: return
    funcion=runpy.run_path(str(banco/"configurar_claude.py"))["configurar"]
    for archivo in archivos:
        try:
            funcion(archivo,banco/"cotas3d_mcp.py")
            print("Cotas3D conectado con Claude Desktop en",archivo)
        except (OSError,ValueError) as exc:
            print("No se pudo configurar",archivo,"->",exc)


def en_repositorio(ruta):
    return any((d/".git").exists() for d in ruta.parents)


def autoactualizar(args):
    """Sustituye este archivo por el actualizar.py publicado cuando cambia su huella y se vuelve a ejecutar una vez.
    Solo cambia este archivo, nunca el lanzador .cmd. Cualquier fallo deja seguir con la versión actual."""
    propio=Path(__file__).resolve()
    if os.environ.get("COTAS3D_AUTOACTUALIZADO") or en_repositorio(propio): return None
    try:
        huella=json.loads(descargar("cotas3d-estable.json",64_000,args.desde)).get("actualizador")
        if not isinstance(huella,str) or not re.fullmatch("[0-9a-f]{64}",huella): return None
        if hashlib.sha256(propio.read_bytes()).hexdigest()==huella: return None
        with ZipFile(io.BytesIO(descargar(ZIP_ACTUALIZADOR,2_000_000,args.desde))) as z:
            nuevo=z.read("actualizador/actualizar.py")
        if hashlib.sha256(nuevo).hexdigest()!=huella: raise ValueError("la huella no coincide con la publicada")
        compile(nuevo,str(propio),"exec")
        with tempfile.NamedTemporaryFile("wb",dir=propio.parent,delete=False) as f:
            temporal=Path(f.name)
            f.write(nuevo)
        try: os.replace(temporal,propio)
        finally: temporal.unlink(missing_ok=True)
    except Exception as exc:
        print("No se pudo actualizar el actualizador; se usa la versión actual.",exc)
        return None
    print("Actualizador renovado con la versión publicada.",flush=True)
    return subprocess.run([sys.executable,"-B",str(propio),*sys.argv[1:]],env={**os.environ,"COTAS3D_AUTOACTUALIZADO":"1"}).returncode


@contextlib.contextmanager
def bloqueo():
    CONFIG.parent.mkdir(parents=True,exist_ok=True)
    with CONFIG.with_suffix(".lock").open("a+b") as f:
        if os.name=="nt":
            import msvcrt
            f.seek(0)
            if not f.read(1): f.write(b"0"); f.flush()
            f.seek(0)
            msvcrt.locking(f.fileno(),msvcrt.LK_NBLCK,1)
        else:
            import fcntl
            fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB)
        yield


def ejecutar(args):
    with bloqueo():
        cfg=json.loads(CONFIG.read_text(encoding="utf-8")) if CONFIG.exists() else {}
        if args.perfil: directorios=[Path(args.perfil).resolve()]
        else:
            directorios=[d.resolve() for d in perfiles()]
            recordado=Path(cfg["perfil"]).resolve() if cfg.get("perfil") else None
            if recordado and recordado.is_dir() and recordado not in directorios: directorios.append(recordado)
            if not directorios:
                directorios=[Path(elegir("Perfil devuelto por App.getUserAppDataDir() en FreeCAD (carpeta que contiene Mod)",True)).resolve()]
        for directorio in directorios:
            if not ((directorio/"Mod").is_dir() or (directorio/"user.cfg").is_file()):
                raise ValueError("Elige el perfil de FreeCAD, justo por encima de Mod")
        m=json.loads(descargar("cotas3d-estable.json",64_000,args.desde))
        v=m["version"]
        if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+",v) or not re.fullmatch("[0-9a-f]{64}",m["sha256"]):
            raise ValueError("Manifiesto no válido")
        if args.claude: archivos=[args.claude]
        else:
            recordados=[Path(r) for r in cfg.get("claudes",[cfg["claude"]] if cfg.get("claude") else [])]
            archivos=unicos([*configs_claude(),*(r for r in recordados if r.is_file())])
        if any(a.name!="claude_desktop_config.json" for a in archivos): raise ValueError("Selecciona el JSON de Claude Desktop")
        pendientes=[];usables=[]
        for directorio in directorios:
            marca=directorio/"Mod/Cotas3D/publicacion-cotas3d.json"
            previo=json.loads(marca.read_text(encoding="utf-8")) if marca.exists() else {}
            if previo and tuple(map(int,v.split(".")))<tuple(map(int,previo["version"].split("."))):
                print("Se conserva una versión posterior del banco en",directorio);continue
            usables.append(directorio)
            # Solo la versión y la huella del banco piden reinstalarlo; la huella del actualizador no.
            if (m.get("version"),m.get("sha256"))!=(previo.get("version"),previo.get("sha256")) or args.reinstalar:
                pendientes.append(directorio)
            else: print("El banco ya está actualizado a",v,"en",directorio)
        if pendientes:
            abiertos=programas_abiertos()
            if abiertos: raise ValueError("Guarda las piezas, cierra FreeCAD y sal completamente de Claude Desktop. Repite el acceso. Siguen abiertos: "+", ".join(abiertos)+".")
            blob=descargar("Cotas3D-FreeCAD-"+v+".zip",90_000_000,args.desde)
            for directorio in pendientes: instalar(directorio/"Mod",blob,m,[])
        # Claude Desktop usa el banco del perfil más reciente.
        reciente=max(usables or directorios,key=version_perfil)
        banco=reciente/"Mod/Cotas3D"
        sin_cotas=[a for a in archivos if falta_cotas(a,banco)] if (banco/"cotas3d_mcp.py").is_file() else []
        if sin_cotas and "Claude Desktop" in programas_abiertos():
            print("Para conectar Cotas3D con Claude, sal completamente de Claude Desktop y repite el acceso.")
        else: configurar(sin_cotas,banco)
        cfg["perfil"]=str(reciente)
        if archivos:
            cfg["claudes"]=[str(a) for a in archivos];cfg["claude"]=str(archivos[0])
        else: print("Claude no detectado. Si lo usas, ábrelo una vez y vuelve a ejecutar el actualizador con Claude cerrado.")
        escribir_json(CONFIG,cfg)
        if args.abrir and os.name=="nt":
            exe=Path(cfg.get("exe",""))
            if not exe.is_file(): exe=elegir("Selecciona FreeCAD.exe (se recordará la ubicación)")
            if not exe.is_file() or exe.name.lower()!="freecad.exe": raise ValueError("Selecciona FreeCAD.exe")
            cfg["exe"]=str(exe)
            escribir_json(CONFIG,cfg)
    if args.abrir: subprocess.Popen([str(exe)] if os.name=="nt" else ["open","-a","FreeCAD"])


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--perfil",type=Path)
    p.add_argument("--desde",type=Path,help="Carpeta descargas de la distribución para instalar sin conexión")
    p.add_argument("--claude",type=Path)
    p.add_argument("--abrir",action="store_true")
    p.add_argument("--reinstalar",action="store_true")
    argumentos=p.parse_args()
    codigo=autoactualizar(argumentos)
    if codigo is not None: sys.exit(codigo)
    try: ejecutar(argumentos)
    except Exception as exc: sys.exit("Actualización pendiente. "+str(exc))
