// Inventário dos pacotes instalados; não substitui análise das condições de licença.
import {readFileSync,existsSync,readdirSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
const lock=JSON.parse(readFileSync('package-lock.json','utf8'));
if(!lock.packages)throw Error('Lockfile incompatível.');
const lines=['CLAUSARIS — inventário de dependências instaladas','Não constitui aprovação jurídica das licenças.'];
const unresolved=[];
const published=resolve('dist/third-party-notices.txt');
// Não deixar aviso incompleto de uma execução anterior no artefato de distribuição.
rmSync(published,{force:true});
for(const [path,meta] of Object.entries(lock.packages).sort(([a],[b])=>a.localeCompare(b))){
 if(!path||meta.dev)continue;
 const folder=resolve(path);if(!existsSync(folder)){if(!meta.optional)unresolved.push(path+' ausente');continue;}
 const p=JSON.parse(readFileSync(resolve(folder,'package.json'),'utf8'));
 const names=readdirSync(folder,{withFileTypes:true}).filter(x=>x.isFile()&&/^(licen[cs]e|copying|notice|ofl)([._-].*)?$/i.test(x.name)).map(x=>x.name).sort();
 if(p.version!==meta.version)unresolved.push(`${p.name}: versão instalada diverge do lockfile`);
 lines.push(`\n${p.name} ${p.version} — ${typeof p.license==='string'?p.license:JSON.stringify(p.license??'não declarada')}`);
 if(!p.license||!names.length)unresolved.push(`${p.name}: conferir licença/aviso`);
 for(const n of names){try{lines.push(`\n--- ${n} ---\n${readFileSync(resolve(folder,n),'utf8')}`)}catch{unresolved.push(`${p.name}: não foi possível ler ${n}`)}}
}
lines.push('\nPENDÊNCIAS DE REVISÃO:',...unresolved);
mkdirSync('test-results',{recursive:true});writeFileSync('test-results/dependency-notices.txt',lines.join('\n'));
console.log(`Inventário em test-results/dependency-notices.txt; ${unresolved.length} itens para revisão.`);
if(unresolved.length)process.exitCode=1;
else if(existsSync('dist/index.html')){
 writeFileSync(published,lines.join('\n')+'\n');
 console.log('Avisos de terceiros copiados para dist/third-party-notices.txt.');
}
