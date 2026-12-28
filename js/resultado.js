import {seVe} from "./campos.js";
import {defaults,plantilla} from "./templates.js";
// «¿Cómo ha salido?»: problemas habituales después de imprimir, con su causa probable y qué cambiar. Sin DOM.
// Las causas y los remedios son criterio de la app, no de una norma: se cambia una cosa cada vez y se repite la prueba.
// «hacer» es lo que la app puede abrir: {tipo:"cota",cota} | {tipo:"galga"} | {tipo:"postura"}.
const galga={texto:"Abrir la galga de holguras",hacer:{tipo:"galga"}};
// La cota que afloja un encaje en cada pieza.
export function cotaDeHolgura(d){
 const t=plantilla(d.id,d.values),hay=k=>t.params.some(p=>p.id===k)&&seVe(d.id,d.values,k);
 if(d.id==="libre"){const n=/^op(\d+)_type$/,k=Object.keys(d.values).find(k=>n.test(k)&&["Pestaña","Taladro"].includes(d.values[k]));return k?k.replace("type",d.values[k]==="Taladro"?"d":"gap"):null}
 if((d.id==="caja"||d.id==="carcasa")&&d.values.closure==="Tornillos")return d.id==="caja"?null:"gap";
 return ["gap","bore","shaft","slot","rod"].find(hay)??null;
}
export function problemas(d,filas=[]){
 const de=k=>filas.find(f=>f.id===k),holgura=cotaDeHolgura(d),m=d.material,esquinas=d.id==="libre"&&"corner" in d.values&&d.values.corner==="Sin borde";
 const nombre=holgura&&plantilla(d.id,d.values).params.find(p=>p.id===holgura).label;
 return [
  {id:"despega",titulo:"Se despega de la cama",causa:de("borde")?.estado==="aviso"?"Esta pieza se agarra poco a la cama: "+de("borde").texto.replace(/^ponlo: /,"")+".":"La cama está sucia o la primera capa ha quedado demasiado alta.",
   cambios:["Limpia la cama con agua y jabón y no la toques con los dedos.","Activa el borde de adherencia (brim) en el laminador.","Repite el nivelado antes de imprimir."],
   botones:[{texto:"Ver en qué cara se apoya",hacer:{tipo:"postura"}}]},
  {id:"encaja",titulo:"No encaja o queda floja",causa:"El plástico ocupa un poco más de lo que dice el dibujo, y cada impresora y cada filamento lo hacen distinto.",
   cambios:["Imprime la galga con el mismo filamento y busca el primer agujero en el que el pasador entra sin forzar.",
    holgura?(/gap$/.test(holgura)?"Pon la mitad de ese número en «"+nombre+"»: la galga marca la holgura total y esa cota es por cada lado.":"Suma ese número a «"+nombre+"». Si queda floja, réstalo."):"Suma ese número al agujero o réstalo de la pieza que entra."],
   botones:[galga,...(holgura?[{texto:"Cambiar «"+nombre+"»",hacer:{tipo:"cota",cota:holgura}}]:[])]},
  {id:"hilos",titulo:"Tiene hilos finos",causa:m==="PETG"||m==="TPU"?"El "+m+" hace hilos con facilidad, y más si el rollo ha cogido humedad.":"El filamento ha cogido humedad o se imprime demasiado caliente.",
   cambios:["Seca el rollo y guárdalo en una bolsa cerrada.","Baja la temperatura de la boquilla de 5 en 5 °C, sin salir de lo que indica la etiqueta del rollo.","Los hilos sueltos se quitan con unas pinzas: no estropean la pieza."],botones:[]},
  {id:"esquinas",titulo:"Se levantan las esquinas",causa:m==="ABS/ASA"?"El ABS y el ASA encogen mucho al enfriarse y tiran de las esquinas.":"El plástico encoge al enfriarse y tira de las esquinas, sobre todo en piezas largas y planas.",
   cambios:["Activa el borde de adherencia (brim).",m==="ABS/ASA"?"Imprime con la impresora cerrada y sin corrientes de aire.":"Evita corrientes de aire y no abras la impresora mientras imprime.","Limpia la cama con agua y jabón.",...(esquinas?["Redondea las esquinas: tiran menos que las vivas."]:[])],
   botones:esquinas?[{texto:"Redondear las esquinas",hacer:{tipo:"cota",cota:"corner"}}]:[]}
 ];
}
// «Mi primera pieza»: el llavero con tus iniciales. Qué hay que hacer y en qué paso.
export const PRACTICA={
 pieza:()=>({...defaults(plantilla("llavero")),text:"FP"}),
 pasos:[
  {paso:2,titulo:"Pon tus iniciales",texto:"Escríbelas en «Inscripción». La pieza se rehace sola.",hecho:e=>e.valido&&e.d.id==="llavero"&&e.d.values.text!=="FP"},
  {paso:2,titulo:"Mira qué mide",texto:"Toca «Tamaño de letra». En la pieza se marca lo que cambia esa cota.",hecho:e=>e.visto.has("font")},
  {paso:3,titulo:"Di con qué imprimes",texto:"Elige tu impresora y tu material, y mira la tarjeta. Si algo sale con ▲, te dice qué hacer.",hecho:e=>!!e.estado&&e.estado!=="mal"&&e.visto.has(3)},
  {paso:4,titulo:"Descarga e imprime",texto:"Pulsa «Descargar para imprimir» y abre el archivo en Bambu Studio.",hecho:e=>e.descargada}
 ]
};
