"""El actualizador se renueva solo con la versión publicada y, si no puede, sigue instalando con la que tiene.
Uso: python3 pruebas/actualizador-autoactualizacion-140.py   (sin red: usa la carpeta descargas del repositorio)"""
from pathlib import Path
import hashlib,json,shutil,subprocess,sys,os,tempfile,zipfile
raiz=Path(__file__).resolve().parents[1]
descargas=raiz/"descargas"
publicado=zipfile.ZipFile(descargas/"Cotas3D-Actualizador-escritorio.zip").read("actualizador/actualizar.py")
manifiesto=json.loads((descargas/"cotas3d-estable.json").read_text())
assert manifiesto["actualizador"]==hashlib.sha256(publicado).hexdigest(),"cotas3d-estable.json no lleva la huella del actualizador publicado"

def preparar(h):
    """Carpeta del alumno con un actualizador anterior, fuera de cualquier repositorio, y un perfil de FreeCAD."""
    carpeta=Path(h)/"Documentos/Cotas3D-Actualizador";carpeta.mkdir(parents=True)
    anterior=publicado.replace(b'PAGES = "',b'# version anterior\nPAGES = "',1)
    (carpeta/"actualizar.py").write_bytes(anterior)
    mod=Path(h)/"perfil/Mod";mod.mkdir(parents=True)
    cfg=Path(h)/"claude_desktop_config.json";cfg.write_text('{"mcpServers":{}}')
    return carpeta,anterior,mod,cfg

def ejecutar(h,carpeta,desde,mod,cfg):
    entorno={k:v for k,v in os.environ.items() if k!="COTAS3D_AUTOACTUALIZADO"}
    return subprocess.run([sys.executable,"-B",str(carpeta/"actualizar.py"),"--desde",str(desde),"--perfil",str(mod.parent),"--claude",str(cfg)],
                          cwd=h,capture_output=True,text=True,env={**entorno,"HOME":h,"USERPROFILE":h,"APPDATA":h,"LOCALAPPDATA":h})

# 1. Huella distinta: se sustituye por la versión publicada, se vuelve a ejecutar una vez e instala el banco.
with tempfile.TemporaryDirectory() as h:
    carpeta,anterior,mod,cfg=preparar(h)
    r=ejecutar(h,carpeta,descargas,mod,cfg)
    assert r.returncode==0,r.stdout+r.stderr
    assert (carpeta/"actualizar.py").read_bytes()==publicado
    assert r.stdout.count("Actualizador renovado")==1,r.stdout
    assert (mod/"Cotas3D/publicacion-cotas3d.json").is_file()
    assert sorted(p.name for p in carpeta.iterdir())==["actualizar.py"],list(carpeta.iterdir())
    # Segunda ejecución: ya coincide, no se renueva otra vez.
    r=ejecutar(h,carpeta,descargas,mod,cfg)
    assert r.returncode==0 and "Actualizador renovado" not in r.stdout,r.stdout+r.stderr

# 2. Zip manipulado: la huella no coincide, el archivo no cambia y la instalación sigue con la versión actual.
with tempfile.TemporaryDirectory() as h:
    carpeta,anterior,mod,cfg=preparar(h)
    falsas=Path(h)/"descargas";shutil.copytree(descargas,falsas)
    with zipfile.ZipFile(falsas/"Cotas3D-Actualizador-escritorio.zip","w") as z:
        z.writestr("actualizador/actualizar.py",publicado+b"\nprint('manipulado')\n")
    r=ejecutar(h,carpeta,falsas,mod,cfg)
    assert r.returncode==0,r.stdout+r.stderr
    assert (carpeta/"actualizar.py").read_bytes()==anterior
    assert "No se pudo actualizar el actualizador" in r.stdout and "manipulado" not in r.stdout,r.stdout
    assert (mod/"Cotas3D/publicacion-cotas3d.json").is_file()

# 3. Manifiesto antiguo sin huella del actualizador: no se toca nada.
with tempfile.TemporaryDirectory() as h:
    carpeta,anterior,mod,cfg=preparar(h)
    antiguas=Path(h)/"descargas";shutil.copytree(descargas,antiguas)
    m=dict(manifiesto);del m["actualizador"];(antiguas/"cotas3d-estable.json").write_text(json.dumps(m))
    r=ejecutar(h,carpeta,antiguas,mod,cfg)
    assert r.returncode==0 and (carpeta/"actualizar.py").read_bytes()==anterior,r.stdout+r.stderr

# 3b. Cambia solo la huella del actualizador: no se reinstala el banco (no hace falta cerrar FreeCAD ni Claude).
with tempfile.TemporaryDirectory() as h:
    carpeta,anterior,mod,cfg=preparar(h)
    assert ejecutar(h,carpeta,descargas,mod,cfg).returncode==0
    marca=mod/"Cotas3D/publicacion-cotas3d.json";instalado=json.loads(marca.read_text())
    otras=Path(h)/"descargas";shutil.copytree(descargas,otras)
    m=dict(manifiesto);m["actualizador"]="0"*64;(otras/"cotas3d-estable.json").write_text(json.dumps(m))
    r=ejecutar(h,carpeta,otras,mod,cfg)
    assert r.returncode==0 and "ya está actualizado" in r.stdout and json.loads(marca.read_text())==instalado,r.stdout+r.stderr

# 4. Dentro de un repositorio git nunca se sustituye (protege los cambios en desarrollo).
with tempfile.TemporaryDirectory() as h:
    carpeta,anterior,mod,cfg=preparar(h)
    (Path(h)/"Documentos/.git").mkdir()
    r=ejecutar(h,carpeta,descargas,mod,cfg)
    assert r.returncode==0 and (carpeta/"actualizar.py").read_bytes()==anterior,r.stdout+r.stderr
print("Autoactualización: renovación única, huella manipulada, manifiesto antiguo y copia de desarrollo correctos.")
