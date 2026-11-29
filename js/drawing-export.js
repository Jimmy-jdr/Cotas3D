import {pens,dash} from "./sheet.js";
import {base,owner} from "./dxf-base.js";
const escape=s=>String(s).replace(/[<>&"]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"}[c]));
const n=x=>Number(x.toFixed(5));
export function svg({W,H,list}){
 const rows=list.map(e=>{
 const style='stroke="#15272c" stroke-width="'+pens[e.layer]+'" fill="none"'+(dash[e.layer]?' stroke-dasharray="'+dash[e.layer].join(" ")+'"':"");
 if(e.kind==="line")return '<line '+style+' x1="'+e.a[0]+'" y1="'+(H-e.a[1])+'" x2="'+e.b[0]+'" y2="'+(H-e.b[1])+'"/>';
 if(e.kind==="circle")return '<circle '+style+' cx="'+e.c[0]+'" cy="'+(H-e.c[1])+'" r="'+e.r+'"/>';
 return '<text x="'+e.a[0]+'" y="'+(H-e.a[1])+'" font-family="Arial,sans-serif" font-size="'+e.size+'">'+escape(e.value)+'</text>';
 });
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Plano de fabricación"><rect width="100%" height="100%" fill="white"/>'+rows.join("")+'</svg>';
}
export function dxf({s,list}){
 let handle=0x10000;const records=[];
 for(const e of list){
 const kind=e.kind.toUpperCase();
 const tags=[0,kind,5,(handle++).toString(16),330,owner,100,"AcDbEntity",8,e.layer,48,1/s];
 function point(code,p){tags.push(code,n(p[0]/s),code+10,n(p[1]/s),code+20,0)}
 if(kind==="LINE"){tags.push(100,"AcDbLine");point(10,e.a);point(11,e.b)}
 else if(kind==="CIRCLE"){tags.push(100,"AcDbCircle");point(10,e.c);tags.push(40,n(e.r/s))}
 else{tags.push(100,"AcDbText");point(10,e.a);tags.push(40,n(e.size/s),1,e.value.replace(/[\r\n]/g," "),100,"AcDbText")}
 records.push(tags.join("\n")+"\n");
 }
 return new Blob([base.replace("__SEED__",handle.toString(16)).replace("__ENTITIES__",()=>records.join(""))],{type:"application/dxf"});
}
// PDF 1.4 vector content, with WinAnsi Helvetica for Spanish labels.
function pdfString(s){
 const extra={"—":151,"–":150,"…":133};
 return Array.from(s,c=>{const b=extra[c]??(c.charCodeAt(0)<256?c.charCodeAt(0):63);return "\\"+b.toString(8).padStart(3,"0")}).join("");
}
export function pdf({W,H,list}){
 const f=72/25.4,stream=[f+" 0 0 "+f+" 0 0 cm"];
 let layer;
 const pt=p=>p.map(n).join(" ");
 for(const e of list){
 if(layer!==e.layer){layer=e.layer;stream.push(pens[layer]+" w ["+(dash[layer]||[]).join(" ")+"] 0 d")}
 if(e.kind==="line")stream.push(pt(e.a)+" m "+pt(e.b)+" l S");
 else if(e.kind==="text")stream.push("BT /F1 "+e.size+" Tf "+pt(e.a)+" Td ("+pdfString(e.value)+") Tj ET");
 else{const [x,y]=e.c,r=e.r,k=r*.5522847498;stream.push(pt([x+r,y])+" m");for(const p of [[x+r,y+k,x+k,y+r,x,y+r],[x-k,y+r,x-r,y+k,x-r,y],[x-r,y-k,x-k,y-r,x,y-r],[x+k,y-r,x+r,y-k,x+r,y]])stream.push(p.map(n).join(" ")+" c");stream.push("S")}
 }
 const data=stream.join("\n")+"\n";const objs=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Count 1 /Kids [3 0 R] >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+n(W*f)+" "+n(H*f)+"] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Length "+data.length+" >>\nstream\n"+data+"endstream"];
 let raw="%PDF-1.4\n";const offsets=[0];for(const [i,obj] of objs.entries()){offsets.push(raw.length);raw+=(i+1)+" 0 obj\n"+obj+"\nendobj\n"}
 const start=raw.length;raw+="xref\n0 6\n0000000000 65535 f \n"+offsets.slice(1).map(x=>String(x).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n"+start+"\n%%EOF\n";return new Blob([raw],{type:"application/pdf"});
}
