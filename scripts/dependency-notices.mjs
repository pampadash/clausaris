// Inventário dos pacotes instalados; não substitui análise das condições de licença.
import {readFileSync,existsSync,readdirSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const lock=JSON.parse(readFileSync('package-lock.json','utf8'));
if(!lock.packages)throw Error('Lockfile incompatível.');
const lines=['CLAUSARIS — inventário de dependências instaladas','Não constitui aprovação jurídica das licenças.'];
const unresolved=[];
for(const [path,meta] of Object.entries(lock.packages).sort(([a],[b])=>a.localeCompare(b))){
 if(!path||meta.dev)continue;
 const folder=resolve(path);if(!existsSync(folder)){if(!meta.optional)unresolved.push(path+' ausente');continue;}
 const p=JSON.parse(readFileSync(resolve(folder,'package.json'),'utf8'));
 const names=readdirSync(folder).filter(x=>/^(licen[cs]e|copying|notice|ofl)([._-].*)?$/i.test(x));
 lines.push(`\n${p.name} ${p.version} — ${typeof p.license==='string'?p.license:JSON.stringify(p.license??'não declarada')}`);
 if(!p.license||!names.length)unresolved.push(`${p.name}: conferir licença/aviso`);
 for(const n of names){try{lines.push(`\n--- ${n} ---\n${readFileSync(resolve(folder,n),'utf8')}`)}catch{unresolved.push(`${p.name}: não foi possível ler ${n}`)}}
}
lines.push('\nPENDÊNCIAS DE REVISÃO:',...unresolved);
mkdirSync('test-results',{recursive:true});writeFileSync('test-results/dependency-notices.txt',lines.join('\n'));
console.log(`Inventário em test-results/dependency-notices.txt; ${unresolved.length} itens para revisão.`);
if(unresolved.length)process.exitCode=1;
