import {PROJECT} from "./config.js";
import {pagedPDF} from "./drawing-export.js";
import {escritor} from "./paginas.js";
import {reportMeasurements} from "./quality.js";
import {interviene} from "./libre.js";
const $=id=>document.getElementById(id);
// Lo que una tarea pide calcular no sale resuelto en la ficha.
const tapa=k=>(document.body.dataset.oculta||"").split(" ").includes(k);
export function reportPages(s,t){
 const {pages,start,line,heading}=escritor(PROJECT.name+"  /  Ficha técnica",n=>PROJECT.author+"   |   v"+PROJECT.version+"   |   "+n);
 start();line(t.name,5.4);line(new Date().toLocaleDateString("es-ES")+" · "+s.material+" · "+s.plate);
 heading("Diseño y fabricación");line(t.goal);
 for(const p of t.params.filter(p=>s.id!=="libre"||interviene(s.values,p.id)))line(p.label+" = "+s.values[p.id]+(typeof p.value==="number"&&p.step!==1?" mm":""));
 for(const p of s.placements||[])line(p.component.name+" · "+[p.component.w,p.component.d,p.component.h].join(" × ")+" mm · posición XY "+p.x+", "+p.y+" mm · giro "+p.turn+"°");
 line("Placa "+s.bed.join(" × ")+" mm · giro "+s.rotation+"° · boquilla "+s.nozzle+" mm · capa "+s.layer+" mm · holgura global "+s.tolerance+" mm.");
 if(tapa("tamano"))line("Medidas: dato de la tarea.");else{const c=[...$("cuerpos").children].map(n=>n.textContent);line($("dims").querySelector("h3").textContent+": "+(c.length?c.join("; ")+". Todo junto, como se ve: ":"")+$("envelope").textContent+".")}line($("fit").textContent);line($("phase5notes").textContent);
 heading("Estimación de laminado");line(tapa("masa")?"Dato de la tarea: calcúlalo tú.":$("usage").textContent);
 for(const p of $("paraImprimir").querySelectorAll(".postura"))line([...p.querySelectorAll("h4,.titular>span:last-child,.detalle")].map(x=>x.textContent).join(". ").replaceAll("..","."));
 line("Relleno "+$("fill").value+" % · perímetros "+$("loops").value+" · densidad "+$("density").value+" g/cm³ · caudal "+$("flow").value+" mm³/s. Confirmar en Bambu Studio.");
 for(const li of $("warnings").children)line(li.textContent.replace(/Glosario$/,""));
 heading("Modelo de flexión");line("Viga rectangular idealizada. Identifica y justifica la sección antes de aplicar el resultado a la pieza.");line($("verdict").textContent);line($("steps").textContent);
 heading("Control dimensional");const rows=reportMeasurements(s);
 if(!rows.length)line("Sin mediciones guardadas para este diseño y perfil de impresión.");
 for(const r of rows){line(r.date.slice(0,10)+" · "+r.label+" · nominal "+r.nominal+" mm · lectura "+r.measured+" mm · desviación "+Number(r.delta.toFixed(4))+" mm.");line("Error relativo "+Number(r.relative.toFixed(3))+" %.");line("Límites "+(r.low??"sin definir")+" / "+(r.high??"sin definir")+" mm · U "+(r.U??"sin indicar")+" mm · "+r.decision);line([r.profile.printer,r.profile.filament,r.profile.conditions,r.note].filter(Boolean).join(" · "))}
 return pages;
}
export const fichaPDF=(pages,drawings)=>pagedPDF([...pages,...drawings]);
