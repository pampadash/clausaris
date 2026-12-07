// Verifica a produção preparada; não inicia publicação.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {pages} from './prepare-site.mjs';
import {loadReleaseConfig,productionConfig,staticFiles} from './production-site.mjs';
const read=p=>readFileSync('dist/'+p,'utf8');
const config=loadReleaseConfig();
const base=productionConfig(config,JSON.parse(readFileSync('package.json','utf8')).version);
const files=staticFiles('dist');
const expected=pages.map(p=>new URL(p[1].replace(/index\.html$/,''),base).href);
for(const [i,p] of pages.entries()){
 const html=read(p[0]);
 assert.match(html,/name="robots" content="index,follow"/);
 assert.ok(html.includes('rel="canonical" href="'+expected[i]+'"'));
 assert.ok(html.includes('property="og:image" content="'+new URL('og.png',base).href+'"'));
 assert.doesNotMatch(html,/NÃO VIGENTE|MINUTA PARA REVISÃO|noindex/i);
}
assert.deepEqual([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),expected);
assert.match(read('robots.txt'),/Allow: \//);
assert.ok(read('robots.txt').includes('Sitemap: '+new URL('sitemap.xml',base).href));
assert.match(read('404.html'),/noindex,nofollow/);
assert.match(read('_headers'),/Content-Security-Policy:/);
assert.ok(files.includes('og.png')&&files.includes('third-party-notices.txt'));
assert.match(read('third-party-notices.txt'),/PENDÊNCIAS AUTOMÁTICAS DE INVENTÁRIO:\nA ausência/);
console.log('Gate técnico de produção aprovado. Publicação manual, sem deploy automático.');
