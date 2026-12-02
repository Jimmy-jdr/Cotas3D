import {catalog,checkComponent,firstPlacement,layout,conflicts} from "./catalog.js";
import {save} from "./exports.js";
const $=id=>document.getElementById(id),key="Cotas3D-componentes-v1";
function customs(){try{return JSON.parse(localStorage.getItem(key)||"[]").filter(c=>{try{checkComponent(c);return true}catch{return false}})}catch{return []}}
export function componentPanel(getState,commit,pendiente){
 const host=document.createElement("details");host.open=true;host.id="componentPanel";$("fields").closest("details").before(host);
 host.innerHTML='<summary>Biblioteca y montaje</summary><p>Medidas orientativas; comprueba con el calibre tu modelo concreto.</p><label>Ficha <select id="catalogue"></select></label> <button id="addBoard">Añadir a la caja</button><label>Componente colocado <select id="placed"></select></label><div class="pinputs" id="compFields"></div><div class="actions"><label><input type="checkbox" id="c-window"> Abrir la pared frente al conector</label><button id="applyBoard">Aplicar cambios</button><button id="removeBoard">Retirar</button><button id="newBoard">Nueva ficha</button><button id="saveBoard">Guardar como ficha propia</button><button id="exportBoard">Exportar ficha JSON</button><label class="button">Importar ficha JSON<input type="file" id="importBoard" accept=".json" hidden></label></div><p id="compMessage" role="status"></p>';
 const defs=[["name","Modelo o variante"],["source","Fuente o medición"],["w","Largo X (mm)"],["d","Ancho Y (mm)"],["h","Altura total (mm)"],["holes","Centros PCB (x,y; x,y) en mm"],["port","Ancho del conector (0 si no hay)"],["portH","Alto del conector"],["portY","Centro Y del conector"],["portZ","Altura de su base sobre el PCB"],["keep","Espacio para cable (mm)"],["x","Posición X"],["y","Posición Y"],["turn","Giro (0, 90, 180, 270°)"]];
 for(const [id,title] of defs){const l=document.createElement("label");l.textContent=title;const i=document.createElement("input");i.id="c-"+id;if(!["name","source","holes"].includes(id)){i.type="number";i.step="any"}const err=document.createElement("small");err.className="field-error";err.id="error-c-"+id;i.setAttribute("aria-describedby",err.id);l.append(i,err);$("compFields").append(l)}
 let selected=0,all=[];
 function menu(){all=[...catalog,...customs()];$("catalogue").replaceChildren(...all.map((c,i)=>new Option(c.name,i)))}
 function fill(){pendiente(false);clearErrors();const p=getState().placements?.[selected]||firstPlacement();$("c-window").checked=p.component.window!==false;for(const [k] of defs)$("c-"+k).value=k==="holes"?p.component.holes.map(h=>h.join(",")).join("; "):p[k]??p.component[k];}
 function edit(){const c={id:"medido",window:$("c-window").checked};let p={component:c};for(const [k] of defs){const i=$("c-"+k);
 if(["x","y","turn"].includes(k))p[k]=i.valueAsNumber;
 else if(k==="holes")c.holes=i.value.trim()?i.value.split(";").map(pair=>pair.trim().split(",").map(s=>s.trim()?Number(s):NaN)):[];
 else c[k]=i.type==="number"?i.valueAsNumber:i.value.trim()}checkComponent(c);layout([p],8,2);return p}
 function clearErrors(){for(const [k] of defs){$("c-"+k).removeAttribute("aria-invalid");$("error-c-"+k).textContent="";}}
 let changedField;
 $("compFields").addEventListener("input",e=>{changedField=e.target.id.slice(2);pendiente(true)});
 $("c-window").onchange=()=>pendiente(true);
 function action(id,fn){$(id).onclick=()=>{clearErrors();try{fn();$("compMessage").textContent="Cambios registrados."}catch(e){$("compMessage").textContent=e.message;const key=e.campos?.includes(changedField)?changedField:e.campos?.[0];if($("error-c-"+key)){$("error-c-"+key).textContent=e.message;$("c-"+key).setAttribute("aria-invalid","true");$("c-"+key).focus();}}}}
 function write(placements){const s=getState();layout(placements,s.values.margin,s.values.wall);commit({...s,placements})}
 action("applyBoard",()=>{const p=[...getState().placements];p[selected]=edit();write(p)});
 action("addBoard",()=>{const p=getState().placements,c=all[+$("catalogue").value];const x=Math.max(0,...p.map(a=>a.x+(a.turn%180?a.component.d:a.component.w)))+5;selected=p.length;write([...p,{component:structuredClone(c),x,y:0,turn:0}])});
 action("removeBoard",()=>{const p=getState().placements.filter((_,i)=>i!==selected);if(!p.length)throw Error("Añade otra ficha antes de retirar la última.");selected=0;write(p)});
 function register(c){checkComponent(c);const list=customs().filter(x=>x.name!==c.name);list.push(c);localStorage.setItem(key,JSON.stringify(list));menu();$("catalogue").value=all.length-1}
 $("newBoard").onclick=()=>{pendiente(true);const blank={name:"",source:"Medición con calibre",w:30,d:20,h:8,holes:"",port:0,portH:0,portY:10,portZ:0,keep:0,x:0,y:0,turn:0};for(const [k,val] of Object.entries(blank))$("c-"+k).value=val;
 $("c-window").checked=false;$("c-name").focus();$("compMessage").textContent="Completa la ficha, guárdala y pulsa Añadir a la caja."};
 action("saveBoard",()=>register(edit().component));action("exportBoard",()=>save(new Blob([JSON.stringify(edit().component,null,2)],{type:"application/json"}),"componente.json"));
 $("importBoard").onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>50000)throw Error("Ficha demasiado grande.");register(JSON.parse(await f.text()));$("compMessage").textContent="Ficha importada. Pulsa Añadir a la caja."}catch(err){$("compMessage").textContent=err.message}e.target.value=""};
 $("placed").onchange=()=>{selected=+$("placed").value;fill()};menu();
 return ()=>{const s=getState();host.hidden=s.id!=="carcasa";if(host.hidden)return;selected=Math.min(selected,s.placements.length-1);
 $("placed").replaceChildren(...s.placements.map((p,i)=>new Option((i+1)+". "+p.component.name,i)));$("placed").value=selected;fill()};
}
export function fitNotes(s){
 const v=s.values,L=layout(s.placements,v.margin,v.wall),warnings=conflicts(L);
 for(const p of L.parts){
 if(!p.holes.length)warnings.push(p.component.name+": ficha sin agujeros de montaje; define una sujeción compatible.");
 if(p.component.port&&p.component.window!==false){const distance=({0:p.x,90:p.y,180:L.W-p.x-p.w,270:L.D-p.y-p.d})[p.turn];warnings.push(p.component.name+": distancia del conector al exterior "+distance.toFixed(1)+" mm. Comprueba alcance del enchufe y acceso a la ventana.");}
 if(p.component.port&&p.component.window===false){const [x,y]=p.socket,c=p.component;
 const available=({0:x-v.wall,90:y-v.wall,180:L.W-v.wall-x,270:L.D-v.wall-y})[p.turn];if(available<c.keep)warnings.push(c.name+": la pared invade la reserva interior del cable; aumenta el margen.");}
 if(v.closure==="Tornillos"){const dia=Number(v.screw.slice(1)),r=Math.max((v.insert==="Inserto térmico"?v.insertD:dia*.82)/2+1.5,3),off=v.wall+r-.4;
 for(const x of [off,L.W-off])for(const y of [off,L.D-off])if(Math.hypot(x-Math.max(p.x,Math.min(x,p.x+p.w)),y-Math.max(p.y,Math.min(y,p.y+p.d)))<r)warnings.push(p.component.name+": un poste de cierre invade la envolvente; aumenta el margen.");}
 }
 return warnings;
}
