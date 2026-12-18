export const subject='Science',profileKey='buckley001',index=[]
const cards=courseCards.map(([name])=>name.toLowerCase())
const references={}
function connect(id,list){for(const name of list.split('|'))references[name]=id}
connect(3,'physical property')
connect(6,'independent variable|dependent variable|controlled variable|hypothesis|variable')
connect(7,'length|dimension')
connect(8,'uncertainty')
connect(10,'width|height|rectangular prism|surface area')
connect(11,'division|÷')
connect(12,'per unit volume|buoyancy|displacement|draft|ballast|ρ')
connect(14,'solid|liquid|gas')
connect(15,'root-mean-square speed|kinetic energy')
connect(16,'melting point|freezing')
connect(17,'surface')
connect(18,'dew point|water vapor|vapor|droplet|humidity')
connect(20,'solute|solvent|dissolve')
connect(21,'saturated solution|precipitate')
connect(23,'boiling|boiling point')
connect(24,'metal')
connect(25,'atom|proton|carbon|oxygen|nitrogen')
connect(26,'neutron')
connect(29,'charge|electron|cation')
connect(30,'average')
connect(31,'valence electron|electron shell|orbital')
connect(32,'periodic table|period|sodium')
connect(33,'anion|chlorine|salt|crystal|compound')
connect(34,'molecule|bond|double bond|triple bond|hydrogen')
connect(36,'carbon dioxide|polar|nonpolar')
connect(37,'molecular formula')
connect(39,'10ⁿ|exponent')
connect(40,'dimensional analysis')
connect(41,'cube|x³|cubic')
connect(42,'significant figures')
connect(43,'reactant|product')
connect(45,'avogadro constant')
connect(47,'ratio|per unit')
connect(49,'inverse proportionality')
connect(50,'celsius|absolute zero')
connect(52,'hydrogen bond')
connect(53,'concentration')
connect(55,'energy')
connect(57,'exothermic|endothermic')
connect(58,'slope')
connect(59,'activation energy|enzyme')
connect(61,'equilibrium')
connect(62,'equilibrium constant')
connect(64,'acid|base|neutralization')
connect(65,'ph')
connect(70,'oxidation number|reduction|redox')
connect(71,'voltage|electrode')
connect(72,'flow rate')
connect(73,'alkane|alkene')
connect(75,'isomer')
connect(77,'ether|ethanol|alcohol|hydroxyl group')
connect(82,'chirality center|enantiomer')
connect(89,'carboxylic acid')
connect(97,'aldehyde|ketone')
connect(99,'ester')
connect(101,'protein|amino acid')
connect(102,'monomer')
connect(104,'infrared')
connect(105,'nmr')
connect(107,'mass spectrometer')
const names={ph:'pH',nmr:'NMR',celsius:'Celsius','ρ':'ρ','x³':'x³','x²':'x²'}
for(const [id,[desc,example,formula,related,note]]of Object.entries(words)){
 const card=cards.indexOf(id),principal=card>=0,n=principal?card+1:references[id]
 const u=n?chemistryUnits[Math.floor((n-1)/6)]:null,l=u?.lessons[(n-1)%6]
 const name=names[id]||courseCards[card]?.[0]||id[0].toUpperCase()+id.slice(1)
 const f=n?fieldwork.get(Math.floor((n-1)/6)*7+(n-1)%6):null
 const alias=principal?[l.title]:id==='dew point'?['dewpoint','dew-point']:id==='ph'?['acidity']:[]
 const setup=n?lessonBench.setups[n-1]:null
 const application=principal?f.setting+' • '+f.task+' '+f.why:example
 const direct=principal?[l.q,l.choices[0],l.why,l.choices[1]]:null
 index.push({id,name,n,principal,alias,related,desc,group:u?u.title:'Supporting concepts',chapter:l?.title||'Field guide',
  more:principal?l.teach+' '+f.rule:[formula,note].filter(x=>x&&x!==example).join(' ')||desc,
  use:application,steps:principal?[l.puzzle,setup.task,l.example]:[desc,example,note].filter(Boolean),quiz:direct})
}
export async function detail(t){return t}
const reverse=new Set([17,18,29,53,59])
function controls(root,list,change,format=(_,v)=>v){
 root.innerHTML=list.map((c,i)=>'<label class="axis">'+c.name+'<input type="range" aria-label="'+c.name+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'" value="'+c.start+'"><b>'+format(i,c.start)+'</b></label>').join('')
 const inputs=[...root.querySelectorAll('input')]
 inputs.forEach((el,i)=>el.oninput=()=>change(i,+el.value))
 return v=>v.forEach((n,i)=>{inputs[i].value=n;inputs[i].nextElementSibling.textContent=format(i,n)})
}
const fmt=x=>+x.toFixed(4)
function lab(t,stage,tools,touch,esc){
 const {task,scene,controls:list,measure}=lessonBench.setups[t.n-1]
 const values=list.map(c=>c.start)
 let manual=false,last=-1
 stage.innerHTML='<small>'+esc(t.principal?'LESSON '+t.n:'RELATED LAB · '+courseCards[t.n-1][0])+'</small><canvas width="800" height="456" aria-label="'+esc(task)+'"></canvas><output></output><div class="obs"></div>'
 const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d')
 ctx.scale(2,2)
 const write=controls(tools,list,(i,value)=>{manual=true;values[i]=value;touch()},(i,value)=>t.n===11?2**value:value)
 tools.insertAdjacentHTML('beforeend','<p class="blurb">'+esc(task)+'</p>')
 const state={tilt:0,y:62,ease:1,drag:null}
 let start
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,e.clientY,...values]}
 canvas.onpointermove=e=>{
  if(!start)return
  const dx=e.clientX-start[0],dy=e.clientY-start[1],i=list.length>1&&(t.n===1?Math.abs(dx)>Math.abs(dy):Math.abs(dx)<Math.abs(dy))?1:0
  const c=list[i],delta=(t.n===1?i?dx:dy:i?-dy:dx)/canvas.clientWidth
  values[i]=fmt(Math.max(c.min,Math.min(c.max,start[i+2]+Math.round(delta*(c.max-c.min)*1.8/c.step)*c.step)))
  manual=true;touch()
 }
 canvas.onlostpointercapture=()=>start=null
 return {paint(p){
  if(last!==p&&last>=0)manual=false
  last=p
  if(!manual)list.forEach((c,i)=>{
   let a=list.length===1?p:i?Math.max(0,2*p-1):Math.min(1,2*p)
   if(reverse.has(t.n)&&i===0)a=1-a
   values[i]=fmt(c.min+Math.round(a*(c.max-c.min)/c.step)*c.step)
  })
  write(values)
  const result=measure(...values)
  ctx.save();lessonBench.draw(ctx,t.n,scene,values,result,p*8,state);ctx.restore()
  stage.querySelector('output').textContent=result[0]
  stage.querySelector('.obs').textContent=result[1]||''
 },reset(){manual=false}}
}
export function scene(t,stage,tools,touch,esc){
 if(t.n)return lab(t,stage,tools,touch,esc)
 const k=t.id,has=(...names)=>names.includes(k)
 const gold='#ffce6e',mint='#74f5c9',blue='#68bcff'
 stage.innerHTML='<svg viewBox="0 0 360 180" role="img" aria-label="'+esc(t.name)+'"></svg><output></output>'
 let x=1,last=-1,manual=false
 const label=has('wavelength','frequency')?'Cycles per second':has('residence time')?'Flow (L/min)':has('current','power')?'Current (A)':has('weight','gravity','force')?'Mass (kg)':has('radius','diameter')?'Radius':has('half-life','diffusion','osmosis','sublimation','membrane','speed','acceleration')?'Time (s)':has('yield')?'Actual yield (g)':k==='≈'?'Decimal places':k==='error'?'Reading':has('local density','uniform','nonuniform')?'Sample position':has('integral','∫','differential volume')?'Slices':has('friction')?'Normal force (N)':has('empirical formula')?'CH₂ groups':'Value of x'
 const write=controls(tools,[{name:label,min:1,max:10,start:1,step:1}],(_,v)=>{manual=true;x=v;touch()})
 return {paint(p){
 if(last!==p)manual=false
 last=p
 if(!manual)x=1+Math.round(p*9)
 write([x])
 let s='',answer='',u=manual?(x-1)/9:p
 function line(a,b,c,d,color=blue,w=2){s+='<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
 function dot(a,b,r=5,c=mint){s+='<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="'+c+'"/>'}
 function txt(a,b,str,color=mint){s+='<text x="'+a+'" y="'+b+'" fill="'+color+'" text-anchor="middle" font-size="17">'+str+'</text>'}
 function bar(y,z,c){line(40,y,320,y,'#274663',16);line(40,y,40+280*z,y,c,16)}
 if(has('wavelength','frequency')){
 line(20,90,340,90)
 for(let i=0;i<320;i++){let y=j=>90-46*Math.sin(2*Math.PI*x*(j/320-u));line(i+20,y(i),i+21,y(i+1),mint,3)}
 line(20,23,20+320/x,23,gold,4);txt(180,165,'Wave speed • 10 m/s')
 answer=x+' Hz × '+fmt(10/x)+' m ≈ 10 m/s'
 }else if(has('radius','diameter')){
 dot(180,90,7*x,blue);dot(180,90,7*x-3,'#122c44')
 line(k==='diameter'?180-7*x:180,90,180+7*x,90,gold,4);dot(180,90)
 answer='Radius '+x+' • Diameter '+2*x
 }else if(has('sublimation','diffusion','osmosis','membrane')){
 const ice=k==='sublimation',mix=k==='diffusion'
 if(!ice&&!mix){line(180,12,180,151,gold,4);for(let i=0;i<7;i++)dot(310,20+i*20,8,gold)}
 for(let i=0;i<40;i++){
 let a=ice?125+(i%8)*15:16+(i%8)*18,b=ice?140-15*Math.floor(i/8):19+28*Math.floor(i/8)
 let q=ice?Math.min(1,Math.max(0,(x/10-i/50)*5)):x/10
 dot(a+q*(ice?100*Math.sin(i*41):mix?20*(i%8)+i%3*10:i%3===0?179:0),b+(ice?-55*q:0)+4*Math.cos(i+u*20),5,ice&&q===0?blue:mint)
 }
 answer=ice?'Solid → gas without a liquid stage':mix?'Particles spread into the available space':'Water moves toward more dissolved particles. Gold solute stays behind.'
 }else if(has('empirical formula','factor','×','x²','√','square root')){
 const rows=k==='empirical formula'?3:has('factor','×')?4:x
 for(let i=0;i<x;i++)for(let j=0;j<rows;j++)dot(180+16*(i-(x-1)/2),90+16*(j-(rows-1)/2),6,j===0?gold:mint)
 answer=k==='empirical formula'?x+' C and '+2*x+' H → simplest ratio CH₂':has('√','square root')?'√'+x*x+' = '+x:x+' × '+rows+' = '+x*rows
 }else if(has('integral','∫','differential volume','Σ')){
 const vol=k==='differential volume'
 for(let i=0;i<x;i++){const w=280/x,h=vol?90:110*(i+.5)/x; s+='<rect x="'+(40+i*w)+'" y="'+(145-h)+'" width="'+(w-2)+'" height="'+h+'" fill="'+(i===x-1?gold:blue)+'"/>'}
 if(!vol)line(40,145,320,35)
 answer=vol?'10 L ÷ '+x+' slices ≈ '+fmt(10/x)+' L per slice':k==='Σ'?'Sum of '+x+' bar heights = '+fmt(x/2)+' unit(s)':'Area under y = x from 0 to 1 = ½ • '+x+' midpoint slices'
 }else if(has('local density','uniform','nonuniform')){
 for(let i=0;i<10;i++)for(let j=0;j<(k==='uniform'?5:i+1);j++)dot(36+32*i,155-14*j,5,i===x-1?gold:blue)
 answer='Equal volumes • sample '+x+' contains '+(k==='uniform'?5:x)+' particles'
 }else if(has('linear','coordinates','direct proportionality','∝','quadratic','half-life','speed','acceleration')){
 let f=z=>k==='quadratic'?z*z:k==='half-life'?100*2**(-z/2):k==='linear'?8*z+10:k==='acceleration'?z*z/2:10*z
 line(30,15,30,150);line(30,150,330,150)
 for(let i=0;i<100;i++)line(30+i*3,150-f(i/10)*1.3,33+i*3,150-f((i+1)/10)*1.3,mint)
 line(30+x*30,150,30+x*30,150-f(x)*1.3,gold);dot(30+x*30,150-f(x)*1.3,6,gold);txt(30+x*30,171,x)
 answer=k==='half-life'?'Half every 2 s • '+fmt(f(x))+'% remains':has('speed','acceleration')?(k==='speed'?'10 m/s':'1 m/s² from rest')+' • distance '+f(x)+' m':(k==='linear'?'y = 8x + 10':k==='quadratic'?'y = x²':'y = 10x')+' • ('+x+', '+f(x)+')'
 }else{
 let first='Reference • 5',second='Reading • '+x,r=.5,z=x/10
 if(has('weight','gravity','force')){first='Mass • '+x+' kg';second='Earth weight • '+fmt(x*9.81)+' N';answer='F = m × g • g ≈ 9.81 m/s²';r=z}
 else if(k==='friction'){first=x+' N normal force';second=fmt(x*.4)+' N sliding friction';answer='F = 0.4 × normal force';r=z;z*=.4}
 else if(k==='residence time'){first=x+' L/min flow';second=fmt(10/x)+' min in a 10 L tank';r=z;z=1/x;answer='Average time = volume ÷ flow'}
 else if(has('current','power')){first=x+' coulombs each second';second=x*3+' watts at 3 volts';answer='P = 3 V × '+x+' A';r=z;for(let i=0;i<x;i++)dot(30+(i*300/x+u*300)%300,14,4)}
 else if(k==='yield'){first='Theoretical • 10 g';second='Collected • '+x+' g';r=1;answer='Yield = '+x*10+'%'}
 else if(has('=','≡')){first='2 × '+x;second=k==='≡'?x+' + '+x:'10';r=z;z=k==='≡'?r:.5;answer=k==='≡'?'2x ≡ x + x for every x':2*x+(x===5?' = ':' ≠ ')+'10'}
 else if(k==='≈'){first='Exact • π';second='Approximation • '+Math.PI.toFixed(x);r=Math.PI/10;z=+Math.PI.toFixed(x)/10;answer=x+' decimal places'}
 else answer=(k==='Δ'?'Change':'Signed error')+' = '+x+' − 5 = '+(x-5)
 txt(180,45,first);bar(70,r,mint);txt(180,116,second,gold);bar(141,z,gold)
 }
 stage.querySelector('svg').innerHTML=s
 stage.querySelector('output').textContent=answer
 },reset(){manual=false}}
}
