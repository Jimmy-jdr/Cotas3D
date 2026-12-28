// Entrega del alumno: PDF de resumen con los datos dentro. Ida y vuelta, privacidad y archivos dañados o rehechos.
// Uso: node pruebas/entregas.mjs [CARPETA]   (con carpeta, guarda un PDF de muestra)
import assert from "node:assert/strict";
import {writeFileSync} from "node:fs";
import {join} from "node:path";
import {deflateSync} from "node:zlib";
import {anadir,nueva} from "../js/libre.js";
import {beds,readDesign,writeDesign} from "../js/interchange.js";
import {templates} from "../js/templates.js";
import * as T from "../js/tarea.js";
import * as E from "../js/entrega.js";

const latin=b=>Buffer.from(b).toString("latin1"),bytes=s=>new Uint8Array(Buffer.from(s,"latin1")),copia=x=>structuredClone(x);
const pdf=async(e,criterios,foto)=>new Uint8Array(await E.pdfEntrega(e,criterios,foto).arrayBuffer());
const medidas={x:60,y:40,z:30,volumen:30,masa:30,maciza:37,soporte:0,cabe:true,seCae:false};
const PREGUNTAS=[{tipo:"calculo",texto:"Volumen, en cm³",que:"volumen",tolerancia:2,puntos:1},{tipo:"opcion",texto:"¿Cuál?",opciones:["Una","Otra"],correcta:1,porque:"Porque sí.",puntos:1},{tipo:"abierta",texto:"¿Por qué?",puntos:1}];
const tareaDe=(pieza,base,mas={})=>T.leerTarea({format:T.FORMATO,titulo:"Práctica de "+(base??pieza),enunciado:"Línea uno.\nLínea dos.",pieza,base,fecha:"2027-02-15",solucion:false,alumnos:30,criterios:[{tipo:"soportes",puntos:1},{tipo:"cabe",impresora:"A1 mini",puntos:1}],preguntas:PREGUNTAS,...mas});
const respuestas=["18,4",1,"Porque «así» sale mejor — ≥ 3 mm 😀\nSegunda línea"],justificacion="Peñón áéíóú ÑÇ € “comillas”.\n\n<script>alert(1)</script> endstream endobj %%EOF";
const hacer=(t,d,mas={})=>E.montar({tarea:t,alias:"7",respuestas,justificacion,diseno:d,vista:false,resultado:T.comprobar(t,"7",d,medidas).map(c=>c.ok),...mas},new Date("2027-02-10T09:32:00Z"));

// --- Las 19 plantillas y una pieza nueva: todo vuelve igual, y el diseño da la misma pieza. ---
const libre={...anadir({...nueva(),length:60},"Taladro").values,op1_place:"En las esquinas"};
for(const pieza of [...templates.map(t=>t.id),"libre"]){
 const t=tareaDe(pieza,pieza==="libre"?"Placa":undefined),d=T.inicial(t);if(pieza==="libre")d.values=libre;d.plate="A1 mini";d.bed=beds["A1 mini"];d.postura=[{cuerpo:"Pieza",arriba:"-Z"}];
 const e=hacer(t,d),b=await pdf(e,T.comprobar(t,"7",d,medidas)),r=E.leerArchivo(b);
 assert.deepEqual(r.diseno,E.soloPieza(d));assert.deepEqual(JSON.parse(writeDesign(r.diseno)).values,JSON.parse(writeDesign(readDesign(writeDesign(d)))).values,pieza);
 assert.deepEqual([r.alias,r.respuestas,r.justificacion,r.fecha,r.vista,r.resultado],["7",respuestas,justificacion,"2027-02-10T09:32:00Z",false,[true,true]]);
 assert.equal(T.huella(r.tarea),T.huella(t));assert(!("correcta" in r.tarea.preguntas[1])&&!("alumnos" in r.tarea),"la entrega no lleva las respuestas");
 // Lo mismo en un archivo JSON suelto.
 assert.deepEqual(E.leerArchivo(new TextEncoder().encode(JSON.stringify(e,null,1))),r);
}

// --- No sale nada personal del dispositivo. ---
const t=tareaDe("placa"),d=T.inicial(t);
{const sucio={...copia(d),drawing:{author:"Nombre Secreto",group:"Secreto"},pieza_id:"11111111-1111-4111-8111-111111111111",cad:"freecad",revision_cad:3,cotas_cad:{x:1},ultima_operacion:4,qualityProfile:{printer:"Impresora Secreto",filament:"Secreto"},otra:"Secreto",analysis:{...d.analysis,nota:"Secreto"},values:{...d.values,oculto:"Secreto"}};
 const e=hacer(t,sucio),s=latin(await pdf(e,[]));assert(!/Secreto|11111111|freecad|revision_cad/i.test(JSON.stringify(e)+s));assert.deepEqual(e.diseno,E.soloPieza(d));
 const c=tareaDe("carcasa"),q=T.inicial(c);q.placements[0].component.apuntes="Secreto";q.placements[0].quien="Secreto";assert(!JSON.stringify(hacer(c,q)).includes("Secreto"));}

// --- El PDF está bien formado: índice exacto, páginas, imagen y adjunto. ---
const jpeg=Uint8Array.from([255,216,255,224,0,1,2,250,255,217]),e=hacer(t,d),b=await pdf(e,T.comprobar(t,"7",d,medidas),{jpeg,px:[4,3]}),s=latin(b);
{assert(s.startsWith("%PDF-1.7\n")&&s.endsWith("%%EOF\n"));assert(/^[\x00-\x7f]*$/.test(s),"todo ASCII: ningún programa lo estropea al copiarlo como texto");
 const inicio=+/startxref\n(\d+)/.exec(s)[1];assert.equal(s.slice(inicio,inicio+4),"xref");const filas=[...s.slice(inicio).matchAll(/^(\d{10}) 00000 n $/gm)];assert(filas.length>6);
 filas.forEach((f,i)=>assert(s.startsWith((i+1)+" 0 obj\n",+f[1]),"objeto "+(i+1)));
 for(const m of s.matchAll(/\/Length (\d+)[^\n]*>>\nstream\n/g))assert.match(s.slice(m.index+m[0].length+ +m[1],m.index+m[0].length+ +m[1]+11),/^\n?endstream/);
 for(const [,n] of s.matchAll(/ (\d+) 0 R/g))assert(+n<=filas.length,"referencia a un objeto que no existe");
 assert(s.includes("ffd8ffe0000102faffd9>"));assert.match(s,/\/Im1 Do/);assert.match(s,/\/EmbeddedFiles << \/Names \[\(cotas3d-entrega\.json\) \d+ 0 R\]/);
 if(process.argv[2]&&!process.argv[2].endsWith(".json"))writeFileSync(join(process.argv[2],E.nombreEntrega(t,"7")),b);}
// Lo que se lee en el PDF, sin abrir la app.
const visible=s=>[...s.matchAll(/\(((?:\\\d{3})*)\) Tj/g)].map(m=>m[1].replace(/\\(\d{3})/g,(_,o)=>String.fromCharCode(parseInt(o,8)))).join(" ");
{const v=visible(s);for(const x of ["Entrega  /  alumno 7","Práctica de placa","Sin terminar: falta 1 cosa.","2. No cumple. Cabe en la A1 mini (tiene X1 / P1).","1. Cumple. Sin soportes.","Respuesta: 18,4 cm³","Respuesta: Otra","Segunda línea","<script>alert(1)</script>","Fecha orientativa: 15/02/2027"])assert(v.includes(x),x+"\n"+v);
 const f=visible(latin(await pdf(hacer(t,d,{respuestas:[null,null,null],justificacion:"",vista:true}),T.comprobar(t,"7",d,medidas))));for(const x of ["Sin terminar: faltan 4 cosas.","2. No cumple. Cabe en la A1 mini (tiene X1 / P1).","Sin responder.","Sin escribir.","Entregada después de ver la solución."])assert(f.includes(x),x+"\n"+f);}
{const mini={...d,plate:"A1 mini",bed:beds["A1 mini"]};assert(visible(latin(await pdf(hacer(t,mini),T.comprobar(t,"7",mini,medidas)))).includes("Completa: cumple los criterios y responde a todo."))}
// Textos al máximo: varias páginas y nada se pierde.
{const largo="palabra ".repeat(187).trim(),g=hacer(t,d,{respuestas:["1",0,largo],justificacion:largo}),b=await pdf(g,T.comprobar(t,"7",d,medidas));assert(latin(b).match(/\/Type \/Page /g).length>=2);assert.equal(E.leerArchivo(b).justificacion,largo);}
assert.equal(E.nombreEntrega({titulo:"Caja para sensor"},"7"),"entrega-caja-para-sensor-07.pdf");assert.equal(E.nombreEntrega({titulo:"¿Ñandú? / ../x"},"ñandú"),"entrega-nandu-x-nandu.pdf");assert.equal(E.nombreEntrega({titulo:"???"},"112"),"entrega-tarea-112.pdf");

// --- Vuelto a guardar por otro programa: adjunto comprimido, saltos distintos, datos repetidos. ---
const datos=JSON.stringify(e).replace(/[\u007f-\uffff]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0")),bueno=E.leerArchivo(b),con=x=>bytes(s.replace(/<< \/Type \/EmbeddedFile[^>]*>> >>\nstream\n[^]*?\nendstream/,()=>x));
const comprimido=(x,filtro="/FlateDecode",salto="\n")=>"<< /Type /EmbeddedFile /Filter "+filtro+" /Length 9 >>"+salto+"stream"+salto+deflateSync(Buffer.from(x,"latin1")).toString("latin1")+salto+"endstream";
for(const x of [comprimido(datos),comprimido(datos,"[/FlateDecode]","\r\n"),comprimido(datos,"[ /FlateDecode ]"),comprimido("otra cosa")+" endobj 90 0 obj "+comprimido(datos)])assert.deepEqual(E.leerArchivo(con(x)),bueno);
// Bytes de más antes y después, como los deja algún correo.
assert.deepEqual(E.leerArchivo(bytes("\r\n"+s+"\r\n\r\n")),bueno);

// --- Lo dañado o cambiado se rechaza, siempre con un mensaje. ---
const rechaza=(x,m)=>assert.throws(()=>E.leerArchivo(x),e=>{assert(e.constructor===Error,e.stack);assert.match(e.message,m);return true});
rechaza(con("<< /Type /X >>"),/no lleva los datos.*imprimirlo/);rechaza(bytes(s.replace("/Root 1 0 R","/Root 1 0 R /Encrypt 9 0 R").replace(MARCA(),"{}")),/protegido/);
function MARCA(){return /\{"format":"cotas3d-entrega-1"[^]*?\}(?=\nendstream)/.exec(s)[0]}
rechaza(new Uint8Array(0),/dañado|no es una entrega/);rechaza(bytes("hola"),/dañado/);rechaza(bytes("PK\x03\x04"),/dañado/);rechaza(new Uint8Array(10e6+1),/10 MB/);rechaza(bytes("[1]"),/no es una entrega/);
rechaza(bytes(s.replace('"cotas3d-entrega-1"','"cotas3d-entrega-2"')),/versión más nueva/);
rechaza(bytes(s.replace('"alias":"7"','"alias":"8"')),/dañada o se ha cambiado/);rechaza(bytes(s.replace('"resultado":[true','"resultado":[null')),/dañada o se ha cambiado/);
// Cortado en cualquier punto: o no lleva los datos, o está dañado; nunca se acepta a medias.
{const fin=s.indexOf("endstream",s.indexOf('{"format":"cotas3d-entrega-1"'));for(let i=0;i<fin;i+=97)rechaza(b.subarray(0,i),/./);
 // Un carácter cambiado dentro de los datos.
 const a=s.indexOf('{"format":"cotas3d-entrega-1"');for(let i=a;i<fin-1;i+=7){const c=b.slice();c[i]=c[i]===48?49:48;if(c[i]!==b[i])rechaza(c,/./)}}
// Con la suma rehecha, lo que no vale sigue sin pasar.
const firmar=x=>{const {suma,...r}=x;let h=["a","b"].map(k=>{let v=2166136261;for(const c of (k+JSON.stringify(r)).normalize("NFC").trim())v=Math.imul(v^c.codePointAt(0),16777619);return (v>>>0).toString(16).padStart(8,"0")}).join("");return bytes(JSON.stringify({...r,suma:h}).replace(/[\u007f-\uffff]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0")))};
assert.deepEqual(E.leerArchivo(firmar(e)),bueno);
for(const [x,m] of [[{alias:"Ana Pérez"},/alias/],[{alias:{}},/alias/],[{respuestas:[]},/Respuestas|respuestas/],[{respuestas:["1",9,""]},/Pregunta 2/],[{respuestas:["1",0,7]},/Pregunta 3/],[{justificacion:"x".repeat(1501)},/1500/],[{diseno:null},/Falta el diseño/],[{diseno:{...e.diseno,id:"nada"}},/id/],[{diseno:{...e.diseno,values:{...e.diseno.values,cols:1e9}}},/./],[{tarea:{...e.tarea,criterios:"x"}},/criterios/]])rechaza(firmar({...e,...x}),m);
assert.equal(E.leerArchivo(firmar({...e,resultado:["<b>"],fecha:"ayer",vista:"sí",extra:1})).resultado,null);
// Un adjunto que se expande sin límite, y un archivo grande sin datos: se rechazan enseguida.
{const bomba=deflateSync(Buffer.concat([Buffer.from('{"format":"cotas3d-entrega-1"'),Buffer.alloc(80e6,32)])),i=Date.now();
 rechaza(new Uint8Array(Buffer.concat([Buffer.from("%PDF-1.7\n1 0 obj\n<< /Filter /FlateDecode >>\nstream\n"),bomba,Buffer.from("\nendstream")])),/no lleva los datos/);
 let v=1;const ruido=Uint8Array.from({length:9e6},()=>(v=(v*48271)%2147483647)&255);ruido.set(Buffer.from("%PDF-1.7\n"));rechaza(ruido,/no lleva los datos/);
 const muchos=Buffer.from("%PDF-1.7\n"+("1 0 obj << /Filter /FlateDecode >> stream\n"+deflateSync(Buffer.alloc(3000,65)).toString("latin1")+"\nendstream\n").repeat(20000),"latin1");rechaza(new Uint8Array(muchos),/no lleva los datos/);
 assert(Date.now()-i<8000,"tarda "+(Date.now()-i)+" ms");}
console.log("Entregas: 20 piezas de ida y vuelta, privacidad, PDF bien formado, vuelto a guardar, cortado, cambiado y sin límite. Correcto.");
