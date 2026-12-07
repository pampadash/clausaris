// Exercita o mesmo compositor e o mesmo pdfmake/vfs do aplicativo, sem dados reais.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import pdfMake from 'pdfmake/build/pdfmake.js';
import vfs from 'pdfmake/build/vfs_fonts.js';
import { newWorkspace, issue } from '../src/model.ts';
import { documentDefinition } from '../src/document.ts';
pdfMake.addVirtualFileSystem(vfs);
const out = new URL('../test-results/pdfs/',import.meta.url);
await mkdir(out,{recursive:true});
const create = (long=false)=>{
 const w=newWorkspace();
 Object.assign(w.draft,{project:'PROJETO-FICTICIO',quote:'ORC-FICTICIO-R01',brief:'BRF-FICTICIO-R01',scope:'Criação de identidade visual fictícia. Não constitui contratação real.',conditions:'Preço, prazo e duas rodadas de revisão meramente ilustrativos.',formalization:'Local e data a definir.'});
 Object.assign(w.draft.provider,{name:'Prestador fictício',qualification:'Qualificação ilustrativa'});
 Object.assign(w.draft.client,{name:'Cliente fictício',qualification:'Qualificação ilustrativa'});
 if(long){w.draft.blocks=Array.from({length:20},(_,i)=>({id:`FIX-${i}`,title:`Cláusula fictícia ${i+1}`,text:('Texto exclusivamente sintético para testar acentos, paginação e integridade da composição. '.repeat(14)).trim()}));}
 return issue(w,new Date('2026-12-07T12:00:00Z')).records[0];
};
for(const [name,long,legacy] of [['minuta-v2',false,false],['minuta-v2-multipagina',true,false],['minuta-v1',false,true]]){
 const record=create(long);if(legacy)delete record.documentVersion;
 const data=Buffer.from(await pdfMake.createPdf(documentDefinition(record)).getBuffer());
 assert.equal(data.subarray(0,5).toString(),'%PDF-');
 assert.ok(data.length>1000);
 assert.match(data.subarray(-1024).toString('latin1'),/%%EOF/);
 const pages=(data.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;
 assert.ok(pages>=1,`${name}: nenhuma página identificada`);
 if(long)assert.ok(pages>1,'O documento longo deve ocupar múltiplas páginas');
 await writeFile(new URL(name+'.pdf',out),data);
 console.log(`${name}: ${pages} página(s), ${data.length} bytes`);
}
console.log('PDFs sintéticos gerados em test-results/pdfs. Inspecione conteúdo, paginação e alinhamento no leitor de PDF.');
