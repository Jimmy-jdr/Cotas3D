"""Prepara la publicación de escritorio a partir del repositorio.

Actualiza descargas/Cotas3D-FreeCAD-<versión>.zip, descargas/Cotas3D-MCP-<versión>.zip y descargas/Cotas3D-Actualizador-escritorio.zip
sustituyendo solo las entradas que difieren de complementos/ (las demás conservan contenido, fecha y
permisos), añade al banco los archivos nuevos de su carpeta y escribe en descargas/cotas3d-estable.json las huellas del banco y del actualizador.
Los .cmd se publican con saltos de línea CRLF, que es lo que espera Windows.

Uso, desde la raíz del repositorio: python3 scripts/publicar-escritorio.py
Después: npm run build (regenera la caché del service worker) y node pruebas/manifiesto-escritorio.mjs
"""
import datetime
import hashlib
import json
import shutil
import zipfile
from pathlib import Path

raiz = Path(__file__).resolve().parents[1]
descargas = raiz/"descargas"
version = json.loads((raiz/"package.json").read_text(encoding="utf-8"))["version"]
hoy = datetime.date.today().timetuple()[:3]+(0, 0, 0)


def contenido(ruta):
    datos = ruta.read_bytes()
    if ruta.suffix.lower() == ".cmd":
        datos = datos.replace(b"\r\n", b"\n").replace(b"\n", b"\r\n")
    return datos


def reempaquetar(zip_path, base, completa=()):
    """Sustituye las entradas que difieren de base/<nombre> y añade las que falten de «completa». Devuelve la lista de entradas cambiadas."""
    temporal = zip_path.with_suffix(".nuevo")
    cambiados = []
    with zipfile.ZipFile(zip_path) as viejo, zipfile.ZipFile(temporal, "w") as nuevo:
        for info in viejo.infolist():
            datos = viejo.read(info)
            if not info.is_dir():
                actual = contenido(base/info.filename)
                if actual != datos:
                    cambiados.append(info.filename)
                    datos = actual
                    otro = zipfile.ZipInfo(info.filename, hoy)
                    otro.external_attr, otro.compress_type, otro.create_system = info.external_attr, info.compress_type, info.create_system
                    info = otro
            nuevo.writestr(info, datos, compress_type=info.compress_type, compresslevel=9)
        presentes = set(viejo.namelist())
        for ruta in completa:
            nombre = ruta.relative_to(base).as_posix()
            if ruta.is_file() and "__pycache__" not in ruta.parts and nombre not in presentes:
                info = zipfile.ZipInfo(nombre, hoy)
                info.external_attr, info.create_system = 0o100644 << 16, 3
                nuevo.writestr(info, contenido(ruta), compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
                cambiados.append(nombre+" (nuevo)")
    with zipfile.ZipFile(temporal) as comprobado:
        assert comprobado.testzip() is None
        for info in comprobado.infolist():
            if not info.is_dir():
                assert comprobado.read(info) == contenido(base/info.filename), info.filename
    if cambiados:
        shutil.move(temporal, zip_path)
    else:
        temporal.unlink()
    return cambiados


banco = descargas/f"Cotas3D-FreeCAD-{version}.zip"
actualizador = descargas/"Cotas3D-Actualizador-escritorio.zip"
freecad = raiz/"complementos/freecad"
for zip_path, base, completa in ((banco, freecad, sorted((freecad/"Cotas3D").rglob("*"))),
                                 (descargas/f"Cotas3D-MCP-{version}.zip", freecad/"Cotas3D", [freecad/"Cotas3D/cotas3d_fc/libre.json"]),
                                 (actualizador, raiz/"complementos", ())):
    cambiados = reempaquetar(zip_path, base, completa)
    print(zip_path.name+":", ", ".join(cambiados) if cambiados else "sin cambios")
with zipfile.ZipFile(actualizador) as z:
    script = z.read("actualizador/actualizar.py")
manifiesto = {"version": version, "sha256": hashlib.sha256(banco.read_bytes()).hexdigest(),
              "actualizador": hashlib.sha256(script).hexdigest()}
(descargas/"cotas3d-estable.json").write_text(json.dumps(manifiesto, indent=2)+"\n", encoding="utf-8")
print("cotas3d-estable.json:", manifiesto)
