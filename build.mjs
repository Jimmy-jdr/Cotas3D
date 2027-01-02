import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
import {PROJECT} from './js/config.js';
// taller-local.js se sirve aparte: el navegador ejecuta el mismo archivo que comprueban las pruebas.
await build({entryPoints:['js/ui.js'],bundle:true,format:'esm',minify:true,outfile:'app.js',external:['./config.js','./taller-local.js']});
await build({entryPoints:['js/worker.js'],bundle:true,format:'esm',minify:true,outfile:'js/engine.js',external:['node:module']});
await build({entryPoints:['js/volver.js'],bundle:true,format:'iife',minify:true,outfile:'volver.js'});
await build({entryPoints:['js/traer.js'],bundle:true,format:'iife',minify:true,outfile:'traer.js'});
await build({entryPoints:['js/postura-worker.js'],bundle:true,format:'esm',minify:true,outfile:'js/posturas.js'});
// The application bundle lives one directory above its editable sources.
// Se carga sin empaquetar: un módulo que importara faltaría en la caché y la app no se abriría sin conexión.
if(/^\s*import\b/m.test(readFileSync('js/taller-local.js','utf8')))throw Error('taller-local.js no puede importar otros módulos.');
writeFileSync('app.js',readFileSync('app.js','utf8').replaceAll('from"./config.js"','from"./js/config.js"').replaceAll('from"./taller-local.js"','from"./js/taller-local.js"'));
const homeURL="https://jimmy-jdr.github.io/Cotas3D/";
const meta='<title>'+PROJECT.name+'</title><meta property="og:title" content="'+PROJECT.name+'"><meta property="og:site_name" content="'+PROJECT.name+'"><meta property="og:type" content="website"><meta property="og:url" content="'+homeURL+'"><meta property="og:image" content="'+homeURL+'icons/icon-512.png"><meta property="og:description" content="Diseña, imprime y comprueba piezas paramétricas."><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+PROJECT.name+'"><meta name="application-name" content="'+PROJECT.name+'"><meta name="apple-mobile-web-app-title" content="'+PROJECT.name+'">';
writeFileSync('index.html',readFileSync('index.html','utf8').replace(/<!-- identidad -->[\s\S]*?<!-- \/identidad -->/,'<!-- identidad -->'+meta+'<!-- /identidad -->'));
const icons=[['icon-192.png',192,'any'],['icon-512.png',512,'any'],['icon-maskable-512.png',512,'maskable']];
writeFileSync('manifest.json',JSON.stringify({id:'/Cotas3D/',name:PROJECT.name,short_name:PROJECT.name,lang:'es',start_url:'./',scope:'./',display:'standalone',theme_color:'#122c32',background_color:'#122c32',icons:icons.map(([name,size,purpose])=>({src:'./icons/'+name,sizes:size+'x'+size,type:'image/png',purpose}))},null,2));
await import('./scripts/letras.mjs');
await import('./scripts/sincronizar-motor.mjs');
await import('./scripts/contract.mjs');
await import('./scripts/guide.mjs');
await import('./scripts/cache.mjs');
