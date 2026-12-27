"""Instalación de Cotas3D en un Mac limpio. La ejecuta GitHub Actions (.github/workflows/prueba-mac.yml).

  python3 instalacion-mac.py freecad VERSION   instala el FreeCAD oficial y anota su Python para los pasos siguientes
  python3 instalacion-mac.py aula              repite los pasos del aula con el lanzador de esta rama y actualiza a su banco

Cambia programas y configuración del equipo: solo funciona en una máquina de GitHub Actions.
"""
import hashlib
import json
import os
import platform
import shutil
import subprocess
import sys
import time
from pathlib import Path

if sys.platform != "darwin" or os.environ.get("GITHUB_ACTIONS") != "true":
    sys.exit("Esta prueba modifica el equipo: solo se ejecuta en un Mac de GitHub Actions.")
sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)
RAIZ = Path(__file__).resolve().parents[1]
TEMP = Path(os.environ["RUNNER_TEMP"])
APP = Path("/Applications/FreeCAD.app")
PYTHON = APP / "Contents/Resources/bin/python"
EXE = APP / "Contents/MacOS/FreeCAD"
SOPORTE = Path.home() / "Library/Application Support"


def paso(texto):
    print("\n== " + texto)


def correr(orden, **extra):
    extra.setdefault("timeout", 900)
    r = subprocess.run([str(x) for x in orden], stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, **extra)
    texto = r.stdout.decode("utf-8", errors="replace")
    print(texto.rstrip()[-6000:])
    assert r.returncode == 0, ("Código de salida", r.returncode)
    return texto


def instalar_freecad(version):
    datos = json.loads(subprocess.check_output(["gh", "release", "view", version, "--repo", "FreeCAD/FreeCAD", "--json", "assets"]))["assets"]
    print("Descargas de FreeCAD", version + ":", *(d["name"] for d in datos), sep="\n  ")
    arquitectura = ("arm64", "aarch64") if platform.machine() == "arm64" else ("x86_64", "intel")
    imagenes = [d for d in datos if d["name"].lower().endswith(".dmg") and any(a in d["name"].lower() for a in arquitectura)]
    assert imagenes, "No hay imagen de macOS para " + platform.machine()
    imagen = imagenes[0]
    correr(["gh", "release", "download", version, "--repo", "FreeCAD/FreeCAD", "--pattern", imagen["name"], "--dir", TEMP])
    archivo = TEMP / imagen["name"]
    if imagen.get("digest"):
        h = hashlib.sha256()
        with archivo.open("rb") as f:
            for trozo in iter(lambda: f.read(1 << 20), b""): h.update(trozo)
        assert "sha256:" + h.hexdigest() == imagen["digest"], "La huella de la imagen no coincide"
    paso("Instalar " + archivo.name)
    punto = TEMP / "imagen"
    correr(["hdiutil", "attach", archivo, "-nobrowse", "-readonly", "-mountpoint", punto])
    correr(["ditto", punto / "FreeCAD.app", APP])
    correr(["hdiutil", "detach", punto, "-force"])
    archivo.unlink()
    assert PYTHON.is_file() and EXE.is_file(), sorted(str(p) for p in (APP / "Contents").glob("*/*"))[:60]
    subprocess.run(["spctl", "--assess", "--verbose=2", str(APP)])
    with open(os.environ["GITHUB_ENV"], "a", encoding="utf-8") as f:
        f.write("COTAS3D_FREECAD_PYTHON=" + str(PYTHON) + "\n")


def freecad_abierto():
    texto = subprocess.check_output(["ps", "-A", "-o", "comm="], text=True, errors="replace")
    return [l for l in texto.splitlines() if "freecad" in Path(l.strip()).name.lower()]


def cerrar_freecad():
    subprocess.run(["pkill", "-9", "-i", "-x", "freecad"], capture_output=True)
    time.sleep(3)
    assert not freecad_abierto(), freecad_abierto()


def servidor(entrada):
    """Arranca el servidor tal como lo haría Claude Desktop, sin el PATH de la terminal."""
    p = subprocess.Popen([entrada["command"], *entrada["args"]], stdin=subprocess.PIPE, stdout=subprocess.PIPE, encoding="utf-8",
                         env={"HOME": str(Path.home()), "PATH": "/usr/bin:/bin:/usr/sbin:/sbin", "PYTHONDONTWRITEBYTECODE": "1"})

    def pedir(metodo, parametros, ident=1):
        mensaje = {"jsonrpc": "2.0", "method": metodo, "params": parametros}
        if ident: mensaje["id"] = ident
        p.stdin.write(json.dumps(mensaje) + "\n"); p.stdin.flush()
        return json.loads(p.stdout.readline())["result"] if ident else None
    pedir("initialize", {"protocolVersion": "2025-11-25"}); pedir("notifications/initialized", {}, None)
    return p, pedir


def comprobar_mcp(entrada):
    p, pedir = servidor(entrada)
    assert len(pedir("tools/list", {})["tools"]) == 11
    p.stdin.close(); p.wait(20)
    print("cotas3d-mcp responde con sus 11 herramientas.")


def probar_19(banco, salida, sin_node):
    guion = f"""
import os, sys
sys.path[:0] = [os.path.dirname(sys.executable), os.path.join(os.path.dirname(sys.executable), "..", "lib")]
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
    correr([PYTHON, "-B", "-c", guion], timeout=2400)


def ventana(cuerpo, espera=180, mientras=None):
    """Abre FreeCAD con su ventana, ejecuta «cuerpo» dentro y devuelve lo que anota."""
    resultado, guion = TEMP / "ventana.txt", TEMP / "ventana.py"
    resultado.unlink(missing_ok=True)
    guion.write_text(f"""
import os, traceback
from PySide import QtCore
def terminar(texto):
    with open({str(resultado)!r}, "w", encoding="utf-8") as f: f.write(texto)
    os._exit(0)
def comprobar():
    try:
        import FreeCAD as App, FreeCADGui as Gui
        Gui.activateWorkbench("Cotas3DWorkbench")
{cuerpo}
    except Exception: terminar(traceback.format_exc())
QtCore.QTimer.singleShot(8000, comprobar)
""", encoding="utf-8")
    registro = (TEMP / "ventana.log").open("wb")
    proceso = subprocess.Popen([str(EXE), str(guion)], stdout=registro, stderr=registro)
    try:
        if mientras: mientras()
        proceso.wait(espera)
    except subprocess.TimeoutExpired:
        print((TEMP / "ventana.log").read_text(errors="replace")[-3000:])
    finally:
        if proceso.poll() is None: proceso.kill()
        cerrar_freecad()
    return resultado.read_text(encoding="utf-8") if resultado.exists() else "FreeCAD no terminó"


def probar_ventana():
    texto = ventana('        terminar("OK " + " ".join(sorted(c for c in Gui.listCommands() if c.startswith("Cotas3D"))))')
    print(texto)
    assert texto.startswith("OK") and "Cotas3D_AdoptarHoja" in texto and "Cotas3D_Probar19" in texto


def probar_claude(entrada):
    """Con la ventana abierta, el servidor que arranca Claude Desktop crea y cambia una «Pieza nueva»."""
    lista, fin = TEMP / "lista", TEMP / "fin"
    for f in (lista, fin): f.unlink(missing_ok=True)

    def conversar():
        limite = time.time() + 120
        while not lista.exists():
            assert not (TEMP / "ventana.txt").exists(), (TEMP / "ventana.txt").read_text(encoding="utf-8")
            assert time.time() < limite, "La conexión de FreeCAD no arrancó"
            time.sleep(.5)
        try:
            p, pedir = servidor(entrada)

            def orden(nombre, **a):
                inicio = time.time()
                r = json.loads(pedir("tools/call", {"name": nombre, "arguments": {"cad": "freecad", **a}})["content"][0]["text"])
                print(f"{nombre}: {time.time() - inicio:.1f} s", r.get("mensaje", ""))
                assert "error" not in r, r
                return r
            r = orden("crear_pieza", pieza_id=orden("listar_plantillas")["pieza_id"], plantilla="libre", parametros={
                "base": "Caja abierta", "largo_mm": 80, "ancho_mm": 50, "altura_mm": 30, "pared_mm": 2, "suelo_mm": 2, "operaciones": [
                    {"tipo": "Saliente", "cara": "Suelo", "forma": "Cilíndrico", "diametro_mm": 7, "altura_saliente_mm": 8, "interior": "Con taladro",
                     "diametro_interior_mm": 2.5, "fondo": "Ciego", "profundidad_mm": 7, "colocacion": "En las esquinas", "margen_mm": 8}]})
            assert [round(x, 2) for x in r["medidas"]["envolvente_mm"]] == [80, 50, 30], r
            s = orden("simular_cambio", cambios={"largo_mm": 90})
            r = orden("aplicar_cambio", simulacion_id=s["simulacion_id"])
            assert round(r["medidas"]["envolvente_mm"][0], 2) == 90, r
            p.stdin.close()
        finally:
            fin.touch()
    texto = ventana(f"""
        # Al activarse, el banco abre solo su conexión: se usa esa, en modo Preguntar.
        App._aula = Gui.getWorkbench("Cotas3DWorkbench").aula
        App._aula.aplicar_modo("preguntar")
        def mirar():
            if App._aula.sesion and App._aula.sesion.servidor.edicion: open({str(lista)!r}, "w").close()
            if os.path.exists({str(fin)!r}): terminar("OK " + " ".join(d.Label for d in App.listDocuments().values()))
        App._t = QtCore.QTimer(); App._t.timeout.connect(mirar); App._t.start(300)
""", mientras=conversar)
    print(texto)
    assert texto.startswith("OK") and "Pieza nueva" in texto


def aula():
    raiz_perfiles = SOPORTE / "FreeCAD"
    assert not raiz_perfiles.exists(), "FreeCAD no debía haberse abierto nunca"
    print("macOS", platform.mac_ver()[0], platform.machine())

    paso("Equipo sin Node.js ni herramientas de Apple, con Claude Desktop instalado y sin Cotas3D")
    for ruta in ("/usr/local/bin/node", "/opt/homebrew/bin/node"):
        if os.path.lexists(ruta): correr(["sudo", "mv", ruta, ruta + "-apartado"])
    # Como en un Mac recién comprado: /usr/bin/python3 existe, pero solo pide instalar las herramientas de Apple.
    entorno = {"HOME": str(Path.home()), "USER": os.environ.get("USER", "runner"), "TMPDIR": os.environ.get("TMPDIR", "/tmp"), "LANG": "es_ES.UTF-8",
               "PATH": "/usr/bin:/bin:/usr/sbin:/sbin", "DEVELOPER_DIR": "/no-instaladas"}
    assert subprocess.run(["/usr/bin/python3", "-c", "pass"], env=entorno, capture_output=True).returncode != 0, "python3 debía faltar"
    assert shutil.which("node", path=entorno["PATH"]) is None
    configuraciones = [SOPORTE / "Claude/claude_desktop_config.json", SOPORTE / "Claude-Data/claude_prueba/claude_desktop_config.json"]
    for c in configuraciones:
        c.parent.mkdir(parents=True)
        c.write_text('{"preferences": {"idioma": "español"}}', encoding="utf-8")

    paso("Doble clic en Cotas3D-macOS.command")
    # Carpeta con espacios y acentos, fuera de un repositorio. ditto descomprime igual que el Finder.
    carpeta = Path.home() / "Documents/Instalación del aula"
    correr(["ditto", "-x", "-k", RAIZ / "descargas/Cotas3D-Actualizador-escritorio.zip", carpeta])
    lanzador = next(carpeta.rglob("Cotas3D-macOS.command"))
    assert os.access(lanzador, os.X_OK), "El lanzador ha perdido el permiso de ejecución"
    registro = TEMP / "actualizador.log"
    with registro.open("wb") as f:
        codigo = subprocess.run([str(lanzador)], stdin=subprocess.DEVNULL, stdout=f, stderr=f, timeout=900, env=entorno, cwd="/").returncode
    print(registro.read_text(encoding="utf-8", errors="replace"))
    assert codigo == 0, codigo
    assert str(PYTHON) in registro.read_text(encoding="utf-8", errors="replace"), "Debía usar el Python de FreeCAD"
    correr([PYTHON, "-B", "-c", "import ssl;print(ssl.get_default_verify_paths(), ssl.create_default_context().cert_store_stats())"], env=entorno)
    limite = time.time() + 90
    while not freecad_abierto() and time.time() < limite: time.sleep(2)
    assert freecad_abierto(), "El actualizador debía dejar FreeCAD abierto"
    time.sleep(15)
    print("FreeCAD queda abierto:", freecad_abierto())

    paso("Con FreeCAD abierto, el actualizador no toca el banco")
    perfiles = [d for d in raiz_perfiles.iterdir() if (d / "Mod/Cotas3D").is_dir()]
    assert len(perfiles) == 1, perfiles
    banco = perfiles[0] / "Mod/Cotas3D"
    print("Banco en", banco)
    orden = [PYTHON, "-B", lanzador.with_name("actualizar.py"), "--desde", RAIZ / "descargas"]
    marca = lambda: json.loads((banco / "publicacion-cotas3d.json").read_text(encoding="utf-8"))
    rama = json.loads((RAIZ / "descargas/cotas3d-estable.json").read_text(encoding="utf-8"))
    print("Banco publicado", marca()["sha256"][:8], "· banco de la rama", rama["sha256"][:8])
    if marca()["sha256"] != rama["sha256"]:
        r = subprocess.run([str(x) for x in orden], capture_output=True, stdin=subprocess.DEVNULL, timeout=600)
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
    probar_ventana()
    probar_19(banco, TEMP / "publicado", False)

    paso("Actualización al banco de esta rama")
    correr(orden)
    assert marca()["sha256"] == rama["sha256"]
    fuente = RAIZ / "complementos/freecad/Cotas3D"
    for archivo in fuente.rglob("*"):
        if archivo.is_file() and "__pycache__" not in archivo.parts:
            assert (banco / archivo.relative_to(fuente)).read_bytes() == archivo.read_bytes(), archivo
    probar_ventana()

    paso("Claude crea y cambia una pieza con la ventana de FreeCAD abierta")
    for c in configuraciones:
        entrada = json.loads(c.read_text(encoding="utf-8"))["mcpServers"]["cotas3d-mcp"]
        comprobar_mcp(entrada)
    probar_claude(entrada)

    paso("Banco de la rama: 19 plantillas sin Node.js")
    probar_19(banco, TEMP / "rama", True)
    print("\nInstalación desde cero en macOS: correcta.")


if sys.argv[1:2] == ["freecad"]:
    instalar_freecad(sys.argv[2])
elif sys.argv[1:] == ["aula"]:
    aula()
else:
    sys.exit(__doc__)
