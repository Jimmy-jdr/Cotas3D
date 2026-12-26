"""Instalación en un ordenador nuevo sin preguntas: el actualizador localiza FreeCAD.exe, obtiene de FreeCADCmd
el perfil de un FreeCAD que nunca se ha abierto e instala Node.js portátil oficial si falta.
Uso: python3 pruebas/actualizador-desde-cero-140.py   (sin red: sirve archivos falsos desde este equipo)"""
from pathlib import Path
import functools,hashlib,http.server,io,json,os,runpy,stat,subprocess,sys,tarfile,tempfile,threading,zipfile
raiz=Path(__file__).resolve().parents[1]
script=raiz/"complementos/actualizador/actualizar.py"
act=runpy.run_path(str(script),run_name="prueba")

# 1. FreeCAD.exe: se elige la versión instalada más reciente sin abrir ningún diálogo.
with tempfile.TemporaryDirectory() as h:
    pf=Path(h)/"Program Files";local=Path(h)/"Local"
    for d in (pf/"FreeCAD 1.1/bin",pf/"FreeCAD 26.3/bin",pf/"FreeCAD 26.10/bin",local/"Programs/FreeCAD 1.0/bin",pf/"FreeCAD 30/sin-bin"):
        d.mkdir(parents=True)
        if d.name=="bin": (d/"FreeCAD.exe").write_bytes(b"")
    hallados=act["freecad_instalados"]({"ProgramFiles":str(pf),"LOCALAPPDATA":str(local)},interprete=pf/"FreeCAD 1.1/bin/python.exe")
    assert hallados==[pf/"FreeCAD 26.10/bin/FreeCAD.exe",pf/"FreeCAD 26.3/bin/FreeCAD.exe",pf/"FreeCAD 1.1/bin/FreeCAD.exe",
                      local/"Programs/FreeCAD 1.0/bin/FreeCAD.exe"],hallados
    assert act["freecad_instalados"]({},interprete=Path(h)/"python.exe")==[]

# 2. Perfil de un FreeCAD que nunca se ha abierto: lo dice FreeCADCmd; si falla o no responde, None.
with tempfile.TemporaryDirectory() as h:
    destino=Path(h)/"AppData/FreeCAD/v26-3"
    falso=Path(h)/"freecadcmd"
    falso.write_text("#!/bin/sh\nmkdir -p '"+str(destino)+"'\necho 'FreeCAD 26.3 banner'\necho 'COTAS3D_PERFIL="+str(destino)+"/'\n")
    falso.chmod(0o755)
    assert act["perfil_freecad"](falso)==destino,act["perfil_freecad"](falso)
    roto=Path(h)/"roto";roto.write_text("#!/bin/sh\nexit 3\n");roto.chmod(0o755)
    assert act["perfil_freecad"](roto) is None and act["perfil_freecad"](Path(h)/"no-existe") is None

# 3. Node.js portátil: huella comprobada con SHASUMS256.txt, configuración conservada, nada instalado si no cuadra.
def paquete(version):
    """Paquete falso con la misma estructura que el oficial de este sistema."""
    plataforma,extension=act["paquete_node"]()
    nombre="node-v"+version+"-"+plataforma
    script_node="#!/bin/sh\necho v"+version+"\n"
    datos=io.BytesIO()
    if extension=="zip":
        with zipfile.ZipFile(datos,"w") as z: z.writestr(nombre+"/node.exe",script_node)
    else:
        with tarfile.open(fileobj=datos,mode="w:"+("gz" if extension=="tar.gz" else "xz")) as t:
            info=tarfile.TarInfo(nombre+"/bin/node");contenido=script_node.encode();info.size=len(contenido);info.mode=0o755
            t.addfile(info,io.BytesIO(contenido))
            enlace=tarfile.TarInfo(nombre+"/bin/npm");enlace.type=tarfile.SYMTYPE;enlace.linkname="../lib/npm-cli.js";t.addfile(enlace)
    return nombre+"."+extension,datos.getvalue()

class Silencioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass

with tempfile.TemporaryDirectory() as h:
    web=Path(h)/"web";web.mkdir()
    nombre,blob=paquete("24.24.0");(web/nombre).write_bytes(blob)
    otro="0"*64+"  node-v24.24.0-sunos-x64.tar.xz\n"
    (web/"SHASUMS256.txt").write_text(otro+hashlib.sha256(blob).hexdigest()+"  "+nombre+"\n")
    servidor=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Silencioso,directory=str(web)))
    threading.Thread(target=servidor.serve_forever,daemon=True).start()
    base="http://127.0.0.1:%d/"%servidor.server_port
    carpeta=Path(h)/".cotas3d";carpeta.mkdir();config=carpeta/"config.json"
    config.write_text('{"modo_ia":"Desactivada","talleres":{"perfil":"Aula"}}',encoding="utf-8")
    try:
        ejecutable=act["instalar_node"](carpeta,base)
        if os.name!="nt":
            assert subprocess.run([str(ejecutable),"--version"],capture_output=True,text=True).stdout.strip()=="v24.24.0"
        datos=json.loads(config.read_text(encoding="utf-8"))
        assert datos=={"modo_ia":"Desactivada","talleres":{"perfil":"Aula"},"node":str(ejecutable)},datos
        assert ejecutable.is_relative_to(carpeta/"node")
        # Huella manipulada: no se instala ni se toca la configuración.
        (web/nombre).write_bytes(blob+b"x");antes=config.read_bytes()
        try: act["instalar_node"](carpeta,base);raise AssertionError("aceptó un paquete manipulado")
        except ValueError as exc: assert "huella" in str(exc),exc
        assert config.read_bytes()==antes
    finally: servidor.shutdown()

# 4. Ordenador nuevo de principio a fin: sin perfil de FreeCAD, sin Node.js y sin preguntas.
with tempfile.TemporaryDirectory() as h:
    perfil=Path(h)/"Library/Application Support/FreeCAD/v26-3"
    falso=Path(h)/"freecadcmd";falso.write_text("#!/bin/sh\nmkdir -p '"+str(perfil)+"'\necho 'COTAS3D_PERFIL="+str(perfil)+"/'\n");falso.chmod(0o755)
    entorno={k:v for k,v in os.environ.items() if k!="COTAS3D_AUTOACTUALIZADO"}
    r=subprocess.run([sys.executable,"-B",str(script),"--desde",str(raiz/"descargas"),"--freecadcmd",str(falso),"--sin-node"],cwd=h,
                     capture_output=True,text=True,env={**entorno,"HOME":h,"USERPROFILE":h,"APPDATA":h,"LOCALAPPDATA":h})
    assert r.returncode==0,r.stdout+r.stderr
    assert (perfil/"Mod/Cotas3D/publicacion-cotas3d.json").is_file(),r.stdout+r.stderr

print("Ordenador nuevo: FreeCAD.exe, perfil de FreeCAD y Node.js portátil sin preguntas.")
