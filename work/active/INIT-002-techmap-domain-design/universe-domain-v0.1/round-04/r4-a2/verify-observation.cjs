const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'structure.json'),'utf8')),before=JSON.stringify(data),box={};
vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(__dirname,'../../round-03/spatial-core.cjs'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'../../observation-01/observation-core.cjs'),'utf8')+'\nthis.make=createObservation;',box);
const m=box.make(data),results=[];function check(name,fn){fn();results.push({check:name,pass:true})}
check('macro_frontier_13_plus_one_unplaced',()=>assert.equal(m.frontier(new Set()).length,14));
check('empty_macros_have_no_placeholder_children',()=>assert.equal(data.roots.filter(id=>m.children.get(id).length===0).length,7));
check('generic_recursive_replacement_two_independent_branches',()=>{
 for(const route of [['macro-ai','ml','dl','nn','transformer-family'],['macro-math','linear-algebra']]){const e=new Set();for(const id of route){e.add(id);const f=m.frontier(e);assert(!f.includes(id));assert(f.includes(route[0]==='macro-ai'?'macro-math':'macro-ai'));}}
});
check('all_relation_projections_trace_exactly_once_to_original_facts',()=>{
 for(const expanded of [new Set(),new Set(['macro-ai','ml','dl','nn']),new Set(['macro-ai','ml','macro-math','linear-algebra']),new Set(data.units.filter(u=>u.aggregation).map(u=>u.id))]){
 const v=m.observe(expanded),ids=[...v.internal,...v.groups.flatMap(g=>g.relationIds)];assert.equal(ids.length,269);assert.equal(new Set(ids).size,269);assert(ids.every(id=>data.relations.some(r=>r.id===id)));}
});
check('whole_endpoint_stays_context_not_child_fanout',()=>{const e=new Set(['macro-ai','ml']);const v=m.observe(e);const facts=data.relations.filter(r=>r.source==='ml'||r.target==='ml');for(const r of facts){const g=v.groups.find(g=>g.relationIds.includes(r.id));assert(g);assert((g.source==='ml'&&g.sourceRole==='context')||(g.target==='ml'&&g.targetRole==='context'));}});
check('collapse_restores_whole',()=>{const e=m.collapse(new Set(['macro-ai','ml','dl','nn']),'ml');assert(m.frontier(e).includes('ml'));assert(!m.frontier(e).includes('dl'));});
check('topic_target_persists_through_projection',()=>{for(const e of [new Set(),new Set(['macro-ai','SU064','macro-data','ir'])]){const v=m.observe(e,'rag');assert.equal(v.target,'rag');assert(v.factIds.length>0);}});
check('observation_does_not_mutate_domain',()=>assert.equal(JSON.stringify(data),before));
fs.writeFileSync(path.join(__dirname,'observation-verification.json'),JSON.stringify({checks:results,count:results.length,status:'pass'},null,2)+'\n');console.log('PASS',results.length,'projection checks');
