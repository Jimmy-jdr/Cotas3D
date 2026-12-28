// Corrección sin pantalla: carga de archivos y ZIP, puntos, avisos, notas, comentarios, seguimiento y copia de seguridad.
// Uso: node pruebas/aula.mjs
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {strToU8,unzipSync,zipSync} from "fflate";
import {writeDesign} from "../js/interchange.js";
import * as T from "../js/tarea.js";
import * as E from "../js/entrega.js";
import * as A from "../js/aula.js";

const copia=x=>structuredClone(x),latin=b=>Buffer.from(b).toString("latin1"),bytesDe=async b=>new Uint8Array(await b.arrayBuffer());
const PREG=[{tipo:"calculo",texto:"Volumen, en cm³",que:"volumen",tolerancia:2,puntos:2},{tipo:"opcion",texto:"¿Cuál?",opciones:["Una","=Otra"],correcta:1,porque:"Porque sí.",puntos:1},{tipo:"abierta",texto:"¿Por qué?",puntos:1}];
const tarea=T.leerTarea({...T.ejemplo,fecha:"2027-02-15",alumnos:12,preguntas:PREG}),total=T.total(tarea);assert.equal(total,10);
const medidas={x:65,y:40,z:30,volumen:18.4,masa:21,maciza:23,soporte:0,cabe:true,seCae:false};
const bien=(t,a)=>T.conDatos(t,T.datos(t,a)).diseno;
const entrega=(alias,{t=tarea,diseno=bien(t,alias),respuestas=["18,4",1,"Porque así no necesita soportes."],hora="09:32:00",...mas}={})=>
 E.montar({tarea:t,alias,respuestas:respuestas.slice(0,t.preguntas.length),justificacion:"",diseno,vista:false,resultado:T.comprobar(t,alias,diseno,medidas).map(c=>c.ok),...mas},new Date("2027-02-10T"+hora+"Z"));
const pdf=async e=>bytesDe(E.pdfEntrega(e,T.comprobar(e.tarea,e.alias,e.diseno,medidas))),leida=e=>E.leerEntrega(e);
const cargar=l=>[...A.leerCarga(l.map(([nombre,bytes])=>({nombre,bytes:typeof bytes==="string"?strToU8(bytes):bytes})))];

// --- Carga: el ZIP de Moodle, con carpetas, un ZIP dentro, basura del sistema y archivos malos. Lo malo no detiene lo bueno. ---
const p1=await pdf(entrega("1")),p2=await pdf(entrega("2")),p3=await pdf(entrega("3")),roto=p3.slice(0,900);
const carpeta=n=>"Apellido Nombre_"+n+"_assignsubmission_file_/";
const moodle=zipSync({[carpeta(1)+"entrega-01.pdf"]:p1,[carpeta(2)+"mi trabajo.zip"]:zipSync({"dentro/entrega-02.pdf":p2}),[carpeta(3)+"entrega.pdf"]:roto,[carpeta(4)+"foto.jpg"]:strToU8("\xff\xd8 foto"),
 [carpeta(5)+"diseño.json"]:strToU8(writeDesign(bien(tarea,"5"))),[carpeta(6)+"pieza.3mf"]:zipSync({"[Content_Types].xml":strToU8("<x/>"),"3D/3dmodel.model":strToU8("<x/>")}),
 "__MACOSX/._entrega-01.pdf":strToU8("x"),[carpeta(1)+".DS_Store"]:strToU8("x"),"vacía/":new Uint8Array(0)});
{const r=cargar([["entregas.zip",moodle]]);assert.equal(r.length,6);
 assert.deepEqual(r.filter(x=>x.entrega).map(x=>x.entrega.alias).sort(),["1","2"]);
 const malo=n=>r.find(x=>x.nombre.includes("_"+n+"_")).mensaje;assert.match(malo(3),/no lleva los datos|dañad/);assert.match(malo(4),/No es una entrega/);assert.match(malo(5),/diseño suelto.*Entregar/);assert.match(malo(6),/3MF/);}
// Un dato cambiado en un archivo del ZIP solo estropea ese archivo.
{const z=zipSync({"a.pdf":p1,"b.pdf":p2},{level:6}),i=latin(z).indexOf("b.pdf")+400;const m=z.slice();for(let k=0;k<200;k++)m[i+k]^=0x5a;const r=cargar([["x.zip",m]]);assert.equal(r.length,2);assert(r[0].entrega);assert(r[1].mensaje&&!r[1].entrega)}
{const con=(...l)=>cargar(l)[0].mensaje,clave=zipSync({"a.pdf":p1}).slice();clave[6]|=1;
 assert.match(con(["a.zip",clave]),/contraseña/);assert.match(con(["a.zip",moodle.slice(0,5000)]),/dañado/);assert.match(con(["a.zip",zipSync({"b.zip":zipSync({"c.zip":zipSync({"a.pdf":p1})})})]),/dentro de otro/);
 assert.match(con(["a.pdf",new Uint8Array(10e6+1)]),/10 MB/);assert.match(con(["a.zip",zipSync({"g.pdf":new Uint8Array(10e6+1)})]),/10 MB/);
 const muchos=zipSync(Object.fromEntries(Array.from({length:301},(_,i)=>[i+".pdf",strToU8("x")])));assert.match(cargar([["a.zip",muchos]]).at(-1).mensaje,/más de 300/);
 const grande=new Uint8Array(9.9e6),gordo=zipSync(Object.fromEntries(Array.from({length:21},(_,i)=>[i+".pdf",grande])),{level:9});assert(gordo.length<1e6,"es un ZIP pequeño que crece");assert.match(cargar([["a.zip",gordo]]).at(-1).mensaje,/200 MB/);
 assert.match(con(["a.json","{"]),/dañado/);assert.match(con(["a.json","{}"]),/no es una entrega/);assert.match(con(["a.json",'{"format":"cotas3d-aula-1"}']),/copia de seguridad/);assert.match(con(["a.json",readFileSync("ejemplos/reto-nano.json","utf8")]),/no es una entrega/);assert.match(con(["a.txt","hola"]),/No es una entrega/);assert.match(con(["a.txt",""]),/No es una entrega/);
 assert.equal(cargar([["v.zip",zipSync({})]]).length,0);}
{const r=cargar([["copia.json",T.escribirTarea(tarea)],["suelta.json",JSON.stringify(entrega("4"))]]);assert.equal(T.huella(r[0].tarea),T.huella(tarea));assert.equal(r[0].tarea.preguntas[1].correcta,1);assert.equal(r[1].entrega.alias,"4")}

// --- Tabla: repetidas, la que cuenta, y volver a cargar lo mismo no toca lo corregido. ---
const clase=A.leerClase({id:"c1",nombre:"1.º A",alumnos:12}),h=T.huella(tarea),nueva=()=>A.tablaNueva(clase.id,h);
const con=(...l)=>{const b=nueva();for(const e of l){assert(A.anadir(tarea,b,leida(e),1000));b.entregas.at(-1).medidas=copia(medidas)}return b},fila=(b,a,c=clase,t=tarea)=>A.filasDe(t,c,b).find(f=>f.alias===a),tipos=f=>f.avisos.map(x=>x.tipo);
{const b=nueva();assert(A.anadir(tarea,b,leida(entrega("7")),1));b.entregas[0].comentario="Bien";b.entregas[0].puntos[6]=.5;assert(!A.anadir(tarea,b,leida(entrega("7")),2),"la misma entrega no entra dos veces");assert.equal(b.entregas.length,1);assert.equal(b.entregas[0].comentario,"Bien");
 // En la misma carga manda la hora de la entrega; en cargas distintas, la última.
 A.anadir(tarea,b,leida(entrega("7",{hora:"11:00:00"})),3);A.anadir(tarea,b,leida(entrega("7",{hora:"10:00:00"})),3);assert.equal(A.vigente(b,"7").e.fecha,"2027-02-10T11:00:00Z");
 const vieja=b.entregas[0].id;b.elegida["7"]=vieja;assert.equal(A.vigente(b,"7").comentario,"Bien");A.anadir(tarea,b,leida(entrega("7",{hora:"08:00:00"})),4);assert.equal(A.vigente(b,"7").e.fecha,"2027-02-10T08:00:00Z","una entrega nueva deja sin efecto la elección anterior");
 assert.equal(A.vigente(b,"8"),null);assert(tipos(fila(b,"7")).includes("repetida"));assert.match(fila(b,"7").avisos.find(x=>x.tipo==="repetida").texto,/4 veces/);}

// --- Puntos: se calculan desde el diseño, no desde lo que dice el archivo. ---
{const b=con(entrega("1")),f=fila(b,"1");assert.deepEqual([f.ev.cumplidos,f.ev.criterios,f.ev.puntos,f.ev.max,f.ev.propuesta],[4,4,9,10,9]);assert.deepEqual(tipos(f),["por valorar"]);
 b.entregas[0].puntos[6]=.75;let g=fila(b,"1");assert.deepEqual([g.ev.puntos,g.ev.nota,tipos(g)],[9.75,9.75,[]]);b.entregas[0].nota=8;g=fila(b,"1");assert.deepEqual([g.ev.propuesta,g.ev.nota],[9.75,8]);b.entregas[0].puntos[0]=0;assert.equal(fila(b,"1").ev.puntos,7.75);}
{const d=bien(tarea,"1");d.values.wall=3;const e=entrega("1",{diseno:d,resultado:[true,true,true,true],respuestas:["25",0,null]}),f=fila(con(e),"1");
 assert.deepEqual(f.ev.filas.map(x=>x.ok),[true,false,true,true,false,false,false]);assert.equal(f.ev.puntos,5);assert.equal(f.ev.filas[1].entregado,"3 mm");assert.equal(f.ev.filas[4].esperado,"18,4 cm³");assert.equal(f.ev.filas[6].entregado,"sin responder");assert(tipos(f).includes("resultado distinto"),"el archivo decía que cumplía todo");assert(!tipos(f).includes("por valorar"),"una abierta sin responder no espera nota");}
{const f=fila((()=>{const b=nueva();A.anadir(tarea,b,leida(entrega("1")),1);return b})(),"1");assert(tipos(f).includes("sin rehacer"));assert.equal(f.ev.filas[2].ok,null);assert.equal(f.ev.puntos,4);
 const b=con(entrega("1"));b.entregas[0].medidas=null;b.entregas[0].fallo="El vaciado no deja material.";const g=fila(b,"1");assert(tipos(g).includes("sin pieza")&&!tipos(g).includes("sin rehacer"));assert.equal(g.ev.filas[2].ok,false);assert.equal(g.ev.filas[4].ok,null);}
{const f=fila(con(entrega("1",{diseno:T.inicial({pieza:"casquillo"}),resultado:[false,false,false,false]})),"1");assert.equal(f.ev.cumplidos,0);assert(tipos(f).includes("otra pieza"));assert(!tipos(f).includes("datos de otro"));}

// --- Avisos. ---
{const b=con(entrega("1"),entrega("2",{diseno:bien(tarea,"6"),resultado:[false,false,true,true]}),entrega("3",{hora:"09:00:00"}),entrega("4",{diseno:bien(tarea,"3")}),entrega("15"),entrega("luna",{vista:true})),t=f=>fila(b,f).avisos.map(x=>x.texto);
 assert(t("2").includes("Su pieza cumple los datos del alumno 6, no los suyos"));assert(t("4").includes("Diseño idéntico al del alumno 3"));assert(t("3").includes("Diseño idéntico al del alumno 4"));assert(!tipos(fila(b,"3")).includes("datos de otro"));assert(t("4").includes("Su pieza cumple los datos del alumno 3, no los suyos"));
 assert(t("15").includes("La clase llega al 12"));assert(tipos(fila(b,"luna")).includes("solución vista"));assert.deepEqual(t("5"),["Sin entrega"]);
 const f=A.filasDe(tarea,clase,b);assert.deepEqual(f.map(x=>x.alias),["1","2","3","4","5","6","7","8","9","10","11","12","15","luna"]);
 // Una clase que solo usa alias no tiene una lista de números que echar en falta.
 assert.deepEqual(A.filasDe(tarea,clase,con(entrega("sol"),entrega("luna"))).map(x=>x.alias),["luna","sol"]);assert.equal(A.filasDe(tarea,clase,nueva()).length,12);
 assert(tipos(fila(con(E.montar({...entrega("1"),tarea},new Date("2027-02-17T09:00:00Z"))),"1")).includes("tarde"));}
// La pieza de partida, sin tocar, puede coincidir con los datos de otro: se dice que no ha cambiado nada, y no lo otro.
{const t=T.leerTarea({...tarea,criterios:[{tipo:"cota",cota:"wall",op:"=",min:1.6,max:2.8,paso:.4,puntos:2}],preguntas:[]}),b=A.tablaNueva(clase.id,T.huella(t)),d=T.inicial(t),otro=copia(d);otro.values.length=90;
 const [x,y,z]=["1","2","3","4","5","6"].filter(a=>T.datos(t,a)[0]!==d.values.wall);for(const [a,q] of [[x,d],[y,d],[z,otro]]){A.anadir(t,b,leida(entrega(a,{t,diseno:q})),1);b.entregas.at(-1).medidas=copia(medidas)}
 for(const a of [x,y])assert.deepEqual(tipos(fila(b,a,clase,t)),["sin cambios"]);assert.deepEqual(tipos(fila(b,z,clase,t)),[],"cambia otra cota y deja la pared de partida");
 const q=copia(d);q.values.wall=T.datos(t,x)[0]===1.6?2.8:1.6;A.anadir(t,b,leida(entrega(x,{t,diseno:q})),2);b.entregas.at(-1).medidas=copia(medidas);assert(tipos(fila(b,x,clase,t)).includes("datos de otro"));}
// Quien pone bien su largo y deja la pared de partida no copia a nadie, aunque esos dos valores sean los de otro alumno.
{const c30=A.leerClase({id:"c1",nombre:"1.º A",alumnos:30}),todos=Array.from({length:30},(_,i)=>String(i+1)),dato=a=>T.datos(tarea,a),partida=T.inicial(tarea),{length:L0,wall:W0}=partida.values,b=nueva();
 const con=(a,pared)=>todos.find(o=>dato(o)[0]===dato(a)[0]&&pared(dato(o)[1])),a=todos.find(a=>dato(a)[0]!==L0&&dato(a)[1]!==W0&&con(a,w=>w===W0)&&con(a,w=>w!==W0&&w!==dato(a)[1]));assert(a);
 const poner=(wall,vez)=>{const q=copia(partida);Object.assign(q.values,{length:dato(a)[0],wall});A.anadir(tarea,b,leida(entrega(a,{diseno:q})),vez);b.entregas.at(-1).medidas=copia(medidas);return tipos(fila(b,a,c30))};
 assert(!poner(W0,1).includes("datos de otro"),"la pared sin tocar no dice nada");assert(poner(dato(con(a,w=>w!==W0&&w!==dato(a)[1]))[1],2).includes("datos de otro"),"la pared de otro, puesta a mano, sí");}
// Si la tarea pide lo mismo a todos, un diseño igual solo informa.
{const t=T.leerTarea({...tarea,criterios:[{tipo:"cota",cota:"length",op:"=",valor:70,puntos:2}],preguntas:[]}),b=A.tablaNueva(clase.id,T.huella(t));for(const a of ["1","2"]){A.anadir(t,b,leida(entrega(a,{t})),1);b.entregas.at(-1).medidas=copia(medidas)}
 const f=fila(b,"1",clase,t);assert.deepEqual(tipos(f),["igual"]);assert.match(f.avisos[0].texto,/Es normal/);}
assert.equal(A.de(["6"]),"del alumno 6");assert.equal(A.de(["6","14","luna"]),"de los alumnos 6 y 14 y del alias luna");assert.equal(A.de(["1","2","3","4","5"]),"de los alumnos 1, 2, 3 y 2 más");
// Sin la copia del profesor no se sabe la respuesta, y no se inventa.
{const una=leida(entrega("1")),t=A.tareaDeEntregas([una]);assert.equal(t.preguntas[1].correcta,undefined);assert.equal(T.huella(t),h);const b=con(entrega("1")),f=fila(b,"1",clase,t);assert(tipos(f).includes("sin respuesta"));assert.equal(f.ev.filas[5].ok,null);
 const s=T.leerTarea({...tarea,solucion:true}),l=[entrega("1",{t:s}),entrega("2",{t:s})].map(leida);assert.equal(A.tareaDeEntregas(l).preguntas[1].correcta,1);l[1].tarea.preguntas[1].correcta=0;assert.equal(A.tareaDeEntregas(l).preguntas[1].correcta,undefined,"si no coinciden, decide el profesor");}

// --- CSV: separador, coma decimal, BOM y nada que Excel pueda ejecutar. ---
{const b=con(entrega("1"),entrega("luna"));b.entregas[0].puntos[6]=.75;b.entregas[0].comentario='=1+1; "ojo"\nsegunda';b.entregas[1].comentario="+34 @x";const x=A.csvNotas(tarea,A.filasDe(tarea,clase,b));assert(x.startsWith("\uFEFFAlias;Entregado;Fecha;Nota;"));
 const l=x.slice(1).split("\r\n");assert.equal(l.length,1+13+1);assert(l[1].startsWith("1;sí;2027-02-10;9,75;9,75;10;4;4;2;1;2;1;2;1;0,75;"));assert(l[1].endsWith("\"'=1+1; \"\"ojo\"\"\nsegunda\""));assert(l[13].startsWith("luna;sí;"));assert(l[13].endsWith(";'+34 @x"));assert.match(l[2],/^2;no;+Sin entrega;$/);
 const columnas=l[0].split(";").length;for(const f of [l[2],l[13]])assert.equal(f.split(";").length,columnas);
 // Una pregunta que empiece por «=» tampoco llega como fórmula, ni por la cabecera.
 const t=T.leerTarea({...tarea,preguntas:[{tipo:"abierta",texto:"=HYPERLINK(1)",puntos:1}]});assert(!/(^|;)[=+@-]/m.test(A.csvNotas(t,[]).slice(1)));}

// --- PDF de comentarios: sin avisos, y con la respuesta correcta solo si la tarea deja verla. ---
const visible=s=>[...s.matchAll(/\(((?:\\\d{3})*)\) Tj/g)].map(m=>m[1].replace(/\\(\d{3})/g,(_,o)=>String.fromCharCode(parseInt(o,8)))).join(" ");
{const b=con(entrega("2",{diseno:bien(tarea,"6"),respuestas:["25",0,"Por <b>eso</b>."]}),entrega("ñandú"),entrega("nandu"));b.entregas[0].comentario="Revisa la pared.\nBuen trabajo.";b.entregas[0].puntos[6]=1;const f=A.filasDe(tarea,clase,b),x=visible(latin(await bytesDe(A.pdfComentarios(tarea,f.find(q=>q.alias==="2")))));
 for(const y of ["Corrección  /  alumno 2","Revisa la pared. Buen trabajo.","Se pide: "+T.datos(tarea,"2")[0]+" mm","Por <b>eso</b>.","Puntos: 1 de 1."])assert(x.includes(y),y+"\n"+x);for(const y of ["alumno 6","Aviso","idéntico","Respuesta correcta"])assert(!x.includes(y),y);
 const s=T.leerTarea({...tarea,solucion:true});assert(visible(latin(await bytesDe(A.pdfComentarios(s,A.filasDe(s,clase,b).find(q=>q.alias==="2"))))).includes("Respuesta correcta: 18,4 cm³."));
 const z=unzipSync(await bytesDe(await A.zipComentarios(tarea,f)));assert.deepEqual(Object.keys(z).sort(),["comentarios-caja-para-sensor-02.pdf","comentarios-caja-para-sensor-nandu-2.pdf","comentarios-caja-para-sensor-nandu.pdf"]);}

// --- Seguimiento. ---
const otra=T.leerTarea({...tarea,titulo:"Soporte",fecha:"2027-01-10",preguntas:[PREG[0]]}),tareas=new Map([tarea,otra].map(t=>[T.huella(t),{huella:T.huella(t),tarea:t,propia:true,creada:5}])),clases=new Map([[clase.id,clase],["c2",{id:"c2",nombre:"1.º B",alumnos:20}]]);
const b1=con(entrega("1"),entrega("2",{diseno:bien(tarea,"6")})),b2=A.tablaNueva(clase.id,T.huella(otra)),b3=A.tablaNueva("c2",h);A.anadir(otra,b2,leida(entrega("1",{t:otra,respuestas:["99"]})),1);b2.entregas[0].medidas=copia(medidas);A.anadir(tarea,b3,leida(entrega("1")),1);
{const s=A.seguimiento(clase,[b1,b2,b3],tareas);assert.deepEqual(s.tareas.map(x=>x.titulo),["Soporte","Caja para sensor"],"por fecha");assert.deepEqual(s.filas.map(f=>[f.alias,f.notas]),[["1",[7.5,9]],["2",[null,6]]]);assert.equal(s.filas[0].media,8.25);assert.equal(s.filas[1].media,6);
 assert.deepEqual(s.fallos.map(f=>[f.nombre,f.fallan,f.de,f.tareas]),[["Longitud",1,3,2],["Espesor de pared",1,3,2],["Volumen, en cm³",1,3,2]].sort((a,b)=>a[0].localeCompare(b[0],"es")));}

// --- Copia de seguridad: ida y vuelta, y todo lo dañado se rechaza sin tocar nada. ---
const base={clases,tareas,tablas:new Map([b1,b2,b3].map(b=>[A.llaveTabla(b.clase,b.huella),b]))};b1.entregas[0].medidas.masa=NaN;b1.entregas[0].puntos[6]=.5;b1.entregas[0].nota=7.25;b1.entregas[0].comentario="Línea\notra";b1.elegida["1"]=b1.entregas[0].id;
const texto=A.escribirCopia(base,new Date("2027-02-20T10:00:00Z"));
{const r=A.leerCopia(texto);assert.deepEqual([...r.clases],[...clases]);assert.deepEqual([...r.tareas],[...tareas]);const x=r.tablas.get(A.llaveTabla("c1",h)),esperado=copia(b1);esperado.entregas[0].medidas.masa=null;assert.deepEqual(x,esperado);assert.equal(A.escribirCopia(r,new Date("2027-02-20T10:00:00Z")),texto);assert.equal(A.cuentaDe(r),"2 clases y 4 entregas");
 assert(!/Apellido|Nombre|zip/i.test(texto.replaceAll('"nombre"',"")),"la copia no guarda nombres de archivos ni de carpetas");
 const malo=(cambia,m)=>{const o=JSON.parse(texto);delete o.suma;cambia(o);const x=JSON.stringify({...o,suma:E.suma(JSON.stringify(o))});assert.throws(()=>A.leerCopia(x),e=>{assert(e.constructor===Error,e.stack);assert.match(e.message,m);return true})};
 malo(o=>{o.format="cotas3d-aula-2"},/más nueva/);malo(o=>{o.clases[0].alumnos=0},/clase no es válida/);malo(o=>{o.clases[1].id="c1"},/repite una clase|no es válida/);malo(o=>{o.clases[0].id="__proto__"},/clase no es válida/);malo(o=>{o.tablas[0].entregas[0].puntos[0]=5},/puntos/);malo(o=>{o.tablas[0].entregas[0].puntos.pop()},/puntos/);malo(o=>{o.tablas[0].entregas[0].nota=11},/puntos/);malo(o=>{o.tablas[0].entregas[0].medidas.x=-1},/medidas/);malo(o=>{o.tablas[0].entregas[0].e.diseno.values.wall=99},/./);malo(o=>{o.tablas[0].entregas[0].e.alias="Ana Pérez"},/alias/);malo(o=>{o.tablas[0].huella="0"},/tabla/);malo(o=>{o.tablas.push(o.tablas[0])},/repite una tabla/);malo(o=>{o.tareas[0].tarea.titulo=""},/Título/);malo(o=>{o.clases={}},/no es válida/);malo(o=>{o.tablas[0].entregas=[null]},/puntos/);
 for(const [x,m] of [["",/dañada/],[texto.slice(0,-40),/dañada/],[texto.replace("7.25","9.25"),/dañada o se ha cambiado/],["[]",/no es una copia/],["null",/no es una copia/],[T.escribirTarea(tarea),/no es una copia/]])assert.throws(()=>A.leerCopia(x),m);}

// --- Una clase grande se calcula sin que la página se quede parada. ---
{const t=T.leerTarea({...tarea,criterios:[...tarea.criterios,{tipo:"medida",que:"x",op:"=",min:60,max:100,paso:1,puntos:1}]}),grande={...clase,alumnos:300},b=A.tablaNueva(clase.id,T.huella(t));for(let i=1;i<=300;i++){A.anadir(t,b,leida(entrega(String(i),{t})),1);b.entregas.at(-1).medidas=copia(medidas)}
 const antes=performance.now();A.filasDe(t,grande,b);const ms=performance.now()-antes;assert(ms<3000,"300 alumnos en "+Math.round(ms)+" ms");console.log("300 alumnos: "+Math.round(ms)+" ms.");}
console.log("Corrección: carga de ZIP y archivos sueltos, archivos dañados, puntos, 15 avisos, CSV, comentarios, seguimiento y copia. Correcto.");
