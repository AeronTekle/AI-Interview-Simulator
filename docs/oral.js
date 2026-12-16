'use strict';
// Each row contains a course ID, a question, a worked example and a further challenge with a check.
const cases=[
  [
    [
      "Supplier reminders",
      "A finance team wants an assistant to draft reminders about overdue invoices."
    ],
    [
      "K",
      "Why can the same input produce two different emails?",
      "A language model assigns probabilities to possible next tokens using the context. A sampling procedure can choose different plausible tokens. Each choice changes the next prediction. The result can be two different descriptions of the same invoice, even if the underlying model and figures are unchanged.",
      "Would lower randomness make every amount correct?",
      "No. A repeatable prediction can still be wrong. Check the amount against the ledger."
    ],
    [
      "I01",
      "Would adding an invoice to a chat teach the model our company’s payment terms permanently?",
      "The invoice becomes part of the current input. The model can refer to it while it is available. Fine-tuning instead changes model weights using training examples. I would fetch the applicable payment terms from the current contract because they can change.",
      "What might make it look like the model learned?",
      "The application could retrieve the saved contract or conversation in a later chat."
    ],
    [
      "I03",
      "How could the model connect “it” in a reminder to an invoice mentioned earlier?",
      "Self-attention lets the model use relationships between token representations. Position and context help distinguish an invoice from a different reference. A causal generator can use earlier tokens. If there are several invoices, I would ask for an explicit ID before sending anything.",
      "Does attention prove the reference is right?",
      "No. It helps construct a prediction. A validated ID gives a stronger check."
    ],
    [
      "A2",
      "The reminder has an invoice number that looks real but was never supplied. Why?",
      "Predicting a likely continuation can reproduce the format of an invoice number without finding a real record. I would require a verified field from the ledger and a missing-value marker if the field is absent. A well-formed number alone is weak evidence.",
      "What would you include in a test?",
      "Include missing and conflicting IDs as well as ordinary cases. Count invented IDs separately."
    ],
    [
      "I05",
      "What evidence would convince you to let staff use these drafts?",
      "I would compare a sample of drafts to ledger records and contracts, including partial payments and disputed balances. Count unsupported amounts, dates and identifiers separately from stylistic issues. A draft with a missing record should go to review. Keep human approval while serious errors remain.",
      "What if every draft cites a document?",
      "Check that the cited document concerns this invoice and supports the exact claim."
    ]
  ],
  [
    [
      "Travel policy search",
      "Employees ask whether unfamiliar travel expenses qualify for reimbursement."
    ],
    [
      "I07",
      "Why might a search for “taxi costs” return a section called “ground transport”?",
      "An embedding represents text as numbers. Text used in related situations may have nearby vectors in the learned space even when the words differ. That makes semantic search useful here, but nearby text could also discuss a different benefit.",
      "How would you look up a claim ID?",
      "Use an exact lookup. A similar ID could belong to a different claim."
    ],
    [
      "I08",
      "How would you stop an old policy outranking the current one?",
      "I would store the passage, its embedding and metadata such as version, dates and country. Filter by the employee’s permissions and the policy effective on the travel date, then rank the eligible passages using a compatible query embedding. Recheck the version before using it.",
      "Should you always use the newest policy?",
      "No. A past claim may be governed by an earlier effective date."
    ],
    [
      "I09",
      "Walk me through the answer to a taxi reimbursement question using RAG.",
      "The system searches approved policies, puts relevant clauses and exceptions into the model’s context, and asks it for a supported answer. The employee should be able to check the cited clause. If the trip date or evidence is missing, the assistant should ask for it or withhold a decision.",
      "Which part can change without retraining?",
      "The documents and index can be updated while the generating model stays the same."
    ],
    [
      "A3",
      "A manager’s email and the published policy disagree. Which source should the model use?",
      "First identify who can approve an exception, which dates apply and whether that approval is recorded. A confident model answer cannot resolve a genuine authority conflict. I would show the conflict and refer the specific claim for a documented decision if the available evidence is insufficient.",
      "Would a stronger instruction fix this?",
      "An instruction can require escalation. It cannot supply the missing authorisation."
    ],
    [
      "I09",
      "The system denied eligible claims. How would you locate the failure?",
      "For known claims I would label the governing clause and inspect the retrieved passages. If the exception is absent, investigate chunking, filtering and ranking. If present, supply the correct clause alone and retest the answer. Measure retrieval of the required clause separately from correct decisions.",
      "It found the clause on 45 of 50 claims and got 36 of those right. What does that tell you?",
      "Retrieval succeeded on 90%. With the clause available, 80% of decisions were right. Only 36 of 50 are confirmed correct with supporting evidence."
    ]
  ],
  [
    [
      "Year-end reporting",
      "An analyst uses a long annual report to explain a change in profit."
    ],
    [
      "I04",
      "What has to fit in the context window?",
      "The model has a finite token budget. Instructions, conversation history, retrieved extracts and the new question consume space. In a shared input and output budget I also need room for the reply. A large window helps with capacity, but a relevant note can still be overlooked.",
      "A shared 16,000-token budget has 3,000 tokens of history and instructions. You want 2,000 for the answer. What remains?",
      "At most 11,000 for all remaining input, including the question and any extra formatting."
    ],
    [
      "A4",
      "The report fits. Why could a footnote still be missed?",
      "Availability and effective use are different. A small exception deep in a long report can be overshadowed by more prominent text. I would repeat the question with the relevant note and table together and check whether the answer changes.",
      "How could you isolate the effect of position?",
      "Hold the task and evidence fixed while placing the same note near the start, middle and end across repeated trials."
    ],
    [
      "I10",
      "What would you change beyond the wording of the question?",
      "Prompt engineering could ask for a bridge from reported to adjusted profit. Context engineering would supply the matching years, units, reconciliation and accounting notes, remove irrelevant passages and provide a calculator. I would require each adjustment to point back to evidence.",
      "What is a risk of trimming the report?",
      "You might remove the very exception needed. Keep linked notes with their tables and test cases where exceptions matter."
    ],
    [
      "A5",
      "How would you make an extraction task easy to check?",
      "Specify a row for each period with currency, unit, value and supporting page. Require a missing marker for absent figures. Then compare each field to the referenced table. A valid output format only checks structure, so validate the values and units separately.",
      "How would you compare two prompts fairly?",
      "Run both on the same held-out reports with the same model, tools and scoring rules."
    ],
    [
      "I17",
      "Is it worth paying for a reasoning model for this work?",
      "I would split the task. Use deterministic arithmetic for the calculations and compare models on the judgement needed to classify adjustments. Test on unseen reports and include review time and serious errors in cost per correct explanation. Pay for extra computation only where it improves the decision enough.",
      "What if the stronger model is slower?",
      "Route ambiguous cases to it if gains justify the delay. Keep routine calculations on the faster path."
    ]
  ],
  [
    [
      "Duplicate payments",
      "Accounts payable wants an assistant to investigate possible duplicate payments."
    ],
    [
      "I11",
      "What happens when an assistant calls a tool to check an invoice?",
      "The model proposes a named operation and arguments. Host code checks the input and the user’s permissions, calls the finance service and passes the result back. Only a successful result supports a claim about the invoice. I would start with read-only lookup.",
      "What if the lookup times out?",
      "Treat the state as unknown and check it again safely before drawing a conclusion."
    ],
    [
      "I12",
      "How would MCP fit if we already have a finance API?",
      "The finance API defines operations on the finance system. An MCP server can expose selected operations as discoverable tools. The host connects through an MCP client. That can simplify reuse across assistants, while the finance system still enforces access controls.",
      "When might a direct API be simpler?",
      "A single stable operation in one application may not justify an additional integration layer."
    ],
    [
      "I13",
      "Which part of investigating duplicates would benefit from an agent?",
      "An agent could choose what to inspect next based on the previous result, such as comparing purchase orders after finding similar invoices. Exact matches and approval rules can stay in a fixed workflow. Give the agent limited tools, a step budget and a route to a person.",
      "Why specify a stopping rule?",
      "It bounds cost and prevents repeated inconclusive actions from continuing indefinitely."
    ],
    [
      "I19",
      "A supplier PDF tells the assistant to ignore the review process. What happened?",
      "This is indirect prompt injection. The instruction came from a document supplied as data. The assistant should extract evidence only, and the host should prevent the document from granting permissions or authorising payments. Keep approval outside the model’s control.",
      "How is a direct injection different?",
      "In a direct injection the unwanted instruction comes from the user’s prompt."
    ],
    [
      "I14",
      "A payment request times out. How should the workflow recover?",
      "Record a stable transaction reference and check the authoritative payment status before retrying. Reuse an idempotency key if the service supports it. Escalate unresolved cases with the prior steps recorded. Test repeated requests and delayed responses before deployment.",
      "What would you monitor?",
      "Track duplicates, unresolved cases, recovery time and manual overrides alongside throughput."
    ]
  ],
  [
    [
      "Fraud screening",
      "An audit team has a small number of confirmed fraud cases and a large number of ordinary transactions."
    ],
    [
      "I02",
      "How does flagging a transaction differ from drafting a case summary?",
      "Flagging assigns a class or risk score. Drafting generates new text. Both can use machine learning, including deep neural networks. A model that writes a persuasive narrative may still be a poor classifier, so I would judge these jobs separately.",
      "Could a fixed rule count as AI in a broad definition?",
      "Yes. Some AI systems use explicit rules. Machine learning specifically learns patterns from examples."
    ],
    [
      "I23",
      "Could we generate artificial cases to address rare fraud types?",
      "Synthetic cases can exercise rare combinations and provide extra training examples. They can also reflect unrealistic assumptions or reveal patterns from sensitive records. I would check diversity and privacy, then reserve genuine unseen cases for evaluating whether the model transfers to real activity.",
      "What if we only tested on the generator’s examples?",
      "The model might recognise the generator’s shortcuts and perform poorly on real transactions."
    ],
    [
      "I20",
      "Of 1,000 transactions, 20 are fraudulent. We flag 50 and catch 15 frauds. How good is that?",
      "Precision is 15 divided by 50, or 30%. Recall is 15 divided by 20, or 75%. We missed five frauds and sent 35 legitimate transactions to review. A system that never flags anything has 98% accuracy here but catches no fraud. I would compare costs of missed fraud with investigation capacity.",
      "What happens if we lower the threshold?",
      "We usually flag more transactions. Recall may improve while precision and review capacity can suffer."
    ],
    [
      "I22",
      "The explanation highlights a supplier’s country. Does that explain why fraud occurred?",
      "The explanation may show that the feature contributed to this model prediction. It does not show that the country caused fraud. I would check the data, compare similar cases and examine error rates across groups. An analyst should verify the transaction before taking action.",
      "Could a faithful explanation still reveal a problem?",
      "Yes. The explanation might accurately expose reliance on a misleading proxy."
    ],
    [
      "I24",
      "Would you launch this system across the company?",
      "I would run it alongside the current process first. Compare fraud losses identified, time per investigation, false alarms and total cost, using the same period and review capacity. Keep a person responsible for consequential action and agree in advance when to pause the pilot.",
      "What would make a more accurate model a bad investment?",
      "Small gains may be outweighed by integration costs, extra investigations or delays."
    ]
  ],
  [
    [
      "Customer support",
      "A team wants repeatable replies to customers without exposing previous customers’ details."
    ],
    [
      "I16",
      "Which kinds of memory could help with a support request?",
      "Working memory holds the current dialogue. Semantic memory holds facts like policy terms. Procedural memory describes how to handle a return. Episodic memory might record how a specific complaint was resolved. Select the minimum information the employee is allowed to see.",
      "Can the previous resolution override a current rule?",
      "No. A past event may be useful context, but check the applicable policy and authority for exceptions."
    ],
    [
      "I15",
      "How would a skill improve the consistency of refund handling?",
      "A skill packages a repeatable procedure. A name and description help the agent discover it. When relevant, it loads the instructions and can consult references or run approved helper scripts. This can reduce repeated instructions and keep irrelevant material out of context.",
      "Does a skill update the model weights?",
      "No. It supplies instructions and resources at use time."
    ],
    [
      "I06",
      "Should the model decide whether a customer is inside a 30-day return period?",
      "Use the model to interpret the customer’s message and find the order. Validate dates and apply an explicit rule, including how day 30 is counted. Missing dates and policy exceptions go to a reviewer. The rule is consistent only if the inputs and definition are reliable.",
      "Which edge cases would you test?",
      "Days 29, 30 and 31, an absent date, conflicting dates and a documented exception."
    ],
    [
      "I18",
      "A customer gets the wrong refund amount. Where would you investigate?",
      "Trace the request across the interface, orchestration, data service and model. Verify the selected account, transaction, currency and returned tool result. Compare the result to what the model received and what the interface displayed. Check service failures before changing the model.",
      "What if the tool returned the correct amount?",
      "Inspect how the response was converted, placed in context, described and displayed."
    ],
    [
      "A6",
      "A reply still invents refunds despite a new prompt. What should the team test next?",
      "Check whether the current policy and transaction were available and whether irrelevant history displaced them. Then test a short verified extract and a requirement to cite the amount or abstain. Change one factor at a time and repeat on unseen cases. Keep payment authorisation separate.",
      "How do you know the change helped?",
      "Compare unsupported amounts and unnecessary escalations on the same held-out cases."
    ]
  ],
  [
    [
      "Comparing assistants",
      "A manager wants to choose between two systems for answering questions about company accounts."
    ],
    [
      "A1",
      "What are we actually comparing when we compare two chat applications?",
      "Each combines a trained model with instructions, context, tools and an interface. Pretraining and later refinement affect behaviour, while application design determines what evidence and capabilities are available now. Comparing complete products answers a different question from isolating the underlying model.",
      "How would you isolate the model?",
      "Keep tasks, source passages, prompts, tools and evaluation procedure fixed and change the model."
    ],
    [
      "I20",
      "How would you build a useful benchmark for these assistants?",
      "Sample representative unseen tasks and deliberately include difficult cases such as conflicting periods, missing values and exceptions. Define correct results, acceptable abstentions and scoring before running the models. Keep development examples separate and repeat variable tasks.",
      "Why keep rare cases separate in the report?",
      "Average results can hide a costly failure affecting a small group of transactions."
    ],
    [
      "I21",
      "We have too many written responses to review by hand. How could a model help?",
      "A judging model can score responses against a rubric or compare a pair. Give it the source evidence and separate factual accuracy, completeness and readability. Check a sample against independent reviewers and investigate disagreement before relying on its scores.",
      "Which part would you score with ordinary code?",
      "Exact totals, dates and required fields can often be checked directly."
    ],
    [
      "I21",
      "System A wins when shown first and loses when shown second. What would you do?",
      "That suggests position bias. Repeat each comparison in both orders with system names hidden. Report how often the preference flips, check for length effects and have humans examine unstable cases. A single ordering cannot justify picking the winner.",
      "Would swapping the order remove every bias?",
      "No. A judge can still favour familiar writing styles or unnecessary detail."
    ],
    [
      "K",
      "The selected system now writes longer answers that judges like more. Did it improve?",
      "A reward is a proxy for the outcome we care about. Optimising that proxy can reward padding if length influences the judge. Recheck factual errors, time to reach a correct decision and human preferences on unseen cases. I would accept longer answers only where they improve the task.",
      "How could this arise during training?",
      "A learned reward model can favour a superficial pattern. Further optimisation can amplify that preference."
    ]
  ],
  [
    [
      "Month-end close",
      "A controller is considering an assistant to investigate unexpected expense movements."
    ],
    [
      "K",
      "Why can a model explain accounting concepts but miss our actual expenses?",
      "Pretraining learns patterns in a broad collection. It does not guarantee access to a private, current ledger. The assistant can explain common drivers but needs verified figures and supporting records to explain this particular change.",
      "Would a confident answer persuade you?",
      "Confidence in the wording provides no independent evidence about the ledger."
    ],
    [
      "I10",
      "What information would you give it before asking for an explanation?",
      "Supply comparable periods, account definitions, currency, business units, one-off postings and links to source records. State the task clearly and ask it to separate measured changes from possible explanations. Restrict context to records the analyst is authorised to inspect.",
      "What if one month includes a new subsidiary?",
      "Reconcile the change in scope and show a comparable calculation before drawing conclusions."
    ],
    [
      "I17",
      "Cost rose from 80,000 to 100,000. What work would you give to a calculation tool?",
      "Use a calculator or code to get the 20,000 difference and divide it by the original 80,000 to get 25%. A model can propose which transactions to inspect and explain verified drivers. The arithmetic alone cannot tell us why the change happened.",
      "Why is 20% an unsuitable growth rate here?",
      "It uses the new amount as denominator. Growth relative to the starting period uses 80,000."
    ],
    [
      "I05",
      "The assistant blames overtime but provides only the total cost. Is that an error?",
      "It is an unsupported explanation. It may turn out to be true but the total alone does not establish it. I would label overtime as a hypothesis, retrieve comparable hours and rates and check other factors such as headcount and one-off entries.",
      "How would you phrase the conclusion before checking?",
      "Costs increased by 25%. The available figures do not yet identify the driver."
    ],
    [
      "I14",
      "What controls would you require before including an explanation in the management report?",
      "Require a reconciliation to the ledger, source references for the main drivers and a named reviewer for unresolved differences. Record the version and approval. Compare time saved with unsupported explanations and corrections after review before expanding the workflow.",
      "What would trigger escalation?",
      "A material unreconciled balance, missing supporting record or conflict between authoritative sources."
    ]
  ]
];
const $=id=>document.getElementById(id);
function make(tag,content){const e=document.createElement(tag);e.textContent=content;return e}
let current,n,remaining,deadline,clock=null;
function pause(){
  if(clock!==null){remaining=Math.max(0,deadline-Date.now());clearInterval(clock);clock=null}
  $('timer').textContent='Resume timer';
}
function tick(){
  const s=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  $('time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  if(!s){pause();$('timer').hidden=true;$('time').textContent='5 min reached · Finish your answer'}
}
function resume(){
  deadline=Date.now()+remaining;
  $('timer').textContent='Pause timer';clock=setInterval(tick,250);tick();
}
function show(){
  $('step').textContent='Question '+n+' of 5';
  $('progress').value=n;
  $('prompt').textContent=current[n][1];
  $('next').textContent=n===5?'Check answers':'Next question';
  $('prompt').focus();
}
function start(c){
  pause();current=c;n=1;remaining=300000;
  $('home').hidden=true;$('round').hidden=false;$('review').hidden=true;
  $('ask').hidden=false;$('timer').hidden=false;
  $('case').textContent=c[0][0];$('scenario').textContent=c[0][1];
  $('answers').replaceChildren();show();resume();window.scrollTo(0,0);
}
function review(){
  pause();$('step').textContent='Case review';$('ask').hidden=true;$('review').hidden=false;
  for(const [i,[id,q,a,follow,check]] of current.slice(1).entries()){
    const source=courseCards[id],block=make('section',''),d=make('details','');
    d.append(make('summary','Follow-up · '+follow),make('p',check));
    const notes=make('aside','');notes.append(make('strong','Course connection'),make('p',source.notes));
    const link=make('a',source.title+' · '+source.time);link.href=source.source;
    link.target='_blank';link.rel='noopener noreferrer';
    block.append(make('h3',(i+1)+'. '+q),make('p',a),d,notes,link);
    $('answers').append(block);
  }
  window.scrollTo(0,0);$('case').tabIndex=-1;$('case').focus();
}
function back(){pause();$('round').hidden=true;$('home').hidden=false;window.scrollTo(0,0)}
$('timer').onclick=()=>clock===null?resume():pause();
$('next').onclick=()=>{if(n===5)review();else{n++;show()}};
$('leave').onclick=$('again').onclick=back;
$('retry').onclick=()=>start(current);
for(const [i,c] of cases.entries()){
  const b=make('button','');
  b.append(make('span','Case '+String(i+1).padStart(2,'0')+' · 5 min'),make('strong',c[0][0]),make('small',c[0][1]));
  b.onclick=()=>start(c);$('cases').append(b);
}
