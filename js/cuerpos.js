// Lo que mide cada cuerpo, girado como en la vista. Los que miden lo mismo van juntos, con todos sus nombres.
export function medidasDeCuerpos(meshes,giro=0){
 const a=giro*Math.PI/180,c=Math.cos(a),s=Math.sin(a),r=[];
 for(const {name,vertices:v} of meshes){
  const min=[1/0,1/0,1/0],max=[-1/0,-1/0,-1/0];
  for(let i=0;i<v.length;i+=3)[v[i]*c-v[i+1]*s,v[i]*s+v[i+1]*c,v[i+2]].forEach((x,k)=>{if(x<min[k])min[k]=x;if(x>max[k])max[k]=x});
  const tam=max.map((x,k)=>Math.round((x-min[k])*100)/100),igual=r.find(x=>x.tam.every((y,k)=>y===tam[k]));if(igual)igual.nombres.push(name);else r.push({nombres:[name],tam});
 }
 return r;
}
export const decirNombres=l=>l.length>1?l.slice(0,-1).join(", ")+" y "+l.at(-1):l[0];
