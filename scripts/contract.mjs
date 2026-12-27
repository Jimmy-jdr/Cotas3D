import {writeFileSync} from "node:fs";
import {templates,plantilla} from "../js/templates.js";
import {beds, sample, unitOf} from "../js/interchange.js";
import {CATALOGO,anadir,nueva} from "../js/libre.js";

const output = (path, data) => writeFileSync(new URL("../" + path, import.meta.url), JSON.stringify(data,null,2) + "\n");
const number = (minimum, maximum) => ({type:"number",minimum,maximum});
const object = (properties,required=Object.keys(properties)) => ({type:"object",properties,required});
const array = (items,minItems,maxItems) => ({type:"array", items,minItems,maxItems});
const string = {type:"string"};
function parameter(p) {
  let rule;
  if (p.choices) rule = {enum:p.choices};
  else if (typeof p.value === "number") rule = {...number(p.min,p.max),type:p.step===1?"integer":"number"};
  else rule = {type:"string", minLength:/(^|_)text$/.test(p.id)?1:0, maxLength:12,
    pattern:"^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 -]*$", ...(/(^|_)text$/.test(p.id)?{not:{pattern:"^\\s*$"}}:{})};
  return {...rule,title:p.label,description:[p.help, unitOf(p) && "Unidad: "+unitOf(p)].filter(Boolean).join(" "),default:p.value};
}
const component = object({
  id:string, name:{type:"string",minLength:1,maxLength:80,pattern:"\\S"},source:{type:"string",maxLength:300},
  w:number(1,300),d:number(1,300),h:number(1,300),port:number(0,300),portY:number(0,300),
  portZ:number(0,300),portH:number(0,300),keep:number(0,300),window:{type:"boolean"},
  holes:array(array(number(0,300),2,2),0,12)
},["name","source","w","d","h","holes","port","portH","portY","portZ","keep"]);
const placement = object({x:number(-250,250),y:number(-250,250),turn:{enum:[0,90,180,270]},component});
const root = object({
  schema:{const:1}, units:{const:"mm",default:"mm"},templateRevision:{const:1,default:1},
  id:{enum:[...templates.map(t=>t.id),"libre"]}, values:{type:"object"},
  plate:{enum:[...Object.keys(beds),"Personalizada"]},bed:array(number(10,1000),3,3),
  rotation:number(0,360),tolerance:number(0,1),nozzle:{enum:[0.2,0.4,0.6,0.8]},
  layer:number(0.05,0.6),material:{enum:["PLA","PETG","ABS/ASA","TPU"]},
  // Opcional: postura de impresión elegida a mano. Si falta, se calcula.
  postura:array(object({cuerpo:{type:"string",minLength:1,maxLength:60},arriba:{enum:["+X","-X","+Y","-Y","+Z","-Z","30°","150°","210°","330°"]}}),0,40)
},["schema","id","values","plate","bed","rotation","tolerance","nozzle","layer","material"]);
// Pieza nueva: las cotas dependen de la base y de sus operaciones, op<número>_<cota>.
const cotas=lista=>Object.fromEntries(lista.map(p=>[p.id,parameter(p)]));
const conNumero=reglas=>Object.fromEntries(Object.entries(reglas).map(([k,r])=>["^op[1-9][0-9]{0,3}_"+k+"$",r]));
const porCota={type:{enum:Object.keys(CATALOGO.operaciones)}};
for(const lista of Object.values(CATALOGO.operaciones))for(const p of lista){
  const {title,description,default:_,...regla}=parameter(p),previa=porCota[p.id];
  porCota[p.id]=previa&&JSON.stringify(previa)!==JSON.stringify(regla)?{type:"number",minimum:Math.min(previa.minimum,regla.minimum),maximum:Math.max(previa.maximum,regla.maximum)}:regla;
}
const libre=object({id:{const:"libre"},values:{type:"object",required:["base"],
  patternProperties:conNumero(porCota),
  oneOf:Object.entries(CATALOGO.bases).map(([base,lista])=>object({base:{const:base},...cotas(lista)}))}});
const schema = {$schema:"https://json-schema.org/draft/2020-12/schema",
  $id:"https://jimmy-jdr.github.io/Cotas3D/intercambio/design-1.schema.json",
  title:"Diseño de Cotas3D · contrato 1",...root,
  not:{type:"object",properties:{format:{const:"cotas3d-reto-1"}},required:["format"]},
  $defs:{placement},
  oneOf:[...templates.map(t=>object({
    id:{const:t.id},values:object(Object.fromEntries(t.params.map(p=>[p.id,parameter(p)])),t.params.filter(p=>!p.nueva).map(p=>p.id)),
    ...(t.id==="carcasa"?{placements:array({$ref:"#/$defs/placement"},1,12)}:{})
  })),libre]};
output("intercambio/design-1.schema.json",schema);
output("complementos/freecad/Cotas3D/cotas3d_fc/design-1.schema.json",schema); // El banco lleva una copia.
for (const t of templates) output("ejemplos/intercambio/"+t.id+".json",sample(t));
const pieza=["Taladro","Rejilla"].reduce((v,tipo)=>anadir(v,tipo).values,{...nueva(),corner:"Redondeo",cornerR:4,top:"Chaflán"});
Object.assign(pieza,{op1_place:"En las esquinas"});
output("ejemplos/intercambio/libre.json",{...sample(plantilla("libre")),values:pieza});
// El banco de FreeCAD lee de aquí las bases, las operaciones y sus límites.
output("complementos/freecad/Cotas3D/cotas3d_fc/libre.json",CATALOGO);
output("complementos/freecad/Cotas3D/cotas3d_fc/camas.json",beds); // Para decir a Claude en qué impresoras cabe.
const plate = sample(templates.find(t=>t.id==="placa"));
const invalid = {
  "unidades":{...plate,units:"in"}, "version":{...plate,schema:2},
  "avellanado":{...plate,values:{...plate.values,sink:plate.values.pitch}},
  "columnas":{...plate,values:{...plate.values,cols:2.5}}
};
for (const [name,data] of Object.entries(invalid)) output("pruebas/invalidos/"+name+".json",data);
