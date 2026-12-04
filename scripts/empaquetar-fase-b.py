"""Recrea los ZIP de banco y MCP y comprueba su contenido antes de regenerar la caché."""
from pathlib import Path
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED

raiz=Path(__file__).resolve().parents[1]
banco=raiz/"complementos/freecad/Cotas3D"
descargas=raiz/"descargas"
subprocess.run(["node","scripts/sincronizar-motor.mjs"],cwd=raiz,check=True)
subprocess.run(["node","pruebas/fase-a-motor.mjs"],cwd=raiz,check=True)
for tipo in ("FreeCAD","MCP"):
    if tipo=="FreeCAD":
        padre=banco.parent
        archivos=[p.relative_to(padre) for p in banco.rglob("*")
                  if p.is_file() and "__pycache__" not in p.parts and p.suffix!=".pyc" and p.name!=".DS_Store"]
    else:
        padre=banco
        with ZipFile(descargas/"Cotas3D-MCP-1.3.6.zip") as original:
            archivos=[Path(i.filename) for i in original.infolist() if not i.is_dir()]
        archivos.append(Path("cotas3d_fc/design-1.schema.json"))
    destino=descargas/f"Cotas3D-{tipo}-1.3.7-B.zip"
    with ZipFile(destino,"w",ZIP_DEFLATED) as paquete:
        for nombre in sorted(archivos):paquete.write(padre/nombre,nombre)
    with ZipFile(destino) as paquete:
        assert paquete.testzip() is None
        for nombre in archivos:
            assert paquete.read(nombre.as_posix())==(padre/nombre).read_bytes(),nombre
subprocess.run(["node","scripts/cache.mjs"],cwd=raiz,check=True)
