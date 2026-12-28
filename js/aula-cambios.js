import {LIMITE,versiones} from "./aula.js";
// «Corregir» abierto en dos pestañas. Se guardan cambios sueltos, no tablas: cada uno se aplica sobre lo que haya guardado en ese momento,
// y lleva el identificador de su entrega y, si es algo escrito, el valor del que partía.
const PUNTOS=/^p(\d+)$/;
export const valorDe=(x,campo)=>PUNTOS.test(campo)?x.puntos[+PUNTOS.exec(campo)[1]]:x[campo];
export function ponerValor(x,campo,v){if(PUNTOS.test(campo))x.puntos[+PUNTOS.exec(campo)[1]]=v;else x[campo]=v}
const HECHO={estado:"hecho"},IGUAL={estado:"igual"},FALTA={estado:"falta"};
// Cambia «b» y dice cómo ha ido: «hecho», «igual» (ya estaba así), «falta» (la entrega se ha borrado), «llena» o «choca», con lo guardado.
export function aplicar(b,c){
 if(c.tipo==="cargar"){
  if(b.entregas.some(y=>y.id===c.x.id))return IGUAL;if(b.entregas.length>=LIMITE.versiones)return {estado:"llena"};
  b.entregas.push(structuredClone(c.x));delete b.elegida[c.x.e.alias];return HECHO;
 }
 const x=b.entregas.find(y=>y.id===c.id);
 if(c.tipo==="borrar"){if(!x)return IGUAL;b.entregas.splice(b.entregas.indexOf(x),1);if(b.elegida[x.e.alias]===x.id)delete b.elegida[x.e.alias];return HECHO}
 if(!x)return FALTA;
 switch(c.tipo){
  case "medir":x.medidas=c.medidas;x.fallo=c.fallo;return HECHO;
  // La última no se apunta: si después llega otra, cuenta ella.
  case "elegir":if(versiones(b,x.e.alias).at(-1)===x)delete b.elegida[x.e.alias];else b.elegida[x.e.alias]=x.id;return HECHO;
  case "valor":{const g=valorDe(x,c.campo);if(g===c.a)return IGUAL;if(g!==c.de)return {estado:"choca",guardado:g};ponerValor(x,c.campo,c.a);return HECHO}
 }
 throw Error("Cambio desconocido: "+c.tipo);
}
function fundirTabla(a,b){
 const aqui=new Map(a.entregas.map(x=>[x.id,x]));
 a.entregas=b.entregas.map(x=>aqui.has(x.id)?Object.assign(aqui.get(x.id),x):x);a.elegida=b.elegida;
}
// Pone en «base» lo leído, conservando los objetos: lo que hay abierto en pantalla sigue siendo lo mismo, con lo que ha cambiado la otra pestaña.
export function fundir(base,leida){
 for(const que of ["clases","tareas","tablas"]){
  for(const k of [...base[que].keys()])if(!leida[que].has(k)){if(que==="tablas")base.tablas.get(k).entregas=[];base[que].delete(k)}
  for(const [k,v] of leida[que])if(!base[que].has(k))base[que].set(k,v);else if(que==="tablas")fundirTabla(base.tablas.get(k),v);else Object.assign(base[que].get(k),v);
 }
 base.danados=leida.danados;
}
// Lo que se pregunta cuando las dos pestañas han cambiado lo mismo: qué ha pasado y cómo se llama cada salida. «num» escribe los números.
export function pregunta(campo,guardado,aqui,num){
 if(campo==="comentario")return guardado===""?{texto:"En otra pestaña has borrado este comentario.",mio:"Dejar el de aquí",suyo:"Borrarlo"}
  :{texto:"En otra pestaña has escrito otro comentario: «"+guardado+"».",mio:aqui===""?"Dejarlo vacío":"Dejar el de aquí",suyo:"Usar el de la otra",...(aqui!==""&&guardado.length+aqui.length<LIMITE.comentario?{junto:guardado+"\n"+aqui}:{})};
 // Vacío vale lo que propone la app.
 const nota=campo==="nota",un=x=>nota?"un "+num(x):num(x)+(x===1?" punto":" puntos"),el=x=>nota?"el "+num(x):num(x)+(x===1?" punto":" puntos"),vacio=nota?"la nota propuesta":"los puntos propuestos";
 return {texto:"En otra pestaña has "+(guardado===null?"dejado "+vacio:"puesto "+un(guardado))+". Aquí, "+(aqui===null?vacio:un(aqui))+".",mio:"Dejar "+(aqui===null?vacio:el(aqui)),suyo:"Usar "+(guardado===null?vacio:el(guardado))};
}
