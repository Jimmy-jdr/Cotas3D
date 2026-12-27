import {num,errorCota} from "./error-cota.js";
// «Pieza nueva»: una base, sus bordes y una lista de operaciones, guardadas como cotas sueltas.
// Las de cada operación llevan delante su número, que no se reutiliza: op3_d es el diámetro de la operación 3.
// El build escribe CATALOGO en libre.json, de donde lo lee el banco de FreeCAD. «alias» es el nombre en su hoja.
const mm=(id,label,value,min,max,alias,help)=>({id,label,value,min,max,step:.1,alias,help});
const entero=(id,label,value,min,max,alias,help)=>({id,label,value,min,max,step:1,alias,help});
const opcion=(id,label,choices,help)=>({id,label,value:choices[0],choices,help});
const borde=(id,label,alias)=>[opcion(id,label,["Sin borde","Redondeo","Chaflán"]),mm(id+"R",label+" · tamaño",1,.2,60,alias)];
const altura=mm("height","Altura",5,.6,150,"Altura","Distancia entre la cara inferior y la superior.");
const superior=borde("top","Borde superior","BordeSuperior"),inferior=borde("bottom","Borde inferior","BordeInferior");
const fondo=[opcion("end","Fondo",["Pasante","Ciego"]),mm("depth","Profundidad",2,.2,150,"Profundidad","Desde la cara superior.")];
const lugar=opcion("place","Colocación",["Centrado","Desde los bordes","En las esquinas","Desde el centro","En círculo"]);
const punto=[mm("x","Posición X del centro",20,-250,250,"PosicionX"),mm("y","Posición Y del centro",15,-250,250,"PosicionY")];
const margen=mm("margin","Margen hasta el centro",8,.5,120,"Margen","Distancia de cada borde al centro.");
const matriz=[entero("cols","Repetir en X",1,1,10,"Columnas"),mm("px","Paso X",15,.8,240,"PasoX","Distancia entre centros."),
 entero("rows","Repetir en Y",1,1,10,"Filas"),mm("py","Paso Y",15,.8,240,"PasoY","Distancia entre centros.")];
export const CATALOGO={
 maxOperaciones:20,maxAgujeros:200,pared:.4,
 bases:{
  Placa:[mm("length","Largo",80,5,250,"Largo","Medida en X."),mm("width","Ancho",50,5,250,"Ancho","Medida en Y."),altura,
   ...borde("corner","Esquinas","Esquinas"),...superior,...inferior],
  Cilindro:[mm("outer","Diámetro exterior",50,5,250,"DiametroExterior","Mide de borde a borde pasando por el centro."),altura,...superior,...inferior]
 },
 operaciones:{
  Taladro:[mm("d","Diámetro",5,.5,150,"Diametro"),...fondo,
   opcion("seat","Boca",["Sin avellanar","Avellanado"],"El avellanado es cónico, a 90°."),mm("sink","Diámetro del avellanado",9,.6,150,"Avellanado"),
   lugar,...punto,margen,mm("pcd","Diámetro del círculo de centros",30,1,240,"CirculoCentros"),entero("count","Número de taladros",4,2,36,"Numero"),...matriz],
  Hueco:[mm("w","Medida en X",20,.5,240,"MedidaX"),mm("l","Medida en Y",10,.5,240,"MedidaY"),
   opcion("shape","Extremos",["Rectos","Redondeados"]),...fondo,lugar,...punto,margen,...matriz],
  Rejilla:[mm("w","Medida en X",40,2,240,"MedidaX"),mm("l","Medida en Y",20,2,240,"MedidaY"),
   opcion("mesh","Dibujo",["Ranuras","Agujeros"]),opcion("dir","Sentido de las ranuras",["A lo largo de Y","A lo largo de X"]),
   mm("opening","Abertura",2.5,.4,20,"Abertura"),mm("bar","Separación entre aberturas",2,.4,20,"Separacion"),lugar,...punto]
 }
};
export const NOMBRES={Taladro:"Taladro",Hueco:"Hueco o ranura",Rejilla:"Rejilla"};
const LUGARES={Placa:["Centrado","Desde los bordes","En las esquinas"],Cilindro:["Centrado","Desde el centro","En círculo"]};
const clave=(n,id)=>"op"+n+"_"+id;
export function lugares(base,tipo){
 return LUGARES[base].filter(x=>!(x==="En círculo"&&tipo!=="Taladro")&&!(x==="En las esquinas"&&tipo==="Rejilla"));
}
export function numeros(v){
 return Object.keys(v).map(k=>/^op([1-9]\d{0,3})_type$/.exec(k)?.[1]).filter(Boolean).map(Number).sort((a,b)=>a-b);
}
// Cotas de una operación sin su número: {type,d,end,…}
export function operacion(v,n){
 const o={n,type:v[clave(n,"type")]};
 for(const p of CATALOGO.operaciones[o.type]||[])o[p.id]=v[clave(n,p.id)];
 return o;
}
// El nombre no cambia al quitar otras operaciones: es el mismo en Taller, en FreeCAD y en los avisos.
export const titulo=(v,n)=>(NOMBRES[v[clave(n,"type")]]||"Operación")+" "+n;
// Todas las cotas del diseño. Las que no se usan con las opciones elegidas también se guardan.
export function parametros(v){
 if(!Object.hasOwn(CATALOGO.bases,v?.base))errorCota("base","Elige una base: "+Object.keys(CATALOGO.bases).join(" o ")+".");
 const lista=[{...opcion("base","Base",Object.keys(CATALOGO.bases)),value:"Placa"},...CATALOGO.bases[v.base]];
 for(const n of numeros(v)){
  const tipo=v[clave(n,"type")];
  if(!Object.hasOwn(CATALOGO.operaciones,tipo))errorCota(clave(n,"type"),"Operación desconocida: "+String(tipo).slice(0,40)+".");
  const nombre=titulo(v,n);
  lista.push({id:clave(n,"type"),label:nombre+" · Tipo",value:tipo,choices:[tipo]});
  for(const p of CATALOGO.operaciones[tipo])lista.push({...p,id:clave(n,p.id),label:nombre+" · "+p.label,corto:p.label,n,
   ...(p.id==="place"?{choices:lugares(v.base,tipo)}:{}),
   ...(p.id==="x"||p.id==="y"?{help:v[clave(n,"place")]==="Desde el centro"?"Desde el centro del cilindro.":p.id==="x"?"Desde el borde izquierdo.":"Desde el borde delantero."}:{})});
 }
 return lista;
}
// Indica si una cota interviene con las opciones elegidas.
export function interviene(v,id){
 const m=/^op(\d+)_(.+)$/.exec(id);
 if(!m)return !/^(corner|top|bottom)R$/.test(id)||v[id.slice(0,-1)]!=="Sin borde";
 const o=operacion(v,+m[1]),k=m[2],suelto=o.place==="Centrado"||o.place.startsWith("Desde");
 if(k==="type")return false;
 if(k==="depth")return o.end==="Ciego";
 if(k==="sink")return o.seat==="Avellanado";
 if(k==="x"||k==="y")return o.place.startsWith("Desde");
 if(k==="margin")return o.place==="En las esquinas";
 if(k==="pcd"||k==="count")return o.place==="En círculo";
 if(k==="cols"||k==="rows")return suelto;
 if(k==="px")return suelto&&o.cols>1;
 if(k==="py")return suelto&&o.rows>1;
 if(k==="dir")return o.mesh==="Ranuras";
 return true;
}
export const nueva=()=>Object.fromEntries([["base","Placa"],...CATALOGO.bases.Placa.map(p=>[p.id,p.value])]);
// Rellena lo que falte con los valores de partida y quita lo que no sea de esta pieza.
export function completar(v){
 return Object.fromEntries(parametros(v).map(p=>[p.id,Object.hasOwn(v,p.id)?v[p.id]:p.value]));
}
export function resumida(v){
 return Object.fromEntries(parametros(v).filter(p=>p.id==="base"||p.id.endsWith("_type")||v[p.id]!==p.value).map(p=>[p.id,v[p.id]]));
}
export function cambiarBase(v,base){
 const nuevo={...v,base};
 for(const n of numeros(v))if(!lugares(base,v[clave(n,"type")]).includes(v[clave(n,"place")]))nuevo[clave(n,"place")]="Centrado";
 return completar(nuevo);
}
// Cotas que se ven con las opciones elegidas: si cambian, hay que volver a dibujar el formulario.
export const visibles=v=>parametros(v).filter(p=>interviene(v,p.id)).map(p=>p.id).join();
export function quitar(v,n){
 return Object.fromEntries(Object.entries(v).filter(([k])=>!k.startsWith("op"+n+"_")));
}
export function anadir(v,tipo,ultimo=0){
 const n=Math.max(ultimo,0,...numeros(v))+1;
 const nuevo=completar({...v,[clave(n,"type")]:tipo});
 // Entra centrada y con un tamaño que quepa en la cara.
 const util=(v.base==="Placa"?Math.min(v.length,v.width):v.outer*.7)-2*retranqueo(v)-2;
 const corta=(k,max)=>{nuevo[clave(n,k)]=Math.max(CATALOGO.operaciones[tipo].find(p=>p.id===k).min,Math.min(nuevo[clave(n,k)],max<10?Math.floor(max*10)/10:Math.floor(max)))};
 if(tipo==="Taladro"){corta("d",util*.6);corta("sink",util*.8)}else{corta("w",util*.8);corta("l",util*.5)}
 if(tipo==="Rejilla"){corta("opening",util*.2);corta("bar",util*.2)}
 if(tipo!=="Rejilla")corta("depth",v.height/2);
 return {values:nuevo,n};
}
// Lo que se mete hacia dentro el contorno que atraviesa una operación. La inferior solo cuenta si llega hasta ella.
const retranqueo=(v,o={})=>Math.max(v.top==="Sin borde"?0:v.topR,v.bottom==="Sin borde"||o.end==="Ciego"&&o.depth<=v.height-v.bottomR?0:v.bottomR);
export function centros(v,o){
 const placa=v.base==="Placa",cx=placa?v.length/2:0,cy=placa?v.width/2:0;
 if(o.place==="En las esquinas"){const m=o.margin,x=v.length-m,y=v.width-m;return [[m,m],[x,m],[x,y],[m,y]]}
 if(o.place==="En círculo")return Array.from({length:o.count},(_,k)=>[o.pcd/2*Math.cos(2*Math.PI*k/o.count),o.pcd/2*Math.sin(2*Math.PI*k/o.count)]);
 const cols=o.cols??1,rows=o.rows??1,medio=o.place==="Centrado",lista=[];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)
  lista.push([medio?cx+(i-(cols-1)/2)*(o.px??0):o.x+i*(o.px??0),medio?cy+(j-(rows-1)/2)*(o.py??0):o.y+j*(o.py??0)]);
 return lista;
}
// Aberturas de la rejilla respecto a su centro: {x,y,w,l} en ranuras y {x,y,r} en agujeros.
export function aberturas(o){
 const tramos=t=>Math.floor((t+o.bar)/(o.opening+o.bar)+1e-9),paso=o.opening+o.bar,lista=[];
 const eje=(k,n)=>(k-(n-1)/2)*paso;
 if(o.mesh==="Agujeros"){
  const nx=tramos(o.w),ny=tramos(o.l);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)lista.push({x:eje(i,nx),y:eje(j,ny),r:o.opening/2});
 }else if(o.dir==="A lo largo de Y"){const n=tramos(o.w);for(let i=0;i<n;i++)lista.push({x:eje(i,n),y:0,w:o.opening,l:o.l})}
 else{const n=tramos(o.l);for(let j=0;j<n;j++)lista.push({x:0,y:eje(j,n),w:o.w,l:o.opening})}
 return lista;
}
// Distancia de un punto al contorno de la cara, metido «e» hacia dentro; positiva por dentro. El contorno es convexo.
function holgura(v,e,x,y){
 if(v.base==="Cilindro")return v.outer/2-e-Math.hypot(x,y);
 const a=v.length/2-Math.abs(x-v.length/2),b=v.width/2-Math.abs(y-v.width/2);
 let d=Math.min(a,b);
 if(v.corner==="Redondeo"&&a<v.cornerR&&b<v.cornerR)d=v.cornerR-Math.hypot(v.cornerR-a,v.cornerR-b);
 if(v.corner==="Chaflán")d=Math.min(d,(a+b-v.cornerR)/Math.SQRT2);
 return d-e;
}
// Siluetas en la cara superior, para comprobar que caben: círculos {x,y,r} y rectángulos {x,y,w,l}.
export function siluetas(v,o){
 return centros(v,o).map(([x,y])=>o.type==="Taladro"?{x,y,r:(o.seat==="Avellanado"?Math.max(o.sink,o.d):o.d)/2}:{x,y,w:o.w,l:o.l});
}
const margenDe=(v,o,s)=>{const e=retranqueo(v,o);return s.r!==undefined?holgura(v,e,s.x,s.y)-s.r:
 Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>holgura(v,e,s.x+a*s.w/2,s.y+b*s.l/2)))};
export const cuantos=o=>o.type==="Rejilla"?aberturas(o).length:o.place==="En las esquinas"?4:o.place==="En círculo"?o.count:o.cols*o.rows;
export function validarLibre(v){
 const {pared,maxOperaciones,maxAgujeros}=CATALOGO,placa=v.base==="Placa",lista=numeros(v);
 const menor=placa?Math.min(v.length,v.width):v.outer,lados=placa?"length width":"outer";
 const con=k=>v[k]!==undefined&&v[k]!=="Sin borde",talla=k=>con(k)?v[k+"R"]:0;
 const tope=(k,nombre,max,extra)=>{if(con(k)&&v[k+"R"]>max+1e-9)errorCota(k+"R "+extra,nombre+": "+num(v[k+"R"])+" mm no cabe. El máximo es "+num(Math.max(0,Math.floor(max*10+1e-6)/10))+" mm.")};
 if(placa)tope("corner","Esquinas",menor/2-pared,lados);
 for(const [k,nombre] of [["top","Borde superior"],["bottom","Borde inferior"]]){
  tope(k,nombre,Math.min(menor/2-pared,v.height-pared),lados+" height");
  // Un borde mayor que la esquina vecina se quedaría sin sitio al rodearla.
  if(con(k)&&con("corner")){
   // Con esquinas en chaflán, el lado recto se acorta al meter el borde y no puede desaparecer.
   const cabe=v.corner==="Chaflán"?Math.min(v.cornerR,Math.floor((menor-2*v.cornerR-.1)/.8285*10+1e-6)/10):v.cornerR;
   if(v[k+"R"]>cabe+1e-9)errorCota(k+"R cornerR",nombre+": "+num(v[k+"R"])+" mm no cabe. Con esquinas de "+num(v.cornerR)+" mm, el máximo es "+num(cabe)+" mm.");
  }
 }
 if(talla("top")+talla("bottom")>v.height-pared+1e-9)errorCota("topR bottomR height","Los bordes superior e inferior suman "+num(talla("top")+talla("bottom"))+" mm. Deben dejar al menos "+num(pared)+" mm de los "+num(v.height)+" mm de altura.");
 if(lista.length>maxOperaciones)errorCota("base","La pieza admite "+maxOperaciones+" operaciones y tiene "+lista.length+".");
 let total=0;
 for(const n of lista){
  const o=operacion(v,n),t=titulo(v,n)+". ",falla=(campos,m)=>errorCota(campos.split(" ").map(k=>k.startsWith("=")?k.slice(1):clave(n,k)).join(" "),t+m);
  if(o.end==="Ciego"&&o.depth>v.height-pared+1e-9)falla("depth =height","La profundidad debe dejar "+num(pared)+" mm de fondo. El máximo es "+num(Math.max(0,v.height-pared))+" mm.");
  if(o.seat==="Avellanado"){
   if(o.sink<=o.d)falla("sink d","El avellanado de "+num(o.sink)+" mm debe ser mayor que el taladro de "+num(o.d)+" mm.");
   const fondo=o.end==="Ciego"?o.depth:v.height;
   if((o.sink-o.d)/2>=fondo-1e-6)falla("sink d depth =height","El avellanado llega a "+num((o.sink-o.d)/2)+" mm de profundidad y debe quedar por encima de "+num(fondo)+" mm.");
  }
  if(o.type==="Rejilla"){
   const corto=o.mesh==="Agujeros"?Math.min(o.w,o.l):o.dir==="A lo largo de Y"?o.w:o.l;
   if(o.opening>corto)falla("opening w l","La abertura de "+num(o.opening)+" mm no cabe en la rejilla.");
  }else if(o.place==="En círculo"){
   const cuerda=o.pcd*Math.sin(Math.PI/o.count),ancho=2*siluetas(v,o)[0].r;
   if(cuerda<ancho+pared)falla("pcd count d","Los taladros se tocan: hay "+num(Number(cuerda.toFixed(2)))+" mm entre centros y hacen falta "+num(ancho+pared)+" mm.");
  }else if(o.place==="En las esquinas"){
   const s=siluetas(v,o)[0],ancho=s.r?2*s.r:s.w,alto=s.r?2*s.r:s.l;
   if(Math.min(v.length-2*o.margin-ancho,v.width-2*o.margin-alto)<pared-1e-9)falla("margin =length =width","Los de las esquinas se tocan. Reduce el margen.");
  }else{
   const s=siluetas(v,o)[0],ancho=s.r?2*s.r:s.w,alto=s.r?2*s.r:s.l;
   if(o.cols>1&&o.px<ancho+pared-1e-9)falla("px cols","El paso X debe ser de al menos "+num(ancho+pared)+" mm para que no se toquen.");
   if(o.rows>1&&o.py<alto+pared-1e-9)falla("py rows","El paso Y debe ser de al menos "+num(alto+pared)+" mm para que no se toquen.");
  }
  const falta=Math.min(...siluetas(v,o).map(s=>margenDe(v,o,s)));
  if(falta<pared-1e-9){
   const campos=o.place==="En las esquinas"?"margin":o.place==="En círculo"?"pcd":o.place==="Centrado"?(o.type==="Taladro"?"d":"w l"):"x y";
   falla(campos+" "+lados.split(" ").map(k=>"="+k).join(" "),"No cabe en la cara: debe quedar a "+num(pared)+" mm o más del borde.");
  }
  total+=cuantos(o);
  if(total>maxAgujeros)falla("cols rows count opening bar","La pieza admite "+maxAgujeros+" agujeros en total y con esta operación suma "+total+".");
 }
}
// Paredes más finas que dos boquillas. No impiden construir la pieza.
export function avisosLibre(v,boquilla){
 const limite=2*boquilla,avisos=[],lista=numeros(v).map(n=>({n,o:operacion(v,n)}));
 const separacion=(a,b)=>{
  const dx=Math.abs(a.x-b.x)-(a.r?0:a.w/2)-(b.r?0:b.w/2),dy=Math.abs(a.y-b.y)-(a.r?0:a.l/2)-(b.r?0:b.l/2);
  return (a.r&&b.r?Math.hypot(a.x-b.x,a.y-b.y):Math.hypot(Math.max(dx,0),Math.max(dy,0))||Math.max(dx,dy))-(a.r||0)-(b.r||0);
 };
 const fina=d=>d>1e-6&&d<limite-1e-9;
 lista.forEach(({n,o},i)=>{
  const mias=siluetas(v,o);
  if(fina(Math.min(...mias.map(s=>margenDe(v,o,s)))))avisos.push(titulo(v,n)+": queda una pared fina hasta el borde.");
  if(o.type==="Rejilla"&&fina(o.bar))avisos.push(titulo(v,n)+": la separación es menor que dos pasadas de boquilla.");
  if(o.type!=="Rejilla"&&mias.length>1&&fina(separacion(mias[0],mias[1])))avisos.push(titulo(v,n)+": queda una pared fina entre sus agujeros.");
  for(const otra of lista.slice(i+1))if(siluetas(v,otra.o).some(b=>mias.some(a=>fina(separacion(a,b)))))
   avisos.push(titulo(v,n)+" y "+titulo(v,otra.n)+": queda una pared fina entre las dos.");
 });
 return avisos.map(a=>a+" Se recomienda "+num(limite)+" mm o más con esta boquilla.");
}
export function descripcion(v,n){
 const o=operacion(v,n),donde={"Centrado":"en el centro","Desde los bordes":"X "+num(o.x)+", Y "+num(o.y),"Desde el centro":"X "+num(o.x)+", Y "+num(o.y),"En las esquinas":"4 esquinas, a "+num(o.margin)+" mm","En círculo":o.count+" en círculo de Ø "+num(o.pcd)}[o.place];
 const medida=o.type==="Taladro"?"Ø "+num(o.d):num(o.w)+" × "+num(o.l);
 const veces=o.place!=="En las esquinas"&&o.place!=="En círculo"&&o.cols*o.rows>1?" · "+o.cols+" × "+o.rows:"";
 return medida+(o.end==="Ciego"?" · prof. "+num(o.depth):"")+veces+" · "+donde;
}
export const totalAgujeros=v=>numeros(v).reduce((t,n)=>t+cuantos(operacion(v,n)),0);
const ficha={id:"libre",name:"Pieza nueva",goal:"Diseñar una pieza propia a partir de una base y sus operaciones.",level:1};
export const plantillaLibre=values=>({...ficha,params:parametros(values??nueva())});
