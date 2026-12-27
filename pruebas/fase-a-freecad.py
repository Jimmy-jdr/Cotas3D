"""Ejecutar en una sesión nueva de FreeCAD con runpy.run_path y la ruta de este archivo."""
import sys
import traceback
from pathlib import Path
import FreeCAD as App
raiz=Path(__file__).resolve().parents[1]
banco=raiz/"complementos/freecad/Cotas3D"
sys.path.insert(0,str(banco))
from cotas3d_fc import modelo, adaptador, parametricas
cargado=Path(modelo.__file__).resolve().parents[1]
if cargado!=banco:
    necesarios=[*banco.glob("cotas3d_fc/*.py"),*banco.glob("cotas3d_fc/*.json"),
                banco/"cotas3d_catalogo.py",*(p for p in (banco/"motor").rglob("*") if p.is_file())]
    for esperado in necesarios:
        instalado=cargado/esperado.relative_to(banco)
        if not instalado.is_file() or instalado.read_bytes()!=esperado.read_bytes():
            raise RuntimeError("Hay otra versión del banco cargada. Instala el banco de la Fase A y reinicia FreeCAD.")
fallos=[]
rutas=sorted((raiz/"ejemplos/intercambio").glob("*.json"))
assert len(rutas)==20 # Las 19 plantillas y «Pieza nueva».
for ruta in rutas:
    doc=None
    try:
        tipo,v=modelo.leer(ruta)
        doc=modelo.importar(ruta,compartida=True)
        cuerpos=doc.findObjects("PartDesign::Body") or [doc.Cuerpo]
        for cuerpo in cuerpos:
            cuerpo.Shape.tessellate(0.1)
        modelo.verificar(doc,tipo,v)
        medida=adaptador.medir(doc,v) if tipo=="placa" else parametricas.medir(doc,tipo,v)
        print(tipo,"OK",medida["envolvente_mm"])
    except Exception:
        fallos.append(ruta.stem)
        traceback.print_exc()
    finally:
        if doc is not None:App.closeDocument(doc.Name)
print("FreeCAD",App.Version()[:3],"·",len(rutas)-len(fallos),"de",len(rutas),"· Fallos:",fallos)
if fallos:raise RuntimeError("Fallaron "+", ".join(fallos))
