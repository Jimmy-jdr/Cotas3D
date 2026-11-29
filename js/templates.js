import {levelFour,validateLevelFour} from "./advanced-designs.js";
import {advanced} from "./level-templates.js";
const mm = (id,label,value,min,max,help,step=.1) => ({id,label,value,min,max,step,help});
const outer=mm("outer","Diámetro exterior",22,6,100,"Mide de borde a borde pasando por el centro.");
const bore=mm("bore","Diámetro del taladro",6,1,60,"Comprueba el agujero con las mordazas interiores.");
const height=mm("height","Altura",12,1,70,"Distancia entre las dos caras de apoyo.");
const item=(id,name,goal,params)=>({id,name,goal,params,level:1});
export const templates=[
 item("casquillo","Casquillo","Distinguir diámetro, espesor radial y longitud.",[outer,bore,height]),
 item("arandela","Arandela","Relacionar los dos diámetros con la superficie de apoyo.",[outer,bore,{...height,value:2}]),
 item("hex","Distanciador hexagonal","Distinguir la medida entre caras de la medida entre vértices.",[mm("flat","Distancia entre caras",12,4,55,"Es la abertura nominal de la llave."),bore,height]),
 item("placa","Placa perforada","Distribuir una matriz y comprobar el avellanado a 90°.",[
 mm("cols","Columnas",3,1,6,"Número de centros en X.",1),mm("rows","Filas",2,1,6,"Número de centros en Y.",1),mm("pitch","Paso entre centros",15,5,35,"Separación en ambos ejes."),{...bore,value:4},mm("sink","Diámetro de avellanado",8,2,25,"Diámetro superior del asiento cónico."),{...height,value:4}]),
 item("llavero","Placa identificativa","Comparar texto añadido y material retirado.",[
 {id:"text",label:"Inscripción",value:"FP",help:"De 1 a 12 letras o cifras."},{id:"mode",label:"Acabado",value:"Relieve",choices:["Relieve","Grabado"]},mm("font","Tamaño de letra",8,4,15,"Altura tipográfica nominal."),{...height,value:3},mm("depth","Altura o profundidad del texto",0.6,.2,2,"Usa un múltiplo de la altura de capa.")]),
 item("viga","Probeta de flexión","Contrastar la flecha calculada con la de una barra impresa.",[mm("length","Longitud total",120,20,300,"Reserva material para el empotramiento o el apoyo."),mm("width","Ancho",20,3,60,"Dimensión de la sección perpendicular al canto."),{...height,value:10}]),
 item("puente","Probeta de puentes y voladizos","Comparar una luz libre y una cara inclinada con la impresión real.",[mm("span","Luz del puente",25,5,60,"Distancia libre entre pilares."),{...height,label:"Altura libre",value:12,min:6,max:30},mm("angle","Ángulo desde la vertical (°)",45,15,65,"Inclinación de la cara externa.",1)]),
 ...advanced,...levelFour,
 item("calibre","Galga de holguras","Comparar diez encajes con un pasador de Ø 5 mm.",[mm("height","Espesor de la galga",4,2,8,"Imprime la galga y el pasador en la misma placa.")])
];
export function defaults(t){return Object.fromEntries(t.params.map(p=>[p.id,p.value]))}
export function validate(t,v){
 for(const p of t.params){const x=v[p.id];if(typeof p.value==="number"&&(!Number.isFinite(x)||x<p.min||x>p.max||(p.step===1&&!Number.isInteger(x))))throw Error("Revisa "+p.label+" ("+p.min+"–"+p.max+").");
 if(p.choices&&!p.choices.includes(x))throw Error("Acabado desconocido.");
 if(p.id==="text"&&(typeof x!=="string"||!(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]{1,12}$/).test(x)||!x.trim()))throw Error("Introduce entre 1 y 12 letras o cifras.");}
 validateLevelFour(t.id,v);
 if((v.outer??v.flat)<=v.bore)throw Error("El taladro debe ser menor que la dimensión exterior.");
 if(t.id==="placa"&&(v.sink<v.bore||v.sink>=v.pitch||(v.sink-v.bore)/2>=v.height))throw Error("El avellanado debe caber entre agujeros y conservar un tramo cilíndrico.");
 if(v.depth>=v.height&&v.mode==="Grabado")throw Error("El grabado debe ser menos profundo que la base.");
}
