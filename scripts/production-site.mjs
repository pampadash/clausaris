// Gera produção somente após homologação e confirmação explícita do endereço e das condições.
import {readFileSync,writeFileSync,existsSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {pages,metadata} from './prepare-site.mjs';
export const notice='Texto-base aprovado em 07/12/2026 — NÃO VIGENTE. Publicação condicionada à confirmação da hospedagem e à homologação da versão estável.';
export const legalEndings=[
 ['Texto-base aprovado; a política de hospedagem e a vigência ainda dependem de confirmação. A vigência será indicada na publicação autorizada.','Versão 1.0.0, vigente a partir da publicação oficial.'],
 ['Identificação e contato institucional confirmados pelo responsável. Texto-base aprovado; não vigente até confirmação da hospedagem e publicação autorizada. Alterações relevantes serão registradas em versão atualizada.','Versão 1.0.0, vigente a partir da publicação oficial. Alterações relevantes serão registradas em versão atualizada.'],
 ['Texto-base aprovado, não vigente. A revisão de rede e dos fluxos da hospedagem é obrigatória antes do lançamento.','Versão 1.0.0, vigente a partir da publicação oficial.']
];
export function releaseBase(value){
 const u=new URL(value);
 if(u.protocol!=='https:'||!/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.pages\.dev$/.test(u.hostname)||u.pathname!=='/'||u.username||u.password||u.port||u.search||u.hash)throw Error('Informe o subdomínio de produção Pages confirmado, HTTPS e barra final.');
 return u;
}
export const privacyPending='A base legal proposta para tratamentos estritamente necessários é o legítimo interesse, sujeito à avaliação de necessidade, proporcionalidade e direitos dos titulares; obrigações legais aplicáveis serão observadas. A disponibilização não pressupõe que todo tratamento seja realizado no Brasil. As transferências internacionais, quando configuradas nos termos da LGPD, exigem mecanismo válido do art. 33 e da regulamentação da ANPD. A aplicabilidade contratual e o mecanismo específico devem ser confirmados antes da vigência.';
export function productionPage(html,page,base,privacyStatement=''){
 const [file,path]=page;
 const canonical=path.replace(/index\.html$/,'');
 let out=metadata(html,[file,canonical,page[2],page[3]],base,true)
  .replace('content="noindex,nofollow"','content="index,follow"')
  .replace(' · prévia</title>','</title>');
 if(file!=='index.html'){
  const pair=legalEndings[pages.findIndex(p=>p[0]===file)-1];
  if(!out.includes(notice)||!pair||!out.includes(pair[0]))throw Error('Marcador jurídico inesperado: '+file);
  out=out.replace(notice,'Versão 1.0.0 · Vigência a partir da publicação oficial.').replace(pair[0],pair[1]);
 }
 if(file==='privacidade/index.html'){
  if(!out.includes(privacyPending)||typeof privacyStatement!=='string'||privacyStatement.trim().length<60||/[<>]/.test(privacyStatement))throw Error('Texto de privacidade definitivo não confirmado.');
  out=out.replace(privacyPending,()=>privacyStatement.replaceAll('&','&amp;'));
 }
 if(file==='cookies/index.html')out=out.replace('A configuração e o comportamento efetivo da infraestrutura serão verificados na homologação.','A configuração e o comportamento da infraestrutura podem mudar; esta página será atualizada quando necessário.');
 if(/noindex|NÃO VIGENTE|MINUTA PARA REVISÃO/i.test(out))throw Error('Página ainda marcada como prévia: '+file);
 return out;
}
export function productionConfig(config,version){
 if(version!=='1.0.0')throw Error('Versão candidata não pode gerar produção.');
 if(!config||config.provider!=='cloudflare-pages'||config.staticOnly!==true||config.zeroCostConfirmed!==true||config.privacyReviewed!==true||config.legalApproved!==true||config.browserValidated!==true||config.publishAuthorized!==true||typeof config.privacyStatement!=='string'||config.privacyStatement.trim().length<60||/[<>]/.test(config.privacyStatement)||typeof config.ciRun!=='string'||!/^https:\/\/github\.com\/pampadash\/clausaris\/actions\/runs\/[0-9]+$/.test(config.ciRun))throw Error('Configuração de lançamento incompleta: CI, hospedagem, privacidade, navegador e autorização.');
 return releaseBase(config.base);
}
const read=p=>readFileSync(p,'utf8');
export function staticFiles(dir){
 const list=[];
 const rootFiles=new Set(['index.html','404.html','clausaris.svg','favicon.svg','favicon-light.svg','favicon-dark.svg','og.png','legal.css','reveal.js','robots.txt','sitemap.xml','llms.txt','third-party-notices.txt','_headers']);
 function walk(folder,prefix=''){
  for(const e of readdirSync(folder,{withFileTypes:true})){
   const p=prefix+e.name;
   if(e.isDirectory())walk(resolve(folder,e.name),p+'/');
   else if(e.isFile()){
    if(!rootFiles.has(p)&&!/^(?:assets\/[A-Za-z0-9_-]+-[A-Za-z0-9_-]{8}\.(?:js|css|woff2?)|(?:termos|privacidade|cookies)\/index\.html)$/.test(p))throw Error('Arquivo inesperado na publicação: '+p);
    if(readFileSync(resolve(folder,e.name)).length>25*1024*1024)throw Error('Arquivo acima do limite de upload: '+p);
    list.push(p);
   }else throw Error('Entrada não regular: '+p);
  }
 }
 walk(dir);
 if(list.length>1000)throw Error('Limite de upload direto excedido.');
 return list;
}
export function prepareProduction(dir,config,version){
 const base=productionConfig(config,version);
 const files=staticFiles(dir);
 for(const f of ['og.png','third-party-notices.txt','_headers','404.html',...pages.map(p=>p[0])])if(!files.includes(f))throw Error('Artefato obrigatório ausente: '+f);
 const image=readFileSync(resolve(dir,'og.png'));
 if(createHash('sha256').update(image).digest('hex')!=='1c4c47ff40292eb0461dc4b582bfcbbb59de6ae143ec74d7e4f29c670cb6196f')throw Error('Imagem OG não conferida.');
 const notices=read(resolve(dir,'third-party-notices.txt'));
 if(!notices.includes('Roboto')||!notices.includes('Apache License')||!notices.includes('PENDÊNCIAS AUTOMÁTICAS DE INVENTÁRIO:\nA ausência'))throw Error('Inventário de licenças incompleto.');
 const outputs=pages.map(p=>[resolve(dir,p[0]),productionPage(read(resolve(dir,p[0])),p,base,config.privacyStatement)]);
 const urls=pages.map(p=>new URL(p[1].replace(/index\.html$/,''),base).href);
 const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n';
 for(const [p,h] of outputs)writeFileSync(p,h);
 writeFileSync(resolve(dir,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',base).href+'\n');
 writeFileSync(resolve(dir,'sitemap.xml'),sitemap);
 writeFileSync(resolve(dir,'llms.txt'),'# CLAUSARIS\n\n> Composição local de contratos e documentos, com minutas editáveis e guia educativo. Não oferece consultoria jurídica ou assinatura eletrônica.\n\n## Páginas públicas\n'+pages.map((p,i)=>'- ['+p[2]+']('+urls[i]+'): '+p[3]).join('\n')+'\n');
 console.log('Artefatos de produção preparados. Nenhum upload foi realizado.');
}
export function loadReleaseConfig(){
 if(!existsSync('release-config.json'))throw Error('release-config.json ausente: lançamento ainda não autorizado.');
 return JSON.parse(read('release-config.json'));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)prepareProduction('dist',loadReleaseConfig(),JSON.parse(read('package.json')).version);
