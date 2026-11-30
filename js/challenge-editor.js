import {checkChallenge,metrics} from "./challenges.js";
import {templates} from "./templates.js";
import {save} from "./exports.js";
export function challengeEditor(host,initial,apply){
 host.innerHTML='<summary>Editor de retos del profesor</summary><div class="pinputs"><label>Título<input id="reto-title" maxlength="100"></label><label>Plantilla<select id="reto-template"></select></label><label>Enunciado<textarea id="reto-task" maxlength="1500"></textarea></label><label id="nanoLabel"><input type="checkbox" id="reto-nano"> Requerir Arduino Nano y cierre por labio</label></div><div id="reto-rules"></div><div class="actions"><button id="reto-add">Añadir criterio</button><button id="reto-use">Aplicar al aula</button><button id="reto-export">Exportar reto JSON</button><label class="button">Importar reto JSON<input type="file" id="reto-import" accept=".json" hidden></label></div><p id="reto-message" role="status"></p>';
 const $=id=>document.getElementById(id),type=$("reto-template"),rows=$("reto-rules"),message=$("reto-message");
 for(const t of templates)type.add(new Option(t.name,t.id));
 function add(r){
 if(rows.children.length>=12){message.textContent="Máximo doce criterios.";return}
 const row=document.createElement("fieldset");row.className="pinputs";
 row.innerHTML='<legend>Criterio</legend><label>Magnitud<select></select></label><label>Operador<select></select></label><label>Objetivo<input type="number" step="any" value="1"></label><label>Variación ± por código<input type="number" min="0" step="any" value="0"></label><button>Quitar criterio</button>';
 const [metric,op]=row.querySelectorAll("select"),[value,variation]=row.querySelectorAll("input");
 for(const [id,name] of Object.entries(metrics(type.value)))metric.add(new Option(name,id));
 for(const symbol of [">=","<=","=","<",">"])op.add(new Option(symbol,symbol));
 if(r){metric.value=r.metric;op.value=r.op;value.value=r.target;variation.value=r.variation}
 row.querySelector("button").onclick=()=>row.remove();rows.append(row);
 }
 function load(c){type.value=c.template;$("reto-title").value=c.title;$("reto-task").value=c.task;$("reto-nano").checked=c.component==="nano";$("nanoLabel").hidden=type.value!=="carcasa";rows.replaceChildren();c.rules.forEach(add)}
 function read(){
 const rules=Array.from(rows.children,row=>{const [metric,op]=row.querySelectorAll("select"),[n,d]=row.querySelectorAll("input");return {metric:metric.value,op:op.value,target:n.valueAsNumber,variation:d.valueAsNumber}});
 return checkChallenge({format:"cotas3d-reto-1",title:$("reto-title").value.trim(),task:$("reto-task").value.trim(),template:type.value,component:type.value==="carcasa"&&$("reto-nano").checked?"nano":"",rules});
 }
 type.onchange=()=>{rows.replaceChildren();add();$("nanoLabel").hidden=type.value!=="carcasa"};
 $("reto-add").onclick=()=>add();
 $("reto-use").onclick=()=>{try{apply(read());message.textContent="Reto aplicado."}catch(e){message.textContent=e.message}};
 $("reto-export").onclick=()=>{try{save(new Blob([JSON.stringify(read(),null,2)],{type:"application/json"}),"reto-docente.json");message.textContent="Reto exportado."}catch(e){message.textContent=e.message}};
 $("reto-import").onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>32000)throw Error("El límite del reto es 32 kB.");const c=checkChallenge(JSON.parse(await f.text()));load(c);apply(c);message.textContent="Reto importado y aplicado."}catch(error){message.textContent=error.message}e.target.value=""};
 load(initial);
}
