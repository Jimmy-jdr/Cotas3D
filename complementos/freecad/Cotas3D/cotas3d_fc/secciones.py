import FreeCAD as App
import Part,Sketcher
from .operaciones import Cota,plan,PLANOS

def construir(doc,pieza,v,existentes=()):
    from .modelo import poligono,cota
    cuerpos=[]
    for indice,(nombre,ops) in enumerate(plan(pieza,v)):
        body=existentes[indice] if existentes else doc.addObject("PartDesign::Body","Cuerpo")
        body.Label=nombre
        if not existentes:body.addProperty("App::PropertyString","PlantillaCotas3D","Cotas3D")
        body.PlantillaCotas3D=pieza
        body.setEditorMode("PlantillaCotas3D",1)
        cuerpos.append(body)
        for titulo,cortar,plano,z,altura,contorno,radio in ops:
            def dim(x):return Cota(x,v,'Parametros.')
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
            doc.recompute()
            op=body.newObject('PartDesign::Pocket' if cortar else 'PartDesign::Pad','Corte' if cortar else 'Saliente')
            op.Label=titulo;op.Profile=sk
            if cortar:op.Reversed=True
            op.setExpression("Length",dim(altura).expr)
            doc.recompute()
            if op.Shape.isNull() or 'Invalid' in op.State:raise ValueError("Fallo en "+titulo)
        if App.GuiUp:
            for obj in body.Group:obj.ViewObject.Visibility=(obj==body.Tip)
    return cuerpos
