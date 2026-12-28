import {lesson,fmt} from "./lessons.js";
import {exampleChallenge,assigned,metrics,meets,checkChallenge} from "./challenges.js";
import {studyAnalysis} from "./phase2.js";
import {studyFeature} from "./quality.js";
import {templates,plantilla} from "./templates.js";
import {catalog} from "./catalog.js";
const $=id=>document.getElementById(id);
const node=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
const kinds={reto:"Reto de diseño",plano:"Vistas y cotas",resistencia:"Resistencia de materiales",calidad:"Control dimensional",fabricación:"Orientación y soportes",ra:"Estimación en realidad aumentada",quiz:"Cuestionario de la plantilla"};
export function classroom({abrirArchivo,getState,isValid,navigate,start,openAR,key}){
 const panel=$("ejercicios");
 panel.innerHTML='<h1>Ejercicios</h1><article><div class="pinputs"><label>Actividad<select id="study-kind"></select></label><label>Código de variante<input id="study-code" maxlength="60" value="Aula" autocomplete="off"></label></div><p id="study-model"></p><h2 id="study-title"></h2><p id="study-prompt"></p><div class="actions" id="study-tools"></div><form id="study-form"><div id="study-answers"></div><button class="primary" id="study-check">Comprobar</button></form><div id="study-feedback" role="status"></div><div class="actions"><button id="study-retry" hidden>Volver a intentar</button></div></article><article><div class="actions"><label class="button">Abrir un reto JSON<input type="file" id="reto-import" accept=".json" hidden></label><button type="button" id="irTareas">Crear una tarea para clase</button></div><p id="reto-message" role="status"></p><p><a href="./docs/fase7.html">Guía docente y actividades de ejemplo</a> · <a href="./docs/glosario.html">Glosario CAD y fabricación</a></p><p>Retos de ejemplo: <a href="./ejemplos/reto-nano.json" download>Carcasa Nano (JSON)</a> · <a href="./ejemplos/reto-viga.json" download>Probeta de flexión (JSON)</a></p></article>';
 const kind=$("study-kind"),code=$("study-code"),tools=$("study-tools"),answers=$("study-answers"),feedback=$("study-feedback");
 let area="Inicio";
 let challenge=exampleChallenge,active=false,items=[],criterion=[],justify=false,ready=false;
 try{challenge=checkChallenge(JSON.parse(localStorage.getItem(key+"-reto")));}catch{}
 for(const [k,name] of Object.entries(kinds))kind.add(new Option(name,k));
 const action=(parent,label,fn)=>{const b=node("button",label);b.type="button";b.onclick=fn;parent.append(b);return b};
 const button=(label,fn)=>action(tools,label,fn);
 function masking(on){active=on;$("exerciseToggle").setAttribute("aria-checked",String(on));document.body.classList.toggle("exercise-active",on);document.body.dataset.lesson=on?kind.value:"";$("exercise-return").hidden=!on}
 function visit(k){kind.value=k;masking(true);navigate("Ejercicios")}
 const bar=node("button","Volver al ejercicio");bar.id="exercise-return";bar.hidden=true;bar.onclick=()=>visit(kind.value);$("subsections").after(bar);
 const activities={Inicio:"reto",Diseño:"reto",Fabricación:"fabricación",Cálculos:"resistencia",Plano:"plano",Calidad:"calidad",Descargas:"quiz",Acerca:"quiz"};
 $("exerciseToggle").onclick=()=>{
   if(active){masking(false);if(area==="Ejercicios")navigate("Diseño");}
   else visit(activities[area] || kind.value);
 };
 function show(){
 masking(true);answers.replaceChildren();feedback.replaceChildren();tools.replaceChildren();items=[];criterion=[];justify=false;ready=false;
 $("study-retry").hidden=true;$("study-check").hidden=true;
 const s=getState(),t=plantilla(s.id,s.values),k=kind.value;
 $("study-model").textContent="Diseño abierto · "+t.name;
 $("study-title").textContent=k==="reto"?challenge.title:kinds[k];
 if(!isValid()){$("study-prompt").textContent="Esperando un sólido válido. Si hay un error de geometría, revisa las cotas en Taller.";return}
 if(k==="reto"){
 const labels=metrics(challenge.template);criterion=assigned(challenge,code.value);
 $("study-prompt").textContent=challenge.task;
 const ul=node("ul");for(const r of criterion)ul.append(node("li",labels[r.metric]+" "+r.op+" "+fmt(r.value)));
 if(challenge.component)ul.append(node("li","Incluir la ficha Arduino Nano y utilizar cierre por labio."));
 answers.append(ul);
 const target=templates.find(t=>t.id===challenge.template);
 button("Preparar diseño inicial · "+target.name,()=>start(target,challenge.component));
 if(s.id!==target.id){answers.append(node("p","Para comprobar este reto abre la plantilla "+target.name+"."));return}
 button("Editar mi diseño",()=>navigate("Diseño"));justify=true;
 }else{
 const ex=lesson(k,{s,t,a:studyAnalysis(),f:studyFeature(),code:code.value});
 $("study-prompt").textContent=ex.prompt||ex.message;
 if(ex.need)button("Abrir placa de práctica",()=>start(templates.find(x=>x.id===ex.need)));
 if(!ex.items){if(!ex.need)button("Revisar ajustes",()=>navigate(k==="calidad"?"Calidad":"Cálculos"));return;}
 if(k==="ra")button("Ver en realidad aumentada",openAR);
 if(["plano","ra","fabricación"].includes(k))button("Inspeccionar en 3D",()=>navigate("Diseño"));
 if(k==="fabricación")button("Examinar las capas",()=>navigate("Fabricación"));
 if(k==="resistencia")button("Ajustar el caso de carga",()=>navigate("Cálculos"));
 if(k==="calidad")button("Elegir cota crítica",()=>navigate("Calidad"));
 items=ex.items;justify=ex.justify;
 for(const [i,q] of items.entries()){
 const label=node("label",q.label+(q.unit?" ("+q.unit+")":"")),control=node(q.options?"select":"input");
 if(q.options){control.add(new Option("Elige una respuesta",""));q.options.forEach((o,j)=>control.add(new Option(o,j)))}
 else{control.type="text";control.inputMode="decimal";label.append(node("small",ex.estimate?"Margen: 10 % o 1 mm, el mayor.":"Margen de corrección: ±"+fmt(q.tol)+" "+q.unit))}
 control.required=true;control.id="respuesta-"+i;label.append(control);answers.append(label);
 }
 }
 if(justify){const label=node("label","Justificación del montaje o del laminado (revisión docente)"),ta=node("textarea");ta.id="study-reason";ta.required=true;ta.maxLength=1500;label.append(ta);answers.append(label)}
 ready=true;$("study-check").hidden=false;
 }
 function check(event){
 event.preventDefault();if(!ready||!isValid())return;
 const lines=[];let passed=0;const s=getState();
 if(kind.value==="reto"){
 const a=studyAnalysis(),v=s.values,labels=metrics(s.id);
 const checks=criterion.map(r=>{const n=r.metric==="mass"?a?.mass:r.metric==="safety"?(a?.beam?.withinModel?a.beam.n:undefined):v[r.metric];return [meets(n,r.op,r.value),labels[r.metric]+": "+(Number.isFinite(n)?fmt(n):"sin cálculo válido")+" (objetivo "+r.op+" "+fmt(r.value)+")."]});
 if(challenge.component){checks.push([v.closure==="Labio","Cierre por labio."]);const c=catalog.find(c=>c.id===challenge.component);checks.push([s.placements?.some(p=>p.component.id===c.id&&["w","d","h"].every(k=>p.component[k]===c[k])),"Ficha y envolvente de "+c.name+"."])}
 for(const [ok,msg] of checks){if(ok)passed++;lines.push((ok?"Cumple. ":"Revisa. ")+msg)}
 }else{
 for(const [i,q] of items.entries()){
 const field=$("respuesta-"+i),raw=field.value.trim(),n=Number(raw.replace(",","."));
 if(!q.options&&(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(raw)||!Number.isFinite(n))){field.focus();feedback.textContent="Introduce un número válido en «"+q.label+"».";return}
 const ok=q.options?q.correct.includes(n):Math.abs(n-q.value)<=q.tol+1e-9;
 if(ok)passed++;lines.push((ok?"Correcto. ":"Revisa. ")+q.label+" → "+(q.options?q.correct.map(i=>q.options[i]).join(" / "):fmt(q.value,5)+" "+q.unit)+". "+q.why);
 }
 }
 feedback.replaceChildren(node("h3",passed+" de "+lines.length+" criterios cumplidos"));
 const ul=node("ul");lines.forEach(x=>ul.append(node("li",x)));feedback.append(ul);
 if(justify)feedback.append(node("p","Para la revisión docente: "+$("study-reason").value));
 const page={plano:"Plano",resistencia:"Cálculos",fabricación:"Fabricación",calidad:"Calidad",ra:"Diseño",reto:"Cálculos"}[kind.value];
 if(page)action(feedback,"Consultar resultados en "+page,()=>{masking(false);navigate(page)});
 $("study-check").hidden=true;$("study-retry").hidden=false;answers.querySelectorAll("input,select,textarea").forEach(e=>e.disabled=true);
 }
 $("study-form").onsubmit=check;kind.onchange=show;code.oninput=show;$("study-retry").onclick=show;
 $("irTareas").onclick=()=>{navigate("Tareas");const d=$("tarea-editor");d.open=true;d.querySelector("summary").focus()};
 $("reto-import").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{$("reto-message").textContent="";await abrirArchivo(f)}catch(error){$("reto-message").textContent=error.message}};
 // Los retos anteriores se abren igual, con los mismos datos para cada código.
 const reto=c=>{challenge=c;try{localStorage.setItem(key+"-reto",JSON.stringify(c))}catch{}visit("reto");$("reto-message").textContent="Reto abierto: «"+c.title+"»."};
 return {opened(name){area=name;if(name==="Ejercicios")show()},changed(){if(!panel.hidden)show()},reto,get active(){return active}};
}
