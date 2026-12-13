import {test} from 'node:test'
import assert from 'node:assert/strict'
import {packs,plan,modes,research,review,route} from './core.mjs'
const cases={creator:'хочу создать ии-инфлюенсера',film:'разбор синопсиса',music:'сделай клип',systems:'система автоматизации',venture:'стартап',custom:'открыть музей'}
for(const [key,brief] of Object.entries(cases)){
 for(const mode of Object.keys(modes))test(key+' / '+mode,()=>{
 const b={mode,brief,locked:'Авторский выбор',deep:true}
 const p=plan(b)
 assert.equal(p.key,key)
 assert.ok(p.prompt.includes(packs[key].method))
 const r={domain:key,mode,decision:'a',deliverable:'new',scores:packs[key].criteria.map(()=>10),tasks:[{owner:'a',work:'b',accept:'c'}],blockers:[],evidence:[{claim:'test',basis:'',status:'hypothesis',critical:true}],experiment:{action:'a',pass:'b',fail:'c'},dissent:''}
 assert.equal(review(b,r).stage,'Validate first')
 assert.equal(review(b,r).score,100)
 r.evidence[0].status='verified'
 assert.throws(()=>review(b,r))
 r.evidence[0].basis='строка 1'
 const out=review(b,r)
 assert.equal(out.stage,'Ready for author review')
 if(key==='film'){
 assert.equal(out.handoff.locked,b.locked)
 assert.equal(out.handoff.approval,'pending')
 assert.equal(out.handoff.proposed,'new')
 }else assert.equal(out.handoff,null)
 r.scores[0]=null
 assert.equal(review(b,r).score,null)
 r.scores[0]=11
 assert.throws(()=>review(b,r))
 })
}
test('research dates, isolation and unsupported input',()=>{
 const x={date:'2026-01-01',domain:'music',claim:'a',url:'https://example.org',action:'b'}
 assert.equal(research({items:[x]},new Date('2026-02-04'))[0].stale,true)
 assert.equal(plan({mode:'challenge',brief:'film',research:{items:[x]}}).refs.length,0)
 for(const patch of [{date:'2026-02-30'},{url:'data:text'},{domain:'constructor'}])assert.throws(()=>research({items:[{...x,...patch}]}))
 assert.throws(()=>plan({brief:' ',mode:'launch'}))
})
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
test('UI wiring with a minimal DOM: generate, validate, clear',()=>{
 const page=readFileSync('index.html','utf8')
 const elements={}
 class Element{
  children=[]
  classList={toggle(){}}
  value=''
  append(el){this.children.push(el)}
  add(){}
  replaceChildren(){}
  scrollIntoView(){}
 }
 for(const [,id] of page.matchAll(/ id="(\w+)"/g))elements[id]=new Element()
 const e=elements
 e.domain.value='auto'
 const code=page.split('<script type="module">')[1].split('</script>')[0].replace(/^import .*$/m,'')
 runInNewContext(code,{document:{getElementById:id=>e[id],createElement:()=>new Element()},Option:Element,plan,review,route,research,modes,packs})
 e.domain.value='auto'
 e.brief.value='Синопсис фильма'
 e.modes.children[2].onclick()
 e.generate.onclick()
 const r=JSON.parse(e.prompt.textContent.split('\n\n').at(-3))
 assert.equal(r.domain,'film')
 assert.equal(r.mode,'challenge')
 e.result.value='invalid'
 e.validate.onclick()
 assert.ok(e.final.hidden)
 Object.assign(r,{decision:'d',deliverable:'w',experiment:{action:'a',pass:'b',fail:'c'},tasks:[{owner:'x',work:'x',accept:'x'}]})
 r.evidence[0].claim='test'
 e.result.value=JSON.stringify(r)
 e.validate.onclick()
 assert.ok(!e.final.hidden&&!e.director.hidden)
 e.brief.value='инфлюенсер'
 e.brief.oninput()
 assert.ok(e.session.hidden)
 assert.equal(e.name.textContent,packs.creator.name)
})
test('English UI and prompts with bilingual input',()=>{
 assert.doesNotMatch(readFileSync('index.html','utf8'),/[а-яё]/iu)
 for(const [brief,key] of [['AI influencer','creator'],['Review my script','film'],['Music album','music'],['Business plan','venture'],['Automation','systems'],['Museum','custom']]){
 const session=plan({brief,mode:'discover'})
 assert.equal(session.key,key)
 assert.doesNotMatch(session.prompt,/[а-яё]/iu)
 }
 const b=plan({brief:'Проверь сценарий',locked:'Дочь помнит мелодию',mode:'challenge'})
 assert.match(b.prompt,/Use English/)
 assert.match(b.prompt,/Дочь помнит мелодию/)
})
