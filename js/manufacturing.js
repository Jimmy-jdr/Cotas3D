// Rotate the assembly rigidly, then place its lowest point on the bed.
export function analyse(meshes,axis,rotation=0){
 const faces=[],low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
 const angle=rotation*Math.PI/180,cs=Math.cos(angle),sn=Math.sin(angle);
 for(const mesh of meshes){
 const points=[];for(let i=0;i<mesh.vertices.length;i+=3){
 const [x,y,z]=mesh.vertices.slice(i,i+3);
 const q=axis==="X"?[-z,y,x]:axis==="Y"?[x,-z,y]:[x,y,z];
 const p=[q[0]*cs-q[1]*sn,q[0]*sn+q[1]*cs,q[2]];points.push(p);
 p.forEach((v,k)=>{low[k]=Math.min(low[k],v);high[k]=Math.max(high[k],v)});
 }
 for(let i=0;i<mesh.triangles.length;i+=3){
 const p=mesh.triangles.slice(i,i+3).map(j=>points[j]);
 const [a,b,c]=p,u=b.map((v,k)=>v-a[k]),v=c.map((x,k)=>x-a[k]);
 const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
 const norm=Math.hypot(...n);if(norm>1e-10)faces.push({p,area:norm/2,nz:n[2]/norm,mid:(a[2]+b[2]+c[2])/3});
 }}
 let area=0,risk=0;
 for(const f of faces){area+=f.area;f.over=f.mid>low[2]+.001&&f.nz< -Math.SQRT1_2-1e-6;if(f.over)risk+=f.area*(-f.nz)}
 return {faces,area,risk,low,size:high.map((v,k)=>v-low[k])};
}
export function estimate(volume,surface,nozzle,perimeters,infill,rho,flow,layers,delay){
 const skin=Math.min(volume,surface*nozzle*perimeters);
 const plastic=skin+(volume-skin)*infill/100;
 return {mass:plastic*rho/1000,metres:plastic/(Math.PI*(1.75/2)**2)/1000,minutes:(plastic/flow+layers*delay)/60};
}
export function slice(canvas,model,z,thin=false,bridges=[]){
 const ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
 ctx.fillStyle="#102c32";ctx.fillRect(0,0,w,h);
 const scale=Math.min((w-40)/Math.max(.1,model.size[0]),(h-40)/Math.max(.1,model.size[1]));
 const px=p=>[(p[0]-model.low[0]-model.size[0]/2)*scale+w/2,h/2-(p[1]-model.low[1]-model.size[1]/2)*scale];
 for(const f of model.faces){
 const hits=[];for(let j=0;j<3;j++){const a=f.p[j],b=f.p[(j+1)%3];if((a[2]>z)===(b[2]>z))continue;
 const t=(z-a[2])/(b[2]-a[2]);hits.push(px(a.map((v,k)=>v+t*(b[k]-v))));}
 if(hits.length===2){ctx.strokeStyle=f.over?"#ffc66a":thin?"#ff8993":"#77ddc7";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(...hits[0]);ctx.lineTo(...hits[1]);ctx.stroke()}
 }
 for(const [a,b] of bridges){ctx.strokeStyle="#e485ff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(...px(a));ctx.lineTo(...px(b));ctx.stroke()}

}

// Sample two successive horizontal sections. Even/odd crossings include holes.
export function bridgeCandidates(model,z,previousZ){
 if(previousZ<model.low[2])return [];
 function segments(level){
 const result=[];
 for(const face of model.faces){
 const points=[];for(let i=0;i<3;i++){const a=face.p[i],b=face.p[(i+1)%3];
 if((a[2]>level)===(b[2]>level))continue;const f=(level-a[2])/(b[2]-a[2]);points.push([a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])])}
 if(points.length===2)result.push(points);
 }return result;
 }
 const upper=segments(z),lower=segments(previousZ),spans=[];
 for(let dir=0;dir<2;dir++){
 const cross=1-dir;
 const crossings=(segments,y)=>segments.filter(([a,b])=>(a[cross]>y)!==(b[cross]>y)).map(([a,b])=>a[dir]+(b[dir]-a[dir])*(y-a[cross])/(b[cross]-a[cross])).sort((a,b)=>a-b);
 const step=Math.max(.3,model.size[cross]/80);
 for(let y=model.low[cross]+step/2;y<model.low[cross]+model.size[cross];y+=step){
 const u=crossings(upper,y),l=crossings(lower,y);
 for(let j=1;j+1<l.length;j+=2){const left=l[j],right=l[j+1];
 if(right-left<=20)continue;
 for(let k=0;k+1<u.length;k+=2)if(u[k]<left&&u[k+1]>right){spans.push(dir===0?[[left,y],[right,y]]:[[y,left],[y,right]]);break}
 }}
 }return spans;
}
