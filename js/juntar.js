// Lo que se guarda entero en localStorage, abierto en dos pestañas: el trabajo del alumno y el borrador del editor de tareas.
// «comun» es lo último que se sabía guardado, «mio» lo que hay aquí y «guardado» lo que hay ahora. «partes» son grupos de claves que van juntas.
// De cada grupo vale lo que haya cambiado la otra pestaña, salvo que aquí también se haya cambiado. «trae» dice qué grupos han llegado de fuera.
export function juntar(comun,mio,guardado,partes){
 const de=(o,p)=>JSON.stringify(p.map(k=>o[k]??null)),valor={...mio},trae=[];
 for(const p of partes){
  if(de(guardado,p)===de(comun,p)||de(mio,p)!==de(comun,p)||de(guardado,p)===de(mio,p))continue;
  for(const k of p)if(Object.hasOwn(guardado,k))valor[k]=guardado[k];else delete valor[k];trae.push(p[0]);
 }
 return {valor,trae};
}
