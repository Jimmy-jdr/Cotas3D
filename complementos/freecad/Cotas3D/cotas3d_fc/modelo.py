"""Recetas nativas para FreeCAD 1.1, en milímetros."""
from .medicion import envolvente, valida
from .operaciones import AMPLIADAS, contrastar
import json
import math
from pathlib import Path
import FreeCAD as App
import Part
import Sketcher
from . import ventilacion
from .contrato import GRADOS, NOMBRES, PARAM, leer, volumen, validar_cotas, intervalos, contornos_puente

V = App.Vector
C = Sketcher.Constraint

def enlace(obj, propiedad, expresion):
    obj.setExpression(propiedad, expresion)

def cota(sk, expresion, *args):
    i = sk.addConstraint(C(*args))
    enlace(sk, f"Constraints[{i}]", expresion)

def poligono(sk, vertices):
    """Cada vértice se comparte por coincidencia y tiene sus dos coordenadas definidas."""
    offset=sk.GeometryCount
    for i, (x, y, _, _) in enumerate(vertices):
        nx, ny = vertices[(i+1) % len(vertices)][:2]
        sk.addGeometry(Part.LineSegment(V(x,y,0), V(nx,ny,0)), False)
    for i in range(len(vertices)):
        sk.addConstraint(C("Coincident", offset+i, 2, offset+(i+1) % len(vertices), 1))
    for i, (x, y, ex, ey) in enumerate(vertices):
        i+=offset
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

def abrazadera(sk,v):
    diam=v["tube"]+2*v["gap"]
    circulo(sk,diam+2*v["wall"],"Parametros.DiametroTubo + 2 * Parametros.Holgura + 2 * Parametros.Pared")
    circulo(sk,diam,"Parametros.DiametroTubo + 2 * Parametros.Holgura")

def puente(sk,v):
    import re
    # Placement se asigna de una vez para que la rotación llegue al documento.
    sk.Placement=App.Placement(V(0,0,0),App.Rotation(V(1,0,0),90))
    def exp(s):
        return re.sub(r"Angulo|Altura|Luz",lambda m:"Parametros."+m.group(),s) if s else None
    for contorno in contornos_puente(v):
        poligono(sk,[(x,y,exp(ex),exp(ey)) for x,y,ex,ey in contorno])

def anillo(sk,v):
    circulo(sk,v["outer"],"Parametros.DiametroExterior")
    circulo(sk,v["bore"],"Parametros.DiametroTaladro")

def hexagono(sk,v):
    a,b=v["flat"]/2,v["flat"]/math.sqrt(3)
    ex,ey="Parametros.EntreCaras / 2","Parametros.EntreCaras / sqrt(3)"
    poligono(sk,[(0,b,None,ey),(a,b/2,ex,ey+" / 2"),(a,-b/2,ex,"-"+ey+" / 2"),
                 (0,-b,None,"-"+ey),(-a,-b/2,"-"+ex,"-"+ey+" / 2"),(-a,b/2,"-"+ex,ey+" / 2")])
    circulo(sk,v["bore"],"Parametros.DiametroTaladro")

PERFILES={"puente":puente,"abrazadera":abrazadera,"organizador":rectangulo,"viga":rectangulo,"placa":rectangulo,"arandela":anillo,"casquillo":anillo,"hex":hexagono}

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
    if hasattr(doc.Cuerpo,"Hoja"):
        from .regenerador import verificar as verificar_modelo
        return verificar_modelo(doc.Cuerpo.Shape,pieza,v)["volumen_mm3"]
    # Lo que añade el alumno no entra en esta comprobación; receta.completar informa de ello.
    from . import receta
    for obj in receta.vigiladas(doc):
        if "Invalid" in obj.State:
            raise ValueError("Error al recalcular "+obj.Label)
        if obj.TypeId=="Sketcher::SketchObject" and not obj.FullyConstrained and pieza!="libre":
            raise ValueError("Croquis sin definir por completo: "+obj.Label)
    if pieza=="libre":
        from . import libre
        shape=receta.forma(doc,doc.Cuerpo)
        if shape.isNull() or not valida(shape) or not shape.Solids:raise ValueError("El cuerpo debe contener un sólido válido.")
        libre.cambios_de_forma(doc,v,shape)
        return shape.Volume
    if pieza in AMPLIADAS:
        medidas=[]
        for body in receta.cuerpos(doc):
            shape=receta.forma(doc,body)
            if shape.isNull() or not valida(shape) or len(shape.Solids)!=1:
                raise ValueError("Sólido incorrecto en "+body.Label)
            b=envolvente(shape)
            medidas.append((shape.Volume,(b.XMin,b.YMin,b.ZMin,b.XMax,b.YMax,b.ZMax)))
        contrastar(pieza,v,medidas)
        from cotas3d_catalogo import NATIVAS
        if pieza in NATIVAS:
            # Sin Node.js, la referencia es la misma receta ejecutada con sólidos de OpenCascade.
            from .operaciones import ejecutar_plan
            for (vol,caja),(nombre,ref_vol,ref_caja) in zip(medidas,ejecutar_plan(pieza,v)):
                if abs(vol-ref_vol)>max(.01,ref_vol*1e-5) or max(abs(x-y) for x,y in zip(caja,ref_caja))>.001:
                    raise ValueError("Medidas fuera de tolerancia en "+nombre)
        return sum(m[0] for m in medidas)
    shape=receta.forma(doc,doc.Cuerpo)
    if shape.isNull() or len(shape.Solids)!=1 or not valida(shape):
        raise ValueError("El cuerpo debe contener un sólido válido.")
    esperado=volumen(pieza,v)
    if abs(shape.Volume-esperado)>max(.01,esperado*1e-5):
        raise ValueError("Volumen fuera de tolerancia: "+str(shape.Volume))
    if pieza in ("viga","placa","organizador"):
        w,h=(v["length"],v["width"]) if pieza in ("viga","organizador") else (v["pitch"]*v["cols"],v["pitch"]*v["rows"])
        caja=(0,0,0,w,h,v["height"])
    elif pieza=="puente":
        caja=(-v["height"]*math.tan(math.radians(v["angle"])),-10,0,v["span"]+8,0,v["height"]+4)
    elif pieza=="abrazadera":
        r=v["tube"]/2+v["gap"]
        R=r+v["wall"]
        caja=(-R,-R,0,R,math.sqrt(R*R-(.55*r)**2),v["width"])
    else:
        w=v.get("flat",v.get("outer"))
        h=2*w/math.sqrt(3) if pieza=="hex" else w
        caja=(-w/2,-h/2,0,w/2,h/2,v["height"])
    b=envolvente(shape)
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

def vaciar_organizador(doc,body,v,base):
    tip=base
    import re
    def expresion(texto):
        return re.sub(r"Largo|Ancho|Pared",lambda m:"Parametros."+m.group(),texto)
    for x0,x1,ex0,ex1 in intervalos(v,"length","cols"):
        for y0,y1,ey0,ey1 in intervalos(v,"width","rows"):
            perfil=body.newObject("Sketcher::SketchObject","Compartimento")
            enlace(perfil,"Placement.Base.z","Parametros.Altura")
            poligono(perfil,[(x,y,expresion(ex),expresion(ey)) for x,y,ex,ey in [
                (x0,y0,ex0,ey0),(x1,y0,ex1,ey0),(x1,y1,ex1,ey1),(x0,y1,ex0,ey1)]])
            doc.recompute()
            tip=body.newObject("PartDesign::Pocket","Vaciado")
            tip.Profile=perfil
            enlace(tip,"Length","Parametros.Altura - Parametros.Pared")
            doc.recompute()
    return tip

# FreeCAD puede procesar temporizadores de Qt mientras recalcula la geometría.
documentos_en_construccion = set()

def importar(path,compartida=False):
    doc=_importar(path)
    from .impresion import anotar
    anotar(doc,json.loads(Path(path).read_text(encoding="utf-8-sig")))
    return doc

def _importar(path):
    pieza,v=leer(path)
    doc=App.newDocument("Cotas3D")
    nombre = doc.Name
    documentos_en_construccion.add(nombre)
    try:
        doc.Label=NOMBRES[pieza]
        hoja=doc.addObject("Spreadsheet::Sheet","Parametros")
        if pieza=="libre":
            from . import libre
            libre.crear_hoja(hoja,v)
            doc.recompute()
            libre.construir(doc,v)
            verificar(doc,pieza,v)
            return doc
        for fila,(clave,valor) in enumerate(v.items(),1):
            celda="B"+str(fila)
            if isinstance(valor,str):
                hoja.set("A"+str(fila),clave+" (opción de importación)")
                hoja.set(celda,"'"+valor)
                hoja.setAlias(celda,"Opcion"+clave)
                continue
            hoja.set("A"+str(fila),PARAM[clave])
            # Con «=» delante: sin él, la hoja toma una cota negativa por texto.
            hoja.set(celda,"="+str(valor)+("" if clave in ("cols","rows","teeth","mate","count") else (" deg" if clave in GRADOS else " mm")))
            hoja.setAlias(celda,PARAM[clave])
        doc.recompute()
        if pieza in AMPLIADAS:
            from .secciones import construir
            construir(doc,pieza,v)
            verificar(doc,pieza,v)
            return doc
        body=doc.addObject("PartDesign::Body","Cuerpo")
        sk=body.newObject("Sketcher::SketchObject","Perfil")
        body.addProperty("App::PropertyString","PlantillaCotas3D","Cotas3D")
        body.PlantillaCotas3D=pieza
        body.setEditorMode("PlantillaCotas3D",1)
        PERFILES[pieza](sk,v)
        doc.recompute()
        pad=body.newObject("PartDesign::Pad","Base")
        pad.Profile=sk
        enlace(pad,"Length","Parametros.Ancho" if pieza=="abrazadera" else ("10 mm" if pieza=="puente" else "Parametros.Altura"))
        doc.recompute()
        tip=mecanizar_placa(doc,body,v) if pieza=="placa" else pad
        if pieza=="abrazadera":
            radio=v["tube"]/2+v["gap"]
            a=.55*radio
            alto=radio+v["wall"]+1
            r="(Parametros.DiametroTubo / 2 + Parametros.Holgura)"
            ex="0.55 * "+r
            ey=r+" + Parametros.Pared + 1 mm"
            perfil=body.newObject("Sketcher::SketchObject","Boca")
            enlace(perfil,"Placement.Base.z","Parametros.Ancho")
            poligono(perfil,[(-a,0,"-"+ex,None),(a,0,ex,None),(a,alto,ex,ey),(-a,alto,"-"+ex,ey)])
            doc.recompute()
            tip=body.newObject("PartDesign::Pocket","Abertura")
            tip.Profile=perfil
            enlace(tip,"Length","Parametros.Ancho")
            doc.recompute()
        if pieza=="organizador":
            tip=vaciar_organizador(doc,body,v,pad)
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
    finally:
        documentos_en_construccion.discard(nombre)

def valores_actuales(doc,pieza,recalcular=True):
    from .contrato import SCHEMA
    if recalcular:doc.recompute()
    if pieza=="libre":
        from .libre import leer_hoja,segun_arbol
        return segun_arbol(doc,leer_hoja(doc.Parametros))
    reglas=next(r for r in SCHEMA["oneOf"] if r["properties"]["id"]["const"]==pieza)["properties"]["values"]
    v={}
    for clave in reglas["properties"]:
        # Los documentos anteriores no tienen en su hoja las cotas que se han añadido después.
        if clave not in reglas["required"] and not doc.Parametros.getCellFromAlias(PARAM.get(clave,"Opcion"+clave)):continue
        if clave not in PARAM:
            v[clave]=getattr(doc.Parametros,"Opcion"+clave,"") if clave=="mark" else getattr(doc.Parametros,"Opcion"+clave)
            continue
        dato=getattr(doc.Parametros,PARAM[clave])
        if clave in ("cols","rows","teeth","mate","count"):
            v[clave]=float(dato)
        else:
            v[clave]=dato.getValueAs("deg" if clave in GRADOS else "mm").Value
    datos=validar_cotas(pieza,v)
    if pieza=="carcasa":
        datos["Distribucion"]=doc.Parametros.OpcionDistribucion
        ventilacion.comprobar(pieza,datos)
    return datos
