import FreeCAD as App
import Part,Sketcher
from .operaciones import Cota,plan_local,PLANOS

def construir(doc,pieza,v):
    cuerpos=[]
    for nombre,ops,origen in plan_local(pieza,v):
        body=nuevo_cuerpo(doc,pieza,nombre)
        situar_cuerpo(body,origen,v)
        construir_cuerpo(doc,v,ops,body)
        cuerpos.append(body)
    return cuerpos

def nuevo_cuerpo(doc,pieza,nombre):
    body=doc.addObject("PartDesign::Body","Cuerpo")
    body.Label=nombre
    body.addProperty("App::PropertyString","PlantillaCotas3D","Cotas3D")
    body.PlantillaCotas3D=pieza
    body.setEditorMode("PlantillaCotas3D",1)
    return body

def situar_cuerpo(body,origen,v):
    """Coloca el cuerpo en la placa de impresión con la hoja. Sus operaciones se dibujan respecto a este origen."""
    if origen==('0','0') and not hasattr(body,"OrigenX"):return
    for eje,texto in zip("XY",origen):
        nombre="Origen"+eje
        if not hasattr(body,nombre):
            body.addProperty("App::PropertyDistance",nombre,"Cotas3D")
            body.setEditorMode(nombre,1)
        expresion=Cota(texto,v,'Parametros.').expr
        body.setExpression(nombre,expresion)
        body.setExpression("Placement.Base."+eje.lower(),expresion)

def construir_cuerpo(doc,v,ops,body):
    """Añade a un cuerpo vacío las operaciones de la receta. Devuelve la última."""
    from .modelo import poligono,cota
    from .perfiles import crear
    # Los perfiles calculados van primero: el texto del llavero da las medidas de su placa.
    calculados={i:crear(body,op[0],*op[6],v) for i,op in enumerate(ops) if op[2].startswith('CAL')}
    if calculados:doc.recompute()
    for i,(titulo,cortar,plano,z,altura,contorno,radio) in enumerate(ops):
        def dim(x):return Cota(x,v,'Parametros.')
        if plano.startswith('CAL'):
            sk=calculados[i]
            centro=[dim(e) for e in (*contorno[0],z)]
            if plano=='CALXZ':
                sk.Placement.Rotation=App.Rotation(*(App.Vector(*vec) for vec in PLANOS['XZ']),'ZXY')
                centro=[centro[0],dim('-('+str(z)+')'),centro[1]]
            sk.Placement.Base=App.Vector(*(c.n for c in centro))
            for eje,c in zip('xyz',centro):
                if c.variable:sk.setExpression('Placement.Base.'+eje,c.expr)
            extruir(doc,body,titulo,cortar,sk,dim(altura))
            continue
        sk=body.newObject('Sketcher::SketchObject','Perfil')
        sk.Label='Perfil · '+titulo
        if plano=='REV':
            x,y=map(dim,altura)
            sk.Placement=App.Placement(App.Vector(x.n,y.n,0),App.Rotation(App.Vector(1,0,0),90))
            sk.setExpression('Placement.Base.x',x.expr)
            sk.setExpression('Placement.Base.y',y.expr)
            pts=[(dim(a),dim(b)) for a,b in contorno]
            poligono(sk,[(a.n,b.n,a.expr if a.n else None,b.expr if b.n else None) for a,b in pts])
            doc.recompute()
            op=body.newObject('PartDesign::Revolution','Revolucion')
            op.Label=titulo;op.Profile=sk;op.ReferenceAxis=(sk,['V_Axis']);op.Angle=360
            doc.recompute()
            if op.Shape.isNull():raise ValueError("Revolución vacía.")
            continue
        u,w,n=[App.Vector(*vec) for vec in PLANOS[plano]]
        base=dim(z)
        sk.Placement=App.Placement(n*base.n,App.Rotation(u,w,n,'ZXY'))
        if base.variable:
            eje,signo={'XY':('z',1),'XZ':('y',-1),'YZ':('x',1)}[plano]
            sk.setExpression('Placement.Base.'+eje,('' if signo==1 else '-')+'('+base.expr+')')
        pts=[(dim(x),dim(y)) for x,y in contorno]
        if radio is None:
            poligono(sk,[(x.n,y.n,x.expr if x.n else None,y.expr if y.n else None) for x,y in pts])
        else:
            x,y=pts[0];r=dim(radio)
            i=sk.addGeometry(Part.Circle(App.Vector(x.n,y.n,0),App.Vector(0,0,1),r.n),False)
            for q,eje,axis in [(x,'X',-2),(y,'Y',-1)]:
                if q.n:cota(sk,q.expr,'Distance'+eje,i,3,q.n)
                else:sk.addConstraint(Sketcher.Constraint('PointOnObject',i,3,axis))
            cota(sk,r.expr,'Radius',i,r.n)
        extruir(doc,body,titulo,cortar,sk,dim(altura))
    if App.GuiUp:
        for obj in body.Group:obj.ViewObject.Visibility=(obj==body.Tip)
    return body.Tip

def extruir(doc,body,titulo,cortar,perfil,altura):
    doc.recompute()
    op=body.newObject('PartDesign::Pocket' if cortar else 'PartDesign::Pad','Corte' if cortar else 'Saliente')
    op.Label=titulo;op.Profile=perfil
    if cortar:op.Reversed=True
    op.setExpression("Length",altura.expr)
    doc.recompute()
    if op.Shape.isNull() or 'Invalid' in op.State:raise ValueError("Fallo en "+titulo)
