import {build} from 'esbuild';
import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PROJECT} from './js/config.js';
await build({entryPoints:['js/ui.js'],bundle:true,format:'esm',minify:true,outfile:'app.js',external:['./config.js']});
await build({entryPoints:['js/worker.js'],bundle:true,format:'esm',minify:true,outfile:'js/engine.js',external:['node:module']});
// The application bundle lives one directory above its editable sources.
writeFileSync('app.js',readFileSync('app.js','utf8').replaceAll('from"./config.js"','from"./js/config.js"'));
const homeURL="https://jimmy-jdr.github.io/Cotas3D/";
const meta='<title>'+PROJECT.name+'</title><meta property="og:title" content="'+PROJECT.name+'"><meta property="og:site_name" content="'+PROJECT.name+'"><meta property="og:type" content="website"><meta property="og:url" content="'+homeURL+'"><meta property="og:image" content="'+homeURL+'icons/icon-512.png"><meta property="og:description" content="Diseña, imprime y comprueba piezas paramétricas."><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+PROJECT.name+'"><meta name="application-name" content="'+PROJECT.name+'"><meta name="apple-mobile-web-app-title" content="'+PROJECT.name+'">';
writeFileSync('index.html',readFileSync('index.html','utf8').replace(/<!-- identidad -->[\s\S]*?<!-- \/identidad -->/,'<!-- identidad -->'+meta+'<!-- /identidad -->'));
const icons=[['icon-192.png',192,'any'],['icon-512.png',512,'any'],['icon-maskable-512.png',512,'maskable']];
writeFileSync('manifest.json',JSON.stringify({id:'./',name:PROJECT.name,short_name:PROJECT.name,lang:'es',start_url:'./',scope:'./',display:'standalone',theme_color:'#122c32',background_color:'#122c32',icons:icons.map(([name,size,purpose])=>({src:'./icons/'+name,sizes:size+'x'+size,type:'image/png',purpose}))},null,2));
function files(dir){return readdirSync(dir).flatMap(n=>{const path=dir+'/'+n;return statSync(path).isDirectory()?files(path):[path]})}
const assets=['./','./index.html','./styles.css','./metodo.html','./dibujo.html','./calidad.html','./montaje.html','./docs/fase6.html','./docs/fase7.html','./docs/manual.pdf','./docs/manual.html','./docs/glosario.html','./app.js','./js/config.js','./js/engine.js','./manifest.json',...['icons','models','vendor','licenses','ejemplos'].flatMap(files).map(s=>'./'+s)];
const hash=createHash('sha256');for(const f of assets.slice(1))hash.update(readFileSync(f));
writeFileSync('service-worker.js',`const PREFIX='cotas-pwa-'+new URL(self.registration.scope).pathname+'-';
const CACHE=PREFIX+'${PROJECT.version}-${hash.digest('hex').slice(0,10)}';
const ASSETS=${JSON.stringify(assets)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);if(e.request.mode==='navigate'&&(url.pathname===new URL(self.registration.scope).pathname||url.pathname.endsWith('/index.html')))return await cache.match('./index.html')||fetch(e.request);return await cache.match(e.request)||fetch(e.request)})());
});
`);
