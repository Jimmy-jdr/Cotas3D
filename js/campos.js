import {interviene} from "./libre.js";
// Cotas que se ven en el formulario con las opciones elegidas. Las que no se usan siguen guardadas en el diseño.
const REGLAS={
 glandD:v=>v.gland==="Pasacables",
 opening:v=>v.grille!=="Texto",
 ventA:v=>(v.grille??v.vent)==="Ranuras",vent_text:v=>(v.grille??v.vent)==="Texto",ventSize:v=>(v.grille??v.vent)==="Texto",
 pilotD:v=>v.fasten==="M3 con insertos",pilotL:v=>v.fasten==="M3 con insertos",
 screw:v=>v.closure==="Tornillos",insert:v=>v.closure==="Tornillos",
 insertD:v=>v.closure==="Tornillos"&&v.insert==="Inserto térmico",insertL:v=>v.closure==="Tornillos"&&v.insert==="Inserto térmico",
 windowH:v=>!!v.window,
 keyW:v=>v.key==="Chavetero",keyD:v=>v.key!=="Circular"
};
for(const k of ["boardT","tabW","tabT","tabHook"])REGLAS[k]=v=>v.hold==="Pestañas";
const POSTES=["pitchX","pitchY","pilot","stand"];
export function seVe(id,v,cota){
 if(id==="libre")return interviene(v,cota);
 if(id==="caja"&&POSTES.includes(cota))return v.pcb==="Cuatro postes";
 return REGLAS[cota]?.(v)??true;
}
