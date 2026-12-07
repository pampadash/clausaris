// Verifica a fonte efetivamente distribuída pelo pdfmake 0.3.15.
// A versão e os hashes foram extraídos do build Windows homologado.
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const expected={
 'Roboto-Italic.ttf':'0efc07ef597e416675d3bb82585d78f93558d76f7aa692f12ff1e857a81c3db4',
 'Roboto-Medium.ttf':'71f5e045584ffccfe28e89abc8b4d91841c824c9c9a8379009ef6711f22b462d',
 'Roboto-MediumItalic.ttf':'c7845496f25ccc759092aeababf7b35b288248d88380c474006b0ae2fe38fa4f',
 'Roboto-Regular.ttf':'a6ec0ffaad7339c18c90c6a9728465e9003ae725a8769401af356a8afe523690',
};
function verify(source){
 const found=new Set();
 const pattern=/["']?([\w.-]+\.ttf)["']?\s*:\s*["']([A-Za-z0-9+/=]+)["']/g;
 for(const [,name,b64] of source.matchAll(pattern)){
  if(found.has(name)||!Object.hasOwn(expected,name))throw Error('Fonte inesperada: '+name);
  if(createHash('sha256').update(Buffer.from(b64,'base64')).digest('hex')!==expected[name])throw Error('Fonte alterada: '+name);
  found.add(name);
 }
 if(found.size!==Object.keys(expected).length)throw Error('Conjunto de fontes incompleto');
}
export function robotoNotice(){
 const meta=JSON.parse(readFileSync('node_modules/pdfmake/package.json','utf8'));
 if(meta.version!=='0.3.15')throw Error('Versão do pdfmake exige nova revisão de fontes');
 verify(readFileSync('node_modules/pdfmake/build/vfs_fonts.js','utf8'));
 if(existsSync('dist/index.html')){
  const chunks=readdirSync('dist/assets').filter(n=>/^vfs_fonts-.*\.js$/.test(n));
  if(chunks.length!==1)throw Error('Chunk de fontes ausente ou ambíguo');
  verify(readFileSync(resolve('dist/assets',chunks[0]),'utf8'));
 }
 const notice=readFileSync('docs/licencas/Roboto-OFL.txt','utf8');
 if(!notice.includes('Copyright 2011 The Roboto Project Authors')||!notice.includes('SIL OPEN FONT LICENSE Version 1.1'))throw Error('Aviso Roboto incompleto');
 return '\n--- Roboto 3.016 (2026), quatro fontes incorporadas ao pdfmake ---\n'+notice;
}
