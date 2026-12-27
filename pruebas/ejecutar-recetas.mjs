// Desde la raíz: python3 pruebas/plan-cad.py > plan.json; node pruebas/ejecutar-recetas.mjs plan.json
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {referenceParts} from '../js/reference.js';
let herramientas,oc;
if(process.env.COTAS_MODULO_ENSAYO){
 globalThis.self=globalThis;self.location=new URL('../js/engine.js',import.meta.url);
 globalThis.fetch=async p=>new Response(await readFile(new URL(p,self.location)));
 herramientas=await import(process.env.COTAS_MODULO_ENSAYO);oc=await herramientas.kernel;
}else{
 herramientas=await import('replicad');
 const {default:init}=await import('../vendor/replicad_single.js');
 oc=await init({wasmBinary:await readFile(new URL('../vendor/replicad_single.wasm',import.meta.url))});herramientas.setOC(oc);
 const fuente=await readFile(new URL('../vendor/DejaVuSans.ttf',import.meta.url)),avisar=console.warn;console.warn=()=>{};
 await herramientas.loadFont(fuente.buffer.slice(fuente.byteOffset,fuente.byteOffset+fuente.byteLength));console.warn=avisar;
}
const {draw,makeCylinder,measureVolume}=herramientas;
for(const c of JSON.parse(await readFile(process.argv[2]))){
 if(process.argv[3] && process.argv[3]!==c.id)continue;
 for(const [i,ops] of c.piezas.entries()){
  let body;
  for(const [titulo,cut,plane,z,h,pts,radio] of ops){
   if(plane==='TXT'){
    // Cada texto, centrado en su punto como hace el Taller (js/cad.js).
    const [textos,fontSize]=radio;
    textos.forEach((t,j)=>{
     const s=herramientas.sketchText(t,{fontSize}).extrude(h),c=s.boundingBox.center,m=s.translate(pts[j][0]-c[0],pts[j][1]-c[1],z);
     const old=body;body=cut?old.cut(m):old.fuse(m);old.delete();
    });
    continue;
   }
   const normal={XY:[0,0,1],XZ:[0,-1,0],YZ:[1,0,0]}[plane];let s;
   if(radio!==null){
    const [[a,b]]=pts;
    s=makeCylinder(radio,h,plane==='XY'?[a,b,z]:plane==='XZ'?[a,-z,b]:[z,a,b],normal);
   }else{
    const path=draw(pts[0]);for(const pt of pts.slice(1))path.lineTo(pt);
    const sk=path.close().sketchOnPlane(plane==='REV'?'XZ':plane);
    s=plane==='REV'?sk.revolve('Z').translate(h[0],h[1],0):sk.extrude(h).translate(...normal.map(n=>n*z));
   }
   if(body){const old=body;body=cut?old.cut(s):old.fuse(s);old.delete();s.delete()}else body=s;
  }
  const r=referenceParts([{name:'ensayo',shape:body}],oc,measureVolume)[0],ref=c.refs[i];
  assert(r.valid && r.solids===1,c.id+' '+i);
  assert(Math.abs(r.volumeMm3-ref.volumeMm3)<=Math.max(.01,ref.volumeMm3*.00001),JSON.stringify([c.id,c.caso,i,r.volumeMm3,ref.volumeMm3]));
  assert(r.boundsMm.flat().every((n,j)=>Math.abs(n-ref.boundsMm.flat()[j])<=.001),c.id+' envolvente');body.delete();
 }
 console.log(c.id,c.caso,c.piezas.length);
}
