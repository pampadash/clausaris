import type {Draft,Issued} from './model.ts';
export type Change={label:string;before:string;after:string};
const fieldLabels={title:'Título',kind:'Tipo',project:'Projeto',quote:'Orçamento',brief:'Briefing',scope:'Objeto e escopo',conditions:'Condições específicas',formalization:'Local e data da formalização' } as const;
const partyLabels={name:'Nome ou razão social',document:'Identificação',contact:'Contato',representative:'Representante',qualification:'Qualificação'} as const;
/** Comparação de conteúdo, sem inferir autoria, aceite ou cronologia externa. */
export function compareDocuments(before:Draft,after:Draft):Change[]{
 const out:Change[]=[];const add=(label:string,a:string,b:string)=>{if(a!==b)out.push({label,before:a,after:b})};
 for(const key of Object.keys(fieldLabels) as (keyof typeof fieldLabels)[])add(fieldLabels[key],before[key]??'',after[key]??'');
 for(const side of ['provider','client'] as const)for(const key of Object.keys(partyLabels) as (keyof typeof partyLabels)[])add(`${side==='provider'?'Emissor':'Destinatário'} — ${partyLabels[key]}`,before[side][key]??'',after[side][key]??'');
 const a=new Map(before.blocks.map(x=>[x.id,x])),b=new Map(after.blocks.map(x=>[x.id,x]));
 for(const id of new Set([...a.keys(),...b.keys()])){const old=a.get(id),next=b.get(id);if(!old||!next)add(`Cláusula ${id} — ${old?'removida':'incluída'}`,old?`${old.title}\n${old.text}`:'',next?`${next.title}\n${next.text}`:'');else{add(`Cláusula ${id} — título`,old.title,next.title);add(`Cláusula ${id} — redação`,old.text,next.text);}}
 const oldOrder=before.blocks.filter(x=>b.has(x.id)).map(x=>x.id).join(' → '),newOrder=after.blocks.filter(x=>a.has(x.id)).map(x=>x.id).join(' → ');add('Ordem das cláusulas mantidas',oldOrder,newOrder);return out;
}
export function compareRevisions(before:Issued,after:Issued):Change[]{if(before.groupId!==after.groupId||before.revision>=after.revision)throw Error('Selecione revisões em ordem do mesmo grupo.');return compareDocuments(before.document,after.document);}
