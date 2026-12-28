import {el} from "./dom.js";
import {templates} from "./templates.js";
// «Acerca de»: qué es la app y qué hace; debajo, más pequeño, de quién es y con qué licencia.
const HACE=[
 ["Diseña sin partir de cero."," Hay "+templates.length+" plantillas, del llavero a la caja para un ESP32. ¿Ninguna te sirve? Monta la tuya en Pieza nueva."],
 ["Mira lo que tocas."," Al tocar una cota, la pieza te enseña qué mide. Si un número no cabe, te dice por qué y cómo arreglarlo."],
 ["Imprime con menos sorpresas."," Comprueba si cabe en tu impresora, elige la mejor postura y calcula soportes, tiempo y gramos aproximados. Y si sale torcida, te ayuda a buscar la causa."],
 ["Haz números y planos."," Calcula si aguanta, saca el plano en PDF o DXF y apunta lo que mide la pieza real."],
 ["Llévatela."," En 3MF, STL o STEP, con un enlace o un QR, o en realidad aumentada a tamaño real."],
 ["Da clase con ella."," Cada alumno recibe sus propios datos y entrega un PDF. La app propone la nota; la última palabra es del profesor."],
 ["Sigue en FreeCAD",", con sus cotas y operaciones, o pídele los cambios a Claude."]
];
const enlace=(href,texto)=>el("a",{href,texto}),fila=l=>l.flatMap((x,i)=>i?[" · ",x]:[x]);
export function acercaDe(host,P,estadisticas){
 host.replaceChildren(el("img",{src:"./icons/logo.svg",alt:P.name,width:170}),
  el("h2",{texto:"Un taller de diseño 3D que cabe en el navegador"}),
  el("p",{texto:"Tú pones las medidas; Cotas3D levanta la pieza, te avisa si algo no cuadra y te la deja lista para imprimir. Lo de medirla luego con el calibre sigue siendo cosa tuya."}),
  el("ul",{clase:"hace"},HACE.map(([a,b])=>el("li",{},el("strong",{texto:a}),b))),
  el("p",{texto:"Tras la primera carga funciona sin conexión, y no pide cuenta. Tus piezas se guardan en tu navegador, así que descarga en JSON las que no quieras perder."}),
  el("div",{clase:"legal"},el("p",{},el("strong",{texto:"Cotas3D "+P.version})," · Proyecto personal e independiente · "+P.author+" · "+P.email),
   el("p",{},fila([enlace("./licenses/licencia.html","Licencia completa CC BY-NC-ND 4.0"),enlace("./texto.html#licenses/index.txt","Librerías y licencias"),enlace("./texto.html#CHANGELOG.md","Historial completo"),enlace("./intercambio/cierre-1.3.0.html","Guía de la versión registrada 1.3.0"),enlace("./docs/manual.html#crear","Ayuda del Taller")])),
   el("p",{texto:"CAD con replicad y OpenCascade.js, visualización con three.js, RA con model-viewer, archivos con fflate y QR con QRCode for JavaScript."}),
   el("p",{texto:"Registro Safe Creative de Cotas3D 1.3.0: "+P.safeCreative+". "+(estadisticas?"Estadísticas anónimas con GoatCounter.":"Las estadísticas están desactivadas.")})));
}
