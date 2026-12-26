'use strict';
const $=id=>document.getElementById(id);
const api='https://first-round-feedback-at.atleks.chatgpt.site/interview';
const language={expectedInputs:[{type:'text',languages:['en']}],expectedOutputs:[{type:'text',languages:['en']}]};
const modelName=mode=>mode==='cloud'?'Gemini 3.1 Flash-Lite API':'Chrome Prompt API (on-device)';
const modelLog=[];
let engine='cloud',available='unavailable',busy=false,report=null,lastTopic='',session=null;
const el=(tag,txt)=>{const e=document.createElement(tag);e.textContent=txt;return e};
function status(s='',error=false){$('status').textContent=s;$('status').hidden=!s;$('status').className=error?'error':''}
function count(){
  $('count').textContent=$('answer').value.length+' / 2,000';
  $('submit').disabled=busy||!$('answer').value.trim();
}
function lock(on){
  busy=on;
  for(const id of ['start','topic','settings','answer','focus'])$(id).disabled=on;
  if(session?.focus)$('settings').disabled=true;
  count();
}
function choose(){
  const pool=Interview.bank.filter(id=>id!==lastTopic);
  return $('topic').value||pool[Math.floor(Math.random()*pool.length)];
}
for(const [prefix,title] of [['K','Andrej Karpathy'],['A','Anthropic Academy'],['I','IBM Technology']]){
  const group=el('optgroup','');group.label=title;
  for(const id of Interview.bank.filter(k=>k.startsWith(prefix))){
    const c=courseCards[id],option=el('option',c.title.replace('AI Capabilities and Limitations · ',''));
    option.value=id;group.append(option);
  }
  $('topic').append(group);
}
const sections=new Map(Object.entries(revision).flatMap(([id,c])=>c.qs.map(([ask,answer],i)=>[id+'-'+(i+1),{id,ask,answer}])));
function focusList(){
  const topic=$('topic').value;
  $('focusBox').hidden=!topic||engine!=='cloud';
  const any=el('option','Any section');any.value='';
  $('focus').replaceChildren(any);
  if(topic)revision[topic].qs.forEach(([ask],i)=>{
    const option=el('option',(i+1)+'. '+ask);
    option.value=topic+'-'+(i+1);$('focus').append(option);
  });
  $('focus').value='';
}
$('topic').onchange=focusList;
const initial=window.location?.hash?.slice(1);
if(sections.has(initial))$('topic').value=sections.get(initial).id;
focusList();
if(sections.has(initial))$('focus').value=initial;
function indicator(){
  $('focusBox').hidden=!$('topic').value||engine!=='cloud';
  $('overview').textContent=engine==='cloud'?'Get feedback and course links after your second answer.':'On-device interviews use the topic overview. Section selection is available with Gemini.';
  $('engine').textContent=modelName(engine);
  $('privacy').textContent=engine==='cloud'?'Gemini receives your answers. Use fictional details.':'Answers stay in this browser.';
  $('notice').hidden=engine!=='cloud';
  $('notice').textContent=session?.answers.length?'Both answers go to Gemini for feedback.':'Gemini uses this answer to write your follow-up.';
}
function settingsText(){
  const local=$('mode').value==='device';
  $('device').hidden=!local;$('cloud').hidden=local;
  $('device').textContent=available==='available'?'Ready on this device. Your answers stay in Chrome.':
    available==='unavailable'?'On-device AI is unavailable here.':'Chrome needs to download a model on first use.';
}
async function detect(){
  try{if(window.LanguageModel)available=await window.LanguageModel.availability(language)}catch{}
  $('mode').options[0].disabled=available==='unavailable';
  if(window.location?.protocol==='file:'&&available!=='unavailable')engine='device';
  indicator();
}
// Eight sections need exact figures. The facts are shown with the question so that
// the candidate, the model and the saved transcript all use the same numbers.
const caseFacts={
  'I04-4':'A 16,000-token context window must hold 2,500 tokens of instructions and chat, 1,500 of tool output and 2,000 for the reply.',
  'I06-2':'A refund requires an order under 30 whole days old and an item that was not a final sale.',
  'I09-7':'In 50 questions, a RAG system retrieved the correct clause 40 times and used it correctly in 32 of those 40 cases.',
  'I17-5':'A reasoning model costs €0.20 extra per case and reduces error probability by two percentage points. Each error costs €30.',
  'I20-4':'Among 1,000 transactions, 10 are fraudulent. A model labels every transaction legitimate and reaches 99% accuracy.',
  'I20-5':'Of 1,000 transactions, 20 are fraudulent. A model flags 50 and catches 15 frauds.',
  'I20-7':'Model A scores 90% and model B scores 70% on the same accuracy benchmark.',
  'I24-3':'A tool saves two minutes per invoice across 3,000 invoices a month. Checking takes 40 hours per month. Time costs €25 per hour.'
};
const figures=s=>new Set(s.match(/\d[\d.,]*\d|\d/g)||[]);
function visibleQuestion(q,followUp=false){
  const facts=caseFacts[q.point];
  if(!facts)return q;
  const complete={point:q.point,question:sections.get(q.point).ask};
  if(!followUp)return complete;
  // Keep the adaptive follow-up. Use the standard case only if its figures conflict.
  const known=figures(facts),used=figures(q.question);
  if([...used].some(n=>!known.has(n)))return complete;
  if([...known].every(n=>used.has(n)))return q;
  const question=facts+' '+q.question;
  return question.length>420?complete:{point:q.point,question};
}
// Section codes mean nothing to a reader. Show the question they refer to.
function readable(text){
  return text.replace(/\b(?:K|A[1-6]|I\d\d)-\d+\b/g,code=>sections.has(code)?'“'+sections.get(code).ask+'”':code);
}
async function request(input){
  const job=input.focus?null:Interview.build(input);
  let raw;
  if(engine==='device'){
    const local=await window.LanguageModel.create({...language,initialPrompts:[{role:'system',content:job.system}],
      monitor:m=>m.addEventListener('downloadprogress',e=>status('Preparing the local model · '+Math.round(e.loaded*100)+'%'))});
    try{
      available='available';
      raw=await local.prompt(JSON.stringify(job.context),{responseConstraint:job.schema,signal:AbortSignal.timeout(90000)});
    }finally{local.destroy()}
  }else{
    if(window.location?.protocol==='file:')throw Error('offline');
    const r=await fetch(input.focus?api.replace('/interview','/practice'):api,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
      signal:AbortSignal.timeout(60000),headers:{'Content-Type':'application/json'},body:JSON.stringify(input)});
    if(!r.ok)throw Error(String(r.status));
    raw=await r.text();
    if(input.focus){
      const o=JSON.parse(raw);
      if(input.answers.length===2){
        if(![...Object.keys(Interview.labels),'example','comparison'].every(k=>typeof o?.[k]==='string'&&o[k].trim()))throw Error('format');
        return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='string'?readable(v):v]));
      }
      const c=sections.get(o?.point);
      if(!c||typeof o.question!=='string'||!/^[^?]+\?$/.test(o.question)||
         (!input.answers.length&&o.point!==input.focus)||
         (input.answers.length&&(input.questions[0].point===o.point||![input.topic,courseCards[input.topic].related].includes(c.id))))throw Error('format');
      return visibleQuestion({question:o.question,point:o.point},input.answers.length===1);
    }
  }
  return Interview.parse(input,JSON.parse(raw));
}
function showQuestion(){
  const i=session.answers.length;
  $('intro').hidden=true;$('progress').hidden=false;$('answerForm').hidden=false;
  $('step').textContent='Question '+(i+1)+' of 2';$('bar').className=i?'filled':'';
  $('question').textContent=session.questions[i].question;$('answer').value='';
  $('submit').textContent=i?'Get feedback':'Next question';
  indicator();count();$('question').focus();
}
function sources(){
  return session.questions.map((q,i)=>{
    if(!session.focus)return Interview.source(session.topic,q,i);
    const c=sections.get(q.point),topic=courseCards[c.id];
    return {name:topic.title+' · Topic reference ('+topic.time+')',text:c.ask+' '+c.answer,url:topic.source,code:q.point};
  });
}
function showReview(){
  $('answerForm').hidden=true;$('review').hidden=false;$('step').textContent='Interview complete';
  for(const id of ['summary','history','reference','source'])$(id).replaceChildren();
  for(const [key,label] of Object.entries(Interview.labels))$('summary').append(el('h3',label),el('p',report[key]));
  $('workedReview').hidden=!session.focus;
  $('example').textContent=report.example||'';$('comparison').textContent=report.comparison||'';
  $('source').append(el('h3','Course materials'));
  sources().forEach((ref,i)=>{
    const label='Q'+(i+1),link=el('a',ref.name),row=el('p',label+' · ');
    link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';row.append(link);
    if(ref.code){
      const a=el('a','Study this section');a.href='study.html#'+ref.code;a.target='_blank';a.rel='noopener';
      row.append(el('br',''),a);
    }
    $('source').append(row);
    $('reference').append(el('p',label+' · '+ref.text));
    $('history').append(el('h3',session.questions[i].question),el('p',session.answers[i]));
  });
  $('resultTitle').focus();$('resultTitle').scrollIntoView({block:'center'});
}
async function advance(answer){
  if(busy||report)return;
  const starting=!session;
  if(!starting&&!answer?.trim())return;
  const input=starting?{topic:choose(),questions:[],answers:[]}:
    {...session,answers:[...session.answers,answer.trim()]};
  if(starting&&engine==='cloud'){
    const n=revision[input.topic].qs.length;
    input.focus=$('focus').value||input.topic+'-'+(1+Math.floor(Math.random()*n));
  }
  const i=input.answers.length;
  lock(true);status(['Preparing a question from the course notes…','Writing a follow-up based on your answer…','Reviewing both answers…'][i]);
  try{
    const result=await request(input);
    status();modelLog.push(modelName(engine));session=input;
    if(i===2){report=result;showReview()}
    else{session.questions.push(result);lastTopic=session.topic;showQuestion()}
  }catch(e){
    const alt=engine==='cloud'&&!session?.focus&&available!=='unavailable'?' You can switch to on-device AI in settings.':'';
    const reason=e.message==='offline'?'Use the live website for Gemini feedback.':
      e.message==='429'?'The shared Gemini quota has been reached. Try again later.':
      e.message==='format'||e.message==='502'?'The response could not be verified against the course notes. Please retry.':
      'The interview could not continue. Please retry.';
    status(reason+(starting?'':' Your answers are still here.')+alt,true);
  }finally{lock(false)}
}
function transcript(){
  if(!report)return '';
  const refs=sources();
  return ['AI job interview','Website · Junior business analyst',
    'Interviewer (Q1, Q2) and reviewer\n'+modelLog.join(' / '),
    ...session.questions.map((q,i)=>'Question '+(i+1)+'\n'+q.question+'\n\nCandidate\n'+session.answers[i]),
    'Feedback',...Object.entries(Interview.labels).map(([k,l])=>l+'\n'+report[k]),
    ...(report.example?['Example answer',report.example,'Assessment by question',report.comparison]:[]),
    'Course materials',...refs.map((r,i)=>'Q'+(i+1)+' · '+r.name+'\n'+r.url+'\n'+r.text)].join('\n\n');
}
$('apply').onclick=()=>{engine=$('mode').value;indicator();$('config').close();status()};
$('settings').onclick=()=>{$('mode').value=engine;settingsText();$('config').showModal()};
$('close').onclick=()=>$('config').close();$('mode').onchange=settingsText;
$('start').onclick=()=>advance();
$('answer').oninput=count;
$('answerForm').onsubmit=e=>{e.preventDefault();if(session)return advance($('answer').value)};
$('restart').onclick=()=>{
  session=null;report=null;modelLog.length=0;$('answer').value='';
  $('review').hidden=true;$('progress').hidden=true;$('intro').hidden=false;
  for(const id of ['summary','reference','history','source','question'])$(id).replaceChildren();
  document.querySelectorAll('details').forEach(item=>item.open=false);
  lock(false);status();indicator();$('start').focus();
};
$('download').onclick=()=>{
  const url=URL.createObjectURL(new Blob([transcript()],{type:'text/plain;charset=utf-8'}));
  const a=el('a','Download');a.download='Website-Interview-'+new Date().toISOString().replace(/[:.]/g,'-')+'.txt';a.href=url;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
};
for(let i=0;i<36;i++){
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d','M -8 '+(135+i*2.7)+' C 118 '+(173-i*4.5)+' 143 '+(22+i*6.2)+' 232 '+(75+i*2.5)+' S 332 '+(235-i*7.5)+' 420 '+(55-i*3.2));
  p.setAttribute('stroke',i%5?'#84dca9':'#cdfca6');p.setAttribute('stroke-width','.95');
  p.setAttribute('opacity',.38+i*.013);p.setAttribute('fill','none');$('wave').append(p);
}
detect();
