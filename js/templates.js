import {num,errorCota,hasta,MAYOR} from "./error-cota.js";
import {levelFour,validateLevelFour} from "./advanced-designs.js";
import {advanced} from "./level-templates.js";
import {plantillaLibre,validarLibre} from "./libre.js";
const mm = (id,label,value,min,max,help,step=.1) => ({id,label,value,min,max,step,help});
const outer=hasta(mm("outer","Diámetro exterior",22,6,100,"Mide de borde a borde pasando por el centro."),MAYOR);
const bore=hasta(mm("bore","Diámetro del taladro",6,1,60,"Comprueba el agujero con las mordazas interiores."),MAYOR);
const height=hasta(mm("height","Altura",12,1,70,"Distancia entre las dos caras de apoyo."),MAYOR);
const item=(id,name,goal,params)=>({id,name,goal,params,level:1});
export const templates=[
 item("casquillo","Casquillo","Distinguir diámetro, espesor radial y longitud.",[outer,bore,height]),
 item("arandela","Arandela","Relacionar los dos diámetros con la superficie de apoyo.",[outer,bore,{...height,value:2}]),
 item("hex","Distanciador hexagonal","Distinguir la medida entre caras de la medida entre vértices.",[hasta(mm("flat","Distancia entre caras",12,4,55,"Es la abertura nominal de la llave."),MAYOR),bore,height]),
 item("placa","Placa perforada","Distribuir una matriz y comprobar el avellanado a 90°.",[
 hasta(mm("cols","Columnas",3,1,6,"Número de centros en X.",1),8),hasta(mm("rows","Filas",2,1,6,"Número de centros en Y.",1),8),hasta(mm("pitch","Paso entre centros",15,5,35,"Separación en ambos ejes."),MAYOR),{...bore,value:4},hasta(mm("sink","Diámetro de avellanado",8,2,25,"Diámetro superior del asiento cónico."),200),{...height,value:4}]),
 item("llavero","Llavero","Comparar texto añadido y material retirado.",[
 {id:"text",label:"Inscripción",value:"FP",help:"De 1 a 12 letras o cifras."},{id:"mode",label:"Acabado",value:"Relieve",choices:["Relieve","Grabado"]},hasta(mm("font","Tamaño de letra",8,4,15,"Altura tipográfica nominal."),100),{...height,value:3},mm("depth","Altura o profundidad del texto",0.6,.2,2,"Usa un múltiplo de la altura de capa.")]),
 item("viga","Probeta de flexión","Contrastar la flecha calculada con la de una barra impresa.",[hasta(mm("length","Longitud total",120,20,300,"Reserva material para el empotramiento o el apoyo."),MAYOR),hasta(mm("width","Ancho",20,3,60,"Dimensión de la sección perpendicular al canto."),MAYOR),{...height,value:10}]),
 item("puente","Probeta de puentes y voladizos","Comparar una luz libre y una cara inclinada con la impresión real.",[mm("span","Luz del puente",25,5,60,"Distancia libre entre pilares."),{...height,label:"Altura libre",value:12,min:6,max:30,antes:30},mm("angle","Ángulo desde la vertical (°)",45,15,65,"Inclinación de la cara externa.",1)]),
 ...advanced,...levelFour,
 item("calibre","Galga de holguras","Comparar diez encajes con un pasador de Ø 5 mm.",[mm("height","Espesor de la galga",4,2,8,"Imprime la galga y el pasador en la misma placa.")])
];
// Las 19 plantillas y la «Pieza nueva», cuyas cotas dependen de las operaciones que contiene el diseño.
export const plantilla=(id,values)=>id==="libre"?plantillaLibre(values):templates.find(t=>t.id===id);
export function defaults(t){return Object.fromEntries(t.params.map(p=>[p.id,p.value]))}
// Un diseño guardado antes de que existiera una cota («nueva») toma su valor de partida, que deja la pieza como estaba.
export const completarCotas=(t,v)=>({...Object.fromEntries(t.params.filter(p=>p.nueva).map(p=>[p.id,p.value])),...v});
export function validate(t,v){
 for(const p of t.params){
   const x=v[p.id];
   if(typeof p.value==="number"){
     if(!Number.isFinite(x))errorCota(p.id,"Revisa "+p.label+". Introduce un número entre "+num(p.min)+" y "+num(p.max)+".");
     if(x<p.min||x>p.max)errorCota(p.id,"Revisa "+p.label+". Valor introducido: "+num(x)+". El intervalo permitido es de "+num(p.min)+" a "+num(p.max)+"."+(p.motivo?" "+p.motivo:""));
     if(p.step===1&&!Number.isInteger(x))errorCota(p.id,p.label+" requiere un entero. Has indicado "+num(x)+".");
   }
   if(p.choices&&!p.choices.includes(x))errorCota(p.id,p.label+". Elige "+p.choices.join(" / ")+".");
   if(/(^|_)text$/.test(p.id)&&(typeof x!=="string"||!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}$/.test(x)||!x.trim()))errorCota(p.id,t.id!=="llavero"?p.label+" admite de 1 a 12 letras, cifras, espacios o guiones y debe contener algún carácter visible.":"La inscripción admite de 1 a 12 letras, cifras, espacios o guiones y debe contener algún carácter visible. Longitud introducida: "+(x?.length??0)+".");
 }
 if(t.id==="libre")return validarLibre(v);
 validateLevelFour(t.id,v);
 const exterior=v.outer??v.flat;
 if(exterior<=v.bore)errorCota("bore "+(v.outer===undefined?"flat":"outer"),"El taladro de "+num(v.bore)+" mm debe ser menor que la dimensión exterior de "+num(exterior)+" mm.");
 if(t.id==="placa"){
   if(v.sink<v.bore)errorCota("sink bore","El avellanado de "+num(v.sink)+" mm debe medir al menos "+num(v.bore)+" mm, el diámetro del taladro.");
   if(v.sink>=v.pitch)errorCota("sink pitch","El avellanado de "+num(v.sink)+" mm debe ser menor que el paso de "+num(v.pitch)+" mm para separar los asientos.");
   const profundidad=(v.sink-v.bore)/2;
   if(profundidad>=v.height)errorCota("sink bore height","El asiento alcanza "+num(profundidad)+" mm de profundidad y el espesor es "+num(v.height)+" mm. Debe quedar un tramo cilíndrico.");
 }
 if(v.mode==="Grabado"&&v.depth>=v.height)errorCota("depth height mode","El grabado de "+num(v.depth)+" mm debe ser menos profundo que el espesor de "+num(v.height)+" mm.");
}
