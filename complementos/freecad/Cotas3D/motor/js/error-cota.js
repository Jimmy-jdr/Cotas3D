const formato=new Intl.NumberFormat("es-ES",{maximumFractionDigits:6,useGrouping:false});
export const num=x=>Number.isFinite(x)?formato.format(x):"sin valor";
export function errorCota(campos,mensaje){
 const e=new Error(mensaje);
 e.campos=campos.split(" ");
 throw e;
}
// Amplía el máximo de una cota. «antes» es el que admiten los bancos de FreeCAD de ediciones anteriores.
export const hasta=(p,max)=>({...p,antes:p.max,max});
// Lo que mide una pieza por fuera llega hasta aquí; Taller lo limita además a la cama elegida.
export const MAYOR=1000;
