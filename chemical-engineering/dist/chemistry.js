// Each learner keeps an independent cursor, completed checks and review queue.
const course=(()=>{
  const all=chemistryUnits.flatMap(u=>u.lessons);
  const button=(text,fn,cls='')=>'<button class="'+cls+'" onclick="course.'+fn+'">'+text+'</button>';
  const link=(n,label,cls)=>button(label,'open('+n+')',cls);
  let progress,at,phase=0,wrong=-1,correct=false,order=[],reading,reviewing=false;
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
    progress=person.chemistry ||= {passed:{},tries:{},review:[],cursor:0,phase:0};
    $('learner').innerHTML=btn(icon('practice')+esc(db.names[db.current]),'profiles()','','','Family profiles');
    $('backCourse').onclick=()=>map();
    map()
  }
  function map(expand){
    window.speechSynthesis?.cancel();
    reviewing=false;
    const next=all.findIndex((a,n)=>!done(n)),completed=all.filter((l,i)=>done(i)).length;
    let n=next===-1?0:done(progress.cursor)?next:progress.cursor;
    if(expand===undefined)expand=Math.floor(n/7);
    const current=all[n],started=completed||progress.phase||n>0;
    let hero='<section class="courseHero"><div class="heroText"><b class="kicker">CHEMISTRY · K TO COLLEGE</b><h1 tabindex="-1">'+(next<0?'Course complete!':started?'Continue your course':'Chemistry from scratch')+'</h1><p>'+(next<0?'You completed all 18 units. Revisit a topic or check what you remember.':started?current.puzzle:'Start with an upside-down cup. Learn how tiny particles build everything from water to the molecules in your body.')+'</p><div class="row wrap">'+(next<0?button('Review the course','review()','cta'):link(n,started?'Continue lesson':'Start lesson 1','cta'))+'<span class="nextLabel">'+(next<0?'126 checks passed':current.title)+'</span></div></div><div class="molecule">'+chemModels.hero()+'</div></section>';
    let path='',ranges=['Everyday discoveries','Atoms and reactions','General chemistry','Organic chemistry'];
    for(let [i,unit] of chemistryUnits.entries()){
      let g=[0,4,8,12].indexOf(i);
      if(g>=0)path+='<h2 class="chapterGroup">'+ranges[g]+'</h2>';
      path+='<details class="chapter" '+(i===expand?'open':'')+'><summary><span class="unitNo '+(count(i)===7?'earned':'')+'">'+(count(i)===7?'✓':String(i+1).padStart(2,'0'))+'</span><span><small>'+unit.stage+'</small><strong>'+unit.title+'</strong></span><small>'+count(i)+' / 7</small></summary><div class="unitRows"><p>'+unit.goal+'</p>'+unit.lessons.map((l,k)=>{
        const index=i*7+k;
        return link(index,'<span>'+(done(index)?'✓':k===6?'★':k+1)+'</span>'+l.title+(index===n&&next>=0?'<small>Up next</small>':''),done(index)?'passedRow':index===n?'upNext':'')
      }).join('')+btn(icon('practice')+'Extra practice','drills.start('+i+')','','practiceMore')+'</div></details>'
    }
    shell(hero+'<div class="courseColumns"><section><div class="between"><h2>Course map</h2><small>108 lessons · 18 challenges</small></div>'+path+'</section><aside><div class="statsCard"><h2>Your progress</h2><div class="between"><strong>'+completed+' of '+all.length+'</strong><small>checks passed</small></div>'+meter(completed,all.length)+'<p>'+chemistryUnits.filter((a,i)=>count(i)===7).length+' of 18 units complete</p>'+(completed||progress.review.length?button(progress.review.length?'Review missed questions · '+progress.review.length:'Review completed checks','review()','wide'):'')+'</div><div class="statsCard"><h2>Hands-on labs</h2>'+button(icon('cube')+'Pack the moon rover','rover()')+button(icon('lab')+'3D free lab','free()')+button(icon('book')+'Science dictionary','dictionary()')+'</div><details class="chapter references"><summary>How to use this course</summary><p>Choose the highlighted lesson. Read the idea, work through the example, then answer one question. Repeat any lesson. Each seventh check asks you to apply the unit in another situation. Finish all seven checks to complete the unit.</p><p>Pick your name at the top for separate progress. It stays on this device. The map lets experienced learners jump ahead.</p><p>This introductory sequence builds toward college topics. Use the texts and supervised lab work for more depth.</p>'+references()+'</details></aside></div>');
  }
  function references(){
    return '<p><a target="_blank" rel="noopener" href="https://www.acs.org/middleschoolchemistry/lessonplans.html">ACS · Middle School Chemistry</a></p><p><a target="_blank" rel="noopener" href="https://openstax.org/details/books/chemistry-2e">OpenStax · Chemistry 2e</a></p><p><a target="_blank" rel="noopener" href="https://openstax.org/details/books/organic-chemistry">OpenStax · Organic Chemistry</a></p>'
  }
  function open(index,review=false){
    reviewing=review;at=index;
    phase=all[at].challenge||review?2:progress.cursor===at&&!done(at)?progress.phase:0;
    correct=false;wrong=-1;order=[0,1,2];
    for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    display()
  }
  function display(){
    const lesson=all[at],i=Math.floor(at/7),u=chemistryUnits[i],last=at%7===6;
    if(!reviewing&&!correct&&!done(at)){progress.cursor=at;progress.phase=phase;save()}
    let top='<div class="between classBar">'+button('Course map','map('+i+')','subtle')+'<small>Unit '+(i+1)+' · '+(last?'Challenge':'Lesson '+(at%7+1)+' of 6')+'</small>'+('speechSynthesis' in window?'<button class="subtle" id="speak" onclick="course.read()">Read aloud</button>':'')+'</div>';
    let header='<div class="lessonTitle"><b class="kicker">'+(reviewing?'REVIEW':u.stage+' · '+u.title)+'</b><h1 class="say" tabindex="-1">'+lesson.title+'</h1></div>';
    let tabs=last||reviewing?'':'<div class="flow">'+['1. Learn','2. Example','3. Check'].map((a,j)=>'<span class="'+(j===phase?'here':j<phase?'past':'')+'">'+a+'</span>').join('')+'</div>';
    let body='';
    if(phase<2){
      body='<h2 class="say">'+lesson.puzzle+'</h2><p class="say">'+(phase===0?lesson.teach:lesson.example)+'</p>';
      if(phase===0)body+='<details class="flash"><summary>What does “'+lesson.card.term+'” mean?</summary><p class="say">'+lesson.card.definition+'</p></details>';
      if(phase===1)body+='<div class="reflect say"><strong>Say it in your own words</strong><p>'+('How would you explain “'+lesson.card.term.toLowerCase()+'” using this example?')+'</p></div>';
      body+='<div class="lessonButtons">'+(phase===1?button('Back','phase(0)','subtle'):'')+button(phase===0?'Show me an example':'Try a question','phase('+(phase+1)+')','cta')+'</div>'
    }else{
      if(last&&!reviewing)body+='<small class="say">Use what you learned in this unit.</small>';
      body+='<h2 class="say">'+lesson.q+'</h2>';
      if(correct){
        let remaining=u.lessons.findIndex((x,k)=>!done(i*7+k));
        let next=last&&remaining>=0?i*7+remaining:at+1;
        body+='<div class="correctBox say"><b>✓ '+(count(i)===7?'Unit complete!':'That’s right!')+'</b><p>'+lesson.choices[0]+'</p>'+lesson.why+'</div>';
        body+=reviewing?button('Back to course','map()','cta'):next>=all.length?button('See my progress','map()','cta'):link(next,(next<=at?'Finish this unit · ':last?'Next unit · ':'Next · ')+all[next].title,'cta');
      }else{
        body+='<div class="quiz">'+order.map(j=>button(esc(lesson.choices[j]),'answer('+j+')','say '+(wrong===j?'mistake':''))).join('')+'</div>';
        if(wrong>=0)body+='<div class="reflect say" role="status"><b>Try again</b><p>'+lesson.why+'</p></div>';
        if(!last)body+=button('Review the example','phase(1)','subtle');
        else body+=link(i*7,'Revisit the unit','subtle')
      }
    }
    if(correct)body+=btn('Extra practice','drills.start('+i+')','','subtle');
    let help='<details class="extraHelp"><summary>Need a starting point?</summary><p>'+u.goal+'</p>'+(at>0?link(at-1,'Earlier · '+all[at-1].title,'subtle'):'')+button('Science dictionary','dictionary()','subtle')+references()+'</details>';
    shell('<div class="lessonPage">'+top+header+tabs+'<div class="lessonGrid '+(phase===2?'testing':'')+'"><article class="reading">'+body+'</article>'+(phase<2?'<section id="model" aria-label="Interactive unit model"></section>':'')+'</div>'+help+'</div>');
    if(phase<2){
      const related=[[0,1,5],[1,4,5],[0,1,2,3,4,5],[0,1,2,3,4,5],[0,1,2,3,4],[2,3,4],[0,1],[0,1,2,4,5],[4,5],[2,4,5],[4,5],[3,4],[0,1,2,3],[1,5],[2,3,5],[0,1,2,3],[0,1,2,3,4],[2,3,4,5]][i].includes(at%7);
      if(related)chemModels.mount(u.model,at%7);
      else {
        $('model').innerHTML='<b class="kicker">RECALL CARD</b><h3>'+lesson.card.term+'</h3><p>Can you explain this in your own words?</p><details class="flash"><summary>Reveal meaning</summary><p>'+lesson.card.definition+'</p></details>'+button('Explore the unit model','showModel()','wide')
      }
    }
  }
  function answer(j){
    if(correct)return;
    const id=all[at].id;
    progress.tries[id]=(progress.tries[id]||0)+1;
    if(j===0){
      correct=true;
      if(!done(at)){progress.passed[id]=true;person.xp+=10}
      if(reviewing&&wrong===-1)progress.review=progress.review.filter(k=>k!==at);
      if(!reviewing){let start=at-at%7;let missed=all.slice(start,start+7).findIndex((l,k)=>!done(start+k));progress.cursor=at%7===6&&missed>=0?start+missed:Math.min(at+1,all.length-1);progress.phase=0}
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
  return {init,map,open,review,read,showModel:()=>chemModels.mount(chemistryUnits[Math.floor(at/7)].model,at%7),phase:p=>{phase=p;display()},answer,rover,free,dictionary:()=>dictionary()}
})();
