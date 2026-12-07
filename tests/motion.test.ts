import test from 'node:test';
import assert from 'node:assert/strict';
import {heroFrame,storyProgress,approach} from '../src/experience/motion.ts';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
test('Palco V11 limita progresso e preserva quatro capítulos',()=>{assert.equal(storyProgress(20,4000,800),0);assert.equal(storyProgress(-4000,4000,800),1);assert.deepEqual([0,.31,.60,.91].map(p=>heroFrame(p).chapter),[0,1,2,3]);});
test('Símbolo percorre centro, direita, esquerda e direita com rotação contínua',()=>{assert.equal(heroFrame(0).side,0);assert.ok(heroFrame(.34).side>.95);assert.ok(heroFrame(.64).side<-.95);assert.ok(heroFrame(.92).side>.95);assert.equal(heroFrame(1).rotation,720);});
test('Quadros intermediários e opacidades são finitos e limitados',()=>{for(let i=0;i<=100;i++){const f=heroFrame(i/100);assert.ok(f.opacity.every(x=>x>=0&&x<=1));assert.ok(f.scale>0);assert.ok(Math.abs(f.side)<=1.00001);}});
test('Interpolação converge sem ultrapassar destino',()=>{let v=0;for(let i=0;i<150;i++){const n=approach(v,1,16.7);assert.ok(n>=v&&n<=1);v=n}assert.equal(v,1);assert.equal(heroFrame(1,1).exit,0);});
test('Símbolo original permanece inalterado',()=>{const bytes=readFileSync(new URL('../public/clausaris.svg',import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),'781f58bded09a82932721e60fd8ec1815c805738410709473d0824f652dd0f7a');});

test('escala V11 restaura largura e amplitude vertical sem modificar a trajetória',()=>{const css=readFileSync(new URL('../src/experience/experience.css',import.meta.url),'utf8');assert.ok(css.includes('height:485svh;min-height:1650px'));assert.ok(css.includes('width:min(52%,520px)'));assert.ok(css.includes('var(--rail-y)*100%'));assert.ok(css.includes('var(--chapter-y)*min(55vh,340px)'));});
