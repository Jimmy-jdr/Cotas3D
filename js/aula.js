import {unzipSync,zipSync} from "fflate";
import {num} from "./error-cota.js";
import {seed} from "./challenges.js";
import {PROJECT} from "./config.js";
import {escritor} from "./paginas.js";
import {pagedPDF} from "./drawing-export.js";
import {fechaLarga,leerArchivo,nombrePDF,suma,validar} from "./entrega.js";
import {FORMATO as TAREA,MEDIDAS,TOPE,ajustesPropios,comprobar,corregir,datos,esSuPieza,esperado,huella,inicial,leerNumero,leerTarea,masaCalculable,leerTextoTarea,nombrar,nombrePieza,quien,respondida,texto,total,usaTamano} from "./tarea.js";
// Corrección, sin pantalla: carga de archivos, puntos, avisos, notas y copia de seguridad del profesor.
// Todo se calcula con la tarea del profesor y el diseño entregado. Lo que decía la app del alumno solo se compara.
export const FORMATO="cotas3d-aula-1";
// Límites de la app, no de ninguna norma.
export const LIMITE={archivos:300,archivo:10e6,zip:200e6,copia:60e6,comentario:2000,clase:60,clases:60,tareas:500,versiones:3000};
const falla=t=>{throw Error(t)},esObjeto=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const cien=x=>Math.round(x*100)/100,entero=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const esNumero=a=>/^\d+$/.test(a),porAlias=(a,b)=>esNumero(a)&&esNumero(b)?a-b:esNumero(a)?-1:esNumero(b)?1:a.localeCompare(b,"es");

// ---- Cargar
const PK=b=>b[0]===80&&b[1]===75&&(b[2]===3&&b[3]===4||b[2]===5&&b[3]===6);
// Lo que añade el sistema al comprimir una carpeta. No es de ningún alumno.
const sobra=n=>/\/$|(^|\/)(__MACOSX\/|\._|\.DS_Store$|Thumbs\.db$|desktop\.ini$)/i.test(n);
// Abre los archivos del ZIP de uno en uno: el que esté dañado no impide leer los demás.
function* deZip(b,cuenta,nivel){
 if(b[6]&1)falla("El ZIP tiene contraseña. Descomprímelo y carga los archivos.");
 const lista=[];let i=0;
 try{unzipSync(b,{filter(f){lista.push({n:i++,nombre:f.name,pesa:f.originalSize});return false}})}catch{falla("El ZIP está dañado o no se ha descargado completo.")}
 if(lista.some(f=>f.nombre==="[Content_Types].xml"))falla("No es una entrega: parece un 3MF o un documento de Office.");
 for(const f of lista){
  if(sobra(f.nombre))continue;
  if(++cuenta.archivos>LIMITE.archivos)falla("Hay más de "+LIMITE.archivos+" archivos. Cárgalos en varias veces.");
  if(f.pesa>LIMITE.archivo){yield {nombre:f.nombre,mensaje:"El archivo supera 10 MB."};continue}
  if((cuenta.bytes+=f.pesa)>LIMITE.zip)falla("El ZIP descomprimido supera 200 MB. Cárgalo por partes.");
  let d=null,k=0;try{d=Object.values(unzipSync(b,{filter:()=>k++===f.n}))[0]}catch{}
  if(!d||d.length!==f.pesa){yield {nombre:f.nombre,mensaje:"Está dañado dentro del ZIP."};continue}
  yield* uno({nombre:f.nombre,bytes:d},cuenta,nivel+1);
 }
}
function* uno({nombre,bytes:b},cuenta,nivel){
 try{
  if(PK(b)){if(nivel>1)falla("Es un ZIP dentro de otro ZIP. Descomprímelo y cárgalo aparte.");yield* deZip(b,cuenta,nivel);return}
  const inicio=new TextDecoder("latin1").decode(b.subarray(0,1024));
  if(!inicio.includes("%PDF-")&&b.length<=1e6&&/^\s*(\xEF\xBB\xBF)?\s*\{/.test(inicio)){
   const x=new TextDecoder().decode(b).replace(/^\uFEFF/,"");let o;try{o=JSON.parse(x)}catch{falla("El archivo está dañado o no se ha descargado completo.")}
   if(typeof o.format==="string"&&o.format.startsWith("cotas3d-tarea-")){yield {nombre,tarea:leerTextoTarea(x)};return}
   if(o.format===FORMATO)falla("Es una copia de seguridad. Ábrela en «Copia de seguridad y borrado».");
   if(o.schema!==undefined&&o.values)falla("Es un diseño suelto, no una entrega. El alumno tiene que pulsar «Entregar» y subir el PDF.");
  }else if(!inicio.includes("%PDF-"))falla("No es una entrega. Tiene que ser el PDF que descarga «Entregar».");
  yield {nombre,entrega:leerArchivo(b)};
 }catch(e){yield {nombre,mensaje:e.message}}
}
// Recibe {nombre,bytes} de cada archivo elegido y da, de uno en uno, {nombre} con «entrega», «tarea» o «mensaje» de error.
export function* leerCarga(archivos,cuenta={archivos:0,bytes:0}){
 for(const a of archivos){
  if(sobra(a.nombre))continue;
  if(!PK(a.bytes)&&++cuenta.archivos>LIMITE.archivos){yield {nombre:a.nombre,mensaje:"Hay más de "+LIMITE.archivos+" archivos. Cárgalos en varias veces."};return}
  if(a.bytes.length>(PK(a.bytes)?LIMITE.zip:LIMITE.archivo)){yield {nombre:a.nombre,mensaje:"El archivo supera "+(PK(a.bytes)?"200":"10")+" MB."};continue}
  yield* uno(a,cuenta,0);
 }
}
// La tarea que traen las entregas, si el profesor no tiene su copia. Una respuesta solo vale si todas coinciden.
export function tareaDeEntregas(entregas){
 const t=structuredClone(entregas[0].tarea);
 t.preguntas.forEach((p,i)=>{if(p.tipo==="opcion"&&!entregas.every(e=>e.tarea.preguntas[i].correcta===p.correcta)){delete p.correcta;delete p.porque}});
 return t;
}

// ---- Tabla de una tarea en una clase: {clase,huella,entregas,elegida}
export const tablaNueva=(clase,h)=>({clase,huella:h,entregas:[],elegida:{}});
const vacia=(t,e,cargada)=>({id:idDe(e),cargada,e,medidas:null,fallo:"",puntos:Array(t.criterios.length+t.preguntas.length).fill(null),nota:null,comentario:""});
const sinTarea=({tarea,...e})=>e,idDe=e=>suma(JSON.stringify(sinTarea(e)));
// Añade una entrega. Devuelve si es nueva: cargar dos veces el mismo ZIP no repite nada ni toca lo corregido.
export function anadir(t,tabla,entrega,cargada=Date.now()){
 const x=vacia(t,sinTarea(entrega),cargada);if(tabla.entregas.some(y=>y.id===x.id))return false;
 tabla.entregas.push(x);delete tabla.elegida[entrega.alias];return true;
}
const orden=(a,b)=>a.cargada-b.cargada||(a.e.fecha<b.e.fecha?-1:a.e.fecha>b.e.fecha?1:0);
export const versiones=(tabla,alias)=>tabla.entregas.filter(x=>x.e.alias===alias).sort(orden);
// Cuenta la última que se cargó, salvo que el profesor elija otra.
export function vigente(tabla,alias){const l=versiones(tabla,alias);return l.find(x=>x.id===tabla.elegida[alias])??l.at(-1)??null}

// ---- Puntos
export function evaluar(t,x){
 const e=x.e,m=x.medidas??undefined,suya=esSuPieza(t,e.diseno),n=t.criterios.length;
 const filas=[...comprobar(t,e.alias,e.diseno,m).map((c,i)=>({nombre:nombrar(t,c),esperado:esperado(t,c,c.dato),ok:suya&&x.fallo&&c.ok===null?false:c.ok,entregado:!suya?"otra pieza":c.ok===null?(x.fallo?"sin pieza":"sin comprobar"):c.ahora||(c.ok?"sí":"no"),puntos:c.puntos})),
  ...corregir(t,e.respuestas,m).map((c,i)=>{const p=t.preguntas[i],r=e.respuestas[i],hay=respondida(p,r);
   return {nombre:p.texto,pregunta:p.tipo,esperado:c.esperado,ok:p.tipo==="calculo"&&x.fallo?hay&&null:!hay?false:c.ok,entregado:!hay?"sin responder":p.tipo==="opcion"?p.opciones[r]:p.tipo==="calculo"?num(leerNumero(r))+" "+MEDIDAS[p.que].unidad:r,puntos:p.puntos}})];
 filas.forEach((f,i)=>{f.propuesta=f.ok===true?f.puntos:0;f.dados=x.puntos[i];f.valen=f.dados??f.propuesta;f.falta=f.puntos>0&&f.ok===null&&f.dados===null});
 const max=total(t),puntos=cien(filas.reduce((s,f)=>s+f.valen,0)),propuesta=max?Math.min(10,cien(puntos/max*10)):null;
 return {filas,cumplidos:filas.slice(0,n).filter(f=>f.ok===true).length,criterios:n,puntos,max,propuesta,nota:x.nota??propuesta,medida:!!(m||x.fallo)};
}

// ---- Avisos: algo que mirar, no una acusación
// Criterios con un dato exacto distinto por alumno: son los que dicen de quién es la pieza.
const propios=t=>t.criterios.flatMap((c,i)=>c.min!==undefined&&(c.tipo==="operaciones"||c.op==="=")?[i]:[]);
const lista=(l,uno,varios)=>l.length===1?uno+" "+l[0]:varios+" "+(l.length>3?l.slice(0,3).join(", ")+" y "+(l.length-3)+" más":l.slice(0,-1).join(", ")+" y "+l.at(-1));
// «del alumno 6», «de los alumnos 6 y 14», «del alias luna».
export const de=l=>{const n=l.filter(esNumero),a=l.filter(x=>!esNumero(x));return [n.length&&lista(n,"del alumno","de los alumnos"),a.length&&lista(a,"del alias","de los alias")].filter(Boolean).join(" y ")};
const ordenado=v=>Array.isArray(v)?v.map(ordenado):esObjeto(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,ordenado(v[k])])):v;
// La pieza, sin la impresora ni los ajustes de Cálculos, que pueden coincidir sin que signifique nada.
const pieza=d=>JSON.stringify(ordenado([d.id,d.values,d.placements??null]));
const dia=f=>{const d=new Date(f);return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,"0")).join("-")};
export const cantidad=(n,uno,varios)=>n+" "+(n===1?uno:varios);
// Filas de la clase en orden: los números que faltan también salen, si la clase usa números.
export function filasDe(t,clase,tabla){
 const alias=[...new Set(tabla.entregas.map(x=>x.e.alias))],numeros=alias.filter(esNumero),usaNumeros=numeros.length>0||!alias.length;
 const todos=[...new Set([...(usaNumeros?Array.from({length:clase.alumnos},(_,i)=>String(i+1)):[]),...alias])].sort(porAlias);
 const suyos=propios(t),dato=new Map(),datoDe=a=>dato.get(a)??(dato.set(a,suyos.length?datos(t,a):[]),dato.get(a)),mismos=(a,b)=>suyos.every(i=>datoDe(a)[i]===datoDe(b)[i]);
 const filas=todos.map(a=>{const x=vigente(tabla,a);return {alias:a,x,ev:x&&evaluar(t,x),avisos:[]}}),hay=filas.filter(f=>f.x),grupos=new Map();
 const partida=inicial(t),sinTocar=pieza(partida);
 for(const f of hay){const k=pieza(f.x.e.diseno);grupos.set(k,[...grupos.get(k)??[],f])}
 for(const f of hay){
  const {alias:a,x,ev}=f,e=x.e,di=(tipo,texto)=>f.avisos.push({tipo,texto}),veces=versiones(tabla,a).length;
  if(!esSuPieza(t,e.diseno))di("otra pieza","Ha entregado otra pieza: «"+nombrePieza({pieza:e.diseno.id,base:e.diseno.values.base})+"»");
  if(x.fallo)di("sin pieza","La pieza no se ha podido rehacer: "+x.fallo);else if(!ev.medida)di("sin rehacer","Falta rehacer la pieza");
  const igualQue=pieza(e.diseno),cotas=suyos.filter(i=>t.criterios[i].tipo==="cota"),valor=i=>e.diseno.values[t.criterios[i].cota],tocada=i=>Math.abs(valor(i)-partida.values[t.criterios[i].cota])>1e-6;
  if(igualQue===sinTocar)di("sin cambios","La pieza es la de partida, sin cambios");
  // Un valor de partida que nadie ha tocado puede coincidir con el de otro alumno: eso no dice nada. Cuenta el dato que falla y sí se ha cambiado.
  else if(esSuPieza(t,e.diseno)&&suyos.some(i=>ev.filas[i].ok===false&&(!cotas.includes(i)||tocada(i)))&&(!cotas.length||cotas.some(tocada))){
   // Primero las cotas, que se comparan sin medir nada; luego, el resto de criterios propios.
   const otros=todos.filter(b=>b!==a&&!mismos(a,b)&&cotas.every(i=>Math.abs(datoDe(b)[i]-valor(i))<1e-6)).filter(b=>cotas.length===suyos.length||(c=>suyos.every(i=>c[i].ok===true))(comprobar(t,b,e.diseno,x.medidas??undefined)));
   if(otros.length)di("datos de otro","Su pieza cumple los datos "+de(otros)+", no los suyos");
  }
  const iguales=igualQue===sinTocar?[]:grupos.get(igualQue).filter(g=>g!==f);
  if(iguales.length){const normal=iguales.every(g=>mismos(a,g.alias));di(normal?"igual":"idéntico","Diseño idéntico al "+de(iguales.map(g=>g.alias))+(normal?". Es normal: la tarea les pide lo mismo":""))}
  if(veces>1)di("repetida","Ha entregado "+veces+" veces");
  if(esNumero(a)&&+a>clase.alumnos)di("fuera de lista","La clase llega al "+clase.alumnos);
  const cambiados=ajustesPropios(t,e.diseno);if(cambiados.length)di("ajustes propios","La masa sale de sus ajustes: "+[cambiados.slice(0,-1).join(", "),cambiados.at(-1)].filter(Boolean).join(" y "));
  if(e.vista)di("solución vista","Entregada después de ver la solución");
  if(t.fecha&&e.fecha&&dia(e.fecha)>t.fecha)di("tarde","Entregada el "+fechaLarga(dia(e.fecha))+", después de la fecha, según el reloj del alumno");
  if(e.resultado&&ev.medida&&!x.fallo&&t.criterios.some((_,i)=>e.resultado[i]!==null&&ev.filas[i].ok!==null&&e.resultado[i]!==ev.filas[i].ok))di("resultado distinto","Al alumno le salía otro resultado en algún criterio");
  const abiertas=ev.filas.filter(q=>q.falta&&q.pregunta==="abierta").length,sin=ev.filas.filter(q=>q.falta&&q.pregunta==="opcion").length;
  if(abiertas)di("por valorar","Falta valorar "+cantidad(abiertas,"pregunta abierta","preguntas abiertas"));
  if(sin)di("sin respuesta","No sé la respuesta correcta de "+cantidad(sin,"pregunta","preguntas")+": abre tu copia de la tarea o pon los puntos");
 }
 for(const f of filas)if(!f.x)f.avisos.push({tipo:"sin entrega",texto:"Sin entrega"});
 return filas;
}

// ---- Notas para la hoja de cálculo
// Con «;», coma decimal y marca UTF-8, que es lo que espera Excel con Windows en español. La fecha, año-mes-día: no se confunde en ningún idioma.
const celda=v=>{
 if(typeof v==="number")return String(v).replace(".",",");
 // Un texto que empiece así, Excel lo ejecutaría como fórmula.
 const s=(/^\s*[=+\-@\t\r]/.test(v)?"'":"")+v;return /[";\n\r]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;
};
export function csvNotas(t,filas){
 const corto=(x,n)=>x.length>n?x.slice(0,n-1).trimEnd()+"…":x;
 const cabeza=["Alias","Entregado","Fecha","Nota","Puntos","Puntos máximos","Criterios cumplidos","Criterios",...t.criterios.map((c,i)=>"C"+(i+1)+" "+nombrar(t,c)+" (máx. "+num(c.puntos)+")"),...t.preguntas.map((p,i)=>"P"+(i+1)+" "+corto(p.texto,40)+" (máx. "+num(p.puntos)+")"),"Avisos","Comentario"];
 const huecos=n=>Array(n).fill(""),cuerpo=filas.map(({alias:a,x,ev,avisos})=>[esNumero(a)?+a:a,...(x?["sí",x.e.fecha?dia(x.e.fecha):"",ev.nota??"",ev.puntos,ev.max,ev.cumplidos,ev.criterios,...ev.filas.map(f=>f.falta?"":f.valen)]:["no",...huecos(6+t.criterios.length+t.preguntas.length)]),avisos.map(q=>q.texto).join(". "),x?.comentario??""]);
 return "\uFEFF"+[cabeza,...cuerpo].map(l=>l.map(celda).join(";")).join("\r\n")+"\r\n";
}
// Lo que recibe el alumno. Los avisos no salen: son para el profesor. Las respuestas, solo si la tarea deja verlas.
export function pdfComentarios(t,{alias:a,x,ev}){
 const {pages,start,line,heading}=escritor("Corrección  /  "+quien(a),n=>PROJECT.name+" "+PROJECT.version+"   |   "+n),e=x.e;start();
 line(t.titulo,5.4,44);line("Nota: "+(ev.nota===null?"sin nota":num(ev.nota)+" sobre 10")+"   ("+num(ev.puntos)+" de "+num(ev.max)+" puntos)",4.6,60);
 if(e.fecha)line("Entregada el "+new Date(e.fecha).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short"}));
 if(x.comentario){heading("Comentario");line(x.comentario)}
 const n=t.criterios.length,pts=f=>f.falta?"Sin valorar":num(f.valen)+" de "+num(f.puntos);
 if(n){heading("Criterios");ev.filas.slice(0,n).forEach((f,i)=>line((i+1)+". "+f.nombre+". Se pide: "+f.esperado+". Tu pieza: "+f.entregado+". Puntos: "+pts(f)+"."))}
 if(ev.filas.length>n){heading("Preguntas");ev.filas.slice(n).forEach((f,i)=>{line((n+i+1)+". "+f.nombre);line("Tu respuesta: "+f.entregado+(/[.!?…]$/.test(f.entregado)?"":".")+" Puntos: "+pts(f)+".");
  if(t.solucion&&f.esperado&&f.ok===false)line("Respuesta correcta: "+f.esperado+".")})}
 return pagedPDF(pages);
}
export async function zipComentarios(t,filas){
 const r={};for(const f of filas){if(!f.x)continue;let n=nombrePDF("comentarios",t,f.alias);for(let k=2;Object.hasOwn(r,n);k++)n=nombrePDF("comentarios",t,f.alias).replace(/\.pdf$/,"-"+k+".pdf");r[n]=new Uint8Array(await pdfComentarios(t,f).arrayBuffer())}
 return new Blob([zipSync(r)],{type:"application/zip"});
}

// ---- Seguimiento: notas por alias y lo que más falla, solo con lo que se ha cargado
export function seguimiento(clase,tablas,tareas){
 const hechas=tablas.filter(b=>b.clase===clase.id&&b.entregas.length).map(b=>{const r=tareas.get(b.huella);return {h:b.huella,t:r.tarea,cuando:r.tarea.fecha||dia(Math.min(...b.entregas.map(x=>x.cargada))),filas:filasDe(r.tarea,clase,b)}}).sort((a,b)=>a.cuando<b.cuando?-1:a.cuando>b.cuando?1:a.t.titulo.localeCompare(b.t.titulo,"es"));
 const alias=[...new Set(hechas.flatMap(k=>k.filas.filter(f=>f.x).map(f=>f.alias)))].sort(porAlias),fallos=new Map();
 for(const k of hechas)for(const {x,ev} of k.filas)if(x)ev.filas.forEach(f=>{
  if(f.ok===null||f.pregunta==="abierta")return;const q=fallos.get(f.nombre)??{nombre:f.nombre,fallan:0,de:0,tareas:new Set()};q.de++;q.fallan+=f.ok?0:1;q.tareas.add(k.h);fallos.set(f.nombre,q)});
 return {tareas:hechas.map(({h,t})=>({huella:h,titulo:t.titulo})),
  filas:alias.map(a=>{const notas=hechas.map(k=>{const f=k.filas.find(f=>f.alias===a);return f?.x?f.ev.nota:null}),con=notas.filter(n=>n!==null);return {alias:a,notas,media:con.length?cien(con.reduce((s,n)=>s+n,0)/con.length):null}}),
  fallos:[...fallos.values()].filter(q=>q.fallan).map(q=>({...q,tareas:q.tareas.size})).sort((a,b)=>b.fallan/b.de-a.fallan/a.de||b.fallan-a.fallan||a.nombre.localeCompare(b.nombre,"es"))};
}

// ---- Lo guardado: se vuelve a comprobar al abrirlo y al restaurar una copia
const cuando=x=>Number.isFinite(x)&&x>=0?Math.floor(x):0;
export function leerClase(c){
 if(!esObjeto(c)||typeof c.id!=="string"||!/^[a-z0-9]{1,24}$/.test(c.id)||!entero(c.alumnos,1,999))falla("Una clase no es válida.");
 return {id:c.id,nombre:texto(c.nombre,LIMITE.clase,"Nombre de la clase"),alumnos:c.alumnos};
}
export function leerRegistro(r){if(!esObjeto(r))falla("Una tarea no es válida.");const tarea=leerTarea(r.tarea);return {huella:huella(tarea),tarea,propia:r.propia===true,creada:cuando(r.creada)}}
function leerMedidas(m){
 if(m===null||m===undefined)return null;if(!esObjeto(m))falla("Las medidas de una entrega no son válidas.");
 const r={};for(const k of [...Object.keys(MEDIDAS),"soporte"])r[k]=m[k]===null||Number.isNaN(m[k])?null:Number.isFinite(m[k])&&m[k]>=0?m[k]:falla("Las medidas de una entrega no son válidas.");
 return {...r,cabe:m.cabe===true,seCae:m.seCae===true,...(m.exacta===true?{exacta:true}:{})};
}
// Hay que medirla otra vez si se midió cuando a la app le faltaba la densidad del TPU, o sobre la malla y la tarea pide una medida total. «Pieza nueva» siempre se midió en el sólido.
const alDia=(m,d,t)=>d.material==="TPU"&&m?.masa===null&&masaCalculable(d)||m&&!m.exacta&&d.id!=="libre"&&usaTamano(t)?null:m;
const maximos=t=>[...t.criterios,...t.preguntas].map(c=>c.puntos);
// Con «malas», una entrega que no se entienda va ahí y no impide leer las demás.
export function leerTabla(b,clases,tareas,malas){
 if(!esObjeto(b)||!clases.has(b.clase)||!tareas.has(b.huella)||!Array.isArray(b.entregas)||b.entregas.length>LIMITE.versiones)falla("Una tabla de notas no es válida.");
 const t=tareas.get(b.huella).tarea,tope=maximos(t),r=tablaNueva(b.clase,b.huella),vistos=new Set();
 const una=x=>{
  if(!esObjeto(x)||!Array.isArray(x.puntos)||x.puntos.length!==tope.length||!x.puntos.every((p,i)=>p===null||Number.isFinite(p)&&p>=0&&p<=tope[i])||!(x.nota===null||Number.isFinite(x.nota)&&x.nota>=0&&x.nota<=10))falla("Los puntos de una entrega no son válidos.");
  const e=sinTarea(validar(t,x.e)),id=idDe(e);if(vistos.has(id))return;
  r.entregas.push({id,cargada:cuando(x.cargada),e,medidas:alDia(leerMedidas(x.medidas),e.diseno,t),fallo:texto(x.fallo??"",500,"Entrega",{vacio:true}),puntos:x.puntos.map(p=>p===null?null:cien(p)),nota:x.nota===null?null:cien(x.nota),comentario:texto(x.comentario??"",LIMITE.comentario,"Comentario",{vacio:true,lineas:true})});vistos.add(id);
 };
 for(const x of b.entregas)try{una(x)}catch(e){if(!malas)throw e;malas.push(x)}

 if(esObjeto(b.elegida))for(const x of r.entregas)if(b.elegida[x.e.alias]===x.id&&Object.hasOwn(b.elegida,x.e.alias))r.elegida[x.e.alias]=x.id;
 return r;
}
// Lo guardado que no se entiende: qué es, en palabras. Cada uno lleva su llave y el dato como estaba.
function decirDanado({llave,dato},{clases,tareas}){
 const [tipo,a,b]=llave.split("/"),nombre=(x,que,un)=>typeof x==="string"&&x.trim()?que+" «"+x.trim().slice(0,LIMITE.clase)+"»":un;
 if(tipo==="c")return nombre(dato?.nombre,"la clase","una clase");if(tipo==="t")return nombre(dato?.tarea?.titulo,"la tarea","una tarea");if(tipo!=="n")return "un dato";
 const t=tareas.get(b)?.tarea.titulo,c=clases.get(a)?.nombre,malas=[];try{leerTabla(dato,clases,tareas,malas)}catch{malas.length=0}
 if(!malas.length)return t&&c?"las notas de «"+t+"» en «"+c+"»":"unas notas"+(t??c?" de «"+(t??c)+"»":"");
 const x=malas[0]?.e?.alias;return malas.length>1?malas.length+" entregas de «"+t+"»":typeof x==="string"&&x&&x.length<=30?"la entrega del "+quien(x)+" en «"+t+"»":"una entrega de «"+t+"»";
}
export function decirDanados(base){
 const l=[...new Set(base.danados.map(d=>decirDanado(d,base)))],n=l.length>5?l.splice(4).length:0;if(n)l.push(n+" más");
 return l.length>1?l.slice(0,-1).join(", ")+" y "+l.at(-1):l[0]??"";
}
const aCopia=({llave,cuando:c,dato})=>({llave,cuando:c??0,dato});
export const escribirDanados=({danados},fecha=new Date())=>JSON.stringify({format:"cotas3d-aula-danado-1",app:PROJECT.version,fecha:fecha.toISOString().slice(0,19)+"Z",datos:danados.map(aCopia)},null,1);
// La misma marca mientras sea lo mismo, esté en su sitio o apartado.
export const marcaDanados=({danados})=>danados.length?suma(JSON.stringify(danados.map(d=>JSON.stringify([d.llave,d.dato])).sort())):"";
export const firmar=r=>JSON.stringify({...r,suma:suma(JSON.stringify(r))});
export function escribirCopia({clases,tareas,tablas,danados=[]},fecha=new Date()){
 const r={format:FORMATO,app:PROJECT.version,fecha:fecha.toISOString().slice(0,19)+"Z",clases:[...clases.values()],tareas:[...tareas.values()],tablas:[...tablas.values()].filter(b=>b.entregas.length),...(danados.length?{danados:danados.map(aCopia)}:{})};
 return firmar(r);
}
// Devuelve la copia entera ya comprobada, o falla sin haber tocado nada.
export function leerCopia(x){
 if(x.length>LIMITE.copia)falla("La copia supera "+LIMITE.copia/1e6+" MB.");
 let o;try{o=JSON.parse(x.replace(/^\uFEFF/,""))}catch{falla("La copia está dañada o no se ha descargado completa.")}
 if(!esObjeto(o)||typeof o.format!=="string"||!o.format.startsWith("cotas3d-aula-"))falla("El archivo no es una copia de seguridad de «Corregir».");
 if(o.format!==FORMATO)falla("Esta copia se hizo con una versión más nueva de Cotas3D. Actualiza la página.");
 const {suma:traida,...resto}=o;if(traida!==suma(JSON.stringify(resto)))falla("La copia está dañada o se ha cambiado.");
 for(const [k,max] of [["clases",LIMITE.clases],["tareas",LIMITE.tareas],["tablas",LIMITE.clases*LIMITE.tareas]])if(!Array.isArray(o[k])||o[k].length>max)falla("La copia no es válida.");
 const clases=new Map(o.clases.map(c=>{const r=leerClase(c);return [r.id,r]})),tareas=new Map(o.tareas.map(r=>{const q=leerRegistro(r);return [q.huella,q]})),tablas=new Map();
 if(clases.size!==o.clases.length)falla("La copia repite una clase.");
 for(const b of o.tablas){const r=leerTabla(b,clases,tareas),k=llaveTabla(r.clase,r.huella);if(tablas.has(k))falla("La copia repite una tabla de notas.");tablas.set(k,r)}
 const danados=o.danados??[];if(!Array.isArray(danados)||!danados.every(d=>esObjeto(d)&&typeof d.llave==="string"))falla("La copia no es válida.");
 return {clases,tareas,tablas,danados:danados.map(d=>({llave:d.llave,cuando:cuando(d.cuando),dato:d.dato})),fecha:typeof o.fecha==="string"&&!Number.isNaN(Date.parse(o.fecha))?o.fecha:""};
}
export const llaveTabla=(clase,h)=>clase+"/"+h;
export const cuentaDe=({clases,tablas})=>cantidad(clases.size,"clase","clases")+" y "+cantidad([...tablas.values()].reduce((n,b)=>n+b.entregas.length,0),"entrega","entregas");
export {TAREA,TOPE};
