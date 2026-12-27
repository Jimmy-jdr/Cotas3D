"""«Pieza nueva»: una base, sus bordes y una lista de operaciones.

Las cotas llegan sueltas y las de cada operación llevan su número: op3_d es el diámetro de la operación 3. En la hoja se
llaman Op3Diametro. libre.json lo genera el build con las bases, las operaciones y los límites del Taller (js/libre.js);
las reglas de validar() son las mismas y pruebas/pieza-nueva.py las compara."""
import hashlib
import json
import math
import re
from collections import OrderedDict
from functools import lru_cache
from pathlib import Path

CATALOGO=json.loads(Path(__file__).with_name("libre.json").read_text(encoding="utf-8"))
NOMBRES={"Taladro":"Taladro","Hueco":"Hueco o ranura","Rejilla":"Rejilla"}
LUGARES={"Placa":["Centrado","Desde los bordes","En las esquinas"],"Cilindro":["Centrado","Desde el centro","En círculo"]}
BORDES=(("corner","Esquinas"),("top","Borde superior"),("bottom","Borde inferior"))
ENTEROS=("cols","rows","count")
CLAVE=re.compile(r"op([1-9]\d{0,3})_(\w+)")

# Cotas y reglas -------------------------------------------------------------------------
def num(x):
    t="%.6f"%x
    return (t.rstrip("0").rstrip(".") or "0").replace("-0","0" if float(t)==0 else "-0",1).replace(".",",")

def numeros(v):
    return sorted(int(m.group(1)) for m in map(CLAVE.fullmatch,v) if m and m.group(2)=="type")

def operacion(v,n):
    tipo=v["op%d_type"%n]
    return {"n":n,"type":tipo,**{p["id"]:v["op%d_%s"%(n,p["id"])] for p in CATALOGO["operaciones"][tipo]}}

def titulo(v,n):
    return NOMBRES[v["op%d_type"%n]]+" "+str(n)

def parametros(v):
    """Pares (clave, regla) de todas las cotas del diseño, en el orden de la hoja."""
    if not isinstance(v.get("base"),str) or v["base"] not in CATALOGO["bases"]:raise ValueError("Elige una base: Placa o Cilindro.")
    lista=[("base",{"id":"base","label":"Base","choices":list(CATALOGO["bases"])})]+[(p["id"],p) for p in CATALOGO["bases"][v["base"]]]
    for n in numeros(v):
        tipo=v["op%d_type"%n]
        if not isinstance(tipo,str) or tipo not in CATALOGO["operaciones"]:raise ValueError("Operación desconocida: "+str(tipo)[:40]+".")
        lista.append(("op%d_type"%n,{"id":"type","label":titulo(v,n)+" · Tipo","choices":[tipo]}))
        for p in CATALOGO["operaciones"][tipo]:
            if p["id"]=="place":
                p={**p,"choices":[x for x in LUGARES[v["base"]] if not (x=="En círculo" and tipo!="Taladro") and not (x=="En las esquinas" and tipo=="Rejilla")]}
            lista.append(("op%d_%s"%(n,p["id"]),{**p,"label":titulo(v,n)+" · "+p["label"]}))
    return lista

def alias(clave):
    """Nombre de la cota en la hoja Parametros."""
    m=CLAVE.fullmatch(clave)
    grupos=CATALOGO["operaciones"].values() if m else CATALOGO["bases"].values()
    corta=m.group(2) if m else clave
    for lista in grupos:
        for p in lista:
            if p["id"]==corta and "alias" in p:return ("Op"+m.group(1) if m else "")+p["alias"]
    return "Opcion"+clave

def _retranqueo(v,o):
    arriba=0 if v["top"]=="Sin borde" else v["topR"]
    llega=not (o.get("end")=="Ciego" and o["depth"]<=v["height"]-v["bottomR"])
    return max(arriba,0 if v["bottom"]=="Sin borde" or not llega else v["bottomR"])

def _holgura(v,e,x,y):
    if v["base"]=="Cilindro":return v["outer"]/2-e-math.hypot(x,y)
    a=v["length"]/2-abs(x-v["length"]/2);b=v["width"]/2-abs(y-v["width"]/2)
    d=min(a,b);r=v["cornerR"]
    if v["corner"]=="Redondeo" and a<r and b<r:d=r-math.hypot(r-a,r-b)
    if v["corner"]=="Chaflán":d=min(d,(a+b-r)/math.sqrt(2))
    return d-e

def centros(v,o):
    if o["place"]=="En las esquinas":
        m=o["margin"];x=v["length"]-m;y=v["width"]-m
        return [(m,m),(x,m),(x,y),(m,y)]
    if o["place"]=="En círculo":
        return [(o["pcd"]/2*math.cos(2*math.pi*k/o["count"]),o["pcd"]/2*math.sin(2*math.pi*k/o["count"])) for k in range(int(o["count"]))]
    placa=v["base"]=="Placa";medio=o["place"]=="Centrado"
    cx,cy=(v["length"]/2,v["width"]/2) if placa else (0,0)
    cols,rows=int(o.get("cols",1)),int(o.get("rows",1));px,py=o.get("px",0),o.get("py",0)
    return [(cx+(i-(cols-1)/2)*px if medio else o["x"]+i*px,cy+(j-(rows-1)/2)*py if medio else o["y"]+j*py) for j in range(rows) for i in range(cols)]

def aberturas(w,l,mesh,dir,opening,bar):
    """Aberturas de la rejilla respecto a su centro: (x, y, ancho, largo), o (x, y, radio) si son agujeros."""
    tramos=lambda t:int(math.floor((t+bar)/(opening+bar)+1e-9));paso=opening+bar
    eje=lambda k,n:(k-(n-1)/2)*paso
    if mesh=="Agujeros":
        nx,ny=tramos(w),tramos(l)
        return [(eje(i,nx),eje(j,ny),opening/2) for j in range(ny) for i in range(nx)]
    if dir=="A lo largo de Y":
        n=tramos(w);return [(eje(i,n),0,opening,l) for i in range(n)]
    n=tramos(l);return [(0,eje(j,n),w,opening) for j in range(n)]

MALLA=("w","l","mesh","dir","opening","bar")

def _silueta(o):
    """Radio, o medidas en X y en Y, de lo que ocupa cada agujero en la cara."""
    if o["type"]=="Taladro":return (max(o["sink"],o["d"]) if o["seat"]=="Avellanado" else o["d"])/2,None,None
    return None,o["w"],o["l"]

def cuantos(o):
    if o["type"]=="Rejilla":return len(aberturas(*(o[k] for k in MALLA)))
    return 4 if o["place"]=="En las esquinas" else int(o["count"]) if o["place"]=="En círculo" else int(o["cols"]*o["rows"])

def validar(v):
    """Comprueba el diseño con las reglas del Taller y devuelve solo sus cotas."""
    if not isinstance(v,dict):raise ValueError("Faltan las cotas de la pieza.")
    limpio={}
    for clave,p in parametros(v):
        if clave not in v:raise ValueError("Falta "+clave+".")
        x=limpio[clave]=v[clave]
        if "choices" in p:
            if not isinstance(x,str) or x not in p["choices"]:raise ValueError(p["label"]+". Elige "+" / ".join(p["choices"])+".")
            continue
        if type(x) not in (int,float) or not math.isfinite(x):raise ValueError("Introduce un número en "+p["label"]+".")
        if not p["min"]<=x<=p["max"]:
            raise ValueError("Revisa "+p["label"]+". Valor introducido: "+num(x)+". El intervalo permitido es de "+num(p["min"])+" a "+num(p["max"])+".")
        if p["step"]==1:
            if x!=int(x):raise ValueError(p["label"]+" requiere un entero. Has indicado "+num(x)+".")
            limpio[clave]=int(x)
    v=limpio;pared=CATALOGO["pared"];placa=v["base"]=="Placa";lista=numeros(v)
    menor=min(v["length"],v["width"]) if placa else v["outer"]
    con=lambda k:v.get(k,"Sin borde")!="Sin borde"
    def tope(k,nombre,maximo):
        if con(k) and v[k+"R"]>maximo+1e-9:
            raise ValueError(nombre+": "+num(v[k+"R"])+" mm no cabe. El máximo es "+num(max(0,math.floor(maximo*10+1e-6)/10))+" mm.")
    if placa:tope("corner","Esquinas",menor/2-pared)
    for k,nombre in BORDES[1:]:
        tope(k,nombre,min(menor/2-pared,v["height"]-pared))
        if con(k) and con("corner"):
            cabe=v["cornerR"]
            if v["corner"]=="Chaflán":cabe=min(cabe,math.floor((menor-2*cabe-.1)/.8285*10+1e-6)/10)
            if v[k+"R"]>cabe+1e-9:
                raise ValueError(nombre+": "+num(v[k+"R"])+" mm no cabe. Con esquinas de "+num(v["cornerR"])+" mm, el máximo es "+num(cabe)+" mm.")
    suma=sum(v[k+"R"] for k in ("top","bottom") if con(k))
    if suma>v["height"]-pared+1e-9:
        raise ValueError("Los bordes superior e inferior suman "+num(suma)+" mm. Deben dejar al menos "+num(pared)+" mm de los "+num(v["height"])+" mm de altura.")
    if len(lista)>CATALOGO["maxOperaciones"]:
        raise ValueError("La pieza admite "+str(CATALOGO["maxOperaciones"])+" operaciones y tiene "+str(len(lista))+".")
    total=0
    for n in lista:
        o=operacion(v,n);t=titulo(v,n)+". ";ciego=o.get("end")=="Ciego"
        if ciego and o["depth"]>v["height"]-pared+1e-9:
            raise ValueError(t+"La profundidad debe dejar "+num(pared)+" mm de fondo. El máximo es "+num(max(0,v["height"]-pared))+" mm.")
        if o.get("seat")=="Avellanado":
            if o["sink"]<=o["d"]:raise ValueError(t+"El avellanado de "+num(o["sink"])+" mm debe ser mayor que el taladro de "+num(o["d"])+" mm.")
            fondo=o["depth"] if ciego else v["height"]
            if (o["sink"]-o["d"])/2>=fondo-1e-6:
                raise ValueError(t+"El avellanado llega a "+num((o["sink"]-o["d"])/2)+" mm de profundidad y debe quedar por encima de "+num(fondo)+" mm.")
        radio,ancho,alto=_silueta(o)
        if radio is not None:ancho=alto=2*radio
        if o["type"]=="Rejilla":
            corto=min(o["w"],o["l"]) if o["mesh"]=="Agujeros" else o["w"] if o["dir"]=="A lo largo de Y" else o["l"]
            if o["opening"]>corto:raise ValueError(t+"La abertura de "+num(o["opening"])+" mm no cabe en la rejilla.")
        elif o["place"]=="En círculo":
            cuerda=o["pcd"]*math.sin(math.pi/o["count"])
            if cuerda<ancho+pared:raise ValueError(t+"Los taladros se tocan: hay "+num(round(cuerda,2))+" mm entre centros y hacen falta "+num(ancho+pared)+" mm.")
        elif o["place"]=="En las esquinas":
            if min(v["length"]-2*o["margin"]-ancho,v["width"]-2*o["margin"]-alto)<pared-1e-9:raise ValueError(t+"Los de las esquinas se tocan. Reduce el margen.")
        else:
            for eje,veces,paso,medida in (("X","cols","px",ancho),("Y","rows","py",alto)):
                if o[veces]>1 and o[paso]<medida+pared-1e-9:
                    raise ValueError(t+"El paso "+eje+" debe ser de al menos "+num(medida+pared)+" mm para que no se toquen.")
        e=_retranqueo(v,o)
        esquinas=[(0,0)] if radio is not None else [(a*ancho/2,b*alto/2) for a in (-1,1) for b in (-1,1)]
        if min(_holgura(v,e,x+dx,y+dy) for x,y in centros(v,o) for dx,dy in esquinas)-(radio or 0)<pared-1e-9:
            raise ValueError(t+"No cabe en la cara: debe quedar a "+num(pared)+" mm o más del borde.")
        total+=cuantos(o)
        if total>CATALOGO["maxAgujeros"]:
            raise ValueError(t+"La pieza admite "+str(CATALOGO["maxAgujeros"])+" agujeros en total y con esta operación suma "+str(total)+".")
    return v

# Hoja -----------------------------------------------------------------------------------
def _escribir(hoja,fila,clave,p,x):
    celda="B"+str(fila)
    hoja.set("A"+str(fila),p["label"]+(" (opción)" if "choices" in p else ""))
    hoja.set(celda,_texto(clave,x))
    hoja.setAlias(celda,alias(clave))

def _texto(clave,x):
    if isinstance(x,str):return "'"+x
    if clave.rpartition("_")[2] in ENTEROS:return str(x)
    return ("=" if x<0 else "")+str(x)+" mm" # FreeCAD guarda «-5 mm» como texto si no va como fórmula.

def _medida(x):
    """Número de una celda. Entiende también lo tecleado sin unidad o que FreeCAD ha dejado como texto."""
    if isinstance(x,str):
        from FreeCAD import Units
        try:x=Units.Quantity(x.replace(",","."))
        except Exception:return x
        if x.Unit!=Units.Length and x.Unit!=Units.Quantity("1").Unit:return str(x)
        return x.Value
    return float(x) if isinstance(x,(int,float)) else x.getValueAs("mm").Value

def crear_hoja(hoja,v):
    for fila,(clave,p) in enumerate(parametros(v),1):_escribir(hoja,fila,clave,p,v[clave])

def _celdas(hoja):
    """Celda de cada cota, por su nombre."""
    return {a:c for c in hoja.getUsedCells() for a in [hoja.getAlias(c)] if a}

def leer_hoja(hoja):
    celdas=_celdas(hoja);v={"base":getattr(hoja,"Opcionbase",None)}
    for a in celdas:
        if CLAVE.fullmatch(a[6:]) and a.startswith("Opcion") and a.endswith("_type"):v[a[6:]]=getattr(hoja,a)
    for clave,p in parametros(v):
        a=alias(clave)
        if a not in celdas:raise ValueError("Falta "+a+" en la hoja. Para cambiar la base o las operaciones usa Taller.")
        x=getattr(hoja,a);v[clave]=x if "choices" in p else _medida(x)
    return validar(v)

def actualizar_hoja(hoja,antes,v):
    """Escribe las cotas que cambian. Las filas de lo que se quita se vacían al final, cuando nada las usa."""
    celdas=_celdas(hoja);fila=max([int(re.sub(r"\D","",c)) for c in hoja.getUsedCells()] or [0])
    for clave,p in parametros(v):
        if clave not in antes:fila+=1;_escribir(hoja,fila,clave,p,v[clave])
        elif antes[clave]!=v[clave]:hoja.set(celdas[alias(clave)],_texto(clave,v[clave]))

def ordenar_hoja(hoja,v):
    """Devuelve su unidad a las cotas tecleadas a mano que FreeCAD no trata como longitud."""
    for a,celda in _celdas(hoja).items():
        for clave,p in parametros(v):
            if alias(clave)==a and "choices" not in p and clave.rpartition("_")[2] not in ENTEROS and not hasattr(getattr(hoja,a),"getValueAs"):
                hoja.set(celda,_texto(clave,v[clave]))

def limpiar_hoja(hoja,v):
    quedan={alias(k) for k in v}
    for a,celda in _celdas(hoja).items():
        if a not in quedan:
            hoja.setAlias(celda,"");hoja.clear(celda);hoja.clear("A"+celda[1:])

# Sólido de referencia ---------------------------------------------------------------------
def aristas(forma,borde,h):
    """Aristas de un borde de la base, por su posición: los nombres de FreeCAD cambian al cambiar las cotas."""
    elegidas=[]
    for i,e in enumerate(forma.Edges,1):
        zs=[p.Point.z for p in e.Vertexes]
        if borde=="corner":vale=abs(max(zs)-min(zs))>1e-6
        else:
            z=h if borde=="top" else 0;vale=all(abs(x-z)<1e-6 for x in zs)
        if vale:elegidas.append("Edge"+str(i))
    return elegidas

@lru_cache(maxsize=32)
def _solido(texto):
    import Part
    from FreeCAD import Vector as V
    v=json.loads(texto);h=v["height"]
    s=Part.makeBox(v["length"],v["width"],h) if v["base"]=="Placa" else Part.makeCylinder(v["outer"]/2,h)
    def paso(nombre,hacer):
        try:s=hacer()
        except Exception as exc:raise ValueError(nombre+": no se puede construir con estas medidas. Prueba con un tamaño menor.") from exc
        if s.isNull() or len(s.Solids)!=1 or not s.isValid():raise ValueError(nombre+": no deja una sola pieza. Cambia su tamaño o su posición.")
        return s.Solids[0]
    for k,nombre in BORDES:
        if v.get(k,"Sin borde")=="Sin borde":continue
        lados=[s.getElement(e) for e in aristas(s,k,h)];r=v[k+"R"]
        s=paso(nombre,lambda:s.makeFillet(r,lados) if v[k]=="Redondeo" else s.makeChamfer(r,lados))
    for n in numeros(v):
        o=operacion(v,n);z=h-o["depth"] if o.get("end")=="Ciego" else -1;alto=h+1-z;tochos=[]
        for x,y in centros(v,o):
            if o["type"]=="Taladro":
                r=o["d"]/2;tochos.append(Part.makeCylinder(r,alto,V(x,y,z)))
                if o["seat"]=="Avellanado":tochos.append(Part.makeCone(r,o["sink"]/2,o["sink"]/2-r,V(x,y,h-o["sink"]/2+r)))
            else:
                cara=rejilla(*(o[k] for k in MALLA)) if o["type"]=="Rejilla" else _ranura(o["w"],o["l"],o["shape"]=="Redondeados")
                cara.translate(V(x,y,z));tochos.append(cara.extrude(V(0,0,alto)))
        s=paso(titulo(v,n),lambda:s.cut(tochos))
    return s

def solido(v):
    return _solido(json.dumps(v,sort_keys=True))

def _ranura(w,l,redonda):
    import Part
    from FreeCAD import Vector as V
    if not redonda:return Part.Face(Part.makePolygon([V(a*w/2,b*l/2,0) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))]))
    r=min(w,l)/2;m=abs(w-l)/2
    if m<1e-9:return Part.Face(Part.Wire(Part.makeCircle(r)))
    lados=[Part.makeLine(V(-m,-r,0),V(m,-r,0)),Part.Arc(V(m,-r,0),V(m+r,0,0),V(m,r,0)).toShape(),
           Part.makeLine(V(m,r,0),V(-m,r,0)),Part.Arc(V(-m,r,0),V(-m-r,0,0),V(-m,-r,0)).toShape()]
    cara=Part.Face(Part.Wire(lados))
    if l>w:cara.rotate(V(0,0,0),V(0,0,1),90)
    return cara

def rejilla(w,l,mesh,dir,opening,bar):
    """Todas las aberturas de una rejilla en una sola cara compuesta, centrada en el origen."""
    import Part
    from FreeCAD import Vector as V
    caras=[]
    for a in aberturas(w,l,mesh,dir,opening,bar):
        cara=Part.Face(Part.Wire(Part.makeCircle(a[2]))) if len(a)==3 else _ranura(a[2],a[3],False)
        cara.translate(V(a[0],a[1],0));caras.append(cara)
    return Part.makeCompound(caras)

def prevision(v):
    from .medicion import envolvente
    s=solido(v);b=envolvente(s);dims=[b.XLength,b.YLength,b.ZLength]
    return {"envolvente_mm":dims,"solidos":1,"cuerpos_mm":[dims],"volumen_mm3":s.Volume}

def verificar(forma,v):
    from .medicion import envolvente
    ref=solido(v);a,b=envolvente(forma),envolvente(ref)
    if abs(forma.Volume-ref.Volume)>max(.01,ref.Volume*1e-5):raise ValueError("Volumen fuera de tolerancia: "+num(forma.Volume)+" mm³ y se esperaban "+num(ref.Volume)+" mm³.")
    if max(abs(getattr(a,k)-getattr(b,k)) for k in ("XMin","YMin","ZMin","XMax","YMax","ZMax"))>.001:raise ValueError("La envolvente difiere del diseño.")

# Documento ------------------------------------------------------------------------------
def etapas(v):
    """Pasos de la pieza y lo que obliga a rehacer cada uno. Si no cambia, basta con recalcular la hoja."""
    pasos=OrderedDict(base=(v["base"],))
    for k,_ in BORDES:
        if v.get(k,"Sin borde")!="Sin borde":pasos[k]=(v[k],)
    for n in numeros(v):
        o=operacion(v,n);suelto=o["place"] not in ("En las esquinas","En círculo")
        firma=[o["type"],o["place"],o.get("end"),o.get("seat"),o.get("shape"),suelto and o.get("cols",1)>1,suelto and o.get("rows",1)>1]
        if o.get("shape")=="Redondeados":firma.append((o["w"]>o["l"])-(o["w"]<o["l"]))
        pasos["op%d"%n]=tuple(firma)
    return pasos

def _hacer_base(body,v):
    from .modelo import circulo,poligono,enlace
    sk=body.newObject("Sketcher::SketchObject","Perfil")
    if v["base"]=="Placa":
        x,y,ex,ey=v["length"],v["width"],"Parametros.Largo","Parametros.Ancho"
        poligono(sk,[(0,0,None,None),(x,0,ex,None),(x,y,ex,ey),(0,y,None,ey)])
    else:circulo(sk,v["outer"],"Parametros.DiametroExterior")
    body.Document.recompute()
    pad=body.newObject("PartDesign::Pad","Base");pad.Profile=sk
    enlace(pad,"Length","Parametros.Altura")
    return "Base · "+v["base"]

def _hacer_borde(body,v,k):
    previa=body.Tip;redondeo=v[k]=="Redondeo"
    op=body.newObject("PartDesign::Fillet" if redondeo else "PartDesign::Chamfer","Borde")
    op.Base=(previa,aristas(previa.Shape,k,v["height"]))
    op.setExpression("Radius" if redondeo else "Size","Parametros."+alias(k+"R"))
    return dict(BORDES)[k]+" · "+v[k].lower()

def _hacer_operacion(body,v,n):
    import Part,Sketcher
    from FreeCAD import Vector as V
    from .modelo import cota,poligono
    doc=body.Document;o=operacion(v,n);C=Sketcher.Constraint
    e=lambda k:"Parametros."+alias("op%d_%s"%(n,k))
    esquinas=o["place"]=="En las esquinas";circulo=o["place"]=="En círculo"
    if o["type"]=="Rejilla":
        from .perfiles import Ref,crear
        sk=crear(body,titulo(v,n),"rejilla",{dato:Ref("op%d_%s"%(n,k)) for dato,k in zip(("ancho","largo","dibujo","sentido","abertura","separacion"),MALLA)},v)
    else:sk=body.newObject("Sketcher::SketchObject","Centros" if o["type"]=="Taladro" else "Perfil")
    # El croquis se coloca con la hoja y se dibuja alrededor de su origen: así ninguna cota cruza el cero.
    medio={"x":"Parametros.Largo / 2","y":"Parametros.Ancho / 2"} if v["base"]=="Placa" else {}
    x,y=centros(v,o)[0]
    if esquinas:x,y=v["length"]/2,v["width"]/2
    if circulo:x=y=0
    sk.Placement.Base=V(x,y,v["height"])
    sk.setExpression("Placement.Base.z","Parametros.Altura")
    for eje,veces,paso in (("x","cols","px"),("y","rows","py")):
        if o["place"].startswith("Desde"):expr=e(eje)
        elif circulo:expr=None
        else:
            expr=medio.get(eje)
            if not esquinas and o.get(veces,1)>1:expr=(expr or "0 mm")+" - ("+e(veces)+" - 1) / 2 * "+e(paso)
        if expr:sk.setExpression("Placement.Base."+eje,expr)
    # Centros en el croquis: uno, el primero del círculo o los de las cuatro esquinas.
    if esquinas:
        dx,dy=v["length"]/2-o["margin"],v["width"]/2-o["margin"]
        ex,ey=medio["x"]+" - "+e("margin"),medio["y"]+" - "+e("margin")
        puntos=[(a*dx,b*dy,("-(%s)" if a<0 else "%s")%ex,("-(%s)" if b<0 else "%s")%ey) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))]
    elif circulo:puntos=[(o["pcd"]/2,0,e("pcd")+" / 2",None)]
    else:puntos=[(0,0,None,None)]
    def situar(g,punto,x,y,ex,ey):
        for eje,valor,expr,recta in (("X",x,ex,-2),("Y",y,ey,-1)):
            if expr is None:sk.addConstraint(C("PointOnObject",g,punto,recta))
            else:cota(sk,expr,"Distance"+eje,g,punto,valor)
    if o["type"]=="Taladro" or o.get("shape")=="Redondeados" and o["w"]==o["l"]:
        lado="d" if o["type"]=="Taladro" else "w"
        for i,p in enumerate(puntos):
            g=sk.addGeometry(Part.Circle(V(p[0],p[1],0),V(0,0,1),o[lado]/2),False)
            situar(g,3,*p)
            if i:sk.addConstraint(C("Equal",0,g))
            else:cota(sk,e(lado),"Diameter",g,o[lado])
    elif o["type"]=="Hueco":
        w,l=o["w"],o["l"]
        primero=None
        suma=lambda base,signo,t:("" if base is None else base+" ")+("- " if signo<0 else "" if base is None else "+ ")+t
        for px,py,ex,ey in puntos:
            if o["shape"]=="Rectos":
                poligono(sk,[(px+a*w/2,py+b*l/2,suma(ex,a,e("w")+" / 2"),suma(ey,b,e("l")+" / 2")) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))])
                continue
            ancha=w>l;r=min(w,l)/2;m=abs(w-l)/2;largo,corto=("w","l") if ancha else ("l","w")
            em="(%s - %s) / 2"%(e(largo),e(corto));giro=lambda a,b:(a,b) if ancha else (-b,a)
            arcos=[]
            for signo,desde in ((1,-math.pi/2),(-1,math.pi/2)):
                cx,cy=giro(signo*m,0);inicio=desde+(0 if ancha else math.pi/2)
                g=sk.addGeometry(Part.ArcOfCircle(Part.Circle(V(px+cx,py+cy,0),V(0,0,1),r),inicio,inicio+math.pi),False)
                arcos.append(g)
                situar(g,3,px+cx,py+cy,suma(ex,signo,em) if ancha else ex,ey if ancha else suma(ey,signo,em))
            punta=lambda g,p:sk.getPoint(g,p)
            for a,b in ((0,1),(1,0)):
                g=sk.addGeometry(Part.LineSegment(punta(arcos[a],2),punta(arcos[b],1)),False)
                sk.addConstraint(C("Tangent",arcos[a],2,g,1));sk.addConstraint(C("Tangent",g,2,arcos[b],1))
            sk.addConstraint(C("Equal",arcos[0],arcos[1]))
            if primero is None:primero=arcos[0];cota(sk,e(corto)+" / 2","Radius",primero,r)
            else:sk.addConstraint(C("Equal",primero,arcos[0]))
    doc.recompute()
    if o["type"]=="Taladro":
        op=body.newObject("PartDesign::Hole","Taladro");op.Profile=sk;op.ThreadType=0
        if o["end"]=="Ciego":
            op.DepthType=0;op.DrillPoint=0;op.setExpression("Depth",e("depth"))
        else:op.DepthType=1
        op.setExpression("Diameter",e("d"))
        if o["seat"]=="Avellanado":
            op.HoleCutType=2;op.HoleCutCountersinkAngle=90;op.setExpression("HoleCutDiameter",e("sink"))
    else:
        op=body.newObject("PartDesign::Pocket","Corte");op.Profile=sk
        op.setExpression("Length",e("depth") if o.get("end")=="Ciego" else "Parametros.Altura")
    doc.recompute()
    nombre=titulo(v,n)
    if circulo:
        op.Label=nombre
        polar=body.newObject("PartDesign::PolarPattern","PatronCirculo");polar.Originals=[op]
        polar.Axis=(sk,["N_Axis"]);polar.Angle=360
        polar.setExpression("Occurrences",e("count"));body.Tip=polar
        return nombre+" · en círculo"
    ejes=[(recta,veces,paso) for recta,veces,paso in (("H_Axis","cols","px"),("V_Axis","rows","py")) if not esquinas and o.get(veces,1)>1]
    if not ejes:return nombre
    op.Label=nombre;multi=None
    if len(ejes)==2:multi=body.newObject("PartDesign::MultiTransform","Matriz");multi.Originals=[op]
    patrones=[]
    for recta,veces,paso in ejes:
        patron=body.newObject("PartDesign::LinearPattern","PatronColumnas" if veces=="cols" else "PatronFilas")
        if multi is None:patron.Originals=[op]
        patron.Direction=(sk,[recta])
        patron.setExpression("Occurrences",e(veces));patron.setExpression("Length","("+e(veces)+" - 1) * "+e(paso))
        patrones.append(patron)
    if multi:multi.Transformations=patrones
    body.Tip=multi or patrones[0]
    return nombre+" · repetición"

def construir_etapas(body,v,claves):
    """Añade detrás de la punta del cuerpo los pasos indicados. Devuelve la última operación."""
    doc=body.Document
    for clave in claves:
        antes={o.Name for o in body.Group}
        nombre=(_hacer_base(body,v) if clave=="base" else _hacer_operacion(body,v,int(clave[2:])) if clave.startswith("op") else _hacer_borde(body,v,clave))
        doc.recompute()
        tip=body.Tip
        tip.Label=nombre
        nuevos=[o for o in body.Group if o.Name not in antes]
        for o in nuevos:
            o.addProperty("App::PropertyString","EtapaCotas3D","Cotas3D");o.EtapaCotas3D=clave;o.setEditorMode("EtapaCotas3D",1)
        if tip.Shape.isNull() or "Invalid" in tip.State:raise ValueError("No se puede construir «"+nombre+"» con estas medidas.")
        _anotar(doc,nuevos)
    return body.Tip

def construir(doc,v):
    from .secciones import nuevo_cuerpo
    from .modelo import App
    body=nuevo_cuerpo(doc,"libre","Pieza nueva")
    construir_etapas(body,v,etapas(v))
    if App.GuiUp:
        for o in body.Group:o.ViewObject.Visibility=(o==body.Tip)

# Árbol cambiado por el alumno --------------------------------------------------------------
# De cada objeto que crea el banco se anotan su paso, su tipo y una firma de cómo está hecho, sin sus medidas. Así se
# sabe qué ha borrado el alumno y qué ha cambiado, aunque la pieza se guarde y se abra otro día.
DECIDEN=("Suppressed","Type","Midplane","Reversed","SideType","DepthType","DrillPoint","HoleCutType","Threaded","ThreadType","ThreadSize",
         "Tapered","TaperAngle","TaperAngle2","UseCustomVector","Angle","Mode","MapMode")

def _firma(o):
    expresiones={str(k).lstrip("."):re.sub(r"\s+","",x) for k,x in o.ExpressionEngine}
    datos=[sorted(expresiones.items()),[(p,str(getattr(o,p))) for p in DECIDEN if hasattr(o,p)]]
    if o.TypeId=="Sketcher::SketchObject":
        datos.append([(type(g).__name__,o.getConstruction(i)) for i,g in enumerate(o.Geometry)])
        datos.append([(c.Type,c.First,c.FirstPos,c.Second,c.SecondPos,c.Third,c.ThirdPos,
                       None if "Constraints[%d]"%i in expresiones else round(c.Value,6)) for i,c in enumerate(o.Constraints)])
    if hasattr(o,"Profile"):datos.append(getattr((o.Profile or [None])[0],"Name",None))
    if hasattr(o,"Originals"):datos.append([x.Name for x in o.Originals])
    # Los nombres de las aristas cambian solos con las cotas; el número, solo si el alumno elige otras.
    if o.TypeId in REDONDEAN:datos.append(len(o.Base[1]) if o.Base else 0)
    return hashlib.sha256(json.dumps(datos,sort_keys=True).encode()).hexdigest()[:16]

REDONDEAN=("PartDesign::Fillet","PartDesign::Chamfer")

def _registro(doc):
    return json.loads(getattr(doc.Parametros,"EtapasCotas","") or "{}")

def _guardar(doc,registro):
    hoja=doc.Parametros
    if not hasattr(hoja,"EtapasCotas"):
        hoja.addProperty("App::PropertyString","EtapasCotas","Cotas3D");hoja.setEditorMode("EtapasCotas",1)
    hoja.EtapasCotas=json.dumps(registro)

def _anotar(doc,objetos):
    registro=_registro(doc)
    registro.update({o.Name:[o.EtapaCotas3D,o.TypeId,_firma(o)] for o in objetos})
    _guardar(doc,registro)

def _es_operacion(tipo):return tipo.startswith("PartDesign::")

def _borrados(doc):
    """Lo que falta de cada paso: {paso: [(nombre, tipo)]}."""
    vivos={o.Name for o in doc.Cuerpo.Group};faltan={}
    for nombre,(clave,tipo,_) in _registro(doc).items():
        if nombre not in vivos:faltan.setdefault(clave,[]).append((nombre,tipo))
    return faltan

def segun_arbol(doc,v):
    """Cotas de la pieza sin lo que el alumno ha borrado del árbol de FreeCAD."""
    faltan=_borrados(doc)
    if "base" in faltan:raise ValueError("Has borrado la base de la pieza. Recupérala con Ctrl+Z.")
    v=dict(v)
    for clave,objetos in faltan.items():
        if not clave.startswith("op"):
            if clave in v:v[clave]="Sin borde"
            continue
        n=int(clave[2:])
        if clave+"_type" not in v:continue
        repeticion=[(nombre,tipo) for nombre,tipo in objetos if tipo in REPITEN]
        if len(repeticion)<len(objetos):
            v={k:x for k,x in v.items() if not k.startswith(clave+"_")}
            continue
        # Sin la repetición queda el primer agujero, en el sitio en el que está.
        o=operacion(v,n);x,y=centros(v,o)[0]
        v.update({clave+"_place":"Desde los bordes" if v["base"]=="Placa" else "Desde el centro",clave+"_x":round(x,6),clave+"_y":round(y,6)})
        for eje,nombre in (("cols","PatronColumnas"),("rows","PatronFilas")):
            if clave+"_"+eje in v and (o["place"]=="En círculo" or any(t=="PartDesign::MultiTransform" or q.startswith(nombre) for q,t in repeticion)):v[clave+"_"+eje]=1
    return v

REPITEN=("PartDesign::LinearPattern","PartDesign::PolarPattern","PartDesign::MultiTransform")

def _cadena(body):
    """Operaciones del cuerpo que se apoyan una en otra, en el orden del árbol."""
    from . import receta
    return receta._solidas(body.Group)

def describir(antes,v):
    """Cambios de la hoja y del árbol, para enseñarlos antes de adoptarlos."""
    lineas=["Se quita "+titulo(antes,n)+"." for n in numeros(antes) if n not in numeros(v)]
    texto=lambda x:x if isinstance(x,str) else num(x)
    return "\n".join(lineas+[p["label"]+": "+texto(antes[k])+" → "+texto(v[k]) for k,p in parametros(v) if k in antes and antes[k]!=v[k]])

def podar(doc):
    """Olvida lo borrado por el alumno y vuelve a enlazar lo que se apoyaba en ello."""
    from . import receta
    if not _borrados(doc):return
    body=doc.Cuerpo;vivos={o.Name for o in body.Group}
    _guardar(doc,{k:x for k,x in _registro(doc).items() if k in vivos})
    anotado=receta.registro(doc)
    if anotado:
        for a in anotado:a["operaciones"]=[x for x in a["operaciones"] if x in vivos]
        doc.Parametros.OperacionesCotas=json.dumps(anotado)
    _enlazar(body)

def _enlazar(body):
    cadena=_cadena(body)
    for previa,o in zip(cadena,cadena[1:]):
        if o.BaseFeature is None:o.BaseFeature=previa
        if o.TypeId in REDONDEAN and hasattr(o,"EtapaCotas3D") and (not o.Base or o.Base[0]!=o.BaseFeature):
            o.Base=(o.BaseFeature,list(o.Base[1]) if o.Base else [])
    if body.Tip is None and cadena:body.Tip=cadena[-1]

def alteradas(doc):
    """Nombres de los pasos que el alumno ha cambiado por dentro en FreeCAD."""
    registro=_registro(doc);claves=[]
    for o in doc.Cuerpo.Group:
        dato=registro.get(o.Name)
        if dato and dato[0] not in claves and _firma(o)!=dato[2]:claves.append(dato[0])
    return {c:nombre_paso(doc,c) for c in claves}

def nombre_paso(doc,clave):
    registro=_registro(doc)
    return [o.Label for o in _cadena(doc.Cuerpo) if registro.get(o.Name,[None])[0]==clave][-1]

def intercaladas(doc):
    """Operaciones del alumno que están entre las de Cotas3D."""
    registro=_registro(doc);cadena=_cadena(doc.Cuerpo)
    ultima=max(i for i,o in enumerate(cadena) if o.Name in registro)
    return [o for o in cadena[:ultima] if o.Name not in registro]

def cambios_de_forma(doc,v,forma):
    """Comprueba la pieza frente a sus cotas. Si no coincide porque el alumno la ha cambiado en el árbol, manda FreeCAD:
    devuelve los nombres de lo que ha cambiado. Si no hay cambios suyos que lo expliquen, es un error."""
    try:
        verificar(forma,v)
        return []
    except ValueError:
        cambios=list(alteradas(doc).values())
        if not cambios and not intercaladas(doc):raise
        return cambios

def elegir_aristas(operaciones,v,alteradas=()):
    """Vuelve a elegir las aristas de los bordes por su posición, en el orden del árbol."""
    for op in operaciones:
        if op.TypeId not in REDONDEAN or not hasattr(op,"EtapaCotas3D") or op.EtapaCotas3D in alteradas:continue
        previa=op.Base[0]
        if previa.Shape.isNull():continue
        buenas=aristas(previa.Shape,op.EtapaCotas3D,v["height"])
        if list(op.Base[1])!=buenas or "Invalid" in op.State:
            op.Base=(previa,buenas);op.recompute()
            _anotar(op.Document,[op])

def actualizar(doc,antes,v,ajenas):
    """Lleva el cuerpo a las cotas nuevas. Rehace solo los pasos que cambian de forma y deja los demás como están."""
    from . import receta
    from .modelo import App
    body=doc.Cuerpo;viejas,nuevas=etapas(antes),etapas(v)
    enteros={dato[0] for dato in _registro(doc).values()}-set(_borrados(doc))
    cambian=[k for k in viejas if k in enteros and viejas[k]!=nuevas.get(k)]
    suyas=alteradas(doc)
    if "base" in cambian:cambian=[k for k in viejas if k in enteros] # Con otra base cambian todas las posiciones.
    for k in cambian:
        if k in suyas and (k in nuevas or "base" in cambian):
            raise ValueError("«"+suyas[k]+"» tiene cambios hechos en FreeCAD y habría que rehacer ese paso. Bórralo en el árbol de FreeCAD o deja sus opciones como estaban.")
    faltan=[k for k in nuevas if k in cambian or k not in enteros]
    if not cambian and not faltan:
        doc.recompute();elegir_aristas(body.Group,v,suyas);doc.recompute()
        return
    borrar=[o for o in body.Group if getattr(o,"EtapaCotas3D",None) in cambian]
    if "base" in cambian:
        receta.rehacer(doc,body,borrar,lambda:construir_etapas(body,v,list(nuevas)))
    else:
        receta.comprobar_apoyos(doc,body,borrar)
        final=body.Tip if body.Tip in ajenas else None
        for o in [o for o in reversed(body.Group) if o in borrar]:_quitar(body,o)
        # Lo que queda debe estar bien antes de construir encima: los bordes eligen sus aristas en la forma nueva.
        doc.recompute();elegir_aristas(body.Group,v,suyas);doc.recompute()
        orden=list(nuevas)
        for k in faltan:
            anteriores=orden[:orden.index(k)]
            body.Tip=[o for o in _cadena(body) if getattr(o,"EtapaCotas3D",None) in anteriores][-1]
            construir_etapas(body,v,[k])
            _reenganchar(body)
            if not k.startswith("op"):doc.recompute();elegir_aristas(body.Group,v,suyas)
        body.Tip=final or _cadena(body)[-1]
        doc.recompute();elegir_aristas(body.Group,v,suyas)
    vivos={o.Name for o in body.Group}
    _guardar(doc,{k:x for k,x in _registro(doc).items() if k in vivos})
    receta.registrar(doc,ajenas)
    doc.recompute()
    if App.GuiUp:
        for o in body.Group:
            if o not in ajenas or o.isDerivedFrom("PartDesign::Feature"):o.ViewObject.Visibility=(o==body.Tip)

def _quitar(body,o):
    """Borra un objeto y apoya en la operación anterior lo que se apoyaba en él."""
    if _es_operacion(o.TypeId):
        previa=getattr(o,"BaseFeature",None)
        for q in body.Group:
            if q is o or getattr(q,"BaseFeature",None)!=o:continue
            if q.TypeId in REDONDEAN and q.Base and q.Base[0]==o:q.Base=(previa,list(q.Base[1]))
            q.BaseFeature=previa
    body.removeObject(o)
    body.Document.removeObject(o.Name)

def _reenganchar(body):
    """Tras intercalar un paso, los bordes siguientes redondean la forma nueva."""
    cadena=_cadena(body)
    for previa,o in zip(cadena,cadena[1:]):
        if o.BaseFeature!=previa:o.BaseFeature=previa
        if o.TypeId in REDONDEAN and hasattr(o,"EtapaCotas3D") and o.Base and o.Base[0]!=previa:o.Base=(previa,list(o.Base[1]))
