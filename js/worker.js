import {referenceParts} from "./reference.js";
import {projections} from "./projection.js";
import init from "../vendor/replicad_single.js";
import {setOC,loadFont,exportSTEP,measureVolume} from "replicad";
import {plantilla,validate} from "./templates.js";
import {generate} from "./cad.js";
import {totalAgujeros} from "./libre.js";
import {filtrarContornosVacios} from "./fuente.js";
const ready=(async()=>{
 const oc=await init({locateFile:()=>new URL("../vendor/replicad_single.wasm",self.location.href).href});
 setOC(oc);filtrarContornosVacios(await loadFont(await (await fetch("../vendor/DejaVuSans.ttf")).arrayBuffer()));
 return oc;
})();
let parts=[],current=0;
self.onmessage=async({data})=>{
 try{
 const oc=await ready;
 if(data.type==="reference"){
   if(current!==data.rev || !parts.length)throw Error("La referencia geométrica está desactualizada.");
   self.postMessage({type:"reference",rev:current,parts:referenceParts(parts,oc,measureVolume)});return;
 }
 if(data.type==="archiveSheets"){
 try{
 if(current!==data.rev)throw Error("El diseño ha cambiado.");
 self.postMessage({type:data.type,rev:current,projects:parts.map(projections)});
 }catch(e){self.postMessage({type:data.type,rev:data.rev,error:e.message||"No se han podido generar los planos."})}
 return;
 }
 if(data.type==="drawing"){
 if(current!==data.rev)return;
 try{self.postMessage({type:"drawing",rev:current,index:data.index,result:projections(parts[data.index])})}
 catch(e){self.postMessage({type:"drawing",rev:current,index:data.index,error:e.message||"Error de proyección CAD."})}
 return;
 }
 if(data.type==="step"){
 if(current!==data.rev)throw Error("Actualiza la geometría.");
 const blob=exportSTEP(parts.map(p=>({name:p.name,shape:p.shape})));
 self.postMessage({type:"step",rev:current,blob});return;
 }
 const {id,values,rev}=data;
 validate(plantilla(id,values),values);
 // Una rejilla de muchos agujeros con la malla fina tardaría varios segundos en el móvil.
 const angularTolerance=id==="libre"&&totalAgujeros(values)>60?.5:.18;
 const next=generate(id,values,data.placements);
 // La malla de un cilindro mide unas centésimas menos que el sólido. «caja» es lo que ocupa cada cuerpo de verdad, girado como en la vista.
 const caja=s=>{const b=s.boundingBox,r=b.bounds.flat();b.delete();return r},girada=s=>{const g=s.clone().rotate(data.giro,[0,0,0],[0,0,1]);try{return caja(g)}finally{g.delete()}};
 const meshes=next.map(({shape,name})=>({name,...shape.mesh({tolerance:.045,angularTolerance}),caja:data.giro?girada(shape):caja(shape)})),rectas=data.giro?next.map(p=>caja(p.shape)):meshes.map(m=>m.caja);
 parts.forEach(p=>p.shape.delete());parts=next;current=rev;
 const volume=parts.reduce((v,p)=>v+measureVolume(p.shape),0);
 // «medida» es la de los criterios «Medida total» de las tareas: todos los cuerpos juntos, sin girar.
 const medida=[0,1,2].map(k=>Math.max(...rectas.map(c=>c[k+3]))-Math.min(...rectas.map(c=>c[k])));
 self.postMessage({type:"mesh",rev,meshes,volume,medida});
 }catch(e){self.postMessage({type:"error",rev:data.rev,message:e.message||"La operación no produce un sólido válido. Revisa las cotas."})}
};
