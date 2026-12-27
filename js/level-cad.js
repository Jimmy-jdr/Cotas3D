import {gearInfo} from "./gear-info.js";
import {makeBox,makeCylinder,draw} from "replicad";
import {layout,firstPlacement} from "./catalog.js";
import {tirasTapa,zonaTapa} from "./ventilacion.js";
import {cortaTapa,textoTapa} from "./ventilacion-cad.js";
const box=(x,y,z,w,d,h)=>makeBox([x,y,z],[x+w,y+d,z+h]);
const cyl=(x,y,z,r,h)=>makeCylinder(r,h,[x,y,z]);
const part=(name,shape)=>({name,shape});
function prism(points,plane,depth){
 const pen=draw(points[0]);for(const p of points.slice(1))pen.lineTo(p);
 return pen.close().sketchOnPlane(plane).extrude(depth);
}
function tray(w,d,h,t){return box(0,0,0,w,d,h).cut(box(t,t,t,w-2*t,d-2*t,h))}
function slot(x,y,z,r,run,h){
 return box(x,y-r,z,run,2*r,h).fuse(cyl(x,y,z,r,h)).fuse(cyl(x+run,y,z,r,h));
}
function wheel(v,z){
 const m=v.module,alpha=+v.pressure*Math.PI/180,r=m*z/2,rb=r*Math.cos(alpha),tip=r+m,root=r-1.25*m;
 const start=Math.max(rb,root),polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
 const half=R=>{const t=Math.acos(Math.min(1,rb/R));return Math.PI/(2*z)-v.lash/(4*r)+Math.tan(alpha)-alpha-(Math.tan(t)-t)};
 const points=[];
 for(let i=0;i<z;i++){
 const a=2*Math.PI*i/z;
 points.push(polar(root,a-half(start)));
 for(let j=0;j<=6;j++){const R=start+(tip-start)*(j/6)**1.5;if(j||root<start)points.push(polar(R,a-half(R)))}
 points.push(polar(tip,a));
 for(let j=6;j>=0;j--){const R=start+(tip-start)*(j/6)**1.5;points.push(polar(R,a+half(R)))}
 if(root<start)points.push(polar(root,a+half(start)));
 points.push(polar(root,a+Math.PI/z));
 }
 let solid=prism(points,"XY",v.height),hole=cyl(0,0,-1,v.shaft/2,v.height+2);
 if(v.key==="Eje en D")hole=hole.cut(box(v.shaft/2-v.keyD,-v.shaft,-2,v.shaft,v.shaft*2,v.height+4));
 if(v.key==="Chavetero")hole=hole.fuse(box(0,-v.keyW/2,-1,v.shaft/2+v.keyD,v.keyW,v.height+2));
 return solid.cut(hole);
}
function caseParts(v,assembly){
 const t=v.wall,g=v.gap,w=assembly?.W??v.length,d=assembly?.D??v.width;
 const floorZ=t+(v.stand||0),h=assembly?floorZ+Math.max(...assembly.parts.map(p=>p.component.h))+v.headroom:v.height;
 let base=tray(w,d,h,t),lid=box(0,0,0,w,d,t);
 if(!assembly&&v.pcb==="Cuatro postes"){
 if(v.pitchX>w-2*t-5||v.pitchY>d-2*t-5||t+v.stand+3>=h)throw Error("Los cuatro postes no caben. Reduce su paso o aumenta las dimensiones de la caja.");
 for(const x of [(w-v.pitchX)/2,(w+v.pitchX)/2])for(const y of [(d-v.pitchY)/2,(d+v.pitchY)/2])base=base.fuse(cyl(x,y,t,v.pilot/2+1.2,v.stand)).cut(cyl(x,y,t,v.pilot/2,v.stand+.2));
 }
 if(!assembly&&v.window){if(v.window>=d-2*t||v.windowH>h-3*t)throw Error("La ventana debe conservar pared y fondo.");base=base.cut(box(-1,(d-v.window)/2,t+1,t+2,v.window,v.windowH))}
 for(const p of assembly?.parts||[]){
 const c=p.component;
 for(const [x,y] of p.holes){const r=v.pilot/2+1.3;base=base.fuse(cyl(x,y,t,r,v.stand)).cut(cyl(x,y,t,v.pilot/2,v.stand+.1))}
 if(c.port&&c.window!==false){
 const [x,y]=p.socket,pw=c.port+2*g,z=floorZ+c.portZ-g,ph=c.portH+2*g;
 const cut=p.turn%180===0?box(p.turn===0?-1:w-t-.2,y-pw/2,z,t+1.4,pw,ph):box(x-pw/2,p.turn===90?-1:d-t-.2,z,pw,t+1.4,ph);
 base=base.cut(cut);
 }}
 if(v.closure==="Labio"){
 const edge=t+g,sw=w-2*edge,sd=d-2*edge,lip=box(edge,edge,t,sw,sd,2).cut(box(edge+1.2,edge+1.2,t-.1,sw-2.4,sd-2.4,2.2));
 lid=lid.fuse(lip);
 }else if(v.closure==="Pestañas"){
 for(const left of [true,false]){
 const a=t+g,profile=[[a,t],[a+1.2,t],[a+1.2,t+7],[a,t+7],[a-.75,t+5],[a-.75,t+4],[a,t+4]].map(([x,z])=>[left?x:w-x,z]);
 lid=lid.fuse(prism(profile,"XZ",6).translate(0,d/2+3,0));
 base=base.cut(box(left?-.1:w-t-.1,d/2-3-g,h-6-g,t+.2,6+2*g,2.5+2*g));
 }}
 else{
 const dia=Number(v.screw.slice(1)),insert=v.insert==="Inserto térmico",pilot=insert?v.insertD:dia*.82,R=Math.max(pilot/2+1.5,3),offset=t+R-.4;
 for(const x of [offset,w-offset])for(const y of [offset,d-offset]){
 base=base.fuse(cyl(x,y,t,R,h-t)).cut(cyl(x,y,h-(insert?v.insertL:8),pilot/2,(insert?v.insertL:8)+1));
 lid=lid.cut(cyl(x,y,-1,(dia+.4)/2,t+2));
 }}
 if(v.vent==="Texto")lid=lid.cut(textoTapa(v.vent_text,v.ventSize,zonaTapa(assembly?"carcasa":"caja",v,w,d),w/2,d/2,t));
 if(v.vent==="Ranuras"&&v.ventA)lid=lid.cut(cortaTapa(tirasTapa("caja",v,d),w/2,d/2,t));
 else if(v.vent==="Ranuras")for(let x=w/2-4;x<=w/2+4;x+=4)lid=lid.cut(box(x-1,d*.35,-1,2,d*.3,t+2));
 if(v.mount==="Orejetas")for(const x of [-3,w+3])base=base.fuse(cyl(x,d/2,0,5,t)).cut(cyl(x,d/2,-1,2,t+2));
 if(v.mount==="Bocallaves")for(const x of [w*.3,w*.7])base=base.cut(cyl(x,d/2, -1,3,t+2).fuse(box(x-1.5,d/2,-1,3,5,t+2)).fuse(cyl(x,d/2+5,-1,1.5,t+2)));
 return [part("Base",base),part("Tapa",lid.translate(w+12,0,0))];
}
export function levelCad(id,v,placements){
 const t=v.wall,w=v.length,d=v.width,h=v.height,g=v.gap;
 if(id==="carcasa")return caseParts(v,layout(placements||[firstPlacement()],v.margin,t));
 if(id==="caja")return caseParts(v);
 if(id==="organizador"){let a=tray(w,d,h,t);for(let i=1;i<v.cols;i++)a=a.fuse(box(i*w/v.cols-t/2,t,t,t,d-2*t,h-t));for(let i=1;i<v.rows;i++)a=a.fuse(box(t,i*d/v.rows-t/2,t,w-2*t,t,h-t));return [part("Organizador",a)]}
 if(id==="corredera"){
 let a=tray(w,d,h,t).cut(box(-1,t/2,h-2*t-g,t+2,d-t,2*t+g+.1));
 for(const y of [t/2,d-t])a=a.cut(box(-.1,y,h-2*t-g,w-t+.1,t/2+.05,t+2*g));
 return [part("Caja con guías",a),part("Tapa deslizante",box(w+6,0,0,w-t-g,d-t-2*g,t))];
 }
 if(id==="escuadra"){
 let a=box(0,0,0,w,d,t).fuse(box(0,0,0,t,d,h));
 a=a.fuse(prism([[t,t],[w*.65,t],[t,h*.85]],"XZ",t).translate(0,d/2+t/2,0));
 for(const y of [d*.23,d*.77]){a=a.cut(slot(w*.35,y,-1,v.slot/2,w*.34,t+2));a=a.cut(makeCylinder(v.slot/2,t+2,[-1,y,h*.7],[1,0,0]))}return [part("Soporte L",a)];
 }
 if(id==="abrazadera"){const R=v.tube/2+g,opening=R*1.1;
 let a=cyl(0,0,0,R+t,v.width).cut(cyl(0,0,-1,R,v.width+2)).cut(box(-opening/2,0,-1,opening,R+t+1,v.width+2));
 return [part("Abrazadera abierta",a)];}
 if(id==="bisagra"){const r=v.pin/2,R=r+g+t,cap=t,free=h-2*(cap+g);
 let fixed=cyl(0,0,0,R,cap).fuse(cyl(0,0,0,r,h)).fuse(cyl(0,0,h-cap,R,cap));
 fixed=fixed.fuse(box(-R-v.leaf,-t/2,0,v.leaf+.4,t,h)).fuse(box(-R,-t/2,0,R,t,cap)).fuse(box(-R,-t/2,h-cap,R,t,cap));
 let rotating=cyl(0,0,cap+g,R,free).cut(cyl(0,0,cap+g-.1,r+g,free+.2));
 rotating=rotating.fuse(box(R-.4,-t/2,cap+g,1+g,t,free)).fuse(box(R+g,-t/2,0,v.leaf,t,h));
 // Keep the stationary spine clear of the rotating sleeve.
 fixed=fixed.cut(box(-R-g,-t,cap+.01,.41+g,2*t,free+2*g-.02));
 return [part("Hoja con eje",fixed),part("Hoja móvil",rotating)];
 }
 if(id==="engranaje"){const info=gearInfo(v);
 if(Math.min(v.teeth,v.mate)<info.minTeeth)throw Error("Dentado estándar sin corrección: usa al menos "+info.minTeeth+" dientes a este ángulo.");
 if(v.shaft/2+(v.key==="Chavetero"?v.keyD:0)+1>=v.module*(Math.min(v.teeth,v.mate)/2-1.25)||v.key==="Eje en D"&&v.keyD>=v.shaft/2)throw Error("El alojamiento deja poco material en el núcleo.");
 return [part("Piñón",wheel(v,v.teeth)),part("Rueda",wheel(v,v.mate).translate(info.distance+2*v.module+5,0,0))];
 }
}
