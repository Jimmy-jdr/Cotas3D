"""Exporta la pieza que hay en FreeCAD, con lo que ha añadido el alumno, para abrirla en el laminador."""
import json
import re
import struct
import zipfile
from pathlib import Path
from xml.sax.saxutils import quoteattr

PRECISION=.02 # mm entre la malla y la forma exacta

def piezas(doc):
    """Cuerpos y sólidos sueltos que se imprimen: los que no forman parte de otro."""
    def pieza(o):
        return (o.isDerivedFrom("PartDesign::Body") or o.isDerivedFrom("Part::Feature") and not o.isDerivedFrom("PartDesign::Feature")
                and not o.isDerivedFrom("Part::Part2DObject") and not o.isDerivedFrom("Part::Datum")) and not o.Shape.isNull() and bool(o.Shape.Solids)
    return [o for o in doc.Objects if pieza(o) and not any(pieza(p) for p in o.InList)]

def _validas(doc):
    lista=piezas(doc)
    if not lista:raise ValueError("El documento activo no contiene ninguna pieza.")
    malas=[o.Label for o in lista if "Invalid" in o.State or not o.Shape.isValid()]
    if malas:raise ValueError("FreeCAD no puede calcular «"+malas[0]+"». Corrígela antes de exportar.")
    return lista

def exportar(doc,ruta):
    """Tal como está en FreeCAD, sin girar ni recolocar nada."""
    import Mesh
    lista=_validas(doc)
    Mesh.export(lista,str(ruta),tolerance=PRECISION)
    if not Path(ruta).is_file():raise ValueError("FreeCAD no ha podido escribir el archivo.")
    return lista

# --- Lo que viaja con el diseño de Taller ---
def postura_elegida(datos):
    """Postura cambiada a mano en Taller. Si falta, se calcula."""
    l=datos.get("postura",[])
    vale=lambda p:(isinstance(p,dict) and isinstance(p.get("cuerpo"),str) and 0<len(p["cuerpo"])<=60 and isinstance(p.get("arriba"),str)
                   and re.fullmatch(r"[+-][XYZ]|(30|150|210|330)°",p["arriba"]))
    if not isinstance(l,list) or len(l)>40 or not all(map(vale,l)):raise ValueError("La postura de impresión no es válida.")
    return [{"cuerpo":p["cuerpo"],"arriba":p["arriba"]} for p in l]

def anotar(doc,datos):
    """Guarda en la hoja la postura a mano y la impresora con las que llegó el diseño. No toca las cotas ni los sólidos."""
    texto=json.dumps({"postura":postura_elegida(datos),"plate":datos["plate"],"bed":datos["bed"],"rotation":datos["rotation"]},ensure_ascii=False)
    hoja=doc.Parametros
    if not hasattr(hoja,"ImpresionCotas3D"):
        hoja.addProperty("App::PropertyString","ImpresionCotas3D","Cotas3D","Postura e impresora del diseño de Taller");hoja.setEditorMode("ImpresionCotas3D",2)
    if hoja.ImpresionCotas3D!=texto:hoja.ImpresionCotas3D=texto

def anotada(doc):
    """Los documentos hechos con un banco anterior no la tienen."""
    try:return json.loads(doc.Parametros.ImpresionCotas3D)
    except (AttributeError,ValueError):return {}

def impresoras(doc):
    """Nombre y cama de las que se ofrecen, y la propuesta: la última que se usó o, si no, la del diseño."""
    from . import preferencias
    from .camas import CAMAS
    d=anotada(doc);lista=dict(CAMAS)
    if d.get("plate")=="Personalizada":lista["Personalizada"]=d["bed"]
    usada=preferencias.leer().get("impresora")
    return lista,next((n for n in (usada,d.get("plate")) if n in lista),next(iter(lista)))

# --- Colocada para imprimir, con las mismas reglas que Taller ---
def malla(forma):
    """Puntos, triángulos y cuáles son de una cara plana. Lo curvo no sirve de apoyo."""
    import numpy as np
    puntos,caras=forma.tessellate(PRECISION);V=np.array([(p.x,p.y,p.z) for p in puntos]);T=np.array(caras)
    n=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]);l=np.sqrt((n*n).sum(1));n=n/np.where(l>0,l,1)[:,None]
    planas=np.zeros(len(T),bool);vistos=set()
    for f in forma.Faces:
        if f.Surface.TypeId!="Part::GeomPlane":continue
        eje=np.array(f.Surface.Axis);eje/=np.sqrt(eje@eje);d=float(eje@np.array(f.Surface.Position));clave=tuple(np.round((*eje,d),6))
        if clave in vistos:continue
        vistos.add(clave);planas|=(np.abs(n@eje)>.99999)&(np.abs(V[T]@eje-d)<1e-4).all(1)
    return V,T,planas

def colocar(doc,cama):
    """Elige la postura de cada cuerpo y su sitio. Los objetos del documento no se mueven."""
    import numpy as np
    from . import postura
    lista=_validas(doc);hoja=doc.getObject("Parametros");bloques=[];d=anotada(doc)
    hexagono=getattr(hoja,"Opcionbase",None)=="Hexágono"
    for o in lista:
        V,T,planas=malla(o.Shape);tipo=getattr(o,"PlantillaCotas3D",None)
        previo=next((b for b in bloques if b["tipo"]=="bisagra"),None) if tipo=="bisagra" else None
        if previo:previo["mallas"].append((V,T,planas));continue # Se imprime montada: es un solo bloque.
        bloques.append({"nombre":"Bisagra montada" if tipo=="bisagra" else doc.Label if o.Label=="Cuerpo" and len(lista)==1 else o.Label,"tipo":tipo,"hexagono":tipo=="libre" and hexagono,"mallas":[(V,T,planas)]})
    propios=[b for b in bloques if b["tipo"]]
    if propios:
        from .modelo import valores_actuales
        try:valores=valores_actuales(doc,propios[0]["tipo"],False)
        except Exception:valores=None # Con las cotas a medias se exporta igual, sin el consejo.
        for b in propios:b["valores"]=valores
    for b in bloques:
        base=np.cumsum([0,*(len(m[0]) for m in b["mallas"])])
        b.update(postura.preparar(np.concatenate([m[0] for m in b["mallas"]]),np.concatenate([m[1]+k for m,k in zip(b["mallas"],base)]),np.concatenate([m[2] for m in b["mallas"]])))
    # Con un solo cuerpo de Cotas3D, el nombre puede no ser el del Taller.
    elegida=d.get("postura",[])
    if len(propios)==1 and len(elegida)==1:elegida=[{**elegida[0],"cuerpo":propios[0]["nombre"]}]
    r=postura.decidir(bloques,cama,d.get("rotation",0),elegida)
    return {**r,"bloques":bloques,"textos":_juntos([(b["nombre"],postura.explicar(b)) for b in bloques])}

def _juntos(textos):
    """Los cuerpos iguales se explican una sola vez."""
    r={}
    for nombre,frases in textos:r.setdefault(tuple(frases),[]).append(nombre)
    return [(n[0] if len(n)==1 else ", ".join(n[:-1])+" y "+n[-1],list(f)) for f,n in r.items()]

def rutas(ruta,plan):
    ruta=Path(ruta);n=len(plan["placas"])
    return [ruta] if n==1 else [ruta.with_name(f"{ruta.stem}-placa-{i+1}-de-{n}{ruta.suffix}") for i in range(n)]

def escribir(ruta,plan):
    """Un archivo por placa. Un objeto por cuerpo, ya en su sitio de la cama."""
    from .postura import colocada
    if plan["fuera"]:raise ValueError("No cabe en la impresora elegida: "+", ".join(plan["bloques"][i]["nombre"] for i in plan["fuera"])+".")
    salida=rutas(ruta,plan)
    for destino,placa in zip(salida,plan["placas"]):
        cuerpos=[(plan["bloques"][s["cuerpo"]],colocada(plan["bloques"][s["cuerpo"]],s)) for s in placa]
        (_stl if destino.suffix.lower()==".stl" else _3mf)(destino,cuerpos)
    return salida

def _3mf(destino,cuerpos):
    objetos=[]
    for i,(b,V) in enumerate(cuerpos,1):
        numero,indice,puntos={},[],[]
        for p in V.tolist():
            t=tuple(f"{0. if abs(x)<5e-7 else x:.6f}" for x in p);k=numero.setdefault(t,len(numero));indice.append(k)
            if k==len(puntos):puntos.append(f'<vertex x="{t[0]}" y="{t[1]}" z="{t[2]}"/>')
        caras=[f'<triangle v1="{x}" v2="{y}" v3="{z}"/>' for x,y,z in ([indice[k] for k in c] for c in b["T"].tolist()) if x!=y!=z!=x]
        objetos.append(f'<object type="model" id="{i}" name={quoteattr(b["nombre"])}><mesh><vertices>{"".join(puntos)}</vertices><triangles>{"".join(caras)}</triangles></mesh></object>')
    modelo=('<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+"".join(objetos)+
            "</resources><build>"+"".join(f'<item objectid="{i}"/>' for i in range(1,len(cuerpos)+1))+"</build></model>")
    with zipfile.ZipFile(destino,"w",zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
        z.writestr("_rels/.rels",'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
        z.writestr("3D/3dmodel.model",modelo)

def _stl(destino,cuerpos):
    import numpy as np
    with open(destino,"wb") as f:
        f.write(bytes(80)+struct.pack("<I",sum(len(b["T"]) for b,_ in cuerpos)))
        for b,V in cuerpos:
            t=V[b["T"]];n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);l=np.sqrt((n*n).sum(1));d=np.zeros(len(t),dtype=[("n","<f4",3),("v","<f4",(3,3)),("a","<u2")])
            d["n"]=n/np.where(l>0,l,1)[:,None];d["v"]=t;f.write(d.tobytes())
