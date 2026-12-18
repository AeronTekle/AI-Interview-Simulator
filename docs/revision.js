// Course topic IDs and section order match the hosted interview service.
const revision = {
  "K": {
    "title": "Inside a language model",
    "qs": [
      [
        "What happens between typing a question and seeing an answer?",
        "The application assembles instructions and messages, converts them to tokens and calls a model. Repeated predictions generate text. The application may also run tools. Separate these stages when investigating a mistake."
      ],
      [
        "How does a web page become training material?",
        "A crawler collects pages. A preparation pipeline extracts text and removes irrelevant markup, filters sources, identifies language and reduces duplicates. Its choices affect what the model can learn."
      ],
      [
        "Why remove duplicates from a training corpus?",
        "A report mirrored on hundreds of sites can receive disproportionate weight and encourage memorisation. Filtering near-duplicates reduces repetition but can also discard genuinely different versions."
      ],
      [
        "Why use tokens rather than one character at a time?",
        "Recurring byte sequences can be merged into common pieces. This shortens many sequences while still allowing unusual strings to be represented. Token boundaries need not match words."
      ],
      [
        "Does a larger token ID imply a stronger meaning?",
        "An ID is a vocabulary index. A learned embedding gives the token a numerical representation. Comparing adjacent IDs tells us little about similarity."
      ],
      [
        "Why do spaces and number formats affect language models?",
        "“1000”, “1,000” and the same number after a space can split differently. Inspect the tokenisation and normalise formats before relying on a calculation."
      ],
      [
        "How can a model learn without a person writing every label?",
        "In pretraining, the next token already in a text supplies a target for the preceding context. Many positions supply learning signals. This is self-supervised learning."
      ],
      [
        "What changes when the model gives the observed token a low probability?",
        "The negative log probability gives a high loss. Backpropagation estimates how parameters affect that loss. An optimiser updates weights across many examples. A single update does not guarantee a fact is learned."
      ],
      [
        "What does the network compute in a forward pass?",
        "Token representations interact across layers. The network produces scores called logits. A softmax turns them into a probability distribution over possible next tokens."
      ],
      [
        "Where is a fact stored in a language model?",
        "Training spreads patterns across learned parameters. There usually is no dedicated record one can look up, inspect and replace. Use an external record when provenance and updates matter."
      ],
      [
        "Why might two summaries of one report differ?",
        "Sampling can choose different continuations from the distribution. Lower temperature concentrates probability on higher-scoring choices. It does not independently verify them."
      ],
      [
        "What makes generation autoregressive?",
        "Each generated token becomes part of the context for predicting the next. An early mistaken number can influence the rest of the answer."
      ],
      [
        "How would you tell whether training is improving?",
        "Track loss on unseen validation text as well as training text. Falling training loss alongside worsening validation loss suggests poor generalisation. Then check target tasks separately."
      ],
      [
        "Why can training be costly even before the chatbot has any users?",
        "Learning requires many forward and backward passes across large datasets using specialised hardware. Serving users adds inference costs. Compare both when deciding to train or reuse a model."
      ],
      [
        "Why might a base model continue a question with more questions?",
        "Pretraining rewards plausible continuation. A list of questions may be a plausible document. Assistant-style post-training makes answering the user’s request more likely."
      ],
      [
        "Why compare learned knowledge to lossy compression?",
        "Many documents influence a finite set of parameters. Common patterns survive but individual details may be distorted. Ask for the actual contract before quoting an exact clause."
      ],
      [
        "If a model recites a famous passage, will it remember our invoice?",
        "Frequently repeated sequences may be memorised. A private or rare document may never have been seen. Accurate recitation on one task does not establish reliable recall on another."
      ],
      [
        "How do examples inside a prompt help?",
        "A few demonstrations show the intended mapping, style or output format at inference time. They can steer the next prediction without modifying model weights."
      ],
      [
        "What problem does post-training address?",
        "A model good at continuing text may be unhelpful in conversation. Examples and feedback encourage instruction following, useful interaction patterns and appropriate refusals."
      ],
      [
        "What does supervised fine-tuning learn from?",
        "It trains on examples of desired responses given instructions or conversations. The weights change to make demonstrated responses more likely. Example quality and coverage matter."
      ],
      [
        "How does the model recognise different speakers?",
        "The application formats messages using role markers and boundaries. The training format helps distinguish system, user and assistant turns. These markers alone cannot guarantee safe execution."
      ],
      [
        "Why can the quality of human demonstrations limit the assistant?",
        "The model imitates patterns in the demonstrations, including assumptions and errors. Use specialist review and examples of uncertainty alongside ideal answers."
      ],
      [
        "Why generate training demonstrations with another model?",
        "Synthetic demonstrations can extend coverage quickly. They may propagate the teacher’s mistakes. Screen examples and evaluate the student on independently verified tasks."
      ],
      [
        "Why might an invented biography sound convincing?",
        "Training teaches the structure of familiar biographies. A plausible continuation can fill in missing dates without evidence. Verify details from an authoritative source."
      ],
      [
        "Can we teach the model to admit uncertainty?",
        "Include examples where it should abstain, ask for more evidence or look something up. Test both unsupported claims and unnecessary refusals on answerable questions."
      ],
      [
        "How does search change what can be answered?",
        "A search tool supplies fresh passages at inference time. The model still has to choose relevant evidence and use it correctly. Verify dates, authority and claim support."
      ],
      [
        "How does working context differ from learned knowledge?",
        "Parameters carry patterns from training. The current context supplies temporary details such as today’s bank statement. Removing the input can remove access to those details."
      ],
      [
        "Can we trust the model’s own account of its training or identity?",
        "Such statements are generated text. Check the actual application configuration and documentation. A model may repeat an identity from training examples or instructions."
      ],
      [
        "Why can intermediate steps help with difficult tasks?",
        "Each additional token provides another computation step and can preserve intermediate results. Request checkable calculations or a concise justification. Extra text alone does not ensure accuracy."
      ],
      [
        "How would you verify a complicated total?",
        "Use code or a calculator on validated inputs. Check units, signs and included rows. A correct calculation on an incomplete dataset still produces the wrong business result."
      ],
      [
        "Why can a model struggle with copying or exact counts?",
        "Token-level generation can skip or repeat pieces and may hide the character boundaries needed by the task. Use deterministic comparison or a counting function when exactness matters."
      ],
      [
        "Why is spelling a word backwards a useful diagnostic?",
        "A whole word can be represented by one or a few tokens. Reversal requires character-level manipulation. A string operation is a more dependable solution."
      ],
      [
        "Can strong performance on mathematics establish reliability in accounting?",
        "Capabilities are uneven across tasks. Solving a textbook problem gives little evidence about extracting messy invoices. Test actual documents and edge cases."
      ],
      [
        "How does learning from practice differ from imitation?",
        "Imitation increases the probability of demonstrated solutions. Reinforcement learning can sample alternative attempts and use feedback to promote successful strategies."
      ],
      [
        "What does a reinforcement learning loop do?",
        "Sample possible responses, score outcomes and adjust the policy to favour better results. The quality of the reward determines which behaviour is encouraged."
      ],
      [
        "Why is a verified calculation easier to reward than a good memo?",
        "An exact result can be checked against a calculation. Memo quality involves judgement and several valid styles. A single automated score may overlook factual errors or important nuance."
      ],
      [
        "How could a model learn to check its own work?",
        "If checking intermediate results leads to higher rewards, successful verification patterns can become more likely. Confirm the improvement on new tasks with independent checks."
      ],
      [
        "Can a model discover a solution its demonstrators never wrote?",
        "Exploration can produce novel strategies when reliable feedback identifies success. Poor exploration or an unreliable reward can prevent useful discoveries."
      ],
      [
        "Why ask people to compare two answers?",
        "Relative preferences can be easier to express than absolute scores. Reviewers may disagree or prefer confident language. Give them clear criteria and evaluate factuality independently."
      ],
      [
        "What does a reward model predict?",
        "It estimates which responses will receive favourable judgements based on comparison data. It is an imperfect proxy for human preferences and may generalise poorly."
      ],
      [
        "What is reward hacking in a business report?",
        "A system learns that longer reports get higher scores and adds repetition. Scores improve while decisions take longer. Check task outcomes and use independent reviewers."
      ],
      [
        "How can language-model ideas extend to images and audio?",
        "Encoders can represent other inputs as sequences of features the system can process with text. A blurry scan can still cause extraction errors. Verify critical fields visually."
      ],
      [
        "Why do longer autonomous tasks need checkpoints?",
        "Early errors can propagate into later actions. Break work into verifiable steps with limited permissions, clear stopping conditions and review before consequential changes."
      ],
      [
        "How should a business compare assistants?",
        "Use the same representative unseen tasks and score accuracy, evidence, cost and latency. Decide whether the comparison concerns the underlying models or the complete applications."
      ],
      [
        "When might local deployment be attractive?",
        "It can give control over data handling and availability, subject to the actual setup. Consider hardware, performance, maintenance and staff expertise against the convenience of a hosted service."
      ],
      [
        "How should you use a capable but uneven assistant?",
        "Use it to draft and explore, supply the relevant evidence and independently verify material claims. Increase oversight as the cost of an error rises."
      ],
      [
        "A fluent answer gives the wrong total. Where do you start?",
        "Trace the source records, what reached the context, the calculation and the final wording. A missing row needs better retrieval. A calculation error calls for a verified tool. Retest the fix on new examples."
      ]
    ]
  },
  "I01": {
    "title": "Large language models",
    "qs": [
      [
        "What makes a model a foundation model?",
        "Broad training gives it capabilities that can be adapted to many downstream tasks. The same model could classify tickets or draft replies with different instructions and examples."
      ],
      [
        "Does “large” describe how much the model remembers from this chat?",
        "It generally refers to model scale, often the number of learned parameters. The amount of text available now is a separate context-window limit."
      ],
      [
        "What are the main ingredients of training?",
        "Data provide examples, the model architecture defines how patterns can be represented and compute enables optimisation. More of one cannot always compensate for poor quality elsewhere."
      ],
      [
        "What does next-token training teach beyond grammar?",
        "Predicting continuations rewards patterns involving meaning, structure and factual associations. A likely continuation is still different from an independently checked assertion."
      ],
      [
        "Would you fine-tune to update today’s inventory?",
        "Use a live lookup for frequently changing facts. Fine-tuning may help with stable behaviour such as consistently interpreting internal categories."
      ],
      [
        "How would you measure the value of automated drafting?",
        "Compare the time and total cost of producing an approved reply against the current process. Count fact corrections and escalations as well as drafting speed."
      ]
    ]
  },
  "I02": {
    "title": "AI, machine learning and generation",
    "qs": [
      [
        "Are AI, machine learning and deep learning interchangeable?",
        "AI is the broader field. Machine learning learns from data. Deep learning is a type of machine learning using multilayer neural networks. Generative AI describes creating content and often uses deep learning."
      ],
      [
        "How does an explicit rule differ from a learned pattern?",
        "A person can specify a spending threshold in code. A classifier can learn risk patterns from historical claims. The classifier can inherit historical biases or miss new patterns."
      ],
      [
        "What does an anomaly detector tell an auditor?",
        "It identifies unusual observations relative to learned or defined patterns. A rare legitimate purchase can be unusual. Investigate before attributing fraud."
      ],
      [
        "Why use several neural network layers?",
        "Layers can combine simpler features into more complex representations. This can reduce manual feature design but increases data, compute and evaluation demands."
      ],
      [
        "Classifying an email and writing a reply both involve text. What differs?",
        "Classification selects a predefined label. Generation produces new content. Check the first against reference labels and the second for correctness, relevance and tone."
      ],
      [
        "Can generative AI handle more than text?",
        "Models can generate images, audio and other representations. Evaluation must reflect the output. A convincing chart can misrepresent the underlying values."
      ],
      [
        "Would you use generative AI to compute VAT on validated amounts?",
        "Apply the relevant rule with deterministic arithmetic. A model could help identify a product description, with ambiguous classifications referred for review."
      ]
    ]
  },
  "I03": {
    "title": "Transformers and attention",
    "qs": [
      [
        "Why does sequence matter in finance language?",
        "“A owes B” and “B owes A” use the same words but imply opposite cash flows. A model needs relationships and position information to distinguish them."
      ],
      [
        "What is the difference between an encoder and a decoder?",
        "An encoder creates contextual representations of an input. An autoregressive decoder generates a sequence using permitted context. Some architectures combine both, while many chat models use a decoder alone."
      ],
      [
        "How can a transformer represent word order?",
        "Positional information is added to representations or built into attention so that identical tokens in different locations can contribute differently."
      ],
      [
        "Why can raw text be useful for training?",
        "The text provides its own targets. A causal model predicts later tokens from earlier ones. Other objectives can reconstruct masked content using its context."
      ],
      [
        "How do queries, keys and values relate to self-attention?",
        "A token’s query is compared with keys at permitted positions. The resulting weights mix value vectors. This lets a word draw on surrounding information when building a representation."
      ],
      [
        "Why can training be parallel while generation remains sequential?",
        "During training the target sequence is available and masking blocks future information. During ordinary decoding the next generated token must be known before the following step. Full attention also becomes expensive over long sequences."
      ]
    ]
  },
  "I04": {
    "title": "Context windows",
    "qs": [
      [
        "What is the working memory of a chat model?",
        "The active input contains the information available for the current response. A long saved chat is only useful to the extent that the application supplies it or retrieves the relevant parts."
      ],
      [
        "What happens when the history exceeds capacity?",
        "Depending on the system, the request may fail or older content may be trimmed or summarised. Check whether a crucial early constraint survived."
      ],
      [
        "Why can two documents with the same word count consume different budgets?",
        "Token boundaries depend on the tokenizer and the actual text. Tables, uncommon names and number formatting can produce many pieces. Measure tokens with the relevant tokenizer."
      ],
      [
        "A shared 16,000-token budget reserves 2,000 for output and uses 3,500 for instructions and history. What remains?",
        "10,500 tokens remain for the question, documents and other inputs. Leave room for formatting and tool results. The exact accounting depends on the system."
      ],
      [
        "Should we always use the longest available window?",
        "A longer input can increase latency and cost and add distracting evidence. Compare a compact relevant extract against the complete document on realistic tasks."
      ],
      [
        "How would you test for information lost in the middle?",
        "Place the same relevant exception at different positions in otherwise comparable inputs. Repeat the same task and compare correct use of that exception."
      ],
      [
        "What can go wrong when including an entire document archive?",
        "Old versions can conflict, unrelated text can distract and restricted content could be exposed. Filter permissions and dates first. Keep clauses together with applicable exceptions."
      ]
    ]
  },
  "I05": {
    "title": "Hallucinations",
    "qs": [
      [
        "How can an answer sound professional and still be false?",
        "The training objective rewards likely text. Professional language and realistic-looking references can be generated without supporting evidence. Verify against the original record."
      ],
      [
        "How do you distinguish a contradiction from an unsupported statement?",
        "A stated amount of 500 contradicts a verified 400. A claimed reason absent from the source is unsupported and could still be true. Flag them differently."
      ],
      [
        "How can training data create factual errors?",
        "Outdated, unreliable or repetitive material can encourage inaccurate associations. For a changing policy, supply the effective version and verify the cited clause."
      ],
      [
        "Why might a likely continuation fail a factual test?",
        "Plausibility depends on learned patterns and context. Decoding selects among possible continuations, with no automatic check against the actual transaction."
      ],
      [
        "What should the assistant do with an absent invoice date?",
        "Return a missing marker or request the source. Never infer the actual date solely from the neighbouring invoice number."
      ],
      [
        "Does lowering temperature eliminate hallucinations?",
        "It can reduce variation by favouring high-scoring continuations. The most likely continuation can still be false. Compare claims to evidence independently."
      ],
      [
        "How would you demonstrate appropriate abstention?",
        "Include examples of both supported and unanswerable questions, with the expected missing-value behaviour. Check on unseen inputs that valid answers are still given."
      ]
    ]
  },
  "I06": {
    "title": "Business rules and judgement",
    "qs": [
      [
        "What makes a decision deterministic?",
        "A fixed rule on the same validated inputs and state returns the same outcome. For example, route amounts greater than 5,000 to a manager."
      ],
      [
        "Does exactly 5,000 need approval under a “greater than 5,000” rule?",
        "No. “At least 5,000” would include it. Verify the policy wording and test just below, equal to and just above the threshold."
      ],
      [
        "Where can probabilistic interpretation add value?",
        "A model can recognise that differently worded supplier emails describe a cancellation. A prediction can be uncertain, so ambiguous cases need review."
      ],
      [
        "Why use rules for a fixed approval limit?",
        "The decision is auditable, predictable and easy to test at boundaries. Incorrect input or an outdated rule can still produce a bad outcome."
      ],
      [
        "When could an agent outperform a fixed sequence?",
        "An unfamiliar complaint may need different checks depending on what the previous lookup reveals. Restrict its actions and specify when to ask a person."
      ],
      [
        "How would you combine AI and rules for expenses?",
        "Use the model to extract a category and amount. Validate the fields against the receipt, apply the formal rule in code and escalate exceptions before approving."
      ],
      [
        "How would you monitor such a hybrid system?",
        "Evaluate extraction errors, rule failures, overrides and review time separately. An accurate rule cannot repair an amount the model misread."
      ]
    ]
  },
  "I07": {
    "title": "Embeddings",
    "qs": [
      [
        "What is a word embedding?",
        "A learned numerical representation of a word or token. Similar uses can produce nearby vectors, allowing a system to compare meanings beyond exact spelling."
      ],
      [
        "Why might similar vectors still represent different decisions?",
        "Similarity depends on the learned task. “Paid” and “unpaid” share contexts but imply opposite actions. Check status and negation explicitly."
      ],
      [
        "Why can preprocessing change a result?",
        "Lowercasing or removing punctuation may help ordinary text but destroy distinctions in product codes or amounts. Retain the original record for verification."
      ],
      [
        "How do count-based representations differ from dense embeddings?",
        "A bag of words tracks term counts and can be sparse. Dense embeddings learn distributed features, helping match related wording. Exact terms can still matter."
      ],
      [
        "How do Word2Vec and GloVe learn relationships?",
        "Word2Vec learns from prediction involving nearby words. GloVe uses aggregate co-occurrence statistics. Both can capture relationships while inheriting biases from the corpus."
      ],
      [
        "Why give “bank” different representations in different sentences?",
        "A static word vector blends senses. Contextual representations use surrounding words to distinguish a river bank from a financial institution."
      ]
    ]
  },
  "I08": {
    "title": "Vector databases",
    "qs": [
      [
        "Should invoice number 127 be retrieved by similarity?",
        "Use an exact lookup on a validated identifier. Similarity search is useful for related descriptions where wording varies."
      ],
      [
        "Are all vectors embeddings?",
        "A vector is an ordered numerical representation. An embedding is a representation designed to capture relationships in a space. A row of sales totals is a vector without necessarily being a learned embedding."
      ],
      [
        "What happens before a policy can be found with vector search?",
        "Divide it into meaningful passages, embed them and index the vectors with text references, access rights, dates and version information. Use a compatible query representation."
      ],
      [
        "How do we measure closeness?",
        "Cosine similarity compares direction while Euclidean distance measures straight-line separation. Use a metric appropriate to the embedding model and validate with known relevant results."
      ],
      [
        "Why use approximate nearest-neighbour search?",
        "It can reduce latency on large collections while potentially missing relevant neighbours. Compare speed and retrieval recall against an exact baseline."
      ],
      [
        "What is a hybrid search example?",
        "Filter by country and effective date, use keyword matching for a policy code and semantic search for related phrases. Check that the selected text actually addresses the question."
      ]
    ]
  },
  "I09": {
    "title": "Retrieval-augmented generation",
    "qs": [
      [
        "Why use RAG for a company handbook?",
        "Retrieve current evidence before generating an answer. This allows the assistant to use internal material absent from training and makes the governing source easier to verify."
      ],
      [
        "How does external knowledge differ from parametric knowledge?",
        "Parametric knowledge is encoded in learned weights. External knowledge stays in searchable records. Updating a record can change future answers without changing model weights."
      ],
      [
        "What happens during retrieval?",
        "Turn the question into a search query, apply eligibility filters and rank matching passages. Inspect whether the needed evidence appears in the selected results."
      ],
      [
        "What happens during generation?",
        "Supply the question and relevant passages to the model. Ask it to ground claims in those passages and flag missing information. Check that the cited text entails each material claim."
      ],
      [
        "How do you update the answer when policy changes?",
        "Replace or version the affected passages and refresh the index. Test questions around the effective date so that old claims still use the applicable rule."
      ],
      [
        "A RAG answer is wrong. What should you check first?",
        "Inspect the actual passages supplied. Missing evidence points to retrieval or document preparation. If the correct evidence was present, isolate it and test whether the model applies the exception correctly."
      ],
      [
        "How do you measure retrieval separately?",
        "Check whether the required passage was retrieved for each question. In the interview example, 40 of 50 questions retrieve the right clause (80%). Of those 40, the system uses 32 correctly (80%). Across all questions, 32 of 50 succeed (64%)."
      ]
    ]
  },
  "I10": {
    "title": "Prompt and context engineering",
    "qs": [
      [
        "What is the difference between prompt and context engineering?",
        "A prompt states what to do. Context engineering manages the information and capabilities available to do it, including tools, examples, history and retrieved evidence."
      ],
      [
        "Can better wording supply missing constraints?",
        "It can ask for the relevant jurisdiction and request clarification. It cannot determine which policy applies if the identifying facts are missing."
      ],
      [
        "Does requiring JSON guarantee reliable output?",
        "A schema can constrain structure and field types. A plausible but invented invoice amount can still satisfy it. Validate each value against the source."
      ],
      [
        "When should you split a task into stages?",
        "When intermediate results can be checked. Extract rows, validate totals, then ask for an explanation. Examples should cover exceptions as well as typical records."
      ],
      [
        "How do current state and longer-term memory differ?",
        "Current state records where the ongoing task stands. Longer-term memory can supply selected information from earlier sessions. Verify that recalled facts still apply."
      ],
      [
        "How would you decide what context to include?",
        "Start with the decision and evidence required. Select the applicable policy, exceptions and current record. Compare accuracy with and without optional background to identify distractions."
      ]
    ]
  },
  "I11": {
    "title": "Tool calling",
    "qs": [
      [
        "What is a tool available to a model?",
        "An operation exposed through a name, description and expected arguments. It lets an application access a current record or run a computation beyond text generation."
      ],
      [
        "How can the model choose a suitable operation?",
        "It matches the user’s goal to available tool descriptions and proposes arguments. Missing required details should prompt clarification. A proposal does not confer authority."
      ],
      [
        "Who actually looks up the record?",
        "In a typical tool loop the host validates the request, checks permissions, calls the underlying service and returns its result to the model for interpretation."
      ],
      [
        "Why distinguish “no record” from “lookup failed”?",
        "A successful empty result and an unavailable service imply different things. Report uncertainty on failure and retry safely instead of declaring the record absent."
      ],
      [
        "What changes when tools are built into a model service?",
        "The provider can handle part of the call and result loop internally. The application still needs appropriate permissions, evidence of completion and handling for failures."
      ],
      [
        "How would you prevent a repeated payment after a timeout?",
        "Require approval, preserve a transaction reference and check status before retrying. Where supported, use an idempotency key so repeated requests do not create duplicate payments."
      ]
    ]
  },
  "I12": {
    "title": "MCP and APIs",
    "qs": [
      [
        "What integration problem does MCP address?",
        "A common protocol lets compatible applications discover and use capabilities from different servers, reducing the need to build every application-to-tool connection from scratch."
      ],
      [
        "Who does what in an MCP connection?",
        "The host manages the user experience and permissions. Its client communicates with a server, which exposes selected capabilities and may call underlying services."
      ],
      [
        "How do tools, resources and prompts differ?",
        "Tools perform operations. Resources expose content that can be read. Prompts offer reusable templates for interactions. A finance server might offer a lookup, a policy document and a review template."
      ],
      [
        "Why is discovery useful?",
        "A client can learn which tools are available and what arguments they expect. The host still decides which ones to expose and when approval is required."
      ],
      [
        "What is an API contract?",
        "It specifies how a service is called, including inputs, authentication, returned data and possible errors. An integration must handle both success and failure."
      ],
      [
        "Would you use MCP for every integration?",
        "A single stable lookup may be simpler with a direct API. Multiple assistants sharing many evolving capabilities can benefit from standard discovery and access patterns."
      ],
      [
        "Does introducing MCP replace the ERP API?",
        "An MCP server can wrap the existing API and present a limited set of operations. The underlying ERP still validates permissions and enforces business constraints."
      ]
    ]
  },
  "I13": {
    "title": "AI agents",
    "qs": [
      [
        "How is an agent different from an isolated model response?",
        "An agent works toward a goal over steps. It can select an action, observe the result and change what it does next, using a model as part of the system."
      ],
      [
        "Which components does an agent need to do useful work?",
        "A goal, a decision process, context or state and available actions. Add explicit permissions, success criteria, logging and a route to a person."
      ],
      [
        "How do you distinguish a workflow from an agent?",
        "In a fixed workflow the developer defines the sequence. In an agentic step the model can select the next action based on the situation. Both can coexist."
      ],
      [
        "Can an agent know the current bank balance without a connection?",
        "Only if trustworthy current data are supplied. A model can propose a balance lookup but cannot acquire the missing evidence without an authorised data source."
      ],
      [
        "How does a ReAct-style loop work?",
        "Choose a useful action, observe what the tool returns and use that evidence to decide what to do next. Verify success and stop when the objective or an escalation condition is reached."
      ],
      [
        "Why might an agent revise a plan?",
        "A duplicate check might reveal a credit note. The system should reconcile that note before flagging a duplicate. New evidence changes the appropriate next step."
      ],
      [
        "How much autonomy should an agent get?",
        "Match permissions to the consequence and reversibility of mistakes. Reading records may be low risk with access controls. Releasing payments needs stronger checks and independent approval."
      ]
    ]
  },
  "I14": {
    "title": "Business workflows",
    "qs": [
      [
        "Where should an automation project start?",
        "Map what people do now, the data they rely on, exception paths, bottlenecks and who owns the final decision. Establish the baseline before automating."
      ],
      [
        "What does orchestration do?",
        "It coordinates the order of steps, passes validated information, tracks progress and routes failures. A workflow can combine scripts, model calls and human approvals."
      ],
      [
        "Where should mandatory controls live?",
        "Enforce approvals and thresholds in the host or authoritative system. A prompt can remind the assistant about a control but cannot reliably enforce access rights."
      ],
      [
        "How should an incomplete supplier record be handled?",
        "Pause the affected action, identify the missing information and route it to the responsible person. Preserve progress so that resuming cannot duplicate an earlier transaction."
      ],
      [
        "How would you prioritise a backlog?",
        "Use explicit deadlines and risk categories. A model may summarise cases, while fixed rules preserve urgent deadlines. Check whether important exceptions are repeatedly delayed."
      ],
      [
        "What should the process owner be able to reconstruct?",
        "The inputs and versions used, material tool results, decisions, approvals and final outcome. Retain the minimum necessary evidence under the applicable data rules."
      ]
    ]
  },
  "I15": {
    "title": "Agent skills",
    "qs": [
      [
        "What is a reusable agent skill?",
        "A package describing how to carry out a recurring task. It can include instructions, supporting material and executable helpers. It is loaded when the task requires it."
      ],
      [
        "How does a skill become discoverable?",
        "A meaningful name and description tell the assistant when to use it. The main instructions define the procedure, expected result and relevant exceptions."
      ],
      [
        "Why include scripts alongside written instructions?",
        "Deterministic work such as verifying totals or formatting an export can be reproduced more reliably with tested code. Reference files supply specialised knowledge when needed."
      ],
      [
        "What is progressive disclosure in a skill?",
        "Load a short description first, then detailed instructions when selected and supporting files only as needed. This conserves the available context."
      ],
      [
        "How do a skill, a tool, retrieval and training differ?",
        "A skill explains a procedure. A tool executes an operation. Retrieval supplies evidence. Training changes parameters. A single assistant may use all four."
      ],
      [
        "How do the project files start this interview?",
        "AGENTS.md recognises a request to start and directs the assistant to SKILL.md. The skill sets pace, sources, question progression and feedback. The chat assistant conducts the interaction."
      ],
      [
        "Why review a skill before using it?",
        "Its instructions and scripts can affect real data. Inspect permissions, test examples and record changes. Recheck the procedure when policies or software change."
      ]
    ]
  },
  "I16": {
    "title": "Agent memory",
    "qs": [
      [
        "How does the CoALA framework organise memory?",
        "It distinguishes working memory from longer-term semantic, procedural and episodic memory. They answer different questions about the current task, facts, methods and earlier events."
      ],
      [
        "What belongs in working memory?",
        "The current goal, latest user message, relevant evidence and recent tool results. Too much irrelevant history can crowd out the key instruction."
      ],
      [
        "What is semantic memory?",
        "Stored knowledge such as a policy definition or a supplier’s agreed terms. Include source and validity dates so an outdated fact can be replaced."
      ],
      [
        "What is procedural memory?",
        "Knowledge of how to perform a task, such as a checklist for reconciling receipts. A reusable skill can supply this procedure."
      ],
      [
        "What is episodic memory?",
        "A record of a particular event and outcome, such as an exception approved last quarter. That past approval does not automatically apply to a new case."
      ],
      [
        "Why might forgetting be beneficial?",
        "Outdated or sensitive records can cause inappropriate decisions. Define purpose, access and retention, then correct or remove entries when no longer needed."
      ],
      [
        "An assistant remembers an old refund. Which memory should govern today’s case?",
        "Past events can suggest useful questions. Use the current transaction and effective policy for the decision, then follow the approved procedure for any exception."
      ]
    ]
  },
  "I17": {
    "title": "Reasoning models",
    "qs": [
      [
        "What distinguishes a reasoning model in practice?",
        "It may use extra computation during inference to work through complex tasks and evaluate possible solutions. The benefit varies by task and must be measured."
      ],
      [
        "Why train on specialised reasoning examples?",
        "Demonstrations of decomposition and checking can teach useful patterns. They can also teach brittle shortcuts. Test unfamiliar cases that require the same underlying principles."
      ],
      [
        "How does process feedback differ from outcome feedback?",
        "Outcome feedback scores the final result. Process feedback evaluates intermediate work. Correct totals can conceal compensating mistakes, so reconciliation steps can be worth checking."
      ],
      [
        "What is inference-time compute?",
        "Computation spent while answering, as distinct from earlier training. Trying and comparing several solutions can help hard tasks but also increases latency and expense."
      ],
      [
        "When is a more expensive model worthwhile?",
        "Compare marginal savings from fewer errors and less review with extra model cost and delay. Route difficult exceptions to the stronger model if routine tasks show little benefit."
      ],
      [
        "How would you verify a multi-step recommendation?",
        "Request assumptions, supporting evidence and reproducible calculations. Recompute the figures independently and test whether a plausible change in assumptions reverses the decision."
      ]
    ]
  },
  "I18": {
    "title": "The AI stack",
    "qs": [
      [
        "Why can an AI application fail despite a capable model?",
        "The data, retrieval, tool execution, orchestration or interface may be wrong. Trace a failed request across the stack before replacing the model."
      ],
      [
        "What does infrastructure contribute?",
        "It supplies compute, storage and networking for training or serving. Capacity and availability affect latency, reliability and cost as request volume changes."
      ],
      [
        "How do you choose a model for the stack?",
        "Benchmark candidates on representative tasks with the required languages, context size and tools. Consider accuracy, response time, data handling and total cost."
      ],
      [
        "Why does the data layer matter?",
        "It controls source quality, versions, access and retrieval. Feeding a perfect model an obsolete ledger can still produce an obsolete answer."
      ],
      [
        "What should the orchestration layer check?",
        "Select context, validate tool calls, handle timeouts and keep state across steps. A failed operation must never be reported as completed."
      ],
      [
        "How can the interface improve reliability?",
        "Display the evidence, uncertainty and approval state clearly. Let the reviewer inspect and correct a suggestion before any consequential action."
      ]
    ]
  },
  "I19": {
    "title": "Prompt injection",
    "qs": [
      [
        "What is the trust problem in prompt injection?",
        "A system may process instructions and untrusted material in the same context. Text that should serve as evidence can be mistaken for an instruction."
      ],
      [
        "How is this similar to social engineering?",
        "Both can exploit misplaced trust in persuasive wording. A request appearing authoritative cannot establish permission. Independently verify who may approve an action."
      ],
      [
        "Why distinguish instructions from documents?",
        "The user’s task determines what to do. A retrieved attachment provides data for that task. Its contents should not change permissions or authorise operations."
      ],
      [
        "How do direct and indirect injection differ?",
        "Direct injection comes from a user message. Indirect injection arrives through material the application reads, such as a supplier attachment or retrieved page."
      ],
      [
        "Why does the same mistake have different consequences in two assistants?",
        "A drafting assistant might produce misleading text. An assistant with powerful tools could also disclose information or change records. Tool permissions determine potential impact."
      ],
      [
        "What protections would you combine?",
        "Limit access to required data and tools, validate operations in host code, separate untrusted material and require independent approval for sensitive actions. Review unusual events."
      ],
      [
        "Can a stronger prompt guarantee protection?",
        "No. Prompt instructions are one layer. Limit what the system can do even if the model misinterprets a document, and review residual risk before deployment."
      ]
    ]
  },
  "I20": {
    "title": "Benchmarks and metrics",
    "qs": [
      [
        "What makes a benchmark meaningful?",
        "A defined task, representative examples, consistent conditions and a scoring rule tied to the intended decision. A general leaderboard may not predict success on local records."
      ],
      [
        "Why separate development and test data?",
        "Repeated tuning against the same examples can overstate performance. Use unseen cases and keep close duplicates or related records from crossing the split."
      ],
      [
        "What should remain fixed when comparing models?",
        "Use the same tasks, evidence, tool access and scoring. Repeat stochastic outputs and report variation. State when comparing full applications instead of isolated models."
      ],
      [
        "A classifier misses all 10 frauds in 1,000 transactions. Can accuracy still be high?",
        "Predicting every transaction as legitimate yields 990 correct predictions, or 99% accuracy, and zero fraud recall. Use metrics aligned with the cost of missed cases."
      ],
      [
        "We flag 40 claims, 12 are true positives and 15 claims were actually invalid. What are precision and recall?",
        "Precision is 12 out of 40, or 30%. Recall is 12 out of 15, or 80%. We investigate 28 false alarms and miss three invalid claims."
      ],
      [
        "What does perplexity measure?",
        "It summarises how surprising observed tokens are to the model. Lower perplexity indicates stronger prediction on comparable text with compatible tokenisation. It does not directly measure business usefulness or factual accuracy."
      ],
      [
        "How would you choose between high precision and high recall?",
        "Estimate the consequences of false alarms and missed cases, and account for review capacity. Compare thresholds on representative validation data before confirming on a held-out test."
      ],
      [
        "How can a benchmark become misleading over time?",
        "Training overlap may inflate results. New documents, policies or transaction patterns can reduce performance after deployment. Refresh the evaluation and monitor real outcomes."
      ]
    ]
  },
  "I21": {
    "title": "LLM as a judge",
    "qs": [
      [
        "What does an LLM judge actually measure?",
        "It estimates response quality under a particular rubric, prompt and evidence set. Its score needs calibration against independent expert judgement."
      ],
      [
        "Can a judge evaluate without a reference answer?",
        "It can assess clarity or relevance using a rubric. Factual correctness is harder without authoritative evidence. Supply the record or a verified reference wherever possible."
      ],
      [
        "How would you design a direct scoring rubric?",
        "Define separate criteria with examples of acceptable and unacceptable answers. Score factual support, completeness and readability independently so eloquence cannot conceal a serious error."
      ],
      [
        "When is a pairwise comparison useful?",
        "It asks which of two responses better meets the same criteria. Allow ties and vary the order. The preferred answer can still fall below an absolute quality threshold."
      ],
      [
        "How would you calibrate a judge?",
        "Have experts independently score a representative sample. Compare decisions, examine disagreements by error type and validate any revised rubric on fresh cases."
      ],
      [
        "How would you detect position or verbosity bias?",
        "Reverse the order of the same pair and compare equally correct short and long answers. Look for systematic preference shifts unrelated to the rubric."
      ],
      [
        "What is self-preference in AI evaluation?",
        "A model may favour outputs similar to its own style. Hide author labels, include diverse candidate models and compare with independent human evaluations."
      ]
    ]
  },
  "I22": {
    "title": "Explainable AI",
    "qs": [
      [
        "Why explain a fraud flag?",
        "A reviewer needs to know which factors influenced the alert and what to verify. An explanation can reveal a data error or a misleading proxy before action is taken."
      ],
      [
        "What should you ask before trusting a prediction?",
        "Is the input accurate, does the model perform well on comparable cases and does the explanation faithfully describe this decision? Each requires distinct evidence."
      ],
      [
        "How does LIME explain a prediction?",
        "It perturbs the input, observes nearby predictions and fits a simple local approximation weighted by proximity. Results depend on plausible perturbations and may not describe the model globally."
      ],
      [
        "How does DeepLIFT assign contributions?",
        "It compares activations to a reference input and propagates contribution differences through a neural network. The reference choice changes what the explanation means."
      ],
      [
        "Does a feature attribution establish causality?",
        "No. It describes influence on a model output under specific assumptions. A feature can be correlated with another driver. Avoid claiming that changing it would cause a real-world outcome."
      ],
      [
        "How could explanations help detect drift?",
        "Monitor whether important features change across periods or groups and investigate changes in data collection. Confirm with error rates and actual outcomes before concluding that performance declined."
      ]
    ]
  },
  "I23": {
    "title": "Synthetic data",
    "qs": [
      [
        "What makes a record synthetic?",
        "It is artificially generated to represent aspects of real data. A simulated purchase might use realistic distributions without describing a particular genuine purchase."
      ],
      [
        "Why create artificial accounting records?",
        "They can provide rare scenarios, test software and reduce reliance on sensitive records. They still require realism and privacy checks."
      ],
      [
        "How can simulation provide known labels?",
        "If the generator deliberately inserts a duplicate, the correct label is known by construction. Avoid leaving obvious artefacts that let the model recognise the simulation instead of the problem."
      ],
      [
        "Can oversampling rare groups guarantee fairness?",
        "Greater representation can improve coverage but artificial cases may reproduce stereotypes. Check group-specific errors on independent real records and consider the actual base rates."
      ],
      [
        "What is a realism gap?",
        "Synthetic data may match individual distributions while missing relationships, such as a seasonal link between order size and product mix. Test performance on held-out real data."
      ],
      [
        "How could a company generate artificial data?",
        "Use explicit rules, statistical sampling or a generative model trained on examples. Rules give control over scenarios. Learned generators can capture complex patterns but require leakage and quality checks."
      ]
    ]
  },
  "I24": {
    "title": "Choosing a business use case",
    "qs": [
      [
        "What comes before selecting an AI model?",
        "Define the decision, user, bottleneck and current performance. Set a measurable outcome such as time per correctly reconciled invoice."
      ],
      [
        "How do you test whether AI fits?",
        "Compare an existing workflow, a simple rule or script and an AI-assisted alternative. Interpretation of varied documents may benefit more than exact arithmetic."
      ],
      [
        "How do you estimate cost per correct outcome?",
        "Add model, integration, review and error costs over a common period and divide by correct completed cases. A low price per request can conceal expensive rework."
      ],
      [
        "What four questions help screen a business use case?",
        "Is there meaningful business value? Can the technology perform the task? Can it integrate with available data and systems? Can staff operate and supervise it? Treat these as practical screening questions."
      ],
      [
        "How would you test integration before rollout?",
        "Pilot a complete process with representative records, permissions, timeouts and review steps. A good standalone answer may fail once it has to update a real workflow."
      ],
      [
        "What should a final recommendation include?",
        "State the proposed scope, baseline comparison, expected gains, costs, risks, accountable owner and criteria for stopping or expanding. Be explicit about uncertain assumptions."
      ]
    ]
  },
  "A1": {
    "title": "Getting started",
    "qs": [
      [
        "What shapes the behaviour of an AI assistant?",
        "Separate the underlying model from the assistant and the application around it. Pretraining learns patterns, examples and feedback shape responses, and the application supplies the current instructions and context."
      ],
      [
        "Who owns a business decision made with AI support?",
        "The person relying on the output must check it before acting. An assistant can draft a convincing answer without having the knowledge or context needed to justify it."
      ],
      [
        "What would you check first after an incorrect answer?",
        "State what was expected and inspect the exact information the assistant received. Test whether supplying the missing evidence, changing its placement or clarifying the instruction fixes the problem."
      ]
    ]
  },
  "A2": {
    "title": "Next-token prediction",
    "qs": [
      [
        "Why can an assistant draft a familiar email so effectively?",
        "Training exposes the model to recurring language patterns. Each selected token becomes part of the context for the next prediction. Familiar wording helps with structure, but an invented detail can sound just as natural."
      ],
      [
        "How could you demonstrate variability?",
        "Hold the prompt, model and context fixed and repeat with sampling enabled. A different early token changes the next distribution. Identical replies on a few runs do not establish that the answer is true."
      ],
      [
        "When should exactness be handled outside generation?",
        "When the result follows an exact rule, use a deterministic check on verified inputs. A language model can interpret the request, but a probable continuation does not establish that a calculation is correct."
      ]
    ]
  },
  "A3": {
    "title": "Knowledge",
    "qs": [
      [
        "Why might a model know accounting terminology but miss an internal rule?",
        "Common terminology may occur frequently in training. A private or newly revised rule might never have appeared. Supply the applicable version and check the claim against the relevant clause."
      ],
      [
        "How should an assistant resolve conflicting facts?",
        "Check which source applies to the question and date. If two sources genuinely conflict, explain the conflict and request clarification. A confident tone cannot settle which rule applies."
      ],
      [
        "How would you test the boundary of the model’s knowledge?",
        "Ask the same question with and without a verified passage. Compare the claims with the source. Improvement shows that the passage helped this task. It does not show that the model permanently learned it."
      ]
    ]
  },
  "A4": {
    "title": "Working memory",
    "qs": [
      [
        "Why might a chatbot forget an earlier correction?",
        "The application may omit earlier messages, or the correction may remain in a long context and receive too little attention. Inspect the input actually supplied before attributing the error to memory."
      ],
      [
        "How do you distinguish missing information from overlooked information?",
        "Check the input for the exact passage. If present, keep the question fixed and try the same evidence in a shorter context. Improvement suggests a problem using available information. If absent, investigate how the context was assembled."
      ],
      [
        "How would you prepare context for a complex claim?",
        "Select the applicable rule, its exceptions and the material facts. Retain the wording that determines eligibility, remove unrelated passages and leave space for the reply. Check whether the answer uses the exception."
      ]
    ]
  },
  "A5": {
    "title": "Steerability",
    "qs": [
      [
        "How would you make “review this invoice” testable?",
        "Specify the fields, expected format and evidence needed for each value. Say how missing values should be handled. Check separately whether the reply follows the structure and whether each value matches its source."
      ],
      [
        "What are the limits of a strong instruction?",
        "A clear instruction can change the response format and direct attention to evidence. It cannot make an unavailable fact known. If a necessary fact is absent, ask the assistant to identify the missing information."
      ],
      [
        "What makes a fair comparison of two prompts?",
        "Keep the model, settings, documents and questions fixed. Change only the instruction. Compare responses against the same criteria and repeat trials where wording varies. Check accuracy independently of formatting."
      ]
    ]
  },
  "A6": {
    "title": "Putting it all together and next steps",
    "qs": [
      [
        "Why might an assistant invent a mileage rate?",
        "A familiar question can prompt a plausible continuation even when the current rate is absent. If the rate was supplied, it may have been overlooked. A request for a definite number can discourage an appropriate statement of uncertainty."
      ],
      [
        "How would you isolate the cause?",
        "First inspect the input for the correct rate. If absent, supply it. If present, isolate the relevant clause. Then test a clearer instruction to report missing evidence. Change one condition per comparison and check whether the result holds on another question."
      ],
      [
        "When should the assistant stop trying?",
        "When the evidence still cannot support a decision, state what remains uncertain and identify the missing fact. Ask a person to resolve the conflict before acting. Retest the change on comparable cases."
      ]
    ]
  }
};
