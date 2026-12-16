'use strict';
const $=id=>document.getElementById(id);
function el(tag,text='',cls=''){const e=document.createElement(tag);e.textContent=text;e.className=cls;return e}
function button(text,fn,cls){const b=el('button',text,cls);b.onclick=fn;return b}
function link(text,url,out=false){const a=el('a',text);a.href=url;if(out){a.target='_blank';a.rel='noopener noreferrer'}return a}
const author=id=>id==='K'?'Andrej Karpathy':id.startsWith('I')?'IBM Technology':'Anthropic Academy';
const all=Object.entries(revision).flatMap(([id,c])=>c.qs.map(([ask,answer],i)=>({id,code:id+'-'+(i+1),n:i+1,ask,answer})));
const key='firstRound.revision.1',labels={know:'Confident',again:'Review again'};
let marks={},selected='I01',subset=[],deck=[],pos=0,clock=null;
try{const data=JSON.parse(localStorage.getItem(key)||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))marks=data}catch{$('storage').hidden=false}
function readout(){
  const n=all.filter(q=>marks[q.code]==='know').length;
  $('meter').value=n;$('known').textContent=n+' of '+all.length;
}
function save(q,v){
  if(v)marks[q.code]=v;else delete marks[q.code];
  try{localStorage.setItem(key,JSON.stringify(marks))}catch{$('storage').hidden=false}
  readout();
}
function filter(){
  const terms=$('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  subset=all.filter(q=>{
    const c=courseCards[q.id],status=marks[q.code]||'new';
    if(!q.id.startsWith($('group').value)||$('filter').value&&status!==$('filter').value)return false;
    const s=[author(q.id),c.title,revision[q.id].title,...c.terms,q.ask,q.answer].join(' ').toLowerCase();
    return terms.every(t=>t.length<=3?s.split(/[^a-z0-9]+/).includes(t):s.includes(t));
  });
  const ids=[...new Set(subset.map(q=>q.id))];
  if(!ids.includes(selected))selected=ids[0];
  $('stats').textContent=ids.length+(ids.length===1?' topic':' topics')+' · '+subset.length+(subset.length===1?' question':' questions');
  $('shuffle').disabled=!subset.length;
  return ids;
}
function hash(value){try{history.replaceState(null,'','#'+value)}catch{}}
function list(ids){
  const scroll=$('list').scrollTop;$('list').replaceChildren();
  for(const id of ids){
    const c=revision[id],n=subset.filter(q=>q.id===id).length;
    const b=button(c.title,()=>{selected=id;hash(id);render();$('reader').scrollIntoView({block:'start'})});
    b.setAttribute('aria-current',String(id===selected));
    b.append(el('small',author(id)+' · '+n+(n===1?' question':' questions')));
    $('list').append(b);
  }
  $('list').scrollTop=scroll;
}
const caption=q=>'Question '+q.n+(labels[marks[q.code]]?' · '+labels[marks[q.code]]:'');
function options(q,small){
  const row=el('div','','row');
  for(const [v,title] of Object.entries(labels)){
    const b=button(title,()=>{
      save(q,marks[q.code]===v?'':v);
      if($('filter').value){render();return}
      small.textContent=caption(q);row.replaceWith(options(q,small));
    });
    b.setAttribute('aria-pressed',String(marks[q.code]===v));row.append(b);
  }
  row.append(link('Interview on this section','index.html#'+q.code));
  return row;
}
function render(openCode){
  list(filter());readout();
  const r=$('reader');r.replaceChildren();
  if(!selected){r.append(el('h2','No matching passages'),el('p','Clear the filters or try a shorter search.'));return}
  const c=courseCards[selected],qs=subset.filter(q=>q.id===selected);
  r.append(el('span',author(selected)+' · '+c.time,'kicker'),el('h2',revision[selected].title),el('p',c.notes));
  const actions=el('div','','row');
  actions.append(button('Practise this topic',()=>start(qs),'primary'));
  if(selected.startsWith('A'))actions.append(link('Course outline',c.source,true));
  else actions.append(link('Full video',c.source.split('&t=')[0],true),link('Topic excerpt · '+c.time,c.source,true));
  r.append(actions);
  if(c.check){const trap=el('div','','trap');trap.append(el('strong','Watch out for this'),el('p',c.check));r.append(trap)}
  const row=el('div','','head');
  const expand=button('Show all answers',()=>{
    const items=[...r.querySelectorAll('details')],open=items.some(e=>!e.open);
    items.forEach(item=>item.open=open);expand.textContent=open?'Hide all answers':'Show all answers';
  });
  row.append(el('strong','Answer aloud, then check'),expand);r.append(row);
  for(const q of qs){
    const d=el('details');d.id=q.code;d.open=q.code===openCode;
    const s=el('summary'),small=el('small',caption(q));s.append(small,el('span',q.ask));
    d.append(s,el('p',q.answer),options(q,small));r.append(d);
    if(d.open)d.scrollIntoView({block:'center'});
  }
}
function stop(){clearInterval(clock);clock=null;$('clock').textContent='Start 45s timer'}
$('clock').onclick=()=>{
  if(clock!==null){stop();$('time').textContent='0:45';return}
  const deadline=Date.now()+45000;$('time').textContent='0:45';$('clock').textContent='Reset timer';
  clock=setInterval(()=>{const n=Math.max(0,Math.ceil((deadline-Date.now())/1000));$('time').textContent='0:'+String(n).padStart(2,'0');if(!n){stop();$('time').textContent='Time to wrap up'}},250);
};
function show(){
  stop();$('time').textContent='0:45';$('solution').hidden=true;$('reveal').hidden=false;$('clockrow').hidden=false;
  const q=deck[pos];$('counter').textContent='Quick practice · '+(pos+1)+' of '+deck.length;
  $('subject').textContent=revision[q.id].title;$('prompt').textContent=q.ask;
  $('prompt').focus({preventScroll:true});$('quiz').scrollIntoView({block:'start'});
}
function start(items){
  if(!items.length)return;
  deck=[...items];pos=0;
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  $('desk').hidden=true;$('quiz').hidden=false;
  $('tip').textContent='Aim for 40–50 seconds. Explain the idea, apply it and mention one limitation.';show();
}
function next(value){
  save(deck[pos],value);pos++;
  if(pos<deck.length){show();return}
  $('clockrow').hidden=true;$('solution').hidden=true;$('reveal').hidden=true;
  $('subject').textContent='Round complete';$('prompt').textContent='You practised '+deck.length+(deck.length===1?' question.':' questions.');
  $('tip').textContent=deck.filter(q=>marks[q.code]==='again').length+' marked for review. Choose “Review again” in the progress filter to revisit them.';
  $('leave').focus();
}
$('leave').onclick=()=>{
  stop();$('desk').hidden=false;$('quiz').hidden=true;render();$('reader').scrollIntoView({block:'start'});
};
$('reveal').onclick=()=>{
  stop();const q=deck[pos];$('clockrow').hidden=true;$('reveal').hidden=true;$('solution').hidden=false;
  $('worked').textContent=q.answer;
  $('origin').replaceChildren(link('Open source',courseCards[q.id].source.split('&t=')[0],true),link('Interview on this section','index.html#'+q.code));
  $('again').focus({preventScroll:true});
};
$('again').onclick=()=>next('again');$('know').onclick=()=>next('know');
$('shuffle').onclick=()=>start(subset);
function change(){hash('');render()}
$('search').oninput=change;$('group').onchange=change;$('filter').onchange=change;
$('reset').onclick=()=>{for(const id of ['search','filter','group'])$(id).value='';change()};
const code=location.hash.slice(1),initial=all.find(q=>q.code===code);
if(initial)selected=initial.id;else if(Object.keys(revision).includes(code))selected=code;
render(initial?.code);
const sel=$('list').querySelector('[aria-current=true]');
if(sel)$('list').scrollTop=Math.max(0,sel.offsetTop-$('list').offsetTop-80);
