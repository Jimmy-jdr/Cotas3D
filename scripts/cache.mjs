import {readFileSync,writeFileSync,readdirSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PROJECT} from '../js/config.js';
function files(dir){return readdirSync(dir).flatMap(n=>{const path=dir+'/'+n;return statSync(path).isDirectory()?files(path):[path]})}
const assets=['./','./index.html','./styles.css','./metodo.html','./dibujo.html','./calidad.html','./montaje.html','./docs/fase6.html','./docs/fase7.html','./docs/freecad.html','./docs/freecad-instalacion.png','./descargas/Cotas3D-FreeCAD-1.2.1.zip','./descargas/Cotas3D-MCP-1.2.1.zip','./descargas/Cotas3D-FreeCAD-1.2.4.zip','./descargas/Cotas3D-MCP-1.2.4.zip','./descargas/Cotas3D-FreeCAD-1.3.7.zip','./descargas/Cotas3D-MCP-1.3.7.zip','./descargas/Cotas3D-FreeCAD-1.3.6.zip','./descargas/Cotas3D-MCP-1.3.6.zip','./descargas/Cotas3D-FreeCAD-1.3.5.zip','./descargas/Cotas3D-MCP-1.3.5.zip','./descargas/Cotas3D-FreeCAD-1.3.4.zip','./descargas/Cotas3D-MCP-1.3.4.zip','./descargas/Cotas3D-FreeCAD-1.3.3.zip','./descargas/Cotas3D-MCP-1.3.3.zip','./descargas/Cotas3D-FreeCAD-1.3.2.zip','./descargas/Cotas3D-FreeCAD-1.3.1.zip','./descargas/Cotas3D-FreeCAD-1.2.5.zip','./descargas/Cotas3D-MCP-1.2.5.zip','./docs/solidworks.html','./docs/solidworks-instalacion.png','./descargas/Cotas3D-SOLIDWORKS-1.1.1.zip','./docs/fusion.html','./docs/fusion-instalacion.png','./descargas/Cotas3D-Fusion-1.1.1.zip','./docs/manual.pdf','./docs/manual.html','./docs/glosario.html','./app.js','./CHANGELOG.md','./js/error-cota.js','./js/config.js','./js/taller-local.js','./js/engine.js','./js/reference.js','./js/interchange.js','./js/templates.js','./js/level-templates.js','./js/advanced-designs.js','./js/catalog.js','./js/gear-info.js','./manifest.json',...['icons','models','vendor','licenses','ejemplos','intercambio'].flatMap(files).map(s=>'./'+s)];
for(const ruta of ['./descargas/Cotas3D-Actualizador-escritorio.zip','./descargas/cotas3d-estable.json','./PUBLICAR-1.3.7.md']) if(!assets.includes(ruta)) assets.push(ruta);
const hash=createHash('sha256');for(const f of assets.slice(1))hash.update(readFileSync(f));
writeFileSync('service-worker.js',`const PREFIX='cotas-pwa-'+new URL(self.registration.scope).pathname+'-';
const CACHE=PREFIX+'${PROJECT.version}-${hash.digest('hex').slice(0,10)}';
const ASSETS=${JSON.stringify(assets)};
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);if(e.request.mode==='navigate'&&(url.pathname===new URL(self.registration.scope).pathname||url.pathname.endsWith('/index.html')))return await cache.match('./index.html')||fetch(e.request);return await cache.match(e.request)||fetch(e.request)})());
});
`);
