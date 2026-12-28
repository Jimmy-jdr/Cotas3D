// Lo que mide cada cuerpo, girado como en la vista: «caja» son sus extremos exactos, los del sólido. Los que miden lo mismo van juntos, con todos sus nombres.
const centesimas=caja=>[0,1,2].map(k=>Math.round((caja[k+3]-caja[k])*100)/100);
export function medidasDeCuerpos(meshes){
 const r=[];
 for(const {name,caja} of meshes){const tam=centesimas(caja),igual=r.find(x=>x.tam.every((y,k)=>y===tam[k]));if(igual)igual.nombres.push(name);else r.push({nombres:[name],tam})}
 return r;
}
// Lo que ocupan todos juntos, tal como están en la vista.
export const conjunto=meshes=>centesimas(meshes[0].caja.map((_,k)=>Math[k<3?"min":"max"](...meshes.map(m=>m.caja[k]))));
export const decirNombres=l=>l.length>1?l.slice(0,-1).join(", ")+" y "+l.at(-1):l[0];
