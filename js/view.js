import {thermalDims} from "./advanced-designs.js";
import {layout} from "./catalog.js";
import * as T from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
export function createView(host){
 const group=new T.Group(), scene=new T.Scene(), camera=new T.PerspectiveCamera(34,1,.1,4000);
 scene.background=new T.Color(0xe3efea); camera.up.set(0,0,1); scene.add(group);
 const material=new T.MeshStandardMaterial({color:0x36ac99,roughness:.58,metalness:.15,side:T.DoubleSide});
 scene.add(new T.HemisphereLight(0xffffff,0x6a8f85,2));
 const sun=new T.DirectionalLight(0xffffff,3);sun.position.set(-40,-100,180);scene.add(sun);
 let renderer,controls,plate,dim,box=new T.Box3(),size=new T.Vector3(),center=new T.Vector3();
 try{renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.prepend(renderer.domElement);controls=new OrbitControls(camera,renderer.domElement);controls.addEventListener("change",render);
 new ResizeObserver(()=>{if(host.clientWidth){renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();render()}}).observe(host);
 }catch{host.append("Vista 3D no disponible. Puedes seguir editando y exportando.");}
 function render(){renderer?.render(scene,camera)}
 function remove(obj){if(obj){scene.remove(obj);obj.geometry?.dispose();obj.material?.dispose()}}
 function setCamera(mode="Isométrica"){
 if(!controls)return;const dir={"Alzado":[0,-1,0],"Planta":[0,-.0001,1],"Perfil":[1,0,0],"Isométrica":[1,-1.45,1.1]}[mode];
 camera.position.copy(center).addScaledVector(new T.Vector3(...dir).normalize(),Math.max(size.x,size.y,size.z,16)*2.9);controls.target.copy(center);controls.update();render();
 }
 function update(meshes,state){
 for(const m of group.children.slice()){m.geometry.dispose();group.remove(m)}
 for(const m of meshes){
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(m.vertices,3));g.setAttribute("normal",new T.Float32BufferAttribute(m.normals,3));g.setIndex(m.triangles);
 const mesh=new T.Mesh(g,material);mesh.name=m.name;group.add(mesh);
 }
 group.position.set(0,0,0);group.rotation.set(0,0,state.rotation*Math.PI/180);group.updateMatrixWorld(true);box.setFromObject(group,true);box.getCenter(center);
 const [w,d]=state.bed;group.position.set(w/2-center.x,d/2-center.y,-box.min.z);group.updateMatrixWorld(true);box.setFromObject(group,true);box.getCenter(center);box.getSize(size);
 remove(plate);
 const lines=[];for(let x=0;x<w;x+=10)lines.push(x,0,-.12,x,d,-.12);for(let y=0;y<d;y+=10)lines.push(0,y,-.12,w,y,-.12);
 lines.push(w,0,-.12,w,d,-.12,0,d,-.12,w,d,-.12);
 const grid=new T.BufferGeometry();grid.setAttribute("position",new T.Float32BufferAttribute(lines,3));plate=new T.LineSegments(grid,new T.LineBasicMaterial({color:0xafc7bd}));scene.add(plate);remove(dim);dim=null;setCamera();
 return size.toArray();
 }
 // Tamaño de cada pieza tal como está girada en la placa.
 const sizes=()=>group.children.map(m=>new T.Box3().setFromObject(m,true).getSize(new T.Vector3()).toArray());
 function highlight(axis,length){
 remove(dim);dim=null;if(!group.children.length||!length){render();return}
 const start=center.clone(),end=center.clone();start.z=end.z=box.max.z+.5;
 if(axis==="z"){start.x=end.x=box.max.x+1;start.z=box.min.z;end.z=start.z+length}else{start.x-=length/2;end.x+=length/2}
 const g=new T.BufferGeometry().setFromPoints([start,end]);dim=new T.Line(g,new T.LineBasicMaterial({color:0xa84e00,depthTest:false}));dim.renderOrder=10;scene.add(dim);render()
 }
 // Contorno de la operación que se está editando, con sus puntos en las coordenadas de la pieza.
 let marca;
 function outline(contornos){
 remove(marca);marca=null;
 if(contornos?.length){
 const p=contornos.flatMap(c=>c.flatMap((a,i)=>{return [...a,...c[(i+1)%c.length]]}));
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));
 marca=new T.LineSegments(g,new T.LineBasicMaterial({color:0xd04a00,depthTest:false}));marca.renderOrder=11;
 marca.position.copy(group.position);marca.rotation.copy(group.rotation);scene.add(marca);
 }render()}
 const refs=new T.Group();scene.add(refs);
 function references(s){
 for(const m of refs.children.slice()){m.geometry.dispose();m.material.dispose();refs.remove(m)}
 const v=s.values;refs.rotation.copy(group.rotation);refs.position.copy(group.position);
 function block(x,y,z,w,d,h,color,opacity){const geo=new T.BoxGeometry(w,d,h),mat=new T.MeshStandardMaterial({color,transparent:true,opacity});const mesh=new T.Mesh(geo,mat);mesh.position.set(x+w/2,y+d/2,z+h/2);refs.add(mesh)}
 if(s.id==="termica"){
 const {boardX,boardY,sensorX,sensorY,stand}=thermalDims(v);
 block(boardX,boardY,v.wall+stand,v.boardL,v.boardW,v.boardT,0xd89935,.9);
 block(boardX,boardY,v.wall+stand+v.boardT,v.boardL,v.boardW,v.boardH-v.boardT,0xe2ac4d,.25);
 block(sensorX,sensorY,v.wall,v.sensorW,v.sensorL,v.sensorH,0x5779af,.7);
 }
 if(s.id==="carcasa"){const L=layout(s.placements,v.margin,v.wall);
 for(const p of L.parts){const c=p.component,z=v.wall+v.stand;if(p.holes.length){
 const outline=new T.Shape();outline.moveTo(p.x,p.y);outline.lineTo(p.x+p.w,p.y);outline.lineTo(p.x+p.w,p.y+p.d);outline.lineTo(p.x,p.y+p.d);outline.closePath();
 for(const [hx,hy] of p.holes){const rad=Math.min(1.3,hx-p.x,p.x+p.w-hx,hy-p.y,p.y+p.d-hy);if(rad>.1){const hole=new T.Path();hole.absarc(hx,hy,rad,0,Math.PI*2,true);outline.holes.push(hole)}}
 const thick=Math.min(1.6,c.h);const board=new T.Mesh(new T.ExtrudeGeometry(outline,{depth:thick,bevelEnabled:false}),new T.MeshStandardMaterial({color:0xd89935}));board.position.z=z;refs.add(board);
 if(c.h>thick)block(p.x,p.y,z+thick,p.w,p.d,c.h-thick,0xffbc52,.24);
 }else block(p.x,p.y,z,p.w,p.d,c.h,0xd89935,.65);
 if(c.port){const [cx,cy]=p.socket,w=c.port,depth=Math.min(3,p.w,p.d);
 const metal={0:[cx,cy-w/2,depth,w],90:[cx-w/2,cy,w,depth],180:[cx-depth,cy-w/2,depth,w],270:[cx-w/2,cy-depth,w,depth]}[p.turn];
 block(metal[0],metal[1],z+c.portZ,metal[2],metal[3],c.portH,0x596776,1)}

 if(c.port&&c.keep){const [x,y]=p.socket,k=c.keep,W=c.port;const q={0:[x-k,y-W/2,k,W],90:[x-W/2,y-k,W,k],180:[x,y-W/2,k,W],270:[x-W/2,y,W,k]}[p.turn];block(q[0],q[1],z+c.portZ,q[2],q[3],c.portH,0x9d62e8,.35)}
 }}
 render();
 }
 return {group,update,sizes,outline,references,setCamera,highlight,explode(on){group.children.forEach((m,i)=>{m.position.z=on&&i?size.z*.8:0});group.updateMatrixWorld(true);render()},transparent(on){material.transparent=on;material.opacity=on?.42:1;render()},section(fraction){if(!renderer)return;renderer.localClippingEnabled=true;material.clippingPlanes=fraction<1?[new T.Plane(new T.Vector3(0,0,-1),box.min.z+size.z*fraction)]:[];render()}};
}
