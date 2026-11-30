"""Geometría nativa Fusion. Las coordenadas de arranque están en cm; las cotas, en mm."""
import math
import adsk.core as core
import adsk.fusion as fusion
from .contrato import NOMBRES, PARAM, volumen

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

def extrusion(comp,sk,op,nombre):
    if not sk.isFullyConstrained or sk.profiles.count!=1:
        raise ValueError('Revisa las restricciones y el perfil de '+sk.name+'.')
    features=comp.features.extrudeFeatures
    spec=features.createInput(sk.profiles.item(0),op)
    spec.setOneSideExtent(fusion.DistanceExtentDefinition.create(valor('Altura')),positivo)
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
        occ=design.rootComponent.occurrences.addNewComponent(core.Matrix3D.create())
        root=occ.component
        root.name=NOMBRES[pieza]
        for key,n in v.items():
            count=key in ('cols','rows')
            if count and n==1 or key=='sink' and n==v['bore']: continue
            unit='' if count else 'mm'
            design.userParameters.add(PARAM[key],valor(f'{n} {unit}'.strip()),unit,'Cotas3D · '+key)
        sk=root.sketches.add(root.xYConstructionPlane)
        sk.name='Perfil de '+NOMBRES[pieza]
        if pieza in ('viga','placa'):
            if pieza=='viga': w,h,ex,ey=v['length'],v['width'],'Largo','Ancho'
            else:
                w,h=v['cols']*v['pitch'],v['rows']*v['pitch']
                ex='Columnas * Paso' if v['cols']>1 else 'Paso'
                ey='Filas * Paso' if v['rows']>1 else 'Paso'
            poligono(sk,[(0,0,None,None),(w,0,ex,None),(w,h,ex,ey),(0,h,None,ey)])
        elif pieza=='hex':
            a=v['flat']/2
            b=v['flat']/math.sqrt(3)
            ex='EntreCaras / 2'
            ey='EntreCaras / sqrt(3)'
            poligono(sk,[(0,b,None,ey),(a,b/2,ex,ey+' / 2'),(a,-b/2,ex,ey+' / 2'),
                         (0,-b,None,ey),(-a,-b/2,ex,ey+' / 2'),(-a,b/2,ex,ey+' / 2')])
        else: circulo(sk,v['outer'],'DiametroExterior')
        op=fusion.FeatureOperations
        extrusion(root,sk,op.NewBodyFeatureOperation,'Base')
        if pieza=='placa': agujeros(root,v)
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
        elif pieza=='viga': width,depth=v['length'],v['width']
        elif pieza=='hex': width,depth=v['flat'],2*v['flat']/math.sqrt(3)
        else: width=depth=v['outer']
        centered=pieza in ('hex','arandela','casquillo')
        x0,y0=(-width/2,-depth/2) if centered else (0,0)
        for pt,expected in [(bounds.minPoint,(x0,y0,0)),(bounds.maxPoint,(x0+width,y0+depth,v['height']))]:
            if any(abs(coord*10-target)>.001 for coord,target in zip((pt.x,pt.y,pt.z),expected)):
                raise ValueError('La posición o la envolvente de la pieza difiere de Cotas3D.')
        app.activeViewport.fit()
        return doc
    except Exception:
        doc.close(False)
        raise
