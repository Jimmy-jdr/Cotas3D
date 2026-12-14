"""El actualizador conecta Cotas3D con todas las configuraciones de Claude Desktop que encuentra, sin preguntar.
Incluye la carpeta Claude-Data\\claude_* que usan las versiones recientes de Claude Desktop en Windows.
Uso: python3 pruebas/actualizador-claude-140.py   (sin red: usa la carpeta descargas del repositorio)"""
from pathlib import Path
import json,os,runpy,subprocess,sys,tempfile
raiz=Path(__file__).resolve().parents[1]
script=raiz/"complementos/actualizador/actualizar.py"
act=runpy.run_path(str(script),run_name="prueba")
NOMBRE="claude_desktop_config.json"
PREFERENCIAS={"preferences":{"sidebarMode":"epitaxy","remoteControlStayReachable":True}}

def escribir(ruta,datos):
    ruta.parent.mkdir(parents=True,exist_ok=True);ruta.write_text(json.dumps(datos),encoding="utf-8")

# 1. Windows: la carpeta clásica, la de Microsoft Store y los perfiles de Claude-Data, sin diálogo.
with tempfile.TemporaryDirectory() as h:
    roaming=Path(h)/"Roaming";local=Path(h)/"Local"
    escribir(roaming/"Claude"/NOMBRE,{"mcpServers":{}})
    escribir(local/"Claude-Data/claude_pzs8sxrjxfjjc"/NOMBRE,PREFERENCIAS)
    (local/"Claude-Data/claude_sinarchivo").mkdir(parents=True)
    (local/"Claude-Data/Crashpad").mkdir(parents=True)
    (local/"Packages/Claude_abc/LocalCache/Roaming/Claude").mkdir(parents=True)
    (local/"Packages/OtraApp/LocalCache/Roaming/Claude").mkdir(parents=True)
    hallados=act["configs_claude"]({"APPDATA":str(roaming),"LOCALAPPDATA":str(local)},sistema="nt")
    esperados={roaming/"Claude"/NOMBRE,local/"Claude-Data/claude_pzs8sxrjxfjjc"/NOMBRE,
               local/"Claude-Data/claude_sinarchivo"/NOMBRE,local/"Packages/Claude_abc/LocalCache/Roaming/Claude"/NOMBRE}
    assert set(hallados)==esperados and len(hallados)==len(esperados),hallados
    # Sin Claude Desktop instalado no hay nada que configurar.
    vacio=Path(h)/"vacio";vacio.mkdir()
    assert act["configs_claude"]({"APPDATA":str(vacio),"LOCALAPPDATA":str(vacio)},sistema="nt")==[]
    assert act["configs_claude"]({},sistema="nt")==[]

# 2. macOS: carpeta clásica y perfiles Claude-Data si existen.
with tempfile.TemporaryDirectory() as h:
    soporte=Path(h)/"Library/Application Support";(soporte/"Claude").mkdir(parents=True)
    assert act["configs_claude"]({},sistema="posix",inicio=Path(h))==[soporte/"Claude"/NOMBRE]

# 3. De principio a fin: instala el banco y añade cotas3d-mcp a todas las configuraciones encontradas
#    y a la recordada de antes, conservando las preferencias; la segunda ejecución no vuelve a escribir.
with tempfile.TemporaryDirectory() as h:
    soporte=Path(h)/"Library/Application Support"
    clasica=soporte/"Claude"/NOMBRE;perfil_nuevo=soporte/"Claude-Data/claude_pzs8sxrjxfjjc"/NOMBRE
    escribir(clasica,{"mcpServers":{"docente":{"command":"docencia"}}});escribir(perfil_nuevo,PREFERENCIAS)
    recordada=Path(h)/"otra/"/NOMBRE;escribir(recordada,{})
    escribir(Path(h)/".cotas3d/actualizador.json",{"claude":str(recordada)})
    mod=Path(h)/"perfil/Mod";mod.mkdir(parents=True)
    def ejecutar():
        entorno={k:v for k,v in os.environ.items() if k!="COTAS3D_AUTOACTUALIZADO"}
        r=subprocess.run([sys.executable,"-B",str(script),"--desde",str(raiz/"descargas"),"--perfil",str(mod.parent)],cwd=h,
                         capture_output=True,text=True,env={**entorno,"HOME":h,"USERPROFILE":h,"APPDATA":h,"LOCALAPPDATA":h})
        assert r.returncode==0,r.stdout+r.stderr
        return r.stdout
    salida=ejecutar()
    banco=(mod/"Cotas3D/cotas3d_mcp.py").resolve()
    for archivo in (clasica,perfil_nuevo,recordada):
        datos=json.loads(archivo.read_text(encoding="utf-8"))
        assert datos["mcpServers"]["cotas3d-mcp"]["args"]==[str(banco)],(archivo,datos)
        assert str(archivo) in salida,salida
    assert json.loads(perfil_nuevo.read_text(encoding="utf-8"))["preferences"]==PREFERENCIAS["preferences"]
    assert json.loads(clasica.read_text(encoding="utf-8"))["mcpServers"]["docente"]=={"command":"docencia"}
    cfg=json.loads((Path(h)/".cotas3d/actualizador.json").read_text(encoding="utf-8"))
    assert set(cfg["claudes"])=={str(clasica),str(perfil_nuevo),str(recordada)},cfg
    copias=sorted(perfil_nuevo.parent.glob("claude_desktop_config-copia-*.json"))
    assert len(copias)==1 and json.loads(copias[0].read_text(encoding="utf-8"))==PREFERENCIAS
    salida=ejecutar()
    assert "El banco ya está actualizado" in salida and "Claude no detectado" not in salida,salida
    assert len(list(perfil_nuevo.parent.glob("claude_desktop_config-copia-*.json")))==1,"la segunda ejecución no debe reescribir"

print("Configuraciones de Claude Desktop detectadas y conectadas sin diálogo, incluida Claude-Data.")
