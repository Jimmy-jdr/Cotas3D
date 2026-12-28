import {num,errorCota} from "./error-cota.js";
// Contrato de diseño 1. La versión del lector y la revisión geométrica son independientes.
import { plantilla, completarCotas, defaults, validate } from "./templates.js";
import { firstPlacement, layout } from "./catalog.js";
import { gearInfo } from "./gear-info.js";
import { completar } from "./libre.js";
import { validarVentilacion } from "./ventilacion.js";

export const beds = {
  "X1 / P1": [256, 256, 256], A1: [256, 256, 256],
  "A1 mini": [180, 180, 180], "H2D · una boquilla": [325, 320, 325]
};
export const maxBytes = 100000;
const countKeys = new Set(["rows", "cols", "teeth", "mate", "count"]);
export function unitOf(p) {
  const id = p.id.replace(/^op\d+_/, "");
  if (["angle","pressure","ventA","wallA","ang"].includes(id)) return "deg";
  if (countKeys.has(id)) return "1";
  return typeof p.value === "number" ? "mm" : null;
}
export function sample(t) {
  return {
    schema: 1, units: "mm", templateRevision: 1, id: t.id, values: defaults(t),
    ...(t.id === "carcasa" ? { placements: [firstPlacement()] } : {}),
    plate: "X1 / P1", bed: [...beds["X1 / P1"]], rotation: 0, tolerance: 0.2,
    nozzle: 0.4, layer: 0.2, material: "PLA"
  };
}
const isRecord = v => v !== null && typeof v === "object" && !Array.isArray(v);
const inRange = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
function requireValue(ok, path, detail) {
  if (!ok) throw new Error(path + " · " + detail);
}
export function checkGeometryOptions(id, v) {
  if (id === "caja") validarVentilacion(id, v, v.length, v.width);
  if (id === "caja" && v.pcb === "Cuatro postes") {
    const maxX=v.length-2*v.wall-5, maxY=v.width-2*v.wall-5;
    if(v.pitchX>maxX)errorCota("pitchX length wall pcb","El paso X de "+num(v.pitchX)+" mm supera los "+num(maxX)+" mm disponibles para los postes.");
    if(v.pitchY>maxY)errorCota("pitchY width wall pcb","El paso Y de "+num(v.pitchY)+" mm supera los "+num(maxY)+" mm disponibles para los postes.");
    if(v.wall+v.stand+3>=v.height)errorCota("stand height wall pcb","Fondo, poste y reserva suman "+num(v.wall+v.stand+3)+" mm. Deben quedar por debajo de "+num(v.height)+" mm.");
  }
  if(id==="caja"&&v.window>0){
    if(v.window>=v.width-2*v.wall)errorCota("window width wall","La ventana de "+num(v.window)+" mm debe ser menor que el ancho interior de "+num(v.width-2*v.wall)+" mm.");
    if(v.windowH>v.height-3*v.wall)errorCota("windowH height wall window","La altura de ventana es "+num(v.windowH)+" mm. El máximo con este fondo y paredes es "+num(v.height-3*v.wall)+" mm.");
  }
  if(id==="engranaje"){
    const z=Math.min(v.teeth,v.mate), min=gearInfo(v).minTeeth;
    if(z<min)errorCota("teeth mate pressure","La rueda menor tiene "+z+" dientes. Con "+v.pressure+"° se necesitan al menos "+min+".");
    const radio=v.shaft/2, ocupado=radio+(v.key==="Chavetero"?v.keyD:0)+1, disponible=v.module*(z/2-1.25);
    if(ocupado>=disponible)errorCota("shaft keyD key module teeth mate","El alojamiento necesita "+num(ocupado)+" mm de radio. Debe quedar por debajo del radio de pie de "+num(disponible)+" mm.");
    if(v.key==="Eje en D"&&v.keyD>=radio)errorCota("keyD shaft key","El plano D de "+num(v.keyD)+" mm debe ser menos profundo que el radio del eje de "+num(radio)+" mm.");
  }
}
const conocida = id => typeof id === "string" && Boolean(plantilla(id));
export function validateDesign(s) {
  requireValue(isRecord(s), "Diseño", "Se esperaba un objeto JSON de Cotas3D.");
  if (s.format === "cotas3d-reto-1") throw new Error("Has elegido un reto docente. Ábrelo en Ejercicios o elige el JSON de una pieza.");
  if (s.pieza_id !== undefined) {
    requireValue(conocida(s.id)&&s.cad==="freecad"&&typeof s.pieza_id==="string"&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(s.pieza_id),"pieza_id","Identidad CAD no válida.");
    requireValue(s.revision_cad===undefined||(Number.isInteger(s.revision_cad)&&s.revision_cad>=0),"revision_cad","Revisión CAD no válida.");
  }
  requireValue(s.schema === 1, "schema", "Se admite la versión 1 del formato de diseño.");
  requireValue(s.units === undefined || s.units === "mm", "units", "Las longitudes del diseño deben expresarse en mm.");
  requireValue(s.templateRevision === undefined || s.templateRevision === 1, "templateRevision", "Revisión geométrica desconocida.");
  requireValue(conocida(s.id), "id", "Plantilla desconocida. Elige una de las 19 plantillas o una pieza nueva.");
  requireValue(isRecord(s.values), "values", "Faltan las cotas de la plantilla.");
  const t = plantilla(s.id, s.values);
  s = {...s, values: completarCotas(t, s.values)};
  for (const p of t.params) {
    const v = s.values[p.id], path = "values." + p.id;
    requireValue(Object.hasOwn(s.values, p.id), path, "Falta " + p.label + ".");

  }
  validate(t, s.values);
  checkGeometryOptions(t.id, s.values);
  requireValue(typeof s.plate === "string" && (Object.hasOwn(beds, s.plate) || s.plate === "Personalizada"), "plate", "Impresora desconocida.");
  requireValue(Array.isArray(s.bed) && s.bed.length === 3 && s.bed.every(v => inRange(v,10,1000)), "bed", "Indica tres dimensiones entre 10 y 1000 mm.");
  requireValue(inRange(s.rotation,0,360), "rotation", "El giro de impresión debe estar entre 0 y 360°.");
  requireValue(inRange(s.tolerance,0,1), "tolerance", "La holgura diametral debe estar entre 0 y 1 mm.");
  requireValue([0.2,0.4,0.6,0.8].includes(s.nozzle), "nozzle", "Selecciona una boquilla de 0.2, 0.4, 0.6 o 0.8 mm.");
  requireValue(inRange(s.layer,0.05,0.6), "layer", "Indica una altura de capa entre 0.05 y 0.6 mm.");
  requireValue(["PLA","PETG","ABS/ASA","TPU"].includes(s.material), "material", "Material de impresión desconocido.");
  // Postura de impresión elegida a mano. Si falta, se calcula. Los cuerpos o sentidos que la pieza ya no tenga se ignoran al abrirla.
  if (s.postura !== undefined) {
    requireValue(Array.isArray(s.postura) && s.postura.length <= 40 && s.postura.every(p => isRecord(p) &&
      typeof p.cuerpo === "string" && p.cuerpo.length > 0 && p.cuerpo.length <= 60 && typeof p.arriba === "string" && /^([+-][XYZ]|(30|150|210|330)°)$/.test(p.arriba)),
      "postura", "La postura de impresión no es válida.");
    s.postura = s.postura.map(({cuerpo, arriba}) => ({cuerpo, arriba}));
  }
  if (s.id === "carcasa") {
    requireValue(Array.isArray(s.placements), "placements", "Falta la lista de componentes medidos.");
    for (const [i,p] of s.placements.entries()) {
      requireValue(isRecord(p) && isRecord(p.component), "placements[" + i + "]", "Falta la ficha del componente.");
      const c = p.component;
      requireValue(c.id === undefined || typeof c.id === "string", "placements[" + i + "].component.id", "El identificador debe ser texto.");
      requireValue(c.window === undefined || typeof c.window === "boolean", "placements[" + i + "].component.window", "Usa verdadero o falso.");
    }
    const {W,D} = layout(s.placements, s.values.margin, s.values.wall);
    validarVentilacion(s.id, s.values, W, D);
  }
  // En una pieza nueva, las cotas que no son de ninguna operación se descartan.
  return {...s, ...(s.id === "libre" ? {values: completar(s.values)} : {}), bed: [...(beds[s.plate] ?? s.bed)]};
}
export function readDesign(text) {
  requireValue(new TextEncoder().encode(text).length <= maxBytes, "Archivo", "El diseño supera 100 kB.");
  let data;
  try { data = JSON.parse(text.replace(/^\uFEFF/, "")); }
  catch { throw new Error("El archivo no contiene JSON válido. Comprueba que se ha descargado completo."); }
  return validateDesign(data);
}
export function writeDesign(s) {
  const data = validateDesign(s);
  const text = JSON.stringify({...data, units:"mm", templateRevision:1}, null, 2);
  requireValue(new TextEncoder().encode(text).length <= maxBytes, "Archivo", "El diseño supera 100 kB al guardarse.");
  return text;
}
// Objeto de entrada de los futuros adaptadores. La disposición en cama es ajena al sistema local de pieza.
export function cadInput(s) {
  const data = validateDesign(s), t = plantilla(data.id, data.values);
  const parameters = Object.fromEntries(t.params.map(p => [p.id,data.values[p.id]]));
  return {template:t.id, revision:1, lengthUnit:"mm", angleUnit:"deg", parameters,
    ...(t.id === "carcasa" ? {placements:structuredClone(data.placements)} : {})};
}
