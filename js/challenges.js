import {templates} from "./templates.js";
export const exampleChallenge={format:"cotas3d-reto-1",title:"Aloja un Arduino Nano",task:"Prepara una carcasa para la ficha del Arduino Nano. Utiliza el cierre por labio y ajusta la pared y el juego lateral. Justifica cómo sujetarías la placa y cómo comprobarías el acceso al USB.",template:"carcasa",component:"nano",rules:[{metric:"wall",op:">=",target:1.6,variation:.2},{metric:"gap",op:"=",target:.5,variation:0},{metric:"mass",op:"<",target:20,variation:0}]};
export function seed(code){
 let h=2166136261;for(const c of String(code).normalize("NFC").trim()){h=Math.imul(h^c.codePointAt(0),16777619)}return h>>>0;
}
export function metrics(id){
 const t=templates.find(t=>t.id===id);
 return Object.fromEntries([...(t?.params||[]).filter(p=>typeof p.value==="number").map(p=>[p.id,p.label]),["mass","Masa estimada (g)"],...(id==="viga"?[["safety","Coeficiente de seguridad en flexión"]]:[])]);
}
export function checkChallenge(c){
 const t=templates.find(t=>t.id===c?.template);
 if(c?.format!=="cotas3d-reto-1"||!t||typeof c.title!=="string"||!c.title.trim()||c.title.length>100||typeof c.task!=="string"||!c.task.trim()||c.task.length>1500)throw Error("Revisa el formato del reto, la plantilla, el título y el enunciado.");
 if(c.component&&!(t.id==="carcasa"&&c.component==="nano"))throw Error("Componente de reto desconocido.");
 if(!Array.isArray(c.rules)||!c.rules.length||c.rules.length>12)throw Error("Define de uno a doce criterios.");
 for(const r of c.rules){
 if(!r||!Object.hasOwn(metrics(t.id),r.metric)||![">=", "<=",">","<","="].includes(r.op)||![r.target,r.variation].every(n=>Number.isFinite(n)&&Math.abs(n)<=1e6)||r.variation<0)throw Error("Criterio numérico no válido.");
 }
 return c;
}
export function assigned(c,code){
 return c.rules.map((r,i)=>({...r,value:r.target+((seed(code+"|"+c.title+"|"+i)%3)-1)*r.variation}));
}
export function meets(n,op,target){
 if(!Number.isFinite(n))return false;
 const delta=n-target,eps=1e-8;
 return {"=":Math.abs(delta)<=eps,">=":delta>=-eps,"<=":delta<=eps,">":delta>eps,"<":delta< -eps}[op]===true;
}
