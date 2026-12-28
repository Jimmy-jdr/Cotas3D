import {medir,medirImpresion} from "./tarea.js";
// Rehace piezas entregadas con el motor de CAD, en procesos propios: la pieza abierta en el Taller no se entera.
// Se crean al hacer falta y se cierran al terminar, porque el motor ocupa mucha memoria en un móvil.
const ESPERA=120000;
export class SinMotor extends Error{}
export function reconstructor(){
 let motor=null,medidor=null,vez=0,cola=[],actual=null;
 const abrir=ruta=>{const w=new Worker(ruta,{type:"module"});w.onerror=()=>soltar(new SinMotor("No se ha podido abrir el núcleo CAD. Recarga la página."));return w};
 function cerrar(){motor?.terminate();medidor?.terminate();motor=medidor=null}
 // El proceso que se queda colgado o se rompe se cierra: el siguiente empieza de nuevo.
 function soltar(e){const a=actual;cerrar();a?.mal(e)}
 function pedir(w,mensaje,transferir,ms=ESPERA){
  return new Promise((ok,mal)=>{
   const rev=++vez,reloj=setTimeout(()=>soltar(Error("La pieza tarda demasiado en calcularse.")),ms),fin=f=>x=>{clearTimeout(reloj);actual=null;f(x)};
   actual={mal:fin(mal)};
   w.onmessage=({data})=>{if(data.rev!==rev)return;if(data.type==="error"||data.error)actual?.mal(Error(data.message??data.error));else if(actual)fin(ok)(data)};
   w.postMessage({...mensaje,rev},transferir);
  });
 }
 async function hacer(d,fija){
  motor??=abrir("./js/engine.js");
  const {meshes,volume:volumen,medida}=await pedir(motor,{type:"build",id:d.id,values:d.values,placements:d.placements});
  medidor??=abrir("./js/posturas.js");
  const mallas=meshes.map(m=>({name:m.name,vertices:Float64Array.from(m.vertices),normals:Float32Array.from(m.normals),triangles:Uint32Array.from(m.triangles)}));
  const {id,values,bed,rotation,postura,plate}=d,impresion=await pedir(medidor,{mallas,diseno:{id,values,bed,rotation,postura,plate}},mallas.flatMap(m=>[m.vertices.buffer,m.normals.buffer,m.triangles.buffer]));
  return {meshes,impresion,medidas:{...medir(d,{meshes,volumen,medida},fija),...medirImpresion(impresion)}};
 }
 let andando=false,reposo;
 async function seguir(){
  if(andando)return;andando=true;clearTimeout(reposo);
  while(cola.length){const x=cola.shift();if(x.sigue&&!x.sigue()){x.mal(new SinMotor("Ya no hace falta."));continue}try{x.ok(await hacer(x.d,x.impresion))}catch(e){x.mal(e)}}
  // Tras un minuto sin usarlo se libera la memoria.
  andando=false;reposo=setTimeout(cerrar,60000);
 }
 return {
  // «impresion» es con lo que la tarea calcula la masa. «antes» pasa por delante de las que esperan: es la que el profesor quiere ver.
  // «sigue» dice, al llegarle el turno, si aún hace falta.
  construir:(d,{impresion,antes=false,sigue}={})=>new Promise((ok,mal)=>{cola[antes?"unshift":"push"]({d,impresion,ok,mal,sigue});seguir()}),
  // Deja de trabajar y libera la memoria. Lo que esperaba termina con el error «Parado».
  parar(){const resto=cola;cola=[];for(const x of resto)x.mal(new SinMotor("Parado."));soltar(new SinMotor("Parado."))}
 };
}
