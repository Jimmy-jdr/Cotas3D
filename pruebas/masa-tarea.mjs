// La masa de una tarea se calcula con lo que fija la tarea, no con lo que ponga el alumno. Las tareas antiguas siguen igual y avisan.
// Uso: node pruebas/masa-tarea.mjs   (construye las piezas con el motor publicado)
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as A from "../js/aula.js";
import * as E from "../js/entrega.js";
import {DENSIDAD,gasto} from "../js/lista-imprimir.js";
import {analyse} from "../js/manufacturing.js";
import {medirDiseno} from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import * as T from "../js/tarea.js";

// La práctica de la UT tal como se repartió con la 1.4.0: este enlace está en manos de alumnos y no puede cambiar de tarea.
const REPARTIDA="#t1=jVRNTxRBEP0rlTkPk2X5iJmohIA3YzAaL-ihmOndbdLTPfQHshJ-DEcPHgw3LyTsH_NVzy4LCtHDpLumq16_qnrVl8XE-Y5jUReNixy22o3IXvHGZlEWUcdkHI4O-JSpZ8-ULAVlg_M4VjbZRnMrHoc6qMVPOWdqxLtxliL3f4ZRqyiqrleeY_Jc0RtDhv3UkbqIymt4zEkZUqFXS3cAqJaC4KVALUcXKjoS1LOk5MMliBjwS6ANBDotsYCYJFxGbKhT1gXaGlHXCS7bZuZw23hn9cNEV9H-aQqRyTj86hbXYUjAOqyBM6HtHZrKevR2v_ps921UoKVI2ejVlEGhYdMk8AAJRiDInTuTcH3OPg385ihR1y-uPeMqqRYWSQh5I4PEtnWSi-56rzsOFQrea_WNpVOIhzlRzUxMbAPwG-1sUU_YBFUWjde5nKGojy_RyF6aJB2Gc17qwig7jTPYrof1CptOA2B3hA1fFPXmCDskjcgdbJJF4fH3qnwG7ysb8xfaZrW7hBtXL1Zwo2r7vwB1u-b3WiDPUStf1FtC7J_hM6Wns_hU_PiZfDrV6lYQ0Acx0fBV-MsH4dvPhAcHuUEM0qn74y8wIAvY_LgXWSNOpgzKlz-f1hrpDYQXdSMavBeMaCSkPFQlxEZNd3dT0QFwFr-MiGiQWz14r5U_yH6WVONKyoqGrARFJDVkupSnkHEGMTLWj7o-fpCm67PS1sQ_aDrBlRkXM4SxFtqNDD_WUTkGs1G5iSkr6e72LC2-k5Gxhs4xZ4PEVdCLG7uXyy3wqGJ9XHxk3yIB4TyHZ8igAaOOeYxsh9QQs_TLic5pynmA5QmI3D6qJ3zfYdq4O9GYaW5RSRRKxg7uebyGdwPV7HToXCHte6LVfKKVz2JbFeHu9r0kNkD7xQ_QzA9HJuOX3NZ9DdrmaV-9VrhbUpA6hKik_nt0qOEimMgVaUlHxc4vwVpfV78B";
const antigua=T.tareaDeEnlace(REPARTIDA),copia=x=>structuredClone(x);
assert.equal(antigua.format,"cotas3d-tarea-1");assert.equal(T.huella(antigua),"ee67f68e5eec8051","la práctica repartida conserva su huella");assert(!("impresion" in antigua));
assert.equal(T.enlaceTarea(antigua,"https://ejemplo.test/").split("#")[1],REPARTIDA.slice(1),"y su enlace, letra a letra");

globalThis.self=globalThis;const {cargarMotorPublicado}=await import("./motor-publicado.mjs");await cargarMotorPublicado();
let r,rev=0;self.postMessage=d=>{r=d};const decir=console.log;console.log=console.warn=console.info=()=>{};await import("../js/engine.js");
const construir=async d=>{r=null;await self.onmessage({data:{type:"build",id:d.id,values:d.values,placements:d.placements,rev:++rev}});assert.equal(r.type,"mesh",r.message);
 return {solido:{meshes:r.meshes,volumen:r.volume,medida:r.medida},impresion:T.medirImpresion(preparada(medirDiseno(d.id,d.values,r.meshes),d))}};

// --- El alumno 5 con 100 mm y pared de 2,8: 50,4 g y un máximo de 45 g. Ningún ajuste suyo la hace cumplir. ---
const nueva=T.leerTarea({...copia(antigua),format:"cotas3d-tarea-2",impresion:T.IMPRESION}),[L,e]=T.datos(antigua,"5");assert.deepEqual([L,e],[100,2.8]);
assert.deepEqual(T.datos(nueva,"5"),T.datos(antigua,"5"),"los datos de cada alumno no cambian con el formato");
const partida=T.conDatos(antigua,T.datos(antigua,"5")).diseno,{solido,impresion}=await construir(partida),iMasa=antigua.criterios.findIndex(c=>c.que==="masa");
const con=(a,x={})=>({...copia(partida),...x,analysis:{...partida.analysis,...a}}),medidas=(t,d)=>({...T.medir(d,solido,t.impresion),...impresion});
const TRUCOS=[
 ["densidad 0,1",con({density:"0.1"}),4.06,"densidad 0,1 g/cm³ (de partida, 1,24)"],
 ["relleno 0 % y un perímetro",con({fill:"0",loops:"1"}),16.51,"relleno 0 % (de partida, 20) y perímetros 1 (de partida, 3)"],
 ["ABS/ASA",con({density:"1.05",designMaterial:"ABS/ASA"},{material:"ABS/ASA"}),42.64,"material ABS/ASA (de partida, PLA)"],
 ["boquilla de 0,2",con({},{nozzle:.2,layer:.1}),30.54,"boquilla 0,2 mm (de partida, 0,4)"]
];
const deUno=(t,d)=>{const m=medidas(t,d),b=A.tablaNueva("c1",T.huella(t)),e=E.montar({tarea:t,alias:"5",respuestas:t.preguntas.map(()=>null),justificacion:"",diseno:d,vista:false,resultado:T.comprobar(t,"5",d,m).map(c=>c.ok)});
 A.anadir(t,b,E.leerEntrega(e),1);b.entregas[0].medidas=m;return A.filasDe(t,A.leerClase({id:"c1",nombre:"A",alumnos:5}),b).find(f=>f.alias==="5")};
const ajustes=f=>f.avisos.filter(a=>a.tipo==="ajustes propios").map(a=>a.texto);
{const f=deUno(nueva,partida);assert.equal(f.ev.filas[iMasa].ok,false);assert.equal(f.ev.filas[iMasa].entregado,"50,35 g");}
for(const [nombre,d,antes,aviso] of TRUCOS){
 const f=deUno(nueva,d);assert.equal(f.ev.filas[iMasa].entregado,"50,35 g",nombre+": la tarea fija la masa");assert.equal(f.ev.filas[iMasa].ok,false,nombre+" no hace cumplir");assert.deepEqual(ajustes(f),[],"y no hay nada que avisar");
 // La tarea que ya estaba repartida se corrige como hasta ahora, pero el profesor se entera.
 const v=deUno(antigua,d);assert(Math.abs(medidas(antigua,d).masa-antes)<.01,nombre+": "+medidas(antigua,d).masa);assert.equal(v.ev.filas[iMasa].ok,true);assert.deepEqual(ajustes(v),["La masa sale de sus ajustes: "+aviso],nombre);
}
assert.deepEqual(ajustes(deUno(antigua,partida)),[],"sin cambios no hay aviso");
// Varios cambios a la vez, un dato borrado y la densidad de otro material.
assert.deepEqual(ajustes(deUno(antigua,con({fill:""},{material:"TPU"}))),["La masa sale de sus ajustes: material TPU (de partida, PLA; 1,21 g/cm³ es criterio de la app) y relleno sin poner (de partida, 20)"]);
assert.deepEqual(ajustes(deUno(antigua,con({density:"0.9",designMaterial:"PETG"},{material:"PETG"}))),["La masa sale de sus ajustes: material PETG (de partida, PLA) y densidad 0,9 g/cm³ (de partida, 1,28)"]);
// Con TPU, en una tarea antigua, la masa sale de la misma tabla que la tarjeta de impresión. Antes faltaba el dato y el criterio fallaba siempre.
{const dela=d=>gasto(d,{volumen:solido.volumen,superficie:analyse(solido.meshes,"Z").area,altos:[30]}).gramos;
 for(const [nombre,d] of [["sin tocar Cálculos",con({},{material:"TPU"})],["con la densidad en blanco, como la dejaba la app",con({density:"",designMaterial:"TPU"},{material:"TPU"})],["con la suya",con({density:"1.1",designMaterial:"TPU"},{material:"TPU"})]]){
  const m=medidas(antigua,d);assert(m.masa>0&&Math.abs(m.masa-dela(d))<1e-9,"TPU "+nombre+": "+m.masa+" y en la tarjeta "+dela(d));
  const f=deUno(antigua,d);assert.match(f.ev.filas[iMasa].entregado,/ g$/);assert.deepEqual(ajustes(f),["La masa sale de sus ajustes: material TPU (de partida, PLA"+(nombre==="con la suya"?") y densidad 1,1 g/cm³ (de partida, 1,21)":"; 1,21 g/cm³ es criterio de la app)")],nombre);}
 assert.equal(T.medir(con({},{material:"TPU"}),solido).maciza,solido.volumen/1000*DENSIDAD.TPU);
 // Las que se corrigieron sin ese dato se vuelven a medir. Las que siguen sin poder calcularse, no.
 for(const [d,otra] of [[con({},{material:"TPU"}),true],[con({fill:""},{material:"TPU"}),false],[con({density:"9"}),false]]){const m=medidas(antigua,partida),b=A.tablaNueva("c1",T.huella(antigua));
  A.anadir(antigua,b,E.leerEntrega(E.montar({tarea:antigua,alias:"5",respuestas:antigua.preguntas.map(()=>null),justificacion:"",diseno:d,vista:false,resultado:antigua.criterios.map(()=>null)})),1);Object.assign(b.entregas[0],{medidas:{...m,masa:null,maciza:null},nota:7,comentario:"sigue"});
  const x=A.leerTabla(structuredClone(b),new Map([["c1",A.leerClase({id:"c1",nombre:"A",alumnos:5})]]),new Map([[T.huella(antigua),A.leerRegistro({tarea:antigua})]])).entregas[0];assert.equal(x.medidas===null,otra);assert.deepEqual([x.nota,x.comentario],[7,"sigue"]);}
 // La tabla es una: la tarjeta, el editor y las tareas leen la misma.
 for(const [material,x] of Object.entries(DENSIDAD)){const d=con({},{material});assert(Math.abs(medidas(antigua,d).masa-dela(d))<1e-9,material);assert(Math.abs(medidas(antigua,d).maciza-solido.volumen/1000*x)<1e-9,material)}}
// Lo corregido con la medida de la malla se vuelve a medir, si la tarea pide una medida total. Lo que ya es exacto y lo que no la usa, no. La nota y el comentario siguen.
{const conX=T.leerTarea({...copia(antigua),criterios:[...antigua.criterios,{tipo:"medida",que:"x",op:"<=",valor:200,puntos:1}]}),pregunta=T.leerTarea({...copia(antigua),preguntas:[{tipo:"calculo",texto:"Alto",que:"z",tolerancia:1,puntos:1}]});
 const leida=(t,m,d=partida)=>{const b=A.tablaNueva("c1",T.huella(t));A.anadir(t,b,E.leerEntrega(E.montar({tarea:t,alias:"5",respuestas:t.preguntas.map(()=>null),justificacion:"",diseno:d,vista:false,resultado:t.criterios.map(()=>null)})),1);Object.assign(b.entregas[0],{medidas:m,nota:7,comentario:"sigue"});
  const x=A.leerTabla(JSON.parse(JSON.stringify(b)),new Map([["c1",A.leerClase({id:"c1",nombre:"A",alumnos:5})]]),new Map([[T.huella(t),A.leerRegistro({tarea:t})]])).entregas[0];assert.deepEqual([x.nota,x.comentario],[7,"sigue"]);return x.medidas};
 const ahora=medidas(antigua,partida),{exacta,...antes}=ahora;assert.equal(exacta,true);
 assert.equal(leida(conX,antes),null);assert.equal(leida(pregunta,antes),null);assert.equal(leida(conX,ahora).x,ahora.x);assert.equal(leida(conX,ahora).exacta,true,"no se vuelve a medir cada vez que se abre");assert.equal(leida(antigua,antes).masa,ahora.masa,"sin medida total, no hace falta");
 // «Pieza nueva» ya se medía en el sólido.
 const libre=T.leerTarea({format:"cotas3d-tarea-1",titulo:"Placa",enunciado:"Mide la placa.",pieza:"libre",base:"Placa",criterios:[{tipo:"medida",que:"x",op:"=",valor:80,puntos:1}],preguntas:[]}),d=T.inicial(libre);assert.equal(leida(libre,{...antes,x:80},d).x,80)}
// Una tarea antigua que no usa la masa no avisa de nada.
{const t=T.leerTarea({...copia(antigua),criterios:antigua.criterios.filter(c=>c.que!=="masa")});assert.deepEqual(ajustes(deUno(t,TRUCOS[0][1])),[]);}
// Si solo se pregunta la masa maciza, el relleno, los perímetros y la boquilla no la cambian: solo cuentan el material y la densidad.
{const t=T.leerTarea({...copia(antigua),criterios:antigua.criterios.filter(c=>c.que!=="masa"),preguntas:[{tipo:"calculo",texto:"Masa maciza",que:"maciza",tolerancia:2,puntos:1}]});
 assert.deepEqual(ajustes(deUno(t,TRUCOS[1][1])),[]);assert.deepEqual(ajustes(deUno(t,TRUCOS[0][1])),["La masa sale de sus ajustes: densidad 0,1 g/cm³ (de partida, 1,24)"]);}

// --- Las preguntas de cálculo sobre la masa usan lo que fija la tarea. ---
{const otra={material:"TPU",densidad:1.21,relleno:15,paredes:2,boquilla:.4},t=T.leerTarea({...copia(nueva),impresion:otra,preguntas:[{tipo:"calculo",texto:"Masa",que:"masa",tolerancia:1,puntos:1},{tipo:"calculo",texto:"Maciza",que:"maciza",tolerancia:1,puntos:1}]});
 const m=medidas(t,TRUCOS[0][1]),k=T.corregir(t,[String(m.masa),String(solido.volumen/1000*1.21)],m);assert.deepEqual(k.map(x=>x.ok),[true,true]);assert(Math.abs(m.maciza-solido.volumen/1000*1.21)<1e-9);assert(m.masa<50&&m.masa>20);
 // La pieza de partida del alumno ya trae esos ajustes: en su pantalla salen los mismos gramos.
 const d=T.inicial(t);assert.deepEqual([d.material,d.nozzle,d.analysis],["TPU",.4,{fill:"15",loops:"2",density:"1.21",designMaterial:"TPU"}]);assert(Math.abs(T.medir(d,solido).masa-m.masa)<1e-9);}
{const d=T.inicial(T.leerTarea({...copia(nueva),impresion:{...T.IMPRESION,boquilla:.2}}));assert(d.layer<=.15,"la capa de partida cabe en la boquilla");}

// --- Formato: solo lo lleva la tarea que usa la masa, entra en la huella y se lee con comprobaciones. ---
assert.deepEqual(T.IMPRESION,{material:"PLA",densidad:1.24,relleno:20,paredes:3,boquilla:.4});assert.equal(DENSIDAD[T.IMPRESION.material],T.IMPRESION.densidad);
assert.equal(JSON.stringify(nueva).indexOf('"impresion"')>JSON.stringify(nueva).indexOf('"preguntas"'),true,"va al final");
assert.notEqual(T.huella(nueva),T.huella(antigua));assert.notEqual(T.huella(nueva),T.huella(T.leerTarea({...copia(nueva),impresion:{...T.IMPRESION,densidad:1.25}})));
assert.deepEqual(T.tareaDeEnlace(new URL(T.enlaceTarea(nueva,"https://ejemplo.test/")).hash),nueva);assert.deepEqual(T.leerTextoTarea(T.escribirTarea(nueva)),nueva);
for(const [x,m] of [[{impresion:undefined},/con qué se calcula la masa/i],[{impresion:null},/con qué se calcula la masa/i],[{impresion:{...T.IMPRESION,material:"Oro"}},/material/i],[{impresion:{...T.IMPRESION,densidad:0}},/Masa de la tarea, densidad: 0 no vale. Va de 0,1 a 5/],[{impresion:{...T.IMPRESION,densidad:"1.24"}},/densidad: falta/],
 [{impresion:{...T.IMPRESION,relleno:101}},/relleno/],[{impresion:{...T.IMPRESION,paredes:2.5}},/perímetros.*entero/],[{impresion:{...T.IMPRESION,paredes:0}},/perímetros/],[{impresion:{...T.IMPRESION,boquilla:.5}},/boquilla/i],[{format:"cotas3d-tarea-3"},/versión más nueva/]])
 assert.throws(()=>T.leerTarea({...copia(nueva),...x}),er=>{assert(er.constructor===Error,er.stack);assert.match(er.message,m);return true});
assert.deepEqual(Object.keys(T.leerTarea({...copia(nueva),impresion:{...T.IMPRESION,extra:1}}).impresion),["material","densidad","relleno","paredes","boquilla"]);
// Lo mismo que hace hoy la app publicada con un campo que no conoce: una tarea del formato 1 lo descarta.
assert.deepEqual(T.leerTarea({...copia(antigua),impresion:T.IMPRESION}),antigua);
assert.equal(T.usaMasa(antigua),true);assert.equal(T.usaMasa({criterios:[{tipo:"soportes"}],preguntas:[{tipo:"calculo",que:"volumen"}]}),false);assert.equal(T.usaMasa({criterios:[],preguntas:[{tipo:"calculo",que:"maciza"}]}),true);
// Al repartir, la app elige el formato: con masa, el 2; sin masa, el 1 de siempre, que abre cualquier versión.
{const g={...copia(antigua),impresion:T.IMPRESION};assert.equal(T.paraRepartir(g).format,"cotas3d-tarea-2");assert.deepEqual(T.paraRepartir(g).impresion,T.IMPRESION);
 const s=T.paraRepartir({...g,criterios:g.criterios.filter(c=>c.que!=="masa")});assert.equal(s.format,"cotas3d-tarea-1");assert(!("impresion" in s));
 const {impresion:_,...a}=g;assert.deepEqual(T.paraRepartir(a),antigua,"una tarea antigua sin tocar sigue siendo la misma");}
// El ejemplo y los retos copiados son tareas nuevas: fijan la masa.
assert.equal(T.leerTarea(T.ejemplo).format,"cotas3d-tarea-2");
{const {tarea}=T.deReto(JSON.parse(readFileSync(new URL("../ejemplos/reto-nano.json",import.meta.url),"utf8")));assert.deepEqual(T.leerTarea(tarea).impresion,T.IMPRESION);}
{const reto=JSON.parse(readFileSync(new URL("../ejemplos/reto-nano.json",import.meta.url),"utf8")),{tarea}=T.deReto({...reto,rules:reto.rules.filter(r=>r.metric!=="mass")});assert.equal(T.leerTarea(tarea).format,"cotas3d-tarea-1");}
// Lo que se enseña al profesor y al alumno.
assert.equal(T.decirImpresion(T.IMPRESION),"PLA de 1,24 g/cm³, 20 % de relleno, 3 perímetros y boquilla de 0,4 mm");assert.match(T.decirImpresion({...T.IMPRESION,paredes:1}),/, 1 perímetro y /);
decir("Masa de la tarea: "+TRUCOS.length+" trucos sin efecto, aviso en las tareas antiguas, preguntas, formato y enlace repartido. Correcto.");
