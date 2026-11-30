// Contrato de diseño 1. La versión del lector y la revisión geométrica son independientes.
import { templates, defaults, validate } from "./templates.js";
import { firstPlacement, layout } from "./catalog.js";
import { gearInfo } from "./gear-info.js";

export const beds = {
  "X1 / P1": [256, 256, 256], A1: [256, 256, 256],
  "A1 mini": [180, 180, 180], "H2D · una boquilla": [325, 320, 325]
};
export const maxBytes = 100000;
const countKeys = new Set(["rows", "cols", "teeth", "mate", "count"]);
export function unitOf(p) {
  if (p.id === "angle" || p.id === "pressure") return "deg";
  if (countKeys.has(p.id)) return "1";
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
  if (id === "caja" && v.pcb === "Cuatro postes") {
    requireValue(v.pitchX <= v.length - 2*v.wall - 5 && v.pitchY <= v.width - 2*v.wall - 5
      && v.wall + v.stand + 3 < v.height, "values.pcb", "Los cuatro postes deben caber dentro de la caja.");
  }
  if (id === "caja" && v.window > 0)
    requireValue(v.window < v.width - 2*v.wall && v.windowH <= v.height - 3*v.wall,
      "values.window", "La ventana debe conservar pared y fondo.");
  if (id === "engranaje") {
    const z = Math.min(v.teeth, v.mate);
    const min = gearInfo(v).minTeeth;
    requireValue(z >= min, "values.teeth / mate", "Usa al menos " + min + " dientes a este ángulo.");
    const radius = v.shaft / 2;
    const key = v.key === "Chavetero" ? v.keyD : 0;
    requireValue(radius + key + 1 < v.module*(z/2 - 1.25)
      && (v.key !== "Eje en D" || v.keyD < radius), "values.shaft / keyD", "El alojamiento debe conservar material en el núcleo.");
  }
}
export function validateDesign(s) {
  requireValue(isRecord(s), "Diseño", "Se esperaba un objeto JSON de Cotas3D.");
  if (s.format === "cotas3d-reto-1") throw new Error("Has elegido un reto docente. Ábrelo en Ejercicios o elige el JSON de una pieza.");
  requireValue(s.schema === 1, "schema", "Se admite la versión 1 del formato de diseño.");
  requireValue(s.units === undefined || s.units === "mm", "units", "Las longitudes del diseño deben expresarse en mm.");
  requireValue(s.templateRevision === undefined || s.templateRevision === 1, "templateRevision", "Revisión geométrica desconocida.");
  const t = templates.find(template => template.id === s.id);
  requireValue(t, "id", "Plantilla desconocida. Elige un diseño de las 19 plantillas compatibles.");
  requireValue(isRecord(s.values), "values", "Faltan las cotas de la plantilla.");
  for (const p of t.params) {
    const v = s.values[p.id], path = "values." + p.id;
    requireValue(Object.hasOwn(s.values, p.id), path, "Falta " + p.label + ".");
    if (typeof p.value === "number") {
      requireValue(inRange(v, p.min, p.max), path, p.label + " debe estar entre " + p.min + " y " + p.max + ".");
      if (p.step === 1) requireValue(Number.isInteger(v), path, "Introduce un número entero.");
    } else if (p.choices) requireValue(p.choices.includes(v), path, "Elige " + p.choices.join(" / ") + ".");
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
  if (s.id === "carcasa") {
    requireValue(Array.isArray(s.placements), "placements", "Falta la lista de componentes medidos.");
    for (const [i,p] of s.placements.entries()) {
      requireValue(isRecord(p) && isRecord(p.component), "placements[" + i + "]", "Falta la ficha del componente.");
      const c = p.component;
      requireValue(c.id === undefined || typeof c.id === "string", "placements[" + i + "].component.id", "El identificador debe ser texto.");
      requireValue(c.window === undefined || typeof c.window === "boolean", "placements[" + i + "].component.window", "Usa verdadero o falso.");
    }
    layout(s.placements, s.values.margin, s.values.wall);
  }
  return {...s, bed: [...(beds[s.plate] ?? s.bed)]};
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
  const data = validateDesign(s), t = templates.find(t => t.id === data.id);
  const parameters = Object.fromEntries(t.params.map(p => [p.id,data.values[p.id]]));
  return {template:t.id, revision:1, lengthUnit:"mm", angleUnit:"deg", parameters,
    ...(t.id === "carcasa" ? {placements:structuredClone(data.placements)} : {})};
}
