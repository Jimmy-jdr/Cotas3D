import {count} from "./analytics.js";
import {zipSync,strToU8} from "fflate";
import {GLTFExporter} from "three/addons/exporters/GLTFExporter.js";
import * as THREE from "three";
// Reciben una lista de piezas ya colocadas en la cama: {name, vertices, triangles}, en mm. Las de un mismo «bloque» forman un solo objeto.
export function stl(piezas){
 const caras=piezas.reduce((n,p)=>n+p.triangles.length/3,0),d=new DataView(new ArrayBuffer(84+50*caras));let o=84;d.setUint32(80,caras,true);
 for(const {vertices:V,triangles:T} of piezas)for(let i=0;i<T.length;i+=3){
  const [a,b,c]=[T[i]*3,T[i+1]*3,T[i+2]*3],u=[0,1,2].map(k=>V[b+k]-V[a+k]),v=[0,1,2].map(k=>V[c+k]-V[a+k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;
  for(const x of [...n.map(x=>x/l),...[a,b,c].flatMap(q=>[V[q],V[q+1],V[q+2]])]){d.setFloat32(o,x,true);o+=4}
  o+=2;
 }
 return new Blob([d.buffer]);
}
const objeto=({name,vertices,triangles,normals})=>{const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(normals,3));g.setIndex(new THREE.BufferAttribute(Uint32Array.from(triangles),1));const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x36ac99,roughness:.58,metalness:.15,side:THREE.DoubleSide}));m.name=name;return m};
export async function glb(piezas){const part=new THREE.Group();part.add(...piezas.map(objeto));const bounds=new THREE.Box3().setFromObject(part,true),center=bounds.getCenter(new THREE.Vector3());part.position.set(-center.x,-center.y,-bounds.min.z);const copy=new THREE.Group();copy.add(part);copy.scale.setScalar(.001);copy.rotation.x=-Math.PI/2;copy.updateMatrixWorld(true);return new Blob([await new GLTFExporter().parseAsync(copy,{binary:true})],{type:"model/gltf-binary"})}
const xml=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export function threeMF(piezas){
 const juntas=[];for(const p of piezas){const b=p.bloque!==undefined&&juntas.find(j=>j.bloque===p.bloque);if(b)b.l.push(p);else juntas.push({bloque:p.bloque,name:p.nombreBloque??p.name,l:[p]})}
 const objects=juntas.map(({name,l},n)=>{
 const vertices=[],faces=[];
 for(const {vertices:V,triangles:T} of l){
 const unique=new Map(),remap=[];
 for(let i=0;i<V.length;i+=3){
 const coords=[V[i],V[i+1],V[i+2]].map(a=>(Math.abs(a)<5e-7?0:a).toFixed(6)),key=coords.join(",");
 if(!unique.has(key)){unique.set(key,vertices.length);vertices.push('<vertex x="'+coords[0]+'" y="'+coords[1]+'" z="'+coords[2]+'"/>')}
 remap.push(unique.get(key));
 }
 for(let i=0;i<T.length;i+=3){
 const [a,b,c]=[0,1,2].map(k=>remap[T[i+k]]);
 if(a!==b&&b!==c&&a!==c)faces.push('<triangle v1="'+a+'" v2="'+b+'" v3="'+c+'"/>');
 }}
 return '<object type="model" id="'+(n+1)+'" name="'+xml(name)+'"><mesh><vertices>'+vertices.join("")+'</vertices><triangles>'+faces.join("")+'</triangles></mesh></object>';
 });
 const model='<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+objects.join("")+'</resources><build>'+objects.map((_,i)=>'<item objectid="'+(i+1)+'"/>').join("")+'</build></model>';
 return new Blob([zipSync({"3D/3dmodel.model":strToU8(model),"[Content_Types].xml":strToU8('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":strToU8('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')})]);
}
export async function archive(entries){const data={};for(const [name,blob] of Object.entries(entries))data[name]=new Uint8Array(await blob.arrayBuffer());return new Blob([zipSync(data)])}
export function save(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();count("descarga-"+name.split(".").pop().toLowerCase());setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
