"""Exporta la pieza tal como está en FreeCAD, con lo que ha añadido el alumno, para abrirla en el laminador."""
from pathlib import Path

PRECISION=.02 # mm entre la malla y la forma exacta

def piezas(doc):
    """Cuerpos y sólidos sueltos que se imprimen: los que no forman parte de otro."""
    def pieza(o):
        return (o.isDerivedFrom("PartDesign::Body") or o.isDerivedFrom("Part::Feature") and not o.isDerivedFrom("PartDesign::Feature")
                and not o.isDerivedFrom("Part::Part2DObject") and not o.isDerivedFrom("Part::Datum")) and not o.Shape.isNull() and bool(o.Shape.Solids)
    return [o for o in doc.Objects if pieza(o) and not any(pieza(p) for p in o.InList)]

def exportar(doc,ruta):
    import Mesh
    lista=piezas(doc)
    if not lista:raise ValueError("El documento activo no contiene ninguna pieza.")
    malas=[o.Label for o in lista if "Invalid" in o.State or not o.Shape.isValid()]
    if malas:raise ValueError("FreeCAD no puede calcular «"+malas[0]+"». Corrígela antes de exportar.")
    Mesh.export(lista,str(ruta),tolerance=PRECISION)
    if not Path(ruta).is_file():raise ValueError("FreeCAD no ha podido escribir el archivo.")
    return lista
