"""Para la consola de FreeCAD. Crea y cierra únicamente el documento del ensayo."""
import sys,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"complementos/freecad/Cotas3D"))
import FreeCAD as App, Part
from cotas3d_fc.adaptador import Adaptador, compartir_solidos
def ensayo():
    with tempfile.TemporaryDirectory() as carpeta:
        motor=Adaptador(carpeta)
        doc=App.newDocument("EnsayoCotasSTEP")
        try:
            for x in (0,10):
                obj=doc.addObject("Part::Feature","Solido")
                obj.Shape=Part.makeBox(4,3,2,App.Vector(x,0,0))
            doc.recompute()
            ident=compartir_solidos(doc)
            ruta=Path(carpeta)/"ensayo.FCStd";doc.saveAs(str(ruta))
            App.closeDocument(doc.Name);doc=None
            doc=App.openDocument(str(ruta))
            assert motor.documento(ident).Name==doc.Name
            medidas=motor.accion("medir",{"pieza_id":ident})["medidas"]
            assert medidas["solidos"]==2 and abs(medidas["volumen_mm3"]-48)<.001
            assert all(abs(a-b)<.01 for a,b in zip(medidas["envolvente_mm"],(14,3,2)))
            print("UUID conservado, dos sólidos, 14 × 3 × 2 mm y 48 mm³.")
        finally:
            if doc is not None:App.closeDocument(doc.Name)
ensayo()
