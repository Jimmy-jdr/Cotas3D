// Piezas nuevas con pestañas y lo que miden en el Taller, para comparar con el banco. Uso: node pruebas/pestanas-casos.mjs
import {execFileSync} from "node:child_process";
import {CATALOGO,cambiarBase,nueva,validarLibre} from "../js/libre.js";
const op=(n,tipo,face,c)=>Object.fromEntries(Object.entries({type:tipo,...Object.fromEntries(CATALOGO.operaciones[tipo].map(p=>[p.id,p.value])),face,...c}).map(([k,x])=>["op"+n+"_"+k,x]));
const pieza=(base,c={},...ops)=>({...cambiarBase(nueva(),base),...c,...Object.assign({},...ops)});
export const CASOS=[
 // Una placa de 50 × 26 sobre cuatro apoyos, con el USB a la izquierda y dos pestañas en el otro extremo.
 {nombre:"Caja para una placa",values:pieza("Caja abierta",{length:66,width:34,height:28,corner:"Redondeo",cornerR:3},
  op(1,"Saliente","Suelo",{form:"Cilíndrico",d:4,rise:6,place:"Desde los bordes",x:7,y:8,cols:2,px:42,rows:2,py:18}),
  op(2,"Hueco","Izquierda",{w:10,l:4,place:"Desde los bordes",x:17,y:11.2}),
  op(3,"Pestaña","Suelo",{look:"Izquierda",place:"Desde los bordes",x:54,y:8,rows:2,py:18}))},
 ...["Izquierda","Derecha","Delante","Detrás"].map((look,i)=>({nombre:"Hacia "+look,values:pieza("Placa",{length:70,width:60},
  op(1,"Pestaña","Superior",{look,tw:5+i,hook:.45,gap:.25,place:"Desde los bordes",x:20,y:18,cols:2,px:22,rows:i%2+1,py:20}))})),
 {nombre:"Cilindro",values:pieza("Cilindro",{},op(1,"Pestaña","Superior",{look:"Detrás",under:9,board:2.4,tt:1.6,hook:1.2,cols:3,px:9}))},
 {nombre:"Hexágono",values:pieza("Hexágono",{},op(1,"Pestaña","Superior",{look:"Derecha",place:"Desde el centro",x:-6,y:3}))},
 {nombre:"Perfil en L",values:pieza("Perfil en L",{},op(1,"Pestaña","Ala horizontal",{look:"Delante",tw:12}),op(2,"Taladro","Ala vertical",{}))}
];
for(const c of CASOS)validarLibre(c.values);
if(process.argv[1].endsWith("pestanas-casos.mjs")){
 const m=JSON.parse(execFileSync(process.execPath,["pruebas/motor-aislado.mjs",process.env.MOTOR||"js/engine.js"],{input:JSON.stringify(CASOS.map(({values})=>({id:"libre",values}))),maxBuffer:1e8}));
 console.log(JSON.stringify(CASOS.map((c,i)=>({...c,medida:m[i]}))));
}
