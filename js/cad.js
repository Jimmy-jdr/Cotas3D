import {advancedCad} from "./advanced-cad.js";
import {levelCad} from "./level-cad.js";
import {libreCad} from "./libre-cad.js";
import {draw,makeCylinder, makeBox, sketchCircle, sketchPolysides, sketchText} from "replicad";
const cylinder=(r,h,x=0,y=0,z=0)=>makeCylinder(r,h,[x,y,z]);
function lettering(text,size,thickness){return sketchText(text,{fontSize:size}).extrude(thickness)}
function centeredText(text,size,h,x,y,z){
 const shape=lettering(text,size,h), center=shape.boundingBox.center;
 return shape.translate(x-center[0],y-center[1],z);
}
export function generate(id,v,placements){
 if(id==="libre")return libreCad(v);
 const advanced=advancedCad(id,v) || levelCad(id,v,placements);if(advanced)return advanced;
 const h=v.height, named=(name,shape)=>[{name,shape}];
 if(["arandela","casquillo","hex"].includes(id)){
 const blank=id==="hex"?sketchPolysides(v.flat/Math.sqrt(3),6).extrude(h):cylinder(v.outer/2,h);
 return named(id,blank.cut(cylinder(v.bore/2,h+2,0,0,-1)));
 }
 if(id==="viga")return named("Probeta rectangular",makeBox([0,0,0],[v.length,v.width,h]));
 if(id==="placa"){
 const w=v.cols*v.pitch,d=v.rows*v.pitch;
 let plate=makeBox([0,0,0],[w,d,h]);
 const depth=(v.sink-v.bore)/2;
 for(let i=0;i<v.cols;i++)for(let j=0;j<v.rows;j++){
 const x=(i+.5)*v.pitch,y=(j+.5)*v.pitch;
 plate=plate.cut(cylinder(v.bore/2,h+2,x,y,-1));
 if(depth>0){
 const base=sketchCircle(v.bore/2,{origin:[x,y,h-depth]});
 const top=sketchCircle(v.sink/2,{origin:[x,y,h]});
 plate=plate.cut(base.loftWith(top,{ruled:true}));
 }}
 return named("Placa",plate);
 }
 if(id==="llavero"){
 const letters=lettering(v.text,v.font,v.depth), box=letters.boundingBox;
 const [[xmin,ymin],[xmax,ymax]]=box.bounds;
 const w=xmax-xmin+14,d=Math.max(12,ymax-ymin+6);
 const base=makeBox([0,0,0],[w,d,h]).cut(cylinder(2,h+2,4,d/2,-1));
 const relief=v.mode==="Relieve";
 const positioned=letters.translate(10-xmin,(d-ymax+ymin)/2-ymin,relief?h:h-v.depth);
 return named("Identificador",relief?base.fuse(positioned):base.cut(positioned));
 }
 if(id==="puente"){
 const run=h*Math.tan(v.angle*Math.PI/180),end=8+v.span;
 const outer=draw([0,0]).lineTo([end,0]).lineTo([end,h+4]).lineTo([-run,h+4]).lineTo([-run,h+2]).lineTo([0,2]).close().sketchOnPlane("XZ").extrude(10);
 const opening=makeBox([4,-11,2],[4+v.span,1,h+2]);
 return named("Testigo puente y voladizo",outer.cut(opening));
 }
 if(id==="calibre"){
 let plate=makeBox([0,0,0],[62,25,h]);
 for(let i=0;i<10;i++){
 const gap=(i+1)*.05,x=7+(i%5)*12,y=7+Math.floor(i/5)*12;
 plate=plate.cut(cylinder((5+gap)/2,h+2,x,y,-1));
 plate=plate.fuse(centeredText(gap.toFixed(2),2.9,.4,x,y-4.6,h));
 }
 return [{name:"Galga diametral",shape:plate},{name:"Pasador 5 mm",shape:cylinder(2.5,h+7,69,12)}];
 }
 throw Error("Plantilla desconocida.");
}
