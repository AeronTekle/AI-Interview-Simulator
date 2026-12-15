// Exercise the real event handlers with a small DOM double and no network traffic.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8');
const item=()=>({value:'',options:[{}],children:[],append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},click(){},focus(){},scrollIntoView(){},setAttribute(){},showModal(){this.open=true},close(){this.open=false}});
const html=read('index.html'),ui=Object.fromEntries([...html.matchAll(/id="(.*?)"/g)].map(m=>[m[1],item()]));
const result={strengths:'credit',gaps:'omission',corrections:'actual error',review:'exercise'};
const document={getElementById:id=>ui[id],createElement:item,createElementNS:item,querySelectorAll:()=>[item(),item()]};
let requests=[],fail=true,localCalls=0,cleanup=0,download;
const context=vm.createContext({document,window:{},AbortSignal,Blob,URL:{createObjectURL(b){download=b;return 'blob:test'}},setTimeout(){},
  fetch:async(url,params)=>{
    requests.push({url,params});
    if(fail)return {ok:false,status:429};
    return {ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify(result)}]}}]})};
  }});
const run=code=>vm.runInContext(code,context);
run(read('app.js'));
const submit=()=>ui.answerForm.onsubmit({preventDefault(){}});
(async()=>{
  ui.answer.value='  ';await submit();assert.equal(run('answers.length'),0);
  ui.answer.value='first answer';await submit();
  assert.equal(requests.length,0);assert.equal(run('transcript()'),'');assert.equal(ui.step.textContent,'Question 2 of 2');
  ui.answer.value='second answer';await submit();assert.ok(ui.config.open);assert.equal(requests.length,0);
  ui.key.value='test-only-placeholder';ui.mode.value='cloud';ui.apply.onclick();
  await submit();assert.match(ui.status.textContent,/quota/);assert.equal(ui.answer.value,'second answer');assert.equal(run('answers.length'),1);
  fail=false;await Promise.all([submit(),submit()]);assert.equal(requests.length,2);
  assert.match(requests[1].url,/^https:\/\/generativelanguage.googleapis.com\//);
  assert.ok(!requests[1].params.body.includes(ui.key.value));
  assert.match(requests[1].params.body,/first answer.*second answer/);
  assert.equal(ui.review.hidden,false);assert.equal(ui.summary.children.length,8);
  ui.download.onclick();const t=await download.text();
  assert.ok(!t.includes(ui.key.value));assert.ok(t.indexOf('first answer')<t.indexOf('second answer'));
  assert.ok(t.includes('Answer guide')&&t.includes('actual error')&&t.includes('What to review'));
  context.window.LanguageModel={availability:async()=>'available',create:async()=>({
    prompt:async(input,opts)=>{assert.equal(opts.responseConstraint.required.length,4);localCalls++;return JSON.stringify(result)},
    destroy(){cleanup++}})};
  await run('detect()');ui.mode.value='device';ui.apply.onclick();assert.equal(ui.key.value,'');
  for(let i=1;i<=6;i++){
    ui.restart.onclick();assert.equal(run('transcript()'),'');
    ui.answer.value='one';await submit();assert.equal(localCalls,i-1);assert.equal(ui.review.hidden,true);
    ui.answer.value='two';await submit();assert.equal(localCalls,i);assert.equal(cleanup,i);
    assert.match(run('transcript()'),/Chrome Prompt API/);
  }
  assert.equal(requests.length,2);
  console.log('Six pairs, two API adapters, delayed feedback, no key in export, blank input, quota recovery, double click, reset and download passed with mock responses.');
})().catch(err=>{console.error(err);process.exitCode=1});
