import adsk.core as core
import adsk.fusion as fusion
from .operaciones import Cota,plan,PLANOS

def construir(design,pieza,v):
    from .modelo import valor,vertice,poligono,punto
    cuerpos=[]
    for nombre,ops in plan(pieza,v):
        occ=design.rootComponent.occurrences.addNewComponent(core.Matrix3D.create())
        comp=occ.component;comp.name=nombre
        for titulo,cortar,plano,z,altura,contorno,radio in ops:
            def dim(x):return Cota(x,v,'')
            if plano=='REV':
                x,y=map(dim,altura)
                xz=comp.xZConstructionPlane
                posicion=comp.constructionPlanes.createInput()
                signo=xz.geometry.normal.y
                posicion.setByOffset(xz,valor(('' if signo>0 else '-')+'('+y.expr+')'))
                sk=comp.sketches.add(comp.constructionPlanes.add(posicion))
                def pt(a,b):
                    wp=core.Point3D.create((a.n+x.n)/10,y.n/10,b.n/10)
                    s=sk.modelToSketchSpace(wp)
                    return (s.x*10,s.y*10,'('+a.expr+' + '+x.expr+')',b.expr)
                poligono(sk,[pt(dim(a),dim(b)) for a,b in contorno])
                # Un eje de construcción aparte evita reutilizar aristas generadas.
                pa=vertice(sk,*pt(dim(0),dim(-2))[:3],'2 mm')
                pb=vertice(sk,*pt(dim(0),dim(-4))[:3],'4 mm')
                eje=sk.sketchCurves.sketchLines.addByTwoPoints(pa,pb)
                eje.isConstruction=True
                if not sk.isFullyConstrained or sk.profiles.count!=1:raise ValueError('Sección de revolución sin definir.')
                rev=comp.features.revolveFeatures
                inp=rev.createInput(sk.profiles.item(0),eje,fusion.FeatureOperations.NewBodyFeatureOperation)
                inp.setAngleExtent(False,valor('360 deg'))
                rev.add(inp).name=titulo
                continue
            base={'XY':comp.xYConstructionPlane,'XZ':comp.xZConstructionPlane,'YZ':comp.yZConstructionPlane}[plano]
            u,w,n=PLANOS[plano]
            normal=base.geometry.normal
            signo=sum(a*b for a,b in zip(n,normal.asArray()))
            inicio=dim(z)
            if inicio.variable or inicio.n:
                config=comp.constructionPlanes.createInput()
                config.setByOffset(base,valor(('' if signo>0 else '-')+'('+inicio.expr+')'))
                base=comp.constructionPlanes.add(config)
            sk=comp.sketches.add(base);sk.name='Perfil · '+titulo
            puntos=[]
            for ex,ey in contorno:
                x,y=dim(ex),dim(ey)
                wp=core.Point3D.create(*[(x.n*a+y.n*b+inicio.n*c)/10 for a,b,c in zip(u,w,n)])
                sp=sk.modelToSketchSpace(wp)
                # Magnitudes de las cotas horizontales y verticales, según los ejes efectivos del plano.
                ux=sk.xDirection.asArray()
                pares=(x,y) if abs(sum(a*b for a,b in zip(ux,u)))>.9 else (y,x)
                expr=[('-('+q.expr+')' if q.n<0 else q.expr) for q in pares]
                puntos.append((10*sp.x,10*sp.y,*expr))
            if radio is None:poligono(sk,puntos)
            else:
                r=dim(radio)
                centro=vertice(sk,*puntos[0])
                circulo=sk.sketchCurves.sketchCircles.addByCenterRadius(centro,r.n/10)
                sk.sketchDimensions.addRadialDimension(circulo,punto(puntos[0][0]+r.n,puntos[0][1]+r.n)).parameter.expression=r.expr
            if not sk.isFullyConstrained or sk.profiles.count!=1:raise ValueError('Perfil sin definir: '+titulo)
            op=fusion.FeatureOperations
            modo=op.CutFeatureOperation if cortar else (op.JoinFeatureOperation if comp.bRepBodies.count else op.NewBodyFeatureOperation)
            extr=comp.features.extrudeFeatures
            spec=extr.createInput(sk.profiles.item(0),modo)
            direct=fusion.ExtentDirections
            spec.setOneSideExtent(fusion.DistanceExtentDefinition.create(valor(dim(altura).expr)),direct.PositiveExtentDirection if signo>0 else direct.NegativeExtentDirection)
            feat=extr.add(spec);feat.name=titulo
        if comp.bRepBodies.count!=1 or not comp.bRepBodies.item(0).isSolid:raise ValueError("Sólido inválido: "+nombre)
        cuerpos.append(comp.bRepBodies.item(0))
    return cuerpos
