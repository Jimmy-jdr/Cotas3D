"""Preferencias del perfil de FreeCAD. Las escrituras conservan la configuración de Node."""
from contextlib import contextmanager
import hashlib
import hmac
import json
import os
from pathlib import Path
import secrets
import tempfile
import threading
from .claves import proteger

_mutex=threading.RLock()

def archivo():
    return Path.home()/".cotas3d/config.json"

def leer():
    try:
        datos=json.loads(archivo().read_text(encoding="utf-8-sig"))
    except FileNotFoundError:
        return {}
    if not isinstance(datos,dict):
        raise ValueError("config.json debe contener un objeto.")
    return datos

@contextmanager
def bloqueo(carpeta):
    with _mutex, (carpeta/"preferencias.lock").open("a+b") as f:
        if os.name=="nt":
            import msvcrt
            if f.tell()==0:
                f.write(b"0");f.flush()
            f.seek(0)
            msvcrt.locking(f.fileno(),msvcrt.LK_LOCK,1)
        else:
            import fcntl
            fcntl.flock(f,fcntl.LOCK_EX)
        try:
            yield
        finally:
            if os.name=="nt":
                f.seek(0);msvcrt.locking(f.fileno(),msvcrt.LK_UNLCK,1)
            else:
                fcntl.flock(f,fcntl.LOCK_UN)

def modificar(cambio):
    destino=archivo()
    destino.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    proteger(destino.parent)
    with bloqueo(destino.parent):
        datos=leer()
        cambio(datos)
        with tempfile.NamedTemporaryFile(dir=destino.parent,delete=False) as salida:
            temporal=Path(salida.name)
        try:
            proteger(temporal)
            temporal.write_text(json.dumps(datos,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
            os.replace(temporal,destino)
        finally:
            temporal.unlink(missing_ok=True)

def emparejar(nombre):
    if not isinstance(nombre,str) or not 1<=len(nombre.strip())<=60 or any(not(c.isalnum() or c in " ._-") for c in nombre):
        raise ValueError("Usa un nombre de perfil de hasta 60 letras, cifras, espacios, puntos o guiones.")
    token="p1_"+secrets.token_urlsafe(32)
    huella=hashlib.sha256(token.encode("ascii")).hexdigest()
    def alta(datos):
        perfiles=datos.setdefault("talleres",{})
        if len(perfiles)>=32:raise ValueError("Revoca un perfil antes de añadir otro.")
        perfiles[huella]=nombre.strip()
    modificar(alta)
    return token

def recordado(token):
    if not token.startswith("p1_") or len(token)!=46:return False
    huella=hashlib.sha256(token.encode("utf-8")).hexdigest()
    try:
        perfiles=leer().get("talleres",{})
        return isinstance(perfiles,dict) and any(hmac.compare_digest(huella,k) for k in perfiles)
    except (ValueError,OSError,TypeError):
        return False

def revocar(huella):
    modificar(lambda d:d.get("talleres",{}).pop(huella,None))


MODOS = ("Desactivada", "preguntar", "proponer")


def migrar(actualizacion=False):
    existente = archivo().is_file()
    if leer().get("version_preferencias", 0) >= 2:
        return leer()
    def convertir(datos):
        if datos.get("version_preferencias", 0) >= 2:
            return
        anterior = datos.get("modo_ia")
        ambiguo = (existente or actualizacion or bool(datos)) and anterior not in MODOS[1:]
        datos["modo_ia"] = anterior if anterior in MODOS[1:] else ("Desactivada" if ambiguo else "preguntar")
        datos["confirmar_modo_ia"] = bool(ambiguo)
        datos["origen_modo_ia"] = "pendiente" if ambiguo else ("migrado" if anterior else "inicial")
        datos.setdefault("autoconectar", True)
        datos["version_preferencias"] = 2
    modificar(convertir)
    return leer()


def elegir_modo(modo):
    if modo not in MODOS:
        raise ValueError("Selecciona un modo de IA de la lista.")
    modificar(lambda d: d.update(modo_ia=modo, confirmar_modo_ia=False, origen_modo_ia="elegido"))
