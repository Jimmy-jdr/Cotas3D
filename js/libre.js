import {num,errorCota,hasta,MAYOR} from "./error-cota.js";
import {medidaTexto,calado} from "./letras-caja.js";
import {tiras,areaTiras,TEXTO_MIN,ANGULO_PARED,motivoAngulo} from "./ventilacion.js";
// «Pieza nueva»: una base, sus bordes y una lista de operaciones, guardadas como cotas sueltas.
// Las de cada operación llevan delante su número, que no se reutiliza: op3_d es el diámetro de la operación 3.
// El build escribe CATALOGO en libre.json, de donde lo lee el banco de FreeCAD. «alias» es el nombre en su hoja.
// Los máximos de cada cota: 250, 240 y 150 eran los de antes; ahora los decide la cama, y las cotas interiores, la pieza.
const AMPLIADOS={250:MAYOR,240:MAYOR,150:MAYOR,120:MAYOR/2};
const mm=(id,label,value,min,max,alias,help)=>{
 const p={id,label,value,min,max,step:.1,alias,help};
 return AMPLIADOS[max]?{...hasta(p,AMPLIADOS[max]),...(min===-max?{min:-AMPLIADOS[max]}:{})}:p;
};
const entero=(id,label,value,min,max,alias,help)=>({id,label,value,min,max,step:1,alias,help});
const opcion=(id,label,choices,help)=>({id,label,value:choices[0],choices,help});
const borde=(id,label,alias)=>[opcion(id,label,["Sin borde","Redondeo","Chaflán"]),mm(id+"R",label+" · tamaño",1,.2,60,alias)];
const texto=(id,label,value,alias,help)=>({id,label,value,alias,help});
const altura=(value,label="Altura",help="Distancia entre la cara inferior y la superior.")=>mm("height",label,value,.6,150,"Altura",help);
const superior=borde("top","Borde superior","BordeSuperior"),inferior=borde("bottom","Borde inferior","BordeInferior");
const largo=mm("length","Largo",80,5,250,"Largo","Medida en X."),ancho=mm("width","Ancho",50,5,250,"Ancho","Medida en Y.");
const fondo=help=>[opcion("end","Fondo",["Pasante","Ciego"]),mm("depth","Profundidad",2,.2,250,"Profundidad",help)];
const punto=[mm("x","Posición X del centro",20,-250,250,"PosicionX"),mm("y","Posición Y del centro",15,-250,250,"PosicionY")];
const margen=mm("margin","Margen hasta el centro",8,.5,120,"Margen","Distancia de cada borde al centro.");
const matriz=[entero("cols","Repetir en X",1,1,10,"Columnas"),mm("px","Paso X",15,.8,240,"PasoX","Distancia entre centros."),
 entero("rows","Repetir en Y",1,1,10,"Filas"),mm("py","Paso Y",15,.8,240,"PasoY","Distancia entre centros.")];
// Caras donde se trabaja. En cada una, X va hacia la derecha e Y hacia arriba (o hacia el fondo) mirándola de frente.
// «o» es el punto desde el que se mide, «rect» su rectángulo (las caras redondas no lo llevan) y «fondo» el espesor.
// Cada longitud es una suma de cotas: {length:1,wall:-1} es el largo menos el espesor. El banco lee esta misma tabla.
const cero={},alto={height:1},arriba=alto=>({o:[cero,cero,alto],u:[1,0,0],v:[0,1,0]});
const lateral=(o,u,ancho,fondo)=>({o:[...o,cero],u,v:[0,0,1],rect:[cero,cero,ancho,alto],fondo});
const laterales=(fondoX,fondoY)=>({Frontal:lateral([cero,cero],[1,0,0],{length:1},fondoY),Trasera:lateral([{length:1},{width:1}],[-1,0,0],{length:1},fondoY),
 Izquierda:lateral([cero,{width:1}],[0,-1,0],{width:1},fondoX),Derecha:lateral([{length:1},cero],[0,1,0],{width:1},fondoX)});
const lado=k=>{
 const r=x=>Math.round(x*1e15)/1e15,a=(270+60*k)*Math.PI/180,n=[r(Math.cos(a)),r(Math.sin(a))],u=[-n[1],n[0],0],s=1/Math.sqrt(3);
 return lateral([0,1].map(i=>({flat:r(n[i]/2-u[i]*s/2)})),u,{flat:s},{flat:1});
};
const CARAS={
 Placa:{Superior:{...arriba(alto),rect:[cero,cero,{length:1},{width:1}],fondo:alto},...laterales({length:1},{width:1})},
 Cilindro:{Superior:{...arriba(alto),fondo:alto}},
 "Hexágono":{Superior:{...arriba(alto),fondo:alto},...Object.fromEntries([0,1,2,3,4,5].map(k=>["Lado "+(k+1),lado(k)]))},
 "Perfil en L":{"Ala horizontal":{...arriba({wall:1}),rect:[cero,cero,{length:1},{width:1,wall:-1}],fondo:{wall:1}},
  "Ala vertical":{o:[cero,{width:1,wall:-1},cero],u:[1,0,0],v:[0,0,1],rect:[cero,{wall:1},{length:1},alto],fondo:{wall:1}}},
 "Caja abierta":{Suelo:{...arriba({floor:1}),rect:[{wall:1},{wall:1},{length:1,wall:-1},{width:1,wall:-1}],fondo:{floor:1}},...laterales({wall:1},{wall:1})}
};
const cara=opcion("face","Cara",[...new Set(Object.values(CARAS).flatMap(Object.keys))]);
const lugar=opcion("place","Colocación",["Centrado","Desde los bordes","En las esquinas","Desde el centro","En círculo"]);
export const CATALOGO={
 maxOperaciones:20,maxAgujeros:200,pared:.4,anguloPared:ANGULO_PARED,motivoAngulo,letraCalada:TEXTO_MIN,caras:CARAS,
 bases:{
  Placa:[largo,ancho,altura(5),...borde("corner","Esquinas","Esquinas"),...superior,...inferior],
  Cilindro:[mm("outer","Diámetro exterior",50,5,250,"DiametroExterior","Mide de borde a borde pasando por el centro."),altura(5),...superior,...inferior],
  "Hexágono":[mm("flat","Entre caras",40,5,250,"EntreCaras","Distancia entre dos lados opuestos."),altura(10),...superior,...inferior],
  "Perfil en L":[{...largo,value:60},mm("width","Ala horizontal",40,5,250,"Ancho","Desde la cara trasera hasta el borde delantero."),
   {...altura(40,"Ala vertical","Desde la cara inferior hasta arriba."),min:5},mm("wall","Espesor",4,.8,50,"Espesor"),
   ...borde("inner","Ángulo interior","AnguloInterior"),...borde("corner","Puntas de las alas","Esquinas")],
  "Caja abierta":[largo,ancho,{...altura(30),min:5},mm("wall","Espesor de las paredes",2,.8,50,"Espesor"),mm("floor","Espesor del suelo",2,.8,50,"Suelo"),
   ...borde("corner","Esquinas","Esquinas"),...inferior]
 },
 operaciones:{
  Taladro:[cara,mm("d","Diámetro",5,.5,150,"Diametro"),...fondo("Desde la cara."),
   opcion("seat","Boca",["Sin avellanar","Avellanado","Avellanado por las dos caras"],"El avellanado es cónico, a 90°. Por las dos caras, con el mismo diámetro y solo si el taladro es pasante."),mm("sink","Diámetro del avellanado",9,.6,150,"Avellanado"),
   lugar,...punto,margen,mm("pcd","Diámetro del círculo de centros",30,1,240,"CirculoCentros"),entero("count","Número de taladros",4,2,36,"Numero"),...matriz],
  Hueco:[cara,mm("w","Medida en X",20,.5,240,"MedidaX"),mm("l","Medida en Y",10,.5,240,"MedidaY"),
   opcion("shape","Extremos",["Rectos","Redondeados"]),...fondo("Desde la cara."),lugar,...punto,margen,...matriz],
  Rejilla:[cara,mm("w","Medida en X",40,2,240,"MedidaX"),mm("l","Medida en Y",20,2,240,"MedidaY"),
   opcion("mesh","Dibujo",["Ranuras","Agujeros","Texto"]),opcion("dir","Sentido de las ranuras",["A lo largo de Y","A lo largo de X"]),
   mm("opening","Abertura",2.5,.4,20,"Abertura"),mm("bar","Separación entre aberturas",2,.4,20,"Separacion"),
   {...mm("ang","Ángulo de las ranuras (°)",0,-90,90,"Angulo","Desde la vertical de la cara."),step:.5,nueva:true},
   {...texto("text","Texto calado","AIRE","Texto","De 1 a 12 letras, cifras, espacios o guiones. El aire pasa por ellas."),nueva:true},
   {...mm("size","Tamaño del texto calado",10,TEXTO_MIN,100,"Tamano","Una tira fina sujeta el centro de letras como la A o la O."),nueva:true},lugar,...punto],
  Saliente:[cara,opcion("form","Forma",["Rectangular","Cilíndrico"]),mm("w","Medida en X",20,.8,240,"MedidaX"),mm("l","Medida en Y",10,.8,240,"MedidaY"),
   mm("d","Diámetro",8,.8,150,"Diametro"),mm("rise","Altura del saliente",5,.2,150,"AlturaSaliente"),
   opcion("bore","Interior",["Macizo","Con taladro"]),mm("bd","Diámetro del taladro",3,.5,150,"DiametroInterior"),...fondo("Desde lo alto del saliente."),
   lugar,...punto,margen,...matriz],
  Texto:[cara,texto("text","Texto","Texto","Texto","De 1 a 12 letras, cifras, espacios o guiones."),mm("size","Tamaño de letra",10,3,100,"Tamano"),
   opcion("mode","Acabado",["En relieve","Grabado"]),mm("carve","Altura o profundidad",.8,.2,20,"Relieve"),lugar,...punto],
  "Pestaña":[cara,opcion("look","Gancho hacia",["Izquierda","Derecha","Delante","Detrás"],"El gancho mira hacia la placa. Pon la pestaña en el extremo contrario al conector."),
   mm("under","Altura de los apoyos",6,1,100,"AlturaApoyos","Desde la cara hasta la parte de abajo de la placa. Si cambias los apoyos, cambia también esta cota."),
   mm("board","Grosor de la placa",1.6,.4,20,"GrosorPlaca","Mide solo la placa, sin componentes."),
   mm("tw","Ancho de la pestaña",4,2,60,"AnchoPestana"),mm("tt","Grosor de la pestaña",1,.8,5,"GrosorPestana","Más grosor sujeta más y cuesta más doblarla."),
   {...mm("hook","Cuánto pisa el gancho",.6,.3,2,"Gancho","Lo que entra sobre el borde de la placa."),step:.05},
   {...mm("gap","Holgura con la placa",.3,.05,.8,"Holgura","Separación entre la pestaña y el borde de la placa."),step:.05},lugar,
   ...punto.map(p=>({...p,label:p.label.replace(" del centro","")})),...matriz]
 }
};
export const NOMBRES={Taladro:"Taladro",Hueco:"Hueco o ranura",Rejilla:"Rejilla",Saliente:"Saliente",Texto:"Texto","Pestaña":"Pestaña"};
const clave=(n,id)=>"op"+n+"_"+id;
// Las caras verticales se imprimen de pie.
export const esPared=(base,face)=>CARAS[base][face]?.v[2]===1;
const LUGARES={rect:["Centrado","Desde los bordes","En las esquinas"],redonda:["Centrado","Desde el centro","En círculo"]};
// Una pestaña nace de una cara horizontal: en una pared quedaría en el aire al imprimir.
export const caras=(base,tipo)=>Object.keys(CARAS[base]).filter(c=>tipo!=="Pestaña"||!esPared(base,c));
export function lugares(base,tipo,face){
 const redonda=Object.hasOwn(CARAS[base],face)&&!CARAS[base][face].rect;
 return LUGARES[redonda?"redonda":"rect"].filter(x=>!(x==="En círculo"&&tipo!=="Taladro")&&!(x==="En las esquinas"&&["Rejilla","Texto","Pestaña"].includes(tipo)));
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
// Hacia dónde queda la pestaña desde el borde de la placa: al contrario que su gancho.
const FUERA={Izquierda:[1,0],Derecha:[-1,0],Delante:[0,1],"Detrás":[0,-1]};
// Perfil de la pestaña: [distancia desde el borde de la placa, altura sobre la cara]. El gancho sube a 45° para
// imprimirse sin soportes y por arriba baja inclinado, para que la placa lo aparte al entrar.
export function pestana(o){
 const vuelo=o.gap+o.hook,punta=o.under+o.board+.1+o.hook,alto=punta+.4+2*vuelo,atras=o.gap+o.tt;
 return {fuera:FUERA[o.look],alto,desde:-o.hook,hasta:atras+Math.max(.8,o.hook),dobla:150*o.tt*o.hook/punta**2,
  perfil:[[o.gap,0],[o.gap,punta-vuelo],[-o.hook,punta],[-o.hook,punta+.4],[o.gap,alto],[atras,alto],[atras,.8],[atras+.8,0]]};
}
function ayudaPosicion(v,n,eje){
 if(v[clave(n,"type")]==="Pestaña"){
  const mira=FUERA[v[clave(n,"look")]]?.[eje==="x"?0:1],centro=v[clave(n,"place")]==="Desde el centro";
  return (centro?"Desde el centro de la pieza":eje==="x"?"Desde el borde izquierdo de la pieza":"Desde el borde delantero de la pieza")+(mira?" hasta el borde de la placa.":" hasta el centro de la pestaña.");
 }
 if(v[clave(n,"place")]==="Desde el centro")return "Desde el centro de la pieza.";
 const c=CARAS[v.base][v[clave(n,"face")]];
 return eje==="x"?"Desde el borde izquierdo"+(c?.v[2]===1?", mirando la cara de frente.":"."):c?.v[2]===1?"Desde la cara inferior de la pieza.":"Desde el borde delantero.";
}
// Todas las cotas del diseño. Las que no se usan con las opciones elegidas también se guardan.
export function parametros(v){
 if(!Object.hasOwn(CATALOGO.bases,v?.base))errorCota("base","Elige una base: "+Object.keys(CATALOGO.bases).join(", ")+".");
 const lista=[{...opcion("base","Base",Object.keys(CATALOGO.bases)),value:"Placa"},...CATALOGO.bases[v.base]];
 for(const n of numeros(v)){
  const tipo=v[clave(n,"type")];
  if(!Object.hasOwn(CATALOGO.operaciones,tipo))errorCota(clave(n,"type"),"Operación desconocida: "+String(tipo).slice(0,40)+".");
  const nombre=titulo(v,n);
  lista.push({id:clave(n,"type"),label:nombre+" · Tipo",value:tipo,choices:[tipo]});
  for(const p of CATALOGO.operaciones[tipo])lista.push({...p,id:clave(n,p.id),label:nombre+" · "+p.label,corto:p.label,n,
   ...(p.id==="face"?{choices:caras(v.base,tipo),value:caras(v.base)[0]}:{}),
   ...(p.id==="place"?{choices:lugares(v.base,tipo,v[clave(n,"face")]??caras(v.base)[0])}:{}),
   ...(p.id==="x"||p.id==="y"?{help:ayudaPosicion(v,n,p.id)}:{}),
   ...(p.id==="ang"&&esPared(v.base,v[clave(n,"face")])?{min:-ANGULO_PARED,max:ANGULO_PARED,motivo:motivoAngulo}:{})});
 }
 return lista;
}
// Indica si una cota interviene con las opciones elegidas.
export function interviene(v,id){
 const m=/^op(\d+)_(.+)$/.exec(id);
 if(!m)return !/^(corner|top|bottom|inner)R$/.test(id)||v[id.slice(0,-1)]!=="Sin borde";
 const o=operacion(v,+m[1]),k=m[2],suelto=o.place==="Centrado"||o.place.startsWith("Desde");
 if(k==="type")return false;
 if(k==="face")return caras(v.base,o.type).length>1;
 if(k==="end")return o.type!=="Saliente"||o.bore==="Con taladro";
 if(k==="depth")return o.end==="Ciego"&&interviene(v,clave(o.n,"end"));
 if(k==="bd")return o.bore==="Con taladro";
 if(o.type==="Saliente"&&(k==="w"||k==="l"))return o.form==="Rectangular";
 if(o.type==="Saliente"&&k==="d")return o.form==="Cilíndrico";
 if(k==="sink")return bocas(o)>0;
 if(k==="x"||k==="y")return o.place.startsWith("Desde");
 if(k==="margin")return o.place==="En las esquinas";
 if(k==="pcd"||k==="count")return o.place==="En círculo";
 if(k==="cols"||k==="rows")return suelto;
 if(k==="px")return suelto&&o.cols>1;
 if(k==="py")return suelto&&o.rows>1;
 if(o.type==="Rejilla"){
  if(["w","l","opening","bar"].includes(k))return o.mesh!=="Texto";
  if(k==="text"||k==="size")return o.mesh==="Texto";
  // «A lo largo de X» solo queda en diseños anteriores: ahora se elige con el ángulo.
  if(k==="dir")return o.mesh==="Ranuras"&&o.dir==="A lo largo de X";
  if(k==="ang")return o.mesh==="Ranuras"&&o.dir!=="A lo largo de X";
 }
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
const GRUESAS=["Placa","Cilindro","Hexágono"];
export function cambiarBase(v,base){
 const nuevo={...v,base};
 // Un perfil o una caja no comparten altura con una placa: entran con la suya.
 if(!GRUESAS.includes(base)||!GRUESAS.includes(v.base))delete nuevo.height;
 for(const n of numeros(v)){
  if(!caras(base,v[clave(n,"type")]).includes(v[clave(n,"face")]))Object.assign(nuevo,enderezar({...nuevo,[clave(n,"face")]:caras(base)[0]},n));
  if(!lugares(base,v[clave(n,"type")],nuevo[clave(n,"face")]).includes(v[clave(n,"place")]))nuevo[clave(n,"place")]="Centrado";
 }
 return numeros(v).reduce((x,n)=>falla(x,n)?encajar(x,n):x,completar(nuevo));
}
// Al llegar a una pared, las ranuras no pueden seguir más tumbadas de lo que se puede imprimir.
function enderezar(v,n){
 if(v[clave(n,"type")]!=="Rejilla"||!esPared(v.base,v[clave(n,"face")]))return v;
 const x=v[clave(n,"dir")]==="A lo largo de X"?0:v[clave(n,"ang")]??0;
 return {...v,[clave(n,"dir")]:"A lo largo de Y",[clave(n,"ang")]:Math.max(-ANGULO_PARED,Math.min(ANGULO_PARED,x))};
}
// Pasa una operación a otra cara. Si allí no cabe, entra con otra medida.
export function cambiarCara(v,n,face){
 const nuevo=enderezar({...v,[clave(n,"face")]:face},n);
 if(!lugares(v.base,v[clave(n,"type")],face).includes(v[clave(n,"place")]))nuevo[clave(n,"place")]="Centrado";
 return falla(nuevo,n)?encajar(nuevo,n):nuevo;
}
const falla=(v,n)=>{try{validarOperacion(v,n);return false}catch{return true}};
const SITIOS=Array.from({length:49},(_,k)=>[k%7+1,Math.floor(k/7)+1]).sort((a,b)=>Math.hypot(a[0]-4,a[1]-4)-Math.hypot(b[0]-4,b[1]-4));
// Busca para una operación un tamaño y un sitio que valgan, empezando por el centro de su cara.
function encajar(v,n){
 const tipo=v[clave(n,"type")],o=operacion(v,n),c=caraDe(v,o),lista=CATALOGO.operaciones[tipo],[cx,cy]=centro(c),util=2*holgura(v,o,cx,cy)*(c.rect?1:.7)-2;
 const [x0,y0,x1,y1]=c.rect||[-util/2,-util/2,util/2,util/2],suelto=c.rect?"Desde los bordes":"Desde el centro";
 let ultima=v;
 for(const escala of [1,.7,.45,.3]){
  const x={...v,[clave(n,"place")]:"Centrado"},m=util*escala;
  const corta=(k,max)=>{const p=lista.find(p=>p.id===k);if(p)x[clave(n,k)]=Math.max(p.min,Math.min(x[clave(n,k)],max<10?Math.floor(max*10)/10:Math.floor(max)))};
  for(const k of ["cols","rows"])if(clave(n,k) in x)x[clave(n,k)]=1;
  corta("d",m*.6);corta("tw",m*.6);corta("sink",m*.8);corta("w",m*.8);corta("l",m*.5);corta("opening",m*.2);corta("bar",m*.2);corta("depth",c.fondo/2);corta("carve",c.fondo/2);
  if(o.mesh==="Texto")corta("size",Math.min(m*.6,x[clave(n,"size")]*m*.9/siluetas(x,operacion(x,n))[0].w));
  if(tipo==="Saliente")corta("bd",Math.min(x[clave(n,"d")],x[clave(n,"w")],x[clave(n,"l")])/2);
  if(tipo==="Texto")corta("size",Math.min(m*.6,x[clave(n,"size")]*m*.9/siluetas(x,operacion(x,n))[0].w));
  ultima=escala===1?x:ultima;
  if(!falla(x,n))return x;
  x[clave(n,"place")]=suelto;
  for(const [i,j] of SITIOS){
   x[clave(n,"x")]=Math.round((x0+(x1-x0)*i/8)*10)/10;x[clave(n,"y")]=Math.round((y0+(y1-y0)*j/8)*10)/10;
   if(!falla(x,n))return x;
  }
 }
 return ultima;
}
// Cotas que se ven con las opciones elegidas: si cambian, hay que volver a dibujar el formulario.
// Cambia cuando el formulario tiene otras cotas, otras opciones u otra cara: entonces hay que dibujarlo de nuevo.
export const visibles=v=>JSON.stringify(parametros(v).filter(p=>interviene(v,p.id)).map(p=>[p.id,p.choices,/(^base|_face)$/.test(p.id)?v[p.id]:0]));
export function quitar(v,n){
 return Object.fromEntries(Object.entries(v).filter(([k])=>!k.startsWith("op"+n+"_")));
}
export function anadir(v,tipo,ultimo=0){
 const n=Math.max(ultimo,0,...numeros(v))+1;
 const nuevo=completar({...v,[clave(n,"type")]:tipo});
 return {values:encajar(nuevo,n),n};
}
// Una cara con sus medidas ya calculadas. «n» es la normal, hacia fuera.
const suma=(v,f)=>Object.entries(f).reduce((t,[k,x])=>t+x*v[k],0);
export function caraDe(v,o){
 const {o:origen,u,v:w,rect,fondo}=CARAS[v.base][o.face];
 return {o:origen.map(f=>suma(v,f)),u,v:w,n:[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],rect:rect?.map(f=>suma(v,f)),fondo:suma(v,fondo)};
}
// Punto de la pieza a partir de la posición en la cara; «z» es la distancia hacia fuera.
export const enPieza=(c,x,y,z=0)=>[0,1,2].map(i=>c.o[i]+c.u[i]*x+c.v[i]*y+c.n[i]*z);
const centro=c=>c.rect?[(c.rect[0]+c.rect[2])/2,(c.rect[1]+c.rect[3])/2]:[0,0];
export function centros(v,o){
 const c=caraDe(v,o),[cx,cy]=centro(c);
 if(o.place==="En las esquinas"){const m=o.margin,[x0,y0,x1,y1]=c.rect;return [[x0+m,y0+m],[x1-m,y0+m],[x1-m,y1-m],[x0+m,y1-m]]}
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
 }else if(o.ang&&o.dir==="A lo largo de Y"){
  for(const p of tiras(o.w,o.l,o.opening,o.bar,o.ang))lista.push({p});
 }else if(o.dir==="A lo largo de Y"){const n=tramos(o.w);for(let i=0;i<n;i++)lista.push({x:eje(i,n),y:0,w:o.opening,l:o.l})}
 else{const n=tramos(o.l);for(let j=0;j<n;j++)lista.push({x:0,y:eje(j,n),w:o.w,l:o.opening})}
 return lista;
}
// Lo que sobresale de la cara. El resto quita material.
export const sobresale=o=>o.type==="Saliente"||o.type==="Pestaña"||o.type==="Texto"&&o.mode==="En relieve";
const talla=(v,k)=>v[k]!==undefined&&v[k]!=="Sin borde"?v[k+"R"]:0;
// Distancia de un punto al contorno en el que cabe la operación; positiva por dentro. El contorno es convexo y deja
// fuera los bordes, también los de la cara por la que sale lo que atraviesa la pieza.
function holgura(v,o,x,y,corta=!sobresale(o)){
 const {base,face}=o.face===undefined?{}:{base:v.base,face:o.face},t=talla(v,"top"),b=talla(v,"bottom"),r=talla(v,"corner"),i=talla(v,"inner"),c=caraDe(v,o);
 const hondo=o.type==="Texto"?o.carve:o.end==="Ciego"?o.depth-(o.type==="Saliente"?o.rise:0):Infinity;
 const abajo=corta&&hondo>c.fondo-b?b:0,encima=o.type==="Saliente"&&corta?0:t;
 const recta=(x0,y0,x1,y1)=>Math.min(x-x0,x1-x,y-y0,y1-y);
 const matada=(x0,y0,x1,y1,delante=true,detras=true)=>{
  let d=recta(x0,y0,x1,y1);const m=Math.min(x-x0,x1-x);
  for(const [hay,p] of [[delante,y-y0],[detras,y1-y]])if(hay&&r){
   if(v.corner==="Chaflán")d=Math.min(d,(m+p-r)/Math.SQRT2);else if(m<r&&p<r)d=Math.min(d,r-Math.hypot(r-m,r-p));
  }
  return d;
 };
 if(base==="Perfil en L")return face==="Ala horizontal"?matada(0,0,v.length,v.width-v.wall-i,true,false):matada(0,v.wall+i,v.length,v.height,false,true);
 if(face==="Suelo")return Math.min(recta(...c.rect),corta?matada(0,0,v.length,v.width)-abajo:Infinity);
 if(face==="Superior"){
  const e=Math.max(encima,abajo);
  if(base==="Placa")return matada(0,0,v.length,v.width)-e;
  if(base==="Cilindro")return v.outer/2-e-Math.hypot(x,y);
  return Math.min(...[0,1,2,3,4,5].map(k=>{const n=(30+60*k)*Math.PI/180;return v.flat/2-x*Math.cos(n)-y*Math.sin(n)}))-e;
 }
 // Caras laterales. En la caja, lo que atraviesa la pared sale al hueco.
 const l=Math.max(r,v.wall??0);
 return recta(l,Math.max(b,v.floor??0),c.rect[2]-l,v.height-t);
}
// Cuántas bocas del taladro llevan avellanado.
export const bocas=o=>["Avellanado","Avellanado por las dos caras"].indexOf(o.seat)+1;
// Siluetas en la cara, para comprobar que caben: círculos {x,y,r} y rectángulos {x,y,w,l}.
export function siluetas(v,o){
 if(o.type==="Pestaña"){
  const {fuera:[dx,dy],desde,hasta}=pestana(o),m=(desde+hasta)/2,largo=hasta-desde;
  return centros(v,o).map(([x,y])=>({x:x+dx*m,y:y+dy*m,w:dx?largo:o.tw,l:dx?o.tw:largo}));
 }
 const s=o.type==="Taladro"?{r:(bocas(o)?Math.max(o.sink,o.d):o.d)/2}:o.form==="Cilíndrico"?{r:o.d/2}:
  o.type==="Texto"||o.mesh==="Texto"?medidaTexto(o.text,o.size):{w:o.w,l:o.l};
 return centros(v,o).map(([x,y])=>({x,y,...s}));
}
// Con «radio» se comprueba el taladro interior de un saliente, que puede salir por la cara contraria.
const margenDe=(v,o,s,radio)=>radio!==undefined?holgura(v,o,s.x,s.y,true)-radio:s.r!==undefined?holgura(v,o,s.x,s.y)-s.r:
 Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>holgura(v,o,s.x+a*s.w/2,s.y+b*s.l/2)));
// Distancia entre dos siluetas; negativa si se cruzan.
const separacion=(a,b)=>{
 const dx=Math.abs(a.x-b.x)-(a.r?0:a.w/2)-(b.r?0:b.w/2),dy=Math.abs(a.y-b.y)-(a.r?0:a.l/2)-(b.r?0:b.l/2);
 return (dx>0||dy>0?Math.hypot(Math.max(dx,0),Math.max(dy,0)):Math.max(dx,dy))-(a.r||0)-(b.r||0);
};
// Las bocas avellanadas de detrás, medidas en la cara de enfrente. Vacío si por ahí no hay ninguna cara.
function porDetras(v,o,face){
 const a=caraDe(v,o),b=caraDe(v,{face}),hacia=(p,e)=>p.reduce((t,x,i)=>t+x*e[i],0);
 return centros(v,o).flatMap(([x,y])=>{const p=enPieza(a,x,y,-a.fondo).map((q,i)=>q-b.o[i]);return Math.abs(hacia(p,b.n))<1e-6?[{x:hacia(p,b.u),y:hacia(p,b.v),r:o.sink/2}]:[]});
}
export const cuantos=o=>o.type==="Texto"||o.mesh==="Texto"?o.text.length:o.type==="Rejilla"?aberturas(o).length:o.place==="En las esquinas"?4:o.place==="En círculo"?o.count:o.cols*o.rows;
// En el perfil en L, lo que sale de un ala puede chocar con lo que sale de la otra.
function chocan(v,a,b){
 if(v.base!=="Perfil en L"||a.face===b.face)return false;
 if(a.face==="Ala vertical")[a,b]=[b,a];
 const {pared}=CATALOGO,sale=o=>o.type==="Texto"?o.carve:o.type==="Pestaña"?pestana(o).alto:o.rise,mitad=s=>s.r?[s.r,s.r]:[s.w/2,s.l/2];
 return siluetas(v,a).some(p=>{const [pw,pl]=mitad(p);return siluetas(v,b).some(q=>{const [qw,ql]=mitad(q);
  return Math.abs(p.x-q.x)-pw-qw<pared&&v.width-v.wall-sale(b)-(p.y+pl)<pared&&q.y-ql-(v.wall+sale(a))<pared})});
}
// Mayor letra, en pasos de 0,1 mm, con la que cabe un texto calado en su sitio.
function mayorCalado(v,o){
 const cabe=t=>{const x={...o,size:t/10};return margenDe(v,x,siluetas(v,x)[0])>=CATALOGO.pared-1e-9};
 let a=0,b=Math.round(o.size*10);
 while(b-a>1){const m=a+b>>1;if(cabe(m))a=m;else b=m}
 return a/10;
}
// Superficie abierta de una rejilla, en mm².
export const pasoRejilla=o=>o.mesh==="Texto"?calado(o.text,o.size).area:aberturas(o).reduce((s,a)=>s+(a.r?Math.PI*a.r**2:a.p?areaTiras([a.p]):a.w*a.l),0);
const errorOp=(v,n)=>(campos,m)=>errorCota(campos.split(" ").map(k=>k.startsWith("=")?k.slice(1):clave(n,k)).join(" "),titulo(v,n)+". "+m);
function validarBase(v){
 const {pared}=CATALOGO,abre=v.base==="Perfil en L",caja=v.base==="Caja abierta";
 const lados={Cilindro:"outer","Hexágono":"flat"}[v.base]||"length width",menor=Math.min(...lados.split(" ").map(k=>v[k]));
 const con=k=>talla(v,k)>0,entero1=x=>num(Math.max(0,Math.floor(x*10+1e-6)/10));
 const tope=(k,nombre,max,extra)=>{if(con(k)&&v[k+"R"]>max+1e-9)errorCota(k+"R "+extra,nombre+": "+num(v[k+"R"])+" mm no cabe. El máximo es "+entero1(max)+" mm.")};
 const grueso=(k,nombre,max,extra)=>{if(v[k]>max+1e-9)errorCota(k+" "+extra,nombre+": "+num(v[k])+" mm no cabe. El máximo es "+entero1(max)+" mm.")};
 if(abre){
  const ala=Math.min(v.width,v.height)-v.wall;
  grueso("wall","Espesor",Math.min(v.width,v.height)-1,"width height");
  tope("inner","Ángulo interior",ala-pared,"width height wall");tope("corner","Puntas de las alas",Math.min(v.length/2,ala)-pared,"length width height wall");
  if(talla(v,"inner")+talla(v,"corner")>ala-pared+1e-9)errorCota("innerR cornerR","El ángulo interior y las puntas de las alas suman "+num(talla(v,"inner")+talla(v,"corner"))+" mm. El máximo es "+entero1(ala-pared)+" mm.");
  return;
 }
 // Al matar una esquina por fuera, la pared se queda más fina frente a la esquina de dentro.
 const mata=(k,a,b)=>v[k]==="Chaflán"?a+b-Math.SQRT2*pared:a+b-pared+Math.sqrt(2*(a-pared)*(b-pared));
 if(caja){
  grueso("wall","Espesor de las paredes",(menor-1)/2,lados);grueso("floor","Espesor del suelo",v.height-1,"height");
  tope("corner","Esquinas",mata("corner",v.wall,v.wall),"wall");
 }
 if(v.corner!==undefined)tope("corner","Esquinas",menor/2-pared,lados);
 for(const [k,nombre] of [["top","Borde superior"],["bottom","Borde inferior"]]){
  tope(k,nombre,Math.min(menor/2-pared,v.height-pared),lados+" height");
  // Un borde mayor que la esquina vecina se quedaría sin sitio al rodearla.
  if(con(k)&&con("corner")){
   // Con esquinas en chaflán, el lado recto se acorta al meter el borde y no puede desaparecer.
   const cabe=v.corner==="Chaflán"?Math.min(v.cornerR,Math.floor((menor-2*v.cornerR-.1)/.8285*10+1e-6)/10):
    // Un chaflán igual que el radio de la esquina acabaría en una punta.
    v[k]==="Chaflán"?Math.round((v.cornerR-.1)*10)/10:v.cornerR;
   if(v[k+"R"]>cabe+1e-9)errorCota(k+"R cornerR",nombre+": "+num(v[k+"R"])+" mm no cabe. Con esquinas de "+num(v.cornerR)+" mm, el máximo es "+num(cabe)+" mm.");
  }
 }
 if(caja){
  const r=talla(v,"corner"),w=v.wall,esquina=v.corner==="Chaflán"?Math.min(w,(2*w-r)/Math.SQRT2):r>w?r-Math.SQRT2*(r-w):w;
  tope("bottom","Borde inferior",mata("bottom",Math.max(esquina,pared),v.floor),"wall floor");
 }
 const bordes=talla(v,"top")+talla(v,"bottom");
 if(bordes>v.height-pared+1e-9)errorCota("topR bottomR height","Los bordes superior e inferior suman "+num(bordes)+" mm. Deben dejar al menos "+num(pared)+" mm de los "+num(v.height)+" mm de altura.");
}
// Deformación al encajar, en %: la que parte cualquier plástico y la que conviene no pasar con cada uno.
const DOBLA_MAX=4;
export const DOBLA={PLA:1.5,PETG:2.5,"ABS/ASA":2};
function validarOperacion(v,n){
 const {pared}=CATALOGO,o=operacion(v,n),falla=errorOp(v,n),c=caraDe(v,o),de=" ="+Object.keys(CARAS[v.base][o.face].fondo).join(" =");
 const hueco=o.type!=="Saliente"||o.bore==="Con taladro",total=c.fondo+(o.type==="Saliente"?o.rise:0),lados=(c.rect?Object.keys(CARAS[v.base][o.face].rect[2]).concat(Object.keys(CARAS[v.base][o.face].rect[3])):[v.base==="Cilindro"?"outer":"flat"]).map(k=>" ="+k).join("");
 if(hueco&&o.end==="Ciego"&&o.depth>total-pared+1e-9)falla("depth"+de,"La profundidad debe dejar "+num(pared)+" mm de fondo. El máximo es "+num(Math.max(0,total-pared))+" mm.");
 if(o.type==="Texto"&&o.mode==="Grabado"&&o.carve>c.fondo-pared+1e-9)falla("carve"+de,"El grabado debe dejar "+num(pared)+" mm de fondo. El máximo es "+num(Math.max(0,c.fondo-pared))+" mm.");
 if(bocas(o)){
  if(bocas(o)===2&&o.end==="Ciego")falla("end seat","El avellanado por las dos caras necesita un taladro pasante.");
  if(o.sink<=o.d)falla("sink d","El avellanado de "+num(o.sink)+" mm debe ser mayor que el taladro de "+num(o.d)+" mm.");
  const fondo=o.end==="Ciego"?o.depth:c.fondo;
  if(bocas(o)===2&&o.sink-o.d>=fondo-1e-6)falla("sink d"+de,"Los dos avellanados suman "+num(o.sink-o.d)+" mm de profundidad y deben quedar por debajo de los "+num(fondo)+" mm que atraviesa el taladro.");
  if((o.sink-o.d)/2>=fondo-1e-6)falla("sink d depth"+de,"El avellanado llega a "+num((o.sink-o.d)/2)+" mm de profundidad y debe quedar por encima de "+num(fondo)+" mm.");
 }
 if(o.type==="Pestaña"){const {dobla}=pestana(o);if(dobla>DOBLA_MAX)falla("tt hook under board","La pestaña se doblaría un "+num(Number(dobla.toFixed(1)))+" % y se partiría. El máximo es "+DOBLA_MAX+" %: sube los apoyos o reduce el grosor o el gancho.")}
 const lista=siluetas(v,o),s=lista[0],ancho=s.r?2*s.r:s.w,alto=s.r?2*s.r:s.l;
 if(o.bore==="Con taladro"&&o.bd>Math.min(ancho,alto)-2*pared+1e-9)falla("bd "+(s.r?"d":"w l"),"El taladro de "+num(o.bd)+" mm debe dejar "+num(pared)+" mm de pared en el saliente.");
 if(o.type==="Rejilla"){
  const giro=o.ang*Math.PI/180,corto=o.mesh==="Agujeros"?Math.min(o.w,o.l):o.dir==="A lo largo de X"?o.l:o.w*Math.abs(Math.cos(giro))+o.l*Math.abs(Math.sin(giro));
  if(o.mesh!=="Texto"&&(o.opening>corto+1e-9||!aberturas(o).length))falla("opening w l","La abertura de "+num(o.opening)+" mm no cabe en la rejilla.");
 }else if(o.place==="En círculo"){
  const cuerda=o.pcd*Math.sin(Math.PI/o.count);
  if(cuerda<ancho+pared)falla("pcd count d","Los taladros se tocan: hay "+num(Number(cuerda.toFixed(2)))+" mm entre centros y hacen falta "+num(ancho+pared)+" mm.");
 }else if(o.place==="En las esquinas"){
  if(Math.min(c.rect[2]-c.rect[0]-2*o.margin-ancho,c.rect[3]-c.rect[1]-2*o.margin-alto)<pared-1e-9)falla("margin"+lados,"Los de las esquinas se tocan. Reduce el margen.");
 }else{
  if(o.cols>1&&o.px<ancho+pared-1e-9)falla("px cols","El paso X debe ser de al menos "+num(ancho+pared)+" mm para que no se toquen.");
  if(o.rows>1&&o.py<alto+pared-1e-9)falla("py rows","El paso Y debe ser de al menos "+num(alto+pared)+" mm para que no se toquen.");
 }
 if(Math.min(...lista.map(s=>o.bore==="Con taladro"?Math.min(margenDe(v,o,s),margenDe(v,o,s,o.bd/2)):margenDe(v,o,s)))<pared-1e-9){
  const campos=o.place==="En las esquinas"?"margin":o.place==="En círculo"?"pcd":o.place==="Centrado"?(s.r?"d":o.type==="Texto"?"size":o.type==="Pestaña"?"tw look":"w l"):"x y";
  if(o.mesh==="Texto"){
   const max=mayorCalado(v,o);
   falla("text size x y"+lados,max<TEXTO_MIN?"«"+o.text+"» no cabe calado ahí: la letra más pequeña que se imprime bien es de "+TEXTO_MIN+" mm. Usa menos letras, otra posición o una cara mayor.":
    "«"+o.text+"» de "+num(o.size)+" mm no cabe calado ahí. El tamaño máximo es "+num(max)+" mm.");
  }
  falla(campos+lados,"No cabe en la cara: debe quedar a "+num(pared)+" mm o más del borde.");
 }
 // Lo que sobresale no puede cruzarse con nada: así el orden de la lista no cambia la pieza.
 for(const m of numeros(v)){
  if(m===n)continue;
  const otra=operacion(v,m);
  if(!sobresale(o)&&!sobresale(otra))continue;
  const donde=o.place==="En las esquinas"?"margin":o.place==="Centrado"?"place":"x y",detras=(a,b)=>bocas(a)===2&&sobresale(b)&&porDetras(v,a,b.face).some(p=>siluetas(v,b).some(s=>separacion(p,s)<pared-1e-9));
  if(detras(o,otra))falla(donde,"El avellanado de la otra cara se cruza con «"+titulo(v,m)+"». Deja al menos "+num(pared)+" mm entre los dos.");
  if(detras(otra,o))falla(donde,"Se cruza con el avellanado de «"+titulo(v,m)+"», que también sale por esta cara. Deja al menos "+num(pared)+" mm entre los dos.");
  if(otra.face===o.face?siluetas(v,otra).some(b=>lista.some(a=>separacion(a,b)<pared-1e-9)):sobresale(o)&&sobresale(otra)&&chocan(v,o,otra))
   falla(donde,"Se cruza con «"+titulo(v,m)+"». Deja al menos "+num(pared)+" mm entre las dos.");
 }
}
export function validarLibre(v){
 const {maxOperaciones,maxAgujeros}=CATALOGO,lista=numeros(v);
 validarBase(v);
 if(lista.length>maxOperaciones)errorCota("base","La pieza admite "+maxOperaciones+" operaciones y tiene "+lista.length+".");
 let total=0;
 for(const n of lista){
  validarOperacion(v,n);
  total+=cuantos(operacion(v,n));
  if(total>maxAgujeros)errorOp(v,n)("cols rows count opening bar","La pieza admite "+maxAgujeros+" formas repetidas en total y con esta operación suma "+total+".");
 }
}
// Paredes más finas que dos boquillas. No impiden construir la pieza.
// Puntos de la pieza que rodean cada forma de la operación n, para señalarla en la vista 3D.
export function contornos(v,n){
 if(!numeros(v).includes(n))return [];
 const o=operacion(v,n),c=caraDe(v,o),formas=siluetas(v,o),[s]=formas,w=s.r?2*s.r:s.w,l=s.r?2*s.r:s.l,r=s.r||o.shape==="Redondeados"?Math.min(w,l)/2:0;
 const borde=r?Array.from({length:48},(_,k)=>{const a=2*Math.PI*(k+.5)/48,x=Math.cos(a),y=Math.sin(a);return [r*x+Math.sign(x)*(w/2-r),r*y+Math.sign(y)*(l/2-r)]}):
  [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[a*w/2,b*l/2]);
 return formas.map(({x,y})=>borde.map(([a,b])=>enPieza(c,x+a,y+b)));
}
export function avisosLibre(v,boquilla,material="PLA"){
 const limite=2*boquilla,avisos=[],otros=[],lista=numeros(v).map(n=>({n,o:operacion(v,n)}));
 const fina=d=>d>1e-6&&d<limite-1e-9;
 for(const [k,nombre] of [["wall","Espesor"],["floor","Suelo"]])if(fina(v[k]))avisos.push(nombre+": "+num(v[k])+" mm es una pared fina.");
 lista.forEach(({n,o},i)=>{
  const mias=siluetas(v,o);
  if(fina(Math.min(...mias.map(s=>margenDe(v,o,s)))))avisos.push(titulo(v,n)+": queda una pared fina hasta el borde.");
  if(o.type==="Rejilla"&&esPared(v.base,o.face)){
   if(o.mesh==="Ranuras"&&o.dir==="A lo largo de X")otros.push(titulo(v,n)+": en una pared, las ranuras horizontales pueden descolgarse al imprimir. Elige «A lo largo de Y» para girarlas hasta "+ANGULO_PARED+"°.");
   if(o.mesh==="Texto"&&o.size>25)otros.push(titulo(v,n)+": con letras de más de 25 mm en una pared, los trazos horizontales quedan en el aire y pueden descolgarse.");
  }
  if(o.type==="Pestaña"){
   const {dobla}=pestana(o),conviene=DOBLA[material];
   if(fina(o.tt))avisos.push(titulo(v,n)+": "+num(o.tt)+" mm es una pestaña fina.");
   if(!conviene)otros.push(titulo(v,n)+": en TPU cede demasiado y no sujeta la placa. Usa otro material.");
   else if(dobla>conviene)otros.push(titulo(v,n)+": se dobla un "+num(Number(dobla.toFixed(1)))+" % al encajar la placa. En "+material+" conviene no pasar del "+num(conviene)+" %: sube los apoyos o reduce el grosor o el gancho.");
  }
  if(o.type==="Rejilla"&&o.mesh!=="Texto"&&fina(o.bar))avisos.push(titulo(v,n)+": la separación es menor que dos pasadas de boquilla.");
  if(o.type!=="Rejilla"&&!sobresale(o)&&mias.length>1&&fina(separacion(mias[0],mias[1])))avisos.push(titulo(v,n)+": queda una pared fina entre sus agujeros.");
  for(const otra of lista.slice(i+1))if(otra.o.face===o.face&&siluetas(v,otra.o).some(b=>mias.some(a=>fina(separacion(a,b)))))
   avisos.push(titulo(v,n)+" y "+titulo(v,otra.n)+": queda una pared fina entre las dos.");
 });
 return [...avisos.map(a=>a+" Se recomienda "+num(limite)+" mm o más con esta boquilla."),...otros];
}
export function descripcion(v,n){
 const o=operacion(v,n),donde={"Centrado":"en el centro","Desde los bordes":"X "+num(o.x)+", Y "+num(o.y),"Desde el centro":"X "+num(o.x)+", Y "+num(o.y),"En las esquinas":"4 esquinas, a "+num(o.margin)+" mm","En círculo":o.count+" en círculo de Ø "+num(o.pcd)}[o.place];
 const medida=o.type==="Texto"||o.mesh==="Texto"?"«"+o.text+"» "+num(o.size)+" mm":o.type==="Pestaña"?"gancho hacia "+({Izquierda:"la izquierda",Derecha:"la derecha",Delante:"delante","Detrás":"detrás"}[o.look])+" · placa de "+num(o.board)+" a "+num(o.under)+" mm de alto":o.type==="Taladro"||o.form==="Cilíndrico"?"Ø "+num(o.d):num(o.w)+" × "+num(o.l);
 const veces=o.place!=="En las esquinas"&&o.place!=="En círculo"&&o.cols*o.rows>1?" · "+o.cols+" × "+o.rows:"";
 const alto=o.type==="Pestaña"?" · ancho "+num(o.tw):sobresale(o)?" · alto "+num(o.rise??o.carve):o.type==="Texto"?" · grabado "+num(o.carve):o.end==="Ciego"?" · prof. "+num(o.depth):"";
 const aire=o.type==="Rejilla"?(o.mesh==="Ranuras"&&o.ang&&o.dir!=="A lo largo de X"?" · "+num(o.ang)+"°":"")+" · paso de aire "+num(Math.round(pasoRejilla(o)))+" mm²":"";
 return medida+aire+alto+veces+" · "+(caras(v.base,o.type).length>1&&o.face!==caras(v.base)[0]?o.face.toLowerCase()+", ":"")+donde;
}
export const totalAgujeros=v=>numeros(v).reduce((t,n)=>t+cuantos(operacion(v,n)),0);
const ficha={id:"libre",name:"Pieza nueva",goal:"Diseñar una pieza propia a partir de una base y sus operaciones.",level:1};
export const plantillaLibre=values=>({...ficha,params:parametros(values??nueva())});
