import {clauses} from './clauses.ts';
export type Party={name:string;document:string;contact:string;representative:string;qualification?:string};
export type Block={id:string;title:string;text:string};
export type Kind='contrato'|'aditivo'|'recibo'|'termo-entrega'|'termo-aceite'|'licenca'|'distrato'|'personalizado';
export type Draft={id:string;title:string;kind:Kind;project:string;quote:string;brief:string;provider:Party;client:Party;scope:string;conditions:string;formalization?:string;blocks:Block[]};
export type Issued={id:string;groupId:string;revision:number;previousId:string|null;issuedAt:string;state:'emitido';documentVersion?:2;document:Draft};
export type Workspace={format:'documentos-local/2';draft:Draft;records:Issued[];trash:Issued[]};
export const kinds:Record<Kind,string>={contrato:'Contrato de prestação de serviços',aditivo:'Termo aditivo',recibo:'Recibo', 'termo-entrega':'Termo de entrega','termo-aceite':'Termo de aceite (minuta)',licenca:'Instrumento de licença ou cessão',distrato:'Distrato',personalizado:'Documento personalizado'};
export const MAX_BACKUP=4*1024*1024;
export const MAX_GROUPS=10;export const MAX_REVISIONS=10;
export const party=():Party=>({name:'',document:'',contact:'',representative:'',qualification:''});
export const newDraft=(kind:Kind='contrato'):Draft=>({id:crypto.randomUUID(),title:kinds[kind],kind,project:'',quote:'',brief:'',provider:party(),client:party(),scope:'',conditions:'',formalization:'',blocks:kind==='contrato'?['OBJ-01','OBR-01','PRA-01','REV-01','APR-01','FIN-01','ENT-01','FOR-03'].map(id=>{const b=clauses.find(x=>x.id===id)!;return {id:b.id,title:b.title,text:b.text}}):[]});
export const newWorkspace=():Workspace=>({format:'documentos-local/2',draft:newDraft(),records:[],trash:[]});
const obj=(v:unknown):v is Record<string,unknown>=>typeof v==='object'&&v!==null&&!Array.isArray(v);
const str=(v:unknown,n=20000):v is string=>typeof v==='string'&&v.length<=n;
const id=(v:unknown):v is string=>str(v,100)&&/^[a-zA-Z0-9-]+$/.test(v);
const exact=(v:Record<string,unknown>,keys:string[])=>Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const optionalExact=(v:Record<string,unknown>,required:string[],optional:string[])=>required.every(k=>Object.hasOwn(v,k))&&Object.keys(v).every(k=>required.includes(k)||optional.includes(k));
function validParty(v:unknown):v is Party {return obj(v)&&optionalExact(v,['name','document','contact','representative'],['qualification'])&&Object.values(v).every(x=>str(x,1000));}
export function validDraft(v:unknown):v is Draft {return obj(v)&&optionalExact(v,['id','title','kind','project','quote','brief','provider','client','scope','conditions','blocks'],['formalization'])&&(!Object.hasOwn(v,'formalization')||str(v.formalization,300))&&id(v.id)&&typeof v.kind==='string'&&Object.hasOwn(kinds,v.kind)&&str(v.title,300)&&str(v.project,300)&&str(v.quote,300)&&str(v.brief,300)&&validParty(v.provider)&&validParty(v.client)&&str(v.scope)&&str(v.conditions)&&Array.isArray(v.blocks)&&v.blocks.length<=60&&v.blocks.every(b=>obj(b)&&exact(b,['id','title','text'])&&id(b.id)&&str(b.title,300)&&str(b.text))&&new Set(v.blocks.map(b=>b.id)).size===v.blocks.length;}
export function validateDraft(d:Draft):string[]{const e:string[]=[];if(!validDraft(d))return ['Estrutura ou limites do documento inválidos.'];if(!d.title.trim())e.push('Preencha o título.');if(!d.provider.name.trim())e.push('Identifique o emissor/contratado.');if(!d.client.name.trim())e.push('Identifique o destinatário/contratante.');if(!d.scope.trim())e.push('Preencha o objeto ou conteúdo.');if(d.kind==='contrato'&&!d.conditions.trim())e.push('Preencha as condições específicas (preço, prazo, entregáveis, revisões e direitos, conforme aplicável).');if(d.blocks.some(b=>!b.title.trim()||!b.text.trim()))e.push('Há cláusulas sem título ou texto.');if(d.kind==='contrato'&&d.blocks.length===0)e.push('Inclua as disposições contratuais.');return e;}
export function issue(w:Workspace,now=new Date()):Workspace{const e=validateDraft(w.draft);if(e.length)throw Error(e.join('\n'));if(w.trash.some(r=>r.groupId===w.draft.id))throw Error('Restaure o grupo antes de emitir uma revisão.');const prior=w.records.filter(r=>r.groupId===w.draft.id).sort((a,b)=>a.revision-b.revision);if(!prior.length&&new Set(w.records.map(r=>r.groupId)).size>=MAX_GROUPS)throw Error('Limite de 10 grupos atingido.');if(prior.length>=MAX_REVISIONS)throw Error('Limite de 10 revisões atingido.');const last=prior.at(-1);const record:Issued={id:crypto.randomUUID(),groupId:w.draft.id,revision:(last?.revision??0)+1,previousId:last?.id??null,issuedAt:now.toISOString(),state:'emitido',documentVersion:2,document:structuredClone(w.draft)};const next:Workspace={...w,records:[...w.records,record]};parseBackup(JSON.stringify(next));return next;}
// O histórico de um grupo é indivisível na lixeira: não cria lacunas na cadeia.
export function moveToTrash(w:Workspace,groupId:string):Workspace {
 const moved=w.records.filter(r=>r.groupId===groupId);if(!moved.length)throw Error('Grupo não encontrado.');
 return {...w,records:w.records.filter(r=>r.groupId!==groupId),trash:[...w.trash,...moved]};
}
export function restoreGroup(w:Workspace,groupId:string):Workspace {
 const moved=w.trash.filter(r=>r.groupId===groupId);if(!moved.length)throw Error('Grupo não encontrado na lixeira.');
 if(new Set(w.records.map(r=>r.groupId)).size>=MAX_GROUPS)throw Error('Limite de grupos ativos atingido.');
 if(w.records.some(r=>r.groupId===groupId))throw Error('Conflito de grupo.');
 return {...w,records:[...w.records,...moved],trash:w.trash.filter(r=>r.groupId!==groupId)};
}
export function purgeGroup(w:Workspace,groupId:string):Workspace {
 if(!w.trash.some(r=>r.groupId===groupId))throw Error('Grupo não encontrado na lixeira.');
 // Rascunho que apontava ao grupo excluído recebe ID novo, evitando reiniciar a cadeia com o mesmo ID.
 return {...w,draft:w.draft.id===groupId?{...w.draft,id:crypto.randomUUID()}:w.draft,trash:w.trash.filter(r=>r.groupId!==groupId)};
}
export function duplicateDraft(d:Draft):Draft{return {...structuredClone(d),id:crypto.randomUUID()};}
const presetIds:Partial<Record<Kind,string[]>>={
 contrato:['OBJ-01','OBR-01','PRA-01','COM-01','COM-02','REV-01','APR-01','FIN-01','FIN-02','PI-01','ARQ-01','ENT-01','ENC-01','FOR-03'],
 aditivo:['OBJ-01','FOR-02'], 'termo-entrega':['ENT-01','ENT-02','FOR-01'], 'termo-aceite':['APR-01','ENT-01'], licenca:['PI-01','TER-01','FOR-02'], distrato:['ENC-01','ENC-02','ENT-02','FOR-03'], recibo:[], personalizado:[]
};
export function templateDraft(kind:Kind):Draft {
 const d=newDraft(kind);d.blocks=(presetIds[kind]??[]).map(id=>{const b=clauses.find(x=>x.id===id)!;return {id:b.id,title:b.title,text:b.text}});return d;
}
export function parseBackup(raw:string):Workspace {
 if(new TextEncoder().encode(raw).length>MAX_BACKUP)throw Error('Backup excede 4 MiB.');
 const v:unknown=JSON.parse(raw);if(!obj(v)||!validDraft(v.draft)||!Array.isArray(v.records))throw Error('Backup incompatível.');
 const legacy=v.format==='documentos-local/1'&&exact(v,['format','draft','records']);
 if(!legacy&&!(v.format==='documentos-local/2'&&exact(v,['format','draft','records','trash'])&&Array.isArray(v.trash)))throw Error('Backup incompatível.');
 const trashInput=legacy?[]:v.trash as unknown[];
 function readRecords(input:unknown[]):Issued[]{
  if(input.length>1000)throw Error('Quantidade de registros excedida.');
  return input.map(r=>{
   if(!obj(r)||!optionalExact(r,['id','groupId','revision','previousId','issuedAt','state','document'],['documentVersion'])||(Object.hasOwn(r,'documentVersion')&&r.documentVersion!==2)||!id(r.id)||!id(r.groupId)||!Number.isInteger(r.revision)||Number(r.revision)<1||Number(r.revision)>MAX_REVISIONS||!(r.previousId===null||id(r.previousId))||!str(r.issuedAt,40)||!Number.isFinite(Date.parse(r.issuedAt))||r.state!=='emitido'||!validDraft(r.document)||validateDraft(r.document).length||r.groupId!==r.document.id)throw Error('Registro inválido.');
   return r as Issued;
  });
 }
 const records=readRecords(v.records),trash=readRecords(trashInput),all=[...records,...trash];
 if(all.length>1000||new Set(all.map(r=>r.id)).size!==all.length)throw Error('Identificadores duplicados ou excesso de registros.');
 const active=new Set(records.map(r=>r.groupId)),deleted=new Set(trash.map(r=>r.groupId));
 if(active.size>MAX_GROUPS||[...deleted].some(g=>active.has(g)))throw Error('Grupos excedem o limite ou estão divididos entre histórico e lixeira.');
 for(const g of new Set(all.map(r=>r.groupId))){const a=all.filter(r=>r.groupId===g).sort((x,y)=>x.revision-y.revision);if(a.length>MAX_REVISIONS||a.some((r,i)=>r.revision!==i+1||r.previousId!==(a[i-1]?.id??null)))throw Error('Cadeia de revisões inconsistente.');}
 return {format:'documentos-local/2',draft:structuredClone(v.draft),records,trash};
}
