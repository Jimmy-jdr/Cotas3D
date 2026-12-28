import {Unzlib} from "fflate";
import {num} from "./error-cota.js";
import {seed} from "./challenges.js";
import {unitOf,validateDesign} from "./interchange.js";
import {interviene} from "./libre.js";
import {plantilla} from "./templates.js";
import {studySettings} from "./sharing.js";
import {pagedPDF} from "./drawing-export.js";
import {escritor} from "./paginas.js";
import {PROJECT} from "./config.js";
import {MEDIDAS,TOPE,aliasValido,leerRespuestas,leerTarea,paraAlumno,quien,respondida,texto} from "./tarea.js";
// Lo que entrega el alumno: un PDF que se lee en cualquier visor y lleva los datos dentro, como archivo adjunto.
export const FORMATO="cotas3d-entrega-1";
const MARCA='{"format":"cotas3d-entrega-',LIMITE=10e6,DATOS=1e6;
const falla=t=>{throw Error(t)},esObjeto=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const elegir=(o,claves)=>Object.fromEntries(claves.filter(k=>o?.[k]!==undefined).map(k=>[k,o[k]]));
// Solo la pieza y sus ajustes de impresión. El autor y el grupo del plano, la impresora y la bobina apuntadas en Calidad y el
// identificador de FreeCAD se quedan en el dispositivo.
export function soloPieza(d){
 if(!esObjeto(d)||!esObjeto(d.values))falla("Falta el diseño.");
 const r=elegir(d,["schema","units","templateRevision","id","values","plate","bed","rotation","tolerance","nozzle","layer","material","postura"]);
 if(d.id!=="libre"&&typeof d.id==="string")r.values=elegir(d.values,(plantilla(d.id)?.params??[]).map(p=>p.id));
 if(d.id==="carcasa"&&Array.isArray(d.placements))r.placements=d.placements.map(p=>({component:elegir(p?.component,["id","name","w","d","h","holes","port","portH","portZ","portY","keep","window","source"]),...elegir(p,["x","y","turn"])}));
 if(esObjeto(d.analysis))r.analysis=studySettings(d.analysis);
 return structuredClone(validateDesign(r));
}
export const suma=x=>["a","b"].map(k=>seed(k+x).toString(16).padStart(8,"0")).join("");
// «resultado» es lo que vio el alumno. La corrección no lo usa para puntuar: vuelve a calcularlo.
export function montar({tarea,alias,respuestas,justificacion,diseno,vista,resultado},fecha=new Date()){
 const r={format:FORMATO,app:PROJECT.version,fecha:fecha.toISOString().slice(0,19)+"Z",tarea:paraAlumno(leerTarea(tarea)),alias,respuestas:leerRespuestas(tarea,respuestas),
  justificacion:texto(justificacion??"",TOPE.respuesta,"Justificación",{vacio:true,lineas:true}),diseno:soloPieza(diseno),vista:vista===true,resultado:resultado.map(x=>x??null)};
 if(!aliasValido(alias))falla("Falta el número de lista o el alias.");
 return {...r,suma:suma(JSON.stringify(r))};
}
export function leerEntrega(e){
 if(!esObjeto(e)||typeof e.format!=="string"||!e.format.startsWith("cotas3d-entrega-"))falla("El archivo no es una entrega de Cotas3D.");
 if(e.format!==FORMATO)falla("Esta entrega se hizo con una versión más nueva de Cotas3D. Actualiza la página.");
 const {suma:traida,...resto}=e;
 if(traida!==suma(JSON.stringify(resto)))falla("La entrega está dañada o se ha cambiado después de descargarla. Hay que volver a entregarla.");
 return validar(leerTarea(e.tarea),e);
}
// Los datos de una entrega para una tarea ya leída. También los usa la corrección con lo que tiene guardado.
export function validar(tarea,e){
 if(!esObjeto(e)||!aliasValido(e.alias))falla("El número de lista o el alias no es válido.");
 return {tarea,alias:e.alias,respuestas:leerRespuestas(tarea,e.respuestas),justificacion:texto(e.justificacion,TOPE.respuesta,"Justificación",{vacio:true,lineas:true}),diseno:soloPieza(e.diseno),
  fecha:typeof e.fecha==="string"&&!Number.isNaN(Date.parse(e.fecha))?e.fecha:"",vista:e.vista===true,
  resultado:Array.isArray(e.resultado)&&e.resultado.length===tarea.criterios.length?e.resultado.map(x=>typeof x==="boolean"?x:null):null};
}

// ---- Leer el archivo
const bytesDe=s=>Uint8Array.from(s,c=>c.charCodeAt(0)),STREAM=bytesDe("stream"),FIN=bytesDe("endstream"),OBJ=bytesDe(" obj");
function buscar(b,que,i){for(;(i=b.indexOf(que[0],i))>=0;i++){let k=1;while(k<que.length&&b[i+k]===que[k])k++;if(k===que.length)return i}return -1}
function buscarAtras(b,que,i,min){for(;i>=min;i--){let k=0;while(k<que.length&&b[i+k]===que[k])k++;if(k===que.length)return i}return min}
const ascii=b=>{let s="";for(const x of b)s+=String.fromCharCode(x);return s};
// Descomprime poco a poco: deja de hacerlo si no empieza como una entrega o si crece demasiado.
function descomprimir(b){
 const partes=[];let n=0,otro=false;
 const u=new Unzlib(p=>{partes.push(p);n+=p.length;if(n>DATOS)otro=true;if(partes.length&&n>=MARCA.length&&partes.reduce((s,q)=>s.length<MARCA.length?s+ascii(q.subarray(0,MARCA.length)):s,"").slice(0,MARCA.length)!==MARCA)otro=true});
 try{for(let i=0;i<b.length&&!otro;i+=2048)u.push(b.subarray(i,i+2048),i+2048>=b.length)}catch{if(n<MARCA.length)return null}
 if(otro)return null;const r=new Uint8Array(n);let i=0;for(const p of partes){r.set(p,i);i+=p.length}return r;
}
// Recorre los flujos del PDF en vez de su índice: así encuentra los datos aunque otro programa haya vuelto a guardar el archivo.
export function datosDePDF(b){
 let hallado=null;
 for(let i=buscar(b,STREAM,0);i>=0;){
  let a=i+STREAM.length;if(b[a]===13)a++;if(b[a]===10)a++;
  const fin=buscar(b,FIN,a);if(fin<0)break;
  const ficha=ascii(b.subarray(buscarAtras(b,OBJ,i,Math.max(0,i-3000)),i)),filtro=/\/Filter\s*(\[[^\]]*\]|\/\w+)/.exec(ficha)?.[1].replace(/[[\]\s]/g,"")??"";
  let d=b.subarray(a,fin);if(filtro==="/FlateDecode"||filtro==="/Fl")d=descomprimir(d);else if(filtro)d=null;
  if(d&&d.length<=DATOS&&ascii(d.subarray(0,MARCA.length))===MARCA)hallado=d;
  i=buscar(b,STREAM,fin+FIN.length);
 }
 if(hallado)return new TextDecoder().decode(hallado).trimEnd();
 if(buscar(b,bytesDe("/Encrypt"),0)>=0)falla("El PDF está protegido y no se pueden leer sus datos. Hay que entregar el archivo que descarga Cotas3D.");
 falla("Este PDF no lleva los datos de la entrega. Suele pasar al imprimirlo o exportarlo de nuevo. Hay que entregar el archivo que descarga Cotas3D.");
}
export function leerArchivo(b){
 if(b.length>LIMITE)falla("El archivo supera 10 MB.");
 const x=ascii(b.subarray(0,1024)).includes("%PDF-")?datosDePDF(b):b.length<=DATOS?new TextDecoder().decode(b).replace(/^\uFEFF/,""):falla("El archivo no es una entrega de Cotas3D.");
 let e;try{e=JSON.parse(x)}catch{falla("El archivo está dañado o no se ha descargado completo.")}
 return leerEntrega(e);
}

// ---- PDF de resumen
export const fechaLarga=f=>{const [a,m,d]=f.split("-");return d+"/"+m+"/"+a};
export const nombreCorto=t=>t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40).replace(/^-|-$/g,"")||"tarea";
export const nombreTarea=t=>"tarea-"+nombreCorto(t.titulo);
export const nombrePDF=(que,t,alias)=>que+"-"+nombreCorto(t.titulo)+"-"+(/^\d$/.test(alias)?"0"+alias:nombreCorto(alias))+".pdf",nombreEntrega=(t,alias)=>nombrePDF("entrega",t,alias);
// «criterios» viene de comprobar(). «foto» es {jpeg,px} o nada.
export function pdfEntrega(e,criterios,foto){
 const t=e.tarea,d=e.diseno,p=plantilla(d.id,d.values),{pages,start,line,heading,imagen,bajar}=escritor("Entrega  /  "+quien(e.alias),n=>"El diseño va dentro de este archivo: no lo cambies ni lo vuelvas a guardar   |   "+PROJECT.name+" "+PROJECT.version+"   |   "+n);
 start();const pie=foto?imagen(foto.jpeg,foto.px,72):null,ancho=foto?44:72;
 line(t.titulo,5.4,foto?28:44);line("Entregada el "+new Date(e.fecha).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"})+(t.fecha?". Fecha orientativa: "+fechaLarga(t.fecha):""),3.5,ancho);
 line("Pieza: "+p.name+(d.id==="libre"?" · "+d.values.base:""),3.5,ancho);line(d.material+" · "+d.plate+" · capa "+num(d.layer)+" mm",3.5,ancho);
 const faltan=criterios.filter(c=>c.ok!==true).length+t.preguntas.filter((q,i)=>!respondida(q,e.respuestas[i])).length;
 line(faltan?"Sin terminar: "+(faltan===1?"falta 1 cosa.":"faltan "+faltan+" cosas."):"Completa: cumple los criterios y responde a todo.",3.5,ancho);
 if(e.vista)line("Entregada después de ver la solución.",3.5,ancho);
 if(pie)bajar(pie-8);
 if(criterios.length){heading("Criterios");criterios.forEach((c,i)=>line((i+1)+". "+(c.ok?"Cumple. ":"No cumple. ")+c.texto+(c.ahora&&!c.ok?" (tiene "+c.ahora+")":"")+"."));}
 if(t.preguntas.length){heading("Preguntas");t.preguntas.forEach((q,i)=>{const r=e.respuestas[i],n=criterios.length+i+1;line(n+". "+q.texto);
  line(!respondida(q,r)?"Sin responder.":"Respuesta: "+(q.tipo==="opcion"?q.opciones[r]:r+(q.tipo==="calculo"?" "+MEDIDAS[q.que].unidad:"")))})}
 heading("Justificación");line(e.justificacion||"Sin escribir.");
 heading("Diseño entregado");
 for(const q of p.params.filter(q=>d.id!=="libre"||interviene(d.values,q.id)))line(q.label+" = "+(typeof q.value==="number"?num(d.values[q.id])+({mm:" mm",deg:"°"}[unitOf(q)]??""):d.values[q.id]));
 for(const c of d.placements??[])line(c.component.name+" · "+[c.component.w,c.component.d,c.component.h].map(num).join(" × ")+" mm");
 heading("Enunciado");line(t.enunciado);
 // «stream» se escapa para que lo que escriba el alumno no se confunda con el final del adjunto.
 const datos=JSON.stringify(e).replaceAll("stream","str\\u0065am").replace(/[\u007f-\uffff]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));
 return pagedPDF(pages,{nombre:"cotas3d-entrega.json",texto:datos});
}
