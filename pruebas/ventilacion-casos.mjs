// Cajas al azar con lo que responde el Taller, para comparar sus reglas de ventilación con las del banco de FreeCAD.
// Uso: node pruebas/ventilacion-casos.mjs SEMILLA CASOS
import {firstPlacement,layout} from "../js/catalog.js";
import {sample,validateDesign} from "../js/interchange.js";
import {plantilla} from "../js/templates.js";
import {pasoAire} from "../js/ventilacion.js";
const [semilla,cuantos]=process.argv.slice(2).map(Number);
let h=semilla;const azar=()=>(h=h*16807%2147483647)/2147483647,uno=l=>l[Math.floor(azar()*l.length)];
const TEXTOS=["A","AIRE","ESP32","Ñu 7","BOQUERON","MMMMMMMMMMMM","iii","R-8"," ","¿?",""],VENTILACION=/^(vent|ventA|vent_text|ventSize|wallA|grille)$/;
const casos=[];
while(casos.length<cuantos){
 const id=uno(["termica","caja","carcasa"]),d=sample(plantilla(id)),t=plantilla(id);
 for(const p of t.params){
  if(p.id==="mark"||!VENTILACION.test(p.id)&&azar()<.7)continue;
  if(p.id==="vent_text"){d.values[p.id]=azar()<.9?uno(TEXTOS.slice(0,8)):uno(TEXTOS);continue}
  if(p.choices){d.values[p.id]=/^(vent|grille)$/.test(p.id)&&azar()<.6?"Texto":uno(p.choices);continue}
  const max=p.id==="ventSize"?22:p.max,x=p.min+azar()*(max-p.min);
  d.values[p.id]=azar()<.02?p.max+1:p.step===1?Math.round(x):Math.round(x*10)/10;
 }
 if(id==="carcasa")d.placements=[{...firstPlacement(),turn:uno([0,90])}];
 let mensaje=null,aire=null;
 try{validateDesign(d);const a=pasoAire(id,id==="carcasa"?{...d.values,width:layout(d.placements,d.values.margin,d.values.wall).D}:d.values);aire=a.tapa+(a.paredes||0)}catch(e){mensaje=e.message}
 casos.push({diseno:d,mensaje,aire});
}
process.stdout.write(JSON.stringify(casos));
