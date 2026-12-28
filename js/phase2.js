import {analyse,estimate,slice,bridgeCandidates} from "./manufacturing.js";
import {profiles,beam} from "./mechanics.js";
import {DENSIDAD} from "./lista-imprimir.js";
const $=id=>document.getElementById(id);
const fmt=(v,n=2)=>v.toLocaleString("es-ES",{maximumFractionDigits:n});
const num=(id,label,v,min,max,step)=>'<label>'+label+' <input id="'+id+'" type="number" value="'+v+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>';
const input=id=>$(id).valueAsNumber;
const select=(id,label,options)=>'<label>'+label+' <select id="'+id+'">'+options.map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join("")+'</select></label>';
const fab=$("fabricación"),calc=$("cálculos");
fab.insertAdjacentHTML("beforeend",'<article class="p2"><h2>Sección por capas</h2><p id="layerPlate"></p><canvas id="layerView" width="700" height="320"></canvas><div class="actions"><button id="play">Reproducir</button><label>Capa <input id="layerNo" type="range" min="1" value="1"></label><output id="layerText"></output></div><small>Contorno a media capa. Verde: sección. Ámbar: cara descendente con inclinación superior a 45° respecto a la vertical. Violeta: candidato a puente superior a 20 mm entre apoyos. Rosa: pared nominal fina del casquillo o distanciador.</small></article><article class="p2"><h2>Comparar los tres ejes</h2><div id="comparison"></div><h2>Avisos y ajustes de laminado</h2><ul id="warnings"></ul></article>');
calc.querySelector("article").innerHTML='<h2>Consumo estimado</h2><div class="pinputs">'+num("fill","Relleno (%)",20,0,100,1)+num("loops","Perímetros",3,1,15,1)+num("density","Densidad (g/cm³)",1.24,.1,5,.01)+num("flow","Caudal medio (mm³/s)",6,.1,60,.1)+num("delay","Tiempo auxiliar (s/capa)",2,0,120,.1)+'</div><p id="usage"></p><p class="nota" data-masa-tarea hidden></p><small>Confirma material, soportes y tiempo con la previsualización de Bambu Studio.</small>';
calc.insertAdjacentHTML("beforeend",'<article class="p2"><h2>¿Aguanta?</h2><p>Modela el brazo recto de un soporte como una viga rectangular. Introduce las cotas de su sección crítica y la distancia hasta la carga. Ganchos curvos, abrazaderas, tornillos y concentraciones de tensión requieren otro modelo.</p><div class="pinputs">'+select("support","Apoyo",[["cant","Voladizo"],["simple","Biapoyada"]])+select("mat","Filamento de referencia",Object.entries(profiles).map(([k,p])=>[k,p.name]))+select("axis","Eje longitudinal de la viga",[["XY","Paralelo a las capas (XY)"],["Z","Perpendicular a las capas (Z)"]])+num("L","Longitud libre o luz L (mm)",100,1,1000,.1)+num("a","Posición de la carga a (mm)",50,.1,1000,.1)+num("b","Ancho b (mm)",20,.1,500,.1)+num("h","Canto h (mm)",8,.1,500,.1)+num("F","Fuerza F (N)",10,.01,10000,.01)+num("skins","Capas en cada cara superior e inferior",4,1,100,1)+num("target","Coeficiente objetivo del ejercicio",2,1,20,.1)+'</div><p id="verdict" role="status"></p><canvas id="momentPlot" width="740" height="100" style="width:100%;max-width:740px" aria-label="Momento flector a lo largo de la viga"></canvas><details><summary>Informe de cálculo paso a paso</summary><pre id="steps"></pre><button id="printBeam">Imprimir informe / Guardar PDF</button></details><p><a href="./metodo.html">Método, límites y referencias técnicas</a></p></article>');
const controls=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis"];
let summary=null;
export const studyAnalysis=()=>summary;
let persist=()=>{};
function remember(){if(state){state.analysis={...(state.analysis?.up?{up:state.analysis.up}:{}),...Object.fromEntries(controls.map(id=>[id,$(id).value])),designMaterial:state.material};persist()}}
let state,models,impresa,volume,timer,thin=false,lastMaterial;
function stop(){clearInterval(timer);timer=null;$("play").textContent="Reproducir"}
// Las capas son las de la placa que se ve en Diseño, en la postura con la que se imprime.
const vista=()=>impresa?.modelo||models.Z;
const capas=()=>(impresa?.altos||[models.Z.size[2]]).reduce((n,h)=>n+Math.max(1,Math.ceil((h-1e-7)/state.layer)),0);
function layer(){if(!models)return;const m=vista(),i=+$("layerNo").value,H=state.layer;const z=(Math.min(i*H,m.size[2])+(i-1)*H)/2;
 const bridges=bridgeCandidates(m,m.low[2]+z,m.low[2]+(i-1.5)*H);slice($("layerView"),m,m.low[2]+z,thin,bridges);$("layerText").textContent=i+" / "+$("layerNo").max+" · Z "+fmt(z)+" mm"+(bridges.length?" · Puente largo: revisa la dirección de extrusión y los soportes.":"");}
function draw(){
 summary=null;
 $("momentPlot").getContext("2d").clearRect(0,0,740,100);
 if(!models)return;
 const m=vista(),count=x=>Math.max(1,Math.ceil((x.size[2]-1e-7)/state.layer));
 $("layerNo").max=count(m);
 const wall=((state.values.outer??state.values.flat)-state.values.bore)/2;
 thin=Number.isFinite(wall)&&wall<2*state.nozzle;layer();
 const settings=["fill","loops","density","flow","delay","skins","L","a","b","h","F","target"];
 const bad=settings.find(id=>!$(id).validity.valid||!Number.isFinite(input(id)));
 if(bad){$("usage").textContent=$("verdict").textContent="Revisa el valor de "+$(bad).parentElement.textContent.trim();$("steps").textContent=$("comparison").textContent=$("warnings").textContent="";return}
 const mass=(x,n)=>estimate(volume,x.area,state.nozzle,input("loops"),input("fill"),input("density"),input("flow"),n,input("delay"));
 const e=mass(models.Z,capas());
 summary={mass:e.mass,risk:Object.fromEntries(Object.entries(models).map(([k,x])=>[k,x.risk])),size:m.size};
 $("usage").textContent="Volumen CAD: "+fmt(volume/1000)+" cm³ · Material: ≈ "+fmt(e.mass)+" g · Filamento Ø 1,75: ≈ "+fmt(e.metres)+" m · Tiempo base: ≈ "+fmt(e.minutes,1)+" min.";
 $("comparison").innerHTML='<table><caption>Comparación para un esfuerzo longitudinal en X del modelo</caption><tr><th>Vertical</th><th>Proyección de caras en riesgo¹</th><th>Tiempo base</th><th>Flexión de probeta²</th></tr>'+Object.entries(models).map(([k,x])=>'<tr><td>'+k+'</td><td>'+fmt(x.risk)+' mm²</td><td>'+fmt(mass(x,count(x)).minutes,1)+' min</td><td>'+profiles[$("mat").value][k==="X"?"Z":"XY"][1]+' MPa</td></tr>').join("")+'</table><small>¹ Suma geométrica; puede contar proyecciones superpuestas. ² Referencia del filamento seleccionado en Cálculos. La tabla sirve para estudiar los tres ejes del modelo. La postura con la que se imprime está en Diseño, «Para imprimir».</small>';
 const notices=[];
 for(const {nombre,texto} of impresa?.cuerpos||[])if(texto.estado!=="bien")notices.push((texto.estado==="mal"?"Error · ":"Advertencia · ")+nombre+". "+texto.frases.join(" "));
 if(thin)notices.push("Advertencia · Pared de "+fmt(wall)+" mm, inferior a dos diámetros de boquilla. Aumenta el exterior o reduce el agujero.");
 if(state.values.depth&&state.values.depth<state.layer)notices.push("Advertencia · El detalle es menor que una capa. Aumenta su altura.");
 if(state.tolerance<.05||state.tolerance>.5)notices.push("Información · Holgura fuera del intervalo de la galga. Mide una probeta específica.");
 notices.push("Ajustes iniciales · "+input("loops")+" perímetros y "+input("fill")+" % de relleno. Valora brim cuando la base sea estrecha y soportes donde el laminador confirme zonas sin apoyo.");
 $("warnings").replaceChildren(...notices.map(n=>{const li=document.createElement("li");li.textContent=n+" ";const link=document.createElement("a");link.href="./docs/glosario.html#"+(n.toLowerCase().includes("pared")?"pared":n.includes("holgura")||n.includes("Holgura")?"holgura":/soportes|puente/.test(n)?"voladizo":"laminado");link.textContent="Glosario";li.append(link);return li}));
 const v=Object.fromEntries(["L","a","b","h","F"].map(k=>[k,input(k)]));
 try{const t=input("loops")*state.nozzle,skin=input("skins")*state.layer,mode=$("support").value;
 if(state.id==="viga"&&v.L>state.values.length)throw Error("La luz libre supera la longitud física de la probeta.");
 const r=beam({...v,t,skin,infill:input("fill"),axis:$("axis").value,material:$("mat").value,support:mode});
 summary.beam={...r,...v,mode,axis:$("axis").value,material:$("mat").value,infill:input("fill"),t,skin};
 const outside=v.L/v.h<10||r.deflection/v.L>.05;
 summary.beam.withinModel=!outside;
 $("verdict").textContent=(outside?"Revisar hipótesis de esbeltez o pequeña flecha":r.n>=input("target")?"Cumple el margen del ejercicio en flexión":"Margen insuficiente en flexión")+" · n = "+fmt(r.n)+" · σ = "+fmt(r.stress)+" MPa · flecha bajo la carga = "+fmt(r.deflection,3)+" mm.";
 const ctx=$("momentPlot").getContext("2d");ctx.fillStyle="#122c32";ctx.fillRect(0,0,740,100);
 for(let i=0;i<700;i++){const x=v.L*i/699;
 const moment=mode==="simple"?v.F*(v.L-v.a)*x/v.L-v.F*Math.max(0,x-v.a):v.F*Math.max(0,v.a-x);
 const ratio=Math.max(0,Math.min(1,moment/r.M));ctx.fillStyle="hsl("+(158-150*ratio)+" 74% 58%)";ctx.fillRect(20+i,63-32*ratio,1,3+32*ratio);}
 ctx.fillStyle="white";ctx.font="16px sans-serif";ctx.fillText("Momento flector · máximo "+fmt(r.M)+" N·mm",20,20);ctx.fillText("0 mm",20,91);ctx.fillText(fmt(v.L)+" mm",650,91);
 $("steps").textContent=["1. "+profiles[$("mat").value].name+" · dirección "+$("axis").value+" · E de flexión = "+r.E+" MPa · resistencia de probeta R = "+r.R+" MPa.",
 "2. L = "+v.L+" mm; a = "+v.a+" mm; F = "+v.F+" N; sección b × h = "+v.b+" × "+v.h+" mm.",
 "3. I exterior = bh³/12. "+(input("fill")===100?"Sección maciza ideal.":"Solo trabajan las pieles continuas: se resta el rectángulo interior. Pared lateral "+fmt(t)+" mm; piel superior/inferior "+fmt(skin)+" mm.")+" I = "+fmt(r.I)+" mm⁴.",
 "4. M máximo = "+(mode==="simple"?"Fa(L−a)/L":"Fa")+" = "+fmt(r.M)+" N·mm.",
 "5. σ máxima nominal = Mh/(2I) = "+fmt(r.stress)+" MPa.",
 "6. Flecha en a = "+(mode==="simple"?"Fa²(L−a)²/(3EIL)":"Fa³/(3EI)")+" = "+fmt(r.deflection,4)+" mm.",
 "7. n = R/σ = "+fmt(r.n)+". Objetivo docente = "+input("target")+".", $("verdict").textContent,"Carga estática, material elástico equivalente, sección constante. El resultado excluye fatiga, fluencia, entallas y fallo de uniones."].join("\n\n");
 }catch(err){$("verdict").textContent=err.message;$("steps").textContent=""}
}
$("printBeam").onclick=()=>{if($("steps").textContent)window.print()};
$("layerNo").oninput=layer;
$("play").onclick=()=>{if(timer){stop();return}if(!models)return;if(+$("layerNo").value>=+$("layerNo").max)$("layerNo").value=1;
 $("play").textContent="Pausar";timer=setInterval(()=>{if(fab.hidden||+$("layerNo").value>=+$("layerNo").max){stop();return}$("layerNo").value=+$("layerNo").value+1;layer()},90)};
calc.addEventListener("input",()=>{draw();remember()});
export function resetAnalysis(){summary=null;models=null;impresa=null;stop();for(const id of ["layerPlate","comparison","usage","steps","warnings","layerText","verdict"])$(id).textContent="";const c=$("layerView");c.getContext("2d").clearRect(0,0,c.width,c.height)}
export function updateAnalysis(s,meshes,V,onSave){
 persist=onSave;impresa=null;
 state=s;volume=V;models=Object.fromEntries(["Z","X","Y"].map(k=>[k,analyse(meshes,k,s.rotation)]));
 if(lastMaterial!==s.material){const mat=s.material==="ABS/ASA"?"ABS":s.material;
 if(profiles[mat]){$("mat").value=mat;$("density").value=profiles[mat].rho}else{$("density").value=DENSIDAD[s.material]??"";}$("density").parentElement.title="Confirma la densidad en la ficha de tu bobina.";lastMaterial=s.material}
 if(s.id==="viga"){
 $("b").value=s.values.width;$("h").value=s.values.height;
 if(!s.analysis){$("L").value=s.values.length-10;$("a").value=$("L").value;}
 }
 if(s.analysis&&typeof s.analysis==="object"){
 for(const id of controls){if(s.id==="viga"&&["b","h"].includes(id))continue;if(["density","mat"].includes(id)&&s.analysis.designMaterial!==s.material)continue;
 const v=s.analysis[id],node=$(id);if(typeof v!=="string"||v.length>40)continue;
 if(node.tagName==="SELECT"&& !Array.from(node.options).some(o=>o.value===v))continue;
 node.value=v;
 }}
 $("b").disabled=$("h").disabled=s.id==="viga";
 draw();
}
// Superficie del sólido, para calcular tiempo y material fuera de esta página.
export const superficie=()=>models?.Z.area??0;
// Llega después que el sólido, cuando se ha medido la postura: piezas de la placa que se ve, y altura de cada placa.
export function updatePrint(s,r,n,piezas){
 if(!models)return;stop();state=s;
 impresa={modelo:analyse(piezas,"Z"),altos:r.placas.map(p=>Math.max(...p.map(x=>{const c=r.cuerpos[x.cuerpo];return c.medidas.find(m=>m.clave===c.clave).tam[2]}))),cuerpos:r.cuerpos};
 $("layerPlate").textContent=r.placas.length>1?"Placa "+(n+1)+" de "+r.placas.length+". Cámbiala en Diseño, «Para imprimir».":"";
 $("layerNo").value=1;draw();
}
