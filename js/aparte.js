import {PROJECT} from "./config.js";
import {el,boton,preguntar} from "./dom.js";
// Lo guardado en localStorage que no se entiende (el diseño propio, el trabajo del alumno y el borrador del editor) no se pisa:
// antes de escribir en su llave se aparta como estaba, en «Cotas3D-tarea/x/<momento>/<llave>».
const AQUI="Cotas3D-tarea/x/",escrito=new Map();
// Escribe en su llave. Lo que haya se mira solo si no lo ha escrito esta pestaña. Si no cabe la copia aparte, falla sin haber tocado nada.
export function escribirEn(llave,texto,seEntiende){
 const hay=localStorage.getItem(llave);if(hay!==null&&hay!==escrito.get(llave)&&!seEntiende(hay))localStorage.setItem(AQUI+Date.now().toString(36)+"/"+llave,hay);
 localStorage.setItem(llave,texto);escrito.set(llave,texto);
}
// Lo que ya está apartado, de las llaves que pida «suya».
export function apartados(suya){
 const l=[];try{for(let i=0;i<localStorage.length;i++){const en=localStorage.key(i);if(!en.startsWith(AQUI))continue;const llave=en.slice(en.indexOf("/",AQUI.length)+1);if(suya(llave))l.push({en,llave,dato:localStorage.getItem(en)})}}catch{}
 return l;
}
export const borrarApartado=l=>{for(const x of l)try{localStorage.removeItem(x.en)}catch{}};
const legible=x=>{try{return JSON.parse(x)}catch{return x}};
// El aviso, con lo que hace falta para no perderlo: descargarlo o borrarlo.
export function avisoApartado(l,{id,texto,archivo,save,luego}){
 if(!l.length)return null;const pie=el("div"),varios=l.length>1;
 return el("div",{id,clase:"aviso-cota"},el("p",{texto:"▲ "+texto}),el("div",{clase:"actions"},
  boton("Descargar",()=>save(new Blob([JSON.stringify({format:"cotas3d-sin-entender-1",app:PROJECT.version,fecha:new Date().toISOString().slice(0,19)+"Z",datos:l.map(x=>({llave:x.llave,dato:legible(x.dato)}))},null,1)],{type:"application/json"}),"cotas3d-"+archivo+"-sin-entender-"+new Date().toLocaleDateString("sv-SE")+".json")),
  boton("Borrar",()=>preguntar(pie,(varios?"Se borran de este equipo.":"Se borra de este equipo.")+" No se puede deshacer.","Sí, borrar",()=>{borrarApartado(l);luego()}))),pie);
}
