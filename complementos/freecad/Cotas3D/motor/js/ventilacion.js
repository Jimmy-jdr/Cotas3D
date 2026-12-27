import {num,errorCota} from "./error-cota.js";
import {medidaTexto,calado} from "./letras-caja.js";
// Ventilación girada y con texto. El banco de FreeCAD repite estas reglas en cotas3d_fc/ventilacion.py.
export const TEXTO_MIN=8,ANGULO_PARED=45;
export const motivoAngulo="En una pared, más de "+ANGULO_PARED+"° desde la vertical dejaría el borde de arriba en el aire y el plástico se descolgaría al imprimir.";
const area=p=>Math.abs(p.reduce((s,[x,y],i)=>{const [u,w]=p[(i+1)%p.length];return s+(x*w-u*y)/2},0));
export const areaTiras=lista=>lista.reduce((s,p)=>s+area(p),0);
// Ranuras de ancho «abertura» separadas por «barra», giradas «angulo» grados desde la vertical y recortadas al rectángulo
// w × l centrado en el origen. Con 0° son verticales; con 90°, horizontales. Los recortes de las esquinas se descartan.
export function tiras(w,l,abertura,barra,angulo,margen=1e-9){
 const a=angulo*Math.PI/180,c=Math.cos(a),s=Math.sin(a),paso=abertura+barra;
 const n=Math.floor((w*Math.abs(c)+l*Math.abs(s)+barra)/paso+margen),minimo=.5*Math.min(abertura,w,l)**2,lista=[];
 const lado=(p,limite,signo)=>p.flatMap((q,i)=>{
  const r=p[(i+1)%p.length],d=signo*(q[0]*c-q[1]*s-limite),e=signo*(r[0]*c-r[1]*s-limite),t=d/(d-e);
  return [...(d>=0?[q]:[]),...(d*e<0?[[q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t]]:[])];
 });
 for(let i=0;i<n;i++){
  const centro=(i-(n-1)/2)*paso;let p=[[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]];
  p=lado(p,centro-abertura/2,1);p=p.length?lado(p,centro+abertura/2,-1):p;
  p=p.filter((q,k)=>{const r=p[(k+1)%p.length];return Math.hypot(q[0]-r[0],q[1]-r[1])>1e-4});
  if(p.length>2&&area(p)>=minimo)lista.push(p);
 }
 return lista;
}
// Zona de la tapa donde cabe un texto, sin tocar cierres ni tornillos: {w,l}. El renglón va a lo largo del lado mayor.
export function zonaTapa(id,v,largo,ancho){
 const t=v.wall,g=v.gap;
 if(id==="termica"){
  const D=Math.max(v.boardW,v.sensorL)+18+2*t,borde=v.fasten==="A presión"?t+g+2.4:t+v.pilotD+3.8;
  return {w:v.sensorW+13,l:D-2*borde};
 }
 if(v.closure!=="Tornillos")return {w:largo-2*(t+g+2.2),l:ancho-2*(t+g+2.2)};
 const dia=Number(v.screw.slice(1)),piloto=v.insert==="Inserto térmico"?v.insertD:dia*.82,R=Math.max(piloto/2+1.5,3);
 return {w:largo-2*(t+1),l:ancho-2*(t+2*R+.6)};
}
export function mayorTexto(texto,zona){
 const m=medidaTexto(texto,1);
 return m.w?Math.floor(Math.min(Math.max(zona.w,zona.l)/m.w,Math.min(zona.w,zona.l)/m.l)*10+1e-6)/10:0;
}
export function comprobarTexto(texto,tamano,zona,campos){
 const max=mayorTexto(texto,zona);
 if(max<TEXTO_MIN)errorCota(campos,"«"+texto+"» no cabe calado en la tapa: la letra más pequeña que se imprime bien es de "+TEXTO_MIN+" mm. Usa menos letras o agranda la caja.");
 if(tamano>max+1e-9)errorCota(campos,"«"+texto+"» de "+num(tamano)+" mm no cabe calado en la tapa. El tamaño máximo es "+num(max)+" mm.");
}
const usaTexto=v=>v.grille==="Texto"||v.vent==="Texto";
export function validarVentilacion(id,v,largo,ancho){
 if(usaTexto(v))comprobarTexto(v.vent_text,v.ventSize,zonaTapa(id,v,largo,ancho),"vent_text ventSize");
}
// Superficie abierta en mm²: lo que deja pasar el aire.
export function pasoAire(id,v){
 if(id==="termica"){
  const b=v.opening,l=v.sensorL-3,nx=Math.max(1,Math.floor(v.sensorW/(b+2.4))),ny=Math.max(1,Math.floor(l/(b+2.4)));
  const tapa=v.grille==="Ranuras"?areaTiras(tirasTapa(id,v)):v.grille==="Texto"?calado(v.vent_text,v.ventSize).area:nx*ny*b*b*(v.grille==="Agujeros"?Math.PI/4:Math.sqrt(3)/2);
  return {tapa,paredes:areaTiras(tiras(14,5,2,2,v.wallA,0))+areaTiras(tiras(14,6,2,2,v.wallA,0))};
 }
 return {tapa:v.vent==="Texto"?calado(v.vent_text,v.ventSize).area:v.vent==="Ranuras"?areaTiras(tirasTapa(id,v,v.width)):0};
}
export const tirasTapa=(id,v,ancho)=>id==="termica"?tiras(v.sensorW,v.sensorL-3,v.opening,2,v.ventA,v.ventA?1e-9:0):tiras(10,ancho*.3,2,2,v.ventA);
