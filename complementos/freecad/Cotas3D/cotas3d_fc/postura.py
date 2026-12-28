"""Postura de impresión: qué cara va sobre la cama, cuánto soporte pide y en qué placa y sitio se coloca cada cuerpo.

Repite las reglas de js/postura.js y de js/postura-textos.js, y mide la pieza real, con lo que haya añadido el alumno.
No depende de FreeCAD: recibe mallas. Usa numpy, que viene con FreeCAD. pruebas/postura.py compara los dos.
"""
import math
import numpy as np

REGLAS={"puenteLibre":10,"puente":20,"repisa":1.5,"soporte":10,"isla":.5,"apoyo":5,"vuelco":1/40,"separacion":5}
CONTACTO,PRIMERA,T45=.05,.25,math.sqrt(.5)+.0125
DISENO="+Z"
EJES={"+Z":(0,0,1),"-Z":(0,0,-1),"+Y":(0,1,0),"-Y":(0,-1,0),"+X":(1,0,0),"-X":(-1,0,0)}
LADOS={"30°":30,"210°":210,"150°":150,"330°":330}
PAREJAS=(("+Z","-Z"),("+Y","-Y"),("+X","-X"),("30°","210°"),("330°","150°"))
CARA={"+Z":"inferior","-Z":"superior","+Y":"frontal","-Y":"trasera","+X":"izquierda","-X":"derecha"}
HEXAGONO={"+Z":"inferior","-Z":"superior","+Y":"lado 1","150°":"lado 2","210°":"lado 3","-Y":"lado 4","330°":"lado 5","30°":"lado 6","+X":"arista izquierda","-X":"arista derecha"}
CARGA={"carril":("+Z","-Z"),"abrazadera":("+Z","-Z")}
DIRECCIONES=((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1))

def vector(clave):
    if clave in EJES:return np.array(EJES[clave],float)
    a=math.radians(LADOS[clave])
    return np.array((math.cos(a),math.sin(a),0.))

def candidatas(tipo,hexagono=False):
    return [*EJES,*(LADOS if tipo=="libre" and hexagono else ())]

def fija(tipo):
    return "siempre" if tipo in ("bisagra","puente") else "ensayo" if tipo=="viga" else ""

def giro(clave):
    """Filas del giro que lleva la dirección «arriba» del modelo a la vertical."""
    u=vector(clave)
    opuesta=u[2]<-.5 or u[0]<-1e-9 or (abs(u[0])<1e-9 and u[1]<-.5)
    p=-u+0. if opuesta else u
    if p[2]>.5:ex=np.array((1.,0,0))
    else:
        ex=np.cross((0,0,1),p);ex/=math.sqrt(ex@ex)
    ey=np.cross(p,ex)
    return np.array((ex,-ey,u) if opuesta else (ex,ey,p))+0.

def preparar(V,T,planas):
    """V: puntos (n, 3). T: triángulos (m, 3), hacia fuera. planas: si cada triángulo es de una cara plana."""
    V,T=np.asarray(V,float).reshape(-1,3),np.asarray(T,np.int64).reshape(-1,3)
    p,q,r=V[T[:,0]],V[T[:,1]],V[T[:,2]]
    d=np.einsum("ij,ij->i",p,np.cross(q,r))/6
    volumen=float(d.sum())
    return {"V":V,"T":T,"plana":np.asarray(planas,bool),"volumen":volumen,"centro":((p+q+r)*d[:,None]).sum(0)/4/volumen}

def _tramos(cuantos):
    """Para expandir «cuantos» elementos por fila: a qué fila pertenece cada uno y su posición dentro de ella."""
    fila=np.repeat(np.arange(len(cuantos)),cuantos)
    return fila,np.arange(len(fila))-np.repeat(np.cumsum(cuantos)-cuantos,cuantos)

def _columnas(P,b,holgura):
    T,plana=b["T"],b["plana"]
    lo,hi=P.min(0),P.max(0);tam=hi-lo;mayor=max(tam[0],tam[1])
    paso=.25 if mayor<=64 else .5*math.ceil(mayor/260)
    nx,ny=(math.ceil(tam[k]/paso-1e-6)+2 for k in (0,1))
    ox,oy=((lo[k]+hi[k])/2-(n-1)*paso/2 for k,n in ((0,nx),(1,ny)))
    A,B,C=P[T[:,0]],P[T[:,1]],P[T[:,2]]
    M=np.cross(B-A,C-A);l=np.sqrt((M*M).sum(1));vale=(l>=1e-12)&(np.abs(M[:,2])>=1e-7*l)
    A,B,C,M,l,plana=A[vale],B[vale],C[vale],M[vale],l[vale],plana[vale]
    y0,y1=np.minimum(np.minimum(A[:,1],B[:,1]),C[:,1]),np.maximum(np.maximum(A[:,1],B[:,1]),C[:,1])
    j0=np.maximum(0,np.ceil((y0-oy)/paso)).astype(np.int64);j1=np.minimum(ny-1,np.floor((y1-oy)/paso+1e-9)).astype(np.int64)
    t,k=_tramos(np.maximum(0,j1-j0+1));j=j0[t]+k;y=oy+j*paso;ok=y<=y1[t];t,j,y=t[ok],j[ok],y[ok]
    # Corte de cada triángulo con cada fila. La arista compartida da el mismo corte en los dos triángulos.
    x0,x1=np.full(len(t),np.inf),np.full(len(t),-np.inf)
    for p,q in ((A,B),(B,C),(C,A)):
        p,q=p[t],q[t];corta=(p[:,1]>y)!=(q[:,1]>y)
        cambia=(p[:,1]>q[:,1])|((p[:,1]==q[:,1])&(p[:,0]>q[:,0]));p,q=np.where(cambia[:,None],q,p),np.where(cambia[:,None],p,q)
        with np.errstate(divide="ignore",invalid="ignore"):x=p[:,0]+(q[:,0]-p[:,0])*(y-p[:,1])/(q[:,1]-p[:,1])
        x0=np.where(corta,np.minimum(x0,x),x0);x1=np.where(corta,np.maximum(x1,x),x1)
    ok=np.isfinite(x1);t,j,y,x0,x1=t[ok],j[ok],y[ok],x0[ok],x1[ok]
    i0=np.maximum(0,np.ceil((x0-ox)/paso)).astype(np.int64);i1=np.minimum(nx-1,np.floor((x1-ox)/paso+1e-9)).astype(np.int64)
    f,k=_tramos(np.maximum(0,i1-i0+1));i=i0[f]+k;x=ox+i*paso;ok=x<x1[f];f,i,x=f[ok],i[ok],x[ok];t,j,y=t[f],j[f],y[f]
    cel=j*nx+i;m=M[t];a=A[t]
    z=(a[:,2]-(m[:,0]*(x-a[:,0])+m[:,1]*(y-a[:,1]))/m[:,2]-lo[2]).astype(np.float32);n=(m[:,2]/l[t]).astype(np.float32);pl=plana[t]
    orden=np.lexsort((n>0,z,cel));cel,z,n,pl=cel[orden],z[orden],n[orden],pl[orden]
    # De caras sueltas a tramos macizos: se abre al entrar en el primero y se cierra al salir del último.
    signo=np.where(n<0,1,-1);total=np.cumsum(signo);primero=np.searchsorted(cel,cel);fondo=total-(total[primero]-signo[primero])
    malas=np.zeros(nx*ny,bool);malas[cel[fondo<0]]=True
    ultimo=np.r_[cel[1:]!=cel[:-1],True] if len(cel) else np.zeros(0,bool);malas[cel[ultimo&(fondo!=0)]]=True
    buena=~malas[cel];abre=np.flatnonzero(buena&(signo>0)&(fondo==1));cierra=np.flatnonzero(buena&(signo<0)&(fondo==0))
    for c in np.flatnonzero(malas): # Una columna que roza una arista puede tener caras de más.
        dentro=0;inicio=-1
        for e in range(np.searchsorted(cel,c),np.searchsorted(cel,c,"right")):
            if signo[e]>0:
                if dentro==0:inicio=e
                dentro+=1
            elif dentro:
                dentro-=1
                if dentro==0:abre,cierra=np.r_[abre,inicio],np.r_[cierra,e]
    o=np.argsort(abre,kind="stable");abre,cierra=abre[o],cierra[o]
    if holgura and len(abre): # Una cara a la distancia de la holgura de otra pieza del mismo bloque ya está apoyada.
        junto=np.r_[False,(cel[abre[1:]]==cel[abre[:-1]])&(z[abre[1:]]-z[cierra[:-1]]<=holgura)]
        cierra=cierra[np.r_[~junto[1:],True]];abre=abre[~junto]
    return {"nx":nx,"ny":ny,"ox":ox,"oy":oy,"paso":paso,"tam":tam,"lo":lo,"cel":cel[abre],"z0":z[abre],"z1":z[cierra],"n0":-n[abre],"n1":n[cierra],"p0":pl[abre],"p1":pl[cierra]}

def _sentido(C,vuelta,centro):
    nx,ny,paso,H=C["nx"],C["ny"],C["paso"],C["tam"][2];cel=C["cel"];n=len(cel);area=paso*paso
    if not vuelta:S,E,N,plana=C["z0"],C["z1"],C["n0"],C["p0"]
    else:
        o=np.lexsort((-C["z1"],cel));S,E=(H-C["z1"][o]).astype(np.float32),(H-C["z0"][o]).astype(np.float32);N,plana=C["n1"][o],C["p1"][o]
    ini=np.searchsorted(cel,np.arange(nx*ny+1));aire=S>PRIMERA;D=[]
    def vecinos(quienes,dx,dy):
        v=cel[quienes]+dx+dy*nx;f,k=_tramos(ini[v+1]-ini[v]);return f,ini[v][f]+k
    alta=np.flatnonzero(aire)
    for dx,dy in DIRECCIONES:
        salto=(math.sqrt(2) if dx and dy else 1)*paso;tol=1.2*salto+CONTACTO
        f,m=vecinos(alta,dx,dy);z=S[alta][f];nivel=np.maximum(z.astype(float)-salto,PRIMERA)
        apoya=np.zeros(len(alta),bool);apoya[f[(S[m]<=nivel+1e-3)&(E[m]>nivel)]]=True
        dif=np.abs(S[m].astype(float)-z);cerca=dif<=tol;f,m,dif=f[cerca],m[cerca],dif[cerca]
        o=np.lexsort((-m,dif,f));f,m=f[o],m[o];uno=np.r_[True,f[1:]!=f[:-1]] if len(f) else np.zeros(0,bool)
        sigue=np.full(n,-1);sigue[alta[f[uno]]]=m[uno];sigue[alta[apoya]]=-1
        # Distancia hasta donde termina la cadena de vecinos, doblando el salto en cada vuelta.
        signo=np.full(n,-1.);signo[alta[apoya]]=1;suma=np.where(aire,salto/2,0.);padre=np.where(sigue>=0,sigue,np.arange(n));suma[sigue>=0]=salto
        while True:
            abuelo=padre[padre]
            if (abuelo==padre).all():break
            suma=np.where(abuelo!=padre,suma+suma[padre],suma);padre=abuelo
        raiz=sigue<0;D.append(np.where(aire,signo[padre]*np.where(raiz,suma,suma+suma[padre]),0))
    suelta=aire.copy()
    for d in D:suelta&=~(d>0)
    vuela=aire&(N>T45);mejor,corta=np.full(n,np.inf),np.full(n,np.inf)
    for q in range(0,8,2):
        a,b=D[q],D[q+1];L=np.abs(a)+np.abs(b);dos=(a>0)&(b>0);una=((a>0)|(b>0))&~dos
        mejor=np.where(dos,np.minimum(mejor,L),mejor);corta=np.where(una,np.minimum(corta,L),corta)
    puente=vuela&(mejor<=REGLAS["puente"]+.01);repisa=vuela&~puente&(corta<=REGLAS["repisa"]+.01);soporte=vuela&~puente&~repisa
    isla=np.zeros(n,bool);vista=np.zeros(n,bool)
    for g in np.flatnonzero(suelta): # Lo que empieza en el aire: ningún vecino, ni los suyos, llega a tocar nada por debajo.
        if vista[g]:continue
        vista[g]=True;grupo=[g];frente=np.array([g]);toca=False
        while len(frente):
            nuevos=[]
            for dx,dy in DIRECCIONES:
                f,m=vecinos(frente,dx,dy);m=m[np.abs(S[m].astype(float)-S[frente][f])<=1.2*(math.sqrt(2) if dx and dy else 1)*paso+CONTACTO]
                toca=toca or not suelta[m].all();nuevos.append(m[suelta[m]&~vista[m]])
            frente=np.unique(np.concatenate(nuevos));vista[frente]=True;grupo.extend(frente)
        if not toca:isla[grupo]=True
    zona=soporte|(isla&(N<=T45));pie=(S<=CONTACTO)&plana&(N>.9999)
    i,j=cel%nx,cel//nx;X,Y=C["ox"]+i*paso,(-1 if vuelta else 1)*(C["oy"]+j*paso)
    H2=contorno(np.c_[X,Y][pie]) if pie.any() else [];margen=-1.
    if len(H2)>=3:margen=min(_vuelta(a,c,centro)/math.dist(a,c) for a,c in zip(H2,[*H2[1:],H2[0]]))
    return {"tam":[float(x) for x in C["tam"]],"paso":paso,"suelo":float(-C["lo"][2]-H if vuelta else C["lo"][2]),"soporte":float(soporte.sum()*area),"isla":float(isla.sum()*area),
        "puente":float(puente.sum()*area),"repisa":float(repisa.sum()*area),"luz":float(mejor[puente].max()) if puente.any() else 0.,"apoyo":float(pie.sum()*area),"margen":float(margen),
        "bajo":float(S[zona].min()) if zona.any() else None,"alto":float(S[zona].max()) if zona.any() else None}

def _vuelta(o,a,c):
    return (a[0]-o[0])*(c[1]-o[1])-(a[1]-o[1])*(c[0]-o[0])

def contorno(puntos):
    p=np.asarray(puntos,float)
    if len(p)>2000: # Solo pueden estar en el contorno los extremos de cada franja.
        o=np.lexsort((p[:,0],p[:,1]));p=p[o];primero=np.r_[True,p[1:,1]!=p[:-1,1]];p=p[primero|np.r_[primero[1:],True]]
    p=sorted(set(map(tuple,p.tolist())))
    def mitad(l):
        s=[]
        for q in l:
            while len(s)>1 and _vuelta(s[-2],s[-1],q)<=1e-9:s.pop()
            s.append(q)
        return s[:-1]
    return mitad(p)+mitad(p[::-1])

def medir(b,claves,holgura=0):
    r={}
    for x,y in PAREJAS:
        if x not in claves and y not in claves:continue
        C=_columnas(b["V"]@giro(x).T,b,holgura)
        for clave,vuelta in ((x,False),(y,True)):
            if clave in claves:r[clave]={"clave":clave,**_sentido(C,vuelta,(giro(clave)@b["centro"])[:2])}
    return {k:r[k] for k in claves}

# --- Orden de decisión ---
def pide(m):
    return max(m["soporte"],m["isla"]) if m["soporte"]>=REGLAS["soporte"] or m["isla"]>=REGLAS["isla"] else 0
def casi_nada(m):
    return not pide(m) and m["soporte"]>=1
def se_sostiene(m):
    return m["apoyo"]>=REGLAS["apoyo"] and m["margen"]>=REGLAS["vuelco"]*m["tam"][2]
def alta_y_estrecha(m):
    return m["tam"][2]>=60 and m["tam"][2]>4*min(m["tam"][:2])

def caja(puntos,g):
    a=math.radians(g);c,s=(math.cos(a),math.sin(a)) if g%90 else (round(math.cos(a)),round(math.sin(a)))
    x,y=[p*c-q*s for p,q in puntos],[p*s+q*c for p,q in puntos]
    return min(x),min(y),max(x),max(y)

def giro_que_cabe(puntos,cama,desde=0):
    def cabe(g):
        x0,y0,x1,y1=caja(puntos,g);return x1-x0<=cama[0]+.001 and y1-y0<=cama[1]+.001
    if cabe(desde):return desde
    if cabe(desde+90):return (desde+90)%360
    for k in range(1,90):
        for g in (desde+k,desde-k):
            if cabe(g):return (g+360)%360
    return None

def elegir(medidas,cabe=lambda m:True,carga=None):
    d=medidas.get(DISENO);l=list(medidas.values());pasos=[]
    hay=lambda x:any(m is d for m in x)
    def paso(nombre,x):
        nonlocal l
        if not x or len(x)==len(l):return
        if hay(l) and not hay(x):pasos.append(nombre)
        l=x
    paso("cabe",[m for m in l if cabe(m)]);paso("vuelca",[m for m in l if se_sostiene(m)])
    sin=[m for m in l if not pide(m)]
    if sin:paso("soportes",sin)
    elif hay(l):
        mejor=[m for m in l if pide(m)<pide(d)/2 and m["apoyo"]>=d["apoyo"]/2];menos=min(map(pide,mejor),default=0)
        paso("menos",[m for m in mejor if pide(m)<=menos*1.1] if mejor else [d])
    else:
        menos=min(map(pide,l));paso("menos",[m for m in l if pide(m)<=menos*1.1])
    paso("estrecha",[m for m in l if not alta_y_estrecha(m)])
    if carga:paso("carga",[m for m in l if m["clave"] in carga])
    largo=min(m["puente"] for m in l);tol=max(5,.02*d["tam"][0]*d["tam"][1])
    paso("puentes",[m for m in l if m["puente"]<=largo+tol or m is d and (m["luz"]<=REGLAS["puenteLibre"]+.01 or m["puente"]<=2*largo)])
    bajo=min(m["tam"][2] for m in l);paso("altura",[m for m in l if m["tam"][2]<=bajo+max(.5,.1*bajo)])
    return (DISENO if hay(l) else l[0]["clave"]),(pasos[0] if pasos else "")

# --- Decisión de un documento ---
def decidir(bloques,cama,rotacion=0,postura=()):
    """bloques: {nombre, tipo, valores, hexagono, y lo que da preparar()}. Añade a cada uno clave, recomendada, motivo y cabe."""
    for b in bloques:
        tipo=b.get("tipo");claves=[DISENO] if fija(tipo)=="siempre" else candidatas(tipo,b.get("hexagono"))
        if "medidas" not in b:b["medidas"]=medir(b,claves,1 if tipo=="bisagra" else 0)
        planta={k:contorno((b["V"]@giro(k).T)[:,:2]) for k in claves}
        def cabe(m):return m["tam"][2]<=cama[2]+.001 and giro_que_cabe(planta[m["clave"]],cama,rotacion) is not None
        b["recomendada"],b["motivo"]=(DISENO,"") if fija(tipo) else elegir(b["medidas"],cabe,CARGA.get(tipo))
        puesta=next((p["arriba"] for p in postura if p["cuerpo"]==b["nombre"]),None) if fija(tipo)!="siempre" else None
        b["clave"]=puesta if puesta in b["medidas"] else b["recomendada"];b["manual"]=b["clave"]!=b["recomendada"]
        b["cabe"]={k:cabe(m) for k,m in b["medidas"].items()};b["planta"]=planta[b["clave"]]
    return _colocar(bloques,cama,rotacion)

def _colocar(bloques,cama,rotacion):
    A,B=cama[:2];sep=REGLAS["separacion"];fuera=[];datos=[]
    for i,b in enumerate(bloques):
        g=giro_que_cabe(b["planta"],cama,rotacion) if b["cabe"][b["clave"]] else None
        if g is None:fuera.append(i);giros=[rotacion%360]
        else:
            otro=(g+90)%360;giros=[g]+([otro] if giro_que_cabe(b["planta"],cama,otro)==otro else [])
        datos.append({"i":i,"p":b["planta"],"z":b["medidas"][b["clave"]]["suelo"],"giros":giros})
    def sitio(d,g,x,y):
        x0,y0,_,_=caja(d["p"],g);return {"cuerpo":d["i"],"giro":g,"x":x-x0,"y":y-y0,"z":-d["z"]+0.}
    if not fuera and all(b["clave"]==DISENO for b in bloques) and all(d["giros"][0]==rotacion%360 for d in datos):
        c=[caja(d["p"],rotacion) for d in datos];x0,y0=min(b[0] for b in c),min(b[1] for b in c);ancho,fondo=max(b[2] for b in c)-x0,max(b[3] for b in c)-y0
        aparte=lambda a,b:a[0]-b[2]>=sep-.05 or b[0]-a[2]>=sep-.05 or a[1]-b[3]>=sep-.05 or b[1]-a[3]>=sep-.05
        if ancho<=A+.001 and fondo<=B+.001 and all(aparte(a,b) for i,a in enumerate(c) for b in c[i+1:]):
            return {"placas":[[sitio(d,rotacion%360,(A-ancho)/2+c[i][0]-x0,(B-fondo)/2+c[i][1]-y0) for i,d in enumerate(datos)]],"fuera":fuera}
    def medida(d,g):
        x0,y0,x1,y1=caja(d["p"],g);return x1-x0,y1-y0
    mejor=None
    for modo in (lambda d:d["giros"][0],lambda d:d["giros"][-1],lambda d:min(d["giros"],key=lambda g:medida(d,g)[1]),lambda d:min(d["giros"],key=lambda g:medida(d,g)[0])):
        l=[{"d":d,"g":(g:=modo(d)),"w":medida(d,g)[0],"h":medida(d,g)[1]} for d in datos if d["i"] not in fuera]
        l.sort(key=lambda e:(-e["h"],-e["w"],bloques[e["d"]["i"]]["nombre"]));placas=[]
        for e in l:
            puesto=False
            for p in placas:
                f=next((f for f in p if f["ancho"]+sep+e["w"]<=A+.001 and e["h"]<=f["h"]+1e-6),None)
                if f:f["ancho"]+=sep+e["w"];f["l"].append(e);puesto=True
                elif sum(f["h"]+sep for f in p)+e["h"]<=B+.001:p.append({"h":e["h"],"ancho":e["w"],"l":[e]});puesto=True
                if puesto:break
            if not puesto:placas.append([{"h":e["h"],"ancho":e["w"],"l":[e]}])
        if mejor is None or len(placas)<len(mejor):mejor=placas
    placas=[]
    for p in mejor:
        y=(B-sum(f["h"]+sep for f in p)+sep)/2;s=[]
        for f in p:
            x=(A-f["ancho"])/2
            for e in f["l"]:s.append(sitio(e["d"],e["g"],x,y+(f["h"]-e["h"])/2));x+=e["w"]+sep
            y+=f["h"]+sep
        placas.append(s)
    for i in fuera:
        d=datos[i];g=d["giros"][0];w,h=medida(d,g);placas.append([sitio(d,g,(A-w)/2,(B-h)/2)])
    return {"placas":placas,"fuera":fuera}

def colocada(b,s):
    """Puntos del cuerpo en su postura y en su sitio de la cama."""
    a=math.radians(s["giro"]);c,k=(math.cos(a),math.sin(a)) if s["giro"]%90 else (round(math.cos(a)),round(math.sin(a)))
    V=b["V"]@(np.array(((c,-k,0),(k,c,0),(0,0,1)))@giro(b["clave"])).T+(s["x"],s["y"],s["z"])
    V[np.abs(V[:,2])<1e-3,2]=0
    return V

# --- Lo que se dice ---
def num(x,d=1):
    return f"{math.floor(x*10**d+.5)/10**d:.10g}".replace(".",",")
def _mm(x):return num(x)+" mm"
def _mm2(x):return num(x,0)+" mm²"
def cara(clave,hexagono=False):
    c=(HEXAGONO if hexagono else CARA)[clave]
    return ("el " if c.startswith("lado") else "la " if c.startswith("arista") else "la cara ")+c
PORQUE={"cabe":"porque así cabe en la impresora","vuelca":"porque en la postura del diseño se caería","soportes":"porque no necesita soportes","menos":"porque necesita menos soporte",
    "estrecha":"porque en la postura del diseño queda alta y estrecha","carga":"porque así las capas resisten mejor la carga","altura":"porque queda más baja y tarda menos"}
ESBELTA="Es una pieza alta y estrecha: puede despegarse al imprimir. Añade un borde de adherencia."

def consejo(tipo,v):
    """Qué cota reduce el soporte en una plantilla. En «Pieza nueva» lo dice Taller, que conoce cada operación."""
    if tipo=="garita":return "Con un desnivel del alero de 8 mm"+(f" y un paso vertical de {math.ceil(v['thick']+8.81)} mm" if v["spacing"]<v["thick"]+8.81 else "")+" no harían falta."
    if tipo=="caja" and v["window"]>REGLAS["puente"]:return f"Con una ventana de {REGLAS['puente']} mm de ancho o menos no harían falta."
    if tipo=="termica":return "Ninguna cota los evita: son las dos repisas donde se apoya la tapa interior."
    return ""

def explicar(b):
    m,diseno=b["medidas"][b["clave"]],b["medidas"].get(DISENO);tipo=fija(b.get("tipo"));frases=[];cabe=b["cabe"][b["clave"]];validas=[x for k,x in b["medidas"].items() if b["cabe"][k] and se_sostiene(x)]
    apoyada="Apoyada en "+cara(b["clave"],b.get("hexagono"));altura=lambda:("a "+_mm(m["bajo"]) if m["alto"]-m["bajo"]<1 else "entre "+num(m["bajo"])+" y "+_mm(m["alto"]))+" de altura"
    if b.get("tipo")=="puente":
        return ["Postura fija: sus voladizos son el ensayo. Imprímela sin soportes."]+([] if cabe else ["No cabe en la impresora."])+([] if se_sostiene(m) else ["Se apoya en poca superficie. Añade un borde de adherencia."])
    if not cabe:frases.append("En esta postura no cabe en la impresora." if any(b["cabe"].values()) else "No cabe en la impresora en ninguna postura.")
    if tipo=="siempre":frases.append("Se imprime montada, de una vez y sin girar. La holgura entre sus piezas no lleva soportes.")
    elif tipo=="ensayo":frases.append("Has cambiado lo que mide el ensayo: la fuerza ya no actúa igual sobre las capas." if b["manual"] else "La postura forma parte del ensayo.")
    elif b["manual"]:frases.append(apoyada+". La has cambiado a mano.")
    if not se_sostiene(m) and cabe:frases.append("Así no se sostiene: se caería al imprimir." if b["manual"] else "Se apoya en poca superficie. Añade un borde de adherencia.")
    if pide(m):
        frases.append("Necesita soportes: "+_mm2(pide(m))+", "+altura()+".")
        if any(not pide(x) for x in validas):
            if b["manual"]:frases.append("La postura recomendada no los necesita.")
        elif len(b["medidas"])>1:frases.append("Ninguna postura los evita"+("; esta es la que menos pide." if all(pide(x)>=pide(m)*.95 for x in validas) else "." if b["manual"] else "; las que piden menos se apoyan peor o apenas mejoran."))
        como=consejo(b.get("tipo"),b["valores"]) if b.get("valores") else ""
        if como:frases.append(como)
    elif not tipo and not b["manual"] and cabe:
        poco=casi_nada(m);por="porque evita un puente de "+_mm(diseno["luz"]) if b["motivo"]=="puentes" else PORQUE.get(b["motivo"],PORQUE["soportes"])
        if por==PORQUE["soportes"]:frases.append(apoyada+" "+("porque casi no necesita soportes" if poco else por)+"."+(" En la postura del diseño pediría "+_mm2(pide(diseno))+"." if b["motivo"]=="soportes" else ""))
        else:frases.append(apoyada+" "+por+"."+("" if poco else " No necesita soportes."))
    elif not casi_nada(m):frases.append("No necesita soportes.")
    if casi_nada(m):frases.append("Quedan "+_mm2(m["soporte"])+" en el aire, "+altura()+": míralos en la previsualización de Bambu Studio.")
    if m["luz"]>REGLAS["puenteLibre"]+.01:frases.append("Tiene un puente de "+_mm(m["luz"])+": míralo en la previsualización de Bambu Studio.")
    if alta_y_estrecha(m):frases.append(ESBELTA)
    return frases
