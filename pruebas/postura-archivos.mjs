// Los archivos para imprimir, leídos tal como los abrirá el laminador: cada cuerpo toca la cama, cabe, no se solapa y es cerrado.
// Uso: node pruebas/postura-archivos.mjs [--guardar CARPETA] [--detalle]   (con CARPETA guarda los 3MF). Reparte el trabajo entre varios procesos.
import assert from "node:assert/strict";
import {execFile,execFileSync} from "node:child_process";
import {mkdirSync,writeFileSync} from "node:fs";
import {availableParallelism} from "node:os";
import {fileURLToPath} from "node:url";
import {strFromU8,unzipSync} from "fflate";
import {stl,threeMF} from "../js/exports.js";
import {beds,sample} from "../js/interchange.js";
import {maximo} from "../js/medidas.js";
import * as P from "../js/postura.js";
import {preparada} from "../js/postura-textos.js";
import {plantilla,templates,validate} from "../js/templates.js";
import {cota,diseno,grande,libreGrande} from "./medidas-casos.mjs";

const CAMAS=["X1 / P1","A1 mini","H2D · una boquilla"],PARTES=Math.max(2,Math.min(4,availableParallelism()));
const minimo=t=>{const d=sample(t);for(const p of t.params)if(typeof p.max==="number"){const a=d.values[p.id];d.values[p.id]=p.min;try{validate(plantilla(t.id,d.values),d.values)}catch{d.values[p.id]=a}}if(t.id==="engranaje")d.values.teeth=d.values.mate=18;return d};
const larga=id=>{const d=diseno(id);return diseno(id,{length:maximo(cota(id,"length",d),d)})};
function casos(){
 const l=[];
 for(const t of templates){l.push([t.id+" nominal",sample(t),CAMAS],[t.id+" mínimo",minimo(t),["A1 mini"]]);for(const c of CAMAS)l.push([t.id+" máximo en "+c,grande(t.id,c),[c]])}
 for(const id of ["caja","viga","corredera"])l.push([id+" en diagonal",larga(id),["X1 / P1"]]);
 for(const c of CAMAS)l.push(["libre máximo en "+c,libreGrande(c),[c]]);
 // Con 40 comienzos, el generador obliga a que salgan todas las bases, caras, operaciones y colocaciones.
 const {listas}=JSON.parse(execFileSync(process.execPath,["pruebas/pieza-nueva-casos.mjs","1","40","2","0"],{maxBuffer:1e8,env:{...process.env,MOTOR:"no"}}));
 listas.flat().forEach((values,i)=>l.push(["pieza nueva "+(i+1),{...sample(plantilla("libre",values)),values},[CAMAS[i%3]]]));
 return l;
}
function leer3MF(bytes){
 const x=strFromU8(unzipSync(bytes)["3D/3dmodel.model"]),objetos=[...x.matchAll(/<object type="model" id="(\d+)" name="([^"]*)"><mesh><vertices>(.*?)<\/vertices><triangles>(.*?)<\/triangles>/gs)].map(([,id,name,v,t])=>
  ({id,name,V:[...v.matchAll(/<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"\/>/g)].map(m=>m.slice(1).map(Number)),T:[...t.matchAll(/<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"\/>/g)].map(m=>m.slice(1).map(Number))}));
 assert.deepEqual([...x.matchAll(/<item ([^>]*)\/>/g)].map(m=>m[1]),objetos.map(o=>'objectid="'+o.id+'"'),"cada objeto va una vez y sin transformar");return objetos;
}
function medidas({V,T}){
 const lo=[1/0,1/0,1/0],hi=[-1/0,-1/0,-1/0];for(const v of V)v.forEach((x,k)=>{lo[k]=Math.min(lo[k],x);hi[k]=Math.max(hi[k],x)});
 const aristas=new Map(),n=V.length;let vol=0,pie=0,vuela=0;
 for(const [a,b,c] of T){const [p,q,r]=[V[a],V[b],V[c]];vol+=(p[0]*(q[1]*r[2]-q[2]*r[1])+p[1]*(q[2]*r[0]-q[0]*r[2])+p[2]*(q[0]*r[1]-q[1]*r[0]))/6;
  const area=((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]))/2;
  if(p[2]===0&&q[2]===0&&r[2]===0)pie-=area;
  else if(area<0){const u=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],w=[r[0]-p[0],r[1]-p[1],r[2]-p[2]],l=Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])/2;if(-area/l>.7196&&Math.max(p[2],q[2],r[2])>.25)vuela-=area}
  for(const [i,j] of [[a,b],[b,c],[c,a]]){const k=i*n+j,o=j*n+i,e=aristas.get(o);if(e){if(e===1)aristas.delete(o);else aristas.set(o,e-1)}else aristas.set(k,(aristas.get(k)||0)+1)}}
 return {lo,hi,vol,pie,vuela,abiertas:aristas.size};
}
async function parte(k,carpeta){
 globalThis.self=globalThis;const {cargarMotorPublicado}=await import("./motor-publicado.mjs");await cargarMotorPublicado();
 let respuesta;self.postMessage=d=>{respuesta=d};console.warn=console.info=()=>{};await import("../js/engine.js");
 const l=casos().filter((_,i)=>i%PARTES===k),r={archivos:0,cuerpos:0,placas:0,giran:0,cambian:[],soporte:[]};let rev=0;
 for(const [caso,d,camas] of l){
  respuesta=null;await self.onmessage({data:{type:"build",id:d.id,values:d.values,placements:d.placements,rev:++rev}});assert.equal(respuesta.type,"mesh",caso+": "+respuesta.message);
  const {meshes}=respuesta,medidos=P.medirDiseno(d.id,d.values,meshes);
  for(const plate of camas){
   const bed=beds[plate],q=preparada(medidos,{...d,plate,bed}),donde=caso+" · "+plate;
   if(!caso.includes("nominal"))assert.deepEqual(q.fuera,[],donde+": no cabe");
   assert.deepEqual(q.placas.flat().map(s=>s.cuerpo).sort((a,b)=>a-b),q.cuerpos.map((_,i)=>i),donde+": cada cuerpo, una vez");
   for(const [n,placa] of q.placas.entries()){
    const piezas=placa.flatMap(s=>{const c=q.cuerpos[s.cuerpo];return c.mallas.map(i=>({...P.colocada(meshes[i],c,s),...(c.mallas.length>1?{bloque:s.cuerpo,nombreBloque:c.nombre}:{})}))});
    const bytes=new Uint8Array(await threeMF(piezas).arrayBuffer()),objetos=leer3MF(bytes),cajas=[];r.archivos++;
    if(carpeta)writeFileSync(carpeta+"/"+donde.replace(/[^\wáéíóú-]+/g,"-")+"-"+(n+1)+".3mf",bytes);
    assert.deepEqual(objetos.map(o=>o.name),placa.map(s=>q.cuerpos[s.cuerpo].nombre),donde);
    objetos.forEach((o,i)=>{
     const s=placa[i],c=q.cuerpos[s.cuerpo],m=medidas(o),e=c.medidas.find(x=>x.clave===c.clave),que=donde+", "+o.name;r.cuerpos++;
     assert.equal(m.lo[2],0,que+": no toca la cama");assert(m.hi[2]<=bed[2]+.002||q.fuera.length,que+": más alta que la impresora");
     if(!q.fuera.includes(s.cuerpo))for(const k of [0,1])assert(m.lo[k]>=-.002&&m.hi[k]<=bed[k]+.002,que+": se sale de la cama "+m.lo+" "+m.hi);
     assert(Math.abs(m.vol-c.volumen)<=1e-4*c.volumen+.01,que+": volumen "+m.vol+" y no "+c.volumen);assert.equal(m.abiertas,0,que+": malla abierta");
     assert(Math.abs(m.hi[2]-e.tam[2])<.01,que+": altura");assert(m.pie>=5,que+": apenas toca la cama, "+m.pie);
     // Lo que vuela a más de 45°, sumado triángulo a triángulo en el archivo, es lo que la app ha repartido entre soporte, puente y repisa.
     // La app lo mide con una rejilla: en franjas más estrechas que dos pasos puede desviarse un tercio.
     const dicho=e.soporte+e.puente+e.repisa;if(d.id!=="bisagra")assert(Math.abs(m.vuela-dicho)<=Math.max(50,.34*Math.max(m.vuela,dicho)),que+": vuelan "+m.vuela.toFixed(1)+" mm² y la app cuenta "+dicho.toFixed(1));
     const texto=c.texto.frases.join(" ");if(/(?<!casi )no (los )?necesita soportes/i.test(texto))assert(e.soporte<1&&e.isla<.5,que+": promete sin soportes con "+e.soporte);if(e.pide&&d.id!=="puente"){assert.match(texto,/Necesita soportes/,que);assert(c.zona.length,que)}
     for(const [j,b] of cajas.entries())assert([0,1].some(k=>m.lo[k]-b.hi[k]>=4.9||b.lo[k]-m.hi[k]>=4.9),que+": a menos de 5 mm de "+objetos[j].name);
     cajas.push(m);if(s.giro)r.giran++;if(c.clave!=="+Z")r.cambian.push(donde+": "+c.clave+" ("+c.motivo+")");if(e.pide&&d.id!=="puente")r.soporte.push(donde);
    });
    const b=new DataView(await stl(piezas).arrayBuffer()),caras=piezas.reduce((x,p)=>x+p.triangles.length/3,0);assert.equal(b.getUint32(80,true),caras);assert.equal(b.byteLength,84+50*caras);
    let z=1/0;for(let i=0;i<caras;i++)for(const v of [0,1,2])z=Math.min(z,b.getFloat32(84+50*i+12+12*v+8,true));assert.equal(z,0,donde+": el STL no toca la cama");
   }
   r.placas+=q.placas.length>1;
  }
 }
 process.stdout.write("@@"+JSON.stringify(r)+"\n");
}
if(process.argv[2]==="--parte")await parte(+process.argv[3],process.argv[4]);
else{
 const i=process.argv.indexOf("--guardar"),carpeta=i>0?process.argv[i+1]:"";if(carpeta)mkdirSync(carpeta,{recursive:true});
 const una=k=>new Promise((ok,no)=>execFile(process.execPath,[fileURLToPath(import.meta.url),"--parte",k,...(carpeta?[carpeta]:[])],{maxBuffer:1e8},(e,out,err)=>e?no(Error(err.slice(-3000)||e.message)):ok(JSON.parse(out.split("@@")[1]))));
 const l=await Promise.all(Array.from({length:PARTES},(_,k)=>una(k))),suma=k=>l.reduce((n,r)=>n+(r[k].length??r[k]),0),lista=k=>l.flatMap(r=>r[k]);
 if(process.argv.includes("--detalle"))console.log(lista("cambian").sort().join("\n")+"\n--\n"+[...new Set(lista("soporte"))].sort().join("\n"));
 assert(suma("cambian")>0&&suma("placas")>0&&suma("giran")>0,"la prueba debe incluir piezas que se dan la vuelta, giros y varias placas");
 console.log(suma("archivos")+" archivos 3MF y STL con "+suma("cuerpos")+" cuerpos: tocan la cama, caben, no se solapan y son cerrados. "+suma("cambian")+" cambian de cara, "+suma("giran")+" giran en planta y "+suma("placas")+" diseños van en varias placas.");
}
