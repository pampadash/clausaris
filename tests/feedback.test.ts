import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p:string)=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('Feedback: decisões próprias preservam oito pontos de confirmação e aviso',()=>{
 const main=read('src/main.tsx');
 assert.doesNotMatch(main,/\b(?:confirm|alert|prompt)\s*\(/);
 assert.equal((main.match(/await ask\(/g)||[]).length,8);
 for(const title of ['Conferir antes de emitir','Iniciar novo rascunho','Restaurar backup','Carregar outro modelo','Preparar revisão','Mover grupo para a lixeira','Excluir definitivamente','Não foi possível gerar o PDF'])assert.ok(main.includes(title));
 assert.match(main,/Excluir definitivamente',danger:true/);
 assert.match(main,/Substituir dados',danger:true/);
});
test('Feedback: modal nativo acessível, cancelamento seguro e trava de decisão concorrente',()=>{
 const src=read('src/experience/Feedback.tsx');
 assert.match(src,/\.showModal\(\)/);
 assert.match(src,/safe\.current\?\.focus\(\)/);
 assert.match(src,/onCancel=\{e=>\{e\.preventDefault\(\);onFinish\(false,decision\.id\)/);
 assert.match(src,/if\(active\.current\)return Promise\.resolve\(false\)/);
 assert.match(src,/if\(!current\|\|current\.id!==id\)return/);
});
test('Feedback: movimento reduzido, ações visíveis e erro sem expiração automática',()=>{
 const css=read('src/experience/feedback.css');
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/\.preview-dialog>\.actions\{position:sticky;bottom:0/);
 assert.match(css,/\.cl-decision-copy\{[^}]*overflow:auto/);
 assert.match(read('src/experience/Feedback.tsx'),/if\(notice\.tone==='error'\)return/);
 assert.match(read('src/main.tsx'),/n\?\.id===notice\.id\?null:n/);
});
