"""Geometría nativa Fusion. Las coordenadas de arranque están en cm; las cotas, en mm."""
from .operaciones import AMPLIADAS, contrastar
import math
import adsk.core as core
import adsk.fusion as fusion
from .contrato import NOMBRES, PARAM, volumen, intervalos, contornos_puente

valor=core.ValueInput.createByString
positivo=fusion.ExtentDirections.PositiveExtentDirection
def punto(x,y):
    return core.Point3D.create(x/10,y/10,0)

def vertice(sk,x,y,ex,ey):
    origen=sk.originPoint
    if x==0 and y==0: return origen
    pt=sk.sketchPoints.add(punto(x,y))
    dim=sk.sketchDimensions
    orient=fusion.DimensionOrientations
    if x==0:
        sk.geometricConstraints.addVerticalPoints(origen,pt)
    else:
        dim.addDistanceDimension(origen,pt,orient.HorizontalDimensionOrientation,punto(x/2,y+3)).parameter.expression=ex
    if y==0:
        sk.geometricConstraints.addHorizontalPoints(origen,pt)
    else:
        dim.addDistanceDimension(origen,pt,orient.VerticalDimensionOrientation,punto(x+3,y/2)).parameter.expression=ey
    return pt

def poligono(sk,puntos):
    vertices=[vertice(sk,*p) for p in puntos]
    for a,b in zip(vertices,vertices[1:]+vertices[:1]):
        sk.sketchCurves.sketchLines.addByTwoPoints(a,b)

def circulo(sk,diametro,expresion):
    c=sk.sketchCurves.sketchCircles.addByCenterRadius(sk.originPoint,diametro/20)
    sk.sketchDimensions.addDiameterDimension(c,punto(diametro*.6,diametro*.3)).parameter.expression=expresion

def extrusion(comp,sk,op,nombre,longitud="Altura",sentido=positivo):
    if not sk.isFullyConstrained or sk.profiles.count!=1:
        raise ValueError('Revisa las restricciones y el perfil de '+sk.name+'.')
    features=comp.features.extrudeFeatures
    spec=features.createInput(sk.profiles.item(0),op)
    spec.setOneSideExtent(fusion.DistanceExtentDefinition.create(valor(longitud)),sentido)
    result=features.add(spec)
    result.name=nombre
    return result

def agujeros(comp,v):
    planes=comp.constructionPlanes
    spec=planes.createInput()
    spec.setByOffset(comp.xYConstructionPlane,valor('Altura'))
    plane=planes.add(spec)
    plane.name='Plano superior de taladrado'
    sk=comp.sketches.add(plane)
    sk.name='Centro del primer taladro'
    pt=vertice(sk,v['pitch']/2,v['pitch']/2,'Paso / 2','Paso / 2')
    if not sk.isFullyConstrained: raise ValueError('Centro de taladro sin definir.')
    holes=comp.features.holeFeatures
    if v['bore']==v['sink']:
        spec=holes.createSimpleInput(valor('DiametroTaladro'))
    else:
        spec=holes.createCountersinkInput(valor('DiametroTaladro'),valor('DiametroAvellanado'),valor('90 deg'))
    spec.setPositionBySketchPoint(pt)
    spec.setAllExtent(positivo)
    hole=holes.add(spec)
    hole.name='Taladro inicial'
    dirs=[(comp.xConstructionAxis,'Columnas',v['cols']),(comp.yConstructionAxis,'Filas',v['rows'])]
    dirs=[d for d in dirs if d[2]>1]
    if dirs:
        entities=core.ObjectCollection.create()
        entities.add(hole)
        patterns=comp.features.rectangularPatternFeatures
        axis,n,_=dirs[0]
        spec=patterns.createInput(entities,axis,valor(n),valor('Paso'),fusion.PatternDistanceType.SpacingPatternDistanceType)
        if len(dirs)==2:
            axis,n,_=dirs[1]
            spec.setDirectionTwo(axis,valor(n),valor('Paso'))
        patterns.add(spec).name='Matriz de taladros'

def construir(app,pieza,v):
    doc=app.documents.add(core.DocumentTypes.FusionDesignDocumentType)
    try:
        design=fusion.Design.cast(doc.products.itemByProductType('DesignProductType'))
        design.designType=fusion.DesignTypes.ParametricDesignType
        for key,n in v.items():
            if isinstance(n,str): continue
            count=key in ('cols','rows','teeth','mate','count')
            if pieza=='organizador' and count: continue
            if count and n==1 or key=='sink' and n==v['bore']: continue
            unit='' if count else ('deg' if key=='angle' else 'mm')
            design.userParameters.add(PARAM[key],valor(f'{n} {unit}'.strip()),unit,'Cotas3D · '+key)
        if pieza in AMPLIADAS:
            from .secciones import construir as construir_secciones
            cuerpos=construir_secciones(design,pieza,v)
            design.computeAll()
            comprobar_secciones(design,pieza,v)
            app.activeViewport.fit()
            return doc
        occ=design.rootComponent.occurrences.addNewComponent(core.Matrix3D.create())
        root=occ.component
        root.name=NOMBRES[pieza]
        sk=root.sketches.add(root.xZConstructionPlane if pieza=='puente' else root.xYConstructionPlane)
        sk.name='Perfil de '+NOMBRES[pieza]
        if pieza in ('viga','placa','organizador'):
            if pieza in ('viga','organizador'): w,h,ex,ey=v['length'],v['width'],'Largo','Ancho'
            else:
                w,h=v['cols']*v['pitch'],v['rows']*v['pitch']
                ex='Columnas * Paso' if v['cols']>1 else 'Paso'
                ey='Filas * Paso' if v['rows']>1 else 'Paso'
            poligono(sk,[(0,0,None,None),(w,0,ex,None),(w,h,ex,ey),(0,h,None,ey)])
        elif pieza=='puente':
            # Convertir coordenadas mundiales X,Z a los ejes efectivos del croquis.
            def ubicar(contorno,sk):
                puntos=[]
                for x,z,ex,ez in contorno:
                    p=sk.modelToSketchSpace(core.Point3D.create(x/10,0,z/10))
                    puntos.append((10*p.x,10*p.y,'-('+ex+')' if x<0 else ex,ez))
                poligono(sk,puntos)
            contornos=contornos_puente(v)
            ubicar(contornos[0],sk)
        elif pieza=='hex':
            a=v['flat']/2
            b=v['flat']/math.sqrt(3)
            ex='EntreCaras / 2'
            ey='EntreCaras / sqrt(3)'
            poligono(sk,[(0,b,None,ey),(a,b/2,ex,ey+' / 2'),(a,-b/2,ex,ey+' / 2'),
                         (0,-b,None,ey),(-a,-b/2,ex,ey+' / 2'),(-a,b/2,ex,ey+' / 2')])
        elif pieza=='abrazadera': circulo(sk,v['tube']+2*(v['gap']+v['wall']),'DiametroTubo + 2 * (Holgura + Pared)')
        else: circulo(sk,v['outer'],'DiametroExterior')
        op=fusion.FeatureOperations
        sentido=positivo
        if pieza=='puente' and sk.xDirection.crossProduct(sk.yDirection).y>0:
            sentido=fusion.ExtentDirections.NegativeExtentDirection
        extrusion(root,sk,op.NewBodyFeatureOperation,'Base','Ancho' if pieza=='abrazadera' else ('10 mm' if pieza=='puente' else 'Altura'),sentido)
        if pieza=='puente':
            calado=root.sketches.add(root.xZConstructionPlane)
            ubicar(contornos[1],calado)
            extrusion(root,calado,op.CutFeatureOperation,'Luz libre','10 mm',sentido)
        if pieza=='abrazadera':
            r=v['tube']/2+v['gap']
            expr='(DiametroTubo / 2 + Holgura)'
            interior=root.sketches.add(root.xYConstructionPlane)
            circulo(interior,2*r,'DiametroTubo + 2 * Holgura')
            extrusion(root,interior,op.CutFeatureOperation,'Alojamiento','Ancho')
            boca=root.sketches.add(root.xYConstructionPlane)
            a=.55*r
            b=r+v['wall']+1
            ex='0.55 * '+expr
            ey=expr+' + Pared + 1 mm'
            poligono(boca,[(-a,0,ex,None),(a,0,ex,None),(a,b,ex,ey),(-a,b,ex,ey)])
            extrusion(root,boca,op.CutFeatureOperation,'Abertura','Ancho')
        if pieza=='organizador':
            plane_input=root.constructionPlanes.createInput()
            plane_input.setByOffset(root.xYConstructionPlane,valor('Altura'))
            top=root.constructionPlanes.add(plane_input)
            top.name='Parte superior'
            for x0,x1,ex0,ex1 in intervalos(v,'length','cols'):
                for y0,y1,ey0,ey1 in intervalos(v,'width','rows'):
                    hueco=root.sketches.add(top)
                    poligono(hueco,[(x0,y0,ex0,ey0),(x1,y0,ex1,ey0),(x1,y1,ex1,ey1),(x0,y1,ex0,ey1)])
                    if not hueco.isFullyConstrained or hueco.profiles.count!=1:
                        raise ValueError('Perfil del compartimento sin definir.')
                    cortes=root.features.extrudeFeatures
                    corte=cortes.createInput(hueco.profiles.item(0),op.CutFeatureOperation)
                    corte.setOneSideExtent(fusion.DistanceExtentDefinition.create(valor('Altura - Pared')),fusion.ExtentDirections.NegativeExtentDirection)
                    cortes.add(corte).name='Vaciar compartimento'
        elif pieza=='placa': agujeros(root,v)
        elif 'bore' in v:
            corte=root.sketches.add(root.xYConstructionPlane)
            corte.name='Perfil del taladro central'
            circulo(corte,v['bore'],'DiametroTaladro')
            extrusion(root,corte,op.CutFeatureOperation,'Taladro pasante')
        design.computeAll()
        if root.bRepBodies.count!=1 or not root.bRepBodies.item(0).isSolid:
            raise ValueError('La pieza debe contener un único sólido cerrado.')
        for i in range(design.timeline.count):
            entity=design.timeline.item(i).entity
            if hasattr(entity,'healthState') and entity.healthState in (
                fusion.FeatureHealthStates.ErrorFeatureHealthState,fusion.FeatureHealthStates.WarningFeatureHealthState):
                raise ValueError('Error de regeneración en '+entity.name+'.')
        body=root.bRepBodies.item(0)
        props=body.getPhysicalProperties(fusion.CalculationAccuracy.VeryHighCalculationAccuracy)
        esperado=volumen(pieza,v)
        if abs(props.volume*1000-esperado)>max(.01,esperado*.0001):
            raise ValueError('El volumen de Fusion difiere de la referencia geométrica.')
        bounds=body.preciseBoundingBox
        if pieza=='placa':
            width,depth=v['cols']*v['pitch'],v['rows']*v['pitch']
        elif pieza in ('viga','organizador'): width,depth=v['length'],v['width']
        elif pieza=='hex': width,depth=v['flat'],2*v['flat']/math.sqrt(3)
        elif pieza=='puente':
            avance=v['height']*math.tan(math.radians(v['angle']))
            width,depth=v['span']+8+avance,10
        elif pieza=='abrazadera': width=2*(r+v['wall']);depth=width/2+math.sqrt((width/2)**2-a*a)
        else: width=depth=v['outer']
        centered=pieza in ('hex','arandela','casquillo')
        x0,y0=(-width/2,-depth/2) if centered else (0,0)
        if pieza=='puente': x0,y0=-avance,-10
        if pieza=='abrazadera': x0=y0=-width/2
        for pt,expected in [(bounds.minPoint,(x0,y0,0)),(bounds.maxPoint,(x0+width,y0+depth,v['width'] if pieza=='abrazadera' else (v['height']+4 if pieza=='puente' else v['height'])))]:
            if any(abs(coord*10-target)>.001 for coord,target in zip((pt.x,pt.y,pt.z),expected)):
                raise ValueError('La posición o la envolvente de la pieza difiere de Cotas3D.')
        app.activeViewport.fit()
        return doc
    except Exception:
        doc.close(False)
        raise

def comprobar_secciones(design,pieza,v):
    medidas=[]
    for occ in design.rootComponent.occurrences:
        comp=occ.component
        if not all(s.isFullyConstrained for s in comp.sketches):
            raise ValueError("Boceto sin definir en "+comp.name)
        if comp.bRepBodies.count!=1 or not comp.bRepBodies.item(0).isSolid:
            raise ValueError("Cuerpo incorrecto en "+comp.name)
        b=comp.bRepBodies.item(0);caja=b.preciseBoundingBox
        volumen=b.getPhysicalProperties(fusion.CalculationAccuracy.VeryHighCalculationAccuracy).volume*1000
        medidas.append((volumen,[10*q for pt in (caja.minPoint,caja.maxPoint) for q in pt.asArray()]))
    for i in range(design.timeline.count):
        feat=design.timeline.item(i).entity
        if hasattr(feat,"healthState") and feat.healthState in (fusion.FeatureHealthStates.WarningFeatureHealthState,fusion.FeatureHealthStates.ErrorFeatureHealthState):
            raise ValueError("Revisa la operación "+feat.name)
    contrastar(pieza,v,medidas)
    return medidas
