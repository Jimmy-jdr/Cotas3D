import {medirDiseno} from "./postura.js";
import {preparada} from "./postura-textos.js";
// Proceso aparte: medir una pieza grande puede tardar segundos en un móvil y no debe parar la página.
let medidos=null,actual=0;
self.onmessage=({data:{rev,mallas,diseno}})=>{
 try{
  if(mallas){medidos=medirDiseno(diseno.id,diseno.values,mallas);actual=rev}
  if(rev===actual&&medidos)self.postMessage({rev,...preparada(medidos,diseno)});
 }catch(e){self.postMessage({rev,error:e.message||"No se ha podido medir la pieza."})}
};
