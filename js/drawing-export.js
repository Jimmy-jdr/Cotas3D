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
 const extra={"—":151,"–":150,"…":133,"€":128,"‘":145,"’":146,"“":147,"”":148,"•":149};
 return Array.from(s,c=>{const b=extra[c]??(c.charCodeAt(0)<256?c.charCodeAt(0):63);return "\\"+b.toString(8).padStart(3,"0")}).join("");
}
function pdfStream({list}){
 const f=72/25.4,stream=[f+" 0 0 "+f+" 0 0 cm"];
 let layer;
 const pt=p=>p.map(n).join(" ");
 for(const e of list){
 if(e.kind==="image"){stream.push("q "+pt([e.w,0])+" 0 "+n(e.h)+" "+pt(e.a)+" cm /Im"+e.id+" Do Q");continue}
 if(layer!==e.layer){layer=e.layer;stream.push(pens[layer]+" w ["+(dash[layer]||[]).join(" ")+"] 0 d")}
 if(e.kind==="line")stream.push(pt(e.a)+" m "+pt(e.b)+" l S");
 else if(e.kind==="text")stream.push("BT /F1 "+e.size+" Tf "+pt(e.a)+" Td ("+pdfString(e.value)+") Tj ET");
 else{const [x,y]=e.c,r=e.r,k=r*.5522847498;stream.push(pt([x+r,y])+" m");for(const p of [[x+r,y+k,x+k,y+r,x,y+r],[x-k,y+r,x-r,y+k,x-r,y],[x-r,y-k,x-k,y-r,x,y-r],[x+k,y-r,x+r,y-k,x+r,y]])stream.push(p.map(n).join(" ")+" c");stream.push("S")}
 }
 return stream.join("\n")+"\n";
}
// Todo el archivo es ASCII: las imágenes van en hexadecimal y el adjunto, con sus letras especiales escapadas.
// «adjunto» es {nombre,texto}: un archivo incrustado normal de PDF, que se conserva al volver a guardarlo con otro programa.
export function pagedPDF(pages,adjunto){
 const kids=pages.map((_,i)=>(4+2*i)+" 0 R").join(" "),fotos=pages.flatMap(p=>p.list.filter(e=>e.kind==="image")),base=3+2*pages.length;
 fotos.forEach((e,i)=>e.id=i+1);
 const names=adjunto?" /Names << /EmbeddedFiles << /Names [("+adjunto.nombre+") "+(base+fotos.length+2)+" 0 R] >> >>":"";
 const objs=["<< /Type /Catalog /Pages 2 0 R"+names+" >>","<< /Type /Pages /Count "+pages.length+" /Kids ["+kids+"] >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"];
 for(const page of pages){
 const data=pdfStream(page),f=72/25.4,suyas=page.list.filter(e=>e.kind==="image").map(e=>"/Im"+e.id+" "+(base+e.id)+" 0 R").join(" ");
 objs.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+n(page.W*f)+" "+n(page.H*f)+"] /Resources << /Font << /F1 3 0 R >>"+(suyas?" /XObject << "+suyas+" >>":"")+" >> /Contents "+(objs.length+2)+" 0 R >>","<< /Length "+data.length+" >>\nstream\n"+data+"endstream");
 }
 for(const {jpeg,px} of fotos){const hex=Array.from(jpeg,b=>b.toString(16).padStart(2,"0")).join("")+">";
 objs.push("<< /Type /XObject /Subtype /Image /Width "+px[0]+" /Height "+px[1]+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length "+hex.length+" >>\nstream\n"+hex+"\nendstream")}
 if(adjunto){const {nombre,texto}=adjunto;
 objs.push("<< /Type /EmbeddedFile /Subtype /application#2Fjson /Length "+texto.length+" /Params << /Size "+texto.length+" >> >>\nstream\n"+texto+"\nendstream","<< /Type /Filespec /F ("+nombre+") /UF ("+nombre+") /EF << /F "+(objs.length+1)+" 0 R >> >>")}
 let raw=adjunto?"%PDF-1.7\n":"%PDF-1.4\n";const offsets=[0];for(const [i,obj] of objs.entries()){offsets.push(raw.length);raw+=(i+1)+" 0 obj\n"+obj+"\nendobj\n"}
 const start=raw.length;raw+="xref\n0 "+(objs.length+1)+"\n0000000000 65535 f \n"+offsets.slice(1).map(x=>String(x).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+(objs.length+1)+" /Root 1 0 R >>\nstartxref\n"+start+"\n%%EOF\n";return new Blob([raw],{type:"application/pdf"});
}

export const pdf=page=>pagedPDF([page]);
