import {leerClase,leerRegistro,leerTabla,llaveTabla} from "./aula.js";
// Lo que guarda el profesor, en la base del navegador (IndexedDB): una clase entera no cabe en el almacén de los diseños.
// Un registro por clase, por tarea y por tabla de notas, para escribir solo lo que cambia.
const NOMBRE="Cotas3D-aula",ALMACEN="datos",CANAL="Cotas3D-aula";
const espera=r=>new Promise((ok,mal)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>mal(r.error)});
export async function abrirBase(alCambiarFuera){
 let db=null;
 // Sin base (algún navegador en modo privado) se puede corregir, pero no queda guardado. La pantalla lo dice.
 try{const r=indexedDB.open(NOMBRE,1);r.onupgradeneeded=()=>r.result.createObjectStore(ALMACEN);db=await espera(r)}catch{}
 let canal=null;try{canal=new BroadcastChannel(CANAL);canal.onmessage=()=>alCambiarFuera?.()}catch{}
 // Todos los cambios de una llamada entran juntos o no entra ninguno.
 async function escribir(hacer){
  if(!db)return false;const t=db.transaction(ALMACEN,"readwrite"),fin=new Promise((ok,mal)=>{t.oncomplete=ok;t.onerror=t.onabort=()=>mal(t.error??Error("No se ha podido guardar."))});
  try{hacer(t.objectStore(ALMACEN))}catch(e){try{t.abort()}catch{}await fin.catch(()=>{});throw e}
  await fin;canal?.postMessage("cambio");return true;
 }
 const pares=b=>[...[...b.clases.values()].map(c=>["c/"+c.id,c]),...[...b.tareas.values()].map(r=>["t/"+r.huella,r]),...[...b.tablas.values()].map(x=>["n/"+llaveTabla(x.clase,x.huella),x])];
 return {
  guarda:!!db,
  // Lo que no se entienda se queda en la base, sin borrar, y se cuenta en «raros».
  async leer(){
   const base={clases:new Map(),tareas:new Map(),tablas:new Map(),raros:0};if(!db)return base;
   const s=db.transaction(ALMACEN).objectStore(ALMACEN),[llaves,datos]=await Promise.all([espera(s.getAllKeys()),espera(s.getAll())]);
   const leer=(prefijo,uno)=>llaves.forEach((k,i)=>{if(String(k).startsWith(prefijo))try{uno(datos[i])}catch{base.raros++}});
   leer("c/",x=>{const c=leerClase(x);base.clases.set(c.id,c)});leer("t/",x=>{const r=leerRegistro(x);base.tareas.set(r.huella,r)});leer("n/",x=>{const b=leerTabla(x,base.clases,base.tareas);base.tablas.set(llaveTabla(b.clase,b.huella),b)});
   return base;
  },
  clase:c=>escribir(s=>s.put(c,"c/"+c.id)),tarea:r=>escribir(s=>s.put(r,"t/"+r.huella)),
  tablas:lista=>escribir(s=>{for(const b of lista)s.put(b,"n/"+llaveTabla(b.clase,b.huella))}),
  // Cambia todo por «base». Si algo falla, se queda como estaba.
  sustituir:base=>escribir(s=>{s.clear();for(const [k,v] of pares(base))s.put(v,k)}),
  borrar:llaves=>escribir(s=>{for(const k of llaves)s.delete(k)})
 };
}
