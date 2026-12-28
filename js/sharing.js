import QRCode from "./qr-lib/index.js";
import {plantilla} from "./templates.js";
import {completar,resumida} from "./libre.js";
const settings=["plate","rotation","layer","nozzle","material","tolerance"];
export function shareURL(s,base){
 const t=plantilla(s.id,s.values),values=s.id==="libre"?resumida(s.values):Object.fromEntries(t.params.filter(p=>s.values[p.id]!==p.value).map(p=>[p.id,s.values[p.id]]));
 const data={id:s.id,values,...Object.fromEntries(settings.map(k=>[k,s[k]]))};
 if(s.pieza_id&&s.cad){data.pieza_id=s.pieza_id;data.cad=s.cad;if(Number.isInteger(s.revision_cad))data.revision_cad=s.revision_cad;}
 if(s.analysis)data.analysis=studySettings(s.analysis);
 if(s.plate==="Personalizada")data.bed=s.bed;
 if(s.id==="carcasa")data.placements=s.placements;
 if(s.postura)data.postura=s.postura;
 const bytes=new TextEncoder().encode(JSON.stringify(data));
 if(bytes.length>9000)throw Error("El diseño es demasiado grande para un enlace. Compártelo en JSON.");
 const url=new URL("./",base);url.hash="d1="+btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");return url.href;
}
export function studySettings(a){
 const keys=["up","fill","loops","density","flow","delay","skins","L","a","b","h","F","target","support","mat","axis","designMaterial"];
 return Object.fromEntries(keys.filter(k=>typeof a?.[k]==="string"&&a[k].length<=40).map(k=>[k,a[k]]));
}
export function sharedState(hash,fresh,checked){
 if(!hash.startsWith("#d1="))return null;
 if(hash.length>12100)throw Error("El enlace supera el tamaño admitido.");
 const raw=atob(hash.slice(4).replaceAll("-","+").replaceAll("_","/")),d=JSON.parse(new TextDecoder().decode(Uint8Array.from(raw,c=>c.charCodeAt(0))));
 const t=typeof d.id==="string"&&plantilla(d.id);if(!t)throw Error("Plantilla desconocida.");
 const s=fresh(t);s.values=d.id==="libre"?completar(d.values):Object.fromEntries(t.params.map(p=>[p.id,d.values?.[p.id]??p.value]));
 for(const k of settings)if(Object.hasOwn(d,k))s[k]=d[k];
 if(d.pieza_id){s.pieza_id=d.pieza_id;s.cad=d.cad;if(d.origen==="creacion_cad")s.cotas_cad={...s.values};if(Number.isInteger(d.revision_cad))s.revision_cad=d.revision_cad;}
 if(d.analysis)s.analysis=studySettings(d.analysis);
 if(s.plate==="Personalizada")s.bed=d.bed;
 if(t.id==="carcasa")s.placements=d.placements;
 if(Object.hasOwn(d,"postura"))s.postura=d.postura;
 return checked(s);
}
export function drawQR(canvas,url){
 const qr=new QRCode(-1,1);qr.addData(url);qr.make();const n=qr.getModuleCount(),px=5;
 canvas.width=canvas.height=(n+8)*px;const ctx=canvas.getContext("2d");ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#11282c";
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*px,(y+4)*px,px,px);
}
