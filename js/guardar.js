import {el,boton} from "./dom.js";
// La app instalada en el iPhone no tiene botón de atrás, y allí un archivo descargado ocupa su ventana:
// se entrega con la hoja de compartir del sistema, que también lo guarda en Archivos. En lo demás se descarga como siempre.
const instalada=()=>navigator.standalone===true;
function bajar(blob,nombre){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function cuadro(texto,...botones){
 const d=el("dialog",{style:"max-width:19rem;padding:1.2rem;border:0;border-radius:.8rem;font:1rem/1.45 system-ui,sans-serif;background:#fffef9;color:#132f34",onclose(){this.remove()}},el("p",{texto,role:"status",style:"margin:0 0 1rem;overflow-wrap:anywhere"}));
 for(const b of [...botones,boton("Cerrar",()=>d.close())]){b.style.cssText="display:block;width:100%;min-height:44px;margin-top:.5rem";d.append(b)}
 document.body.append(d);d.showModal();return d;
}
// El iPhone solo abre la hoja justo después de un toque. Si preparar el archivo ha tardado, se pide otro.
async function compartir(f,otraVez){
 try{await navigator.share({files:[f]})}
 catch(e){
  if(e.name==="AbortError")return;
  if(otraVez)return void cuadro("El iPhone no ha podido guardar "+f.name+". Abre Cotas3D en Safari y descárgalo desde allí.");
  const d=cuadro(f.name+" está listo.",boton("Guardar o compartir",()=>{d.close();compartir(f,true)},{clase:"primary"}));
 }
}
export function entregar(blob,nombre){
 if(instalada()){const f=new File([blob],nombre,{type:blob.type||"application/octet-stream"});if(navigator.canShare?.({files:[f]}))return void compartir(f)}
 bajar(blob,nombre);
}
// Los enlaces de descarga que ya están escritos en la página.
export function cuidarDescargas(){
 addEventListener("click",async e=>{
  const a=e.target.closest?.("a[download]");if(!a||!instalada()||e.defaultPrevented||!a.href.startsWith(location.origin))return;
  e.preventDefault();const nombre=a.download||decodeURIComponent(new URL(a.href).pathname.split("/").pop());
  try{const r=await fetch(a.href);if(!r.ok)throw Error();entregar(await r.blob(),nombre)}catch{cuadro("No se ha podido descargar "+nombre+". Comprueba la conexión.")}
 });
}
