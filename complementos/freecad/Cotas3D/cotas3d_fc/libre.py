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
from . import ventilacion
from .letras import caras as letras, medida

CATALOGO=json.loads(Path(__file__).with_name("libre.json").read_text(encoding="utf-8"))
CARAS=CATALOGO["caras"]
NOMBRES={"Taladro":"Taladro","Hueco":"Hueco o ranura","Rejilla":"Rejilla","Saliente":"Saliente","Texto":"Texto","Pestaña":"Pestaña"}
BORDES=(("inner","Ángulo interior"),("corner","Esquinas"),("top","Borde superior"),("bottom","Borde inferior"))
LETRAS=re.compile(r"[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}")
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
    # A una pieza anterior pueden faltarle las cotas nuevas: valen su valor de partida, que la deja como estaba.
    dato=lambda k,p:v.get(k,p["value"]) if p.get("nueva") else v[k]
    return {"n":n,"type":tipo,**{p["id"]:dato("op%d_%s"%(n,p["id"]),p) for p in CATALOGO["operaciones"][tipo]}}

def es_pared(base,cara):
    """Las caras verticales se imprimen de pie."""
    return CARAS[base].get(cara,{"v":[0,0,0]})["v"][2]==1

def caras(base,tipo):
    """Una pestaña nace de una cara horizontal: en una pared quedaría en el aire al imprimir."""
    return [c for c in CARAS[base] if tipo!="Pestaña" or not es_pared(base,c)]

def nuevas(v):
    return {k:p["value"] for k,p in parametros(v) if p.get("nueva")}

def completar(v):
    return {**nuevas(v),**v}

def ajustar(antes,v):
    """Las cotas nuevas entran en una rejilla anterior solo cuando la cambian: así su árbol no se rehace sin motivo."""
    v=completar(v)
    for n in numeros(v):
        clave="op%d_"%n
        if v[clave+"type"]!="Rejilla" or antes.get(clave+"type")!="Rejilla" or clave+"ang" in antes:continue
        if v[clave+"mesh"]!="Texto" and not v[clave+"ang"]:v={k:x for k,x in v.items() if k not in (clave+"ang",clave+"text",clave+"size")}
    return v

def _presentes(v):
    return [(k,p) for k,p in parametros(v) if k in v or not p.get("nueva")]

def titulo(v,n):
    return NOMBRES[v["op%d_type"%n]]+" "+str(n)

def lugares(base,tipo,cara):
    cara=CARAS[base].get(cara) if isinstance(cara,str) else None
    if cara and "rect" not in cara:return ["Centrado","Desde el centro"]+(["En círculo"] if tipo=="Taladro" else [])
    return ["Centrado","Desde los bordes"]+(["En las esquinas"] if tipo not in ("Rejilla","Texto","Pestaña") else [])

def parametros(v):
    """Pares (clave, regla) de todas las cotas del diseño, en el orden de la hoja."""
    if not isinstance(v.get("base"),str) or v["base"] not in CATALOGO["bases"]:raise ValueError("Elige una base: "+", ".join(CATALOGO["bases"])+".")
    lista=[("base",{"id":"base","label":"Base","choices":list(CATALOGO["bases"])})]+[(p["id"],p) for p in CATALOGO["bases"][v["base"]]]
    for n in numeros(v):
        tipo=v["op%d_type"%n]
        if not isinstance(tipo,str) or tipo not in CATALOGO["operaciones"]:raise ValueError("Operación desconocida: "+str(tipo)[:40]+".")
        lista.append(("op%d_type"%n,{"id":"type","label":titulo(v,n)+" · Tipo","choices":[tipo]}))
        for p in CATALOGO["operaciones"][tipo]:
            if p["id"]=="face":p={**p,"choices":caras(v["base"],tipo)}
            if p["id"]=="ang" and es_pared(v["base"],v.get("op%d_face"%n)):
                p={**p,"min":-CATALOGO["anguloPared"],"max":CATALOGO["anguloPared"],"motivo":CATALOGO["motivoAngulo"]}
            if p["id"]=="place":p={**p,"choices":lugares(v["base"],tipo,v.get("op%d_face"%n))}
            lista.append(("op%d_%s"%(n,p["id"]),{**p,"label":titulo(v,n)+" · "+p["label"]}))
    return lista

def interviene(v,k):
    """Indica si una cota cuenta con las opciones elegidas, como en el Taller."""
    m=CLAVE.fullmatch(k)
    if not m:return k not in ("cornerR","topR","bottomR","innerR") or v[k[:-1]]!="Sin borde"
    o=operacion(v,int(m.group(1)));k=m.group(2);saliente=o["type"]=="Saliente"
    suelto=o["place"]=="Centrado" or o["place"].startswith("Desde")
    fondo=not saliente or o["bore"]=="Con taladro"
    if k=="type":return False
    if k=="face":return len(caras(v["base"],o["type"]))>1
    if k=="end":return fondo
    if k=="depth":return o["end"]=="Ciego" and fondo
    if k=="bd":return o["bore"]=="Con taladro"
    if saliente and k in ("w","l"):return o["form"]=="Rectangular"
    if saliente and k=="d":return o["form"]=="Cilíndrico"
    if k=="sink":return bocas(o)>0
    if k in ("x","y"):return o["place"].startswith("Desde")
    if k=="margin":return o["place"]=="En las esquinas"
    if k in ("pcd","count"):return o["place"]=="En círculo"
    if k in ("cols","rows"):return suelto
    if k=="px":return suelto and o["cols"]>1
    if k=="py":return suelto and o["rows"]>1
    if o["type"]=="Rejilla":
        if k in ("w","l","opening","bar"):return o["mesh"]!="Texto"
        if k in ("text","size"):return o["mesh"]=="Texto"
        if k=="dir":return o["mesh"]=="Ranuras" and o["dir"]=="A lo largo de X"
        if k=="ang":return o["mesh"]=="Ranuras" and o["dir"]!="A lo largo de X"
    return True

def alias(clave):
    """Nombre de la cota en la hoja Parametros."""
    m=CLAVE.fullmatch(clave)
    grupos=CATALOGO["operaciones"].values() if m else CATALOGO["bases"].values()
    corta=m.group(2) if m else clave
    for lista in grupos:
        for p in lista:
            if p["id"]==corta and "alias" in p:return ("Op"+m.group(1) if m else "")+p["alias"]
    return "Opcion"+clave

def nombre_borde(v,k):
    return "Puntas de las alas" if k=="corner" and v["base"]=="Perfil en L" else dict(BORDES)[k]

def _suma(v,forma):
    return sum(x*v[k] for k,x in forma.items())

def cara(v,o):
    """La cara de una operación con sus medidas ya calculadas. «n» es la normal, hacia fuera."""
    c=CARAS[v["base"]][o["face"]];u,w=c["u"],c["v"]
    return {"o":[_suma(v,f) for f in c["o"]],"u":u,"v":w,"n":[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],
            "rect":[_suma(v,f) for f in c["rect"]] if "rect" in c else None,"fondo":_suma(v,c["fondo"])}

def _centro(c):
    return ((c["rect"][0]+c["rect"][2])/2,(c["rect"][1]+c["rect"][3])/2) if c["rect"] else (0,0)

def centros(v,o):
    """Centros en las coordenadas de la cara."""
    c=cara(v,o)
    if o["place"]=="En las esquinas":
        m=o["margin"];x0,y0,x1,y1=c["rect"]
        return [(x0+m,y0+m),(x1-m,y0+m),(x1-m,y1-m),(x0+m,y1-m)]
    if o["place"]=="En círculo":
        return [(o["pcd"]/2*math.cos(2*math.pi*k/o["count"]),o["pcd"]/2*math.sin(2*math.pi*k/o["count"])) for k in range(int(o["count"]))]
    medio=o["place"]=="Centrado";cx,cy=_centro(c)
    cols,rows=int(o.get("cols",1)),int(o.get("rows",1));px,py=o.get("px",0),o.get("py",0)
    return [(cx+(i-(cols-1)/2)*px if medio else o["x"]+i*px,cy+(j-(rows-1)/2)*py if medio else o["y"]+j*py) for j in range(rows) for i in range(cols)]

# Hacia dónde queda la pestaña desde el borde de la placa: al contrario que su gancho.
FUERA={"Izquierda":(1,0),"Derecha":(-1,0),"Delante":(0,1),"Detrás":(0,-1)}
DOBLA_MAX=4

def pestana(o):
    """Medidas y perfil de una pestaña, como en js/libre.js: (distancia desde el borde de la placa, altura) con sus fórmulas."""
    vuelo=o["gap"]+o["hook"];punta=o["under"]+o["board"]+.1+o["hook"];alto=punta+.4+2*vuelo;atras=o["gap"]+o["tt"]
    return {"fuera":FUERA[o["look"]],"alto":alto,"desde":-o["hook"],"hasta":atras+max(.8,o["hook"]),"dobla":150*o["tt"]*o["hook"]/punta**2,
            "perfil":[(o["gap"],0),(o["gap"],punta-vuelo),(-o["hook"],punta),(-o["hook"],punta+.4),(o["gap"],alto),(atras,alto),(atras,.8),(atras+.8,0)]}

def sobresale(o):
    return o["type"] in ("Saliente","Pestaña") or o["type"]=="Texto" and o["mode"]=="En relieve"

def _talla(v,k):
    return v[k+"R"] if v.get(k,"Sin borde")!="Sin borde" else 0

def _holgura(v,o,x,y,corta=None):
    """Distancia al contorno en el que cabe la operación; positiva por dentro. Igual que en js/libre.js."""
    if corta is None:corta=not sobresale(o)
    base,lado,c=v["base"],o["face"],cara(v,o);t,b,r,i=(_talla(v,k) for k in ("top","bottom","corner","inner"))
    hondo=o["carve"] if o["type"]=="Texto" else o["depth"]-(o["rise"] if o["type"]=="Saliente" else 0) if o.get("end")=="Ciego" else math.inf
    abajo=b if corta and hondo>c["fondo"]-b else 0
    encima=0 if o["type"]=="Saliente" and corta else t
    recta=lambda x0,y0,x1,y1:min(x-x0,x1-x,y-y0,y1-y)
    def matada(x0,y0,x1,y1,delante=True,detras=True):
        d=recta(x0,y0,x1,y1);m=min(x-x0,x1-x)
        for hay,p in ((delante,y-y0),(detras,y1-y)):
            if not hay or not r:continue
            if v["corner"]=="Chaflán":d=min(d,(m+p-r)/math.sqrt(2))
            elif m<r and p<r:d=min(d,r-math.hypot(r-m,r-p))
        return d
    if base=="Perfil en L":
        return matada(0,0,v["length"],v["width"]-v["wall"]-i,True,False) if lado=="Ala horizontal" else matada(0,v["wall"]+i,v["length"],v["height"],False,True)
    if lado=="Suelo":return min(recta(*c["rect"]),matada(0,0,v["length"],v["width"])-abajo if corta else math.inf)
    if lado=="Superior":
        e=max(encima,abajo)
        if base=="Placa":return matada(0,0,v["length"],v["width"])-e
        if base=="Cilindro":return v["outer"]/2-e-math.hypot(x,y)
        return min(v["flat"]/2-x*math.cos(n)-y*math.sin(n) for n in (math.radians(30+60*k) for k in range(6)))-e
    l=max(r,v.get("wall",0))
    return recta(l,max(b,v.get("floor",0)),c["rect"][2]-l,v["height"]-t)

def aberturas(w,l,mesh,dir,opening,bar,ang=0,*_):
    """Aberturas de la rejilla respecto a su centro: (x, y, ancho, largo), (x, y, radio) si son agujeros o la lista de
    vértices de cada ranura girada."""
    tramos=lambda t:int(math.floor((t+bar)/(opening+bar)+1e-9));paso=opening+bar
    eje=lambda k,n:(k-(n-1)/2)*paso
    if mesh=="Agujeros":
        nx,ny=tramos(w),tramos(l)
        return [(eje(i,nx),eje(j,ny),opening/2) for j in range(ny) for i in range(nx)]
    if ang and dir=="A lo largo de Y":return ventilacion.tiras(w,l,opening,bar,ang)
    if dir=="A lo largo de Y":
        n=tramos(w);return [(eje(i,n),0,opening,l) for i in range(n)]
    n=tramos(l);return [(0,eje(j,n),w,opening) for j in range(n)]

MALLA=("w","l","mesh","dir","opening","bar")
CALADA=(*MALLA,"ang","text","size")

def paso_rejilla(o):
    """Superficie abierta, en mm²."""
    if o["mesh"]=="Texto":return ventilacion.calado(o["text"],o["size"])[1]
    return sum(math.pi*a[2]**2 if len(a)==3 and o["mesh"]=="Agujeros" else ventilacion.area(a) if isinstance(a,list) else a[2]*a[3] for a in aberturas(*(o[k] for k in CALADA)))

def bocas(o):
    """Cuántas bocas del taladro llevan avellanado."""
    return ("Avellanado","Avellanado por las dos caras").index(o["seat"])+1 if o.get("seat","Sin avellanar")!="Sin avellanar" else 0

def _silueta(o):
    """Radio, o medidas en X y en Y, de lo que ocupa cada forma en la cara."""
    if o["type"]=="Taladro":return (max(o["sink"],o["d"]) if bocas(o) else o["d"])/2,0,0
    if o.get("form")=="Cilíndrico":return o["d"]/2,0,0
    if o["type"]=="Texto" or o.get("mesh")=="Texto":return (0,*medida(o["text"],o["size"]))
    return 0,o["w"],o["l"]

def _separacion(a,b):
    """Distancia entre dos siluetas (x, y, radio, ancho, alto); negativa si se cruzan."""
    dx=abs(a[0]-b[0])-a[3]/2-b[3]/2;dy=abs(a[1]-b[1])-a[4]/2-b[4]/2
    return (math.hypot(max(dx,0),max(dy,0)) if dx>0 or dy>0 else max(dx,dy))-a[2]-b[2]

def _siluetas(v,o):
    if o["type"]=="Pestaña":
        p=pestana(o);dx,dy=p["fuera"];m=(p["desde"]+p["hasta"])/2;largo=p["hasta"]-p["desde"]
        return [(x+dx*m,y+dy*m,0,*((largo,o["tw"]) if dx else (o["tw"],largo))) for x,y in centros(v,o)]
    s=_silueta(o)
    return [(x,y,*s) for x,y in centros(v,o)]

def _chocan(v,a,b):
    """En el perfil en L, lo que sale de un ala puede chocar con lo que sale de la otra."""
    if v["base"]!="Perfil en L" or a["face"]==b["face"]:return False
    if a["face"]=="Ala vertical":a,b=b,a
    pared=CATALOGO["pared"];sale=lambda o:o["carve"] if o["type"]=="Texto" else pestana(o)["alto"] if o["type"]=="Pestaña" else o["rise"]
    for x,y,pr,pw,pl in _siluetas(v,a):
        for x2,y2,qr,qw,ql in _siluetas(v,b):
            if (abs(x-x2)-(pr or pw/2)-(qr or qw/2)<pared and v["width"]-v["wall"]-sale(b)-(y+(pr or pl/2))<pared
                and y2-(qr or ql/2)-(v["wall"]+sale(a))<pared):return True
    return False

def _por_detras(v,o,face):
    """Las bocas avellanadas de detrás, medidas en la cara de enfrente. Vacío si por ahí no hay ninguna cara."""
    a=cara(v,o);b=cara(v,{"face":face});bocas=[]
    for x,y in centros(v,o):
        p=[a["o"][i]+a["u"][i]*x+a["v"][i]*y-a["n"][i]*a["fondo"]-b["o"][i] for i in range(3)]
        hacia=lambda e:sum(q*k for q,k in zip(p,e))
        if abs(hacia(b["n"]))<1e-6:bocas.append((hacia(b["u"]),hacia(b["v"]),o["sink"]/2,0,0))
    return bocas

def cuantos(o):
    if o["type"]=="Texto" or o.get("mesh")=="Texto":return len(o["text"])
    if o["type"]=="Rejilla":return len(aberturas(*(o[k] for k in CALADA)))
    return 4 if o["place"]=="En las esquinas" else int(o["count"]) if o["place"]=="En círculo" else int(o["cols"]*o["rows"])

def _validar_base(v):
    pared=CATALOGO["pared"];base=v["base"]
    menor=v["outer"] if base=="Cilindro" else v["flat"] if base=="Hexágono" else min(v["length"],v["width"])
    con=lambda k:_talla(v,k)>0
    def pasa(x,nombre,maximo):
        if x>maximo+1e-9:raise ValueError(nombre+": "+num(x)+" mm no cabe. El máximo es "+num(max(0,math.floor(maximo*10+1e-6)/10))+" mm.")
    tope=lambda k,nombre,maximo:con(k) and pasa(v[k+"R"],nombre,maximo)
    if base=="Perfil en L":
        ala=min(v["width"],v["height"])-v["wall"]
        pasa(v["wall"],"Espesor",min(v["width"],v["height"])-1)
        tope("inner","Ángulo interior",ala-pared);tope("corner","Puntas de las alas",min(v["length"]/2,ala)-pared)
        suma=_talla(v,"inner")+_talla(v,"corner")
        if suma>ala-pared+1e-9:
            raise ValueError("El ángulo interior y las puntas de las alas suman "+num(suma)+" mm. El máximo es "+num(max(0,math.floor((ala-pared)*10+1e-6)/10))+" mm.")
        return
    # Al matar una esquina por fuera, la pared se queda más fina frente a la esquina de dentro.
    mata=lambda k,a,b:a+b-math.sqrt(2)*pared if v[k]=="Chaflán" else a+b-pared+math.sqrt(2*(a-pared)*(b-pared))
    if base=="Caja abierta":
        pasa(v["wall"],"Espesor de las paredes",(menor-1)/2);pasa(v["floor"],"Espesor del suelo",v["height"]-1)
        if con("corner"):tope("corner","Esquinas",mata("corner",v["wall"],v["wall"]))
    tope("corner","Esquinas",menor/2-pared)
    for k,nombre in BORDES[2:]:
        tope(k,nombre,min(menor/2-pared,v["height"]-pared))
        if con(k) and con("corner"):
            cabe=v["cornerR"]
            if v["corner"]=="Chaflán":cabe=min(cabe,math.floor((menor-2*cabe-.1)/.8285*10+1e-6)/10)
            elif v[k]=="Chaflán":cabe=round((cabe-.1)*10)/10 # Igual que el radio de la esquina acabaría en una punta.
            if v[k+"R"]>cabe+1e-9:
                raise ValueError(nombre+": "+num(v[k+"R"])+" mm no cabe. Con esquinas de "+num(v["cornerR"])+" mm, el máximo es "+num(cabe)+" mm.")
    if base=="Caja abierta" and con("bottom"):
        r,w=_talla(v,"corner"),v["wall"]
        esquina=min(w,(2*w-r)/math.sqrt(2)) if v["corner"]=="Chaflán" else r-math.sqrt(2)*(r-w) if r>w else w
        tope("bottom","Borde inferior",mata("bottom",max(esquina,pared),v["floor"]))
    suma=_talla(v,"top")+_talla(v,"bottom")
    if suma>v["height"]-pared+1e-9:
        raise ValueError("Los bordes superior e inferior suman "+num(suma)+" mm. Deben dejar al menos "+num(pared)+" mm de los "+num(v["height"])+" mm de altura.")

def _mayor_calado(v,o):
    """Mayor letra, en pasos de 0,1 mm, con la que cabe un texto calado en su sitio."""
    def cabe(t):
        x={**o,"size":t/10};(cx,cy,_,ancho,alto),=_siluetas(v,x)
        return min(_holgura(v,x,cx+a*ancho/2,cy+b*alto/2) for a in (-1,1) for b in (-1,1))>=CATALOGO["pared"]-1e-9
    a,b=0,round(o["size"]*10)
    while b-a>1:
        m=(a+b)//2
        if cabe(m):a=m
        else:b=m
    return a/10

def _validar_operacion(v,n):
    pared=CATALOGO["pared"];o=operacion(v,n);c=cara(v,o);ciego=o.get("end")=="Ciego";perforado=o.get("bore")=="Con taladro"
    def falla(texto):raise ValueError(titulo(v,n)+". "+texto)
    total=c["fondo"]+(o["rise"] if o["type"]=="Saliente" else 0)
    if (o["type"]!="Saliente" or perforado) and ciego and o["depth"]>total-pared+1e-9:
        falla("La profundidad debe dejar "+num(pared)+" mm de fondo. El máximo es "+num(max(0,total-pared))+" mm.")
    if o["type"]=="Texto" and o["mode"]=="Grabado" and o["carve"]>c["fondo"]-pared+1e-9:
        falla("El grabado debe dejar "+num(pared)+" mm de fondo. El máximo es "+num(max(0,c["fondo"]-pared))+" mm.")
    if bocas(o):
        if bocas(o)==2 and ciego:falla("El avellanado por las dos caras necesita un taladro pasante.")
        if o["sink"]<=o["d"]:falla("El avellanado de "+num(o["sink"])+" mm debe ser mayor que el taladro de "+num(o["d"])+" mm.")
        fondo=o["depth"] if ciego else c["fondo"]
        if bocas(o)==2 and o["sink"]-o["d"]>=fondo-1e-6:
            falla("Los dos avellanados suman "+num(o["sink"]-o["d"])+" mm de profundidad y deben quedar por debajo de los "+num(fondo)+" mm que atraviesa el taladro.")
        if (o["sink"]-o["d"])/2>=fondo-1e-6:
            falla("El avellanado llega a "+num((o["sink"]-o["d"])/2)+" mm de profundidad y debe quedar por encima de "+num(fondo)+" mm.")
    if o["type"]=="Pestaña" and pestana(o)["dobla"]>DOBLA_MAX:
        falla("La pestaña se doblaría un "+num(math.floor(pestana(o)["dobla"]*10+.5)/10)+" % y se partiría. El máximo es "+str(DOBLA_MAX)+" %: sube los apoyos o reduce el grosor o el gancho.")
    lista=_siluetas(v,o);_,_,radio,ancho,alto=lista[0]
    if radio:ancho=alto=2*radio
    if perforado and o["bd"]>min(ancho,alto)-2*pared+1e-9:falla("El taladro de "+num(o["bd"])+" mm debe dejar "+num(pared)+" mm de pared en el saliente.")
    if o["type"]=="Rejilla":
        giro=o["ang"]*math.pi/180
        corto=min(o["w"],o["l"]) if o["mesh"]=="Agujeros" else o["l"] if o["dir"]=="A lo largo de X" else o["w"]*abs(math.cos(giro))+o["l"]*abs(math.sin(giro))
        if o["mesh"]!="Texto" and (o["opening"]>corto+1e-9 or not aberturas(*(o[k] for k in CALADA))):falla("La abertura de "+num(o["opening"])+" mm no cabe en la rejilla.")
    elif o["place"]=="En círculo":
        cuerda=o["pcd"]*math.sin(math.pi/o["count"])
        if cuerda<ancho+pared:falla("Los taladros se tocan: hay "+num(round(cuerda,2))+" mm entre centros y hacen falta "+num(ancho+pared)+" mm.")
    elif o["place"]=="En las esquinas":
        x0,y0,x1,y1=c["rect"]
        if min(x1-x0-2*o["margin"]-ancho,y1-y0-2*o["margin"]-alto)<pared-1e-9:falla("Los de las esquinas se tocan. Reduce el margen.")
    else:
        for eje,veces,paso,lado in (("X","cols","px",ancho),("Y","rows","py",alto)):
            if o.get(veces,1)>1 and o[paso]<lado+pared-1e-9:
                falla("El paso "+eje+" debe ser de al menos "+num(lado+pared)+" mm para que no se toquen.")
    def margen(x,y):
        if radio:d=_holgura(v,o,x,y)-radio
        else:d=min(_holgura(v,o,x+a*ancho/2,y+b*alto/2) for a in (-1,1) for b in (-1,1))
        return min(d,_holgura(v,o,x,y,True)-o["bd"]/2) if perforado else d
    if min(margen(x,y) for x,y,*_ in lista)<pared-1e-9:
        if o.get("mesh")=="Texto":
            maximo=_mayor_calado(v,o)
            if maximo<CATALOGO["letraCalada"]:falla("«"+o["text"]+"» no cabe calado ahí: la letra más pequeña que se imprime bien es de "+num(CATALOGO["letraCalada"])+" mm. Usa menos letras, otra posición o una cara mayor.")
            falla("«"+o["text"]+"» de "+num(o["size"])+" mm no cabe calado ahí. El tamaño máximo es "+num(maximo)+" mm.")
        falla("No cabe en la cara: debe quedar a "+num(pared)+" mm o más del borde.")
    # Lo que sobresale no puede cruzarse con nada: así el orden de la lista no cambia la pieza.
    for m in numeros(v):
        if m==n:continue
        otra=operacion(v,m)
        if not sobresale(o) and not sobresale(otra):continue
        detras=lambda a,b:bocas(a)==2 and sobresale(b) and any(_separacion(p,s)<pared-1e-9 for p in _por_detras(v,a,b["face"]) for s in _siluetas(v,b))
        if detras(o,otra):falla("El avellanado de la otra cara se cruza con «"+titulo(v,m)+"». Deja al menos "+num(pared)+" mm entre los dos.")
        if detras(otra,o):falla("Se cruza con el avellanado de «"+titulo(v,m)+"», que también sale por esta cara. Deja al menos "+num(pared)+" mm entre los dos.")
        if (any(_separacion(a,b)<pared-1e-9 for b in _siluetas(v,otra) for a in lista) if otra["face"]==o["face"]
            else sobresale(o) and sobresale(otra) and _chocan(v,o,otra)):
            falla("Se cruza con «"+titulo(v,m)+"». Deja al menos "+num(pared)+" mm entre las dos.")

def comprobar_opcion(p,x):
    if not isinstance(x,str) or x not in p["choices"]:raise ValueError(p["label"]+". Elige "+" / ".join(p["choices"])+".")

def validar(v):
    """Comprueba el diseño con las reglas del Taller y devuelve solo sus cotas."""
    if not isinstance(v,dict):raise ValueError("Faltan las cotas de la pieza.")
    limpio={}
    for clave,p in parametros(v):
        if clave not in v:
            if p.get("nueva"):continue
            raise ValueError("Falta "+clave+".")
        x=limpio[clave]=v[clave]
        if "choices" in p:
            comprobar_opcion(p,x)
            continue
        if "min" not in p:
            if not isinstance(x,str) or not LETRAS.fullmatch(x) or not x.strip():
                raise ValueError(p["label"]+" admite de 1 a 12 letras, cifras, espacios o guiones y debe contener algún carácter visible.")
            continue
        if type(x) not in (int,float) or not math.isfinite(x):raise ValueError("Introduce un número en "+p["label"]+".")
        if not p["min"]<=x<=p["max"]:
            raise ValueError("Revisa "+p["label"]+". Valor introducido: "+num(x)+". El intervalo permitido es de "+num(p["min"])+" a "+num(p["max"])+"."+(" "+p["motivo"] if "motivo" in p else ""))
        if p["step"]==1:
            if x!=int(x):raise ValueError(p["label"]+" requiere un entero. Has indicado "+num(x)+".")
            limpio[clave]=int(x)
    v=limpio;lista=numeros(v)
    _validar_base(v)
    if len(lista)>CATALOGO["maxOperaciones"]:
        raise ValueError("La pieza admite "+str(CATALOGO["maxOperaciones"])+" operaciones y tiene "+str(len(lista))+".")
    total=0
    for n in lista:
        _validar_operacion(v,n)
        total+=cuantos(operacion(v,n))
        if total>CATALOGO["maxAgujeros"]:
            raise ValueError(titulo(v,n)+". La pieza admite "+str(CATALOGO["maxAgujeros"])+" formas repetidas en total y con esta operación suma "+str(total)+".")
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
    if clave.endswith("_ang"):return "="+str(x)+" deg"
    return ("=" if x<0 else "")+str(x)+" mm" # FreeCAD guarda «-5 mm» como texto si no va como fórmula.

def _medida(x,unidad="mm"):
    """Número de una celda. Entiende también lo tecleado sin unidad o que FreeCAD ha dejado como texto."""
    if isinstance(x,str):
        from FreeCAD import Units
        try:x=Units.Quantity(x.replace(",","."))
        except Exception:return x
        if x.Unit!=(Units.Angle if unidad=="deg" else Units.Length) and x.Unit!=Units.Quantity("1").Unit:return str(x)
        return x.Value
    return float(x) if isinstance(x,(int,float)) else x.getValueAs(unidad).Value

def crear_hoja(hoja,v):
    for fila,(clave,p) in enumerate(_presentes(v),1):_escribir(hoja,fila,clave,p,v[clave])

def _celdas(hoja):
    """Celda de cada cota, por su nombre."""
    return {a:c for c in hoja.getUsedCells() for a in [hoja.getAlias(c)] if a}

def leer_hoja(hoja):
    celdas=_celdas(hoja);v={"base":getattr(hoja,"Opcionbase",None)}
    for a in celdas:
        if CLAVE.fullmatch(a[6:]) and a.startswith("Opcion") and a.endswith("_type"):v[a[6:]]=getattr(hoja,a)
    for clave,p in parametros(v):
        a=alias(clave)
        if a not in celdas and p.get("nueva"):continue
        if a not in celdas:raise ValueError("Falta "+a+" en la hoja. Para cambiar la base o las operaciones usa Taller.")
        x=getattr(hoja,a);v[clave]=x if "choices" in p else _medida(x,"deg" if p["id"]=="ang" else "mm") if "min" in p else x if isinstance(x,str) else num(x)
    return validar(v)

def actualizar_hoja(hoja,antes,v):
    """Escribe las cotas que cambian. Las filas de lo que se quita se vacían al final, cuando nada las usa."""
    celdas=_celdas(hoja);fila=max([int(re.sub(r"\D","",c)) for c in hoja.getUsedCells()] or [0])
    for clave,p in _presentes(v):
        if clave not in antes:fila+=1;_escribir(hoja,fila,clave,p,v[clave])
        elif antes[clave]!=v[clave]:hoja.set(celdas[alias(clave)],_texto(clave,v[clave]))

def ordenar_hoja(hoja,v):
    """Devuelve su unidad a las cotas tecleadas a mano que FreeCAD no trata como longitud."""
    for a,celda in _celdas(hoja).items():
        for clave,p in _presentes(v):
            if alias(clave)==a and "min" in p and clave.rpartition("_")[2] not in ENTEROS and not hasattr(getattr(hoja,a),"getValueAs"):
                hoja.set(celda,_texto(clave,v[clave]))

def limpiar_hoja(hoja,v):
    quedan={alias(k) for k in v}
    for a,celda in _celdas(hoja).items():
        if a not in quedan:
            hoja.setAlias(celda,"");hoja.clear(celda);hoja.clear("A"+celda[1:])

# Sólido de referencia ---------------------------------------------------------------------
def aristas(forma,borde,v):
    """Aristas de un borde de la base, por su posición: los nombres de FreeCAD cambian al cambiar las cotas."""
    h=v["height"];cerca=lambda a,b:abs(a-b)<1e-6;abre=v["base"]=="Perfil en L"
    def vale(a,b):
        if borde=="inner":return all(cerca(p.y,v["width"]-v["wall"]) and cerca(p.z,v["wall"]) for p in (a,b))
        if borde=="corner" and abre:return cerca(a.x,b.x) and (cerca(a.y,0) and cerca(b.y,0) or cerca(a.z,h) and cerca(b.z,h))
        if borde=="corner":return not cerca(a.z,b.z)
        return all(cerca(p.z,h if borde=="top" else 0) for p in (a,b))
    return ["Edge"+str(i) for i,e in enumerate(forma.Edges,1) if vale(e.Vertexes[0].Point,e.Vertexes[-1].Point)]

def _contorno_l(v):
    """Perfil en L en el plano YZ: posición y expresión de cada vértice."""
    a,h,w=v["width"],v["height"],v["wall"];A,H,W=("Parametros."+alias(k) for k in ("width","height","wall"))
    return [(0,0,None,None),(a,0,A,None),(a,h,A,H),(a-w,h,A+" - "+W,H),(a-w,w,A+" - "+W,W),(0,w,None,W)]

def _contorno_hexagono(v):
    r=v["flat"]/math.sqrt(3);m=v["flat"]/2;F="Parametros."+alias("flat");R=F+" / sqrt(3)"
    x=[(r,R),(r/2,R+" / 2"),(-r/2,"-("+R+" / 2)"),(-r,"-("+R+")"),(-r/2,"-("+R+" / 2)"),(r/2,R+" / 2")]
    y=[(0,None),(m,F+" / 2"),(m,F+" / 2"),(0,None),(-m,"-("+F+" / 2)"),(-m,"-("+F+" / 2)")]
    return [(a[0],b[0],a[1],b[1]) for a,b in zip(x,y)]

def _solido_base(v):
    import Part
    from FreeCAD import Vector as V
    h=v["height"]
    if v["base"]=="Cilindro":return Part.makeCylinder(v["outer"]/2,h)
    if v["base"] in ("Placa","Caja abierta"):return Part.makeBox(v["length"],v["width"],h)
    if v["base"]=="Hexágono":puntos,dir=[V(x,y,0) for x,y,_,_ in _contorno_hexagono(v)],V(0,0,h)
    else:puntos,dir=[V(0,y,z) for y,z,_,_ in _contorno_l(v)],V(v["length"],0,0)
    return Part.Face(Part.makePolygon(puntos+puntos[:1])).extrude(dir)

def _giro(c):
    from FreeCAD import Rotation,Vector
    return Rotation(Vector(*c["u"]),Vector(*c["v"]),Vector(*c["n"]),"ZXY")

def _formas(v,o):
    """Lo que se añade y lo que se quita con una operación. Cada forma mide justo lo que atraviesa."""
    import Part
    from FreeCAD import Vector as V,Placement
    c=cara(v,o);hondo=o["depth"] if o.get("end")=="Ciego" else c["fondo"];pone,quita=[],[]
    recta=lambda plana,x,y,z,alto:(plana.translate(V(x,y,z)),plana.extrude(V(0,0,alto)))[1]
    for x,y in centros(v,o):
        if o["type"]=="Taladro":
            r=o["d"]/2;quita.append(Part.makeCylinder(r,hondo,V(x,y,-hondo)))
            if bocas(o):quita.append(Part.makeCone(r,o["sink"]/2,o["sink"]/2-r,V(x,y,r-o["sink"]/2)))
            if bocas(o)==2:quita.append(Part.makeCone(o["sink"]/2,r,o["sink"]/2-r,V(x,y,-hondo)))
        elif o["type"]=="Texto":
            fuera=sobresale(o)
            (pone if fuera else quita).append(recta(letras([o["text"]],o["size"],[(0,0)]),x,y,0 if fuera else -o["carve"],o["carve"]))
        elif o["type"]=="Pestaña":
            p=pestana(o);dx,dy=p["fuera"];a=o["tw"]/2;puntos=[V(x+dx*d-dy*a,y+dy*d+dx*a,z) for d,z in p["perfil"]]
            pone.append(Part.Face(Part.makePolygon(puntos+puntos[:1])).extrude(V(dy*2*a,-dx*2*a,0)))
        elif o["type"]=="Saliente":
            alto=o["rise"];pone.append(Part.makeCylinder(o["d"]/2,alto,V(x,y,0)) if o["form"]=="Cilíndrico" else recta(_ranura(o["w"],o["l"],False),x,y,0,alto))
            if o["bore"]=="Con taladro":
                baja=o["depth"] if o["end"]=="Ciego" else alto+c["fondo"];quita.append(Part.makeCylinder(o["bd"]/2,baja,V(x,y,alto-baja)))
        else:quita.append(recta(rejilla(*(o[k] for k in CALADA)) if o["type"]=="Rejilla" else _ranura(o["w"],o["l"],o["shape"]=="Redondeados"),x,y,-hondo,hondo))
    sitio=Placement(V(*c["o"]),_giro(c))
    for f in pone+quita:f.Placement=sitio.multiply(f.Placement)
    return pone,quita

@lru_cache(maxsize=32)
def _solido(texto):
    import Part
    v=json.loads(texto);s=_solido_base(v)
    def paso(nombre,hacer):
        try:s=hacer()
        except Exception as exc:raise ValueError(nombre+": no se puede construir con estas medidas. Prueba con un tamaño menor.") from exc
        if s.isNull() or len(s.Solids)!=1 or not s.isValid():raise ValueError(nombre+": no deja una sola pieza. Cambia su tamaño o su posición.")
        return s.Solids[0]
    for k,_ in BORDES:
        if v.get(k,"Sin borde")=="Sin borde":continue
        lados=[s.getElement(e) for e in aristas(s,k,v)];r=v[k+"R"]
        s=paso(nombre_borde(v,k),lambda:s.makeFillet(r,lados) if v[k]=="Redondeo" else s.makeChamfer(r,lados))
    if v["base"]=="Caja abierta":
        w,f=v["wall"],v["floor"];hueco=Part.makeBox(v["length"]-2*w,v["width"]-2*w,v["height"]-f)
        hueco.translate((w,w,f));s=paso("Hueco de la caja",lambda:s.cut(hueco))
    for n in numeros(v):
        pone,quita=_formas(v,operacion(v,n))
        def hacer():
            t=s.fuse(pone) if pone else s
            return t.cut(quita) if quita else t
        s=paso(titulo(v,n),hacer)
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

def rejilla(w,l,mesh,dir,opening,bar,ang=0,text="",size=0):
    """Todas las aberturas de una rejilla en una sola cara compuesta, centrada en el origen."""
    import Part
    from FreeCAD import Vector as V
    if mesh=="Texto":return ventilacion.cara_texto(text,size)
    lista=aberturas(w,l,mesh,dir,opening,bar,ang)
    if lista and isinstance(lista[0],list):return ventilacion.cara_tiras(lista)
    caras=[]
    for a in lista:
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
    if v["base"]=="Caja abierta":pasos["hueco"]=()
    for n in numeros(v):
        o=operacion(v,n);suelto=o["place"] not in ("En las esquinas","En círculo")
        firma=[*(o.get(k) for k in ("type","face","place","end","seat","shape","form","bore","mode","look")),suelto and o.get("cols",1)>1,suelto and o.get("rows",1)>1]
        if o.get("shape")=="Redondeados":firma.append((o["w"]>o["l"])-(o["w"]<o["l"]))
        if o["type"]=="Rejilla":firma.append("op%d_ang"%n in v) # Las anteriores usan otro perfil.
        pasos["op%d"%n]=tuple(firma)
    return pasos

def _hacer_base(body,v):
    from .modelo import circulo,poligono,enlace
    sk=body.newObject("Sketcher::SketchObject","Perfil");largo="Parametros.Altura"
    if v["base"]=="Cilindro":circulo(sk,v["outer"],"Parametros.DiametroExterior")
    elif v["base"]=="Hexágono":poligono(sk,_contorno_hexagono(v))
    elif v["base"]=="Perfil en L":
        sk.Placement.Rotation=_giro({"u":(0,1,0),"v":(0,0,1),"n":(1,0,0)})
        poligono(sk,_contorno_l(v));largo="Parametros.Largo"
    else:
        x,y,ex,ey=v["length"],v["width"],"Parametros.Largo","Parametros.Ancho"
        poligono(sk,[(0,0,None,None),(x,0,ex,None),(x,y,ex,ey),(0,y,None,ey)])
    body.Document.recompute()
    pad=body.newObject("PartDesign::Pad","Base");pad.Profile=sk
    enlace(pad,"Length",largo)
    return "Base · "+v["base"]

def _hacer_hueco(body,v):
    """Interior de la caja. Va detrás de los bordes, que solo redondean por fuera."""
    from FreeCAD import Vector as V
    from .modelo import poligono,enlace
    w,x,y=v["wall"],v["length"]-v["wall"],v["width"]-v["wall"];ew="Parametros."+alias("wall")
    ex,ey="Parametros.Largo - "+ew,"Parametros.Ancho - "+ew
    sk=body.newObject("Sketcher::SketchObject","Interior")
    sk.Placement.Base=V(0,0,v["height"]);enlace(sk,"Placement.Base.z","Parametros.Altura")
    poligono(sk,[(w,w,ew,ew),(x,w,ex,ew),(x,y,ex,ey),(w,y,ew,ey)])
    body.Document.recompute()
    op=body.newObject("PartDesign::Pocket","Hueco");op.Profile=sk
    enlace(op,"Length","Parametros.Altura - Parametros."+alias("floor"))
    return "Hueco de la caja"

def _hacer_borde(body,v,k):
    previa=body.Tip;redondeo=v[k]=="Redondeo"
    op=body.newObject("PartDesign::Fillet" if redondeo else "PartDesign::Chamfer","Borde")
    op.Base=(previa,aristas(previa.Shape,k,v))
    op.setExpression("Radius" if redondeo else "Size","Parametros."+alias(k+"R"))
    return nombre_borde(v,k)+" · "+v[k].lower()

# Las posiciones de la tabla de caras son sumas de cotas. Aquí se escriben como fórmulas de la hoja.
def _por(k,expr):
    return None if not k or expr is None else expr if k==1 else "(%r) * (%s)"%(k,expr)

def _mas(*partes):
    return " + ".join(p for p in partes if p) or None

def _formula(forma,k=1):
    return _mas(*(_por(x*k,"Parametros."+alias(c)) for c,x in forma.items()))

def _hacer_operacion(body,v,n):
    import Part,Sketcher
    from FreeCAD import Vector as V
    from .modelo import cota,poligono
    doc=body.Document;o=operacion(v,n);C=Sketcher.Constraint
    e=lambda k:"Parametros."+alias("op%d_%s"%(n,k))
    esquinas=o["place"]=="En las esquinas";circulo=o["place"]=="En círculo"
    if o["type"]=="Rejilla":
        from .perfiles import Ref,crear
        nueva="op%d_ang"%n in v
        sk=crear(body,titulo(v,n),"ventilacion" if nueva else "rejilla",{dato:Ref("op%d_%s"%(n,k)) for dato,k in zip(("ancho","largo","dibujo","sentido","abertura","separacion","angulo","texto","tamano"),CALADA if nueva else MALLA)},v)
    elif o["type"]=="Texto":
        from .perfiles import Ref,crear
        sk=crear(body,titulo(v,n),"texto",{"texto":Ref("op%d_text"%n),"tamano":Ref("op%d_size"%n)},v)
    else:sk=body.newObject("Sketcher::SketchObject","Centros" if o["type"]=="Taladro" else "Perfil")
    # El croquis se coloca con la hoja y se dibuja alrededor de su origen: así ninguna cota cruza el cero.
    c=cara(v,o);tabla=CARAS[v["base"]][o["face"]];rect=tabla.get("rect")
    medio=[_mas(_formula(rect[i],.5),_formula(rect[i+2],.5)) for i in (0,1)] if rect else [None,None]
    x,y=centros(v,o)[0]
    if esquinas or circulo:x,y=_centro(c)
    pos=[]
    for i,(eje,veces,paso) in enumerate((("x","cols","px"),("y","rows","py"))):
        if o["place"].startswith("Desde"):pos.append(e(eje))
        elif not esquinas and not circulo and o.get(veces,1)>1:pos.append((medio[i] or "0 mm")+" - ("+e(veces)+" - 1) / 2 * "+e(paso))
        else:pos.append(medio[i])
    canto=c
    if o["type"]=="Pestaña":
        # El perfil se dibuja de canto, desde el borde de la placa hacia fuera, y se estira a lo ancho.
        dx,dy=pestana(o)["fuera"];canto={"u":(dx,dy,0),"v":(0,0,1),"n":(dy,-dx,0)};a=o["tw"]/2
        x-=dy*a;y+=dx*a;i=1 if dx else 0
        pos[i]=(pos[i] or "0 mm")+(" + " if (dx if dx else -dy)>0 else " - ")+e("tw")+" / 2"
    def colocar(sk,z=0,ez=None):
        sk.Placement.Rotation=_giro(canto)
        sk.Placement.Base=V(*(c["o"][i]+c["u"][i]*x+c["v"][i]*y+c["n"][i]*z for i in range(3)))
        for i,eje in enumerate("xyz"):
            expr=_mas(_formula(tabla["o"][i]),_por(c["u"][i],pos[0]),_por(c["v"][i],pos[1]),_por(c["n"][i],ez))
            if expr:sk.setExpression("Placement.Base."+eje,expr)
    colocar(sk)
    # Centros en el croquis: uno, el primero del círculo o los de las cuatro esquinas.
    if esquinas:
        dx,dy=((c["rect"][i+2]-c["rect"][i])/2-o["margin"] for i in (0,1))
        ex,ey=(_mas(_formula(rect[i+2],.5),_formula(rect[i],-.5))+" - "+e("margin") for i in (0,1))
        puntos=[(a*dx,b*dy,("-(%s)" if a<0 else "%s")%ex,("-(%s)" if b<0 else "%s")%ey) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))]
    elif circulo:puntos=[(o["pcd"]/2,0,e("pcd")+" / 2",None)]
    else:puntos=[(0,0,None,None)]
    def situar(g,punto,x,y,ex,ey,sk=sk):
        for eje,valor,expr,recta in (("X",x,ex,-2),("Y",y,ey,-1)):
            if expr is None:sk.addConstraint(C("PointOnObject",g,punto,recta))
            else:cota(sk,expr,"Distance"+eje,g,punto,valor)
    def circulos(sk,lado):
        for i,p in enumerate(puntos):
            g=sk.addGeometry(Part.Circle(V(p[0],p[1],0),V(0,0,1),o[lado]/2),False)
            situar(g,3,*p,sk)
            if i:sk.addConstraint(C("Equal",0,g))
            else:cota(sk,e(lado),"Diameter",g,o[lado])
    if o["type"]=="Taladro" or o.get("form")=="Cilíndrico" or o.get("shape")=="Redondeados" and o["w"]==o["l"]:
        circulos(sk,"w" if o["type"]=="Hueco" else "d")
    elif o["type"]=="Pestaña":
        G,H,P=e("gap"),e("hook"),"%s + %s + 0.1 mm + %s"%(e("under"),e("board"),e("hook"))
        T="%s + 0.4 mm + 2 * (%s + %s)"%(P,G,H);A=G+" + "+e("tt")
        formulas=[(G,None),(G,"%s - %s - %s"%(P,G,H)),("-("+H+")",P),("-("+H+")",P+" + 0.4 mm"),(G,T),(A,T),(A,"0.8 mm"),(A+" + 0.8 mm",None)]
        poligono(sk,[(*p,*f) for p,f in zip(pestana(o)["perfil"],formulas)])
    elif o["type"] in ("Hueco","Saliente"):
        w,l=o["w"],o["l"]
        primero=None
        suma=lambda base,signo,t:("" if base is None else base+" ")+("- " if signo<0 else "" if base is None else "+ ")+t
        for px,py,ex,ey in puntos:
            if o.get("shape")!="Redondeados":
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
    nombre=titulo(v,n);fondo=_formula(tabla["fondo"])
    def taladrar(op):
        op.ThreadType=0
        # Mide justo lo que atraviesa: así no toca lo que haya más allá.
        op.DepthType=0;op.DrillPoint=0;op.setExpression("Depth",e("depth") if o.get("end")=="Ciego" else fondo)
        op.setExpression("Diameter",e("d"))
        if bocas(o):
            op.HoleCutType=2;op.HoleCutCountersinkAngle=90;op.setExpression("HoleCutDiameter",e("sink"))
    if o["type"]=="Taladro":
        op=body.newObject("PartDesign::Hole","Taladro");op.Profile=sk;taladrar(op)
    elif sobresale(o):
        op=body.newObject("PartDesign::Pad","Saliente");op.Profile=sk
        op.setExpression("Length",e({"Texto":"carve","Pestaña":"tw"}.get(o["type"],"rise")))
    else:
        op=body.newObject("PartDesign::Pocket","Corte");op.Profile=sk
        op.setExpression("Length",e("carve") if o["type"]=="Texto" else e("depth") if o.get("end")=="Ciego" else fondo)
    doc.recompute()
    originales=[op]
    if o.get("bore")=="Con taladro":
        op.Label=nombre+" · macizo"
        boca=body.newObject("Sketcher::SketchObject","Centros");colocar(boca,o["rise"],e("rise"));circulos(boca,"bd");doc.recompute()
        op=body.newObject("PartDesign::Pocket","Corte");op.Profile=boca
        op.setExpression("Length",e("depth") if o["end"]=="Ciego" else e("rise")+" + "+fondo)
        doc.recompute();originales.append(op)
    elif bocas(o)==2:
        op.Label=nombre+" · una cara"
        # Repite el taladro entero desde la cara de detrás: FreeCAD no admite uno que solo mida lo que su avellanado.
        detras=body.newObject("Sketcher::SketchObject","CentrosDetras");colocar(detras,-c["fondo"],"-("+fondo+")");circulos(detras,"d");doc.recompute()
        op=body.newObject("PartDesign::Hole","BocaDetras");op.Profile=detras;taladrar(op);op.Reversed=True
        doc.recompute();originales.append(op)
    if circulo:
        op.Label=nombre
        polar=body.newObject("PartDesign::PolarPattern","PatronCirculo");polar.Originals=originales
        polar.Axis=(sk,["N_Axis"]);polar.Angle=360
        polar.setExpression("Occurrences",e("count"));body.Tip=polar
        return nombre+" · en círculo"
    ejes=[(recta,veces,paso) for recta,veces,paso in (("H_Axis","cols","px"),("V_Axis","rows","py")) if not esquinas and o.get(veces,1)>1]
    if not ejes:return nombre
    op.Label=nombre;multi=None
    if len(ejes)==2:multi=body.newObject("PartDesign::MultiTransform","Matriz");multi.Originals=originales
    patrones=[]
    for recta,veces,paso in ejes:
        patron=body.newObject("PartDesign::LinearPattern","PatronColumnas" if veces=="cols" else "PatronFilas")
        if multi is None:patron.Originals=originales
        if o["type"]=="Pestaña":
            # El croquis está de canto: sus ejes no son los de la cara.
            i=0 if veces=="cols" else 1;propio="H_Axis" if canto["u"][i] else "N_Axis"
            patron.Direction=(sk,[propio]);patron.Reversed=(canto["u"][i] or canto["n"][i])<0
        else:patron.Direction=(sk,[recta])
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
        nombre=(_hacer_base(body,v) if clave=="base" else _hacer_hueco(body,v) if clave=="hueco" else _hacer_operacion(body,v,int(clave[2:])) if clave.startswith("op") else _hacer_borde(body,v,clave))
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

def _a_medias(v,clave,objetos):
    """Lo que cambia si solo se ha borrado una parte del paso: el taladro de un saliente o la boca de detrás de un taladro."""
    tipos={t for _,t in objetos};detras=[n.startswith("BocaDetras") for n,_ in objetos if not n.startswith("CentrosDetras")]
    if v.get(clave+"_bore")=="Con taladro" and "PartDesign::Pocket" in tipos and not {"PartDesign::Pad",*REPITEN}&tipos:return {clave+"_bore":"Macizo"}
    return {clave+"_seat":"Avellanado"} if detras and all(detras) else {}

def segun_arbol(doc,v):
    """Cotas de la pieza sin lo que el alumno ha borrado del árbol de FreeCAD."""
    faltan=_borrados(doc)
    for clave,nombre in (("base","la base de la pieza"),("hueco","el hueco de la caja")):
        if clave in faltan:raise ValueError("Has borrado "+nombre+". Recupéralo con Ctrl+Z.")
    v=dict(v)
    for clave,objetos in faltan.items():
        if not clave.startswith("op"):
            if clave in v:v[clave]="Sin borde"
            continue
        n=int(clave[2:])
        if clave+"_type" not in v:continue
        queda=_a_medias(v,clave,objetos)
        if queda:
            v.update(queda)
            continue
        repeticion=[(nombre,tipo) for nombre,tipo in objetos if tipo in REPITEN]
        if len(repeticion)<len(objetos):
            v={k:x for k,x in v.items() if not k.startswith(clave+"_")}
            continue
        # Sin la repetición queda el primer agujero, en el sitio en el que está.
        o=operacion(v,n);x,y=centros(v,o)[0]
        v.update({clave+"_place":"Desde los bordes" if cara(v,o)["rect"] else "Desde el centro",clave+"_x":round(x,6),clave+"_y":round(y,6)})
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
    return "\n".join(lineas+[p["label"]+": "+texto(antes[k])+" → "+texto(v[k]) for k,p in _presentes(v) if k in antes and antes[k]!=v[k]])

def podar(doc,v):
    """Olvida lo borrado por el alumno y vuelve a enlazar lo que se apoyaba en ello. Devuelve las cotas que
    corresponden a lo que queda en pie, para no rehacer un saliente al que solo le falta el taladro, o un taladro sin la boca de detrás."""
    from . import receta
    faltan=_borrados(doc)
    if not faltan:return v
    quedan={clave:queda for clave,objetos in faltan.items() if (queda:=_a_medias(v,clave,objetos))}
    for queda in quedan.values():v={**v,**queda}
    body=doc.Cuerpo;vivos={o.Name for o in body.Group}
    _guardar(doc,{k:x for k,x in _registro(doc).items() if k in vivos})
    anotado=receta.registro(doc)
    if anotado:
        for a in anotado:a["operaciones"]=[x for x in a["operaciones"] if x in vivos]
        doc.Parametros.OperacionesCotas=json.dumps(anotado)
    _enlazar(body)
    _anotar(doc,[o for o in body.Group if o.TypeId in REPITEN and getattr(o,"EtapaCotas3D",None) in quedan])
    return v

def _enlazar(body):
    cadena=_cadena(body)
    for previa,o in zip(cadena,cadena[1:]):
        if o.BaseFeature is None:o.BaseFeature=previa
        if o.TypeId in REDONDEAN and hasattr(o,"EtapaCotas3D") and (not o.Base or o.Base[0]!=o.BaseFeature):
            perdidas=not o.Base
            o.Base=(o.BaseFeature,list(o.Base[1]) if o.Base else [])
            if perdidas:_anotar(body.Document,[o]) # FreeCAD ha soltado sus aristas: se eligen de nuevo, no las quitó el alumno.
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
        buenas=aristas(previa.Shape,op.EtapaCotas3D,v)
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
