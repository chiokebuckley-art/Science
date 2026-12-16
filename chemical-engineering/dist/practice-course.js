// Independent practice. Each variant has its own explanation and a new example.
const drills=(()=>{
  const pick=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const multiple=(q,a,b,c,why)=>({q,choices:[a,b,c],why});
  const numeric=(q,ans,unit,why)=>({q,ans,unit,why});
  const bank=[
    k=>{let [object,answer]=[['A leaf',true],['A flashlight beam',false],['The air in a tire',true],['A shadow on a wall',false],['A water drop',true],['The sound of a bell',false]][k];return multiple(object+' · Is it matter?',answer?'Yes':'No',answer?'No':'Yes','We need to know its color',answer?'It has mass and fills space.':'This is a signal, an energy transfer or a pattern of light. It is not a sample of matter.')},
    k=>{let n=k+2,m=pick(2,8);return numeric('A load of '+m*n+' kg fills '+n+' m³. What is its average density?',m,'kg/m³',m*n+' kg ÷ '+n+' m³ = '+m+' kg/m³. Share the load evenly among the cubic meters.')},
    k=>{let [name,a,b,c]=[['Ice becomes liquid','Melting','Freezing','Condensation'],['A drop becomes vapor','Evaporation','Freezing','Melting'],['Water turns to ice','Freezing','Melting','Evaporation'],['Mist forms on a mirror','Condensation','Evaporation','Freezing'],['A wet shirt dries','Evaporation','Condensation','Melting'],['Frost melts into drops','Melting','Freezing','Evaporation']][k];return multiple(name+'. Which change occurred?',a,b,c,{Melting:'Solid to liquid.',Freezing:'Liquid to solid.',Condensation:'Vapor to liquid.',Evaporation:'Liquid to vapor at a surface.'}[a])},
    k=>{let max=10*(k+1),left=pick(2,12);return numeric('A cup can dissolve '+max+' g at this temperature. Add '+(max+left)+' g. How many grams remain solid?',left,'g',(max+left)+' − '+max+' = '+left+'. The cup is saturated.')},
    k=>{let p=k+3,n=pick(3,11);return numeric('An isotope has '+p+' protons and mass number '+(n+p)+'. Count its neutrons.',n,'neutrons',(n+p)+' nuclear particles − '+p+' protons = '+n+' neutrons.')},
    k=>{let a=k%3+1,b=Math.floor(k/3)+1;return numeric('A drawing has '+a+' single and '+b+' double bonds. Count the shared electrons.',2*a+4*b,'electrons',a+' × 2 + '+b+' × 4. Count one pair for each bond line.')},
    k=>numeric('Count the H atoms in '+(k+2)+'Ca(OH)₂.',2*(k+2),'H atoms','The OH group occurs twice. Multiply 2 by '+(k+2)+' complete copies.'),
    k=>{let a=2*(k+1),b=pick(1,7);return numeric('For 2H₂ + O₂ → 2H₂O, start with '+a+' mol H₂ and '+b+' mol O₂. How many moles of water at most?',Math.min(a,2*b),'mol','H₂ allows '+a+' mol water. O₂ allows '+2*b+' mol. Use the smaller limit.')},
    k=>{let n=k+1,v=pick(2,5);return numeric('Dilute '+n+' M solution from 100 mL to '+v*100+' mL. Find the new molarity.',n/v,'M',n+' × 100 ÷ '+v*100+' = '+fmt(n/v)+' M.')},
    k=>{let m=(k+1)*10,t=pick(2,10);return numeric('Warm '+m+' g of water by '+t+' °C. Use c = 4.18 J/(g·°C). Find the heat absorbed.',m*t*4.18,'J','Multiply grams × specific heat × temperature change. '+m+' × 4.18 × '+t+' = '+fmt(m*t*4.18)+' J.')},
    k=>numeric('A dilute solution has hydronium concentration 10 to the power −'+(k+2)+' M. Estimate pH.',k+2,'pH','Negate the exponent. −(−'+(k+2)+') = '+(k+2)+'.'),
    k=>{let rate=k+1,t=pick(2,8);return numeric('A tank receives '+(rate+4)+' kg/min and discharges 4 kg/min for '+t+' minutes. How much mass does it gain?',rate*t,'kg','Net input is '+rate+' kg/min. Multiply by '+t+' min.')},
    k=>numeric('An open hydrocarbon with only single bonds contains '+(k+2)+' carbon atoms. How many H atoms?',2*(k+2)+2,'H atoms','Fill four bond units per carbon. For a saturated open chain, H = 2 × '+(k+2)+' + 2.'),
    k=>{let away=k%2===0,cw=k<3;return multiple('The lowest priority points '+(away?'away from':'toward')+' you. The order 1 → 2 → 3 runs '+(cw?'clockwise':'counterclockwise')+'. Assign the center.',away===cw?'R':'S',away===cw?'S':'R','Z',away?'Read directly. Clockwise gives R. Counterclockwise gives S.':'Reverse the apparent direction because priority 4 points toward you.')},
    k=>{let n=k+2;return numeric('For an Sₙ2 rate law, multiply the donor concentration by '+n+' and double the substrate concentration. How many times faster?',n*2,'times','Rate = k[donor][substrate]. Multiply the changes, '+n+' × 2.')},
    k=>{let [q,a,b,c,why]=[['A group replaces Br in one step with backside attack.','Sₙ2','E2','Addition','One donor enters as Br departs.'],['A leaving group departs, then a donor captures a positive carbon.','Sₙ1','E2','Addition','The positive intermediate forms before the donor arrives.'],['A base removes H while a leaving group departs to make C=C.','E2','Sₙ1','Addition','A single concerted step forms the pi bond.'],['Two groups attach across a C=C bond.','Addition','E2','Sₙ2','The pi bond gives way to new single bonds.'],['A positive carbon forms, then proton loss makes an alkene.','E1','Sₙ2','Addition','Elimination happens after a separate ionization.'],['A benzene ring trades H for an electrophile and regains its aromaticity.','Aromatic substitution','E2','Addition','The final ring still has its aromatic system.']][k];return multiple(q+' Name the pathway.',a,b,c,why)},
    k=>{let [f,a,why]=[['CH₃CHO','Aldehyde','A hydrogen is attached to the carbonyl carbon.'],['CH₃COCH₃','Ketone','Two carbons flank C=O.'],['CH₃COOH','Carboxylic acid','An OH attaches directly to C=O.'],['CH₃COOCH₃','Ester','The single-bond oxygen connects C=O to another carbon.'],['CH₃CONH₂','Amide','Nitrogen is attached directly to C=O.'],['CH₃CH₂OH','Alcohol','An OH is attached to a saturated carbon.']][k];return multiple('Identify the family of '+f+'.',a,...['Alcohol','Ketone','Ester'].filter(v=>v!==a).slice(0,2),why)},
    k=>{let c=k+3,h=2*c+2-2*(1+k%3);return numeric('A neutral compound contains '+c+' carbon, '+h+' hydrogen and 1 oxygen atom. Find the degrees of unsaturation.',1+k%3,'degrees','(2 × '+c+' + 2 − '+h+') ÷ 2. Oxygen does not change this count.')}
  ];
  let current,unit,variant=-1,scored;
  function start(u){
    unit=u;variant=(variant+pick(1,5))%6;scored=false;current=bank[u](variant);
    let choices=current.choices?.map((x,j)=>({x,j})).sort(()=>Math.random()-.5);
    panel('Practice · '+chemistryUnits[u].title,'<p>'+current.q+'</p><div id="drill">'+(choices?choices.map(({x,j})=>btn(x,'drills.check('+j+')','','pick')).join(''):'<form onsubmit="event.preventDefault();drills.check(this.elements.amount.value)"><label>Answer in '+current.unit+' · within 0.1%</label><div class="row"><input name="amount" type="number" step="any" required aria-label="Your answer"><button class="primary">Check</button></div></form>')+'</div><div id="drillResult" role="status"></div>')
  }
  function check(x){
    if(scored||x==='')return;
    scored=true;
    const ok=current.choices?x===0:Math.abs(+x-current.ans)<=current.ans*.001;
    let stats=person.chemistry.drills ||= {};let a=stats[unit] ||= {right:0,total:0};
    a.total++;if(ok)a.right++;save();
    $('drill').innerHTML='';
    $('drillResult').innerHTML='<div class="box"><h3>'+(ok?'Correct':'Answer · '+(current.choices?current.choices[0]:fmt(current.ans)+' '+current.unit))+'</h3><p>'+current.why+'</p><small>This unit · '+a.right+' correct in '+a.total+' practice attempts</small></div>'+btn('Another example','drills.start('+unit+')','','primary')
  }
  return {start,check,bank}
})()
