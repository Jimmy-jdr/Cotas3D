"""Separa la receta de Cotas3D de lo que el alumno añade en FreeCAD.

La receta son las operaciones que crea el banco y que gobiernan las cotas de la hoja Parametros. Taller y Claude
comprueban la receta; las operaciones propias se conservan y cuentan en las medidas finales de la pieza."""
import json
import re
from .medicion import envolvente, valida

# Nombres internos que usa el banco. Solo hacen falta en documentos sin registro (creados con el banco 1.4.0).
NOMBRES_RECETA=re.compile(r"(Perfil|Base|Centros|Taladro|PatronColumnas|PatronFilas|Matriz|Boca|Abertura|Compartimento|Vaciado|Corte|Saliente|Revolucion|Borde|PatronCirculo|Aberturas|Interior|Hueco|CentrosDetras|BocaDetras)\d*")

def registro(doc):
    hoja=doc.getObject("Parametros")
    return json.loads(getattr(hoja,"OperacionesCotas","") or "null")

def registrar(doc,ajenas=(),lista=None):
    """Anota qué operaciones son de la receta. Todo lo que no esté en «ajenas» lo ha creado el banco.
    «lista» son los cuerpos en el orden de la receta, si han cambiado."""
    hoja=doc.Parametros
    if not hasattr(hoja,"OperacionesCotas"):
        hoja.addProperty("App::PropertyString","OperacionesCotas","Cotas3D")
        hoja.setEditorMode("OperacionesCotas",1)
    fuera={o.Name for o in ajenas}
    hoja.OperacionesCotas=json.dumps([{"cuerpo":b.Name,"operaciones":[o.Name for o in b.Group if o.Name not in fuera]} for b in lista or cuerpos(doc)])

def cuerpos(doc):
    """Cuerpos de la receta, en su orden."""
    marcados=[b for b in doc.findObjects("PartDesign::Body") if hasattr(b,"PlantillaCotas3D")]
    anotados=registro(doc)
    if anotados and isinstance(anotados[0],dict):
        por_nombre={b.Name:b for b in marcados}
        if any(a["cuerpo"] not in por_nombre for a in anotados):
            raise ValueError("Falta un cuerpo de Cotas3D en el documento. Recupéralo con Ctrl+Z.")
        return [por_nombre[a["cuerpo"]] for a in anotados]
    # La caja térmica del banco 1.4.0 anotaba solo las operaciones.
    return marcados[:len(anotados)] if anotados else marcados

def operaciones(doc,body):
    """Objetos de la receta en el orden del árbol."""
    anotados=registro(doc)
    if not anotados:return [o for o in body.Group if NOMBRES_RECETA.fullmatch(o.Name)]
    nombres=anotados[[b.Name for b in cuerpos(doc)].index(body.Name)]
    if isinstance(nombres,dict):nombres=nombres["operaciones"]
    faltan=set(nombres)-{o.Name for o in body.Group}
    if faltan:raise ValueError("Faltan operaciones de Cotas3D en «"+body.Label+"»: "+", ".join(sorted(faltan))+".")
    return [o for o in body.Group if o.Name in nombres]

def propias(doc,body):
    receta={o.Name for o in operaciones(doc,body)}
    return [o for o in body.Group if o.Name not in receta]

def _solidas(objetos):
    ops=[o for o in objetos if o.isDerivedFrom("PartDesign::Feature")]
    hijas={t.Name for o in ops if o.TypeId=="PartDesign::MultiTransform" for t in o.Transformations}
    return [o for o in ops if o.Name not in hijas]

def punta(doc,body):
    """Última operación de la receta: su forma es la pieza de Cotas3D antes de los añadidos."""
    receta=operaciones(doc,body)
    nombres={o.Name for o in receta}
    solidas=_solidas(receta)
    if not solidas:raise ValueError("«"+body.Label+"» no conserva las operaciones de Cotas3D.")
    ultima=solidas[-1]
    if body.Tip is not None and body.Tip.Name in nombres and body.Tip.Name!=ultima.Name:
        raise ValueError("La punta de «"+body.Label+"» está en «"+body.Tip.Label+"». Llévala a «"+ultima.Label+"».")
    paso=ultima
    while paso is not None:
        # En una «Pieza nueva» el alumno puede intercalar lo suyo donde quiera.
        if paso.Name not in nombres and getattr(body,"PlantillaCotas3D","")!="libre":
            raise ValueError("«"+paso.Label+"» está en medio de las operaciones de Cotas3D. Muévela al final del árbol.")
        paso=paso.BaseFeature
    return ultima

def forma(doc,body):
    """Pieza de la receta en su sitio de la placa de impresión, aunque el alumno haya movido el cuerpo."""
    solido=punta(doc,body).Shape
    if not hasattr(body,"OrigenX"):return solido
    from FreeCAD import Vector
    return solido.translated(Vector(body.OrigenX.Value,body.OrigenY.Value,0))

def _de_cotas3d(doc):
    nombres={"Parametros","Cuerpo"}
    for b in cuerpos(doc):
        nombres.add(b.Name)
        nombres.update(o.Name for o in operaciones(doc,b))
    return nombres

def vigiladas(doc):
    """Objetos cuyo estado debe ser correcto para dar por buena la receta."""
    nombres=_de_cotas3d(doc)-{b.Name for b in cuerpos(doc)}
    return [o for o in doc.Objects if o.Name in nombres]

def rotas(doc):
    """Objetos del alumno que FreeCAD no ha podido recalcular."""
    nombres=_de_cotas3d(doc)
    return [o for o in doc.Objects if o.Name not in nombres and "Invalid" in o.State]

def comprobar_propias(doc,antes):
    nuevas=[o for o in rotas(doc) if o.Name not in antes]
    if nuevas:
        raise ValueError("Tu operación «"+nuevas[0].Label+"» no se puede recalcular con estas medidas. Cámbiala o bórrala en FreeCAD y repite el cambio.")

def cuerpos_propios(doc):
    nombres=_de_cotas3d(doc)
    def pieza(o):
        return o.Name not in nombres and o.isDerivedFrom("Part::Feature") and not o.isDerivedFrom("Part::Part2DObject") and not o.isDerivedFrom("Part::Datum")
    return [o for o in doc.Objects if pieza(o) and not any(pieza(p) or p.Name in nombres for p in o.InList)]

def completar(doc,medidas):
    """Añade a las medidas de la receta lo que ha hecho el alumno. Sin añadidos, las devuelve igual."""
    lista=cuerpos(doc)
    ops=[o for b in lista for o in _solidas(propias(doc,b))]
    otros=cuerpos_propios(doc)
    if not ops and not otros:return medidas
    datos=dict(medidas)
    if ops:datos["operaciones_propias"]=[o.Label for o in ops]
    if otros:datos["cuerpos_propios"]=[o.Label for o in otros]
    averiadas=rotas(doc)
    formas=[b.Shape for b in lista]
    if averiadas:
        datos["aviso"]="FreeCAD no puede calcular "+", ".join("«"+o.Label+"»" for o in averiadas)+". Las medidas son solo las de la parte de Cotas3D."
    elif ops and all(not f.isNull() and valida(f) and f.Solids for f in formas):
        cajas=[envolvente(f) for f in formas]
        datos["receta"]={k:medidas[k] for k in ("envolvente_mm","volumen_mm3")}
        datos["envolvente_mm"]=[max(getattr(c,e+"Max") for c in cajas)-min(getattr(c,e+"Min") for c in cajas) for e in "XYZ"]
        datos["volumen_mm3"]=sum(f.Volume for f in formas)
        if "solidos" in medidas:datos["solidos"]=sum(len(f.Solids) for f in formas)
        if "cuerpos" in medidas:
            datos["cuerpos"]=[{"nombre":b.Label,"envolvente_mm":[c.XLength,c.YLength,c.ZLength],"volumen_mm3":f.Volume} for b,f,c in zip(lista,formas,cajas)]
    return datos

def _apunta(valor,objetivo):
    if isinstance(valor,(tuple,list)):return any(_apunta(x,objetivo) for x in valor)
    return getattr(valor,"Name",None)==objetivo.Name and getattr(valor,"Document",None)==objetivo.Document

def _solo_continua(op,objetivo):
    """Una operación propia que solo sigue a otra en el árbol puede volver a colocarse detrás de la receta rehecha."""
    if any(objetivo.Name in expresion for _,expresion in op.ExpressionEngine):return False
    return not any(_apunta(getattr(op,p),objetivo) for p in op.PropertiesList if p!="BaseFeature" and "Link" in op.getTypeIdOfProperty(p))

def comprobar_apoyos(doc,body,borrar):
    """Avisa si algo del alumno necesita una operación que se va a borrar."""
    receta={o.Name for o in operaciones(doc,body)}|{body.Name}
    ajenas=propias(doc,body)
    for o in borrar:
        for dep in o.InList:
            if dep.Name in receta or (dep in ajenas and _solo_continua(dep,o)):continue
            raise ValueError("«"+dep.Label+"» se apoya en «"+o.Label+"», que hay que rehacer con estas medidas. Bórrala o apóyala en los planos del cuerpo y repite el cambio.")

def rehacer(doc,body,borrar,construir):
    """Sustituye operaciones de la receta y deja las propias al final, en su orden. Devuelve la operación final."""
    ajenas=propias(doc,body)
    comprobar_apoyos(doc,body,borrar)
    final=body.Tip
    for o in reversed(ajenas):body.removeObject(o)
    quitar={o.Name for o in borrar}
    quedan=_solidas([o for o in body.Group if o.Name not in quitar])
    body.Tip=quedan[-1] if quedan else None
    for nombre in [o.Name for o in reversed(borrar)]:doc.removeObject(nombre)
    doc.recompute()
    punta_nueva=construir()
    if punta_nueva is not None:body.Tip=punta_nueva
    for o in ajenas:body.addObject(o)
    if ajenas and final in ajenas:body.Tip=final
    elif punta_nueva is not None:body.Tip=punta_nueva
    return body.Tip

def retirar(doc,sobran,ajenas):
    """Quita los cuerpos enteros que las cotas nuevas ya no necesitan, salvo que el alumno use alguno."""
    for body in sobran:
        ops=propias(doc,body)
        if ops:raise ValueError("Con estas medidas sobra «"+body.Label+"», donde has añadido «"+ops[-1].Label+"». Bórralo o deja la cantidad como estaba.")
        grupo=list(body.Group);nombres={o.Name for o in grupo}|{body.Name}
        for dep in [d for o in grupo+[body] for d in o.InList]:
            if dep.Name not in nombres and dep.isDerivedFrom("Part::Feature"):
                raise ValueError("Con estas medidas sobra «"+body.Label+"», y «"+dep.Label+"» se apoya en ese cuerpo. Bórralo o deja la cantidad como estaba.")
    registrar(doc,ajenas,[b for b in cuerpos(doc) if b not in sobran])
    for body in sobran:
        body.removeObjectsFromDocument()
        doc.removeObject(body.Name)

def mostrar_final(body):
    """En pantalla queda solo la última operación, como hace FreeCAD."""
    for o in body.Group:
        if o.ViewObject and (o==body.Tip or o.isDerivedFrom("PartDesign::Feature")):o.ViewObject.Visibility=(o==body.Tip)
