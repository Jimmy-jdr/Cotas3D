import {num} from "./error-cota.js";
import {thermalDims} from "./advanced-designs.js";
import {firstPlacement,layout} from "./catalog.js";
import {gearInfo} from "./gear-info.js";
import {medidaTexto} from "./letras-caja.js";
import {plantilla} from "./templates.js";
import {giroQueCabe,rectangulo} from "./postura.js";
// Tamaño de cada pieza en la postura del diseño y máximo que admite cada cota en la impresora elegida.
// «redonda» indica que girarla en la placa no cambia lo que ocupa. «lados», que también se sostiene sobre sus costados.
const pieza=(x,y,z,redonda=false)=>({s:[x,y,z],redonda});
const recta=v=>[pieza(v.length,v.width,v.height)],conLados=p=>({...p,lados:true});
const conOrejetas=v=>v.mount==="Orejetas"?16:0;
const TAMANOS={
 casquillo:v=>[pieza(v.outer,v.outer,v.height,true)],
 arandela:v=>[pieza(v.outer,v.outer,v.height,true)],
 hex:v=>[conLados(pieza(v.flat,2*v.flat/Math.sqrt(3),v.height))],
 placa:v=>[pieza(v.cols*v.pitch,v.rows*v.pitch,v.height)],
 llavero:v=>{const m=medidaTexto(v.text,v.font);return [pieza(m.w+14,Math.max(12,m.l+6),v.height+(v.mode==="Relieve"?v.depth:0))]},
 viga:recta,escuadra:recta,organizador:recta,corredera:recta,
 puente:v=>[pieza(v.span+8+v.height*Math.tan(v.angle*Math.PI/180),10,v.height+4)],
 abrazadera:v=>{const r=v.tube/2+v.gap,R=r+v.wall;return [pieza(2*R,R+Math.sqrt(R*R-(.55*r)**2),v.width)]},
 caja:v=>[pieza(v.length+conOrejetas(v),v.width,v.height)],
 carcasa:(v,placements)=>{const l=layout(placements||[firstPlacement()],v.margin,v.wall);
  return [pieza(l.W+conOrejetas(v),l.D,v.wall+v.stand+Math.max(...l.parts.map(p=>p.component.h))+v.headroom)]},
 bisagra:v=>{const R=v.pin/2+v.gap+v.wall;return [pieza(2*(R+v.leaf)+v.gap,2*R,v.height)]},
 engranaje:v=>[v.teeth,v.mate].map(z=>pieza(v.module*(z+2),v.module*(z+2),v.height,true)),
 termica:v=>{const {W,D,H}=thermalDims(v);return [pieza(W,D+(v.mount==="Orejetas"?17:0),H)]},
 garita:v=>[pieza(v.dia,v.dia,Math.max(v.spacing,v.skirt+v.thick),true)],
 carril:v=>[pieza(v.rail+2*(v.gap+v.spring),2.8+v.arm+v.lip+v.gap+2.6,v.width)],
 calibre:v=>[pieza(62,25,v.height+.4),pieza(5,5,v.height+7,true)],
 libre:v=>[v.base==="Cilindro"?pieza(v.outer,v.outer,v.height,true):conLados(v.base==="Hexágono"?pieza(2*v.flat/Math.sqrt(3),v.flat,v.height):pieza(v.length,v.width,v.height))]
};
export const tamanos=(id,v,placements)=>TAMANOS[id](v,placements);
// Una pieza se puede girar en la cama y, si se sostiene, apoyar en otra cara. El conjunto puede ir en varias placas.
function encaja({s:[x,y,z],redonda,lados},bed){
 const plana=(a,b,h)=>h<=bed[2]+1e-6&&(redonda?Math.max(a,b)<=Math.min(bed[0],bed[1])+1e-6:giroQueCabe(rectangulo(a,b),bed)!==null);
 return plana(x,y,z)||!!lados&&(plana(x,z,y)||plana(y,z,x));
}
const piezas=(d,x)=>tamanos(d.id,{...d.values,...x},d.placements),todas=(d,x)=>piezas(d,x).flatMap(p=>p.s);
// ¿Caben todas las piezas en la impresora elegida?
export const cabenTodas=d=>piezas(d,{}).every(p=>encaja(p,d.bed));
// Mayor valor de la cota con el que ninguna pieza se sale de la cama por culpa de ella.
export function maximo(p,d){
 if(typeof p.max!=="number"||!Object.hasOwn(d.values,p.id))return p.max;
 const n=Math.round((p.max-p.min)/p.step),valor=i=>Math.round((p.min+i*p.step)*1e6)/1e6;
 // Si una pieza ya no cabe por culpa de otra cota, esta se limita a la cama, eje por eje.
 const minimas=piezas(d,{[p.id]:p.min}),caben=minimas.map(q=>encaja(q,d.bed));
 const cabe=x=>piezas(d,{[p.id]:x}).every((q,i)=>caben[i]?encaja(q,d.bed):q.s.every((m,k)=>m<=d.bed[k]+1e-6||m<=minimas[i].s[k]+1e-6));
 if(cabe(p.max))return p.max;
 let a=0,b=n;
 while(b-a>1){const m=(a+b)>>1;if(cabe(valor(m)))a=m;else b=m}
 return valor(a);
}
// Recorrido de la barra: una cota interior no necesita llegar más allá de la propia pieza.
export function recorrido(p,d,max,valor){
 const mayor=Math.ceil(Math.max(...todas(d,{}))),influye=todas(d,{[p.id]:p.max}).some((m,i)=>Math.abs(m-todas(d,{[p.id]:p.min})[i])>1e-6);
 if(influye)return {min:p.min,max};
 return {min:Math.min(valor,Math.max(p.min,-mayor)),max:Math.max(valor,Math.min(max,Math.max(mayor,p.min+p.step)))};
}
export const motivoCama=d=>"Es lo que cabe en la cama de "+(d.plate==="Personalizada"?"tu impresora":"la "+d.plate)+", de "+d.bed.map(num).join(" × ")+" mm, girando la pieza si hace falta. Las demás cotas también cuentan.";
// Un banco anterior a esta edición rechaza las cotas que pasan de los límites que tenía.
export const pasaDeAntes=d=>plantilla(d.id,d.values).params.some(p=>p.antes!==undefined&&Math.abs(d.values[p.id])>p.antes);
