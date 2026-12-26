// Exercise the real event handlers with a small DOM double and no network traffic.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8');
const item=()=>({value:'',options:[{}],children:[],append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},click(){},focus(){},scrollIntoView(){},setAttribute(){},showModal(){this.open=true},close(){this.open=false}});
const html=read('index.html'),ui=Object.fromEntries([...html.matchAll(/id="(.*?)"/g)].map(m=>[m[1],item()]));
const result={strengths:'credit',gaps:'omission',corrections:'actual error',review:'exercise',comparison:'candidate answer',example:'stronger answer'};
const document={getElementById:id=>ui[id],createElement:item,createElementNS:item,querySelectorAll:()=>[item(),item()]};
let requests=[],fail=false,localCalls=0,cleanup=0,download;
const q1={question:'What is a context window?',point:'I04-1'};
const q2={question:'How would you test the claim that a larger context window guarantees accuracy?',point:'I04-3'};
const context=vm.createContext({document,window:{},AbortSignal,Blob,URL:{createObjectURL(b){download=b;return 'blob:test'}},setTimeout(){},
  fetch:async(url,params)=>{
    assert.equal(url,'https://first-round-feedback-at.atleks.chatgpt.site/practice');
    assert.equal(Object.keys(params.headers).length,1);
    const input=JSON.parse(params.body);requests.push(input);
    if(fail)return {ok:false,status:429};
    return {ok:true,text:async()=>JSON.stringify([q1,q2,result][input.answers.length])};
  }});
const run=code=>vm.runInContext(code,context);
for(const file of ['course.js','interview.js','revision.js','app.js'])run(read(file));
const show=(point,question,later)=>run(`visibleQuestion(${JSON.stringify({point,question})},${later})`).question;
// Question 1 uses the complete case. A follow-up keeps the adaptive wording and gains the missing figures.
assert.equal(show('I09-7','What was retrieval success?',false),run("sections.get('I09-7').ask"));
const adaptive=show('I09-7','You said retrieval guarantees accuracy. What do these RAG results show?',true);
assert.match(adaptive,/50 questions.*40 times.*32 of those 40/);
assert.match(adaptive,/You said retrieval guarantees accuracy/);
assert.equal(show('I09-7','If 99 of 100 answers failed, what would you check?',true),run("sections.get('I09-7').ask"));
assert.equal(show('I08-4','Why does vector search help?',true),'Why does vector search help?');
assert.equal(run("Object.keys(caseFacts).length"),8);
assert.equal(run("Object.entries(caseFacts).every(([k,f])=>sections.has(k)&&!f.includes('?')&&[...figures(sections.get(k).ask)].every(n=>figures(f).has(n)))"),true);
assert.equal(run("readable('Review note I09-6 now.')"),'Review note “A RAG answer is wrong. What should you check first?” now.');
assert.match(run("sections.get('A1-5').answer"),/Sycophancy.*Verbosity.*Over-caution/);
assert.match(run("sections.get('I01-3').answer"),/Data, architecture and training/);
assert.match(run("sections.get('I20-5').answer"),/75%.*96%/);
assert.match(run("sections.get('I24-4').answer"),/Needs, capabilities, integration and skills/);
const submit=()=>ui.answerForm.onsubmit({preventDefault(){}});
(async()=>{
  assert.equal(requests.length,0);
  assert.equal(run('Interview.bank.length'),31);
  run(`
    for(const id of Interview.bank){
      const task={topic:id,questions:[],answers:[]};
      for(let n=0;n<2;n++){
        const job=Interview.build(task);
        const point=job.schema.properties.point.enum[0];
        const q=Interview.parse(task,{point,question:(n?'How would a finance team use ':'What is meant by ')+courseCards[id].terms[0]+'?'});
        if(!Interview.source(id,q,n).url.startsWith('https://'))throw Error('Missing source');
        task.questions.push(q);task.answers.push('test');
      }
      if(Interview.build(task).context.history.length!==2)throw Error('History missing');
    }
  `);
  assert.equal(run('sections.size'),284);ui.topic.value='I04';ui.topic.onchange();ui.focus.value='I04-1';await Promise.all([ui.start.onclick(),ui.start.onclick()]);
  assert.equal(requests.length,1);assert.equal(requests[0].focus,'I04-1');assert.equal(ui.question.textContent,q1.question);
  assert.throws(()=>run("Interview.parse({topic:'I04',answers:[],questions:[]},{point:'I04-1',question:'Which planet has rings?'})"));
  assert.throws(()=>run("Interview.parse({topic:'I04',answers:[],questions:[]},{point:'I02-1',question:'How big is a context window?'})"));
  assert.throws(()=>run("Interview.parse({topic:'I04',answers:[],questions:[]},{point:'I04-1',question:'What is a context window? Why?'})"));
  ui.answer.value='  ';await submit();assert.equal(requests.length,1);
  ui.answer.value='A larger window guarantees accuracy.';fail=true;await submit();
  assert.match(ui.status.textContent,/quota/);assert.equal(ui.answer.value,'A larger window guarantees accuracy.');
  fail=false;await Promise.all([submit(),submit()]);assert.equal(requests.length,3);
  assert.deepEqual(requests[2].questions,[q1]);assert.deepEqual(requests[2].answers,['A larger window guarantees accuracy.']);
  assert.equal(ui.question.textContent,q2.question);assert.equal(run('transcript()'),'');
  assert.equal(ui.summary.children.length,0);assert.equal(ui.answer.value,'');
  ui.answer.value='second answer';await submit();
  assert.deepEqual(requests[3].questions,[q1,q2]);assert.equal(ui.summary.children.length,8);
  assert.equal(ui.review.hidden,false);assert.equal(ui.key,undefined);
  ui.download.onclick();const t=await download.text();
  for(const s of [q1.question,q2.question,'actual error','second answer','What to review','https://www.youtube.com/watch?v=-QVoIxEpFkM','10:10'])assert.ok(t.includes(s));
  assert.equal(ui.source.children.length,3);assert.equal(ui.reference.children.length,2);
  ui.restart.onclick();assert.equal(run('transcript()'),'');
  context.window.LanguageModel={availability:async()=>'available',create:async()=>({
    prompt:async(input,opts)=>{const job=JSON.parse(input);assert.ok(opts.responseConstraint.required.length>=2);
      localCalls++;return JSON.stringify([q1,q2,result][job.history.length])},
    destroy(){cleanup++}})};
  await run('detect()');ui.mode.value='device';ui.apply.onclick();
  await ui.start.onclick();ui.answer.value='one';await submit();ui.answer.value='two';await submit();
  assert.equal(localCalls,3);assert.equal(cleanup,3);assert.equal(requests.length,4);
  assert.match(run('transcript()'),/Chrome Prompt API/);
  console.log('PASS: 31 topics, source validation, two separate questions, adaptive input, no early grading, quota recovery, two model modes and transcript.');
})().catch(err=>{console.error(err);process.exitCode=1});
