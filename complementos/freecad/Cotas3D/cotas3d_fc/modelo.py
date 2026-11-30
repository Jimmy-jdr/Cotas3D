"""Recetas nativas para FreeCAD 1.1, en milímetros."""
import math
import FreeCAD as App
import Part
import Sketcher
from .contrato import NOMBRES, PARAM, leer, volumen, validar_cotas

V = App.Vector
C = Sketcher.Constraint

def enlace(obj, propiedad, expresion):
    obj.setExpression(propiedad, expresion)

def cota(sk, expresion, *args):
    i = sk.addConstraint(C(*args))
    enlace(sk, f"Constraints[{i}]", expresion)

def poligono(sk, vertices):
    """Cada vértice se comparte por coincidencia y tiene sus dos coordenadas definidas."""
    for i, (x, y, _, _) in enumerate(vertices):
        nx, ny = vertices[(i+1) % len(vertices)][:2]
        sk.addGeometry(Part.LineSegment(V(x,y,0), V(nx,ny,0)), False)
    for i in range(len(vertices)):
        sk.addConstraint(C("Coincident", i, 2, (i+1) % len(vertices), 1))
    for i, (x, y, ex, ey) in enumerate(vertices):
        for valor, expr, eje, axis in [(x,ex,"X",-2),(y,ey,"Y",-1)]:
            if expr is None:
                sk.addConstraint(C("PointOnObject", i, 1, axis))
            else:
                cota(sk, expr, "Distance"+eje, i, 1, valor)

def circulo(sk, diam, expr, centro=0):
    i = sk.addGeometry(Part.Circle(V(centro,centro,0), V(0,0,1), diam/2),False)
    if centro:
        for eje in ("X","Y"):
            cota(sk, "Parametros.Paso / 2", "Distance"+eje, i, 3, centro)
    else:
        sk.addConstraint(C("Coincident", i, 3, -1, 1))
    cota(sk,expr,"Diameter",i,diam)

def rectangulo(sk, v):
    if "length" in v:
        x,y=v["length"],v["width"]
        ex,ey="Parametros.Largo","Parametros.Ancho"
    else:
        x,y=v["cols"]*v["pitch"],v["rows"]*v["pitch"]
        ex,ey="Parametros.Columnas * Parametros.Paso","Parametros.Filas * Parametros.Paso"
    poligono(sk,[(0,0,None,None),(x,0,ex,None),(x,y,ex,ey),(0,y,None,ey)])

def anillo(sk,v):
    circulo(sk,v["outer"],"Parametros.DiametroExterior")
    circulo(sk,v["bore"],"Parametros.DiametroTaladro")

def hexagono(sk,v):
    a,b=v["flat"]/2,v["flat"]/math.sqrt(3)
    ex,ey="Parametros.EntreCaras / 2","Parametros.EntreCaras / sqrt(3)"
    poligono(sk,[(0,b,None,ey),(a,b/2,ex,ey+" / 2"),(a,-b/2,ex,"-"+ey+" / 2"),
                 (0,-b,None,"-"+ey),(-a,-b/2,"-"+ex,"-"+ey+" / 2"),(-a,b/2,"-"+ex,ey+" / 2")])
    circulo(sk,v["bore"],"Parametros.DiametroTaladro")

PERFILES={"viga":rectangulo,"placa":rectangulo,"arandela":anillo,"casquillo":anillo,"hex":hexagono}

def mecanizar_placa(doc,body,v):
    sk=body.newObject("Sketcher::SketchObject","Centros")
    enlace(sk,"Placement.Base.z","Parametros.Altura")
    circulo(sk,v["bore"],"Parametros.DiametroTaladro",v["pitch"]/2)
    doc.recompute()
    hole=body.newObject("PartDesign::Hole","Taladro")
    hole.Profile=sk
    hole.ThreadType=0
    hole.DepthType=1
    enlace(hole,"Diameter","Parametros.DiametroTaladro")
    if v["sink"]>v["bore"]:
        hole.HoleCutType=2
        hole.HoleCutCountersinkAngle=90
        enlace(hole,"HoleCutDiameter","Parametros.DiametroAvellanado")
    doc.recompute()
    ejes=[(axis,alias) for axis,clave,alias in [("H_Axis","cols","Columnas"),("V_Axis","rows","Filas")] if v[clave]>1]
    if not ejes:
        return hole
    multi=None
    if len(ejes)==2:
        multi=body.newObject("PartDesign::MultiTransform","Matriz")
        multi.Originals=[hole]
    patrones=[]
    for axis,alias in ejes:
        patron=body.newObject("PartDesign::LinearPattern","Patron"+alias)
        if multi is None:
            patron.Originals=[hole]
        patron.Direction=(sk,[axis])
        enlace(patron,"Occurrences","Parametros."+alias)
        enlace(patron,"Length","(Parametros."+alias+" - 1) * Parametros.Paso")
        patrones.append(patron)
    if multi:
        multi.Transformations=patrones
        body.Tip=multi
    return multi or patrones[0]

def verificar(doc,pieza,v):
    doc.recompute()
    for obj in doc.Objects:
        if "Invalid" in obj.State:
            raise ValueError("Error al recalcular "+obj.Label)
        if obj.TypeId=="Sketcher::SketchObject" and not obj.FullyConstrained:
            raise ValueError("Croquis sin definir por completo: "+obj.Label)
    shape=doc.Cuerpo.Shape
    if shape.isNull() or len(shape.Solids)!=1 or not shape.isValid():
        raise ValueError("El cuerpo debe contener un sólido válido.")
    esperado=volumen(pieza,v)
    if abs(shape.Volume-esperado)>max(.01,esperado*1e-5):
        raise ValueError("Volumen fuera de tolerancia: "+str(shape.Volume))
    if pieza in ("viga","placa"):
        w,h=(v["length"],v["width"]) if pieza=="viga" else (v["pitch"]*v["cols"],v["pitch"]*v["rows"])
        caja=(0,0,0,w,h,v["height"])
    else:
        w=v.get("flat",v.get("outer"))
        h=2*w/math.sqrt(3) if pieza=="hex" else w
        caja=(-w/2,-h/2,0,w/2,h/2,v["height"])
    b=shape.BoundBox
    if max(abs(x-y) for x,y in zip(caja,(b.XMin,b.YMin,b.ZMin,b.XMax,b.YMax,b.ZMax)))>.001:
        raise ValueError("La envolvente difiere del diseño.")
    if pieza in ("hex","arandela","casquillo"):
        cilindros=[f.Surface for f in shape.Faces if isinstance(f.Surface,Part.Cylinder)]
        for diametro in ([v["bore"]] if pieza=="hex" else [v["outer"],v["bore"]]):
            if not any(abs(2*c.Radius-diametro)<=.001 and math.hypot(c.Center.x,c.Center.y)<=.001 and abs(abs(c.Axis.z)-1)<1e-8 for c in cilindros):
                raise ValueError("El diámetro o el eje del perfil cilíndrico no coincide.")
    if pieza=="placa":
        centros=[((i+.5)*v["pitch"],(j+.5)*v["pitch"]) for i in range(int(v["cols"])) for j in range(int(v["rows"]))]
        niveles=[(0,v["bore"]),(v["height"],v["sink"])]
        if v["sink"]>v["bore"]:
            niveles.append((v["height"]-(v["sink"]-v["bore"])/2,v["bore"]))
        aros=[e.Curve for e in shape.Edges if isinstance(e.Curve,Part.Circle)]
        for x,y in centros:
            for z,d in niveles:
                if not any((a.Center-V(x,y,z)).Length<=.001 and abs(2*a.Radius-d)<=.001 for a in aros):
                    raise ValueError("Centro, diámetro o profundidad incorrectos en la placa.")
    return shape.Volume

def importar(path):
    pieza,v=leer(path)
    doc=App.newDocument("Cotas3D")
    try:
        doc.Label=NOMBRES[pieza]
        hoja=doc.addObject("Spreadsheet::Sheet","Parametros")
        for fila,(clave,valor) in enumerate(v.items(),1):
            celda="B"+str(fila)
            hoja.set("A"+str(fila),PARAM[clave])
            hoja.set(celda,str(valor)+("" if clave in ("cols","rows") else " mm"))
            hoja.setAlias(celda,PARAM[clave])
        doc.recompute()
        body=doc.addObject("PartDesign::Body","Cuerpo")
        sk=body.newObject("Sketcher::SketchObject","Perfil")
        body.addProperty("App::PropertyString","PlantillaCotas3D","Cotas3D")
        body.PlantillaCotas3D=pieza
        body.setEditorMode("PlantillaCotas3D",1)
        PERFILES[pieza](sk,v)
        doc.recompute()
        pad=body.newObject("PartDesign::Pad","Base")
        pad.Profile=sk
        enlace(pad,"Length","Parametros.Altura")
        doc.recompute()
        tip=mecanizar_placa(doc,body,v) if pieza=="placa" else pad
        body.Tip=tip
        verificar(doc,pieza,v)
        if App.GuiUp:
            for obj in body.Group:
                obj.ViewObject.Visibility=(obj==tip)
            body.ViewObject.Visibility=True
        return doc
    except Exception:
        App.closeDocument(doc.Name)
        raise

def valores_actuales(doc,pieza):
    from .contrato import SCHEMA
    doc.recompute()
    reglas=next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"]==pieza)["properties"]["values"]
    v={}
    for clave in reglas["required"]:
        dato=getattr(doc.Parametros,PARAM[clave])
        if clave in ("cols","rows"):
            v[clave]=float(dato)
        else:
            v[clave]=dato.getValueAs("mm").Value
    return validar_cotas(pieza,v)
