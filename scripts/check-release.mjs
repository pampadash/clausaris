// Gate deliberadamente fechado para a prévia. Não autoriza publicação.
import {readFileSync} from 'node:fs';
const files=['index.html','public/termos/index.html','public/privacidade/index.html','public/cookies/index.html'];
const pending=files.filter(f=>/noindex|NÃO VIGENTE|MINUTA PARA REVISÃO/i.test(readFileSync(f,'utf8')));
if(pending.length){console.error('Publicação bloqueada: páginas de prévia ou minutas não vigentes:',pending.join(', '));process.exitCode=1;}
else {console.error('Publicação ainda exige homologação, origem HTTPS, licenças, revisão do provedor e autorização expressa.');process.exitCode=1;}
