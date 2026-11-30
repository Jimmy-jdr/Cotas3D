import {count} from "./analytics.js";
import {zipSync,strToU8} from "fflate";
import {STLExporter} from "three/addons/exporters/STLExporter.js";
import {GLTFExporter} from "three/addons/exporters/GLTFExporter.js";
import * as THREE from "three";
export function stl(group){group.updateMatrixWorld(true);return new Blob([new STLExporter().parse(group,{binary:true}).buffer])}
export async function glb(group){const part=group.clone();const bounds=new THREE.Box3().setFromObject(part,true),center=bounds.getCenter(new THREE.Vector3());part.position.sub(new THREE.Vector3(center.x,center.y,bounds.min.z));const copy=new THREE.Group();copy.add(part);copy.scale.setScalar(.001);copy.rotation.x=-Math.PI/2;copy.updateMatrixWorld(true);return new Blob([await new GLTFExporter().parseAsync(copy,{binary:true})],{type:"model/gltf-binary"})}
export function threeMF(group){
 group.updateMatrixWorld(true);
 const objects=group.children.map((part,n)=>{
 const geom=part.geometry,pos=geom.getAttribute("position"),indices=geom.index.array,unique=new Map(),vertices=[],remap=[];
 for(let i=0;i<pos.count;i++){
 const p=new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(part.matrixWorld);
 const coords=[p.x,p.y,p.z].map(a=>a.toFixed(6));const key=coords.join(",");
 if(!unique.has(key)){unique.set(key,vertices.length);vertices.push('<vertex x="'+coords[0]+'" y="'+coords[1]+'" z="'+coords[2]+'"/>')}
 remap.push(unique.get(key));
 }
 const faces=[];
 for(let i=0;i<indices.length;i+=3){
 const [a,b,c]=[0,1,2].map(k=>remap[indices[i+k]]);
 if(a!==b&&b!==c&&a!==c)faces.push('<triangle v1="'+a+'" v2="'+b+'" v3="'+c+'"/>');
 }
 return '<object type="model" id="'+(n+1)+'" name="'+part.name+'"><mesh><vertices>'+vertices.join("")+'</vertices><triangles>'+faces.join("")+'</triangles></mesh></object>';
 });
 const model='<model unit="millimeter" xml:lang="es" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>'+objects.join("")+'</resources><build>'+objects.map((_,i)=>'<item objectid="'+(i+1)+'"/>').join("")+'</build></model>';
 return new Blob([zipSync({"3D/3dmodel.model":strToU8(model),"[Content_Types].xml":strToU8('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'),"_rels/.rels":strToU8('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')})]);
}
export async function archive(entries){const data={};for(const [name,blob] of Object.entries(entries))data[name]=new Uint8Array(await blob.arrayBuffer());return new Blob([zipSync(data)])}
export function save(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();count("descarga-"+name.split(".").pop().toLowerCase());setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
