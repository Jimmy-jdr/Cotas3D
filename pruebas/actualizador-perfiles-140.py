"""El actualizador instala el banco en todos los perfiles de FreeCAD del equipo (v1-1, v26-3…), sin preguntar,
y Claude Desktop usa el banco del perfil más reciente. Así, cambiar de versión de FreeCAD no deja sin Cotas3D.
Uso: python3 pruebas/actualizador-perfiles-140.py   (sin red: usa la carpeta descargas del repositorio)"""
from pathlib import Path
import json,os,runpy,subprocess,sys,tempfile
raiz=Path(__file__).resolve().parents[1]
script=raiz/"complementos/actualizador/actualizar.py"
act=runpy.run_path(str(script),run_name="prueba")
manifiesto=json.loads((raiz/"descargas/cotas3d-estable.json").read_text(encoding="utf-8"))

# 1. Detección: perfiles versionados ordenados por versión numérica; la carpeta raíz solo si es un perfil.
with tempfile.TemporaryDirectory() as h:
    fc=Path(h)/"FreeCAD"
    (fc/"v1-1/Mod/Cotas3D").mkdir(parents=True)
    (fc/"v26-3").mkdir(parents=True);(fc/"v26-3/user.cfg").write_text("<FCParameters/>")
    (fc/"v1-10").mkdir();(fc/"v1-10/user.cfg").write_text("<FCParameters/>")
    (fc/"v2-0").mkdir()                       # carpeta vacía: no es un perfil
    (fc/"varios").mkdir();(fc/"varios/user.cfg").write_text("")  # no sigue el patrón vX-Y
    assert act["perfiles"](fc)==[fc/"v1-1",fc/"v1-10",fc/"v26-3"],act["perfiles"](fc)
    (fc/"user.cfg").write_text("<FCParameters/>")   # perfil sin versión de FreeCAD 0.x
    assert act["perfiles"](fc)==[fc,fc/"v1-1",fc/"v1-10",fc/"v26-3"]
    assert act["perfiles"](Path(h)/"no-existe")==[]

# 2. De principio a fin: banco ya instalado en v1-1 y recordado; aparece FreeCAD 26.3 con su perfil nuevo.
with tempfile.TemporaryDirectory() as h:
    soporte=Path(h)/"Library/Application Support";fc=soporte/"FreeCAD"
    viejo=fc/"v1-1";(viejo/"Mod").mkdir(parents=True)
    claude=soporte/"Claude-Data/claude_x/claude_desktop_config.json";claude.parent.mkdir(parents=True)
    claude.write_text('{"preferences":{"a":1}}',encoding="utf-8")
    def ejecutar(*extra):
        entorno={k:v for k,v in os.environ.items() if k!="COTAS3D_AUTOACTUALIZADO"}
        r=subprocess.run([sys.executable,"-B",str(script),"--desde",str(raiz/"descargas"),*extra],cwd=h,capture_output=True,text=True,
                         env={**entorno,"HOME":h,"USERPROFILE":h,"APPDATA":h,"LOCALAPPDATA":h})
        assert r.returncode==0,r.stdout+r.stderr
        return r.stdout
    ejecutar("--perfil",str(viejo))
    marca_vieja=viejo/"Mod/Cotas3D/publicacion-cotas3d.json";antes=marca_vieja.stat().st_mtime_ns
    nuevo=fc/"v26-3";nuevo.mkdir();(nuevo/"user.cfg").write_text("<FCParameters/>")
    salida=ejecutar()
    assert json.loads((nuevo/"Mod/Cotas3D/publicacion-cotas3d.json").read_text(encoding="utf-8"))["sha256"]==manifiesto["sha256"],salida
    assert marca_vieja.stat().st_mtime_ns==antes,"el perfil al día no se reinstala"
    assert str(nuevo/"Mod/Cotas3D") in salida,salida
    entrada=json.loads(claude.read_text(encoding="utf-8"))["mcpServers"]["cotas3d-mcp"]
    assert entrada["args"]==[str((nuevo/"Mod/Cotas3D/cotas3d_mcp.py").resolve())],entrada
    cfg=json.loads((Path(h)/".cotas3d/actualizador.json").read_text(encoding="utf-8"))
    assert Path(cfg["perfil"])==nuevo.resolve(),cfg
    salida=ejecutar()
    assert salida.count("El banco ya está actualizado")==2 and "Banco instalado" not in salida,salida

print("Banco instalado en todos los perfiles de FreeCAD; Claude usa el del más reciente.")
