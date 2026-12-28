// Dos pestañas a la vez, sin pantalla: cada cambio entra sobre lo guardado, por identificador de entrega, y lo de la otra pestaña se funde sin pisar nada.
// Uso: node pruebas/aula-cambios.mjs
import assert from "node:assert/strict";
import * as A from "../js/aula.js";
import {aplicar,fundir,pregunta,valorDe} from "../js/aula-cambios.js";
import * as E from "../js/entrega.js";
import {juntar} from "../js/juntar.js";
import * as T from "../js/tarea.js";

const t=T.leerTarea(T.ejemplo),h=T.huella(t),copia=x=>structuredClone(x);
const entrega=(alias,dia="10")=>E.leerEntrega(E.montar({tarea:t,alias,respuestas:t.preguntas.map(()=>null),justificacion:"",diseno:T.conDatos(t,T.datos(t,alias)).diseno,vista:false,resultado:t.criterios.map(()=>null)},new Date("2027-02-"+dia+"T09:00:00Z")));
const tabla=(...l)=>{const b=A.tablaNueva("c1",h);l.forEach((e,i)=>A.anadir(t,b,e,i+1));return b},id=(b,alias)=>A.vigente(b,alias).id,de=(b,i)=>b.entregas.find(x=>x.id===i);
const suelta=e=>{const b=A.tablaNueva("c1",h);A.anadir(t,b,e,9);return b.entregas[0]};
const guardada=tabla(entrega("3"),entrega("7"),entrega("8")),[tres,siete,ocho]=["3","7","8"].map(a=>id(guardada,a));

// --- Un cambio solo toca lo suyo. ---
{const b=copia(guardada);assert.deepEqual(aplicar(b,{tipo:"valor",id:tres,campo:"comentario",de:"",a:"hola"}),{estado:"hecho"});assert.deepEqual(aplicar(b,{tipo:"valor",id:tres,campo:"nota",de:null,a:7.5}),{estado:"hecho"});assert.deepEqual(aplicar(b,{tipo:"valor",id:siete,campo:"p2",de:null,a:1}),{estado:"hecho"});
 assert.deepEqual([de(b,tres).comentario,de(b,tres).nota,de(b,siete).puntos[2]],["hola",7.5,1]);assert.equal(valorDe(de(b,siete),"p2"),1);assert.deepEqual(de(b,ocho),de(guardada,ocho));
 // Lo mismo desde las dos no es un choque; otro valor sobre algo que ya no es lo que se veía, sí, y manda lo guardado.
 assert.deepEqual(aplicar(b,{tipo:"valor",id:tres,campo:"nota",de:null,a:7.5}),{estado:"igual"});assert.deepEqual(aplicar(b,{tipo:"valor",id:tres,campo:"nota",de:null,a:8}),{estado:"choca",guardado:7.5});assert.equal(de(b,tres).nota,7.5);
 assert.deepEqual(aplicar(b,{tipo:"valor",id:tres,campo:"comentario",de:"",a:"adiós"}),{estado:"choca",guardado:"hola"});assert.deepEqual(aplicar(b,{tipo:"valor",id:tres,campo:"nota",de:7.5,a:null}),{estado:"hecho"});assert.equal(de(b,tres).nota,null);
 assert.deepEqual(aplicar(b,{tipo:"medir",id:ocho,medidas:{x:1},fallo:""}),{estado:"hecho"});assert.equal(de(b,ocho).medidas.x,1);assert.equal(de(b,tres).comentario,"hola","medir una pieza no toca lo escrito");}
// --- Lo borrado no vuelve con ningún cambio; solo al cargar otra vez el archivo. ---
{const b=copia(guardada);assert.deepEqual(aplicar(b,{tipo:"borrar",id:ocho}),{estado:"hecho"});for(const c of [{tipo:"valor",campo:"nota",de:null,a:5},{tipo:"medir",medidas:null,fallo:"x"},{tipo:"elegir"}])assert.deepEqual(aplicar(b,{...c,id:ocho}),{estado:"falta"});assert.equal(b.entregas.length,2);assert.deepEqual(aplicar(b,{tipo:"borrar",id:ocho}),{estado:"igual"});
 assert.deepEqual(aplicar(b,{tipo:"cargar",x:suelta(entrega("8"))}),{estado:"hecho"});assert.equal(b.entregas.length,3);}
// --- Cargar lo que ya está no repite ni toca lo corregido, y una entrega nueva deja sin efecto la elección anterior. ---
{const b=copia(guardada);aplicar(b,{tipo:"valor",id:tres,campo:"nota",de:null,a:9});assert.deepEqual(aplicar(b,{tipo:"cargar",x:suelta(entrega("3"))}),{estado:"igual"});assert.equal(de(b,tres).nota,9);
 const otra=suelta(entrega("3","12"));aplicar(b,{tipo:"cargar",x:otra});assert.equal(id(b,"3"),otra.id);aplicar(b,{tipo:"elegir",id:tres});assert.equal(id(b,"3"),tres);assert.deepEqual(b.elegida,{3:tres});
 aplicar(b,{tipo:"elegir",id:otra.id});assert.deepEqual(b.elegida,{},"elegir la última no deja nada apuntado: si llega otra, cuenta ella");
 aplicar(b,{tipo:"elegir",id:tres});aplicar(b,{tipo:"borrar",id:tres});assert.deepEqual(b.elegida,{});assert.equal(id(b,"3"),otra.id);
 const llena={...copia(guardada),entregas:Array(A.LIMITE.versiones).fill(guardada.entregas[0])};assert.deepEqual(aplicar(llena,{tipo:"cargar",x:otra}),{estado:"llena"});}

// --- Lo leído se funde en lo que hay en pantalla, conservando los mismos objetos. ---
{const mapa=(k,...l)=>new Map(l.map(x=>[k(x),x])),clase=n=>({id:n,nombre:n,alumnos:9}),base=(cl,...tb)=>({clases:mapa(c=>c.id,...cl),tareas:mapa(r=>r.huella,{huella:h,tarea:t,propia:true,creada:1}),tablas:mapa(b=>A.llaveTabla(b.clase,b.huella),...tb),danados:[]});
 const viva=base([clase("c1"),clase("c2")],copia(guardada),{...copia(guardada),clase:"c2"}),b=viva.tablas.get(A.llaveTabla("c1",h)),x=de(b,tres),c=viva.clases.get("c1"),nueva=copia(guardada);
 aplicar(nueva,{tipo:"valor",id:tres,campo:"nota",de:null,a:6});aplicar(nueva,{tipo:"borrar",id:ocho});aplicar(nueva,{tipo:"cargar",x:suelta(entrega("9"))});const leida=base([{...clase("c1"),nombre:"1.º A"}],nueva);leida.danados=[{llave:"n/x"}];fundir(viva,leida);
 assert.equal(viva.tablas.get(A.llaveTabla("c1",h)),b);assert.equal(de(b,tres),x);assert.equal(x.nota,6);assert.equal(c.nombre,"1.º A");assert.deepEqual(b.entregas.map(y=>y.e.alias),["3","7","9"]);assert.deepEqual([viva.clases.size,viva.tablas.size,viva.danados.length],[1,1,1]);}

// --- Lo que se pregunta si las dos cambian lo mismo. ---
{const n=x=>String(x).replace(".",","),q=(...x)=>pregunta(...x,n);
 assert.deepEqual(q("nota",7.5,8),{texto:"En otra pestaña has puesto un 7,5. Aquí, un 8.",mio:"Dejar el 8",suyo:"Usar el 7,5"});assert.deepEqual(q("nota",null,8),{texto:"En otra pestaña has dejado la nota propuesta. Aquí, un 8.",mio:"Dejar el 8",suyo:"Usar la nota propuesta"});
 assert.deepEqual(q("p1",1,null),{texto:"En otra pestaña has puesto 1 punto. Aquí, los puntos propuestos.",mio:"Dejar los puntos propuestos",suyo:"Usar 1 punto"});
 assert.deepEqual(q("comentario","uno","dos"),{texto:"En otra pestaña has escrito otro comentario: «uno».",mio:"Dejar el de aquí",suyo:"Usar el de la otra",junto:"uno\ndos"});assert.equal(q("comentario","uno","").junto,undefined);assert.equal(q("comentario","x".repeat(A.LIMITE.comentario),"dos").junto,undefined,"si no caben los dos, no se ofrece");assert.equal(q("comentario","","dos").suyo,"Borrarlo");}

// --- Trabajo del alumno y borrador del editor: por partes. ---
{const P=[["a"],["b"],["pieza","base"]],comun={a:"",b:"",pieza:"caja"};
 assert.deepEqual(juntar(comun,{a:"1",b:"",pieza:"caja"},{a:"",b:"2",pieza:"caja"},P),{valor:{a:"1",b:"2",pieza:"caja"},trae:["b"]});
 // Un grupo entra entero, también con una clave que aquí no existe o que allí se ha quitado.
 assert.deepEqual(juntar(comun,{a:"1",b:"",pieza:"caja"},{a:"",b:"",pieza:"libre",base:"Placa"},P),{valor:{a:"1",b:"",pieza:"libre",base:"Placa"},trae:["pieza"]});
 assert.deepEqual(juntar({pieza:"libre",base:"Placa"},{pieza:"libre",base:"Placa"},{pieza:"caja"},P),{valor:{pieza:"caja"},trae:["pieza"]});
 // Si las dos han cambiado lo mismo, vale lo que se acaba de escribir aquí.
 assert.deepEqual(juntar(comun,{...comun,a:"1"},{...comun,a:"9"},P),{valor:{...comun,a:"1"},trae:[]});assert.deepEqual(juntar(comun,comun,comun,P).trae,[]);}
console.log("Dos pestañas, sin pantalla: cambios por entrega, choques, borrados, versiones y fusión. Correcto.");
