// Construye el llavero y el grabado de la caja térmica con todos los caracteres que admite la validación.
// Uso: node pruebas/llavero-caracteres.mjs [carpeta-de-una-edicion-anterior]
// Con la carpeta, comprueba además que los textos que ya se construían allí conservan la geometría.
import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {mkdtempSync,readFileSync,rmSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {templates,defaults,validate} from "../js/templates.js";

const llavero=templates.find(t=>t.id==="llavero"), termica=templates.find(t=>t.id==="termica");
// Caracteres admitidos según la validación de Taller (Latin-1 y Latin Extended-A).
const admitidos=[];
for(let c=0x20;c<0x180;c++){
 const ch=String.fromCharCode(c);
 try{validate(llavero,{...defaults(llavero),text:"A"+ch});admitidos.push(ch)}catch{}
}
assert.equal(admitidos.join("")," -0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÑÓÚÜáéíñóúü","Ha cambiado el conjunto de caracteres admitidos: revisa esta prueba.");
// El contrato del banco de FreeCAD debe admitir el mismo conjunto.
const clase="[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]";
assert.ok(readFileSync("complementos/freecad/Cotas3D/cotas3d_fc/contrato.py","utf8").includes('r"'+clase+'{1,12}"'),"contrato.py admite otro conjunto de caracteres.");
const visibles=admitidos.filter(ch=>ch!==" ");
// Textos de 12 caracteres que recorren todos los visibles, con un espacio intermedio.
const trozos=[];for(let i=0;i<visibles.length;i+=11){const t=visibles.slice(i,i+11).join("");trozos.push(t.slice(0,5)+" "+t.slice(5))}
const ejemplos=["Lucía","Ñandú","Nandu-7","du","ua","au","uu","A B","FP","UT3","AVATAR"];

const casos=[];
for(const ch of admitidos)for(const mode of ["Relieve","Grabado"])
 casos.push({etiqueta:"llavero "+mode+" «"+(ch===" "?"A A":ch)+"»",id:"llavero",values:{...defaults(llavero),mode,text:ch===" "?"A A":ch}});
for(const text of [...trozos,...ejemplos])casos.push({etiqueta:"llavero «"+text+"»",id:"llavero",values:{...defaults(llavero),text}});
for(const mark of [...trozos,"Lucía"])casos.push({etiqueta:"termica grabado «"+mark+"»",id:"termica",values:{...defaults(termica),mark}});
for(const c of casos)validate(templates.find(t=>t.id===c.id),c.values);

function medir(engine){
 const salida=execFileSync(process.execPath,["pruebas/motor-aislado.mjs",engine],{input:JSON.stringify(casos.map(({id,values})=>({id,values}))),maxBuffer:1<<26});
 return JSON.parse(salida);
}
const actuales=medir("js/engine.js");
const fallos=[];
casos.forEach((c,i)=>{
 const m=actuales[i];
 if(m.error)fallos.push(c.etiqueta+": "+m.error);
 else for(const p of m.parts)if(!p.valid||p.solids!==1||!(p.volumeMm3>0))fallos.push(c.etiqueta+": "+p.name+" no es un sólido único válido.");
});
assert.deepEqual(fallos,[],"Textos que no construyen:\n"+fallos.join("\n"));
console.log("Taller: "+casos.length+" construcciones correctas con los "+admitidos.length+" caracteres admitidos (llavero en relieve y grabado, caja térmica con grabado).");

// Banco de FreeCAD: el mismo motor a través de generar.mjs, con todos los caracteres en textos de hasta 12.
const generar=resolve("complementos/freecad/Cotas3D/motor/generar.mjs");
for(const text of [...trozos,"Lucía","Ñandú"]){
 const carpeta=mkdtempSync(join(tmpdir(),"cotas3d-llavero-"));
 try{
  const diseno={schema:1,units:"mm",templateRevision:1,id:"llavero",values:{...defaults(llavero),text},plate:"X1 / P1",bed:[256,256,256],rotation:0,tolerance:0.2,nozzle:0.4,layer:0.2,material:"PLA"};
  try{execFileSync(process.execPath,[generar],{cwd:carpeta,input:JSON.stringify(diseno),stdio:["pipe","ignore","pipe"]})}
  catch(e){assert.fail("Banco, llavero «"+text+"»: "+String(e.stderr).trim().split("\n").at(-1))}
  assert.ok(existsSync(join(carpeta,"pieza.step")),"Banco, llavero «"+text+"»: falta pieza.step");
 }finally{rmSync(carpeta,{recursive:true,force:true})}
}
console.log("Banco de FreeCAD: generar.mjs produce el STEP del llavero con todos los caracteres admitidos.");

if(process.argv[2]){
 const anteriores=medir(join(resolve(process.argv[2]),"js/engine.js"));
 let iguales=0,nuevos=0;
 casos.forEach((c,i)=>{
  if(anteriores[i].error){nuevos++;return}
  assert.deepEqual(actuales[i],anteriores[i],c.etiqueta+": la geometría difiere de la edición anterior.");
  iguales++;
 });
 console.log("Edición anterior: "+iguales+" construcciones con geometría idéntica; "+nuevos+" fallaban antes y ahora se construyen.");
}
