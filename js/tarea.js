import {deflateSync,inflateSync} from "fflate";
import {num} from "./error-cota.js";
import {seed} from "./challenges.js";
import {beds,sample,unitOf,validateDesign} from "./interchange.js";
import {CATALOGO,cambiarBase,cuantos,interviene,nueva,numeros,operacion} from "./libre.js";
import {analyse,estimate} from "./manufacturing.js";
import {DENSIDAD} from "./lista-imprimir.js";
import {plantilla,templates} from "./templates.js";
import {catalog} from "./catalog.js";
// Tarea del profesor, sin pantalla: formato, datos de cada alumno, enlace y comprobación de los criterios desde el diseño.
// La usan el editor, la pantalla del alumno y la corrección, para que los tres digan lo mismo.
// La tarea que usa la masa lleva además con qué se calcula, y otro número de formato: una app sin actualizar lo dice en vez de descartar el dato.
export const FORMATO="cotas3d-tarea-1",CON_MASA="cotas3d-tarea-2";
export const IMPRESION={material:"PLA",densidad:DENSIDAD.PLA,relleno:20,paredes:3,boquilla:.4},BOQUILLAS=[.2,.4,.6,.8];
// Límites de la app: los textos caben en un enlace y las listas, en una pantalla.
export const TOPE={bytes:100000,titulo:100,enunciado:2000,criterios:20,preguntas:20,pregunta:300,opciones:6,opcion:200,porque:300,respuesta:1500,valores:200,puntos:100,enlace:9000};
export const MEDIDAS={
 x:{nombre:"Medida total en X",unidad:"mm"},y:{nombre:"Medida total en Y",unidad:"mm"},z:{nombre:"Medida total en Z",unidad:"mm"},
 volumen:{nombre:"Volumen de la pieza",unidad:"cm³"},masa:{nombre:"Masa estimada",unidad:"g"},maciza:{nombre:"Masa si fuera maciza",unidad:"g"}
};
// «Masa si fuera maciza» solo se pregunta: como criterio confundiría, porque la pieza se imprime con relleno.
export const MEDIBLES=["x","y","z","volumen","masa"];
const MARGEN=.1; // mm que se admiten en «exactamente» con una medida total: 46,2 vale para un hexágono de 46,19.
export const OPERACIONES={
 Taladro:{uno:"taladro",varios:"taladros",campo:"d",de:x=>"de "+x},Hueco:{uno:"hueco o ranura",varios:"huecos o ranuras",campo:"w",de:x=>"de "+x+" en X"},
 Rejilla:{uno:"rejilla",varios:"rejillas",campo:"opening",de:x=>"con aberturas de "+x},Saliente:{uno:"saliente",varios:"salientes",campo:"rise",de:x=>"de "+x+" de alto"},
 Texto:{uno:"texto",varios:"textos",campo:"size",de:x=>"con letra de "+x},"Pestaña":{uno:"pestaña",varios:"pestañas",campo:"board",de:x=>"para una placa de "+x}
};
const CONDICION={"=":"",">=":"al menos ","<=":"como mucho "};
const redondo=x=>Number(x.toFixed(6)),esObjeto=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const falla=t=>{throw Error(t)};
const unir=(x,u)=>num(x)+(u==="°"?u:u?" "+u:"");
const unidadDe=p=>({mm:"mm",deg:"°"}[unitOf(p)]??"");

// ---- Pieza de la tarea
export const inicial=t=>{
 const s=sample(plantilla(t.pieza)),p=t.impresion??IMPRESION;if(t.pieza==="libre")s.values=cambiarBase(nueva(),t.base);
 // Se escriben para que la masa no dependa de lo que hubiera antes en Cálculos.
 return {...s,material:p.material,nozzle:p.boquilla,layer:Math.min(s.layer,redondo(p.boquilla*.7)),analysis:{fill:String(p.relleno),loops:String(p.paredes),density:String(p.densidad),designMaterial:p.material}};
};
const medidasQueUsa=t=>[...t.criterios.filter(c=>c.tipo==="medida"),...t.preguntas.filter(p=>p.tipo==="calculo")].map(c=>c.que),masas=t=>medidasQueUsa(t).filter(k=>k==="masa"||k==="maciza");
export const usaMasa=t=>masas(t).length>0,usaTamano=t=>medidasQueUsa(t).some(k=>k==="x"||k==="y"||k==="z");
export const decirImpresion=p=>p.material+" de "+num(p.densidad)+" g/cm³, "+num(p.relleno)+" % de relleno, "+p.paredes+(p.paredes===1?" perímetro":" perímetros")+" y boquilla de "+num(p.boquilla)+" mm";
export const cotas=t=>plantilla(t.pieza,t.pieza==="libre"?cambiarBase(nueva(),t.base):undefined).params.filter(p=>p.id!=="base"&&(typeof p.value==="number"||p.choices));
export const nombrePieza=t=>t.pieza==="libre"?"Pieza nueva · "+t.base:plantilla(t.pieza).name;
export const esSuPieza=(t,d)=>d.id===t.pieza&&(t.pieza!=="libre"||d.values.base===t.base);

// ---- Lectura: devuelve un objeto nuevo, solo con lo conocido y siempre en el mismo orden
export function texto(x,max,que,{vacio=false,lineas=false}={}){
 if(typeof x!=="string")falla(que+": falta el texto.");
 const s=x.normalize("NFC").replace(/\r\n?/g,"\n").replace(/\t/g," ").replace(lineas?/[^\P{C}\n]/gu:/\p{C}/gu,lineas?"":" ").trim();
 if(!s&&!vacio)falla(que+": falta el texto.");
 if(s.length>max)falla(que+": tiene "+s.length+" caracteres y el máximo es "+max+".");
 return s;
}
const cifra=(x,min,max,que)=>Number.isFinite(x)&&x>=min&&x<=max?redondo(x):falla(que+": "+(Number.isFinite(x)?num(x)+" no vale. ":"falta el número. ")+"Va de "+num(min)+" a "+num(max)+".");
const puntos=(x,que)=>{const p=cifra(x,0,TOPE.puntos,que+", puntos");return Math.round(p*100)/100};
// El valor de un criterio: el mismo para todos, o uno distinto para cada alumno entre un mínimo y un máximo.
function valorDe(c,min,max,que,entero){
 const uno=(x,nombre)=>{const n=cifra(x,min,max,que+nombre);if(entero&&!Number.isInteger(n))falla(que+nombre+": tiene que ser un número entero.");return n};
 if(c.min===undefined)return {valor:uno(c.valor,"")};
 const r={min:uno(c.min,", mínimo"),max:uno(c.max,", máximo"),paso:cifra(c.paso,entero?1:.001,max-min,que+", paso")};
 if(entero&&!Number.isInteger(r.paso))falla(que+", paso: tiene que ser un número entero.");
 if(r.max<=r.min)falla(que+": el máximo tiene que ser mayor que el mínimo.");
 const n=(r.max-r.min)/r.paso+1+1e-6;
 if(n<2)falla(que+": el paso es mayor que el intervalo.");if(n>=TOPE.valores+1)falla(que+": salen más de "+TOPE.valores+" valores. Pon un paso mayor.");
 return r;
}
const condicion=(c,que,admite=["=",">=","<="])=>admite.includes(c.op)?c.op:falla(que+": elige una condición.");
function criterio(c,t,i){
 const que="Criterio "+(i+1),p=puntos(c?.puntos,que);
 switch(c.tipo){
  case "cota":{const q=cotas(t).find(x=>x.id===c.cota&&typeof x.value==="number");if(!q)falla(que+": esa cota no es de la pieza.");
   return {tipo:"cota",cota:q.id,op:condicion(c,que),...valorDe(c,q.min,q.max,que+", "+q.label,q.step===1),puntos:p}}
  case "opcion":{const q=cotas(t).find(x=>x.id===c.cota&&x.choices);if(!q||!q.choices.includes(c.valor))falla(que+": esa opción no es de la pieza.");
   return {tipo:"opcion",cota:q.id,valor:c.valor,puntos:p}}
  case "medida":{if(!MEDIBLES.includes(c.que))falla(que+": elige qué se mide.");
   return {tipo:"medida",que:c.que,op:condicion(c,que,MEDIDAS[c.que].unidad==="mm"?undefined:[">=","<="]),...valorDe(c,.01,10000,que+", "+MEDIDAS[c.que].nombre),puntos:p}}
  case "soportes":return {tipo:"soportes",puntos:p};
  case "cabe":if(c.impresora!==""&&!Object.hasOwn(beds,c.impresora))falla(que+": impresora desconocida.");return {tipo:"cabe",impresora:c.impresora,puntos:p};
  case "operaciones":{if(t.pieza!=="libre"||!Object.hasOwn(OPERACIONES,c.operacion))falla(que+": esa operación solo existe en «Pieza nueva».");
   const q=CATALOGO.operaciones[c.operacion].find(x=>x.id===OPERACIONES[c.operacion].campo),cuantas=cifra(c.cuantas,1,CATALOGO.maxAgujeros,que+", cuántas");
   if(!Number.isInteger(cuantas))falla(que+", cuántas: tiene que ser un número entero.");
   return {tipo:"operaciones",operacion:c.operacion,cuantas,...(c.valor===undefined&&c.min===undefined?{}:valorDe(c,q.min,q.max,que+", "+q.label)),puntos:p}}
  case "componente":if(t.pieza!=="carcasa"||!catalog.some(x=>x.id===c.componente))falla(que+": componente desconocido.");return {tipo:"componente",componente:c.componente,puntos:p};
 }
 falla(que+": tipo desconocido.");
}
function pregunta(c,i){
 const que="Pregunta "+(i+1),p=puntos(c?.puntos,que),t=texto(c.texto,TOPE.pregunta,que);
 if(c.tipo==="abierta")return {tipo:"abierta",texto:t,puntos:p};
 if(c.tipo==="calculo")return Object.hasOwn(MEDIDAS,c.que)?{tipo:"calculo",texto:t,que:c.que,tolerancia:cifra(c.tolerancia,.1,50,que+", margen en %"),puntos:p}:falla(que+": elige qué se calcula.");
 if(c.tipo!=="opcion")falla(que+": tipo desconocido.");
 if(!Array.isArray(c.opciones)||c.opciones.length<2||c.opciones.length>TOPE.opciones)falla(que+": pon de 2 a "+TOPE.opciones+" opciones.");
 const opciones=c.opciones.map((o,k)=>texto(o,TOPE.opcion,que+", opción "+(k+1)));
 if(c.correcta!==undefined&&!opciones[Number.isInteger(c.correcta)?c.correcta:-1])falla(que+": marca cuál es la correcta.");
 return {tipo:"opcion",texto:t,opciones,...(c.correcta===undefined?{}:{correcta:c.correcta}),...(c.porque?{porque:texto(c.porque,TOPE.porque,que+", explicación")}:{}),puntos:p};
}
function leerImpresion(p){
 if(!esObjeto(p))falla("La tarea no dice con qué se calcula la masa.");
 if(!Object.hasOwn(DENSIDAD,p.material))falla("Masa de la tarea: material desconocido.");
 const r={material:p.material,densidad:cifra(p.densidad,.1,5,"Masa de la tarea, densidad"),relleno:cifra(p.relleno,0,100,"Masa de la tarea, relleno"),paredes:cifra(p.paredes,1,15,"Masa de la tarea, perímetros"),boquilla:p.boquilla};
 if(!Number.isInteger(r.paredes))falla("Masa de la tarea, perímetros: tiene que ser un número entero.");
 if(!BOQUILLAS.includes(r.boquilla))falla("Masa de la tarea: elige una boquilla de "+BOQUILLAS.map(num).join(", ")+" mm.");
 return r;
}
const fechaReal=f=>/^\d{4}-\d{2}-\d{2}$/.test(f)&&new Date(f+"T00:00:00Z").toJSON()?.slice(0,10)===f;
export function leerTarea(t){
 if(!esObjeto(t))falla("El archivo no es una tarea de Cotas3D.");
 if(t.format!==FORMATO&&t.format!==CON_MASA)falla(typeof t.format==="string"&&t.format.startsWith("cotas3d-tarea-")?"Esta tarea se hizo con una versión más nueva de Cotas3D. Actualiza la página.":"El archivo no es una tarea de Cotas3D.");
 const r={format:t.format,titulo:texto(t.titulo,TOPE.titulo,"Título"),enunciado:texto(t.enunciado,TOPE.enunciado,"Enunciado",{lineas:true}),pieza:t.pieza};
 if(t.pieza==="libre"){if(!Object.hasOwn(CATALOGO.bases,t.base))falla("Elige la base de la pieza nueva.");r.base=t.base}
 else if(!templates.some(x=>x.id===t.pieza))falla("Plantilla desconocida.");
 r.fecha=t.fecha||"";if(r.fecha&&!(typeof r.fecha==="string"&&fechaReal(r.fecha)))falla("La fecha no es válida.");
 r.solucion=t.solucion===true;
 if(t.alumnos!==undefined){r.alumnos=cifra(t.alumnos,1,999,"Número de alumnos");if(!Number.isInteger(r.alumnos))falla("Número de alumnos: tiene que ser entero.")}
 for(const [k,max,leer] of [["criterios",TOPE.criterios,(c,i)=>criterio(c,r,i)],["preguntas",TOPE.preguntas,pregunta]]){
  if(!Array.isArray(t[k])||t[k].length>max||!t[k].every(esObjeto))falla("La tarea admite hasta "+max+" "+k+".");
  r[k]=t[k].map(leer);
 }
 if(!r.criterios.length&&!r.preguntas.length)falla("Añade al menos un criterio o una pregunta.");
 if(r.format===CON_MASA)r.impresion=leerImpresion(t.impresion);
 return r;
}
// De lo escrito en el editor a la tarea que se reparte. Sin masa, o si es una antigua sin tocar, queda en el formato de siempre.
export const paraRepartir=({impresion,...t})=>leerTarea({...t,format:impresion&&usaMasa(t)?CON_MASA:FORMATO,...(impresion?{impresion}:{})});
export function leerTextoTarea(x){
 if(x.length>TOPE.bytes)falla("La tarea supera 100 kB.");
 let t;try{t=JSON.parse(x.replace(/^\uFEFF/,""))}catch{falla("El archivo está dañado o no se ha descargado completo.")}
 return leerTarea(t);
}
export const escribirTarea=t=>JSON.stringify(leerTarea(t),null,2);
// Lo que falta para repartirla.
export function faltaEn(t){
 const i=t.preguntas.findIndex(p=>p.tipo==="opcion"&&p.correcta===undefined);
 if(i>=0)return "Pregunta "+(i+1)+": marca cuál es la correcta.";
 return total(t)>0?"":"Pon puntos en algún criterio o pregunta.";
}
export const total=t=>redondo([...t.criterios,...t.preguntas].reduce((n,c)=>n+c.puntos,0));

// ---- Lo que recibe el alumno
const sinRespuestas=t=>({...t,preguntas:t.preguntas.map(({correcta,porque,...p})=>p)});
export function paraAlumno({alumnos,...t}){return t.solucion?t:sinRespuestas(t)}
// Identifica la tarea sin depender de las respuestas ni del número de alumnos: vale para la copia del profesor y para el enlace.
export function huella({alumnos,...t}){const x=JSON.stringify(sinRespuestas(t));return ["a","b"].map(k=>seed(k+x).toString(16).padStart(8,"0")).join("")}
export function enlaceTarea(t,base){
 const bytes=deflateSync(new TextEncoder().encode(JSON.stringify(paraAlumno(leerTarea(t)))),{level:9});
 if(bytes.length>TOPE.enlace)falla("La tarea no cabe en un enlace. Reparte el archivo.");
 const url=new URL("./",base);url.hash="t1="+btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return url.href;
}
export function tareaDeEnlace(hash){
 if(!hash.startsWith("#t1="))return null;
 if(hash.length>TOPE.enlace*4/3+100)falla("El enlace supera el tamaño admitido.");
 let x;try{x=new TextDecoder("utf-8",{fatal:true}).decode(inflateSync(Uint8Array.from(atob(hash.slice(4).replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0))))}
 catch{x=""}
 if(!x)falla("El enlace de la tarea está incompleto. Pide que te lo envíen otra vez.");
 return leerTextoTarea(x);
}

// ---- Número de lista o alias
// Nombres de pila frecuentes. Es un aviso de la app, no una lista completa: no puede reconocerlos todos.
const DE_PILA=new Set(("adrian alba alberto alejandra alejandro alex alicia alvaro ana andrea andres angel angela antonio beatriz carla carlos carmen carolina celia claudia cristian cristina daniel daniela david diego elena emma eva fatima fernando francisco gabriel gonzalo guillermo hugo ignacio ines irene isabel ivan jaime javier jesus joaquin jorge jose juan julia laura leo lorena lucas lucia luis manuel marcos maria marina mario marta martin mateo miguel mohamed monica nerea nicolas noelia nuria oscar pablo patricia paula pedro pilar rafael raquel raul ruben samuel sandra santiago sara sergio silvia sofia teresa tomas valeria veronica victor victoria yolanda").split(" "));
export const aliasValido=a=>typeof a==="string"&&(/^[1-9]\d{0,2}$/.test(a)||/^(?=.*\p{L})[\p{L}\p{N}]{2,16}$/u.test(a)&&a===a.normalize("NFC").toLowerCase());
export function leerAlias(x){
 const a=String(x??"").normalize("NFC").trim(),otro=" Usa tu número de lista o una sola palabra que no diga quién eres.";
 if(!a)falla("Escribe tu número de lista o un alias.");
 if(/^\d+$/.test(a)){if(!aliasValido(String(Number(a))))falla("El número de lista va del 1 al 999.");return String(Number(a))}
 if(/^[xyz]?\d{7,8}[a-z]$/i.test(a))falla("Parece un documento de identidad."+otro);
 if(a.includes("@"))falla("Parece un correo."+otro);
 const llano=a.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
 if(/^\p{L}+([\s.,_-]+\p{L}+)+$/u.test(a)||/^\p{Lu}\p{Ll}+\p{Lu}/u.test(a)||DE_PILA.has(llano))falla("Parece un nombre."+otro);
 if(!aliasValido(a.toLowerCase()))falla("El alias es una sola palabra, de 2 a 16 letras o números.");
 return a.toLowerCase();
}
export const quien=a=>/^\d+$/.test(a)?"alumno "+a:"alias "+a;

// ---- Datos de cada alumno
export const valores=c=>c.min===undefined?null:Array.from({length:Math.floor((c.max-c.min)/c.paso+1e-6)+1},(_,k)=>redondo(c.min+k*c.paso));
export const combinaciones=t=>t.criterios.reduce((n,c)=>n*BigInt(valores(c)?.length??1),1n);
const mcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
// Un número tan grande como haga falta, siempre el mismo para el mismo texto.
function sorteo(x,N){let h=0n;for(let i=0,tope=1n;tope<N<<32n;i++,tope<<=32n)h=h<<32n|BigInt(seed(i+"|"+x));return h}
const reparto=t=>JSON.stringify([t.titulo,t.pieza,t.base??"",...t.criterios.filter(c=>c.min!==undefined).map(c=>[c.tipo,c.cota??c.que??c.operacion,c.min,c.max,c.paso])]);
const desde=(t,i)=>t.criterios.map(c=>{const l=valores(c);if(!l)return c.valor;const n=BigInt(l.length),k=Number(i%n);i/=n;return l[k]});
// Números seguidos reciben combinaciones distintas hasta agotarlas: el salto no tiene divisores comunes con el total.
export function datos(t,alias){
 const N=combinaciones(t);if(N===1n)return desde(t,0n);
 const x=reparto(t),n=/^\d+$/.test(alias)?BigInt(alias):sorteo("alias|"+alias+"|"+x,N);
 let salto=N/4n+sorteo("salto|"+x,N)%(N/2n+1n);while(!salto||mcd(salto,N)!==1n)salto++;
 return desde(t,(n*salto+sorteo("origen|"+x,N))%N);
}
// La pieza de partida con esos datos, y los criterios que no se pueden cumplir a la vez.
export function conDatos(t,dato){
 const d=inicial(t),lista=cotas(t),lim={};let choque=null;
 t.criterios.forEach((c,i)=>{
  if(c.tipo!=="cota"&&c.tipo!=="opcion")return;const l=lim[c.cota]??={a:-Infinity,b:Infinity,quien:[]},x=dato[i];
  if(c.tipo==="opcion"){if(l.fija!==undefined&&l.fija!==x)choque??=[...l.quien,i];l.fija=x}
  else{if(c.op!=="<=")l.a=Math.max(l.a,x);if(c.op!==">=")l.b=Math.min(l.b,x);if(l.a>l.b+1e-9)choque??=[...l.quien,i]}
  l.quien.push(i);
 });
 for(const [k,l] of Object.entries(lim)){const p=lista.find(p=>p.id===k);d.values[k]=l.fija??Math.min(l.b,Math.max(l.a,p.value))}
 return {diseno:d,choque};
}
// Comprueba que cada combinación se puede construir, con el resto de cotas en su valor de partida.
export function revisar(t,max=1000){
 const N=combinaciones(t),todas=N<=BigInt(max),n=todas?Number(N):max;let malas=0,ejemplo="",choque=null;
 for(let i=0;i<n;i++){
  const dato=todas?desde(t,BigInt(i)):datos(t,String(i+1)),r=conDatos(t,dato);
  if(r.choque){choque??=r.choque;malas++;continue}
  try{validateDesign(r.diseno)}catch(e){malas++;ejemplo||=t.criterios.map((c,k)=>c.min===undefined?"":decir(t,c,dato[k])).filter(Boolean).join(", ")+(ejemplo?"":": ")+e.message}
 }
 return {N,probadas:n,todas,malas,ejemplo:ejemplo.replace(/^: /,""),choque:choque&&choque.map(i=>i+1)};
}

// ---- Criterios
export function decir(t,c,dato){
 switch(c.tipo){
  case "cota":{const p=cotas(t).find(p=>p.id===c.cota);return p.label+": "+CONDICION[c.op]+unir(dato,unidadDe(p))}
  case "opcion":return cotas(t).find(p=>p.id===c.cota).label+": "+dato;
  case "medida":return MEDIDAS[c.que].nombre+": "+CONDICION[c.op]+unir(dato,MEDIDAS[c.que].unidad);
  case "soportes":return "Sin soportes";
  case "cabe":return c.impresora?"Cabe en la "+c.impresora:"Cabe en la impresora elegida";
  case "operaciones":{const o=OPERACIONES[c.operacion];return "Al menos "+c.cuantas+" "+(c.cuantas===1?o.uno:o.varios)+(dato===undefined?"":" "+o.de(unir(dato,"mm")))}
  case "componente":return "Lleva la ficha «"+catalog.find(x=>x.id===c.componente).name+"»";
 }
}
// El mismo criterio en dos partes, para ponerlo en una tabla: qué se mira y qué se espera.
export function nombrar(t,c){
 switch(c.tipo){
  case "cota":case "opcion":return cotas(t).find(p=>p.id===c.cota).label;
  case "medida":return MEDIDAS[c.que].nombre;
  case "soportes":return "Sin soportes";case "cabe":return "Cabe en la impresora";case "componente":return "Componente";
  case "operaciones":{const n=OPERACIONES[c.operacion].varios;return n[0].toUpperCase()+n.slice(1)}
 }
}
export function esperado(t,c,dato){
 if(c.tipo==="soportes")return "sí";if(c.tipo==="cabe")return c.impresora||"la elegida";if(c.tipo==="componente")return catalog.find(x=>x.id===c.componente).name;
 const x=decir(t,c,dato);if(c.tipo!=="operaciones")return x.slice(nombrar(t,c).length+2);
 return "al menos "+c.cuantas+(dato===undefined?"":" "+OPERACIONES[c.operacion].de(unir(dato,"mm")));
}
const cumple=(x,op,y,margen=1e-6)=>op==="="?Math.abs(x-y)<=margen:op===">="?x>=y-margen:x<=y+margen;
// Recorrer una malla grande cuesta: se hace una vez por pieza construida.
const areas=new WeakMap(),areaDe=meshes=>{if(!areas.has(meshes))areas.set(meshes,analyse(meshes,"Z").area);return areas.get(meshes)};
// Con qué calcula la masa el diseño, cuando la tarea no lo fija. Lo que falta o no vale queda en NaN.
// La densidad de partida es la de la tarjeta de impresión. En TPU, una edición anterior dejaba el campo en blanco: vale lo mismo que no tocarlo.
const densidadPropia=d=>{const a=d.analysis??{};return a.density!==undefined&&(a.designMaterial??d.material)===d.material&&!(d.material==="TPU"&&a.density==="")};
function suya(d){
 const a=d.analysis??{},dato=(k,de,min,max)=>{const v=a[k]===undefined?de:Number(a[k]);return a[k]!==""&&v>=min&&v<=max?v:NaN};
 return {material:d.material,densidad:densidadPropia(d)?dato("density",0,.1,5):DENSIDAD[d.material],
  relleno:dato("fill",20,0,100),paredes:dato("loops",3,1,15),boquilla:d.nozzle};
}
export const masaCalculable=d=>Object.values(suya(d)).every(x=>typeof x==="string"||Number.isFinite(x));
// Lo que se mide de la pieza ya construida: las mallas, el volumen en mm³ y la medida del sólido, que se da con dos decimales, los que se ven. «impresion» es lo que fija la tarea.
// «exacta» distingue estas medidas de las que se guardaron cuando se medía la malla.
export function medir(d,{meshes,volumen,medida},impresion){
 const [x,y,z]=medida.map(v=>Math.round(v*100)/100),p=impresion??suya(d);
 return {x,y,z,exacta:true,volumen:volumen/1000,masa:estimate(volumen,areaDe(meshes),p.boquilla,p.paredes,p.relleno,p.densidad,6,1,0).mass,maciza:volumen/1000*p.densidad};
}
// En una tarea que no la fija, lo que el alumno ha cambiado y mueve la masa: qué ha puesto y qué traía la pieza de partida.
export function ajustesPropios(t,d){
 if(t.impresion||!usaMasa(t))return [];
 const p=suya(d),r=[],mira=(nombre,x,de,u="",ude=u,nota="")=>{if(Object.is(x,de)||Math.abs(x-de)<1e-9)return;r.push(nombre+" "+(typeof x==="string"?x:Number.isFinite(x)?num(x)+u:"sin poner")+" (de partida, "+(typeof de==="string"?de:num(de)+ude)+nota+")")};
 mira("material",p.material,IMPRESION.material,"","",p.material==="TPU"&&!densidadPropia(d)?"; "+num(DENSIDAD.TPU)+" g/cm³ es criterio de la app":"");
 if(Number.isFinite(p.densidad))mira("densidad",p.densidad,DENSIDAD[p.material]," g/cm³","");
 if(masas(t).includes("masa")){mira("relleno",p.relleno,IMPRESION.relleno," %","");mira("perímetros",p.paredes,IMPRESION.paredes);mira("boquilla",p.boquilla,IMPRESION.boquilla," mm","")}
 return r;
}
// Lo que dice la postura de impresión: superficie que pide soporte, si cabe y si se sostiene.
export function medirImpresion(r){
 const suyas=r.cuerpos.map(c=>({c,m:c.medidas.find(m=>m.clave===c.clave)}));
 return {soporte:suyas.reduce((n,{m})=>n+m.pide,0),cabe:!r.fuera.length,seCae:suyas.some(({c,m})=>c.manual&&!m.sostiene)};
}
// «ok» es verdadero, falso o nulo si aún no se sabe. «ahora» es lo que tiene la pieza.
export function comprobar(t,alias,d,m){
 const dato=datos(t,alias),v=d.values,suya=esSuPieza(t,d);
 return t.criterios.map((c,i)=>{
  const r=(ok,ahora="")=>({...c,dato:dato[i],texto:decir(t,c,dato[i]),ok,ahora});
  if(!suya)return r(false,"la pieza abierta es otra");
  switch(c.tipo){
   case "cota":{const p=cotas(t).find(p=>p.id===c.cota);return Number.isFinite(v[c.cota])?r(cumple(v[c.cota],c.op,dato[i]),unir(v[c.cota],unidadDe(p))):r(false)}
   case "opcion":return r(v[c.cota]===dato[i],String(v[c.cota]??""));
   case "operaciones":{const o=OPERACIONES[c.operacion];let n=0;
    for(const k of numeros(v)){const x=operacion(v,k);if(x.type===c.operacion&&(dato[i]===undefined||interviene(v,"op"+k+"_"+o.campo)&&Math.abs(x[o.campo]-dato[i])<1e-6))n+=["Rejilla","Texto"].includes(x.type)?1:cuantos(x)}
    return r(n>=c.cuantas,String(n))}
   case "componente":{const q=catalog.find(x=>x.id===c.componente);return r(!!d.placements?.some(p=>p.component.id===q.id&&["w","d","h"].every(k=>p.component[k]===q[k])))}
   case "medida":{const x=m?.[c.que];return x===undefined?r(null,"calculando"):Number.isFinite(x)?r(cumple(x,c.op,dato[i],c.op==="="?MARGEN+1e-6:1e-6),unir(Math.round(x*100)/100,MEDIDAS[c.que].unidad)):r(false,"falta un dato en Cálculos")}
   case "soportes":return m?.soporte===undefined?r(null,"calculando"):r(m.soporte===0&&!m.seCae,m.soporte?unir(Math.max(1,Math.round(m.soporte)),"mm²")+" con soporte":m.seCae?"así no se sostiene":"");
   case "cabe":if(c.impresora&&d.plate!==c.impresora)return r(false,d.plate);return m?.cabe===undefined?r(null,"calculando"):r(m.cabe,m.cabe?d.plate:"no cabe");
  }
 });
}

// ---- Preguntas
export function leerNumero(x){const s=String(x).trim();return /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(s)?Number(s.replace(",",".")):NaN}
// Una respuesta por pregunta: texto en las abiertas y de cálculo, número de opción en las de cuestionario, o nada.
export function leerRespuestas(t,lista){
 if(!Array.isArray(lista)||lista.length!==t.preguntas.length)falla("Las respuestas no corresponden a la tarea.");
 return t.preguntas.map((p,i)=>{const r=lista[i];
  if(r===null||r==="")return null;
  if(p.tipo==="opcion")return Number.isInteger(r)&&r>=0&&r<p.opciones.length?r:falla("Pregunta "+(i+1)+": respuesta no válida.");
  return texto(r,p.tipo==="calculo"?30:TOPE.respuesta,"Pregunta "+(i+1),{vacio:true,lineas:true})||null;
 });
}
export const respondida=(p,r)=>r!==null&&r!==undefined&&(p.tipo==="calculo"?Number.isFinite(leerNumero(r)):r!=="");
// Las abiertas las puntúa el profesor: «ok» queda nulo.
export const corregir=(t,respuestas,m)=>t.preguntas.map((p,i)=>{
 const r=respuestas[i],hay=respondida(p,r);
 if(p.tipo==="abierta")return {respondida:hay,ok:null,esperado:""};
 if(p.tipo==="opcion")return {respondida:hay,ok:p.correcta===undefined?null:hay&&r===p.correcta,esperado:p.correcta===undefined?"":p.opciones[p.correcta]};
 const x=m?.[p.que];if(!Number.isFinite(x))return {respondida:hay,ok:null,esperado:""};
 return {respondida:hay,ok:hay&&Math.abs(leerNumero(r)-x)<=Math.abs(x)*p.tolerancia/100+1e-9,esperado:unir(Math.round(x*100)/100,MEDIDAS[p.que].unidad)};
});

// ---- Retos anteriores
// Se siguen abriendo igual en Ejercicios. Esto solo los copia a una tarea nueva, con otros datos para cada alumno.
export function deReto(r){
 const criterios=[],fuera=[],lista=cotas({pieza:r.template});
 for(const x of r.rules){
  const op=x.op==="="?"=":x.op[0]===">"?">=":"<=",v=x.variation?{min:redondo(x.target-x.variation),max:redondo(x.target+x.variation),paso:x.variation}:{valor:x.target};
  const p=lista.find(p=>p.id===x.metric);
  if(p)criterios.push({tipo:"cota",cota:p.id,op,...v,puntos:1});
  else if(x.metric==="mass"&&op!=="=")criterios.push({tipo:"medida",que:"masa",op,...v,puntos:1});
  else fuera.push(x.metric==="mass"?"la masa exacta":"el coeficiente de seguridad");
 }
 if(r.component)criterios.push({tipo:"componente",componente:r.component,puntos:1},{tipo:"opcion",cota:"closure",valor:"Labio",puntos:1});
 return {tarea:{format:criterios.some(c=>c.que==="masa")?CON_MASA:FORMATO,titulo:r.title,enunciado:r.task,pieza:r.template,fecha:"",solucion:false,criterios,preguntas:[{tipo:"abierta",texto:"Justifica tus decisiones de diseño.",puntos:1}],...(criterios.some(c=>c.que==="masa")?{impresion:IMPRESION}:{})},fuera};
}
export const ejemplo={format:CON_MASA,titulo:"Caja para sensor",enunciado:"Diseña una caja con tapa para un sensor. Respeta tus medidas, ajusta el resto para gastar poco material y comprueba que se imprime sin soportes.",pieza:"caja",fecha:"",solucion:false,alumnos:30,
 criterios:[{tipo:"cota",cota:"length",op:"=",min:60,max:100,paso:5,puntos:2},{tipo:"cota",cota:"wall",op:"=",min:1.6,max:2.8,paso:.4,puntos:1},{tipo:"medida",que:"masa",op:"<=",valor:45,puntos:2},{tipo:"soportes",puntos:1}],
 preguntas:[{tipo:"calculo",texto:"Volumen de tu pieza, en cm³.",que:"volumen",tolerancia:2,puntos:2},{tipo:"abierta",texto:"¿Qué cambiarías para gastar menos material sin que la caja pierda resistencia?",puntos:2}],impresion:IMPRESION};
