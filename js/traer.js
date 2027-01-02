// Trae a esta dirección los datos guardados en la antigua: por mensaje desde su página de mudanza o con un archivo.
// Nunca sustituye trabajo que ya haya aquí: añade lo que falta y dice lo que no ha podido añadir.
import {entregar} from "./guardar.js";
const ANTIGUA='https://jimmy-jdr.github.io',FORMATO='cotas3d-mudanza';
const ACTIVA='Cotas3D-tarea/activa',DISENO='Cotas3D-design',BORRADOR='Cotas3D-tarea/borrador',COMPONENTES='Cotas3D-componentes-v1';
// Lo que la app guarda sola al abrirse: no es trabajo de nadie, así que lo que llega lo sustituye.
const INICIALES={[DISENO]:["{\"schema\":1,\"id\":\"casquillo\",\"values\":{\"outer\":22,\"bore\":6,\"height\":12},\"plate\":\"X1 / P1\",\"bed\":[256,256,256],\"rotation\":0,\"tolerance\":0.2,\"nozzle\":0.4,\"layer\":0.2,\"material\":\"PLA\"}"],[BORRADOR]:["{\"format\":\"cotas3d-tarea-1\",\"titulo\":\"Caja para sensor\",\"enunciado\":\"Diseña una caja con tapa para un sensor. Respeta tus medidas, ajusta el resto para gastar poco material y comprueba que se imprime sin soportes.\",\"pieza\":\"caja\",\"fecha\":\"\",\"solucion\":false,\"alumnos\":30,\"criterios\":[{\"tipo\":\"cota\",\"cota\":\"length\",\"op\":\"=\",\"min\":60,\"max\":100,\"paso\":5,\"puntos\":2},{\"tipo\":\"cota\",\"cota\":\"wall\",\"op\":\"=\",\"min\":1.6,\"max\":2.8,\"paso\":0.4,\"puntos\":1},{\"tipo\":\"medida\",\"que\":\"masa\",\"op\":\"<=\",\"valor\":45,\"puntos\":2},{\"tipo\":\"soportes\",\"puntos\":1}],\"preguntas\":[{\"tipo\":\"calculo\",\"texto\":\"Volumen de tu pieza, en cm³.\",\"que\":\"volumen\",\"tolerancia\":2,\"puntos\":2},{\"tipo\":\"abierta\",\"texto\":\"¿Qué cambiarías para gastar menos material sin que la caja pierda resistencia?\",\"puntos\":2}],\"impresion\":{\"material\":\"PLA\",\"densidad\":1.24,\"relleno\":20,\"paredes\":3,\"boquilla\":0.4}}"]};
// Solo son ajustes de la pantalla: si aquí ya hay otros, se quedan los de aquí sin avisar.
const AJUSTES=['Cotas3D-modo','Cotas3D-theme','Cotas3D-version-vista','Cotas3D-aula','Cotas3D-tarea/lista','Cotas3D-tarea/activa'];
const $=id=>document.getElementById(id),json=t=>{try{return JSON.parse(t)}catch{return null}};
const orden=o=>!o||typeof o!=='object'?o:Array.isArray(o)?o.map(orden):Object.fromEntries(Object.keys(o).sort().map(k=>[k,orden(o[k])]));
export const igual=(a,b)=>JSON.stringify(orden(a))===JSON.stringify(orden(b));
const mismo=(a,b)=>a===b||(json(a)!==null&&igual(json(a),json(b)));
export const esInicial=(k,t)=>(INICIALES[k]??[]).some(x=>mismo(x,t));

export function leerCopia(x){
 if(!x||x.formato!==FORMATO)throw Error('Ese archivo no es de la mudanza de Cotas3D. No se ha cambiado nada.');
 if(x.v!==1)throw Error('El archivo es de una versión más nueva. Actualiza la página y vuelve a probar. No se ha cambiado nada.');
 const esObjeto=o=>o&&typeof o==='object'&&!Array.isArray(o);
 if(!esObjeto(x.local)||!Array.isArray(x.aula))throw Error('El archivo está dañado. No se ha cambiado nada.');
 return {local:Object.entries(x.local).filter(([k,t])=>k.startsWith('Cotas3D-')&&typeof t==='string'),
  aula:x.aula.filter(p=>Array.isArray(p)&&p.length===2&&/^[ctnx]\//.test(p[0])&&esObjeto(p[1]))};
}
// Qué hacer con una clave de localStorage: el texto que hay que poner, o si es igual o choca.
export function unir(k,hay,llega){
 if(hay===null||esInicial(k,hay)&&!esInicial(k,llega))return {pone:llega};
 if(mismo(hay,llega)||esInicial(k,llega)||AJUSTES.includes(k))return {igual:true};
 const a=json(hay),b=json(llega);
 if(k===COMPONENTES&&Array.isArray(a)&&Array.isArray(b)){const faltan=b.filter(c=>!a.some(d=>d?.name===c?.name));return faltan.length?{pone:JSON.stringify([...a,...faltan])}:{igual:true}}
 return {choca:true};
}
// Si «Corregir» está abierto en otra pestaña, que lo vuelva a leer.
const avisar=()=>{try{const c=new BroadcastChannel('Cotas3D-aula');c.postMessage('cambio');c.close()}catch{}};
const espera=r=>new Promise((ok,mal)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)});
async function ponerAula(pares){
 const r={puestos:[],choques:[]};if(!pares.length)return r;
 const q=indexedDB.open('Cotas3D-aula',1);q.onupgradeneeded=()=>q.result.createObjectStore('datos');const db=await espera(q);
 try{
  const t=db.transaction('datos','readwrite'),s=t.objectStore('datos'),fin=new Promise((ok,mal)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>mal(t.error??Error('No se ha podido guardar.'))});
  for(const [k,d] of pares){const g=s.get(k);g.onsuccess=()=>{if(g.result===undefined){s.put(d,k);r.puestos.push(k)}else if(!igual(g.result,d))r.choques.push([k,d])}}
  await fin;
 }finally{db.close()}
 if(r.puestos.length)avisar();
 return r;
}
async function quitarAula(llaves){if(!llaves.length)return;const db=await espera(indexedDB.open('Cotas3D-aula',1)),t=db.transaction('datos','readwrite');for(const k of llaves)t.objectStore('datos').delete(k);await new Promise(ok=>{t.oncomplete=t.onerror=t.onabort=ok});db.close()}
// Todo o nada: si falta sitio a mitad, se deja como estaba.
export async function traer(copia){
 const {local,aula}=leerCopia(copia),a=await ponerAula(aula),antes=[],choques={local:{},aula:a.choques};let puestos=0;
 try{
  for(const [k,t] of [...local].sort((a,b)=>(a[0]===ACTIVA)-(b[0]===ACTIVA))){
   // La tarea abierta solo se abre también aquí si su trabajo acaba de llegar: si ya estaba, manda lo de aquí.
   if(k===ACTIVA&&!antes.some(([x])=>x===t))continue;
   const hay=localStorage.getItem(k),u=unir(k,hay,t);if(u.choca)choques.local[k]=t;if(u.pone===undefined)continue;antes.push([k,hay]);localStorage.setItem(k,u.pone);if(localStorage.getItem(k)!==u.pone)throw Error();if(!AJUSTES.includes(k))puestos++}
 }catch{
  for(const [k,hay] of antes.reverse())try{hay===null?localStorage.removeItem(k):localStorage.setItem(k,hay)}catch{}
  await quitarAula(a.puestos);throw Error('No hay sitio en este navegador para todos los datos. No se ha cambiado nada.');
 }
 return {puestos:puestos+a.puestos.length,choques,hayChoques:Object.keys(choques.local).length+choques.aula.length};
}
// Lo que hay aquí en el sitio de los que han chocado, con la misma forma: sirve para guardarlo en un archivo y para volver a ponerlo.
export async function leerDeAqui(ch){
 const db=ch.aula.length?await espera(indexedDB.open('Cotas3D-aula',1)):null,aula=[];
 for(const [k] of ch.aula)aula.push([k,await espera(db.transaction('datos').objectStore('datos').get(k))]);db?.close();
 return {formato:FORMATO,v:1,local:Object.fromEntries(Object.keys(ch.local).map(k=>[k,localStorage.getItem(k)])),aula};
}
// Pone los datos de «ch» en lugar de los que haya.
export async function cambiar(ch){
 for(const [k,t] of Object.entries(ch.local))localStorage.setItem(k,t);
 if(ch.aula.length){const db=await espera(indexedDB.open('Cotas3D-aula',1)),t=db.transaction('datos','readwrite');for(const [k,d] of ch.aula)t.objectStore('datos').put(d,k);await new Promise((ok,mal)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>mal(t.error)});db.close();avisar()}
}
const bajar=(x,nombre)=>entregar(new Blob([typeof x==='string'?x:JSON.stringify(x)],{type:'application/json'}),nombre);
const NOMBRES=[['diseño',k=>k===DISENO],['borrador de tarea',k=>k===BORRADOR],['trabajos de tareas',k=>/^Cotas3D-tarea\/t\//.test(k)],['controles de calidad',k=>k.startsWith('Cotas3D-metrologia/')],['clases',k=>k.startsWith('c/')],['tareas del profesor',k=>k.startsWith('t/')],['tablas de notas',k=>k.startsWith('n/')]];
function pintar(r){
 $('estado').textContent=!r.puestos?(r.hayChoques?'No se ha añadido nada: aquí ya tenías tus datos.':'Ya los tenías todos aquí. No hacía falta traer nada.'):'Listo. '+(r.puestos===1?'Se ha traído 1 dato.':'Se han traído '+r.puestos+' datos.');
 const ch=[...Object.keys(r.choques.local),...r.choques.aula.map(x=>x[0])],botones=si=>{$('choques').hidden=!si;$('cambiar').hidden=!ch.length};
 const aviso=ch.length?[Object.assign(document.createElement('li'),{textContent:'Aquí ya tenías otro y se ha dejado: '+(NOMBRES.filter(([,f])=>ch.some(f)).map(x=>x[0]).join(', ')||'otros datos')+'. Puedes cambiarlo por el antiguo o descargarlo.'})]:[];
 $('detalle').replaceChildren(...aviso);botones(ch.length>0);
 $('choques').onclick=()=>bajar(r.choques.local[DISENO]&&ch.length===1?r.choques.local[DISENO]:{formato:FORMATO,v:1,...r.choques},'Cotas3D-direccion-antigua.json');
 // «otros»: los que no están puestos. Al cambiar se guardan los de aquí en un archivo y el botón permite volver a ellos.
 let otros=r.choques,cambiado=false;
 const rotulo=()=>{$('cambiar').textContent=cambiado?'Volver a los que había aquí':'Usar los de la dirección antigua'};rotulo();
 $('cambiar').onclick=async()=>{
  const deAqui=await leerDeAqui(otros).catch(()=>null);if(deAqui&&!cambiado)bajar(deAqui,'Cotas3D-antes-del-cambio.json');
  try{if(!deAqui)throw Error();await cambiar(otros)}catch{if(deAqui)await cambiar(deAqui).catch(()=>{});$('estado').textContent='No se han podido cambiar. Siguen los que había.';return}
  otros=deAqui;cambiado=!cambiado;botones(!cambiado);$('detalle').replaceChildren(...(cambiado?[]:aviso));
  rotulo();
  $('estado').textContent=cambiado?'Cambiado: ahora tienes los de la dirección antigua. Hasta que salgas de esta página puedes volver a los que había aquí.':'Recuperado: vuelves a tener los que había aquí.';
 };
 $('abrir').classList.remove('secundario');$('elegir').classList.add('secundario');
}
async function probar(copia){try{const r=await traer(copia);pintar(r);return r}catch(e){$('estado').textContent=e.message;return null}}
if(typeof document!=='undefined'){
 $('elegir').onclick=()=>$('archivo').click();
 $('archivo').onchange=async()=>{const f=$('archivo').files[0];if(f)await probar(json(await f.text()));$('archivo').value=''};
 if(window.opener){
  let hecho=false;
  addEventListener('message',async e=>{if(e.origin!==ANTIGUA||e.source!==window.opener||hecho||e.data?.formato!==FORMATO)return;hecho=true;$('estado').textContent='Guardando tus datos…';const r=await probar(e.data);window.opener.postMessage({mudanza:r?'hecho':'fallo',puestos:r?.puestos??0,choques:r?.hayChoques??0},ANTIGUA)});
  window.opener.postMessage({mudanza:'listo'},ANTIGUA);
 }
}
