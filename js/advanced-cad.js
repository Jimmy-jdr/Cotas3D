import {draw,makeBox,makeCylinder,sketchPolysides,sketchText} from "replicad";
import {thermalDims,thermalTabs} from "./advanced-designs.js";
import {tiras,tirasTapa,zonaTapa} from "./ventilacion.js";
import {cortaPared,cortaTapa,textoTapa} from "./ventilacion-cad.js";
const box=(x,y,z,w,d,h)=>makeBox([x,y,z],[x+w,y+d,z+h]);
const cylinder=(x,y,z,r,h)=>makeCylinder(r,h,[x,y,z]);
const part=(name,shape)=>({name,shape});
function profile(points,plane){
 const path=draw(points[0]);
 for(const point of points.slice(1))path.lineTo(point);
 return path.close().sketchOnPlane(plane);
}
function thermal(v){
 const t=v.wall,g=v.gap,{W,D,H,stand,divide,chamberEnd,boardX,boardY,sensorX,sensorY}=thermalDims(v);
 let base=box(0,0,0,W,D,H).cut(box(t,t,t,W-2*t,D-2*t,H));
 for(const x of [divide,divide+t+v.air]){
 base=base.fuse(box(x,t,t,t,D-2*t,H-t));
 }
 base=base.cut(box(divide-.2,D/2-v.pass/2,t,2*t+v.air+.4,v.pass,3.5));
 // Two short edge supports on each side leave the projecting pin rows accessible.
 for(const x of [boardX+6,boardX+v.boardL-10])for(const y of [boardY-1.2,boardY+v.boardW-1.5]){
 base=base.fuse(box(x,y,t,4,2.7,stand));
 const outer=y<boardY?boardY-1.2-g:boardY+v.boardW+g;
 base=base.fuse(box(x,outer,t,4,1.2,stand+1.6));
 }
 if(v.hold==="Pestañas"){
 const {profile:points,ys}=thermalTabs(v);
 for(const y of ys)base=base.fuse(profile(points,"XZ").extrude(v.tabW).translate(0,y+v.tabW,0));
 }
 // Slots in the floor allow mechanical retention of both modules with cable ties.
 if(v.hold==="Bridas")for(const y of [boardY-2.8,boardY+v.boardW+1.3]){
 base=base.cut(box(boardX+v.boardL*.5-2,y,-1,4,1.5,t+2));
 }
 for(const x of [sensorX-g-1.4,sensorX+v.sensorW+g]){
 base=base.fuse(box(x,sensorY,t,1.4,v.sensorL,2.4));
 base=base.cut(box(x+(x<sensorX?-2:1.65),D/2-2,-.1,1.5,4,t+.2));
 }
 const usbCenterY=D/2+v.usbY,usbCenterZ=t+stand+v.usbZ;
 base=base.cut(box(-1,usbCenterY-v.usbW/2,usbCenterZ-v.usbH/2,t+2,v.usbW,v.usbH));
 // Cold air enters low on the electronics side and exits high to the exterior.
 if(v.wallA){
 const x=boardX+v.boardL*.27+7;
 base=base.cut(cortaPared(tiras(14,5,2,2,v.wallA,0),x,t+4.3,-.5,t+.5)).cut(cortaPared(tiras(14,6,2,2,v.wallA,0),x,H-2*t-6,D-t-.5,D+.5));
 }else for(let i=0;i<4;i++){
 const x=boardX+v.boardL*.27+i*4;
 base=base.cut(box(x,-.5,t+1.8,2,t+1,5));
 base=base.cut(box(x,D-t-.5,H-2*t-9,2,t+1,6));
 }
 if(v.gland==="Pasacables")base=base.cut(makeCylinder(v.glandD/2,t+2,[divide-10,-1,H*.48],[0,1,0]));
 if(v.mount==="Orejetas")for(const y of [-3,D+3]){
 base=base.fuse(cylinder(W*.46,y,0,5.5,t)).cut(cylinder(W*.46,y,-1,2,t+2));
 }
 let top=box(0,0,0,W,D,t);
 const inset=t+g,coverZ=H-t-2, cw=divide-t-2*g,cd=D-2*inset;
 let inner=box(inset,inset,0,cw,cd,t);
 for(const y of [t,D-t-2])base=base.fuse(box(t,y,coverZ-1.5,divide-t,2,1.5));
 if(v.fasten==="M3 con insertos"){
 const R=v.pilotD/2+1.6,off=t+R-.4;
 for(const x of [off,W-off])for(const y of [off,D-off]){
 base=base.fuse(cylinder(x,y,t,R,H-t)).cut(cylinder(x,y,H-v.pilotL,v.pilotD/2,v.pilotL+1));
 top=top.cut(cylinder(x,y,-1,1.7,t+2));
 if(x<divide){const cutTo=off+R+g;inner=inner.cut(box(-1,y<D/2?-1:D-cutTo,-1,cutTo+1,cutTo+1,t+2));}
 }
 }else{
 const x=chamberEnd+(W-t-chamberEnd)/2;
 for(const front of [true,false]){
 // Both cantilevers print upward on the inverted lid. Reflect Y on assembly.
 const a=t+g,ys=front?y=>y:y=>D-y;
 const p=[[a,t],[a+1.4,t],[a+1.4,t+6.6],[a,t+6.6],[a-.85,t+5],[a-.85,t+4],[a,t+4]].map(([y,z])=>[ys(y),z]);
 top=top.fuse(profile(p,"YZ").extrude(6).translate(x-3,0,0));
 base=base.cut(box(x-3-g,front?-.2:D-t-.2,H-6.7-g,6+2*g,t+.4,3.2+2*g));
 }
 }
 // The independent inner cover is held down by the outer lid when assembled.
 for(const y of [inset+4,D-inset-6])inner=inner.fuse(box(divide-8,y,t,3,2,H-coverZ-t-g));
 const cx=sensorX+v.sensorW/2,cy=D/2,span=v.sensorL-3,b=v.opening,pitch=b+2;
 if(v.grille==="Texto")top=top.cut(textoTapa(v.vent_text,v.ventSize,zonaTapa("termica",v),chamberEnd+(v.sensorW+15)/2,cy,t));
 else if(v.grille==="Ranuras"&&v.ventA)top=top.cut(cortaTapa(tirasTapa("termica",v),cx,cy,t));
 else if(v.grille==="Ranuras"){
 const n=Math.max(1,Math.floor((v.sensorW+2)/pitch));
 for(let j=0;j<n;j++)top=top.cut(box(cx+(j-(n-1)/2)*pitch-b/2,cy-span/2,-1,b,span,t+2));
 }else{
 const nx=Math.max(1,Math.floor(v.sensorW/(pitch+.4))),ny=Math.max(1,Math.floor(span/(pitch+.4)));
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
 const x=cx+(i-(nx-1)/2)*(pitch+.4),y=cy+(j-(ny-1)/2)*(pitch+.4);
 const cut=v.grille==="Agujeros"?cylinder(x,y,-1,b/2,t+2):sketchPolysides(b/Math.sqrt(3),6).extrude(t+2).translate(x,y,-1);
 top=top.cut(cut);
 }
 }
 if(v.mark.trim()){
 // Engrave the outside face (at Z=0 during printing); mirror so it reads after flipping.
 const letters=sketchText(v.mark.trim(),{fontSize:4.3}).extrude(.72).mirror("XZ");
 const [x,y]=letters.boundingBox.center;
 top=top.cut(letters.translate(divide/2-x,D/2-y,-.12));
 }
 return [part("Base de dos cámaras",base),part("Tapa superior ventilada",top.translate(0,D+13,0)),part("Tapa interior ESP32",inner.translate(0,2*D+19,0))];
}
function screen(v){
 const r=v.dia/2,flat=r-8,inner=r-15.5,rodR=r-11.5,t=v.thick,skirt=v.skirt;
 const rods=[0,120,240].map(a=>[rodR*Math.cos(a*Math.PI/180),rodR*Math.sin(a*Math.PI/180)]);
 function dish(roof){
 // Axial section of the inverted dish. The flat portion rests on the bed.
 const outline=roof?[[0,0],[flat,0],[r,skirt],[r,skirt+t],[flat,t],[0,t]]:
 [[inner,0],[flat,0],[r,skirt],[r,skirt+t],[flat,t],[inner,t]];
 let shape=profile(outline,"XZ").revolve("Z");
 for(const [x,y] of rods)shape=shape.fuse(cylinder(x,y,t,3.4,v.spacing-t)).cut(cylinder(x,y,-1,v.rod/2,v.spacing+2));
 return shape;
 }
 let base=cylinder(0,0,0,flat,t);
 for(const [x,y] of rods)base=base.cut(cylinder(x,y,-1,v.rod/2,t+2));
 // Open cradle, strap slots and cable outlet for the bare DHT22.
 for(const x of [-9.3,7.9])base=base.fuse(box(x,-12.8,t,1.4,25.6,2.4));
 for(const x of [-11.5,10])base=base.cut(box(x,-2,-1,1.5,4,t+2));
 base=base.cut(cylinder(0,-16,-1,2.8,t+2));
 const stride=v.dia+4,n=v.count+2,cols=Math.ceil(Math.sqrt(n));
 const middle=dish(false),out=[part("Base del sensor",base)];
 for(let i=1;i<n;i++){
 const last=i===n-1,shape=last?dish(true):middle.clone();
 out.push(part(last?"Techo":"Plato "+i,shape.translate((i%cols)*stride,Math.floor(i/cols)*stride,0)));
 }
 middle.delete();return out;
}
function clip(v){
 const half=v.rail/2,edge=half+v.gap,t=2.8,seat=t+v.arm;
 const under=seat+v.lip+v.gap,tip=half-v.catch,thickness=v.spring;
 const outer=edge+thickness;
 let body=box(-outer,0,0,2*outer,t,v.width);
 for(const sign of [-1,1]){
 const points=[[edge,0],[outer,0],[outer,under+2],[edge+.4,under+2.6],[tip,under+.6],[tip,under],[edge,under]];
 body=body.fuse(profile(points.map(([x,y])=>[sign*x,y]),"XY").extrude(v.width));
 const pad=half-2.6;
 body=body.fuse(box(sign>0?pad-1.2:-pad-1.2,t,0,2.4,v.arm,v.width));
 }
 // Through-holes connect the back to the module, clear of the rail seats.
 for(const x of [-8,8])body=body.cut(makeCylinder(1.7,t+2,[x,-1,v.width/2],[0,1,0]));
 return [part("Clip TH 35",body)];
}
export function advancedCad(id,v){
 if(id==="termica")return thermal(v);
 if(id==="garita")return screen(v);
 if(id==="carril")return clip(v);
}
