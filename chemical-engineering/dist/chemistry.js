// Each learner keeps an independent cursor, completed checks and review queue.
const course=(()=>{
  const all=chemistryUnits.flatMap(u=>u.lessons);
  const button=(text,fn,cls='')=>'<button class="'+cls+'" onclick="course.'+fn+'">'+text+'</button>';
  const link=(n,label,cls)=>button(label,'open('+n+')',cls);
  let trial,progress,at,phase=0,wrong=-1,correct=false,order=[],reading,reviewing=false;
  const done=n=>!!progress.passed[all[n].id];
  const count=u=>chemistryUnits[u].lessons.filter(l=>progress.passed[l.id]).length;
  const meter=(n,max)=>'<progress value="'+n+'" max="'+max+'" aria-label="'+n+' of '+max+' completed"></progress>';
  function stop(){
    if(reading)window.speechSynthesis.cancel();
    reading=null;
  }
  function read(){
    let control=$('speak');
    if(reading){stop();control.textContent='Read aloud';return}
    let text=[...document.querySelectorAll('#course .say')].map(e=>e.innerText).join('. ');
    let msg=reading=new SpeechSynthesisUtterance(text.replaceAll('kg/m³',' kilograms per cubic meter').replaceAll('m³',' cubic meters').replaceAll('cm³',' cubic centimeters').replaceAll('×',' times ').replaceAll('÷',' divided by ').replaceAll('→',' yields ').replaceAll('H₂O','water'));
    msg.lang='en-US';msg.rate=.86;
    msg.onend=msg.onerror=()=>{if(reading===msg){reading=null;control.textContent='Read aloud'}};
    control.textContent='Stop reading';window.speechSynthesis.speak(msg)
  }
  function shell(content){
    stop();
    document.body.classList.remove('guiding');$('guide').innerHTML='';
    document.body.classList.add('studying');
    $('course').innerHTML=content;
    $('course').querySelector('h1')?.focus({preventScroll:true});window.scrollTo(0,0)
  }
  function init(){
    trial=null;progress=person.chemistry ||= {passed:{},tries:{},review:[],cursor:0,phase:0};
    progress.applied ||= {};
    $('learner').innerHTML=btn(icon('practice')+esc(db.names[db.current]),'profiles()','','','Family profiles');
    $('backCourse').onclick=()=>map();
    const jump=location.hash.match(/^#lab-(\d+)-(\d+)$/);
    if(jump && +jump[1]>=1 && +jump[1]<=18 && +jump[2]>=1 && +jump[2]<=6){
      history.replaceState(null,'',location.pathname+location.search);
      open((jump[1]-1)*7+Number(jump[2])-1,false,true);
      
    }else map()
  }
  function map(expand){
    window.speechSynthesis?.cancel();
    reviewing=false;
    const next=all.findIndex((a,n)=>!done(n)),completed=all.filter((l,i)=>done(i)).length;
    let n=next===-1?0:done(progress.cursor)?next:progress.cursor;
    if(expand===undefined)expand=Math.floor(n/7);
    const current=all[n],started=completed||progress.phase||n>0;
    let hero='<section class="courseHero"><div class="heroText"><b class="kicker">CHEMISTRY · K TO COLLEGE</b><h1 tabindex="-1">'+(next<0?'Course complete!':started?'Continue your course':'Chemistry from scratch')+'</h1><p>'+(next<0?'You completed all 18 units. Revisit a topic or check what you remember.':started?current.puzzle:'Experiment first. Use your measurements to learn the math. Then solve a real problem, from diving bells to mystery solvents.')+'</p><div class="row wrap">'+(next<0?button('Review the course','review()','cta'):link(n,started?'Continue lesson':'Start lesson 1','cta'))+'<span class="nextLabel">'+(next<0?'126 checks passed':current.title)+'</span></div></div><div class="molecule">'+chemModels.hero()+'</div></section>';
    let path='',ranges=['Everyday discoveries','Atoms and reactions','General chemistry','Organic chemistry'];
    for(let [i,unit] of chemistryUnits.entries()){
      let g=[0,4,8,12].indexOf(i);
      if(g>=0)path+='<h2 class="chapterGroup">'+ranges[g]+'</h2>';
      path+='<details class="chapter" '+(i===expand?'open':'')+'><summary><span class="unitNo '+(count(i)===7?'earned':'')+'">'+(count(i)===7?'✓':String(i+1).padStart(2,'0'))+'</span><span><small>'+unit.stage+'</small><strong>'+unit.title+'</strong></span><small>'+count(i)+' / 7</small></summary><div class="unitRows"><p>'+unit.goal+'</p>'+unit.lessons.map((l,k)=>{
        const index=i*7+k;
        return link(index,'<span>'+(done(index)?'✓':k===6?'★':k+1)+'</span>'+l.title+(index===n&&next>=0?'<small>Up next</small>':progress.applied[l.id]?'<small>Applied ✓</small>':''),done(index)?'passedRow':index===n?'upNext':'')
      }).join('')+btn(icon('practice')+'Extra practice','drills.start('+i+')','','practiceMore')+'</div></details>'
    }
    shell(hero+'<div class="courseColumns"><section><div class="between"><h2>Course map</h2><small>108 lessons · 18 challenges</small></div>'+path+'</section><aside><div class="statsCard"><h2>Your progress</h2><div class="between"><strong>'+completed+' of '+all.length+'</strong><small>checks passed</small></div>'+meter(completed,all.length)+'<p>'+Object.keys(progress.applied).length+' of 108 real-world missions solved</p>'+'<p>'+chemistryUnits.filter((a,i)=>count(i)===7).length+' of 18 units complete</p>'+(completed||progress.review.length?button(progress.review.length?'Review missed questions · '+progress.review.length:'Review completed checks','review()','wide'):'')+'</div><div class="statsCard"><h2>Hands-on labs</h2>'+button(icon('cube')+'Pack the moon rover','rover()')+button(icon('lab')+'3D free lab','free()')+button(icon('book')+'Science dictionary','dictionary()')+'</div><details class="chapter references"><summary>How to use this course</summary><p>Predict what will happen, then change a lab control. Compare your results with the math. Solve a real-world mission to finish the lesson. Repeat any lesson. Each seventh check asks you to apply the unit in another situation. Finish all seven checks to complete the unit.</p><p>Pick your name at the top for separate progress. It stays on this device. The map lets experienced learners jump ahead.</p><p>This introductory sequence builds toward college topics. Use the texts and supervised lab work for more depth.</p>'+references()+'</details></aside></div>');
  }
  function references(){
    return '<p><a target="_blank" rel="noopener" href="https://www.acs.org/middleschoolchemistry/lessonplans.html">ACS · Middle School Chemistry</a></p><p><a target="_blank" rel="noopener" href="https://openstax.org/details/books/chemistry-2e">OpenStax · Chemistry 2e</a></p><p><a target="_blank" rel="noopener" href="https://openstax.org/details/books/organic-chemistry">OpenStax · Organic Chemistry</a></p>'
  }
  let ballast,attempt;
  function open(index,review=false,fresh=false){
    at=index;reviewing=review;attempt=null;ballast={value:0};trial=null;
    const resume=!review&&!fresh&&!done(at)&&progress.cursor===at&&progress.lab?.index===at;
    if(resume){
      trial=progress.lab.trial;
      ballast.value=progress.lab.ballast||0
    }
    phase=all[at].challenge?2:resume&&trial?.first?progress.phase:0;
    correct=false;wrong=-1;order=[0,1,2];
    for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    display()
  }
  function remember(t){
    if(reviewing||done(at)||correct||!t)return;
    const {values,first,record}=t;
    progress.lab={index:at,trial:{values:[...values],first:first?.slice(),record,tilt:0,y:62},ballast:ballast.value};
    save()
  }
  function compare(t){
    $('evidence').innerHTML=t.report.map(([setting,value,note],i)=>
      '<div><small>'+(i?'YOUR TRIAL':'START')+' · '+esc(setting)+'</small><strong>'+esc(value)+'</strong><span>'+esc(note)+'</span></div>').join('')
  }
  function display(){
    const lesson=all[at],i=Math.floor(at/7),u=chemistryUnits[i],last=at%7===6;
    const f=last?null:fieldwork.get(at);
    if(!reviewing&&!correct&&!done(at)){progress.cursor=at;progress.phase=phase;if(trial)remember(trial);else save()}
    let top='<div class="between classBar">'+button('Course map','map('+i+')','subtle')+'<small>Unit '+(i+1)+' · '+(last?'Challenge':'Lesson '+(at%7+1)+' of 6')+'</small>'+('speechSynthesis' in window?'<button class="subtle" id="speak" onclick="course.read()">Read aloud</button>':'')+'</div>';
    let header='<div class="lessonTitle"><b class="kicker">'+(reviewing?'REVIEW':u.stage+' · '+u.title)+'</b><h1 class="say" tabindex="-1">'+lesson.title+'</h1></div>';
    let tabs=last?'':'<div class="flow">'+['1. Experiment','2. Math','3. Apply'].map((a,j)=>'<span '+(j===phase?'aria-current="step"':'')+' class="'+(j===phase?'here':j<phase?'past':'')+'">'+a+'</span>').join('')+'</div>';
    let body='';
    if(phase===0){
      body='<b class="kicker">PREDICT FIRST</b><h2 class="say">'+lesson.puzzle+'</h2>'+
       '<p class="say">Make a guess, then try the lab. Change one thing and watch what happens.</p>'+
       '<div class="missionTag say">Your mission later · '+esc(f.setting)+'</div>'+
       '<div class="lessonButtons experimentAction"><div id="observed" role="status"></div><button class="cta" disabled id="mathStep" onclick="course.phase(1)">Explain my results →</button></div>'
    }else if(phase===1){
      body='<b class="kicker">FROM YOUR EXPERIMENT</b><div id="evidence" class="say"></div>'+
       '<h2 class="say">'+lesson.puzzle+'</h2><p class="say">'+lesson.teach+'</p>'+
       fieldwork.formulaCard(f)+
       '<h3>Worked example</h3><p class="say">'+lesson.example+'</p>'+
       '<details class="flash"><summary>What does “'+lesson.card.term+'” mean?</summary><p>'+lesson.card.definition+'</p></details>'+
       '<details class="flash"><summary>Practice before the mission</summary><p>'+esc(lesson.q)+'</p><details><summary>Show answer</summary><p>'+esc(lesson.choices[0])+' · '+esc(lesson.why)+'</p></details></details>'+
       '<div class="lessonButtons">'+button('Back','phase(0)','subtle')+button('Apply it · '+esc(f.setting),'phase(2)','cta')+'</div>'
    }else{
      body+=(last?'<small class="say">Use what you learned in this unit.</small>':'<b class="kicker">REAL-WORLD MISSION</b><h2 class="say">'+esc(f.setting)+'</h2>')+
        (last?'<h2 class="say">'+esc(lesson.q)+'</h2>':'<p class="say">'+esc(f.task)+'</p>');
      if(!last&&!correct)body+=fieldwork.formulaCard(f,true);
      if(correct){
        let remaining=u.lessons.findIndex((x,k)=>!done(i*7+k));
        let next=last&&remaining>=0?i*7+remaining:at+1;
        let answerText=last?lesson.choices[0]:f.unit?f.target+' '+f.unit:f.choices[0];
        body+='<div class="correctBox say" role="status"><b>✓ '+(count(i)===7?'Unit complete!':last?'That’s right!':'Mission complete')+'</b><p>'+esc(answerText)+'</p>'+esc(last?lesson.why:f.why)+'</div>';
        body+=reviewing?button('Back to course','map()','cta'):next>=all.length?button('See my progress','map()','cta'):link(next,(next<=at?'Finish this unit · ':last?'Next unit · ':'Next · ')+all[next].title,'cta');
      }else{
        if(wrong>=0){
          let msg=attempt!=null?attempt+' '+f.unit+' is too '+(wrong===1?'low':'high')+'.':'Try again.';
          body+='<div class="reflect say" role="status"><strong>'+esc(msg)+'</strong><p>'+esc(last?lesson.why:f.setting==='Thermal chamber'&&attempt===4?'You found the temperature factor correctly. One step remains. What positive number times itself equals 4?':f.rule)+'</p></div>'
        }
        body+=last?'<div class="quiz">'+order.map(j=>button(esc(lesson.choices[j]),'answer('+j+')','say '+(wrong===j?'mistake':''))).join('')+'</div>':fieldwork.inputs(at,order,wrong);
        if(!last)body+='<div class="lessonButtons">'+button('Back to math','phase(1)','subtle')+button('Experiment again','phase(0)','subtle')+'</div>';
        else body+=link(i*7,'Revisit the unit','subtle')
      }
    }
    if(correct)body+=btn('Extra practice','drills.start('+i+')','','subtle');
    let help='<details class="extraHelp"><summary>Need a starting point?</summary><p>'+u.goal+'</p>'+(at>0?link(at-1,'Earlier · '+all[at-1].title,'subtle'):'')+button('Science dictionary','dictionary()','subtle')+references()+'</details>';
    shell('<div class="lessonPage">'+top+header+tabs+'<div class="lessonGrid stage'+phase+' '+(phase===2?'testing':'')+'"><article class="reading">'+body+'</article>'+(phase<2?'<section id="model" aria-label="Interactive lesson lab"></section>':'')+'</div>'+help+'</div>');
    if(phase<2){
      trial=lessonBench.mount(at,trial,phase===0,t=>{
        if(phase===0){
          $('mathStep').disabled=!t.first;
          const text=t.first?'What changed? What stayed the same?':at===12?'Change mass or volume to compare two blocks.':'Move a control to run your first trial.';
          if($('observed').textContent!==text)$('observed').textContent=text
        }else compare(t);
        remember(t)
      })
    }else if(!last&&!correct)fieldwork.attach(at,ballast,answer)
  }
  function answer(j,value=null){
    if(correct||phase!==2)return;
    attempt=value;
    const id=all[at].id;
    progress.tries[id]=(progress.tries[id]||0)+1;
    if(j===0){
      correct=true;
      if(!done(at)){progress.passed[id]=true;person.xp+=10}
      if(at%7!==6)progress.applied[id]=true;
      if(reviewing&&wrong===-1)progress.review=progress.review.filter(k=>k!==at);
      if(!reviewing){let start=at-at%7;let missed=all.slice(start,start+7).findIndex((l,k)=>!done(start+k));progress.cursor=at%7===6&&missed>=0?start+missed:Math.min(at+1,all.length-1);progress.phase=0;progress.lab=null}
    }else{
      wrong=j;if(!progress.review.includes(at))progress.review.push(at)
    }
    save();display()
  }
  function review(){
    const candidates=progress.review.length?progress.review:all.map((l,i)=>i).filter(done);
    if(candidates.length)open(candidates[Math.floor(Math.random()*candidates.length)],true)
  }
  function rover(){stop();document.body.classList.remove('studying');$('course').innerHTML='';mission.home()}
  function free(){rover();mission.free()}
  return {init,map,open,review,read,showModel:()=>chemModels.mount(chemistryUnits[Math.floor(at/7)].model,at%7),phase:p=>{if(p>0&&!trial?.first)return;phase=p;display()},answer,rover,free,dictionary:()=>dictionary()}
})();
