import {inspect} from "./metrology.js";
import {quizBank} from "./quiz-bank.js";
import {seed} from "./challenges.js";
export const fmt=(n,d=3)=>Number(n.toFixed(d)).toLocaleString("es-ES",{maximumFractionDigits:d,useGrouping:false});
const number=(label,value,tol,why,unit)=>({label,value,tol,why,unit});
const choice=(label,options,correct,why)=>({label,options,correct,why});
export function lesson(kind,{s,a,f,t,code}){
 const variant=seed(code+"|"+s.id);
 if(kind==="quiz"&&!quizBank[s.id])return {need:"placa",message:"La pieza nueva no tiene autoevaluación. Practica con la placa perforada."};
 if(kind==="quiz")return {prompt:"Autoevaluación de "+t.name+".",items:quizBank[s.id].map(x=>choice(x.q,x.options,[x.answer],x.why))};
 if(kind==="plano"){
 if(s.id!=="placa")return {need:"placa",message:"Este ejercicio utiliza la placa perforada. Abre la probeta para estudiar sus caras y el asiento del agujero."};
 const v=s.values,hasCone=v.sink>v.bore;
 return {prompt:"Inspecciona la pieza en 3D. Para este ejercicio representa la matriz mirando perpendicularmente a la cara perforada y muestra el interior del taladro sin líneas ocultas. Datos: "+v.cols+" columnas, paso "+fmt(v.pitch)+" mm, diámetros "+fmt(v.bore)+" y "+fmt(v.sink)+" mm, asiento a 90° y medio paso hasta cada borde.",items:[
 choice("¿Qué dos representaciones cumplen ambas condiciones?",["Planta y corte axial por una fila","Solo isométrica","Dos perfiles exteriores"],[0],"La planta sitúa los centros. Un corte por sus ejes muestra el perfil interior."),
 choice("¿Qué grupo de cotas define la repetición de agujeros?",["Escala del papel y material","Número de filas y columnas, pasos y posición del primer centro","Solo diámetro exterior del asiento"],[1],"Un diámetro fija el tamaño. Los pasos y la referencia a los bordes sitúan los centros."),
 number("Largo X de la placa",v.cols*v.pitch,.01,v.cols+" columnas × "+fmt(v.pitch)+" mm de paso, con medio paso en cada borde.","mm"),
 number(hasCone?"Profundidad del avellanado a 90°":"Profundidad de avellanado", (v.sink-v.bore)/2,.01,"A 90°, profundidad = (Ø superior − Ø pasante)/2 = ("+fmt(v.sink)+" − "+fmt(v.bore)+")/2.","mm")]};
 }
 if(kind==="calidad"){
 if(!f)return {message:"Espera a que esté lista la cota de inspección."};
 const nominal=Number(f.n.toFixed(3)),err=[-.12,-.08,-.04,.04,.08,.12][variant%6],m=Number((nominal+err).toFixed(3));
 if(m<=0)return {message:"Elige una cota mayor en Ingeniería → Calidad."};
 const lo=Math.max(0,nominal-.08),hi=nominal+.08,r=inspect(nominal,m,lo,hi,null);
 return {prompt:"Cota «"+f.label+"». Nominal "+fmt(nominal)+" mm. Lectura simulada "+fmt(m)+" mm. Intervalo del ejercicio ["+fmt(lo)+", "+fmt(hi)+"] mm, límites incluidos. Decide por lectura directa.",items:[
 number("Desviación con signo",r.delta,.001,"Δ = lectura − nominal.","mm"),number("Error relativo con signo",r.relative,.01,"100 × Δ / nominal.","%"),choice("Decisión",["Dentro de límites","Fuera de límites"],[r.decision.startsWith("Dentro")?0:1],"Compara la lectura con ambos extremos. La aceptación con incertidumbre requiere otra regla."),choice("¿Cómo decidir una compensación con esta primera lectura?",["Aplicar el error a todas las cotas como escala","Repetir la medida y contrastar el sesgo en otra pieza del mismo perfil","Cambiar el diámetro de boquilla en el plano"],[1],"Comprueba repetibilidad, eje y tipo de cota antes de ensayar una compensación. Valídala con una segunda impresión.") ]};
 }
 if(!a)return {message:"Esperando una geometría y ajustes de cálculo válidos. Revisa los valores en Ingeniería → Cálculos."};
 if(kind==="ra")return {prompt:"Observa el diseño a escala 1:1. Estima la altura vertical total desde la placa hasta el punto más alto. Puedes usar el visor 3D si tu dispositivo carece de RA.",items:[number("Altura estimada",a.size[2],Math.max(1,a.size[2]*.1),"Se compara con la extensión Z del modelo colocado en la placa.","mm")],estimate:true};
 if(kind==="fabricación"){
 const axes=["X","Y","Z"],risk=axes.map(k=>a.risk[k]),best=Math.min(...risk);
 return {prompt:"Inspecciona las tres orientaciones: cámbialas en Diseño, «Para imprimir», y recorre las capas en Fabricación. Predice cuál minimiza la suma de proyecciones de caras descendentes en riesgo. Se admite empate. Explica dónde pondrías soporte y qué revisarías en Bambu Studio.",justify:true,items:[choice("Eje vertical que elegirías",axes,axes.map((_,i)=>i).filter(i=>risk[i]<=best+.01),"Áreas proyectadas: "+axes.map((k,i)=>k+" = "+fmt(risk[i],2)+" mm²").join(" · ")+". Se aceptan diferencias de hasta 0,01 mm². El laminador determina el soporte real.")]};
 }
 const b=a.beam;if(!b)return {message:"Revisa el caso de carga en Ingeniería → Cálculos y vuelve a comprobar."};
 const cant=b.mode==="cant",moment=cant?"F·a":"F·a·(L−a)/L";
 return {prompt:"Modelo de viga rectangular "+(cant?"en voladizo":"biapoyada")+". L = "+b.L+" mm, a = "+b.a+" mm, F = "+b.F+" N, sección b × h = "+b.b+" × "+b.h+" mm. Material "+b.material+" ("+b.axis+"), E = "+b.E+" MPa, R = "+b.R+" MPa. "+(b.infill===100?"Sección maciza.":"Solo trabajan las pieles: espesor lateral "+fmt(b.t)+" mm y por cara superior/inferior "+fmt(b.skin)+" mm.")+" Usa las dimensiones y carga indicadas, también cuando el diseño abierto sea otro tipo de pieza.",items:[
 number("Momento máximo",b.M,.05,"M = "+moment+".","N·mm"),number("Tensión máxima",b.stress,.01,"I = (bh³ − b interior·h interior³)/12 para pieles, o bh³/12 maciza. I = "+fmt(b.I)+" mm⁴. σ = Mh/(2I).","MPa"),number("Flecha bajo la carga",b.deflection,.001,cant?"δ = Fa³/(3EI).":"δ = Fa²(L−a)²/(3EIL).","mm"),number("Coeficiente de seguridad",b.n,.01,"n = R/σ. El resultado depende del modelo y la dirección de impresión.","") ]};
}
