// Postura que elige el Taller para cada diseño, para compararla con el banco de FreeCAD.
// Uso: node pruebas/postura-casos.mjs [IMPRESORA] < diseños.json   (sin entrada: node pruebas/postura-casos.mjs --disenos)
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {beds,sample} from "../js/interchange.js";
import {medirDiseno,REGLAS} from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import {anadir,nueva} from "../js/libre.js";
import {plantilla,templates} from "../js/templates.js";

if(process.argv[2]==="--disenos"){
 const {listas}=JSON.parse(execFileSync(process.execPath,["pruebas/pieza-nueva-casos.mjs","1","40","2","0"],{maxBuffer:1e8,env:{...process.env,MOTOR:"no"}}));
 const libre=values=>({...sample(plantilla("libre",values)),values}),repisa=anadir({...nueva(),length:60,width:30,height:25},"Saliente").values;
 console.log(JSON.stringify({reglas:REGLAS,plantillas:templates.map(sample),repisa:libre({...repisa,op1_face:"Frontal",op1_w:40,op1_l:6,op1_rise:12,op1_place:"Desde los bordes",op1_x:30,op1_y:15}),nuevas:listas.map(l=>libre(l[0]))}));
}else{
 const plate=process.argv[2]||"X1 / P1",disenos=JSON.parse(readFileSync(0,"utf8")),salida=console.log;
 globalThis.self=globalThis;const {cargarMotorPublicado}=await import("./motor-publicado.mjs");await cargarMotorPublicado();
 let r;self.postMessage=d=>{r=d};console.log=console.warn=console.info=()=>{};await import("../js/engine.js");const l=[];
 for(const [rev,d] of disenos.entries()){
  r=null;await self.onmessage({data:{type:"build",id:d.id,values:d.values,placements:d.placements,rev}});if(r.type!=="mesh")throw Error(r.message);
  const q=preparada(medirDiseno(d.id,d.values,r.meshes),{...d,plate,bed:beds[plate]});
  l.push({placas:q.placas.map(p=>p.map(s=>s.cuerpo)),cuerpos:q.cuerpos.map(c=>{const m=c.medidas.find(x=>x.clave===c.clave);return {nombre:c.nombre,clave:c.clave,motivo:c.motivo,frases:c.texto.frases,soporte:m.soporte,puente:m.puente,tam:m.tam}})});
 }
 salida(JSON.stringify(l));
}
