// Lo que se señala al tocar una cota coincide con la pieza: mide lo que dice la cota y sus extremos tocan el sólido.
// Uso: node pruebas/senalar.mjs   (construye las piezas con el motor publicado)
import assert from "node:assert/strict";
import {sample,validateDesign} from "../js/interchange.js";
import {catalog} from "../js/catalog.js";
import {seVe} from "../js/campos.js";
import {anadir,parametros} from "../js/libre.js";
import {longitud,senalar} from "../js/senalar.js";
import {plantilla,templates} from "../js/templates.js";

const de=(id,cambios={},resto={})=>{const s=sample(plantilla(id,id==="libre"?cambios:undefined));return validateDesign({...s,...resto,values:id==="libre"?cambios:{...s.values,...cambios}})};
// Cada plantilla con sus valores de partida, y con otros que activan todas sus opciones.
const componente=(nombre,turn=0)=>[{component:structuredClone(catalog.find(c=>c.id===nombre)??catalog.find(c=>c.port&&c.holes.length)??catalog[0]),x:0,y:0,turn}];
const casos=[...templates.map(t=>[t.id+" · de partida",de(t.id)]),
 ["casquillo · otro",de("casquillo",{outer:41.3,bore:17.2,height:8.7})],["hex · otro",de("hex",{flat:31.4,bore:9.1,height:22})],
 ["placa · una columna",de("placa",{cols:1,rows:3,pitch:21,bore:5,sink:11.5,height:6})],["placa · un taladro",de("placa",{cols:1,rows:1})],
 ["llavero · grabado",de("llavero",{text:"Taller 4",mode:"Grabado",font:11,height:4,depth:1.2})],["viga · otra",de("viga",{length:88,width:13,height:7})],
 ["puente · otro",de("puente",{span:41,height:21,angle:25})],["escuadra · otra",de("escuadra",{length:83,width:52,height:47,wall:3.3,slot:5.1})],
 ["abrazadera · otra",de("abrazadera",{tube:32,width:14,wall:3.1,gap:.6})],["organizador · otro",de("organizador",{length:95,width:71,height:22,wall:1.6,cols:4,rows:1})],
 ["corredera · otra",de("corredera",{length:77,width:51,height:25,wall:2.6,gap:.45})],
 ["caja · pestañas, texto y postes",de("caja",{length:82,width:61,closure:"Pestañas",vent:"Texto",vent_text:"AIRE",ventSize:12,mount:"Orejetas",pcb:"Cuatro postes",pitchX:41,pitchY:29,stand:6,pilot:2.4,window:18,windowH:7,gap:.4})],
 ["caja · tornillos e insertos",de("caja",{length:90,width:64,wall:2.4,closure:"Tornillos",screw:"M3",insert:"Inserto térmico",insertD:4.4,insertL:6.5,ventA:30,mount:"Bocallaves"})],
 ["caja · tornillos",de("caja",{closure:"Tornillos",screw:"M2.5",vent:"Cerrada"})],
 ["carcasa · otra",de("carcasa",{wall:2.4,gap:.4,margin:11,stand:7,pilot:2.3,headroom:6,closure:"Pestañas"},{placements:componente("",90)})],
 ["carcasa · tornillos",de("carcasa",{closure:"Tornillos"},{placements:componente("",180)})],
 ["bisagra · otra",de("bisagra",{height:33,leaf:23,pin:6.2,wall:2.7,gap:.45})],
 ["engranaje · eje en D",de("engranaje",{module:2,teeth:19,mate:27,pressure:"25",height:9,shaft:7,key:"Eje en D",keyD:1.3})],["engranaje · chavetero",de("engranaje",{key:"Chavetero",keyW:2.6,keyD:1.4})],
 ["termica · pestañas y presión",de("termica",{boxH:41,boardL:57,boardW:31,boardH:12,stand:7,hold:"Pestañas",tabW:5,tabT:1.2,tabHook:.5,sensorL:28,sensorW:17,sensorH:9,wall:2.2,gap:.35,air:4,pass:6,usbW:13,usbH:5,usbZ:3.5,usbY:2,gland:"Pasacables",glandD:7,grille:"Agujeros",opening:3.4,wallA:25,fasten:"A presión",mount:"Sin orejetas",mark:"AULA 2"})],
 ["termica · ranuras giradas",de("termica",{ventA:35,opening:2.6})],["termica · hexágonos",de("termica",{grille:"Hexágonos",opening:4})],["termica · texto",de("termica",{grille:"Texto",vent_text:"AIRE",ventSize:9})],
 ["garita · otra",de("garita",{dia:81,count:3,spacing:12.5,skirt:4,thick:2.1,rod:3.8})],["carril · otro",de("carril",{rail:35.3,lip:1.2,gap:.4,arm:11,spring:2.2,catch:1.5,width:22})],
 ...libres()];
function libres(){
 const pon=(v,tipo,c)=>{const r=anadir(v,tipo);for(const [k,x] of Object.entries(c))r.values["op"+r.n+"_"+k]=x;return r.values};
 const base=(b,c={})=>{const v={base:b};for(const p of plantilla("libre",v).params.slice(1))v[p.id]=p.value;return {...v,...c}};
 let a=base("Placa",{length:90,width:60,height:9,corner:"Redondeo",cornerR:5,top:"Chaflán",topR:.8});
 a=pon(a,"Taladro",{place:"En las esquinas",margin:9,d:5,seat:"Avellanado",sink:9.4});a=pon(a,"Hueco",{place:"Desde los bordes",x:45,y:20,w:22,l:9,end:"Ciego",depth:4,shape:"Redondeados"});
 a=pon(a,"Saliente",{place:"Desde los bordes",x:30,y:42,w:14,l:8,rise:6});a=pon(a,"Saliente",{form:"Cilíndrico",place:"Desde los bordes",x:60,y:42,d:10,rise:5,bore:"Con taladro",bd:4});a=pon(a,"Texto",{face:"Frontal",text:"UT 3",size:6,carve:.8,place:"Centrado"});
 let c=base("Caja abierta",{length:80,width:55,height:28,wall:2.2,floor:2.6});
 c=pon(c,"Pestaña",{look:"Izquierda",place:"Desde los bordes",x:60,y:27,under:6,board:1.6,tw:5,tt:1.1,hook:.6,gap:.3});c=pon(c,"Rejilla",{face:"Frontal",w:30,l:12,opening:2.5,bar:2,ang:20,place:"Centrado"});c=pon(c,"Taladro",{face:"Derecha",d:6,place:"Desde los bordes",x:20,y:15});
 let e=base("Cilindro",{outer:62,height:8});e=pon(e,"Taladro",{place:"En círculo",pcd:42,count:5,d:5});e=pon(e,"Taladro",{place:"Centrado",d:12,end:"Ciego",depth:5});
 let h=base("Hexágono",{flat:37,height:14});h=pon(h,"Taladro",{face:"Lado 2",d:5,place:"Centrado"});
 let l=base("Perfil en L",{length:55,width:38,height:44,wall:5,inner:"Redondeo",innerR:3});l=pon(l,"Taladro",{face:"Ala vertical",d:5,place:"En las esquinas",margin:9});
 let m=base("Placa",{length:100,width:40});m=pon(m,"Taladro",{place:"Desde los bordes",x:20,y:12,cols:3,px:18,rows:2,py:14,d:4});
 let d=base("Placa",{length:60,width:40,height:14});d=pon(d,"Taladro",{place:"Desde los bordes",x:20,y:15,d:5,seat:"Avellanado por las dos caras",sink:9});d=pon(d,"Taladro",{face:"Frontal",place:"Desde los bordes",x:45,y:7,d:3,seat:"Avellanado por las dos caras",sink:6});
 return [["libre · avellanado por las dos caras",d],["libre · placa",a],["libre · caja abierta",c],["libre · cilindro",e],["libre · hexágono",h],["libre · perfil en L",l],["libre · repetidos",m]].map(([n,v])=>[n,de("libre",v)]);
}
// Cotas que no son una longitud de la pieza: opciones, cantidades, textos y ángulos. Se marca su zona.
const SIN_MEDIDA=/^(op\d+_)?(bar|cols|rows|count|teeth|mate|angle|ventA|wallA|ang|font|ventSize|size|lash)$/;
// Líneas que van a algo que no es del cuerpo: la placa, el sensor, el tubo, el carril o el hueco que queda libre.
const FUERA={termica:/^(board|sensor|usbZ|usbY|gap|tabHook|air)/,carcasa:/^(headroom|margin|gap|stand)$/,caja:/^(gap|pitch[XY])$/,abrazadera:/^(tube|gap)$/,corredera:/^gap$/,carril:/^(rail|gap|catch)$/,engranaje:/^(module|keyD)$/,bisagra:/^gap$/,placa:/^pitch$/,libre:/^(op\d+_(x|y|px|py|pcd|margin|sink|gap|under|board|hook|carve)|length|width|height|corner|cornerR|topR|bottomR|innerR)$/,garita:/^skirt$/,llavero:/^depth$/};

globalThis.self=globalThis;const {cargarMotorPublicado}=await import("./motor-publicado.mjs");await cargarMotorPublicado();
let respuesta;self.postMessage=d=>{respuesta=d};console.warn=console.info=()=>{};await import("../js/engine.js");
let rev=0;const construir=async d=>{respuesta=null;await self.onmessage({data:{type:"build",id:d.id,values:d.values,placements:d.placements,rev:++rev}});assert.equal(respuesta.type,"mesh",respuesta.message);return respuesta.meshes};
// Distancia de un punto a la superficie de una malla.
function hasta({vertices:V,triangles:T},p){
 let mejor=1/0;const r=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],s=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
 const tramo=(a,b)=>{const u=s(b,a),w=s(p,a),t=Math.max(0,Math.min(1,r(w,u)/(r(u,u)||1)));return Math.hypot(...s(w,u.map(x=>x*t)))};
 for(let i=0;i<T.length;i+=3){
  const [a,b,c]=[0,1,2].map(k=>V.slice(3*T[i+k],3*T[i+k]+3)),u=s(b,a),w=s(c,a),q=s(p,a),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n);if(l<1e-12)continue;
  const h=Math.abs(r(q,n))/l;if(h>=mejor)continue;
  const uu=r(u,u),uw=r(u,w),ww=r(w,w),qu=r(q,u),qw=r(q,w),D=uu*ww-uw*uw,A=(ww*qu-uw*qw)/D,B=(uu*qw-uw*qu)/D;
  mejor=Math.min(mejor,A>=0&&B>=0&&A+B<=1?h:Math.min(tramo(a,b),tramo(b,c),tramo(c,a)));
 }
 return mejor;
}
const cuenta={cotas:0,medidas:0,extremos:0,motivos:new Map()},fallos=[];
for(const [caso,d] of casos){
 const mallas=(await construir(d)).map(m=>({vertices:Array.from(m.vertices),triangles:Array.from(m.triangles)})),libre=d.id==="libre";
 for(const p of (libre?parametros(d.values):plantilla(d.id,d.values).params).filter(p=>!/_type$/.test(p.id)&&seVe(d.id,d.values,p.id))){
  const donde=caso+" · "+p.id,x=d.values[p.id],r=senalar(d,p.id);cuenta.cotas++;
  if(r.motivo){cuenta.motivos.set(d.id+"."+p.id.replace(/\d+/,"N"),r.motivo);continue}
  assert(r.marcas.length,donde+": sin marcas");
  for(const m of r.marcas){assert(m.cuerpo<mallas.length,donde+": cuerpo "+m.cuerpo);for(const q of m.linea??m.contorno)assert(q.length===3&&q.every(Number.isFinite),donde+": punto "+q)}
  const lineas=r.marcas.filter(m=>m.linea);
  if(typeof p.value==="number"&&!SIN_MEDIDA.test(p.id)&&!(p.id==="usbY"&&!x)&&!(p.id==="pressure")){
   cuenta.medidas++;
   // Los apoyos de la caja ESP32 crecen con la caja: la línea mide el apoyo real.
   const real=d.id==="termica"&&(p.id==="stand"||p.id==="boxH"&&x<=24)?null:Math.abs(x);
   if(real!==null&&!lineas.some(l=>Math.abs(longitud(l)-real)<1e-6))fallos.push(donde+": vale "+x+" y la línea mide "+lineas.map(longitud));
  }
  // Con los bordes redondeados, el largo, el ancho y el alto van de un extremo a otro de la pieza.
  if(libre&&["length","width","height"].includes(p.id)){const k=["length","width","height"].indexOf(p.id),V=mallas[0].vertices.filter((_,i)=>i%3===k),e=lineas[0].linea.map(q=>q[k]).sort((a,b)=>a-b);
   if(d.values.top!==undefined||p.id!=="height")assert(Math.abs(e[1]-e[0]-x)<1e-6&&Math.abs(e[0]-V.reduce((a,b)=>Math.min(a,b),1/0))<.9,donde+": "+e)}
  if(!FUERA[d.id]?.test(p.id))for(const l of lineas.slice(0,/angle|pressure|ventA|wallA|ang$/.test(p.id)?0:9))for(const q of l.linea){cuenta.extremos++;const e=hasta(mallas[l.cuerpo],q);if(e>.06)fallos.push(donde+": un extremo queda a "+e.toFixed(2)+" mm del sólido ["+q.map(a=>+a.toFixed(2))+"]")}
 }
}
// Con avellanado por las dos caras, se señalan las dos bocas.
{const [,d]=casos.find(([n])=>n==="libre · avellanado por las dos caras"),z=k=>senalar(d,k).marcas.filter(m=>m.linea).map(m=>m.linea.map(p=>p[k==="op1_sink"?2:1]));
 assert.deepEqual(z("op1_sink"),[[14,14],[0,0]]);assert.deepEqual(z("op2_sink"),[[0,0],[40,40]])}
assert.deepEqual(fallos,[],fallos.join("\n"));
console.log(casos.length+" piezas y "+cuenta.cotas+" cotas: "+cuenta.medidas+" líneas miden lo que dice su cota y "+cuenta.extremos+" extremos tocan el sólido.");
console.log("Sin nada que señalar:\n"+[...cuenta.motivos].map(([k,m])=>"  "+k+": "+m).join("\n"));
