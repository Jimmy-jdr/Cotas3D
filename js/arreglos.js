import {tabNotice} from "./advanced-designs.js";
import {seVe} from "./campos.js";
import {num} from "./error-cota.js";
import {unitOf,validateDesign} from "./interchange.js";
import {avisosLibre,numeros,titulo} from "./libre.js";
import {cabenTodas,maximo} from "./medidas.js";
import {defaults,plantilla} from "./templates.js";
// Cómo corregir una cota que no vale o que da un aviso. Sin DOM.
// Un arreglo solo se ofrece después de aplicarlo a una copia del diseño y ver que el problema desaparece.
const AJUSTES={rotation:["Giro en placa",0,360,5,"°"],tolerance:["Holgura diametral global",0,1,.05," mm"],layer:["Altura de capa",.05,.6,.01," mm"],
 bed0:["Ancho X",10,1000,1," mm"],bed1:["Fondo Y",10,1000,1," mm"],bed2:["Altura Z",10,1000,1," mm"]};
const redondear=x=>Math.round(x*1e6)/1e6;
const leer=(d,k)=>/^bed\d$/.test(k)?d.bed[+k[3]]:k in AJUSTES?d[k]:d.values[k];
function poner(d,k,x){
 const c=structuredClone(d);if(/^bed\d$/.test(k))c.bed[+k[3]]=x;else if(k in AJUSTES)c[k]=x;else c.values[k]=x;return c;
}
function ficha(d,k){
 if(k in AJUSTES){const [label,min,max,step,unidad]=AJUSTES[k];return {id:k,label,min,max,step,value:0,unidad}}
 const p=plantilla(d.id,d.values).params.find(p=>p.id===k);if(!p)return null;
 return {...p,label:p.corto??p.label,unidad:unitOf(p)==="mm"?" mm":unitOf(p)==="deg"?"°":""};
}
// Vale si pasa la validación completa y cabe en la cama lo que ya tenía que caber.
const valido=(d,k)=>{try{validateDesign(d);if(!k||k in AJUSTES)return true;const p=ficha(d,k);return typeof p.min!=="number"||leer(d,k)<=maximo(p,d)+1e-9}catch{return false}};
// El valor más cercano a x que cumple. Busca hacia abajo y hacia arriba, primero a saltos y luego afinando.
function cercano(p,x,cumple,tope=Infinity){
 const n=Math.round((p.max-p.min)/p.step),valor=i=>redondear(p.min+i*p.step),desde=Math.max(0,Math.min(n,Math.round((x-p.min)/p.step)));
 if(valor(desde)!==x&&cumple(valor(desde)))return valor(desde);
 let mejor=null;
 for(const s of [-1,1]){
  let malo=0,bueno=null;
  for(let q=1;;q*=2){const i=desde+s*q,fin=i<=0?0:i>=n?n:i,paso=Math.abs(fin-desde);if(paso<=malo||malo*p.step>=tope)break;if(cumple(valor(fin))){bueno=paso;break}malo=paso}
  // Si a saltos no aparece, se mira toda la barra: lo que vale puede ser un tramo corto entre dos que no.
  if(bueno===null&&tope===Infinity){const largo=s<0?desde:n-desde,paso=Math.max(1,Math.ceil(largo/60));malo=0;for(let q=paso;q<=largo;q+=paso){if(cumple(valor(desde+s*q))){bueno=q;break}malo=q}}
  if(bueno===null)continue;
  while(bueno-malo>1){const m=(malo+bueno)>>1;if(cumple(valor(desde+s*m)))bueno=m;else malo=m}
  if(mejor===null||bueno<mejor.q)mejor={q:bueno,v:valor(desde+s*bueno)};
 }
 return mejor?.v??null;
}
const letras=(d,p,x)=>{const t=String(x??"").replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]/g,"").slice(0,12).trimEnd();return t.trim()?t:defaults(plantilla(d.id,d.values))[p.id]};
const boton=(p,v,propia)=>(propia?"Poner ":"Cambiar «"+p.label.replace(/ \((mm|°)\)$/,"")+"» a ")+(typeof v==="number"?num(v)+p.unidad:"«"+v+"»");
const arreglo=(d,p,v,propia)=>({cota:p.id,valor:v,texto:boton(p,v,propia),diseno:poner(d,p.id,v)});

// Arreglos de una entrada que no vale: primero la cota que se está cambiando y después la otra que la limita.
// «bueno» es el último diseño válido, por si el campo se ha quedado vacío. «minimo», el que enseña el campo si es mayor que el de la cota.
export function arreglos(d,error,cota,bueno,minimo){
 const r=[],campos=[...new Set([cota,...(error?.campos??[])])],habia=bueno?lista(bueno).length:0;
 for(const k of campos){
  const p=ficha(d,k);if(!p||p.choices||r.length===2||!(k in AJUSTES)&&!seVe(d.id,d.values,k))continue;
  const x=leer(d,k),propia=k===cota,sirve=v=>valido(poner(d,k,v),k),limpio=v=>sirve(v)&&lista(poner(d,k,v)).length<=habia;
  if(typeof p.min!=="number"){const v=letras(d,p,x);if(v!==x&&sirve(v))r.push(arreglo(d,p,v,propia));continue}
  if(propia&&minimo>p.min)p.min=minimo;
  // Mejor un valor que tampoco deje una pared fina; si no lo hay, uno que valga.
  const v=Number.isFinite(x)?cercano(p,x,limpio)??cercano(p,x,sirve):propia&&bueno&&sirve(leer(bueno,k))?leer(bueno,k):null;
  if(v!==null&&v!==x)r.push(arreglo(d,p,v,propia));
 }
 // Si ningún número lo arregla, quizá sí otra opción.
 if(!r.length)for(const k of campos.some(k=>/^vent(_text|Size)$/.test(k))?[...campos,"vent","grille"]:campos){
  const p=ficha(d,k);if(!p?.choices)continue;
  const v=p.choices.find(c=>c!==leer(d,k)&&valido(poner(d,k,c)));if(v!==undefined){r.push(arreglo(d,p,v,k===cota));break}
 }
 return r;
}

const FINAS={wall:"Pared",floor:"Suelo",tabT:"Pestaña",thick:"Plato"};
// Avisos de un diseño que vale pero puede salir mal: [{cota,texto,cotas}]. «cotas» son las que pueden quitarlo.
function lista(d){
 const v=d.values,dos=redondear(2*d.nozzle),fina=x=>x>1e-6&&x<dos-1e-9,r=[];
 if(d.id==="libre"){
  for(const texto of avisosLibre(v,d.nozzle,d.material)){
   const n=numeros(v).find(n=>texto.startsWith(titulo(v,n)+":")||texto.startsWith(titulo(v,n)+" y "));
   r.push(n===undefined?{cota:texto.startsWith("Suelo")?"floor":"wall",cotas:[texto.startsWith("Suelo")?"floor":"wall"],texto}:
    {cota:"op"+n+"_type",cotas:["dir","tt","hook","under","bar","size","d","sink","w","l","margin","pcd","px","py","x","y"].map(k=>"op"+n+"_"+k),texto});
  }
  return r;
 }
 const pasadas="más fina que dos pasadas de la boquilla de "+num(d.nozzle)+" mm";
 for(const [k,nombre] of Object.entries(FINAS))if(k in v&&seVe(d.id,v,k)&&fina(v[k]))r.push({cota:k,cotas:[k],texto:nombre+" de "+num(v[k])+" mm: es "+pasadas.replace("fina",nombre==="Suelo"||nombre==="Plato"?"fino":"fina")+"."});
 if(["casquillo","arandela","hex"].includes(d.id)){const e=redondear(((v.outer??v.flat)-v.bore)/2);if(fina(e))r.push({cota:"bore",cotas:["bore",v.outer===undefined?"flat":"outer"],texto:"Entre el taladro y el exterior quedan "+num(e)+" mm: es una pared "+pasadas+"."})}
 if(d.id==="placa"){const e=redondear(v.pitch-Math.max(v.sink,v.bore));if((v.cols>1||v.rows>1)&&fina(e))r.push({cota:"sink",cotas:["sink","pitch"],texto:"Entre dos avellanados quedan "+num(e)+" mm: es una pared "+pasadas+"."})}
 if(d.id==="llavero"&&v.depth<d.layer-1e-9)r.push({cota:"depth",cotas:["depth"],texto:"El texto de "+num(v.depth)+" mm es más bajo que una capa de "+num(d.layer)+" mm y no saldrá."});
 const pestana=d.id==="termica"&&tabNotice(v,d.material).replace(/\d+,\d+(?= %)/,x=>num(Math.round(+x.replace(",",".")*10)/10));if(pestana)r.push({cota:"tabHook",cotas:["tabHook","tabT","stand","hold"],texto:pestana});
 return r;
}
// Cada aviso con los arreglos que lo quitan sin dejar otro nuevo. Como mucho, dos por aviso.
export function avisos(d,cuantos=4){
 const antes=lista(d);
 return antes.map((a,i)=>{
  if(i>=cuantos)return {...a,arreglos:[]};
  const quita=c=>{try{validateDesign(c)}catch{return false}const q=lista(c);return q.length<antes.length&&!q.some(b=>b.cota===a.cota&&b.texto.replace(/[\d,]+ mm/g,"")===a.texto.replace(/[\d,]+ mm/g,""))};
  const r=[];
  for(const k of a.cotas){
   const p=ficha(d,k);if(!p||!seVe(d.id,d.values,k))continue;const x=leer(d,k);
   if(p.choices){const v=p.choices.find(c=>c!==x&&quita(poner(d,k,c)));if(v!==undefined)r.push({...arreglo(d,p,v,k===a.cota),cambio:.9});continue}
   if(typeof x!=="number")continue;
   const talla=Math.max(Math.abs(x),2),mejor=r.length>1?r.map(q=>q.cambio).sort((a,b)=>a-b)[1]:Infinity,v=cercano({...p,max:maximo(p,d)},x,q=>quita(poner(d,k,q)),mejor*talla);
   if(v!==null&&v!==x)r.push({...arreglo(d,p,v,k===a.cota),cambio:Math.abs(v-x)/talla});
  }
  // Un cambio enorme no es un arreglo: la pieza sería otra.
  return {...a,arreglos:r.filter(q=>q.cambio<=1).sort((a,b)=>a.cambio-b.cambio).slice(0,2)};
 });
}
// La pieza no cabe: la cota que menos hay que cambiar para que quepa.
export function paraQueQuepa(d){
 if(cabenTodas(d))return null;let mejor=null;
 for(const q of plantilla(d.id,d.values).params){
  if(typeof q.value!=="number"||!seVe(d.id,d.values,q.id))continue;const p=ficha(d,q.id),x=d.values[q.id];
  const cabe=v=>{const c=poner(d,q.id,v);return cabenTodas(c)&&valido(c)};if(!cabe(p.min)&&!cabe(maximo(p,d)))continue;
  const v=cercano({...p,max:Math.min(p.max,Math.max(x,p.min))},x,cabe);if(v===null||v===x)continue;
  const cambio=Math.abs(v-x)/Math.max(Math.abs(x),2);if(!mejor||cambio<mejor.cambio)mejor={...arreglo(d,p,v,false),cambio};
 }
 return mejor;
}
