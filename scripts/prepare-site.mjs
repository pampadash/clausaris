// Prepara somente artefatos estáticos da prévia; não publica nem ativa indexação.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
export const pages=[
 ['index.html','', 'CLAUSARIS — Contratos e documentos','Componha minutas de contratos e documentos, consulte cláusulas editáveis e organize revisões localmente. Clareza em cada compromisso.'],
 ['termos/index.html','termos/index.html','Termos de Uso e Serviço — CLAUSARIS','Condições de uso da ferramenta gratuita de composição documental.'],
 ['privacidade/index.html','privacidade/index.html','Política de Privacidade — CLAUSARIS','Tratamento de dados locais, armazenamento e direitos dos titulares.'],
 ['cookies/index.html','cookies/index.html','Cookies e armazenamento local — CLAUSARIS','Informações sobre preferências, IndexedDB e controle dos dados no navegador.']
];
export function parseBase(value){
 if(!value)return null;
 const u=new URL(value);
 if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.port||!u.pathname.endsWith('/')||!u.hostname.includes('.')||/(^|\.)(localhost|invalid|test|example)$/.test(u.hostname)||u.hostname==='example.com'||u.hostname==='example.org'||u.hostname==='example.net')throw Error('Base HTTPS inválida; informe a URL real com barra final, sem credenciais, parâmetros ou fragmento.');
 return u;
}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function metadata(html,page,base,hasImage=false){
 const [file,path,title,description]=page;
 if(!html.includes('</head>'))throw Error('Head ausente: '+file);
 // Idempotente: retira somente metadados geridos por este script.
 html=html.replace(/<!-- SEO CLAUSARIS -->[\s\S]*?<!-- \/SEO CLAUSARIS -->\n?/g,'')
 .replace(/<meta\s+name="description"[^>]*>/gi,'')
 .replace(/<meta\s+name="robots"[^>]*>/gi,'')
 .replace(/<title>[^<]*<\/title>/i,'<title>'+escape(title)+' · prévia</title>');
 const tags=['<meta name="robots" content="noindex,nofollow">','<meta name="description" content="'+escape(description)+'">','<meta property="og:type" content="website">','<meta property="og:locale" content="pt_BR">','<meta property="og:site_name" content="CLAUSARIS">','<meta property="og:title" content="'+escape(title)+'">','<meta property="og:description" content="'+escape(description)+'">','<meta name="twitter:card" content="summary">'];
 if(base){const url=escape(new URL(path,base).href);tags.push('<link rel="canonical" href="'+url+'">','<meta property="og:url" content="'+url+'">');if(hasImage){const image=escape(new URL('og.png',base).href);tags[tags.length-3]='<meta name="twitter:card" content="summary_large_image">';tags.push('<meta property="og:image" content="'+image+'">','<meta property="og:image:type" content="image/png">','<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">','<meta property="og:image:alt" content="CLAUSARIS — Contratos e documentos">','<meta name="twitter:image" content="'+image+'">');}}
 return html.replace('</head>','<!-- SEO CLAUSARIS -->\n'+tags.join('\n')+'\n<!-- /SEO CLAUSARIS -->\n</head>');
}
export function prepare(dir='dist',value=process.env.CLAUSARIS_PUBLIC_BASE){
 if(process.env.CLAUSARIS_RELEASE==='1')throw Error('Produção bloqueada: versão estável, hospedagem, vigência jurídica, imagem OG e homologação ainda exigem confirmação.');
 const base=parseBase(value);
 const imagePath=resolve(dir,'og.png');
 const hasImage=existsSync(imagePath);
 if(hasImage){const png=readFileSync(imagePath);if(createHash('sha256').update(png).digest('hex')!=='1c4c47ff40292eb0461dc4b582bfcbbb59de6ae143ec74d7e4f29c670cb6196f')throw Error('Imagem OG diferente da versão conferida.');}
 const output=pages.map(page=>{const file=resolve(dir,page[0]);return [file,metadata(readFileSync(file,'utf8'),page,base,hasImage)];});
 for(const [file,html] of output)writeFileSync(file,html);
 writeFileSync(resolve(dir,'robots.txt'),'User-agent: *\nDisallow: /\n');
 writeFileSync(resolve(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n');
 writeFileSync(resolve(dir,'llms.txt'),'# CLAUSARIS\n\n> Composição local de contratos e documentos; modelos informativos, não consultoria jurídica.\n\nPrévia não destinada à indexação ou publicação. Sem links de produção até confirmação da hospedagem. Não expor registros, dados de clientes ou conteúdo do usuário.\n');
 console.log('SEO de prévia preparado; indexação e publicação continuam bloqueadas.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)prepare();
