import {makeBox,makeCylinder,makeCompound,sketchCircle,draw,drawRectangle,sketchText,getOC,Plane} from "replicad";
import {aberturas,bocas,caraDe,centros,enPieza,numeros,operacion,pestana,sobresale,titulo} from "./libre.js";
import {medidaTexto} from "./letras-caja.js";
import {prismasTexto,prismasTiras} from "./ventilacion-cad.js";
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
// Lo que se añade y lo que se quita con una operación. Cada forma mide justo lo que atraviesa: así no toca lo que
// haya al otro lado ni en la cara de al lado.
function formas(v,o){
 const c=caraDe(v,o),hondo=o.end==="Ciego"?o.depth:c.fondo;
 const cilindro=(r,x,y,z,alto)=>makeCylinder(r,alto,enPieza(c,x,y,z),c.n);
 const prisma=(dibujo,x,y,z,alto)=>dibujo.sketchOnPlane(new Plane(enPieza(c,x,y,z),c.u,c.n)).extrude(alto);
 const lista=centros(v,o);
 if(o.type==="Taladro"){
  const quita=[lista.map(([x,y])=>cilindro(o.d/2,x,y,-hondo,hondo))],h=(o.sink-o.d)/2;
  // Un cono de la altura z, con radio r, a la Z, con radio R.
  const conos=(r,z,R,Z)=>lista.map(([x,y])=>sketchCircle(r,{plane:new Plane(enPieza(c,x,y,z),c.u,c.n)}).loftWith(sketchCircle(R,{plane:new Plane(enPieza(c,x,y,Z),c.u,c.n)}),{ruled:true}));
  // El cono comparte cara con su taladro: se corta aparte.
  if(bocas(o))quita.push(conos(o.d/2,-h,o.sink/2,0));
  if(bocas(o)===2)quita.push(conos(o.sink/2,-hondo,o.d/2,h-hondo));
  return {quita};
 }
 if(o.type==="Rejilla"){
  const [[cx,cy]]=lista,plano=(x,y)=>new Plane(enPieza(c,cx+x,cy+y,-hondo),c.u,c.n);
  if(o.mesh==="Texto")return {quita:[[prismasTexto(o.text,o.size,plano,hondo)]]};
  if(o.ang&&o.dir==="A lo largo de Y"&&o.mesh==="Ranuras")return {quita:[[prismasTiras(aberturas(o).map(a=>a.p),plano,hondo)]]};
  return {quita:[aberturas(o).map(a=>a.r?cilindro(a.r,cx+a.x,cy+a.y,-hondo,hondo):prisma(drawRectangle(a.w,a.l),cx+a.x,cy+a.y,-hondo,hondo))]};
 }
 if(o.type==="Texto"){
  const {cx,cy}=medidaTexto(o.text,o.size),[[x,y]]=lista,fuera=sobresale(o);
  // El texto se centra moviendo su plano: con startX, replicad coloca mal las letras.
  const letras=[sketchText(o.text,{fontSize:o.size},{plane:new Plane(enPieza(c,x-cx,y-cy,fuera?0:-o.carve),c.u,c.n)}).extrude(o.carve)];
  return fuera?{pone:letras}:{quita:[letras]};
 }
 if(o.type==="Pestaña"){
  const {fuera:[dx,dy],perfil}=pestana(o),eje=[0,1,2].map(i=>c.u[i]*dx+c.v[i]*dy),lado=[0,1,2].map(i=>c.u[i]*dy-c.v[i]*dx);
  // El perfil se dibuja de canto y se estira a lo ancho.
  return {pone:lista.map(([x,y])=>perfil.slice(1).reduce((d,p)=>d.lineTo(p),draw(perfil[0])).close()
   .sketchOnPlane(new Plane(enPieza(c,x-dy*o.tw/2,y+dx*o.tw/2),eje,lado)).extrude(o.tw))};
 }
 if(o.type==="Saliente"){
  const pone=lista.map(([x,y])=>o.form==="Cilíndrico"?cilindro(o.d/2,x,y,0,o.rise):prisma(drawRectangle(o.w,o.l),x,y,0,o.rise));
  const baja=o.end==="Ciego"?o.depth:o.rise+c.fondo;
  return {pone,quita:o.bore==="Con taladro"?[lista.map(([x,y])=>cilindro(o.bd/2,x,y,o.rise-baja,baja))]:[]};
 }
 return {quita:[lista.map(([x,y])=>o.shape==="Redondeados"&&Math.abs(o.w-o.l)<1e-9?cilindro(o.w/2,x,y,-hondo,hondo):
  prisma(o.shape==="Rectos"?drawRectangle(o.w,o.l):ranura(o.w,o.l),x,y,-hondo,hondo))]};
}
const junta=lista=>lista.length>1?makeCompound(lista):lista[0];
function base(v){
 const h=v.height;
 if(v.base==="Cilindro")return makeCylinder(v.outer/2,h);
 if(v.base==="Hexágono"){
  // Dos lados quedan de frente, como «Lado 1» y «Lado 4» en la tabla de caras.
  const r=v.flat/Math.sqrt(3),m=v.flat/2;
  return draw([r,0]).lineTo([r/2,m]).lineTo([-r/2,m]).lineTo([-r,0]).lineTo([-r/2,-m]).lineTo([r/2,-m]).close().sketchOnPlane("XY").extrude(h);
 }
 if(v.base==="Perfil en L")return draw([0,0]).lineTo([v.width,0]).lineTo([v.width,h]).lineTo([v.width-v.wall,h]).lineTo([v.width-v.wall,v.wall]).lineTo([0,v.wall]).close()
  .sketchOnPlane(new Plane([0,0,0],[0,1,0],[1,0,0])).extrude(v.length);
 return makeBox([0,0,0],[v.length,v.width,h]);
}
export function libreCad(v){
 const h=v.height,abre=v.base==="Perfil en L";
 let s=base(v);
 const borde=(clave,nombre,filtro)=>{
  if(!v[clave]||v[clave]==="Sin borde")return;
  s=paso(nombre,()=>v[clave]==="Redondeo"?s.fillet(v[clave+"R"],filtro):s.chamfer(v[clave+"R"],filtro));
 };
 borde("inner","Ángulo interior",e=>e.inDirection("X").inBox([-1,v.width-v.wall-.01,v.wall-.01],[v.length+1,v.width-v.wall+.01,v.wall+.01]));
 if(abre)borde("corner","Puntas de las alas",e=>e.either([f=>f.inDirection("Z").inBox([-1,-.01,-1],[v.length+1,.01,h]),f=>f.inDirection("Y").inBox([-1,0,h-.01],[v.length+1,v.width+1,h+.01])]));
 else borde("corner","Esquinas",e=>e.inDirection("Z"));
 borde("top","Borde superior",e=>e.inPlane("XY",h));
 borde("bottom","Borde inferior",e=>e.inPlane("XY",0));
 if(v.base==="Caja abierta")s=paso("Hueco de la caja",()=>s.cut(makeBox([v.wall,v.wall,v.floor],[v.length-v.wall,v.width-v.wall,h])));
 for(const n of numeros(v)){
  const {pone,quita=[]}=formas(v,operacion(v,n));
  s=paso(titulo(v,n),()=>quita.reduce((r,lista)=>r.cut(junta(lista)),pone?s.fuse(junta(pone)):s));
 }
 return [{name:"Pieza nueva",shape:s}];
}
