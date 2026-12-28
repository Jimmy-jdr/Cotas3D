import {leerClase,leerRegistro,leerTabla,llaveTabla,tablaNueva} from "./aula.js";
import {aplicar} from "./aula-cambios.js";
// Lo que guarda el profesor, en la base del navegador (IndexedDB): una clase entera no cabe en el almacén de los diseños.
// Un registro por clase, por tarea y por tabla de notas. Nunca se escribe lo que hay en memoria: en una sola transacción se lee lo
// guardado, se aplica el cambio y se escribe. Así dos pestañas abiertas a la vez no se pisan.
const NOMBRE="Cotas3D-aula",ALMACEN="datos",CANAL="Cotas3D-aula";
const espera=r=>new Promise((ok,mal)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)});
const deTabla=(clase,h)=>"n/"+llaveTabla(clase,h);
// Qué registros son de una clase, de una tarea, de una tabla o de todo.
export const PARTE={tabla:(c,h)=>k=>k===deTabla(c,h),tarea:h=>k=>k==="t/"+h||k.startsWith("n/")&&k.endsWith("/"+h),clase:c=>k=>k==="c/"+c||k.startsWith("n/"+c+"/"),todo:()=>()=>true};
// Lo que no se entiende no se pisa: antes de escribir en su llave se aparta como estaba, en «x/<momento>/<llave>».
const suLlave=k=>k.startsWith("x/")?k.split("/").slice(2).join("/"):k,lee=(f,x)=>{try{return f(x)}catch{return null}};
const apartado=(llave,dato,cuando=Date.now())=>[{llave,cuando,dato},"x/"+cuando.toString(36)+Math.random().toString(36).slice(2,8)+"/"+llave];
// Los pares [llave, dato] de la base, ya comprobados. En «danados» queda lo que no se entiende, entero o en parte: «en» dice dónde está lo ya apartado.
export function interpretar(pares){
 const base={clases:new Map(),tareas:new Map(),tablas:new Map(),danados:[]};
 const leer=(prefijo,uno)=>{for(const [k,dato] of pares)if(k.startsWith(prefijo)){const malas=[];try{uno(dato,malas)}catch{malas.push(dato)}if(malas.length)base.danados.push({llave:k,dato})}};
 leer("c/",x=>{const c=leerClase(x);base.clases.set(c.id,c)});leer("t/",x=>{const r=leerRegistro(x);base.tareas.set(r.huella,r)});
 leer("n/",(x,malas)=>{const b=leerTabla(x,base.clases,base.tareas,malas);base.tablas.set(llaveTabla(b.clase,b.huella),b)});
 for(const [k,x] of pares)if(k.startsWith("x/"))base.danados.push({llave:suLlave(k),cuando:x?.cuando??0,dato:x?.dato,en:k});
 return base;
}
export const danadosDe=(base,parte)=>base.danados.filter(d=>parte(d.llave)).length;
// Lo que hay a la vista cuando se pregunta si se borra: sus registros y sus entregas. Lo que llegue después no se borra con ese «sí».
export const loVisto=b=>({llaves:new Set([...b.danados.filter(d=>d.en||!b.tablas.has(d.llave.slice(2))).map(d=>d.en??d.llave),...[...b.clases.keys()].map(k=>"c/"+k),...[...b.tareas.keys()].map(k=>"t/"+k)]),entregas:new Set([...[...b.tablas].flatMap(([k,x])=>x.entregas.map(y=>"n/"+k+"/"+y.id)),...b.danados.filter(d=>!d.en&&d.llave.startsWith("n/")&&Array.isArray(d.dato?.entregas)).flatMap(d=>d.dato.entregas.map(y=>d.llave+"/"+y?.id))])});
export async function abrirBase(alCambiarFuera){
 let db=null;
 // Sin base (algún navegador en modo privado) se puede corregir, pero no queda guardado. La pantalla lo dice.
 try{const r=indexedDB.open(NOMBRE,1);r.onupgradeneeded=()=>r.result.createObjectStore(ALMACEN);db=await espera(r)}catch{}
 let canal=null;try{canal=new BroadcastChannel(CANAL);canal.onmessage=()=>alCambiarFuera?.()}catch{}
 // Todos los cambios de una llamada entran juntos o no entra ninguno. «pedir» lee varias llaves y sigue sin soltar la transacción.
 async function escribir(hacer){
  let falla=null,escrito=false,aparto=false;const t=db.transaction(ALMACEN,"readwrite"),s=t.objectStore(ALMACEN),fin=new Promise((ok,mal)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>mal(falla??t.error??Error("No se ha podido guardar."))});
  const seguro=f=>x=>{try{f(x)}catch(e){falla=e;try{t.abort()}catch{}}};
  const pedir=(peticiones,sigue)=>{const r=[];let quedan=peticiones.length;peticiones.forEach((q,i)=>{q.onsuccess=seguro(()=>{r[i]=q.result;if(!--quedan)sigue(r)})})};
  seguro(()=>hacer({pedir,s,poner(v,k){escrito=true;s.put(v,k)},quitar(k){escrito=true;s.delete(k)},apartar(llave,dato,cuando){escrito=aparto=true;s.put(...apartado(llave,dato,cuando))}}))();
  await fin;if(escrito)canal?.postMessage("cambio");if(aparto)alCambiarFuera?.();
 }
 const pares=b=>[...[...b.clases.values()].map(c=>["c/"+c.id,c]),...[...b.tareas.values()].map(r=>["t/"+r.huella,r]),...[...b.tablas.values()].map(x=>[deTabla(x.clase,x.huella),x])];
 const todo=(s,pedir,sigue)=>pedir([s.getAllKeys(),s.getAll()],([llaves,datos])=>sigue(llaves.map((k,i)=>[String(k),datos[i]])));
 // Lo nuevo que no estaba a la vista al preguntar: un registro o, en una tabla, una entrega.
 const llegado=(pares,vista)=>pares.some(([k,v])=>!vista.llaves.has(k)&&(!k.startsWith("n/")||!Array.isArray(v?.entregas)||v.entregas.some(x=>!vista.entregas.has(k+"/"+x?.id))));
 // Borra lo de «parte», con lo suyo que no se entienda. Si ha llegado algo que no estaba a la vista, no toca nada y devuelve «false».
 async function borrar(parte,vista,nueva){
  let sigue=true;if(!db)return true;
  await escribir(({s,pedir,poner,quitar})=>todo(s,pedir,hay=>{const suyos=hay.filter(([k])=>parte(suLlave(k)));sigue=!llegado(suyos,vista);if(!sigue)return;for(const [k] of suyos)quitar(k);for(const [k,v] of nueva?pares(nueva):[])poner(v,k)}));
  return sigue;
 }
 // Cambia todo por la copia. Lo que no se entienda, de aquí o de la copia, se queda apartado y sin repetir.
 async function restaurar(nueva,vista){
  let sigue=true;if(!db)return true;
  await escribir(({s,pedir,poner,quitar,apartar})=>todo(s,pedir,hay=>{
   sigue=!llegado(hay,vista);if(!sigue)return;const {danados}=interpretar(hay),igual=d=>JSON.stringify([d.llave,d.dato]),estan=new Set(danados.map(igual));
   for(const [k] of hay)if(/^[ctn]\//.test(k))quitar(k);for(const d of danados)if(!d.en)apartar(d.llave,d.dato);for(const [k,v] of pares(nueva))poner(v,k);for(const d of nueva.danados)if(!estan.has(igual(d)))apartar(d.llave,d.dato,d.cuando||undefined);
  }));
  return sigue;
 }
 return {
  guarda:!!db,borrar,restaurar,
  async leer(){
   if(!db)return interpretar([]);const s=db.transaction(ALMACEN).objectStore(ALMACEN),[llaves,datos]=await Promise.all([espera(s.getAllKeys()),espera(s.getAll())]);
   return interpretar(llaves.map((k,i)=>[String(k),datos[i]]));
  },
  async clase(c){if(db)await escribir(({poner})=>poner(c,"c/"+c.id))},
  // La primera clase la crea una sola pestaña, aunque se abran dos a la vez. Si las que hay no se entienden, también hace falta una.
  async estrenar(c){if(db)await escribir(({s,pedir,poner})=>todo(s,pedir,hay=>{if(!interpretar(hay).clases.size)poner(c,"c/"+c.id)}))},
  // Cambia solo esos campos. Devuelve la clase como estaba, o nulo si ya no está.
  async cambiarClase(id,campos){let antes;if(!db)return undefined;await escribir(({s,pedir,poner})=>pedir([s.get("c/"+id)],([c])=>{antes=c??null;if(c)poner({...c,...campos},"c/"+id)}));return antes},
  // La copia del profesor no se cambia por la que traen las entregas, que puede no llevar las respuestas.
  async tarea(r){if(db)await escribir(({s,pedir,poner,apartar})=>pedir([s.get("t/"+r.huella)],([dato])=>{const antes=lee(leerRegistro,dato);if(dato&&!antes)apartar("t/"+r.huella,dato);if(!(antes?.propia&&!r.propia))poner({...r,creada:antes?.creada??r.creada},"t/"+r.huella)}))},
  // Recibe [{clase,huella,registro,cambios}] y devuelve cómo ha ido cada cambio, en orden. Una clase borrada no vuelve por escribir en una tabla suya.
  async cambiar(grupos){
   const r=[];if(!db)return grupos.flatMap(g=>g.cambios.map(()=>({estado:"hecho"})));
   await escribir(({s,pedir,poner,apartar})=>grupos.forEach((g,i)=>{const k=deTabla(g.clase,g.huella);pedir([s.get("c/"+g.clase),s.get("t/"+g.huella),s.get(k)],([c,t,b])=>{
    const suyo=lee(leerRegistro,t),registro=suyo??g.registro;if(!c||!registro){r[i]=g.cambios.map(()=>({estado:"falta"}));return}
    // Si la tabla guardada no se entiende, entera o en parte, se sigue con lo que valga y lo que había se aparta.
    const malas=[],leida=b===undefined?null:lee(x=>leerTabla(x,new Map([[g.clase,c]]),new Map([[g.huella,registro]]),malas),b),tabla=b!==undefined&&leida&&!malas.length?b:leida??tablaNueva(g.clase,g.huella);
    r[i]=g.cambios.map(x=>aplicar(tabla,x));if(!r[i].some(x=>x.estado==="hecho"))return;
    if(b!==undefined&&tabla!==b)apartar(k,b);if(!suyo){if(t)apartar("t/"+g.huella,t);poner(registro,"t/"+g.huella)}poner(tabla,k);
   })}));
   return r.flat();
  }
 };
}
