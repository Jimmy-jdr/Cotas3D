"""Texto con los mismos contornos que usa el Taller, sin Node.js. letras.json lo genera scripts/letras.mjs."""
import json
import re
from functools import lru_cache
from pathlib import Path

@lru_cache(maxsize=1)
def _fuente():
    return json.loads(Path(__file__).with_name("letras.json").read_text(encoding="utf-8"))

@lru_cache(maxsize=64)
def _contornos(texto):
    """Contornos cerrados en unidades de la fuente: listas de tramos con 2 puntos (recta) o 3 (curva)."""
    glifos=_fuente()["glifos"]
    x=0;contornos=[]
    for clave in texto:
        if clave not in glifos:raise ValueError("El texto contiene un carácter no admitido: «"+clave+"».")
        avance,trazos=glifos[clave]
        for orden,numeros in re.findall(r"([MLQZ])([^MLQZ]*)",trazos):
            n=[float(s) for s in numeros.split()]
            p=[(x+a,b) for a,b in zip(n[::2],n[1::2])]
            if orden=="M":inicio=actual=p[0];tramos=[];contornos.append(tramos)
            else:
                if orden=="Z":p=[inicio]
                if p[-1]!=actual:tramos.append((actual,*p))
                actual=p[-1]
        x+=avance
    # La fuente trae algún contorno de un solo punto. El Taller también los descarta.
    contornos=[c for c in contornos if c]
    if not contornos:raise ValueError("El texto debe contener algún carácter visible.")
    return contornos

@lru_cache(maxsize=64)
def _caja(texto):
    """Envolvente exacta en unidades de la fuente. Cada curva es una parábola: su extremo tiene fórmula."""
    ejes=([],[])
    for tramo in (t for c in _contornos(texto) for t in c):
        for e in (0,1):
            v=[p[e] for p in tramo]
            ejes[e].extend((v[0],v[-1]))
            if len(v)==3 and (v[1]-v[0])*(v[2]-v[1])<0:
                t=(v[0]-v[1])/(v[0]-2*v[1]+v[2])
                ejes[e].append((1-t)**2*v[0]+2*t*(1-t)*v[1]+t*t*v[2])
    return min(ejes[0]),min(ejes[1]),max(ejes[0]),max(ejes[1])

def caras(textos,tamano,centros):
    """Caras planas de los textos en XY, cada uno con el centro de su envolvente en su punto."""
    import Part
    from FreeCAD import Vector
    k=tamano/_fuente()["unidades"];hilos=[]
    for texto,(u,w) in zip(textos,centros):
        x0,y0,x1,y1=_caja(texto);cx,cy=(x0+x1)/2,(y0+y1)/2
        for contorno in _contornos(texto):
            aristas=[]
            for tramo in contorno:
                p=[Vector(u+(x-cx)*k,w+(y-cy)*k,0) for x,y in tramo]
                if len(p)==2:aristas.append(Part.makeLine(*p))
                else:
                    curva=Part.BezierCurve();curva.setPoles(p);aristas.append(curva.toShape())
            hilos.append(Part.Wire(aristas))
    return Part.makeFace(hilos,"Part::FaceMakerBullseye")

class Rotulos:
    """Perfil de texto dentro del cuerpo. Si falta el banco, el documento conserva la forma guardada."""
    def execute(self,obj):
        forma=caras(obj.Textos,obj.Tamano.Value,[(c.x,c.y) for c in obj.Centros])
        forma.Placement=obj.Placement
        obj.Shape=forma

def crear(body,nombre,textos,tamano,centros,z):
    """Añade un perfil de texto. «tamano», «centros» y «z» son cotas con su valor y su expresión en la hoja."""
    from FreeCAD import Placement,Rotation,Vector
    if any(c.variable for punto in centros for c in punto):raise ValueError("La posición de cada texto debe ser fija.")
    obj=body.newObject("Part::Part2DObjectPython","Rotulos")
    obj.Label="Texto · "+nombre
    obj.addProperty("App::PropertyStringList","Textos","Cotas3D")
    obj.addProperty("App::PropertyVectorList","Centros","Cotas3D")
    obj.addProperty("App::PropertyLength","Tamano","Cotas3D")
    obj.Proxy=Rotulos()
    if obj.ViewObject:obj.ViewObject.Proxy=0
    obj.Textos=list(textos)
    obj.Centros=[Vector(x.n,y.n,0) for x,y in centros]
    obj.Tamano=tamano.n
    if tamano.variable:obj.setExpression("Tamano",tamano.expr)
    obj.Placement=Placement(Vector(0,0,z.n),Rotation())
    if z.variable:obj.setExpression("Placement.Base.z",z.expr)
    for p in ("Textos","Centros","Tamano"):obj.setEditorMode(p,1)
    return obj
