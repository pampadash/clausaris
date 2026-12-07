// Verificação de artefatos estáticos antes de homologar o Vite ou publicar.
import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../dist/'+p,import.meta.url),'utf8');
const paths=['termos','privacidade','cookies'];
const html=read('index.html');
assert.match(html,/src="(?:\.\/)?reveal\.js"/,'Script de entradas ausente ou não relativo');
assert.ok(existsSync(new URL('../dist/reveal.js',import.meta.url)),'Script de entradas ausente no build');
for(const p of paths){
 const legal=read(p+'/index.html');
 assert.ok(legal.includes('href="../index.html"'),'Retorno ausente: '+p);
 assert.ok(legal.includes('src="../reveal.js"'),'Script ausente: '+p);
 for(const dest of paths)assert.ok(legal.includes('href="../'+dest+'/index.html"'),'Link ausente: '+p+' → '+dest);
}
for(const p of ['legal.css','favicon.svg','clausaris.svg'])assert.ok(existsSync(new URL('../dist/'+p,import.meta.url)),p+' ausente');
for(const p of ['index.html',...paths.map(p=>p+'/index.html')]){const page=read(p);assert.match(page,/name="robots" content="noindex,nofollow"/);assert.match(page,/name="description" content="[^"]+"/);assert.match(page,/property="og:title"/);}
assert.match(read('robots.txt'),/Disallow: \//);
assert.doesNotMatch(read('sitemap.xml'),/<loc>/);
assert.match(read('llms.txt'),/CLAUSARIS/);
console.log('Artefatos estáticos, links e caminhos relativos: OK.');
