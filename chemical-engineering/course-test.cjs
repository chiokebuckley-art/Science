const fs=require('node:fs'),assert=require('node:assert/strict')
const load=(file,name)=>Function(fs.readFileSync(__dirname+'/dist/'+file,'utf8')+';return '+name)()
const units=load('course-data.js','chemistryUnits'),models=load('models.js','chemModels').model
assert.equal(units.length,18)
const ids=new Set()
for(const u of units){
 assert.equal(u.lessons.length,7,u.title)
 for(const a of u.lessons){
   assert(!ids.has(a.id));ids.add(a.id)
   assert.equal(new Set(a.choices).size,3)
   for(const v of [a.title,a.puzzle,a.q,...a.choices,a.why,...(a.challenge?[]:[a.teach,a.example])])assert(v?.trim(),a.id)
 }
 const [title,buttons,render]=models[u.model]
 for(let i=0;i<buttons.length;i++)assert(!/NaN|undefined/.test(render(i)),title)
}
console.log(ids.size,'unique lessons and checks, all model options rendered')
const cards=Function('const words={},chemistryUnits=arguments[0];'+fs.readFileSync(__dirname+'/dist/chem-terms.js','utf8')+';return courseCards')(units)
assert.equal(cards.length,108)
for(const u of units)for(const l of u.lessons.slice(0,6))assert(l.card.term&&l.card.definition)
const drills=Function(fs.readFileSync(__dirname+'/dist/engine.js','utf8')+'\n'+fs.readFileSync(__dirname+'/dist/practice-course.js','utf8')+';return drills')()
for(let i=0;i<18;i++)for(let j=0;j<6;j++){
 let p=drills.bank[i](j)
 assert(p.q&&p.why&&!p.q.includes('undefined'))
 if(p.choices)assert(new Set(p.choices).size===3&&p.choices.every(Boolean))
 else assert(Number.isFinite(p.ans)&&p.ans>0)
}
console.log('108 vocabulary cards and 108 practice configurations checked')
