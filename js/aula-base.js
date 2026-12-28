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
// Lo que hay a la vista cuando se pregunta si se borra: sus registros y sus entregas. Lo que llegue después no se borra con ese «sí».
export const loVisto=b=>({llaves:new Set([...b.raras,...[...b.clases.keys()].map(k=>"c/"+k),...[...b.tareas.keys()].map(k=>"t/"+k)]),entregas:new Set([...b.tablas].flatMap(([k,x])=>x.entregas.map(y=>"n/"+k+"/"+y.id)))});
export async function abrirBase(alCambiarFuera){
 let db=null;
 // Sin base (algún navegador en modo privado) se puede corregir, pero no queda guardado. La pantalla lo dice.
 try{const r=indexedDB.open(NOMBRE,1);r.onupgradeneeded=()=>r.result.createObjectStore(ALMACEN);db=await espera(r)}catch{}
 let canal=null;try{canal=new BroadcastChannel(CANAL);canal.onmessage=()=>alCambiarFuera?.()}catch{}
 // Todos los cambios de una llamada entran juntos o no entra ninguno. «pedir» lee varias llaves y sigue sin soltar la transacción.
 async function escribir(hacer){
  let falla=null,escrito=false;const t=db.transaction(ALMACEN,"readwrite"),s=t.objectStore(ALMACEN),fin=new Promise((ok,mal)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>mal(falla??t.error??Error("No se ha podido guardar."))});
  const seguro=f=>x=>{try{f(x)}catch(e){falla=e;try{t.abort()}catch{}}};
  const pedir=(peticiones,sigue)=>{const r=[];let quedan=peticiones.length;peticiones.forEach((q,i)=>{q.onsuccess=seguro(()=>{r[i]=q.result;if(!--quedan)sigue(r)})})};
  seguro(()=>hacer({pedir,s,poner(v,k){escrito=true;s.put(v,k)},quitar(k){escrito=true;s.delete(k)}}))();
  await fin;if(escrito)canal?.postMessage("cambio");
 }
 const pares=b=>[...[...b.clases.values()].map(c=>["c/"+c.id,c]),...[...b.tareas.values()].map(r=>["t/"+r.huella,r]),...[...b.tablas.values()].map(x=>[deTabla(x.clase,x.huella),x])];
 // Borra lo de «parte» y pone «nueva», si no hay nada que no estuviera a la vista al preguntar. Si ha llegado, no toca nada y devuelve «false».
 async function sustituir(parte,vista,nueva){
  let sigue=true;if(!db)return true;
  await escribir(({s,pedir,poner,quitar})=>pedir([s.getAllKeys(),s.getAll()],([llaves,datos])=>{
   const suyas=llaves.map((k,i)=>[String(k),datos[i]]).filter(([k])=>parte(k));
   sigue=!suyas.some(([k,v])=>!vista.llaves.has(k)&&(!k.startsWith("n/")||v.entregas.some(x=>!vista.entregas.has(k+"/"+x.id))));
   if(!sigue)return;for(const [k] of suyas)quitar(k);for(const [k,v] of nueva?pares(nueva):[])poner(v,k);
  }));
  return sigue;
 }
 return {
  guarda:!!db,sustituir,
  // Lo que no se entienda se queda en la base, sin borrar, y se cuenta en «raras».
  async leer(){
   const base={clases:new Map(),tareas:new Map(),tablas:new Map(),raras:[]};if(!db)return base;
   const s=db.transaction(ALMACEN).objectStore(ALMACEN),[llaves,datos]=await Promise.all([espera(s.getAllKeys()),espera(s.getAll())]);
   const leer=(prefijo,uno)=>llaves.forEach((k,i)=>{if(String(k).startsWith(prefijo))try{uno(datos[i])}catch{base.raras.push(String(k))}});
   leer("c/",x=>{const c=leerClase(x);base.clases.set(c.id,c)});leer("t/",x=>{const r=leerRegistro(x);base.tareas.set(r.huella,r)});leer("n/",x=>{const b=leerTabla(x,base.clases,base.tareas);base.tablas.set(llaveTabla(b.clase,b.huella),b)});
   return base;
  },
  async clase(c){if(db)await escribir(({poner})=>poner(c,"c/"+c.id))},
  // La primera clase la crea una sola pestaña, aunque se abran dos a la vez.
  async estrenar(c){if(db)await escribir(({s,pedir,poner})=>pedir([s.getAllKeys()],([l])=>{if(!l.some(k=>String(k).startsWith("c/")))poner(c,"c/"+c.id)}))},
  // Cambia solo esos campos. Devuelve la clase como estaba, o nulo si ya no está.
  async cambiarClase(id,campos){let antes;if(!db)return undefined;await escribir(({s,pedir,poner})=>pedir([s.get("c/"+id)],([c])=>{antes=c??null;if(c)poner({...c,...campos},"c/"+id)}));return antes},
  // La copia del profesor no se cambia por la que traen las entregas, que puede no llevar las respuestas.
  async tarea(r){if(db)await escribir(({s,pedir,poner})=>pedir([s.get("t/"+r.huella)],([antes])=>{if(!(antes?.propia&&!r.propia))poner({...r,creada:antes?.creada??r.creada},"t/"+r.huella)}))},
  // Recibe [{clase,huella,registro,cambios}] y devuelve cómo ha ido cada cambio, en orden. Una clase borrada no vuelve por escribir en una tabla suya.
  async cambiar(grupos){
   const r=[];if(!db)return grupos.flatMap(g=>g.cambios.map(()=>({estado:"hecho"})));
   await escribir(({s,pedir,poner})=>grupos.forEach((g,i)=>{const k=deTabla(g.clase,g.huella);pedir([s.get("c/"+g.clase),s.get("t/"+g.huella),s.get(k)],([c,t,b])=>{
    if(!c){r[i]=g.cambios.map(()=>({estado:"falta"}));return}
    const tabla=b??tablaNueva(g.clase,g.huella);r[i]=g.cambios.map(x=>aplicar(tabla,x));
    if(r[i].some(x=>x.estado==="hecho")){if(!t&&g.registro)poner(g.registro,"t/"+g.huella);poner(tabla,k)}
   })}));
   return r.flat();
  }
 };
}
