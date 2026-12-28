// Lo guardado que no se entiende, sin pantalla: se recuperan las entregas buenas, lo demás se cuenta y viaja en la copia de seguridad.
// Uso: node pruebas/tabla-danada.mjs
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as A from "../js/aula.js";
import {interpretar} from "../js/aula-base.js";
import * as E from "../js/entrega.js";
import * as T from "../js/tarea.js";

const t=T.leerTextoTarea(readFileSync(new URL("../ejemplos/ut-caja-sensor/tarea-caja-para-un-sensor-profesor.json",import.meta.url),"utf8")),h=T.huella(t),copia=x=>structuredClone(x);
const clase=A.leerClase({id:"c1",nombre:"1.º A",alumnos:30}),registro=A.leerRegistro({tarea:t,propia:true,creada:1}),tabla=A.tablaNueva("c1",h);
for(const alias of ["3","7","8"])A.anadir(t,tabla,E.leerEntrega(E.montar({tarea:t,alias,respuestas:t.preguntas.map(()=>null),justificacion:"",diseno:T.conDatos(t,T.datos(t,alias)).diseno,vista:false,resultado:t.criterios.map(()=>null)})),1);
tabla.entregas.forEach((x,i)=>Object.assign(x,{nota:5+i,comentario:"Comentario "+x.e.alias}));
const K="n/c1/"+h,base=(b=tabla,r=registro,c=clase,mas=[])=>interpretar([["c/c1",copia(c)],["t/"+h,copia(r)],[K,copia(b)],...mas]),rota=f=>{const b=copia(tabla);f(b);return b};
const alias=b=>b.tablas.get("c1/"+h)?.entregas.map(x=>x.e.alias+" "+x.nota+" "+x.comentario)??null,BUENAS=["3 5 Comentario 3","7 6 Comentario 7","8 7 Comentario 8"];

{const b=base();assert.deepEqual(alias(b),BUENAS);assert.deepEqual(b.danados,[]);assert.equal(A.decirDanados(b),"");}
// Una entrega dañada, de muchas maneras: las otras dos salen con su nota y su comentario.
for(const [que,f] of [["nota imposible",x=>{x.nota=15}],["puntos de más",x=>{x.puntos.push(1)}],["sin diseño",x=>{delete x.e.diseno}],["comentario que no es texto",x=>{x.comentario={}}],["medidas sin sentido",x=>{x.medidas={x:-1}}],["alias perdido",x=>{x.e.alias=null}]]){
 const mala=rota(b=>f(b.entregas[1])),b=base(mala);assert.deepEqual(alias(b),[BUENAS[0],BUENAS[2]],que);assert.equal(b.danados.length,1);assert.equal(b.danados[0].llave,K);assert.deepEqual(b.danados[0].dato,mala);
 assert.match(A.decirDanados(b),que==="alias perdido"?/^una entrega de «Caja para un sensor»$/:/^la entrega del alumno 7 en «Caja para un sensor»$/,que);
}
{const b=base(rota(b=>{b.entregas[1]=null;b.elegida={"3":b.entregas[0].id}}));assert.deepEqual(alias(b),[BUENAS[0],BUENAS[2]]);assert.equal(b.tablas.get("c1/"+h).elegida["3"],tabla.entregas[0].id);assert.equal(A.decirDanados(b),"una entrega de «Caja para un sensor»")}
// La versión elegida era justo la dañada: las demás se leen y esa elección desaparece.
{const b=base(rota(b=>{b.entregas[1].nota=15;b.elegida={"7":b.entregas[1].id,"8":b.entregas[2].id}}));assert.deepEqual(alias(b),[BUENAS[0],BUENAS[2]]);assert.deepEqual({...b.tablas.get("c1/"+h).elegida},{"8":tabla.entregas[2].id})}
{const b=base(rota(b=>{b.entregas[0].nota=b.entregas[2].nota="x"}));assert.equal(A.decirDanados(b),"2 entregas de «Caja para un sensor»")}
// La tabla entera, la tarea o la clase: nada se pierde y se dice qué es.
{const b=base(rota(b=>{b.entregas="roto"}));assert.equal(alias(b),null);assert.equal(A.decirDanados(b),"las notas de «Caja para un sensor» en «1.º A»")}
{const b=base(tabla,{...registro,tarea:{...t,titulo:7}});assert.equal(alias(b),null);assert.equal(b.danados.length,2);assert.equal(A.decirDanados(b),"una tarea y unas notas de «1.º A»")}
{const b=base(tabla,registro,{...clase,alumnos:-1});assert.equal(b.clases.size,0);assert.equal(A.decirDanados(b),"la clase «1.º A» y unas notas de «Caja para un sensor»")}
// Lo que ya se apartó se reconoce, y una llave de otra edición no molesta.
{const aparte=["x/abc/"+K,{llave:K,cuando:5,dato:rota(b=>{b.entregas[1].nota=15})}],b=base(tabla,registro,clase,[aparte,["z/otra",1]]);assert.deepEqual(alias(b),BUENAS);assert.equal(b.danados.length,1);assert.equal(b.danados[0].en,aparte[0]);assert.equal(A.decirDanados(b),"la entrega del alumno 7 en «Caja para un sensor»");}

// La copia de seguridad lo lleva, y sin nada raro es la de siempre, byte a byte.
{const fecha=new Date("2027-02-10T10:00:00Z"),sana=base(),mala=base(rota(b=>{b.entregas[1].nota=15})),x=A.escribirCopia(sana,fecha),y=A.escribirCopia(mala,fecha),{danados:_,...sin}=sana;
 assert.equal(x,A.escribirCopia(sin,fecha));assert(!x.includes("danados"));assert.deepEqual(A.leerCopia(x).danados,[]);
 const r=A.leerCopia(y);assert.deepEqual(alias(r),[BUENAS[0],BUENAS[2]]);assert.equal(r.danados.length,1);assert.equal(r.danados[0].llave,K);assert.deepEqual(r.danados[0].dato,mala.danados[0].dato);
 for(const danados of [{},[1],[{dato:1}]]){const {suma,...o}=JSON.parse(y);assert.throws(()=>A.leerCopia(conSuma({...o,danados})),/La copia no es válida/)}
 const f=JSON.parse(A.escribirDanados(mala,fecha));assert.equal(f.datos[0].dato.entregas[1].comentario,"Comentario 7","en el archivo se leen la nota y el comentario");assert.equal(f.datos[0].dato.entregas[1].nota,15);}
function conSuma(o){const {suma}=JSON.parse(A.escribirCopia({clases:new Map(),tareas:new Map(),tablas:new Map()}));assert.equal(typeof suma,"string");return A.firmar(o)}
console.log("Datos guardados que no se entienden: se recupera el resto, se dice qué son y viajan en la copia. Correcto.");
