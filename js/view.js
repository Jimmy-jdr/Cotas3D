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
 function highlight(axis,length){
 remove(dim);dim=null;if(!group.children.length||!length){render();return}
 const start=center.clone(),end=center.clone();start.z=end.z=box.max.z+.5;
 if(axis==="z"){start.x=end.x=box.max.x+1;start.z=box.min.z;end.z=start.z+length}else{start.x-=length/2;end.x+=length/2}
 const g=new T.BufferGeometry().setFromPoints([start,end]);dim=new T.Line(g,new T.LineBasicMaterial({color:0xa84e00,depthTest:false}));dim.renderOrder=10;scene.add(dim);render()
 }
 return {group,update,setCamera,highlight,explode(on){group.children.forEach((m,i)=>{m.position.z=on&&i?size.z*.8:0});group.updateMatrixWorld(true);render()},transparent(on){material.transparent=on;material.opacity=on?.42:1;render()},section(fraction){if(!renderer)return;renderer.localClippingEnabled=true;material.clippingPlanes=fraction<1?[new T.Plane(new T.Vector3(0,0,-1),box.min.z+size.z*fraction)]:[];render()}};
}
