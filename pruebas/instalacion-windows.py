"""Instalación de Cotas3D en un Windows limpio. La ejecuta GitHub Actions (.github/workflows/prueba-windows.yml).

  python instalacion-windows.py freecad VERSION   instala el FreeCAD oficial y anota su Python para los pasos siguientes
  python instalacion-windows.py aula              repite los pasos del aula con el actualizador publicado y actualiza a esta rama

Cambia programas y configuración del equipo: solo funciona en una máquina de GitHub Actions.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
from pathlib import Path
from zipfile import ZipFile

if os.name != "nt" or os.environ.get("GITHUB_ACTIONS") != "true":
    sys.exit("Esta prueba modifica el equipo: solo se ejecuta en un Windows de GitHub Actions.")
sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
RAIZ = Path(__file__).resolve().parents[1]
TEMP = Path(os.environ["RUNNER_TEMP"])


def paso(texto):
    print("\n== " + texto)


def correr(orden, **extra):
    extra.setdefault("timeout", 900)
    r = subprocess.run(orden, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, **extra)
    texto = r.stdout.decode("utf-8", errors="replace")
    print(texto.rstrip()[-6000:])
    assert r.returncode == 0, ("Código de salida", r.returncode)
    return texto


def freecad_exe():
    exes = sorted(p for base in ("ProgramFiles", "LOCALAPPDATA") for patron in ("FreeCAD*/bin/FreeCAD.exe", "Programs/FreeCAD*/bin/FreeCAD.exe")
                  for p in Path(os.environ[base]).glob(patron))
    assert exes, "No aparece FreeCAD.exe tras instalar"
    return exes[-1]


def instalar_freecad(version):
    datos = json.loads(subprocess.check_output(["gh", "release", "view", version, "--repo", "FreeCAD/FreeCAD", "--json", "assets"]))["assets"]
    print("Descargas de FreeCAD", version + ":", *(d["name"] for d in datos), sep="\n  ")
    de_windows = [d for d in datos if "windows" in d["name"].lower() and not any(x in d["name"].lower() for x in ("arm64", "aarch64"))]
    instaladores = [d for d in de_windows if d["name"].lower().endswith(".exe")]
    assert instaladores, "No hay instalador de Windows en esa versión"
    instalador = instaladores[0]
    correr(["gh", "release", "download", version, "--repo", "FreeCAD/FreeCAD", "--pattern", instalador["name"], "--dir", str(TEMP)])
    archivo = TEMP / instalador["name"]
    if instalador.get("digest"):
        with archivo.open("rb") as f:
            assert "sha256:" + hashlib.file_digest(f, "sha256").hexdigest() == instalador["digest"], "La huella del instalador no coincide"
    paso("Instalar " + archivo.name)
    correr([str(archivo), "/S"], timeout=1500)
    archivo.unlink()
    exe = freecad_exe()
    print("FreeCAD instalado en", exe)
    with open(os.environ["GITHUB_ENV"], "a", encoding="utf-8") as f:
        f.write("COTAS3D_FREECAD_PYTHON=" + (exe.parent / "python.exe").as_posix() + "\n")


def cerrar_freecad():
    subprocess.run(["taskkill", "/IM", "FreeCAD.exe", "/F", "/T"], capture_output=True)
    time.sleep(3)


def comprobar_mcp(entrada):
    """Arranca el servidor tal como lo haría Claude Desktop y lista sus herramientas."""
    mensajes = [dict(jsonrpc="2.0", id=1, method="initialize", params={"protocolVersion": "2025-11-25"}),
                dict(jsonrpc="2.0", method="notifications/initialized"), dict(jsonrpc="2.0", id=2, method="tools/list")]
    r = subprocess.run([entrada["command"], *entrada["args"]], input="".join(json.dumps(m) + "\n" for m in mensajes),
                       capture_output=True, text=True, encoding="utf-8", timeout=60)
    respuestas = [json.loads(linea) for linea in r.stdout.splitlines() if linea.strip()]
    assert len(respuestas) == 2 and len(respuestas[1]["result"]["tools"]) == 11, (r.stdout[-1000:], r.stderr[-1000:])
    print("cotas3d-mcp responde con sus 11 herramientas.")


def probar_19(python, banco, salida, sin_node):
    guion = f"""
import os, sys
sys.path.insert(0, os.path.dirname(sys.executable))
import FreeCAD
from pathlib import Path
sys.path.insert(0, {str(banco)!r})
from cotas3d_fc import prueba19, regenerador
if {sin_node}:
    regenerador.detectar = lambda *a, **k: dict(ok=False, ruta=None, version=None, detalle="Sin Node.js (prueba)")
datos = prueba19.leer(prueba19.ejecutar(Path({str(salida)!r})) / "resultados.json")
print("Entorno:", datos["entorno"])
print("Correctas:", datos["correctas"], "de 19")
fallos = {{k: v.get("detalle") for k, v in datos["plantillas"].items() if v["estado"] != "OK"}}
if fallos: sys.exit(str(fallos))
"""
    salida.mkdir(parents=True)
    correr([str(python), "-B", "-c", guion], timeout=2400, env={**os.environ, "QT_QPA_PLATFORM": "offscreen"})


def probar_ventana(exe):
    """Abre FreeCAD con su ventana y comprueba que el banco instalado carga sus menús."""
    resultado = TEMP / "ventana.txt"
    guion = TEMP / "ventana.py"
    guion.write_text(f"""
import os, traceback
from PySide import QtCore
def comprobar():
    try:
        import FreeCADGui as Gui
        Gui.activateWorkbench("Cotas3DWorkbench")
        texto = "OK " + " ".join(sorted(c for c in Gui.listCommands() if c.startswith("Cotas3D")))
    except Exception:
        texto = traceback.format_exc()
    with open({str(resultado)!r}, "w", encoding="utf-8") as f: f.write(texto)
    os._exit(0)
QtCore.QTimer.singleShot(8000, comprobar)
""", encoding="utf-8")
    proceso = subprocess.Popen([str(exe), str(guion)])
    try:
        proceso.wait(180)
    except subprocess.TimeoutExpired:
        cerrar_freecad()
    texto = resultado.read_text(encoding="utf-8") if resultado.exists() else "FreeCAD no terminó"
    print(texto)
    assert texto.startswith("OK") and "Cotas3D_AdoptarHoja" in texto and "Cotas3D_Probar19" in texto


def aula():
    exe = freecad_exe()
    python = exe.parent / "python.exe"
    appdata, local = Path(os.environ["APPDATA"]), Path(os.environ["LOCALAPPDATA"])
    assert not (appdata / "FreeCAD").exists(), "FreeCAD no debía haberse abierto nunca"

    paso("Equipo sin Node.js y con Claude Desktop instalado, pero sin Cotas3D")
    # Se quita Node.js del equipo, que las máquinas de GitHub traen de serie.
    nodejs = Path(os.environ["ProgramFiles"]) / "nodejs"
    if nodejs.exists():
        nodejs.rename(nodejs.with_name("nodejs-apartado"))
    entorno = dict(os.environ)
    entorno["PATH"] = os.pathsep.join(p for p in entorno["PATH"].split(os.pathsep) if p and not (Path(p) / "node.exe").exists())
    assert shutil.which("node", path=entorno["PATH"]) is None
    os.environ["PATH"] = entorno["PATH"]
    configuraciones = [appdata / "Claude/claude_desktop_config.json", local / "Claude-Data/claude_prueba/claude_desktop_config.json"]
    for c in configuraciones:
        c.parent.mkdir(parents=True)
        c.write_text('{"preferences": {"idioma": "español"}}', encoding="utf-8")

    paso("Actualizador publicado: doble clic en Cotas3D-Windows.cmd")
    # Carpeta con espacios y acentos, fuera de un repositorio.
    carpeta = Path.home() / "Documents/Instalación del aula"
    with ZipFile(RAIZ / "descargas/Cotas3D-Actualizador-escritorio.zip") as z:
        z.extractall(carpeta)
    lanzador = next(carpeta.rglob("Cotas3D-Windows.cmd"))
    registro = TEMP / "actualizador.log"
    # La ventana de FreeCAD que abre el actualizador hereda la salida: se escribe en un archivo para no esperarla.
    with registro.open("wb") as f:
        codigo = subprocess.run(["cmd", "/c", str(lanzador)], stdin=subprocess.DEVNULL, stdout=f, stderr=f, timeout=900).returncode
    texto = registro.read_bytes().decode("utf-8", errors="replace")
    print(texto)
    assert codigo == 0, codigo
    assert str(python).lower() in texto.lower(), "Debía usar el Python de FreeCAD"
    time.sleep(40)
    tareas = subprocess.check_output(["tasklist", "/FI", "IMAGENAME eq FreeCAD.exe"], text=True, errors="replace")
    assert "freecad.exe" in tareas.lower(), "El actualizador debía dejar FreeCAD abierto"
    print("FreeCAD queda abierto.")

    paso("Con FreeCAD abierto, el actualizador no toca el banco")
    perfiles = [d for d in (appdata / "FreeCAD").iterdir() if (d / "Mod/Cotas3D").is_dir()]
    assert len(perfiles) == 1, perfiles
    banco = perfiles[0] / "Mod/Cotas3D"
    actualizar = lanzador.with_name("actualizar.py")
    orden = [str(python), "-B", str(actualizar), "--desde", str(RAIZ / "descargas")]
    publicado = json.loads((banco / "publicacion-cotas3d.json").read_text(encoding="utf-8"))
    rama = json.loads((RAIZ / "descargas/cotas3d-estable.json").read_text(encoding="utf-8"))
    print("Banco publicado", publicado["sha256"][:8], "· banco de la rama", rama["sha256"][:8])
    if publicado["sha256"] != rama["sha256"]:
        r = subprocess.run(orden, capture_output=True, stdin=subprocess.DEVNULL, timeout=600)
        aviso = (r.stdout + r.stderr).decode("utf-8", errors="replace")
        print(aviso)
        assert r.returncode != 0 and "cierra FreeCAD" in aviso
    cerrar_freecad()

    paso("Node.js portátil y conexión con Claude Desktop")
    configuracion = json.loads((Path.home() / ".cotas3d/config.json").read_text(encoding="utf-8"))
    print("Node.js:", configuracion["node"], correr([configuracion["node"], "--version"]).strip())
    for c in configuraciones:
        datos = json.loads(c.read_text(encoding="utf-8"))
        assert datos["preferences"] == {"idioma": "español"}, datos
        comprobar_mcp(datos["mcpServers"]["cotas3d-mcp"])

    paso("Banco publicado: ventana de FreeCAD y 19 plantillas")
    probar_ventana(exe)
    probar_19(python, banco, TEMP / "publicado", False)

    paso("Actualización al banco de esta rama")
    correr(orden)
    assert json.loads((banco / "publicacion-cotas3d.json").read_text(encoding="utf-8"))["sha256"] == rama["sha256"]
    fuente = RAIZ / "complementos/freecad/Cotas3D"
    for archivo in fuente.rglob("*"):
        if archivo.is_file() and "__pycache__" not in archivo.parts:
            assert (banco / archivo.relative_to(fuente)).read_bytes() == archivo.read_bytes(), archivo
    for c in configuraciones:
        comprobar_mcp(json.loads(c.read_text(encoding="utf-8"))["mcpServers"]["cotas3d-mcp"])
    probar_ventana(exe)

    paso("Banco de la rama: 19 plantillas sin Node.js")
    probar_19(python, banco, TEMP / "rama", True)
    print("\nInstalación desde cero en Windows: correcta.")


if sys.argv[1:2] == ["freecad"]:
    instalar_freecad(sys.argv[2])
elif sys.argv[1:] == ["aula"]:
    aula()
else:
    sys.exit(__doc__)
