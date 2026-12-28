import {thermalDims,thermalTabs} from "./advanced-designs.js";
import {firstPlacement,layout} from "./catalog.js";
import {gearInfo} from "./gear-info.js";
import {medidaTexto} from "./letras-caja.js";
import {aberturas,bocas,caraDe,centros,contornos,enPieza,numeros,operacion,pestana,siluetas,sobresale} from "./libre.js";
import {tirasTapa} from "./ventilacion.js";
// Qué mide cada cota, en las coordenadas del modelo y sin DOM. Cada marca es de un cuerpo de la pieza:
//  {cuerpo,linea:[a,b]}    lo que mide la cota, de un punto a otro
//  {cuerpo,contorno:[…]}   la zona o la forma que cambia
// Una cota que no se puede ver en la pieza da {motivo}, para decirlo en vez de no hacer nada.
const L=(a,b,cuerpo=0)=>({cuerpo,linea:[a,b]}),Z=(puntos,cuerpo=0)=>({cuerpo,contorno:puntos});
const no=motivo=>({motivo});
const TAU=2*Math.PI,mas=(p,q)=>p.map((x,i)=>x+q[i]);
// Circunferencia de radio r alrededor de c, en el plano de los ejes i y j.
const aro=(c,r,cuerpo=0,i=0,j=1)=>Z(Array.from({length:48},(_,k)=>{const p=[...c];p[i]+=r*Math.cos(TAU*k/48);p[j]+=r*Math.sin(TAU*k/48);return p}),cuerpo);
const cuadro=(x,y,z,w,d,cuerpo=0)=>Z([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],cuerpo);
// Diámetro: la línea que mide y el borde del agujero o del eje.
const redondo=(c,r,cuerpo=0)=>[L([c[0]-r,c[1],c[2]],[c[0]+r,c[1],c[2]],cuerpo),aro(c,r,cuerpo)];
const alto=(x,y,h,cuerpo=0,z=0)=>L([x,y,z],[x,y,z+h],cuerpo);
const tres=v=>({length:()=>L([0,0,0],[v.length,0,0]),width:()=>L([v.length,0,0],[v.length,v.width,0]),height:()=>alto(v.length,0,v.height)});
// Ángulo: la dirección de partida y la girada.
const angulo=(c,a,l,cuerpo=0,j=1)=>{const g=a*Math.PI/180,p=[...c],q=[...c];p[j]+=l;q[0]+=l*Math.sin(g);q[j]+=l*Math.cos(g);return [L(c,p,cuerpo),L(c,q,cuerpo)]};
const NADA="Con esta opción no se añade nada que señalar.";

// Letras de una tapa, que se imprime boca abajo: el renglón va a lo largo del lado mayor de la zona.
const zonaTexto=(texto,tamano,x,y,z,largaEnY,cuerpo)=>{const m=medidaTexto(texto,tamano),[w,l]=largaEnY?[m.l,m.w]:[m.w,m.l];return cuadro(x-w/2,y-l/2,z,w,l,cuerpo)};

function cierre(v,w,d,h){
 // La tapa está al lado de la base, a 12 mm.
 const t=v.wall,g=v.gap,X=w+12,dia=Number(v.screw.slice(1)),calor=v.insert==="Inserto térmico",piloto=calor?v.insertD:dia*.82,hondo=calor?v.insertL:8,o=t+Math.max(piloto/2+1.5,3)-.4;
 const esquinas=[[o,o],[w-o,o],[w-o,d-o],[o,d-o]],tornillos=()=>esquinas.map(([x,y])=>aro([x,y,h],piloto/2));
 const texto=()=>{const larga=d-2*(t+g+2.2)>w-2*(t+g+2.2);return zonaTexto(v.vent_text,v.ventSize,X+w/2,d/2,t,larga,1)},zona=()=>cuadro(X+w/2-5,d*.35,t,10,d*.3,1);
 return {
  closure:()=>v.closure==="Labio"?cuadro(X+t+g,t+g,t+2,w-2*(t+g),d-2*(t+g),1):v.closure==="Pestañas"?[t+g,w-t-g-1.2].map(x=>cuadro(X+x,d/2-3,t+7,1.2,6,1)):tornillos(),
  screw:tornillos,insert:tornillos,
  insertD:()=>[...redondo([o,o,h],piloto/2)],insertL:()=>L([o-piloto/2,o,h-hondo],[o-piloto/2,o,h]),
  vent:()=>v.vent==="Texto"?texto():v.vent==="Ranuras"?zona():no("La tapa queda sin ventilación."),
  ventA:()=>angulo([X+w/2,d/2,t],v.ventA,d*.15,1),vent_text:texto,ventSize:texto,
  mount:()=>v.mount==="Orejetas"?[-3,w+3].map(x=>aro([x,d/2,t],5)):v.mount==="Bocallaves"?[w*.3,w*.7].map(x=>cuadro(x-3,d/2-3,0,6,9.5)):no(NADA),
  gap:()=>v.closure==="Tornillos"?no("Con tornillos, la holgura no cambia la pieza."):L([X+t,d/2,t+1],[X+t+g,d/2,t+1],1)
 };
}
const PLANTILLAS={
 casquillo:v=>({outer:()=>redondo([0,0,v.height],v.outer/2),bore:()=>redondo([0,0,v.height],v.bore/2),height:()=>alto(v.outer/2,0,v.height)}),
 hex:v=>({flat:()=>L([-v.flat/2,0,v.height],[v.flat/2,0,v.height]),bore:()=>redondo([0,0,v.height],v.bore/2),height:()=>alto(v.flat/2,0,v.height)}),
 placa:v=>{
  const c=(i,j,z)=>[(i+.5)*v.pitch,(j+.5)*v.pitch,z],n=k=>Array.from({length:k},(_,i)=>i),h=v.height,asiento=h-(v.sink-v.bore)/2;
  return {cols:()=>n(v.cols).map(i=>aro(c(i,0,h),v.sink/2)),rows:()=>n(v.rows).map(j=>aro(c(0,j,h),v.sink/2)),
   pitch:()=>v.cols>1?L(c(0,0,h),c(1,0,h)):v.rows>1?L(c(0,0,h),c(0,1,h)):L([0,0,h],[v.pitch,0,h]),
   bore:()=>redondo(c(0,0,asiento),v.bore/2),sink:()=>redondo(c(0,0,h),v.sink/2),height:()=>alto(v.cols*v.pitch,0,h)};
 },
 llavero:v=>{
  const m=medidaTexto(v.text,v.font),d=Math.max(12,m.l+6),h=v.height,relieve=v.mode==="Relieve",zona=()=>cuadro(10,(d-m.l)/2,relieve?h+v.depth:h,m.w,m.l);
  return {text:zona,mode:zona,font:zona,height:()=>alto(m.w+14,0,h),depth:()=>[alto(10,(d-m.l)/2,v.depth,0,relieve?h:h-v.depth),zona()]};
 },
 viga:tres,
 puente:v=>{const x=v.height*Math.tan(v.angle*Math.PI/180),y=-10;
  return {span:()=>L([4,y,v.height+2],[4+v.span,y,v.height+2]),height:()=>alto(4,y,v.height,0,2),angle:()=>[L([0,y,2],[0,y,v.height+2]),L([0,y,2],[-x,y,v.height+2])]}},
 escuadra:v=>{const x=v.length*.52,y=v.width*.23,r=v.slot/2;
  return {...tres(v),height:()=>alto(0,0,v.height),wall:()=>alto(v.length,0,v.wall),slot:()=>[L([x,y-r,v.wall],[x,y+r,v.wall]),cuadro(v.length*.35-r,y-r,v.wall,v.length*.34+v.slot,v.slot)]}},
 abrazadera:v=>{const h=v.width,r=v.tube/2,R=r+v.gap;
  return {tube:()=>redondo([0,0,h],r),width:()=>alto(R+v.wall,0,h),gap:()=>L([0,-r,h],[0,-R,h]),wall:()=>L([0,-R,h],[0,-R-v.wall,h])}},
 organizador:v=>{const t=v.wall,celdas=(n,l)=>Array.from({length:n},(_,i)=>[i?i*l/n+t/2:t,i+1<n?(i+1)*l/n-t/2:l-t]);
  const X=celdas(v.cols,v.length),Y=celdas(v.rows,v.width),h=v.height,c=([a,b],[p,q])=>cuadro(a,p,h,b-a,q-p);
  return {...tres(v),wall:()=>L([0,0,h],[t,0,h]),cols:()=>X.map(x=>c(x,Y[0])),rows:()=>Y.map(y=>c(X[0],y))}},
 corredera:v=>({...tres(v),wall:()=>L([v.length-v.wall,0,v.height],[v.length,0,v.height]),gap:()=>L([0,v.wall/2,v.height-1.5*v.wall],[0,v.wall/2+v.gap,v.height-1.5*v.wall])}),
 caja:v=>{
  const {length:w,width:d,height:h,wall:t}=v,X=[(w-v.pitchX)/2,(w+v.pitchX)/2],Y=[(d-v.pitchY)/2,(d+v.pitchY)/2],z=t+v.stand,a=(d-v.window)/2;
  const hueco=()=>Z([[0,a,t+1],[0,a+v.window,t+1],[0,a+v.window,t+1+v.windowH],[0,a,t+1+v.windowH]]);
  return {...tres(v),wall:()=>L([w-t,0,h],[w,0,h]),...cierre(v,w,d,h),
   pcb:()=>v.pcb==="Cuatro postes"?X.flatMap(x=>Y.map(y=>aro([x,y,z],v.pilot/2+1.2))):no(NADA),pitchX:()=>L([X[0],Y[0],z],[X[1],Y[0],z]),pitchY:()=>L([X[0],Y[0],z],[X[0],Y[1],z]),
   stand:()=>alto(X[0]-v.pilot/2-1.2,Y[0],v.stand,0,t),pilot:()=>redondo([X[0],Y[0],z],v.pilot/2),
   window:()=>v.window?[L([0,a,t+1+v.windowH],[0,a+v.window,t+1+v.windowH]),hueco()]:no("Con 0 la caja no lleva ventana."),windowH:()=>[alto(0,a,v.windowH,0,t+1),hueco()]};
 },
 carcasa:(v,placements)=>{
  const t=v.wall,{W,D,parts}=layout(placements||[firstPlacement()],v.margin,t),apoyo=t+v.stand,p=parts.reduce((a,b)=>b.component.h>a.component.h?b:a),h=apoyo+p.component.h+v.headroom,q=parts.find(x=>x.holes.length);
  const c=cierre(v,W,D,h),puerto=parts.find(x=>x.component.port&&x.component.window!==false),izquierda=parts.reduce((a,b)=>b.x<a.x?b:a);
  // La holgura también agranda las ventanas de los conectores.
  const ventana=()=>{const k=puerto.component,[x,y]=puerto.socket,z=apoyo+k.portZ,fuera={0:[0,y],90:[x,0],180:[W,y],270:[x,D]}[puerto.turn];return L([...fuera,z-v.gap],[...fuera,z])};
  return {...c,wall:()=>L([W-t,0,h],[W,0,h]),gap:()=>v.closure!=="Tornillos"?c.gap():(puerto?ventana():no("Sin ventanas para conectores y con tornillos, la holgura no cambia la pieza.")),
   margin:()=>L([t,izquierda.y+izquierda.d/2,apoyo],[t+v.margin,izquierda.y+izquierda.d/2,apoyo]),stand:()=>q?alto(...q.holes[0],v.stand,0,t):alto(p.x+p.w/2,p.y+p.d/2,v.stand,0,t),
   pilot:()=>q?redondo([...q.holes[0],apoyo],v.pilot/2):no("Este componente no tiene centros de montaje y la carcasa no lleva postes."),
   headroom:()=>alto(p.x+p.w/2,p.y+p.d/2,v.headroom,0,apoyo+p.component.h)};
 },
 bisagra:v=>{const r=v.pin/2,R=r+v.gap+v.wall,h=v.height;
  return {height:()=>alto(0,-R,h),leaf:()=>L([-R-v.leaf,0,h],[-R,0,h]),pin:()=>redondo([0,0,h],r),wall:()=>L([-R-v.leaf,-v.wall/2,h],[-R-v.leaf,v.wall/2,h]),gap:()=>L([0,-r,h/2],[0,-r-v.gap,h/2])}},
 engranaje:v=>{
  const m=v.module,h=v.height,r=m*v.teeth/2,X=gearInfo(v).distance+2*m+5,e=v.shaft/2,k=v.keyW/2,eje=()=>v.key==="Chavetero"?Z([[0,-k,h],[e+v.keyD,-k,h],[e+v.keyD,k,h],[0,k,h]]):L([e-v.keyD,-Math.sqrt(e*e-(e-v.keyD)**2),h],[e-v.keyD,Math.sqrt(e*e-(e-v.keyD)**2),h]);
  return {module:()=>L([r,0,h],[r+m,0,h]),teeth:()=>aro([0,0,h],r+m),mate:()=>aro([X,0,h],m*(v.mate/2+1),1),pressure:()=>angulo([r,0,h],Number(v.pressure),4*m),
   lash:()=>no("El juego adelgaza un poco todos los dientes. Es demasiado pequeño para verlo aquí."),height:()=>alto(r+m,0,h),shaft:()=>[L([0,-e,h],[0,e,h]),aro([0,0,h],e)],
   key:()=>v.key==="Circular"?aro([0,0,h],e):[aro([0,0,h],e),eje()],keyW:()=>L([e+v.keyD,-k,h],[e+v.keyD,k,h]),keyD:()=>v.key==="Chavetero"?L([e,0,h],[e+v.keyD,0,h]):L([e-v.keyD,0,h],[e,0,h])};
 },
 termica:v=>{
  const t=v.wall,g=v.gap,{W,D,H,stand,divide,chamberEnd,boardX:x,boardY:y,sensorX,sensorY}=thermalDims(v),z=t+stand,tapa=D+13,tab=thermalTabs(v),borde=x+v.boardL,punta=z+v.boardT+.1+v.tabHook;
  const uy=D/2+v.usbY,uz=z+v.usbZ,usb=()=>Z([[0,uy-v.usbW/2,uz-v.usbH/2],[0,uy+v.usbW/2,uz-v.usbH/2],[0,uy+v.usbW/2,uz+v.usbH/2],[0,uy-v.usbW/2,uz+v.usbH/2]]);
  const cx=sensorX+v.sensorW/2,cy=tapa+D/2,o=t+v.pilotD/2+1.6-.4,esquinas=[[o,o],[W-o,o],[W-o,D-o],[o,D-o]],zx=chamberEnd+(W-t-chamberEnd)/2;
  // Texto y ranuras de la tapa superior, que está al lado de la base.
  const texto=()=>{const b=v.fasten==="A presión"?t+g+2.4:t+v.pilotD+3.8;return zonaTexto(v.vent_text,v.ventSize,chamberEnd+(v.sensorW+15)/2,cy,t,D-2*b>v.sensorW+13,1)};
  const rejilla=()=>v.grille==="Texto"?texto():cuadro(sensorX,cy-(v.sensorL-3)/2,t,v.sensorW,v.sensorL-3,1),b=v.opening;
  const abertura=()=>{
   if(v.grille==="Ranuras"&&v.ventA){const p=tirasTapa("termica",v),q=p[p.length>>1],a=v.ventA*Math.PI/180,m=q.reduce((s,r)=>mas(s,[r[0]/q.length,r[1]/q.length]),[0,0]);
    return L([cx+m[0]-b/2*Math.cos(a),cy+m[1]+b/2*Math.sin(a),t],[cx+m[0]+b/2*Math.cos(a),cy+m[1]-b/2*Math.sin(a),t],1)}
   if(v.grille==="Ranuras"){const n=Math.max(1,Math.floor((v.sensorW+2)/(b+2))),c=cx-(n-1)/2*(b+2);return L([c-b/2,cy,t],[c+b/2,cy,t],1)}
   const nx=Math.max(1,Math.floor(v.sensorW/(b+2.4))),ny=Math.max(1,Math.floor((v.sensorL-3)/(b+2.4))),c=[cx-(nx-1)/2*(b+2.4),cy-(ny-1)/2*(b+2.4),t];
   return v.grille==="Agujeros"?redondo(c,b/2,1):L([c[0]-b/2,c[1],t],[c[0]+b/2,c[1],t],1);
  };
  const pestanas=()=>tab.ys.map(q=>cuadro(borde+g,q,punta,v.tabT,v.tabW)),m=v.mark.trim(),marca=m&&medidaTexto(m,4.3);
  return {
   boxH:()=>alto(W,0,H),boardL:()=>L([x,y,z],[borde,y,z]),boardW:()=>L([borde,y,z],[borde,y+v.boardW,z]),boardH:()=>alto(borde,y,v.boardH,0,z),stand:()=>alto(x+6,y-1.2,stand,0,t),
   hold:()=>v.hold==="Pestañas"?pestanas():[y-2.8,y+v.boardW+1.3].map(q=>cuadro(x+v.boardL*.5-2,q,t,4,1.5)),
   boardT:()=>alto(borde,y,v.boardT,0,z),tabW:()=>L([borde+g,tab.ys[0],punta],[borde+g,tab.ys[0]+v.tabW,punta]),tabT:()=>L([borde+g,tab.ys[0],t+2],[borde+g+v.tabT,tab.ys[0],t+2]),
   tabHook:()=>L([borde-v.tabHook,tab.ys[0],punta],[borde,tab.ys[0],punta]),
   sensorL:()=>L([sensorX,sensorY,t],[sensorX,sensorY+v.sensorL,t]),sensorW:()=>L([sensorX,sensorY,t],[sensorX+v.sensorW,sensorY,t]),sensorH:()=>alto(sensorX,sensorY,v.sensorH,0,t),
   wall:()=>L([W-t,0,H],[W,0,H]),gap:()=>L([t,D/2,z],[t+g,D/2,z]),air:()=>L([divide+t,D*.3,H-t],[divide+t+v.air,D*.3,H-t]),pass:()=>L([divide,D/2-v.pass/2,t],[divide,D/2+v.pass/2,t]),
   usbW:()=>[L([0,uy-v.usbW/2,uz+v.usbH/2],[0,uy+v.usbW/2,uz+v.usbH/2]),usb()],usbH:()=>[alto(0,uy-v.usbW/2,v.usbH,0,uz-v.usbH/2),usb()],usbZ:()=>[alto(0,uy,v.usbZ,0,z),usb()],
   usbY:()=>v.usbY?[L([0,D/2,uz],[0,uy,uz]),usb()]:usb(),
   gland:()=>v.gland==="Pasacables"?aro([divide-10,0,H*.48],v.glandD/2,0,0,2):no(NADA),glandD:()=>[L([divide-10-v.glandD/2,0,H*.48],[divide-10+v.glandD/2,0,H*.48]),aro([divide-10,0,H*.48],v.glandD/2,0,0,2)],
   grille:rejilla,opening:abertura,ventA:()=>angulo([cx,cy,t],v.ventA,(v.sensorL-3)/2,1),vent_text:texto,ventSize:texto,
   wallA:()=>angulo([x+v.boardL*.27+7,0,t+1.8],v.wallA,5,0,2),
   fasten:()=>v.fasten==="M3 con insertos"?esquinas.map(([a,b])=>aro([a,b,H],v.pilotD/2)):[t+g,D-t-g-1.4].map(q=>cuadro(zx-3,tapa+q,t+6.6,6,1.4,1)),
   pilotD:()=>redondo([o,o,H],v.pilotD/2),pilotL:()=>L([o-v.pilotD/2,o,H-v.pilotL],[o-v.pilotD/2,o,H]),
   mount:()=>v.mount==="Orejetas"?[-3,D+3].map(q=>aro([W*.46,q,t],5.5)):no(NADA),
   mark:()=>m?cuadro(divide/2-marca.w/2,cy-marca.l/2,0,marca.w,marca.l,1):no("Sin texto, la tapa queda lisa.")};
 },
 garita:v=>{
  const n=v.count+2,cols=Math.ceil(Math.sqrt(n)),paso=v.dia+4,c=i=>[i%cols*paso,Math.floor(i/cols)*paso],r=v.dia/2,[X,Y]=c(1),e=X+r-11.5;
  return {dia:()=>redondo([X,Y,v.skirt+v.thick],r,1),count:()=>Array.from({length:v.count},(_,i)=>aro([...c(i+1),v.skirt+v.thick],r,i+1)),
   spacing:()=>alto(e+3.4,Y,v.spacing,1),skirt:()=>alto(X+r,Y,v.skirt,1),thick:()=>alto(X+r,Y,v.thick,1,v.skirt),rod:()=>redondo([e,Y,v.spacing],v.rod/2,1)};
 },
 carril:v=>{const m=v.rail/2,z=v.width,a=2.8+v.arm,u=a+v.lip+v.gap,e=m+v.gap;
  return {rail:()=>L([-m,a,z],[m,a,z]),lip:()=>L([e,a,z],[e,a+v.lip,z]),gap:()=>L([m,a,z],[e,a,z]),arm:()=>L([m-2.6,2.8,z],[m-2.6,a,z]),spring:()=>L([e,a,z],[e+v.spring,a,z]),catch:()=>L([m-v.catch,u,z],[m,u,z]),width:()=>alto(e+v.spring,0,z)}},
 calibre:v=>({height:()=>alto(62,0,v.height)})
};
PLANTILLAS.arandela=PLANTILLAS.casquillo;

// «Pieza nueva»: la base, los bordes y cada operación.
function deLibre(v,id){
 const op=/^op(\d+)_(.+)$/.exec(id);
 if(op)return deOperacion(v,Number(op[1]),op[2]);
 const h=v.height,rect=z=>v.base==="Cilindro"?aro([0,0,z],v.outer/2):v.base==="Hexágono"?Z([0,1,2,3,4,5].map(k=>[v.flat/Math.sqrt(3)*Math.cos(k*Math.PI/3),v.flat/Math.sqrt(3)*Math.sin(k*Math.PI/3),z])):cuadro(0,0,z,v.length,v.width);
 const lado=v.base==="Cilindro"?[v.outer/2,0]:v.base==="Hexágono"?[v.flat/Math.sqrt(3),0]:[v.length,v.width/2],L4=v.base==="Perfil en L";
 const esquinas=[[0,0],[v.length,0],[v.length,v.width],[0,v.width]];
 return {
  base:()=>rect(0),length:()=>L([0,0,0],[v.length,0,0]),width:()=>L([v.length,0,0],[v.length,v.width,0]),outer:()=>redondo([0,0,h],v.outer/2),flat:()=>L([0,-v.flat/2,h],[0,v.flat/2,h]),
  height:()=>L4?alto(v.length,v.width,h):alto(...lado,h),wall:()=>L4?alto(v.length,0,v.wall):L([v.length-v.wall,0,h],[v.length,0,h]),floor:()=>alto(v.length/2,v.width/2,v.floor),
  inner:()=>L([0,v.width-v.wall,v.wall],[v.length,v.width-v.wall,v.wall]),innerR:()=>[L([0,v.width-v.wall,v.wall],[0,v.width-v.wall-v.innerR,v.wall]),L([0,v.width-v.wall,v.wall],[0,v.width-v.wall,v.wall+v.innerR])],
  top:()=>rect(h),topR:()=>[alto(...lado,v.topR,0,h-v.topR),rect(h)],bottom:()=>rect(0),bottomR:()=>[alto(...lado,v.bottomR),rect(0)],
  corner:()=>L4?[0,v.length].flatMap(x=>[alto(x,0,v.wall),L([x,v.width-v.wall,h],[x,v.width,h])]):esquinas.map(([x,y])=>alto(x,y,h)),
  cornerR:()=>L4?[0,v.length].map(x=>L([x,0,v.wall],[x?x-v.cornerR:v.cornerR,0,v.wall])):esquinas.map(([x,y])=>L([x,y,h],[x?x-v.cornerR:v.cornerR,y,h]))
 }[id]?.();
}
function deOperacion(v,n,k){
 if(!numeros(v).includes(n))return null;
 const o=operacion(v,n),c=caraDe(v,o),zona=contornos(v,n).map(p=>Z(p)),[x,y]=centros(v,o)[0],[s]=siluetas(v,o),w=(s.w??2*s.r)/2,l=(s.l??2*s.r)/2,P=(a,b,q=0)=>enPieza(c,a,b,q),con=(...m)=>[...m,...zona];
 const encima=o.type==="Saliente"?o.rise:0,cx=s.x,cy=s.y;
 // Desde dónde se mide la posición: el borde de la cara o el centro de la pieza.
 const cero=o.place==="Desde el centro"?[0,0]:c.rect?[c.rect[0],c.rect[1]]:[0,0];
 const boca=bocas(o)?-(o.sink-o.d)/2:encima,radio=o.type==="Taladro"?o.d/2:o.bd!==undefined&&o.bore==="Con taladro"?o.bd/2:w;
 const lineas={
  d:()=>L(P(cx-o.d/2,cy,boca),P(cx+o.d/2,cy,boca)),sink:()=>[0,-c.fondo].slice(0,bocas(o)).map(z=>L(P(cx-o.sink/2,cy,z),P(cx+o.sink/2,cy,z))),bd:()=>L(P(cx-o.bd/2,cy,encima),P(cx+o.bd/2,cy,encima)),
  w:()=>L(P(cx-o.w/2,cy-l,encima),P(cx+o.w/2,cy-l,encima)),l:()=>L(P(cx+w,cy-o.l/2,encima),P(cx+w,cy+o.l/2,encima)),
  depth:()=>o.end==="Ciego"?L(P(cx-radio,cy,encima),P(cx-radio,cy,encima-o.depth)):null,rise:()=>L(P(cx+w,cy),P(cx+w,cy,o.rise)),carve:()=>L(P(cx-w,cy-l),P(cx-w,cy-l,sobresale(o)?o.carve:-o.carve)),
  x:()=>o.x?L(P(cero[0],y),P(cero[0]+o.x,y)):null,y:()=>o.y?L(P(x,cero[1]),P(x,cero[1]+o.y)):null,
  px:()=>o.cols>1?L(P(x,y),P(x+o.px,y)):null,py:()=>o.rows>1?L(P(x,y),P(x,y+o.py)):null,
  margin:()=>o.place==="En las esquinas"?[L(P(c.rect[0],y),P(c.rect[0]+o.margin,y)),L(P(x,c.rect[1]),P(x,c.rect[1]+o.margin))]:null,
  pcd:()=>o.place==="En círculo"?L(P(-o.pcd/2,0),P(o.pcd/2,0)):null,
  opening:()=>{const [a]=aberturas(o);return hueco(a)},bar:()=>{const [a,b]=aberturas(o),e=o.mesh==="Ranuras"&&o.dir==="A lo largo de X"?1:0;if(!b||a.p)return null;const m=(a.r??(e?a.l:a.w)/2);return e?L(P(cx+a.x,cy+a.y+m),P(cx+a.x,cy+a.y+m+o.bar)):L(P(cx+a.x+m,cy+a.y),P(cx+a.x+m+o.bar,cy+a.y))},
  ang:()=>{const g=o.ang*Math.PI/180;return [L(P(cx,cy),P(cx,cy+l)),L(P(cx,cy),P(cx+l*Math.sin(g),cy+l*Math.cos(g)))]}
 };
 // Ancho de una abertura, en perpendicular a la ranura.
 function hueco(a){
  if(!a)return null;const b=o.opening/2;
  if(a.p){const g=o.ang*Math.PI/180,p=a.p.length,mx=a.p.reduce((t,q)=>t+q[0]/p,0),my=a.p.reduce((t,q)=>t+q[1]/p,0);return L(P(cx+mx-b*Math.cos(g),cy+my+b*Math.sin(g)),P(cx+mx+b*Math.cos(g),cy+my-b*Math.sin(g)))}
  return a.r===undefined&&o.dir==="A lo largo de X"?L(P(cx+a.x,cy+a.y-b),P(cx+a.x,cy+a.y+b)):L(P(cx+a.x-b,cy+a.y),P(cx+a.x+b,cy+a.y));
 }
 if(o.type==="Pestaña"){
  const q=pestana(o),[dx,dy]=q.fuera,E=(a,b,z)=>P(x+dx*a+Math.abs(dy)*b,y+dy*a+Math.abs(dx)*b,z),m=o.tw/2;
  Object.assign(lineas,{under:()=>L(E(o.gap,m,0),E(o.gap,m,o.under)),board:()=>L(E(o.gap,m,o.under),E(o.gap,m,o.under+o.board)),tw:()=>L(E(o.gap+o.tt,-m,q.alto),E(o.gap+o.tt,m,q.alto)),
   tt:()=>L(E(o.gap,m,q.alto),E(o.gap+o.tt,m,q.alto)),hook:()=>L(E(0,m,q.alto-.4-2*(o.gap+o.hook)),E(-o.hook,m,q.alto-.4-2*(o.gap+o.hook))),gap:()=>L(E(0,m,o.under),E(o.gap,m,o.under))});
 }
 return con(...[lineas[k]?.()].flat().filter(Boolean));
}

// Marcas de una cota del diseño, o el motivo por el que no se puede señalar.
export function senalar(d,id){
 const r=d.id==="libre"?deLibre(d.values,id):PLANTILLAS[d.id]?.(d.values,d.placements)[id]?.();
 if(!r)return no("Esta cota no se ve en la pieza.");
 if(r.motivo)return r;
 return {marcas:[r].flat()};
}
export const longitud=({linea:[a,b]})=>Math.hypot(...a.map((x,i)=>b[i]-x));
