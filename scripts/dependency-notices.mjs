// Inventário dos pacotes instalados; não substitui análise das condições de licença.
import {readFileSync,existsSync,readdirSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {robotoNotice} from './roboto-notice.mjs';
const inspected={
 'brotli@2.2.0':'de6813acfdd0af04ab28fe1066f82107d91ad6d3bc90d5fd76f7966b87149df5',
 'dfa@2.0.0':'b068091882ea900078f7d5abe86c5cd15a6a1145a3e9d1c8beed55c527d1c463',
};
function fingerprint(folder){
 const files=[];
 function walk(dir,prefix=''){
  for(const e of readdirSync(dir,{withFileTypes:true})){
   const rel=prefix+e.name;
   if(e.isDirectory())walk(resolve(dir,e.name),rel+'/');
   else if(e.isFile())files.push([rel,createHash('sha256').update(readFileSync(resolve(dir,e.name))).digest('hex')]);
   else throw Error('Entrada não regular: '+rel);
  }
 }
 walk(folder);
 files.sort(([a],[b])=>a<b?-1:a>b?1:0);
 return createHash('sha256').update(files.map(([p,h])=>p+'\0'+h+'\n').join('')).digest('hex');
}
let supplemental=false;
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
 const key=p.name+'@'+p.version;
 if(!p.license||!names.length){
  if(p.license==='MIT'&&inspected[key]){
   try{
    if(fingerprint(folder)!==inspected[key])throw Error('impressão digital diferente da cópia examinada');
    supplemental=true;
    lines.push('Avisos suplementares versionados: docs/licencas/brotli-dfa.txt e Apache-2.0.txt. Revisão jurídica e do bundle não dispensadas.');
   }catch(e){unresolved.push(key+': '+e.message);}
  }else unresolved.push(key+': conferir licença/aviso');
 }
 for(const n of names){try{lines.push(`\n--- ${n} ---\n${readFileSync(resolve(folder,n),'utf8')}`)}catch{unresolved.push(`${p.name}: não foi possível ler ${n}`)}}
}
if(supplemental){
 try{
  for(const name of ['brotli-dfa.txt','Apache-2.0.txt']){
   const notice=readFileSync(resolve('docs/licencas',name),'utf8');
   if(!notice.trim())throw Error('aviso vazio: '+name);
   lines.push('\n--- Suplemento: '+name+' ---\n'+notice);
  }
 }catch(e){unresolved.push('Avisos suplementares: '+e.message);}
}
try{lines.push(robotoNotice());}catch(e){unresolved.push('Roboto: '+e.message);}
lines.push('\nPENDÊNCIAS AUTOMÁTICAS DE INVENTÁRIO:',...unresolved);
lines.push('A ausência de pendências automáticas não dispensa revisão de licenças dos artefatos efetivamente distribuídos.');
mkdirSync('test-results',{recursive:true});writeFileSync('test-results/dependency-notices.txt',lines.join('\n'));
console.log(`Inventário em test-results/dependency-notices.txt; ${unresolved.length} itens para revisão.`);
if(unresolved.length)process.exitCode=1;
else if(existsSync('dist/index.html')){
 writeFileSync(published,lines.join('\n')+'\n');
 console.log('Avisos de terceiros copiados para dist/third-party-notices.txt.');
}
