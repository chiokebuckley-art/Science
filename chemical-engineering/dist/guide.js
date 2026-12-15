// The guided mission uses its own experiment so free-lab measurements are preserved.
const mission = (() => {
  const stages = [
    {title:'Weigh the supplies',word:'Mass',goal:'How much stuff are we carrying?',act:'Put supplies on the scale',
      intro:'Each bag of food has a mass of 1 kilogram. We write that as 1 kg. Put all 8 bags on the scale.',question:'What is the total mass of all 8 bags?',
      choices:['1 kg','8 kg','4 kg'],answer:1,hint:'1 kg is for one bag. Count all the bags on the scale.',
      why:'Mass tells us how much stuff we have. Eight bags of 1 kg each give us 8 kg of food.',math:'8 × 1 kg = 8 kg'},
    {title:'Build the cargo bay',word:'Volume',goal:'How much room do we have?',act:'Join the 4 spaces',
      intro:'Imagine an empty box that is 1 meter long, 1 meter wide and 1 meter tall. It holds one cubic meter of space. Join 4 of these spaces to make the cargo bay.',question:'How many cubic meters of room are inside?',
      choices:['4 m³','1 m³','8 m³'],answer:0,hint:'Each blue space counts as one cubic meter. Count the spaces, not the bags.',
      why:'Volume tells us how much room there is. Four equal spaces hold four cubic meters. The little 3 means we measured in three directions.',math:'4 × 1 m³ = 4 m³'},
    {title:'Share the supplies',word:'Density',goal:'How much mass goes in each space?',act:'Share all 8 bags equally',
      intro:'We have 8 bags and 4 equal spaces. Share the bags so every space gets the same amount.',question:'Each bag is 1 kg. How much mass is in just ONE space?',
      choices:['8 kg','4 kg','2 kg'],answer:2,hint:'Look inside the first blue box. Count only the gold bags inside that box.',
      why:'Each cubic meter gets 2 kg. This is the average density of our cargo. “Per” means “for each.” Divide the total mass by the space it fills.',math:'8 kg ÷ 4 m³ = 2 kg/m³'},
    {title:'Make more room',word:'Prediction',goal:'What changes if we double the space?',act:'Try 8 spaces',
      intro:'Keep the same 8 bags. The rover can unfold to give us 8 spaces instead of 4.',question:'Before we open it, what do you think will happen to the mass in each space?',
      choices:['Less','The same','More'],answer:0,hint:'Compare one box before and after. It held 2 bags before. How many does it hold now?',
      why:'Each space now holds just 1 bag. The total mass stayed at 8 kg. Twice as much room cut the average density in half.',math:'8 kg ÷ 8 m³ = 1 kg/m³'},
    {title:'Change the ruler',word:'Units',goal:'Can a new number mean the same size?',act:'Switch to centimeters',
      intro:'A cargo space is 1 meter wide. A centimeter is a much smaller step on a ruler. Measure the very same edge using centimeters.',question:'The ruler now says 100 centimeters. Did the box grow?',
      choices:['It grew','It stayed the same size','It shrank'],answer:1,hint:'The ruler reaches the very same corners. We only changed the size of the steps we counted.',
      why:'One meter and 100 centimeters describe the same length. Smaller steps mean we need more of them to cover the same edge.',math:'1 m = 100 cm'}
  ];
  let mode='home',speech;
  const state=()=>person.rover ||= {i:0,done:0,acted:false,answer:null,passed:false};
  const stop=()=>{if(speech)window.speechSynthesis.cancel();speech=null};
  const button=(text,action,cls='')=>'<button class="'+cls+'" onclick="mission.'+action+'">'+text+'</button>';
  const listen=()=> 'speechSynthesis' in window ? button('<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg><span>Read aloud</span>','read()','listen'):'';
  function read(){
    if(speech){stop();document.querySelector('.listen span').textContent='Read aloud';return}
    let words=[...$('guide').querySelectorAll('[data-say]')].map(n=>n.innerText).join('. ');
    let msg=speech=new SpeechSynthesisUtterance(words.replaceAll('kg/m³',' kilograms per cubic meter').replaceAll('m³',' cubic meters').replaceAll('cm ',' centimeters ').replace(/kg\b/g,' kilograms').replaceAll('÷',' divided by ').replaceAll('×',' times '));
    msg.rate=.86;msg.lang='en-US';
    msg.onend=msg.onerror=()=>{if(speech===msg){speech=null;document.querySelector('.listen span').textContent='Read aloud'}};
    document.querySelector('.listen span').textContent='Stop reading';window.speechSynthesis.speak(msg)
  }
  function home(){
    mode='home';document.body.classList.add('guiding');
    $('guideAccount').innerHTML=btn(esc(db.names[db.current]),'profiles()','practice','who','Family profiles')+button('Free lab','free()','free');
    renderGuide()
  }
  function free(){
    stop();document.body.classList.remove('guiding');$('guide').innerHTML='';render();window.scrollTo(0,0)
  }
  function renderGuide(){
    stop();save();const t=state(),d=t.done,note=t.note;
    let content;
    if(mode==='home'){
      const action=d===5?'See my results':d||t.acted||t.answer!==null?'Continue mission':'Start mission';
      content='<div class="heroGuide"><div class="pitch"><div class="between"><b class="overline">LAB 001 · GUIDED MISSION</b>'+listen()+'</div><h1 data-say>Pack the moon rover</h1><p data-say>Pack 8 bags into 4 spaces. Then try 8 spaces. Learn how mass, volume and density fit together.</p><div class="missionActions">'+button(action,'start()','go')+'<small>5 steps · About 5 minutes</small></div></div><img src="rover.svg" alt="A blue moon rover carrying golden supply bags on the Moon"></div>'+
      '<div class="between planHead"><h2 data-say>What you’ll learn</h2><small>'+d+' of 5 complete</small></div><ol class="route">'+stages.map((a,i)=>'<li class="'+(i<d?'checked':i===d?'current':'')+'"><span>'+(i<d?'✓':i+1)+'</span><div data-say><b>'+a.word+'</b><p>'+a.goal+'</p></div></li>').join('')+'</ol>'+
      '<div class="missionFoot">'+(d||t.acted?button('Start over','restart()','quiet'):'')+'<small>Use the name at the top to switch learners.</small></div>'
    }else if(mode==='finish'){
      content='<article class="graduate"><img src="rover.svg" alt="Loaded moon rover"><div><b class="overline">MISSION COMPLETE · 5 OF 5</b><h1 data-say>Rover ready!</h1><p data-say>You packed 8 kg of food. You doubled the room and found that each space got half as much food.</p><div class="review" data-say><p><b>Mass</b> stayed at 8 kg.</p><p><b>Volume</b> grew from 4 m³ to 8 m³.</p><p><b>Density</b> fell from 2 to 1 kg/m³.</p><p><b>Units</b> changed how we wrote the same length. 1 meter equals 100 centimeters.</p></div><p data-say>Tell someone why each box got fewer bags even though the rover kept all 8.</p><div class="row wrap">'+button('Try the free lab','free()','go')+button('Play again','restart()','quiet')+listen()+'</div></div></article>'
    }else{
      const a=stages[t.i],predict=t.i===3,ask=t.acted||predict,answered=t.answer!==null;
      let task='';
      if(t.passed)task='<div class="success" data-say><b>✓ You got it!</b><p>'+a.why+'</p><strong>'+a.math+'</strong></div>'+button(t.i===4?'Finish mission':'Next · '+stages[t.i+1].word,'next()','go');
      else if(!ask)task='<p data-say>'+a.intro+'</p>'+button(a.act,'act()','go');
      else if(predict&&answered&&!t.acted)task='<p data-say>You predicted “'+a.choices[t.answer]+'.” Let’s test it with the same 8 bags.</p>'+button(a.act,'act()','go');
      else task=(predict&&!t.acted?'<p data-say>'+a.intro+'</p>':'')+'<h3 data-say>'+(predict&&t.acted?'Did each space get less, the same or more than before?':a.question)+'</h3><div class="answers">'+a.choices.map((c,i)=>button(c,'answer('+i+')',i===t.answer?'retry':'').replace('<button','<button data-say')).join('')+'</div>'+(note?'<p class="hint" role="status" data-say>'+note+'</p>':'');
      content='<div class="between guideTop">'+button('Mission map','home()','quiet')+'<b>Step '+(t.i+1)+' of 5</b>'+listen()+'</div><div class="track">'+stages.map((a,i)=>'<span class="'+(i<t.done?'checked':i===t.i?'current':'')+'"></span>').join('')+'</div><article class="work"><div class="visual">'+picture(t)+'</div><section class="task"><b class="overline" data-say>'+a.word+'</b><h1 data-say>'+a.title+'</h1>'+task+'</section></article><div class="missionFoot">'+(t.i?button('Previous step','back()','quiet'):'')+(t.acted||answered?button('Try this step again','redo()','quiet'):'')+'</div>'
    }
    $('guide').innerHTML=content;
    for(const b of $('guide').querySelectorAll('.go'))b.dataset.say='';
    const heading=$('guide').querySelector('h1');heading.tabIndex=-1;heading.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  const bag='<i class="food"></i>';
  function cargo(num,count){
    return '<div class="cargo" role="img" aria-label="'+num+' spaces, '+count+' bags in each">'+('<div class="bay">'+bag.repeat(count)+'</div>').repeat(num)+'</div>'
  }
  function picture(t){
    const packed=t.acted, i=t.i;
    const supplies='<div class="foodRow" aria-label="8 food bags">'+bag.repeat(8)+'</div>';
    let v='';
    if(i===0)v='<b>1 bag = 1 kg</b><div class="weigh '+(packed?'loaded':'')+'">'+supplies+'<div class="scale"><strong>'+(packed?8:0)+' kg</strong></div></div>';
    if(i===1)v='<b>Each space holds 1 m³</b><div class="join '+(packed?'joined':'')+'">'+cargo(4,0)+'</div><strong>'+(packed?'Count the 4 blue spaces':'4 empty spaces')+'</strong>';
    if(i===2)v='<b>8 bags · 4 spaces</b>'+(packed?'':supplies)+cargo(4,packed?2:0)+'<strong>'+(packed?'Count the bags in one space':'Ready to share')+'</strong>';
    if(i===3)v='<b>Before · 4 spaces</b>'+cargo(4,2)+(packed?'<b>After · 8 spaces</b>'+cargo(8,1):'<strong>2 bags in each space</strong>');
    if(i===4)v='<b>One edge of a cargo space</b><div class="unitDemo"><div class="ruler '+(packed?'cm':'')+'"></div><strong>'+(packed?'100 cm':'1 m')+'</strong></div>';
    return '<div class="demo demo'+i+'">'+v+'</div>'
  }
  function resetStep(i){Object.assign(state(),{i,acted:false,answer:null,passed:false});state().note='';mode='play';renderGuide()}
  function pass(){let t=state();t.passed=true;t.done=Math.max(t.done,t.i+1);t.note='';renderGuide()}
  function answer(i){
    const t=state();t.answer=i;
    if(t.i===3&&!t.acted){renderGuide();return}
    if(i===stages[t.i].answer){pass();return}
    t.note=stages[t.i].hint;renderGuide()
  }
  function act(){
    const t=state();t.acted=true;
    if(t.i===3){if(t.answer===0){pass();return}t.note=stages[3].hint;t.answer=null}
    renderGuide()
  }
  function next(){if(state().i===4){mode='finish';renderGuide()}else resetStep(state().i+1)}
  function restart(){person.rover=null;resetStep(0)}
  return {home,free,act,answer,next,read,restart,back:()=>resetStep(Math.max(0,state().i-1)),redo:()=>resetStep(state().i),start:()=>{mode=state().done===5?'finish':'play';renderGuide()}}
})();
