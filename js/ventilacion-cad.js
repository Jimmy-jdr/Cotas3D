import {Plane,draw,drawRectangle,makeCompound,sketchText} from "replicad";
import {medidaTexto,calado} from "./letras-caja.js";
const junta=lista=>lista.length>1?makeCompound(lista):lista[0];
// Prismas de las ranuras. «plano» da el plano de dibujo con el origen en un punto de la cara.
export const prismasTiras=(lista,plano,alto)=>junta(lista.map(p=>{
 const pen=draw(p[0]);for(const q of p.slice(1))pen.lineTo(q);
 return pen.close().sketchOnPlane(plano(0,0)).extrude(alto);
}));
// Letras centradas en el origen del plano, sin las tiras que sujetan sus huecos.
export function prismasTexto(texto,tamano,plano,alto){
 const {cx,cy}=medidaTexto(texto,tamano),letras=sketchText(texto,{fontSize:tamano},{plane:plano(-cx,-cy)}).extrude(alto);
 const sujetan=calado(texto,tamano).tiras.map(t=>drawRectangle(t.w,t.l).sketchOnPlane(plano(t.x-cx,t.y-cy)).extrude(alto));
 return sujetan.length?letras.cut(junta(sujetan)):letras;
}
const suelo=(x,y)=>new Plane([x,y,-1],[1,0,0],[0,0,1]);
export const cortaTapa=(lista,x,y,t)=>prismasTiras(lista,suelo,t+2).translate(x,y,0);
// La tapa se imprime boca abajo: el texto va en espejo para que se lea desde fuera.
export function textoTapa(texto,tamano,zona,x,y,t){
 let s=prismasTexto(texto,tamano,suelo,t+2);
 if(zona.l>zona.w)s=s.rotate(90,[0,0,0],[0,0,1]);
 return s.mirror("XZ").translate(x,y,0);
}
// Ranuras de una pared: prisma en el plano XZ que atraviesa desde y0 hasta y1.
export const cortaPared=(lista,x,z,y0,y1)=>prismasTiras(lista,(u,w)=>new Plane([x+u,y1,z+w],[1,0,0],[0,-1,0]),y1-y0);
