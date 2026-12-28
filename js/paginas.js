// Páginas A4 de texto para el generador de PDF: parte las líneas y salta de página. Las usan la ficha técnica y la entrega.
export function escritor(cabecera,pie){
 const pages=[];let page,y;
 function text(x,y,value,size){page.list.push({kind:"text",layer:"ROTULO",a:[x,y],value,size})}
 function start(){page={W:210,H:297,list:[]};pages.push(page);text(15,280,cabecera,6);text(15,11,pie(pages.length),3);y=265}
 function line(str,size=3.5,ancho=72){
 const clean=String(str).replaceAll("σ","sigma").replaceAll("δ","flecha").replaceAll("Δ","desv. ").replaceAll("≈","aprox. ").replaceAll("−","-").replaceAll("⁴","^4").replaceAll("π","pi").replaceAll("≤","<=").replaceAll("≥",">=");
 for(const paragraph of clean.split(/\n+/)){
 let row="";
 for(const word of paragraph.match(/\S{1,63}/g)||[]){
 if(row.length+word.length>ancho){if(y<24)start();text(15,y,row,size);y-=6;row=""}
 row+=(row?" ":"")+word;
 }if(row){if(y<24)start();text(15,y,row,size);y-=6}
 }}
 function heading(str){if(y<42)start();y-=3;line(str,4.6)}
 // Imagen arriba a la derecha de la página en curso. Medidas en mm.
 function imagen(jpeg,px,w){const h=w*px[1]/px[0];page.list.push({kind:"image",a:[195-w,271-h],w,h,jpeg,px});return 271-h}
 function bajar(hasta){y=Math.min(y,hasta)}
 return {pages,start,line,heading,imagen,bajar};
}
