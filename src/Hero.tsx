import {useEffect,useRef,useState} from 'react';
import {storyProgress,heroFrame,approach,clamp} from './experience/motion.ts';
import {logoUrl} from './experience/Brand.tsx';
const chapters=[
 {kicker:'CLAUSARIS / CLAREZA E COMPROMISSO',title:'Clareza em cada compromisso',text:'Transforme condições, entendimentos e acordos em documentos claros.'},
 {kicker:'01 / O ENTENDIMENTO',title:'Entenda antes de formalizar.',text:'Conheça as disposições, suas finalidades e os cuidados de cada contratação.'},
 {kicker:'02 / A COMPOSIÇÃO',title:'Cada condição tem seu lugar.',text:'Identifique as partes, organize o escopo e componha cláusulas editáveis.'},
 {kicker:'03 / A CONTINUIDADE',title:'Componha. Revise. Preserve.',text:'Mantenha as versões e exporte seus documentos no próprio dispositivo.'}
];
export function Hero({onStart,onGuide,onHistory}:{onStart:()=>void;onGuide:()=>void;onHistory:()=>void}){
 const ref=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),bridge=useRef<HTMLDivElement>(null);
 const [systemReduced,setSystemReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[manual,setManual]=useState(false);
 const reduced=systemReduced||manual;
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setSystemReduced(mq.matches);mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[]);
 useEffect(()=>{
  const el=ref.current,viewport=stage.current;if(!el||!viewport)return;
  const layers=Array.from(el.querySelectorAll<HTMLElement>('[data-cl-chapter]'));
  let pending=0,displayed=0,target=0,departure=0,lastTime=0,lastChapter=-1,visible=true,dirty=true;
  const previous=new Map<string,string>();
  const write=(key:string,value:number)=>{const next=value.toFixed(4);if(previous.get(key)!==next){el.style.setProperty('--cl-'+key,next);previous.set(key,next)}};
  const apply=(p:number)=>{
   const f=heroFrame(p,departure);
   const values:Record<string,number>={progress:f.p,'mark-side':f.side,'mark-down':f.down,'mark-scale':f.scale,'mark-rotation':f.rotation,'mark-tilt':f.tilt,'mark-depth':f.depth,'stage-exit':f.exit};
   f.opacity.forEach((a,i)=>{values['alpha-'+i]=a;values['y-'+i]=f.y[i];values['blur-'+i]=a>0&&a<1?4*(1-a):0});
   Object.entries(values).forEach(([k,v])=>write(k,v));
   if(lastChapter!==f.chapter){layers.forEach((layer,i)=>{layer.inert=i!==f.chapter;layer.setAttribute('aria-hidden',String(i!==f.chapter))});el.dataset.chapter=String(f.chapter+1);lastChapter=f.chapter;}
  };
  const tick=(now:number)=>{pending=0;if(!visible||reduced)return;
   if(dirty){const b=el.getBoundingClientRect(),h=viewport.offsetHeight;target=storyProgress(b.top,b.height,h);departure=clamp((h-b.bottom)/Math.max(1,h));dirty=false;}
   displayed=approach(displayed,target,Math.min(64,Math.max(16,now-lastTime)));lastTime=now;apply(displayed);
   if(displayed!==target)pending=requestAnimationFrame(tick);
  };
  const schedule=()=>{dirty=true;if(reduced||!visible||pending)return;lastTime=performance.now();pending=requestAnimationFrame(tick)};
  apply(0);if(reduced)return;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible&&pending){cancelAnimationFrame(pending);pending=0;}if(visible)schedule();});observer.observe(el);
  const resize=new ResizeObserver(schedule);resize.observe(viewport);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});schedule();
  return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);observer.disconnect();resize.disconnect();if(pending)cancelAnimationFrame(pending)};
 },[reduced]);
 const skip=()=>bridge.current?.scrollIntoView({behavior:'instant',block:'start'});
 const nextScene=()=>{const el=ref.current,h=stage.current?.getBoundingClientRect().height;if(!el||!h)return;if(reduced){skip();return}const b=el.getBoundingClientRect(),travel=Math.max(1,b.height-h),p=storyProgress(b.top,b.height,h);const next=[.31,.60,.91,1].find(x=>x>p+.025);if(next===undefined){skip();return}window.scrollTo({top:window.scrollY+b.top+travel*next,behavior:'smooth'})};
 return <div className="cl-home"><div className="cl-story" ref={ref} data-reduced={reduced} data-chapter="1" role="group" aria-label="Experiência de abertura CLAUSARIS">
 <div className="cl-stage" ref={stage}>
 <div className="cl-environment" aria-hidden="true">
  <div className="cl-glow"/>
  <div className="cl-marginalia cl-marginalia-left"><svg viewBox="0 0 110 80" focusable="false"><path d="M1 25V1H25 M85 1H109V25 M109 55V79H85 M25 79H1V55"/><text x="55" y="47" textAnchor="middle">§</text></svg></div>
  <div className="cl-marginalia cl-marginalia-right"><svg viewBox="0 0 132 68" focusable="false"><path d="M2 51H130 M3 60H43 M15 43C30 43 43 12 36 11C24 9 22 54 38 37S56 19 53 34 68 24 71 31 86 24 96 27"/><path d="M112 2H130V20"/></svg></div>
 </div>
 <div className="cl-visual" aria-hidden="true"><div className="cl-mark-position"><div className="cl-mark-arrival"><div className="cl-mark-turn"><img src={logoUrl} alt="" width="270" height="356" decoding="async"/></div></div></div>
  <div className="cl-rail cl-rail-understand"><span className="cl-kicker">LEITURA DE CLÁUSULAS</span><div className="cl-clause-excerpt"><span className="cl-section-sign">§</span><div><small>CLÁUSULA 01</small><strong>Objeto e escopo</strong><span className="cl-excerpt-text">O serviço compreende os entregáveis descritos no escopo.</span><small className="cl-excerpt-note">ESCOPO · ENTREGÁVEIS</small></div></div><div className="cl-clause-index"><span>§ 1º · Serviços incluídos</span><span>§ 2º · Exclusões</span></div></div>
  <div className="cl-rail cl-rail-compose"><span className="cl-kicker">ESTRUTURA DO INSTRUMENTO</span><div className="cl-document-sheet"><div className="cl-doc-title"><strong>CONTRATO</strong><small>MINUTA</small></div><div className="cl-doc-parties"><div>CONTRATANTE<small>Parte que solicita</small></div><div>CONTRATADO<small>Parte que executa</small></div></div><div className="cl-doc-row"><small>01</small><div>Objeto<small className="cl-excerpt-text">Descrição dos serviços</small></div></div><div className="cl-doc-row"><small>02</small><div>Condições<small className="cl-excerpt-text">Prazos · Valores · Revisões</small></div></div></div></div>
  <div className="cl-rail cl-rail-action"><span className="cl-kicker">HISTÓRICO DOCUMENTAL</span><div className="cl-revision-list"><div><span className="cl-revision-id">R01</span><span>Escopo definido</span><i/></div><div><span className="cl-revision-id">R02</span><span>Prazos revisados</span><i/></div><div className="cl-revision-current"><span className="cl-revision-id">R03</span><span>Minuta emitida</span><b>PDF</b></div></div><small>Revisões preservadas · Emissão local</small></div>
 </div>
 <div className="cl-chapters">{chapters.map((c,i)=><div className={'cl-chapter cl-chapter-'+i} key={c.kicker} data-cl-chapter={i} inert={i!==0} aria-hidden={i!==0}><span className="cl-kicker">{c.kicker}</span>{i===0?<h1 tabIndex={-1}>{c.title}</h1>:<h2>{c.title}</h2>}<p>{c.text}</p>{i===0&&<div className="cl-hero-actions"><button className="primary cl-create-anchor" onClick={onStart}>Compor documento ↗</button><button onClick={onHistory}>Meus documentos</button></div>}{i===3&&<div className="cl-hero-actions"><button className="primary" onClick={onGuide}>Explorar o guia ↗</button></div>}</div>)}</div>
 <div className="cl-stage-footer"><button onClick={nextScene}>Explorar a experiência ↓</button><button onClick={skip}>Ir ao espaço de trabalho</button></div>
 {!systemReduced&&<button className="cl-motion-choice" onClick={()=>setManual(v=>!v)} aria-pressed={manual}>{manual?'Ativar animações':'Reduzir movimento'}</button>}
 </div></div><div className="cl-bridge" data-reveal="" ref={bridge}><span className="cl-kicker">SEU ESPAÇO DE TRABALHO</span><h2>Da intenção ao documento.</h2><p>Seus documentos, cláusulas e revisões em um só lugar.</p></div></div>;
}
