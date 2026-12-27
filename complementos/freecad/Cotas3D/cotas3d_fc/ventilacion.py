"""Ventilación girada y con texto. Repite las reglas de js/ventilacion.js."""
import math
from .letras import _fuente, medida

TEXTO_MIN=8

def area(p):
    return abs(sum(x*w-u*y for (x,y),(u,w) in zip(p,p[1:]+p[:1])))/2

def tiras(w,l,abertura,barra,angulo,margen=1e-9):
    """Ranuras de ancho «abertura» separadas por «barra», giradas «angulo» grados desde la vertical y recortadas al
    rectángulo w × l centrado en el origen. Los recortes de las esquinas se descartan."""
    a=angulo*math.pi/180;c,s=math.cos(a),math.sin(a);paso=abertura+barra
    n=math.floor((w*abs(c)+l*abs(s)+barra)/paso+margen);minimo=.5*min(abertura,w,l)**2;lista=[]
    def lado(p,limite,signo):
        salida=[]
        for q,r in zip(p,p[1:]+p[:1]):
            d=signo*(q[0]*c-q[1]*s-limite);e=signo*(r[0]*c-r[1]*s-limite)
            if d>=0:salida.append(q)
            if d*e<0:
                t=d/(d-e);salida.append((q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t))
        return salida
    for i in range(n):
        centro=(i-(n-1)/2)*paso
        p=lado([(-w/2,-l/2),(w/2,-l/2),(w/2,l/2),(-w/2,l/2)],centro-abertura/2,1)
        p=lado(p,centro+abertura/2,-1)
        p=[q for q,r in zip(p,p[1:]+p[:1]) if math.hypot(q[0]-r[0],q[1]-r[1])>1e-4]
        if len(p)>2 and area(p)>=minimo:lista.append(p)
    return lista

def calado(texto,tamano):
    """Tiras que sujetan los huecos de las letras, (x, y, w, l) en mm desde el inicio del renglón, y la superficie abierta."""
    f=_fuente();k=tamano/f["unidades"];lista=[];x=total=0
    for c in texto:
        a,*tira=f["calado"][c];total+=a*k*k
        if tira:lista.append(((x+tira[0])*k,(tira[1]+tira[2])/2*k,tamano/10,(tira[2]-tira[1])*k))
        x+=f["glifos"][c][0]
    return lista,total

def cara_tiras(poligonos):
    import Part
    from FreeCAD import Vector
    caras=[]
    for p in poligonos:
        v=[Vector(x,y,0) for x,y in p];caras.append(Part.Face(Part.makePolygon(v+v[:1])))
    return Part.makeCompound(caras)

def cara_texto(texto,tamano,mover=lambda x,y:(x,y)):
    """Letras centradas en el origen, sin las tiras que sujetan sus huecos."""
    import Part
    from FreeCAD import Vector
    from .letras import _caja, caras
    x0,y0,x1,y1=_caja(texto);k=tamano/_fuente()["unidades"];cx,cy=(x0+x1)/2*k,(y0+y1)/2*k
    cara=caras([texto],tamano,[(0,0)],mover);tapas=[]
    for x,y,w,l in calado(texto,tamano)[0]:
        x-=cx;y-=cy
        tapas.append(Part.Face(Part.makePolygon([Vector(*mover(x+a*w/2,y+b*l/2),0) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))])))
    return cara.cut(tapas) if tapas else cara

def texto_tapa(texto,tamano,ancho,largo):
    """El renglón va a lo largo del lado mayor, en espejo: la tapa se imprime boca abajo y se lee desde fuera."""
    return cara_texto(texto,tamano,(lambda x,y:(-y,-x)) if largo>ancho else (lambda x,y:(x,-y)))

def zona_tapa(pieza,v,largo=0,ancho=0):
    """Zona de la tapa donde cabe un texto, sin tocar cierres ni tornillos."""
    t,g=v["wall"],v["gap"]
    if pieza=="termica":
        d=max(v["boardW"],v["sensorL"])+18+2*t;borde=t+g+2.4 if v["fasten"]=="A presión" else t+v["pilotD"]+3.8
        return v["sensorW"]+13,d-2*borde
    if v["closure"]!="Tornillos":return largo-2*(t+g+2.2),ancho-2*(t+g+2.2)
    dia=float(v["screw"][1:]);piloto=v["insertD"] if v["insert"]=="Inserto térmico" else dia*.82;r=max(piloto/2+1.5,3)
    return largo-2*(t+1),ancho-2*(t+2*r+.6)

def comprobar_texto(texto,tamano,zona):
    from .libre import num
    w,l=medida(texto,1);maximo=math.floor(min(max(zona)/w,min(zona)/l)*10+1e-6)/10
    if maximo<TEXTO_MIN:raise ValueError(f"«{texto}» no cabe calado en la tapa: la letra más pequeña que se imprime bien es de {TEXTO_MIN} mm. Usa menos letras o agranda la caja.")
    if tamano>maximo+1e-9:raise ValueError(f"«{texto}» de {num(tamano)} mm no cabe calado en la tapa. El tamaño máximo es {num(maximo)} mm.")

def medidas_caja(pieza,v):
    """Largo y ancho exteriores de la caja o de la carcasa."""
    if pieza!="carcasa":return v.get("length",0),v.get("width",0)
    import json
    lugares=json.loads(v["Distribucion"]);lados=[]
    for eje,recto,cruzado in (("x","w","d"),("y","d","w")):
        fin=max(p[eje]+p["component"][recto if p["turn"]%180==0 else cruzado] for p in lugares)
        lados.append(fin-min(p[eje] for p in lugares)+2*(v["wall"]+v["margin"]))
    return tuple(lados)

def con_texto(v):
    return "Texto" in (v.get("vent"),v.get("grille"))

def comprobar(pieza,v):
    if con_texto(v):comprobar_texto(v["vent_text"],v["ventSize"],zona_tapa(pieza,v,*medidas_caja(pieza,v)))

def paso_aire(pieza,v):
    """Superficie abierta de la ventilación, en mm². Cero si la plantilla no tiene."""
    if pieza=="libre":
        from .libre import numeros,operacion,paso_rejilla
        return sum(paso_rejilla(o) for o in (operacion(v,n) for n in numeros(v)) if o["type"]=="Rejilla")
    if pieza not in ("termica","caja","carcasa"):return 0
    suma=lambda lista:sum(map(area,lista))
    texto=lambda:calado(v["vent_text"],v["ventSize"])[1]
    if pieza=="termica":
        b,l=v["opening"],v["sensorL"]-3;n=max(1,int(v["sensorW"]/(b+2.4)))*max(1,int(l/(b+2.4)));a=v.get("ventA",0);p=v.get("wallA",0)
        tapa=suma(tiras(v["sensorW"],l,b,2,a,1e-9 if a else 0)) if v["grille"]=="Ranuras" else texto() if v["grille"]=="Texto" else n*b*b*(math.pi/4 if v["grille"]=="Agujeros" else math.sqrt(3)/2)
        return tapa+suma(tiras(14,5,2,2,p,0))+suma(tiras(14,6,2,2,p,0))
    return texto() if v["vent"]=="Texto" else suma(tiras(10,medidas_caja(pieza,v)[1]*.3,2,2,v.get("ventA",0))) if v["vent"]=="Ranuras" else 0
