// Units: N, mm, MPa. Laboratory flexural properties, XY then Z.
export const profiles={
 PLA:{name:"Bambu PLA Basic",rho:1.24,XY:[2750,76],Z:[2370,59]},
 PETG:{name:"Bambu PETG HF",rho:1.28,XY:[2050,64],Z:[1810,48]},
 ABS:{name:"Bambu ABS",rho:1.05,XY:[1880,62],Z:[1590,39]}
};
export function beam({L,a,b,h,F,t,skin,infill,axis,material,support}){
 if(![L,a,b,h,F,t,skin,infill].every(Number.isFinite)||Math.min(L,a,b,h,F,t,skin)<=0||a>L||support==="simple"&&a===L||infill<0||infill>100)throw Error("Revisa las dimensiones y sitúa la fuerza dentro del tramo cargado.");
 const [E,R]=profiles[material][axis];
 const gross=b*h**3/12;
 const hollow=Math.max(0,b-2*t)*Math.max(0,h-2*skin)**3/12;
 // For partial infill only the continuous outer shell carries load in this model.
 const I=infill===100?gross:gross-hollow;
 const M=support==="simple"?F*a*(L-a)/L:F*a;
 const deflection=support==="simple"?F*a*a*(L-a)**2/(3*E*I*L):F*a**3/(3*E*I);
 const stress=M*h/(2*I);
 return {I,M,stress,deflection,n:R/stress,E,R};
}
