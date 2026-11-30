import {inspect,features} from "./metrology.js";
import {PROJECT} from "./config.js";
import {save} from "./exports.js";
const $=id=>document.getElementById(id),prefix=PROJECT.name+"-metrologia/";
const fmt=(v,n=3)=>v.toLocaleString("es-ES",{maximumFractionDigits:n});
const fields=(array)=>array.map(([id,label,type])=>'<label>'+label+'<input id="q-'+id+'" '+(type==="n"?'type="number" step="any" min="0"':'maxlength="70"')+'></label>').join("");
$("calidad").querySelector("h1").insertAdjacentHTML("afterend",'<article><h2>Inspección dimensional</h2><label>Cota crítica <select id="q-feature"></select></label><canvas id="q-part" width="640" height="230" aria-label="Vista de la pieza con la cota seleccionada"></canvas><p id="q-nominal"></p><div class="pinputs">'+fields([["m","Lectura del calibre (mm)","n"],["lo","Límite inferior (mm)","n"],["hi","Límite superior (mm)","n"],["u","Incertidumbre expandida U (mm, opcional)","n"]])+'</div><p id="q-result" role="status"></p><p id="q-correction"></p><h2>Perfil de impresión</h2><label>Recuperar perfil <select id="q-profiles"></select></label><div class="pinputs">'+fields([["printer","Impresora / identificador"],["spool","Filamento / referencia"],["conditions","Condiciones (temperatura, orientación, etc.)"],["note","Observación de esta impresión"]])+'</div><p id="q-process"></p><button id="q-save">Guardar medición</button> <span id="q-status" role="status"></span></article>');
$("calidad").insertAdjacentHTML("beforeend",'<article class="p2"><h2>Historial del perfil</h2><p id="q-series"></p><canvas id="q-plot" width="640" height="170" aria-label="Evolución de la desviación en mm"></canvas><div id="q-table"></div><button id="q-export">Descargar historial del perfil (JSON)</button><p><a href="./calidad.html">Guía práctica de medición y corrección</a></p></article>');
let design,meshes=[],dims=[],current,lastSetup="",persist,stored=[];
const val=k=>$("q-"+k).value.trim();
function profile(){
 return {plate:design.plate,material:design.material,printer:val("printer"),filament:val("spool"),conditions:val("conditions"),nozzle:design.nozzle,layer:design.layer,rotation:design.rotation};
}
const profileKey=p=>JSON.stringify([p.plate,p.material,p.printer,p.filament,p.conditions,p.nozzle,p.layer,p.rotation]);
function read(){
 stored=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k?.startsWith(prefix))continue;
 try{const row=JSON.parse(localStorage.getItem(k));if(row?.profile&&row.date)stored.push(row)}catch{}}}catch{}
 stored.sort((a,b)=>a.date.localeCompare(b.date));
}
function history(){
 if(!design||!current)return;read();const p=profile(),key=profileKey(p),profiles=new Map(stored.map(r=>[profileKey(r.profile),r.profile]));
 const menu=$("q-profiles");menu.replaceChildren(new Option("Perfil de trabajo",""));
 for(const [k,pr] of profiles){if(pr.plate!==p.plate||pr.material!==p.material||pr.nozzle!==p.nozzle||pr.layer!==p.layer||pr.rotation!==p.rotation)continue;
 menu.add(new Option([pr.printer,pr.filament,pr.conditions].filter(Boolean).join(" · "),k))}
 menu.value=profiles.has(key)?key:"";
 const rows=stored.filter(r=>profileKey(r.profile)===key),series=rows.filter(r=>r.type==="medida"&&r.template===design.id&&r.feature===current.key&&r.nominal===current.n);
 const fit=rows.filter(r=>r.type==="encaje").at(-1);
 $("q-series").textContent="Serie de "+current.label+" · nominal "+fmt(current.n)+" mm · "+series.length+" mediciones."+(fit?" Última holgura elegida: "+fmt(fit.gap)+" mm.":"");
 const c=$("q-plot"),ctx=c.getContext("2d"),W=c.width,H=c.height;ctx.fillStyle="#122c32";ctx.fillRect(0,0,W,H);
 const pts=series.slice(-40),range=pts.reduce((m,r)=>Math.max(m,Math.abs(r.delta)),.01);
 ctx.font="15px sans-serif";ctx.fillStyle="#edf8f4";ctx.fillText("+ / − "+fmt(range)+" mm",8,20);
 ctx.strokeStyle="#98b7af";ctx.beginPath();ctx.moveTo(8,H/2);ctx.lineTo(W-8,H/2);ctx.stroke();
 const coords=pts.map((r,i)=>[20+(W-40)*i/Math.max(1,pts.length-1),H/2-r.delta/range*(H/2-30)]);
 ctx.strokeStyle="#72d8c6";ctx.beginPath();coords.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 ctx.fillStyle="#ffc66a";for(const [x,y] of coords){ctx.beginPath();ctx.arc(x,y,4,0,2*Math.PI);ctx.fill()}
 const table=document.createElement("table");function row(values,header=false){const tr=table.insertRow();for(const s of values){const td=document.createElement(header?"th":"td");td.textContent=s;tr.append(td)}}
 row(["Fecha","Cota / ensayo","Lectura (mm)","Δ (mm)","Resultado"],true);
 for(const r of rows.slice(-50).reverse())row([new Date(r.date).toLocaleString("es-ES"),r.label||"Ensayo de encaje",fmt(r.measured??r.gap),r.type==="medida"?fmt(r.delta):"—",r.decision||"Holgura elegida"]);
 $("q-table").replaceChildren(table);$("q-export").disabled=!rows.length;
}
function preview(){
 const f=current,m=meshes[f.part],ax=f.plane==="XZ"?2:1,depth=ax===2?1:2;
 const points=[],verts=m.vertices;let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
 for(let i=0;i<verts.length;i+=3){const x=verts[i],y=verts[i+ax];xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);points.push([x,y,verts[i+depth]])}
 const c=$("q-part"),ctx=c.getContext("2d"),s=Math.min((c.width-80)/Math.max(.01,xmax-xmin),(c.height-55)/Math.max(.01,ymax-ymin));
 const xy=p=>[(p[0]-(xmin+xmax)/2)*s+c.width/2,c.height/2-(p[1]-(ymin+ymax)/2)*s];ctx.fillStyle="#e3efea";ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle="#4fae9f";
 for(let i=0;i<m.triangles.length;i+=3){const a=xy(points[m.triangles[i]]),b=xy(points[m.triangles[i+1]]),d=xy(points[m.triangles[i+2]]);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...d);ctx.closePath();ctx.fill()}
 const a=xy(f.a),b=xy(f.b);ctx.strokeStyle="#883900";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();for(const pt of [a,b]){ctx.beginPath();ctx.arc(...pt,4,0,2*Math.PI);ctx.fillStyle="#883900";ctx.fill()}
 $("q-nominal").textContent=f.label+" · "+fmt(f.n)+" mm nominales · vista "+f.plane;
}
function optional(k){if($("q-"+k).validity.badInput)throw Error("Revisa el número introducido.");return val(k)===""?null:$("q-"+k).valueAsNumber}
function reading(){const n=current.n,m=optional("m"),lo=optional("lo"),hi=optional("hi"),U=optional("u");return {nominal:n,measured:m,low:lo,high:hi,U,...inspect(n,m,lo,hi,U)}}
function result(){
 if(!current)return;$("q-save").disabled=true;$("q-correction").textContent="";
 try{const r=reading();$("q-result").textContent=r.decision+" · Δ "+fmt(r.delta)+" mm · |Δ| "+fmt(r.absolute)+" mm · desviación relativa "+fmt(r.relative)+" %.";
 let suggestion="";
 if(!r.decision.toLowerCase().includes("dentro")&&!r.decision.startsWith("Indeterminado")&&r.absolute>1e-9&&(!r.U||r.absolute>r.U)){
 if(["agujero","exterior"].includes(current.kind))suggestion="Ensayo de corrección XY en Bambu Studio: variar la compensación de "+(current.kind==="agujero"?"agujeros":"contorno exterior")+" en "+fmt(-r.delta/2)+" mm por lado. Verifica con otra impresión y mide también la pieza de acoplamiento.";
 else if(current.kind==="longitud")suggestion="Si varias longitudes del mismo eje confirman un sesgo proporcional, prueba un factor de escala de "+fmt(100*r.nominal/r.measured)+" % respecto al tamaño actual. Una lectura aislada no identifica contracción.";
 else suggestion="Repite la medida y comprueba orientación y altura de capa antes de cambiar el proceso.";
 }
 $("q-correction").textContent=suggestion;$("q-save").disabled=false;
 }catch(e){$("q-result").textContent=e.message}
}
function record(type,data){if(!design||!val("printer")||!val("spool"))throw Error("Identifica la impresora y el filamento antes de guardar.");
 const entry={type,date:new Date().toISOString(),profile:profile(),template:design.id,parameters:{...design.values},placements:design.placements,rotation:design.rotation,note:val("note"),...data};
 try{localStorage.setItem(prefix+crypto.randomUUID(),JSON.stringify(entry))}catch{throw Error("El navegador no ha podido guardar el registro. Comprueba el espacio disponible.")}
 design.qualityProfile=entry.profile;persist?.();history();
}
export function saveFit(gap){record("encaje",{gap})}
$("q-save").onclick=()=>{try{record("medida",{feature:current.key,label:current.label,...reading()});$("q-status").textContent="Medición guardada.";$("q-save").disabled=true}catch(e){$("q-status").textContent=e.message}};
$("q-export").onclick=()=>save(new Blob([JSON.stringify(stored.filter(r=>profileKey(r.profile)===profileKey(profile())),null,2)],{type:"application/json"}),"historial-calidad.json");
const qpanel=$("calidad");
qpanel.addEventListener("input",e=>{if(!current)return;$("q-status").textContent="";
 if(e.target.id==="q-feature"){current=dims[+$("q-feature").value];for(const k of ["m","lo","hi","u"])$("q-"+k).value="";preview();history()}
 if(e.target.id==="q-profiles"&&val("profiles")){const pr=stored.find(r=>profileKey(r.profile)===val("profiles"))?.profile;if(pr){$("q-printer").value=pr.printer;$("q-spool").value=pr.filament;$("q-conditions").value=pr.conditions;history()}}
 if(["q-printer","q-spool","q-conditions"].includes(e.target.id))history();result();
});
window.addEventListener("storage",e=>{if(e.key?.startsWith(prefix))history()});
export function qualityPending(){current=null;design=null;$("q-save").disabled=$("applyGap").disabled=$("q-export").disabled=true;
 for(const id of ["q-nominal","q-result","q-correction","q-table","q-series","q-status"])$(id).replaceChildren();
 for(const id of ["q-plot","q-part"]){const c=$(id);c.getContext("2d").clearRect(0,0,c.width,c.height)}}
export function qualityReady(s,m,onPersist){
 const setup=JSON.stringify([s.id,s.values,s.plate,s.material,s.layer,s.nozzle,s.rotation]),prior=lastSetup;lastSetup=setup;design=s;meshes=m;persist=onPersist;
 const old=current?.key||$("q-feature").selectedOptions[0]?.dataset.key;
 dims=features(s,m);const select=$("q-feature");select.replaceChildren();
 dims.forEach((f,i)=>{const o=new Option(f.label,i);o.dataset.key=f.key;select.add(o)});
 const pos=dims.findIndex(f=>f.key===old);select.value=String(Math.max(0,pos));current=dims[+select.value];
 if(setup!==prior){for(const k of ["m","lo","hi","u","note"])$("q-"+k).value="";$("q-status").textContent="";
 const pr=s.qualityProfile||{};$("q-printer").value=pr.plate===s.plate?pr.printer:s.plate;$("q-spool").value=pr.material===s.material?pr.filament:s.material;$("q-conditions").value=pr.conditions||""}
 $("q-process").textContent="Boquilla "+fmt(s.nozzle)+" mm · capa "+fmt(s.layer)+" mm · giro Z "+fmt(s.rotation)+"°.";
 const gap=s.tolerance.toFixed(2);if([...$("gap").options].some(o=>o.value===gap))$("gap").value=gap;
 $("applyGap").disabled=false;preview();result();history();
}

export const studyFeature=()=>current;

export function reportMeasurements(s){
 read();const key=profileKey(profile());
 return stored.filter(r=>r.type==="medida"&&r.template===s.id&&profileKey(r.profile)===key&&Object.entries(s.values).every(([k,v])=>r.parameters?.[k]===v)&&JSON.stringify(r.placements)===JSON.stringify(s.placements));
}
