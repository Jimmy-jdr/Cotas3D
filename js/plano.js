import {sheet,ratio} from "./sheet.js";
import {svg,pdf,dxf} from "./drawing-export.js";
import {save} from "./exports.js";
const $=id=>document.getElementById(id);
const panel=$("plano");
panel.innerHTML='<h1>Plano de fabricación</h1><article><div class="pinputs" id="sheetFields"></div><div class="actions"><label><input type="checkbox" id="sheetSide"> Perfil derecho</label><label><input type="checkbox" id="sheetHidden" checked> Aristas ocultas</label><button id="planPDF">Descargar PDF</button><button id="planDXF">Descargar DXF</button></div><p id="paperStatus" role="status"></p><div id="paper"></div><p><a href="./dibujo.html">Cómo leer, imprimir y comprobar el plano</a></p></article>';
const now=new Date(),day=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
const fields=[
 ["part","Pieza",[]],["format","Hoja",["A4","A3"]],["orient","Orientación",["Horizontal","Vertical"]],
 ["scale","Escala",["auto","10","5","2","1","0.5","0.2","0.1","0.05"]],["author","Autor del plano",""],["group","Grupo",""],["material","Material del plano",""],["date","Fecha",day],["revision","Revisión","01"],["tolerance","Tol. generales · referencia y clase",""]];
const select=(node,value,caption)=>node.add(new Option(caption,value));
for(const [id,label,initial] of fields){
 const wrap=document.createElement("label");wrap.textContent=label+" ";const choices=Array.isArray(initial);
 const node=document.createElement(choices?"select":"input");node.id="sheet-"+id;
 if(choices){for(const v of initial)select(node,v,id==="scale"?(v==="auto"?"Automática":ratio(+v)):v)}
 else{node.type=id==="date"?"date":"text";node.value=initial;node.maxLength={author:24,group:10,tolerance:28,revision:8,material:18}[id]||24}
 wrap.append(node);$("sheetFields").append(wrap);
}
let drawing=null,state,rev=-1,ask,store,requested=-1,cache=new Map();
const field=id=>$("sheet-"+id);
const index=()=>Number(field("part").value);
function options(){return {...Object.fromEntries(fields.slice(1).map(([id])=>[id,field(id).value])),side:$("sheetSide").checked,hidden:$("sheetHidden").checked,index:index()}}
function empty(message){drawing=null;$("paper").replaceChildren();$("planPDF").disabled=$("planDXF").disabled=true;$("paperStatus").textContent=message}
export function invalidateSheet(){cache.clear();requested=-1;rev=-1;empty("Esperando al sólido CAD…")}
export function openSheet(){
 if(panel.hidden||rev<0)return;
 const i=index(),project=cache.get(i);
 if(!project){if(requested!==i){requested=i;empty("Calculando las vistas a partir del sólido…");ask(i)}return}
 try{drawing=sheet(project,state,options());$("paper").innerHTML=svg(drawing);$("planPDF").disabled=$("planDXF").disabled=false;
 $("paperStatus").textContent=project.name+" · "+ratio(drawing.s)+" en papel · DXF en mm a tamaño real";}
 catch(e){empty(e.message)}
}
export function geometryReady(s,r,names,send,persist){
 state=s;rev=r;ask=send;store=persist;
 const saved=s.drawing||{};
 field("part").replaceChildren();names.forEach((name,i)=>select(field("part"),String(i),name));field("part").value=String(names[saved.index]?saved.index:0);
 for(const [id,,initial] of fields.slice(1)){
 const value=typeof saved[id]==="string"?saved[id]:id==="material"?s.material:Array.isArray(initial)?initial[0]:initial;
 field(id).value=Array.isArray(initial)&&!initial.includes(value)?initial[0]:value.slice(0,field(id).maxLength>0?field(id).maxLength:64);
 }
 $("sheetSide").checked=saved.side===true;$("sheetHidden").checked=saved.hidden!==false;openSheet()
}
export function receiveSheet(data){if(data.rev!==rev)return;if(data.error){if(index()===data.index){requested=-1;empty(data.error)}return}cache.set(data.index,data.result);openSheet()}
panel.addEventListener("input",()=>{if(rev<0)return;state.drawing=options();store();openSheet()});
for(const [id,make,ext] of [["planPDF",pdf,"pdf"],["planDXF",dxf,"dxf"]])$(id).onclick=()=>{if(drawing)save(make(drawing),state.id+"-pieza-"+(index()+1)+"."+ext)};
invalidateSheet();

export function sheetsForArchive(projects){
 const entries={};
 projects.forEach((project,index)=>{
 const page=sheet(project,state,{...options(),index});
 const name=state.id+"-pieza-"+(index+1);
 entries[name+".pdf"]=pdf(page);entries[name+".dxf"]=dxf(page);
 });return entries;
}

export const reportDrawings=projects=>projects.map((project,index)=>sheet(project,state,{...options(),index,scale:"auto"}));
