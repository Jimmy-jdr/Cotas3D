import {makeBox,makeCylinder,makeCompound,sketchCircle,draw,getOC} from "replicad";
import {aberturas,centros,numeros,operacion,titulo} from "./libre.js";
function solidos(shape){
 const oc=getOC(),e=new oc.TopExp_Explorer(shape.wrapped,oc.TopAbs_ShapeEnum.TopAbs_SOLID,oc.TopAbs_ShapeEnum.TopAbs_SHAPE);
 let n=0;
 try{for(;e.More();e.Next())n++}finally{e.delete()}
 return n;
}
function paso(nombre,fn){
 let s;
 try{s=fn()}catch{throw Error(nombre+": no se puede construir con estas medidas. Prueba con un tamaño menor.")}
 if(solidos(s)!==1)throw Error(nombre+": parte la pieza en trozos. Cambia su tamaño o su posición.");
 return s;
}
// Con el radio igual a medio lado, sketchRoundedRectangle da un contorno erróneo: se dibuja con sus rectas y arcos.
function ranura(w,l){
 const r=Math.min(w,l)/2,m=Math.abs(w-l)/2,p=(a,b)=>w>l?[a,b]:[-b,a];
 return draw(p(-m,-r)).lineTo(p(m,-r)).threePointsArcTo(p(m,r),p(m+r,0)).lineTo(p(-m,r)).threePointsArcTo(p(-m,-r),p(-m-r,0)).close();
}
function herramientas(v,o){
 const h=v.height,ciego=o.end==="Ciego",z=ciego?h-o.depth:-1,alto=h+1-z;
 if(o.type==="Rejilla"){
  const [[cx,cy]]=centros(v,o);
  return aberturas(o).map(a=>a.r?makeCylinder(a.r,alto,[cx+a.x,cy+a.y,z]):makeBox([cx+a.x-a.w/2,cy+a.y-a.l/2,z],[cx+a.x+a.w/2,cy+a.y+a.l/2,h+1]));
 }
 return centros(v,o).flatMap(([x,y])=>{
  if(o.type==="Taladro"){
   const r=o.d/2,broca=makeCylinder(r,alto,[x,y,z]);
   if(o.seat!=="Avellanado")return [broca];
   const fondo=h-(o.sink-o.d)/2;
   return [broca,sketchCircle(r,{origin:[x,y,fondo]}).loftWith(sketchCircle(o.sink/2,{origin:[x,y,h]}),{ruled:true})];
  }
  if(o.shape==="Rectos")return [makeBox([x-o.w/2,y-o.l/2,z],[x+o.w/2,y+o.l/2,h+1])];
  if(Math.abs(o.w-o.l)<1e-9)return [makeCylinder(o.w/2,alto,[x,y,z])];
  return [ranura(o.w,o.l).sketchOnPlane("XY",[x,y,z]).extrude(alto)];
 });
}
export function libreCad(v){
 const h=v.height;
 let s=v.base==="Placa"?makeBox([0,0,0],[v.length,v.width,h]):makeCylinder(v.outer/2,h);
 const borde=(clave,nombre,filtro)=>{
  if(!v[clave]||v[clave]==="Sin borde")return;
  s=paso(nombre,()=>v[clave]==="Redondeo"?s.fillet(v[clave+"R"],filtro):s.chamfer(v[clave+"R"],filtro));
 };
 borde("corner","Esquinas",e=>e.inDirection("Z"));
 borde("top","Borde superior",e=>e.inPlane("XY",h));
 borde("bottom","Borde inferior",e=>e.inPlane("XY",0));
 for(const n of numeros(v)){
  const o=operacion(v,n);
  s=paso(titulo(v,n),()=>{
   const partes=herramientas(v,o);
   // El cono comparte cara con su taladro: se corta aparte.
   if(o.seat==="Avellanado")return s.cut(makeCompound(partes.filter((_,i)=>i%2===0))).cut(makeCompound(partes.filter((_,i)=>i%2===1)));
   return s.cut(partes.length>1?makeCompound(partes):partes[0]);
  });
 }
 return [{name:"Pieza nueva",shape:s}];
}
