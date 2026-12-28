// Postura de impresión: qué cara va sobre la cama, cuánto soporte pide y en qué placa y sitio se coloca cada cuerpo.
// Sin DOM y sin azar: el mismo diseño da siempre el mismo resultado. El banco repite estas reglas en postura.py.
// Las fuentes de los umbrales y lo que es criterio de la app están en VERIFICACION/aula-diseno.md.
export const REGLAS={
 puenteLibre:10,   // mm. Hasta aquí Bambu Studio no pone soporte bajo un puente.
 puente:20,        // mm. Hasta aquí se avisa; más allá cuenta como soporte.
 repisa:1.5,       // mm de vuelo que se toleran.
 soporte:10,       // mm² desde los que se dice «necesita soportes».
 isla:.5,          // mm² que empiezan en el aire, sin tocar nada: siempre piden soporte.
 apoyo:5,          // mm² de contacto con la cama, como mínimo.
 vuelco:1/40,      // margen del centro de masas dentro del apoyo, en proporción a la altura.
 separacion:5      // mm entre cuerpos.
};
const CONTACTO=.05,PRIMERA=.25,T45=Math.SQRT1_2+.0125; // Un grado de margen: la malla de una curva no es exacta.
export const EJES={"+Z":[0,0,1],"-Z":[0,0,-1],"+Y":[0,1,0],"-Y":[0,-1,0],"+X":[1,0,0],"-X":[-1,0,0]};
const DISENO="+Z";
const angulo=g=>[Math.cos(g*Math.PI/180),Math.sin(g*Math.PI/180),0];
// Los lados del hexágono que no caen sobre un eje.
const LADOS={"30°":30,"210°":210,"150°":150,"330°":330};
export const vector=clave=>Object.hasOwn(EJES,clave)?EJES[clave]:Object.hasOwn(LADOS,clave)?angulo(LADOS[clave]):null;
export const candidatas=(id,values)=>[...Object.keys(EJES),...(id==="libre"&&values?.base==="Hexágono"?Object.keys(LADOS):[])];
const CARA={"+Z":"inferior","-Z":"superior","+Y":"frontal","-Y":"trasera","+X":"izquierda","-X":"derecha"};
const HEXAGONO={"+Z":"inferior","-Z":"superior","+Y":"lado 1","150°":"lado 2","210°":"lado 3","-Y":"lado 4","330°":"lado 5","30°":"lado 6","+X":"arista izquierda","-X":"arista derecha"};
export const caraEnCama=(clave,id,values)=>(id==="libre"&&values?.base==="Hexágono"?HEXAGONO:CARA)[clave];

// Piezas cuya postura forma parte de lo que son. La bisagra se imprime montada.
export const esBloque=id=>id==="bisagra";
export const fija=id=>["bisagra","puente"].includes(id)?"siempre":id==="viga"?"ensayo":"";
// Las capas deben seguir la línea de la pinza para que no se abra entre dos de ellas.
const CARGA={carril:["+Z","-Z"],abrazadera:["+Z","-Z"]};

const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],por=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
// Filas del giro que lleva la dirección «arriba» del modelo a la vertical. El sentido contrario gira media vuelta sobre X.
export function giro(clave){
 const u=vector(clave),opuesta=u[2]<-.5||u[0]<-1e-9||(Math.abs(u[0])<1e-9&&u[1]<-.5),p=opuesta?u.map(x=>-x||0):u;
 const ex=p[2]>.5?[1,0,0]:(v=>v.map(x=>x/Math.hypot(...v)))(cruz([0,0,1],p)),ey=cruz(p,ex);
 return opuesta?[ex,ey.map(x=>-x||0),u]:[ex,ey,p];
}
const PAREJAS=[["+Z","-Z"],["+Y","-Y"],["+X","-X"],["30°","210°"],["330°","150°"]];

// Una cara es plana si las normales de sus tres vértices coinciden con la del triángulo. Lo curvo no sirve de apoyo.
export function carasPlanas({vertices:V,normals:N,triangles:T}){
 const r=new Uint8Array(T.length/3);
 for(let t=0;t<T.length;t+=3){
  const [a,b,c]=[T[t]*3,T[t+1]*3,T[t+2]*3],n=cruz([V[b]-V[a],V[b+1]-V[a+1],V[b+2]-V[a+2]],[V[c]-V[a],V[c+1]-V[a+1],V[c+2]-V[a+2]]),l=Math.hypot(...n);
  if(l>1e-12&&[a,b,c].every(i=>(n[0]*N[i]+n[1]*N[i+1]+n[2]*N[i+2])/l/Math.hypot(N[i],N[i+1],N[i+2])>.99999))r[t/3]=1;
 }
 return r;
}
// Une las mallas de un bloque y calcula lo que no depende de la postura.
export function preparar(mallas){
 const nv=mallas.reduce((s,m)=>s+m.vertices.length,0),nt=mallas.reduce((s,m)=>s+m.triangles.length,0);
 const V=new Float64Array(nv),T=new Uint32Array(nt),plana=new Uint8Array(nt/3);let v=0,t=0;
 for(const m of mallas){V.set(m.vertices,v);for(let i=0;i<m.triangles.length;i++)T[t+i]=m.triangles[i]+v/3;plana.set(m.planas||carasPlanas(m),t/3);v+=m.vertices.length;t+=m.triangles.length}
 let vol=0;const c=[0,0,0];
 for(let i=0;i<nt;i+=3){
  const [p,q,r]=[T[i]*3,T[i+1]*3,T[i+2]*3],d=(V[p]*(V[q+1]*V[r+2]-V[q+2]*V[r+1])+V[p+1]*(V[q+2]*V[r]-V[q]*V[r+2])+V[p+2]*(V[q]*V[r+1]-V[q+1]*V[r]))/6;
  vol+=d;for(let k=0;k<3;k++)c[k]+=d*(V[p+k]+V[q+k]+V[r+k])/4;
 }
 return {V,T,plana,volumen:vol,centro:c.map(x=>x/vol)};
}
export function girar(V,R){
 const r=new Float64Array(V.length),[a,b,c]=R;
 for(let i=0;i<V.length;i+=3){const x=V[i],y=V[i+1],z=V[i+2];r[i]=a[0]*x+a[1]*y+a[2]*z;r[i+1]=b[0]*x+b[1]*y+b[2]*z;r[i+2]=c[0]*x+c[1]*y+c[2]*z}
 return r;
}
function limites(P){
 const lo=[1/0,1/0,1/0],hi=[-1/0,-1/0,-1/0];
 for(let i=0;i<P.length;i+=3)for(let k=0;k<3;k++){const x=P[i+k];if(x<lo[k])lo[k]=x;if(x>hi[k])hi[k]=x}
 return {lo,hi,tam:hi.map((h,k)=>h-lo[k])};
}
export const pasoRejilla=mayor=>mayor<=64?.25:.5*Math.ceil(mayor/260);

// Corta la pieza en columnas verticales. De cada una guarda los tramos macizos: dónde empiezan, dónde acaban y cómo es la cara de cada extremo.
function columnas(P,{T,plana},holgura){
 const {lo,hi,tam}=limites(P),paso=pasoRejilla(Math.max(tam[0],tam[1])),nx=Math.ceil(tam[0]/paso-1e-6)+2,ny=Math.ceil(tam[1]/paso-1e-6)+2;
 const ox=(lo[0]+hi[0])/2-(nx-1)*paso/2,oy=(lo[1]+hi[1])/2-(ny-1)*paso/2;
 let cap=1<<16,n=0,cel=new Uint32Array(cap),zs=new Float32Array(cap),ns=new Float32Array(cap),ps=new Uint8Array(cap);
 const crecer=()=>{const mas=(A,a)=>{const b=new A(cap*2);b.set(a);return b};cel=mas(Uint32Array,cel);zs=mas(Float32Array,zs);ns=mas(Float32Array,ns);ps=mas(Uint8Array,ps);cap*=2};
 const cuenta=new Uint32Array(nx*ny+1);
 for(let t=0;t<T.length;t+=3){
  const a=T[t]*3,b=T[t+1]*3,c=T[t+2]*3,ax=P[a],ay=P[a+1],az=P[a+2],ux=P[b]-ax,uy=P[b+1]-ay,uz=P[b+2]-az,vx=P[c]-ax,vy=P[c+1]-ay,vz=P[c+2]-az;
  const mx=uy*vz-uz*vy,my=uz*vx-ux*vz,mz=ux*vy-uy*vx,l=Math.hypot(mx,my,mz);if(l<1e-12||Math.abs(mz)<1e-7*l)continue;
  const by=P[b+1],cy=P[c+1],y0=Math.min(ay,by,cy),y1=Math.max(ay,by,cy);
  for(let j=Math.max(0,Math.ceil((y0-oy)/paso));j<ny;j++){
   const y=oy+j*paso;if(y>y1)break;
   let x0=1/0,x1=-1/0;
   for(let e=0;e<3;e++){
    let p=e===0?a:e===1?b:c,q=e===0?b:e===1?c:a;if((P[p+1]>y)===(P[q+1]>y))continue;
    if(P[p+1]>P[q+1]||(P[p+1]===P[q+1]&&P[p]>P[q])){const s=p;p=q;q=s} // La arista compartida da el mismo corte en los dos triángulos.
    const x=P[p]+(P[q]-P[p])*(y-P[p+1])/(P[q+1]-P[p+1]);if(x<x0)x0=x;if(x>x1)x1=x;
   }
   if(x1===-1/0)continue;
   for(let i=Math.max(0,Math.ceil((x0-ox)/paso));i<nx;i++){
    const x=ox+i*paso;if(x>=x1)break;
    if(n===cap)crecer();
    const k=j*nx+i;cel[n]=k;zs[n]=az-(mx*(x-ax)+my*(y-ay))/mz-lo[2];ns[n]=mz/l;ps[n]=plana[t/3];n++;cuenta[k+1]++;
   }
  }
 }
 for(let k=0;k<nx*ny;k++)cuenta[k+1]+=cuenta[k];
 const orden=new Uint32Array(n),lleva=cuenta.slice(0,nx*ny);
 for(let k=0;k<n;k++){let i=lleva[cel[k]]++;const ini=cuenta[cel[k]];while(i>ini&&(zs[orden[i-1]]>zs[k]||(zs[orden[i-1]]===zs[k]&&ns[orden[i-1]]>0&&ns[k]<0))){orden[i]=orden[i-1];i--}orden[i]=k}
 // De caras sueltas a tramos macizos.
 const ini=new Uint32Array(nx*ny+1),z0=new Float32Array(n),z1=new Float32Array(n),n0=new Float32Array(n),n1=new Float32Array(n),p0=new Uint8Array(n),p1=new Uint8Array(n);let r=0;
 for(let k=0;k<nx*ny;k++){
  ini[k]=r;let dentro=0;
  for(let i=cuenta[k];i<cuenta[k+1];i++){const f=orden[i];
   if(ns[f]<0){if(dentro++===0){
     // Una cara a la distancia de la holgura de otra pieza del mismo bloque ya está apoyada.
     if(holgura&&r>ini[k]&&zs[f]-z1[r-1]<=holgura)r--;else{z0[r]=zs[f];n0[r]=-ns[f];p0[r]=ps[f]}}}
   else if(dentro&&--dentro===0){z1[r]=zs[f];n1[r]=ns[f];p1[r]=ps[f];r++}
  }
 }
 ini[nx*ny]=r;
 return {nx,ny,ox,oy,paso,tam,lo,ini,n:r,z0,z1,n0,n1,p0,p1};
}
const DIRECCIONES=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];
// Mide una postura. «vuelta» mira las mismas columnas desde el otro lado.
function medirSentido(C,vuelta,centro){
 const {nx,ny,paso,ini,n}=C,H=C.tam[2],S=new Float32Array(n),E=new Float32Array(n),N=new Float32Array(n),Pl=new Uint8Array(n);
 if(!vuelta){S.set(C.z0.subarray(0,n));E.set(C.z1.subarray(0,n));N.set(C.n0.subarray(0,n));Pl.set(C.p0.subarray(0,n))}
 else for(let k=0;k<nx*ny;k++)for(let i=ini[k],j=ini[k+1]-1;i<ini[k+1];i++,j--){S[i]=H-C.z1[j];E[i]=H-C.z0[j];N[i]=C.n1[j];Pl[i]=C.p1[j]}
 // Distancia de cada cara que mira hacia abajo a lo que la sujeta (positiva) o al borde libre (negativa), en ocho direcciones.
 const D=DIRECCIONES.map(([dx,dy])=>{
  const d=new Float32Array(n),dc=dx+dy*nx,salto=(dx&&dy?Math.SQRT2:1)*paso,tol=1.2*salto+CONTACTO,atras=dc>0;
  for(let q=0;q<nx*ny;q++){const k=atras?nx*ny-1-q:q;
   for(let i=ini[k];i<ini[k+1];i++){
    const z=S[i];if(z<=PRIMERA)continue;
    const nivel=Math.max(z-salto,PRIMERA),v=k+dc;let sigue=-1,cerca=tol,apoya=false;
    for(let m=ini[v];m<ini[v+1];m++){
     if(S[m]<=nivel+1e-3&&E[m]>nivel){apoya=true;break}
     const dif=Math.abs(S[m]-z);if(dif<=cerca){cerca=dif;sigue=m}
    }
    d[i]=apoya?salto/2:sigue<0?-salto/2:d[sigue]>0?d[sigue]+salto:d[sigue]-salto;
   }
  }
  return d;
 });
 const area=paso*paso,signo=vuelta?-1:1;let soporte=0,puente=0,repisa=0,luz=0,isla=0,apoyo=0,bajo=1/0,alto=0;
 const zona=[],base=new Map(),suelta=new Uint8Array(n);
 for(let j=0;j<ny;j++)for(let k=j*nx,i=0;i<nx;i++,k++)for(let f=ini[k];f<ini[k+1];f++){
  const z=S[f];
  if(z<=PRIMERA){
   if(z<=CONTACTO&&Pl[f]&&N[f]>.9999){apoyo++;const x=C.ox+i*paso,y=signo*(C.oy+j*paso),b=base.get(y);if(!b)base.set(y,[x,x]);else{if(x<b[0])b[0]=x;if(x>b[1])b[1]=x}}
   continue;
  }
  let libre=true;for(const d of D)if(d[f]>0){libre=false;break}
  if(libre)suelta[f]=1;
  if(N[f]<=T45)continue;
  let mejor=1/0,corta=1/0;
  for(let q=0;q<8;q+=2){const a=D[q][f],b=D[q+1][f],L=Math.abs(a)+Math.abs(b);if(a>0&&b>0){if(L<mejor)mejor=L}else if((a>0||b>0)&&L<corta)corta=L}
  if(mejor<=REGLAS.puente+.01){puente++;if(mejor>luz)luz=mejor}
  else if(corta<=REGLAS.repisa+.01)repisa++;
  else{soporte++;if(z<bajo)bajo=z;if(z>alto)alto=z;zona.push(C.ox+i*paso,signo*(C.oy+j*paso),z)}
 }
 // Lo que empieza en el aire: ningún vecino, ni los suyos, llega a tocar nada por debajo.
 for(let k=0;k<nx*ny;k++)for(let f=ini[k];f<ini[k+1];f++)if(suelta[f]===1){
  const grupo=[[k,f]];suelta[f]=2;let toca=false,m=0;
  while(m<grupo.length){const [c,g]=grupo[m++];
   for(const [dx,dy] of DIRECCIONES){const v=c+dx+dy*nx,tol=1.2*(dx&&dy?Math.SQRT2:1)*paso+CONTACTO;
    for(let h=ini[v];h<ini[v+1];h++)if(Math.abs(S[h]-S[g])<=tol){if(!suelta[h])toca=true;else if(suelta[h]===1){suelta[h]=2;grupo.push([v,h])}}}
  }
  if(!toca){isla+=grupo.length;for(const [c,g] of grupo)if(N[g]<=T45){const i=c%nx,j=(c-i)/nx,z=S[g];if(z<bajo)bajo=z;if(z>alto)alto=z;zona.push(C.ox+i*paso,signo*(C.oy+j*paso),z)}}
 }
 const cm=[centro[0],centro[1]],pie=huella(base,cm);
 return {tam:C.tam.slice(),paso,suelo:vuelta?-C.lo[2]-H:C.lo[2],soporte:soporte*area,isla:isla*area,puente:puente*area,repisa:repisa*area,luz,apoyo:apoyo*area,...pie,bajo:zona.length?bajo:null,alto:zona.length?alto:null,zona:Float32Array.from(zona)};
}
const vuelta=(o,a,c)=>(a[0]-o[0])*(c[1]-o[1])-(a[1]-o[1])*(c[0]-o[0]);
export function contorno(puntos){
 const p=puntos.sort((a,c)=>a[0]-c[0]||a[1]-c[1]),mitad=l=>{const s=[];for(const q of l){while(s.length>1&&vuelta(s.at(-2),s.at(-1),q)<=1e-9)s.pop();s.push(q)}s.pop();return s};
 return [...mitad(p),...mitad([...p].reverse())];
}
// Distancia del centro de masas al borde del apoyo.
function huella(base,cm){
 const H=contorno([...base].flatMap(([y,[a,b]])=>a===b?[[a,y]]:[[a,y],[b,y]]));if(H.length<3)return {margen:-1};
 let margen=1/0;H.forEach((a,i)=>{const c=H[(i+1)%H.length];margen=Math.min(margen,vuelta(a,c,cm)/Math.hypot(c[0]-a[0],c[1]-a[1]))});return {margen};
}
// Todas las posturas de un bloque. El resultado va en el orden de «claves».
export function medir(bloque,claves,holgura=0){
 const r={};
 for(const [a,b] of PAREJAS){
  if(!claves.includes(a)&&!claves.includes(b))continue;
  const R=giro(a),P=girar(bloque.V,R),C=columnas(P,bloque,holgura);
  for(const [clave,vuelta] of [[a,false],[b,true]])if(claves.includes(clave)){
   const Q=giro(clave),c=[por(Q[0],bloque.centro),por(Q[1],bloque.centro)];
   r[clave]={clave,...medirSentido(C,vuelta,c)};
  }
 }
 return Object.fromEntries(claves.map(k=>[k,r[k]]));
}

// --- Orden de decisión ---
export const pide=m=>m.soporte>=REGLAS.soporte||m.isla>=REGLAS.isla?Math.max(m.soporte,m.isla):0;
// Hay algo en el aire, pero tan poco que lo normal es que salga sin soportes. No se afirma que no los necesite.
export const casiNada=m=>!pide(m)&&m.soporte>=1;
export const seSostiene=m=>m.apoyo>=REGLAS.apoyo&&m.margen>=REGLAS.vuelco*m.tam[2];
export const altaYEstrecha=m=>m.tam[2]>=60&&m.tam[2]>4*Math.min(m.tam[0],m.tam[1]);
// Menor giro en planta, desde el indicado, con el que un contorno cabe en la cama. Primero, el pedido y su cuarto de vuelta.
export function giroQueCabe(puntos,[A,B],desde=0){
 const cabe=g=>{const [x0,y0,x1,y1]=caja(puntos,g);return x1-x0<=A+.001&&y1-y0<=B+.001};
 if(cabe(desde))return desde;if(cabe(desde+90))return (desde+90)%360;
 for(let k=1;k<90;k++)for(const g of [desde+k,desde-k])if(cabe(g))return (g+360)%360;
 return null;
}
export function caja(puntos,g){
 const a=g*Math.PI/180,c=g%90?Math.cos(a):Math.round(Math.cos(a)),s=g%90?Math.sin(a):Math.round(Math.sin(a));let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;
 for(const [x,y] of puntos){const p=x*c-y*s,q=x*s+y*c;if(p<x0)x0=p;if(p>x1)x1=p;if(q<y0)y0=q;if(q>y1)y1=q}
 return [x0,y0,x1,y1];
}
export const rectangulo=(x,y)=>[[0,0],[x,0],[x,y],[0,y]];
export function elegir(medidas,{cabe=()=>true,carga=null}={}){
 const d=medidas[DISENO],hay=l=>l.some(m=>m===d);let l=Object.values(medidas);const pasos=[];
 const paso=(nombre,x)=>{if(!x.length||x.length===l.length)return;if(hay(l)&&!hay(x))pasos.push(nombre);l=x};
 paso("cabe",l.filter(cabe));paso("vuelca",l.filter(seSostiene));
 const sin=l.filter(m=>!pide(m));
 if(sin.length)paso("soportes",sin);
 else if(hay(l)){ // Ninguna los evita: la del diseño solo se deja por una mejora clara.
  const mejor=l.filter(m=>pide(m)<pide(d)/2&&m.apoyo>=d.apoyo/2),menos=Math.min(...mejor.map(pide));
  paso("menos",mejor.length?mejor.filter(m=>pide(m)<=menos*1.1):[d]);
 }else{const menos=Math.min(...l.map(pide));paso("menos",l.filter(m=>pide(m)<=menos*1.1))}
 paso("estrecha",l.filter(m=>!altaYEstrecha(m)));
 if(carga)paso("carga",l.filter(m=>carga.includes(m.clave)));
 const largo=Math.min(...l.map(m=>m.puente)),tol=Math.max(5,.02*d.tam[0]*d.tam[1]);
 // Los puentes cortos no justifican dejar la postura del diseño; sí descartan otra que los añade.
 paso("puentes",l.filter(m=>m.puente<=largo+tol||(m===d&&(m.luz<=REGLAS.puenteLibre+.01||m.puente<=2*largo))));
 const bajo=Math.min(...l.map(m=>m.tam[2]));paso("altura",l.filter(m=>m.tam[2]<=bajo+Math.max(.5,.1*bajo)));
 return {clave:hay(l)?DISENO:l[0].clave,motivo:pasos[0]||""};
}

// --- Decisión de un diseño completo ---
export const bloques=(id,nombres)=>esBloque(id)?[{nombre:"Bisagra montada",mallas:nombres.map((_,i)=>i)}]:nombres.map((nombre,i)=>({nombre,mallas:[i]}));
// Lo que tarda: se hace una vez por sólido.
export function medirDiseno(id,values,mallas){
 return bloques(id,mallas.map(m=>m.name)).map(b=>{const p=preparar(b.mallas.map(i=>mallas[i])),claves=fija(id)==="siempre"?[DISENO]:candidatas(id,values);
  return {...b,...p,medidas:medir(p,claves,esBloque(id)?1:0),contornos:{}}});
}
export const contornoDe=(b,clave)=>b.contornos[clave]||=contorno((P=>{const r=[];for(let i=0;i<P.length;i+=3)r.push([P[i],P[i+1]]);return r})(girar(b.V,giro(clave))));
// Lo que no tarda: elegir, girar en planta y repartir. Se repite al cambiar de impresora o de postura.
export function decidir(medidos,{id,values,bed,rotation=0,postura}){
 const cabe=(b,m)=>m.tam[2]<=bed[2]+.001&&(giroQueCabe(rectangulo(m.tam[0],m.tam[1]),bed,rotation)!==null||giroQueCabe(contornoDe(b,m.clave),bed,rotation)!==null);
 const cuerpos=medidos.map(b=>{
  const {clave:recomendada,motivo}=fija(id)?{clave:DISENO,motivo:""}:elegir(b.medidas,{cabe:m=>cabe(b,m),carga:CARGA[id]});
  const puesta=fija(id)!=="siempre"&&postura?.find(p=>p.cuerpo===b.nombre)?.arriba,clave=Object.hasOwn(b.medidas,puesta||"")?puesta:recomendada;
  const m=b.medidas[clave];
  return {nombre:b.nombre,mallas:b.mallas,clave,recomendada,manual:clave!==recomendada,motivo,cabe:cabe(b,m),giro:giro(clave),
   medidas:Object.values(b.medidas).map(({zona,...x})=>({...x,cabe:cabe(b,x),sostiene:seSostiene(x),pide:pide(x)})),zona:pide(m)||casiNada(m)?m.zona:null,volumen:b.volumen};
 });
 return {cuerpos,...colocar(medidos,cuerpos,bed,rotation)};
}
export function colocar(medidos,cuerpos,bed,rotation=0){
 const [A,B]=bed,sep=REGLAS.separacion,fuera=[];
 const datos=cuerpos.map((c,i)=>{const puntos=contornoDe(medidos[i],c.clave),g=c.cabe?giroQueCabe(puntos,bed,rotation):null;if(g===null)fuera.push(i);
  return {i,puntos,z:medidos[i].medidas[c.clave].suelo,giros:g===null?[rotation%360]:[g,...(giroQueCabe(puntos,bed,(g+90)%360)===(g+90)%360?[(g+90)%360]:[])]}});
 const sitio=(d,g,x,y)=>{const [x0,y0]=caja(d.puntos,g);return {cuerpo:d.i,giro:g,x:x-x0,y:y-y0,z:-d.z||0}};
 // La disposición del diseño vale si nadie se ha girado, caben juntos y están separados.
 if(!fuera.length&&cuerpos.every(c=>c.clave===DISENO)&&datos.every(d=>d.giros[0]===rotation%360)){
  const c=datos.map(d=>caja(d.puntos,rotation)),junto=[0,1].map(k=>Math.min(...c.map(b=>b[k]))).concat([2,3].map(k=>Math.max(...c.map(b=>b[k]))));
  const ancho=junto[2]-junto[0],fondo=junto[3]-junto[1],aparte=(a,b)=>a[0]-b[2]>=sep-.05||b[0]-a[2]>=sep-.05||a[1]-b[3]>=sep-.05||b[1]-a[3]>=sep-.05;
  if(ancho<=A+.001&&fondo<=B+.001&&c.every((a,i)=>c.every((b,j)=>j<=i||aparte(a,b))))
   return {placas:[datos.map((d,i)=>sitio(d,rotation%360,(A-ancho)/2+c[i][0]-junto[0],(B-fondo)/2+c[i][1]-junto[1]))],fuera};
 }
 const nombre=d=>cuerpos[d.i].nombre,dentro=datos.filter(d=>!fuera.includes(d.i));let mejor=null;
 const medida=(d,g)=>{const [x0,y0,x1,y1]=caja(d.puntos,g);return [x1-x0,y1-y0]};
 // Cuatro maneras de girar los cuerpos en planta; gana la que menos placas usa.
 for(const modo of [d=>d.giros[0],d=>d.giros.at(-1),d=>d.giros.toSorted((a,b)=>medida(d,a)[1]-medida(d,b)[1])[0],d=>d.giros.toSorted((a,b)=>medida(d,a)[0]-medida(d,b)[0])[0]]){
  const l=dentro.map(d=>{const g=modo(d),[w,h]=medida(d,g);return {d,g,w,h}}).sort((a,b)=>b.h-a.h||b.w-a.w||(nombre(a.d)<nombre(b.d)?-1:1)),placas=[];
  for(const e of l){
   let puesto=false;
   for(const p of placas){
    for(const f of p)if(f.ancho+sep+e.w<=A+.001&&e.h<=f.h+1e-6){f.ancho+=sep+e.w;f.l.push(e);puesto=true;break}
    if(!puesto&&p.reduce((s,f)=>s+f.h+sep,0)+e.h<=B+.001){p.push({h:e.h,ancho:e.w,l:[e]});puesto=true}
    if(puesto)break;
   }
   if(!puesto)placas.push([{h:e.h,ancho:e.w,l:[e]}]);
  }
  if(!mejor||placas.length<mejor.length)mejor=placas;
 }
 const placas=mejor.map(p=>{let y=(B-p.reduce((s,f)=>s+f.h+sep,-sep))/2;
  return p.flatMap(f=>{let x=(A-f.ancho)/2;const r=f.l.map(e=>{const s=sitio(e.d,e.g,x,y+(f.h-e.h)/2);x+=e.w+sep;return s});y+=f.h+sep;return r})});
 // Lo que no cabe se enseña centrado en una placa propia, para que se vea por qué.
 for(const i of fuera){const d=datos[i],g=d.giros[0],[w,h]=medida(d,g);placas.push([sitio(d,g,(A-w)/2,(B-h)/2)])}
 return {placas,fuera};
}
// Malla de un cuerpo ya en su postura y en su sitio de la cama, para la vista, los archivos y las capas.
export function colocada({vertices:V,triangles:T,normals,name},c,s){
 const a=s.giro*Math.PI/180,C=s.giro%90?Math.cos(a):Math.round(Math.cos(a)),S=s.giro%90?Math.sin(a):Math.round(Math.sin(a)),[p,q,r]=c.giro,R=[p.map((x,k)=>x*C-q[k]*S),p.map((x,k)=>x*S+q[k]*C),r],o=[s.x,s.y,s.z];
 const vertices=girar(V,R);for(let i=0;i<vertices.length;i++){const k=i%3,x=vertices[i]+o[k];vertices[i]=k===2&&Math.abs(x)<1e-3?0:x}
 return {name,vertices,triangles:T,...(normals?{normals:girar(normals,R)}:{}),giro:R,origen:o};
}
