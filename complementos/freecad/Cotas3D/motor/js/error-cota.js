const formato=new Intl.NumberFormat("es-ES",{maximumFractionDigits:6,useGrouping:false});
export const num=x=>Number.isFinite(x)?formato.format(x):"sin valor";
export function errorCota(campos,mensaje){
 const e=new Error(mensaje);
 e.campos=campos.split(" ");
 throw e;
}
