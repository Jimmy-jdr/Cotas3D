import {PROJECT} from "./config.js";
export const analyticsOn=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(PROJECT.goatCounterSite);
export function count(path,event=true){
 if(!analyticsOn||!navigator.onLine||navigator.doNotTrack==="1")return;
 const params=new URLSearchParams({p:path,e:event?"1":"0",rnd:String(Math.random())});
 const img=new Image();img.referrerPolicy="no-referrer";img.src="https://"+PROJECT.goatCounterSite+".goatcounter.com/count?"+params;
}
