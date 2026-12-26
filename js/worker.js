import {referenceParts} from "./reference.js";
import {projections} from "./projection.js";
import init from "../vendor/replicad_single.js";
import {setOC,loadFont,exportSTEP,measureVolume} from "replicad";
import {templates,validate} from "./templates.js";
import {generate} from "./cad.js";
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
 validate(templates.find(t=>t.id===id),values);
 const next=generate(id,values,data.placements);
 const meshes=next.map(({shape,name})=>({name,...shape.mesh({tolerance:.045,angularTolerance:.18})}));
 parts.forEach(p=>p.shape.delete());parts=next;current=rev;
 const volume=parts.reduce((v,p)=>v+measureVolume(p.shape),0);
 self.postMessage({type:"mesh",rev,meshes,volume});
 }catch(e){self.postMessage({type:"error",rev:data.rev,message:e.message||"La operación no produce un sólido válido. Revisa las cotas."})}
};
