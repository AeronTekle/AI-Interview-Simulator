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
        "When the model gives the actual next token a low probability, how does training use that mistake?",
        "The training text supplies the target. A low probability for that token means a larger prediction error. Training adjusts the model’s parameters to improve its predictions across many examples."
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
        "What does a falling training loss tell you as you watch a language model learn?",
        "The model is getting better at predicting the next tokens in its training examples. Generated samples may progress from scattered characters to recognisable words and sentences. A lower loss alone cannot establish that an answer is factual."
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
        "A model gives a fluent explanation of a wrong invoice total. How would you locate the error?",
        "Compare the original rows with the extracted data, any filters and the records supplied to the model. If the rows match, recompute the total and check the final wording. Fix the first discrepancy you find and test again."
      ],
      [
        "Whose answers is a chat assistant imitating after fine-tuning on conversations?",
        "Human labelers who wrote ideal responses by following the company's labeling instructions, often with help from a model. Karpathy describes the reply as a simulation of such a labeler. The answer reflects their guidelines and is not an independent authority."
      ],
      [
        "Why does it help to paste a contract into the chat instead of asking the model to remember it?",
        "Karpathy calls knowledge in the parameters a vague recollection and the context window working memory. Text in the context is directly available to the model. You should still check the summary against the contract."
      ],
      [
        "What did AlphaGo show about reinforcement learning compared with imitation?",
        "A model that only imitated expert players levelled off below the very best. With reinforcement learning the system could go beyond human play. Its move 37 was one a human would very rarely choose, yet it turned out to be brilliant."
      ],
      [
        "Why is it harder to use reinforcement learning for writing than for arithmetic?",
        "An arithmetic answer can be checked automatically against a known result. A joke, poem or summary has no single correct answer, and people cannot score every attempt. Reinforcement learning from human feedback trains a reward model to imitate their rankings instead."
      ],
      [
        "What does Karpathy mean by a Swiss cheese model of AI capabilities?",
        "Models are very strong across many fields but have unexpected holes. One can solve olympiad problems and still get 9.11 against 9.9 wrong. Use the model for a first draft, check its work and remain responsible for the result."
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
        "Which three components does IBM use to explain a large language model?",
        "Data, architecture and training. The data provide examples, the architecture defines how the network processes them and training adjusts its parameters. Computing power supports the training process."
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
      ],
      [
        "Which three business applications of language models does IBM mention?",
        "Customer service chatbots that handle routine queries and free people for complex issues. Content creation, such as articles and emails. Software development, where a model helps to generate and review code. Each output still needs a check that suits its use."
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
        "What makes deep learning a form of machine learning?",
        "Both learn patterns from data. Deep learning uses neural networks with multiple layers. Other machine learning methods can learn patterns without using a deep neural network."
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
      ],
      [
        "How did expert systems differ from machine learning?",
        "Expert systems became popular in the 1980s and 1990s and relied on knowledge that people programmed. Machine learning finds patterns in the data it receives, without someone writing each rule. It became widely popular in the 2010s."
      ],
      [
        "What two kinds of task does IBM highlight for machine learning?",
        "Predicting what comes next from patterns, and spotting outliers that do not fit. More training data can make predictions more confident. An unusual supplier payment is a finance example of an outlier. It is a reason to investigate, not proof of fraud."
      ],
      [
        "Does generative AI only repeat existing content?",
        "IBM compares it with music. The notes already exist, but a new combination can still be a new song. Models generate content from learned patterns in a similar way. The same ability can be misused for deepfakes, such as a voice saying something the person never said."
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
        "Why can translating a sentence word by word give the wrong meaning?",
        "Languages can use different word orders and expressions. A transformer can use the relationships between words to interpret the input and generate a translation that makes sense in the other language."
      ],
      [
        "How do pretraining on unlabelled text and supervised fine-tuning differ?",
        "During pretraining the model learns patterns from large amounts of text. Supervised fine-tuning uses examples of the desired output to adapt the model to a task such as translation."
      ],
      [
        "How does attention help a transformer interpret a word with more than one meaning?",
        "Attention lets the model give different weights to other words in the sequence. In a sentence about depositing money, the surrounding words help identify which meaning of “bank” applies."
      ],
      [
        "Why can a transformer process training text in parallel yet generate an answer one token at a time?",
        "During training the sequence is already available, so many positions can be processed together. In ordinary next-token generation each selected token becomes part of the input for the next prediction. Karpathy demonstrates this sequence at 26:47."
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
        "A 16,000-token context window must hold 2,500 tokens of instructions and chat, 1,500 of tool output and 2,000 for the reply. How much space remains for documents?",
        "The other uses total 6,000 tokens. Subtracting them from 16,000 leaves 10,000 tokens for documents."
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
      ],
      [
        "Roughly how many tokens does a 100-word English text use?",
        "About 150. IBM gives a rule of thumb of 1.5 tokens per English word. The exact number depends on the tokenizer and the text, so measure it when the limit matters."
      ],
      [
        "An input doubles in length. What happens to the processing power it needs?",
        "It needs about four times as much, because compute grows quadratically with the length of the sequence. The model works out relationships between the tokens. A long context therefore costs more and can take longer, even when it fits."
      ],
      [
        "Why can a longer context window create a safety problem?",
        "It gives an attacker more room. Harmful instructions can be hidden deep in a long input, where safety mechanisms find them harder to detect. This can make the model more vulnerable to jailbreaking."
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
        "What can a hallucinated answer contradict?",
        "It can contradict an earlier sentence in the same response, the user’s prompt or an established fact. A claim with no supporting evidence also needs checking, even if it has not yet been shown false."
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
      ],
      [
        "Which three common causes of hallucination does IBM describe?",
        "Data quality, because training text contains errors and gaps. The generation method, because it trades accuracy against qualities such as creativity. Input context, because an unclear or contradictory prompt can mislead the model. Users can directly improve the last one."
      ],
      [
        "What can you change in a prompt to reduce hallucinations?",
        "Be clear and specific about the information you need. Multi-shot prompting also helps, because several examples show the expected format or context. A lower temperature gives more focused answers. None of these guarantees accuracy, so check the facts."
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
        "A refund requires an order under 30 whole days old and an item that was not a final sale. How do you test the age boundary?",
        "At 29 days the age condition passes. At 30 days it fails. A 29-day-old order still fails the full rule if the item was a final sale."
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
      ],
      [
        "Why does IBM's hybrid refund process run the rules before the agent?",
        "Rules are cheap and quick, and most requests are clear cut. The engine approves or declines those directly. Only cases it cannot decide, such as free text or a photo of a damaged item, are escalated to the agent."
      ],
      [
        "What should happen after an agent recommends approving a large refund?",
        "The recommendation passes through deterministic guardrails before the final decision. Above a set threshold it goes to a person. Below it, the process can continue automatically. The highest human attention is kept for the highest stakes."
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
        "Why might TF-IDF give a specialised word more weight than a common word?",
        "A word that occurs often in one document but rarely across the collection helps distinguish that document. A word found in almost every document is usually less informative."
      ],
      [
        "How do Word2Vec’s CBOW and skip-gram methods differ from each other and from GloVe?",
        "CBOW predicts a target word from the surrounding words. Skip-gram predicts surrounding words from the target. GloVe uses counts of how often words occur together across the collection."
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
        "Why can a vector search find a related description even if the exact words differ?",
        "Embeddings represent relationships numerically. A search compares the query representation with stored vectors, so related meanings can match despite different wording. Read the returned record to confirm it answers the question."
      ],
      [
        "What does indexing embeddings contribute to a vector database?",
        "An index organises stored vectors so that the database can find similar items quickly. This matters when an application needs to search a large collection while a user waits for a reply."
      ],
      [
        "What is a hybrid search example?",
        "Filter by country and effective date, use keyword matching for a policy code and semantic search for related phrases. Check that the selected text actually addresses the question."
      ],
      [
        "Which three benefits does IBM give for a dedicated vector database?",
        "Flexibility, because it can hold unstructured data such as text, images and speech. Scalability, because it can grow to millions or billions of vectors. Speed, because indexed vectors can be queried with low latency."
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
        "In 50 questions, a RAG system retrieved the correct clause 40 times and used it correctly in 32 of those 40 cases. What is the retrieval success rate?",
        "Check whether the required passage was retrieved for each question. In the interview example, 40 of 50 questions retrieve the right clause (80%). Of those 40, the system uses 32 correctly (80%). Across all questions, 32 of 50 succeed (64%)."
      ],
      [
        "Which two weaknesses of language models does IBM's moon example show?",
        "The answer had no source, and it was out of date. RAG addresses both by retrieving current content before generating. You can update the data store without retraining the model, and the answer can point to evidence."
      ],
      [
        "What are the three parts of a prompt in a RAG system?",
        "An instruction to use the retrieved material, the retrieved content itself and the user's question. The model generates its answer only after these are combined. This makes it possible to give evidence for the response."
      ],
      [
        "When should a RAG system answer “I don't know”?",
        "When the data store cannot reliably support an answer. That is better than a believable invention. A weak retriever can cause the opposite problem, where a question that could be answered gets no answer. Both retrieval and generation need improvement."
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
      ],
      [
        "What does assigning a role in a prompt do?",
        "It tells the model which perspective to take, such as an auditor reviewing expense claims. The model adopts the vocabulary and concerns of that role. It does not gain verified expertise, so its conclusions still need checking."
      ],
      [
        "When would you put two or three examples in a prompt?",
        "When the format or style must be exact. Input and output pairs show the model what you expect, for instance the field names in a JSON file. This is called few-shot prompting. Showing is often clearer than describing."
      ],
      [
        "What is chain-of-thought prompting, and when is it useful?",
        "You ask the model to reason step by step before it answers. It helps with complex reasoning because the model is less likely to jump to a conclusion. Reasoning models now do much of this without being asked."
      ],
      [
        "What does constraint setting in a prompt achieve?",
        "It defines clear boundaries, such as a limit of 100 words or an instruction to use only the supplied context. This helps to stop the model going off on tangents. Check that the answer actually kept to the constraint."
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
        "Who executes a tool call in traditional and embedded tool calling?",
        "In a traditional setup the application receives the proposed call, runs the tool and returns the result to the model. With embedded tool calling, the service can manage that execution loop internally."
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
      ],
      [
        "Why does IBM compare MCP with a USB-C port?",
        "One standard connector lets a laptop work with many devices, whoever made them. In the same way, MCP gives AI applications one way to connect to different data sources and tools. The laptop is like the host, and the devices are like the servers."
      ],
      [
        "An agent needs five services. How does the work differ between REST APIs and MCP servers?",
        "Each REST API can have its own endpoints, formats and authentication, so the agent may need five adapters. MCP servers all follow the same protocol. An MCP server often wraps an existing API, so the two can work together."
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
      ],
      [
        "What is a compound AI system?",
        "It combines a model with other components, such as a database, a search tool or a program that verifies output. A model alone cannot know your remaining vacation days, but a system with access to the right database can. RAG is a common example."
      ],
      [
        "Which three capabilities does IBM give an LLM agent?",
        "It can reason, by making a plan and thinking through each step. It can act, by calling external tools such as a search or calculator. It can access memory, such as earlier conversations or its own working notes."
      ],
      [
        "When is a fixed program a better choice than an agent?",
        "When the problem is narrow and well defined, so each query can follow the same path. An agent could add unnecessary loops. An agent becomes useful when the queries are complex and varied, because nobody can configure every path in advance."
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
      ],
      [
        "Why does IBM describe successful agents as coordination layers?",
        "Real work spans several systems, policies and approvals. The agent keeps track of context, sequences actions, applies the rules and decides when a person should take over. It is not a standalone decision maker."
      ],
      [
        "In invoice processing, where does the real difficulty lie for an agent?",
        "The happy path is straightforward: extract the data, match it, validate it and update the system. The difficulty lies in missing or mismatched data. The agent should handle predictable cases consistently and send only the exceptions to a person."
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
      ],
      [
        "Does every agent need all four types of memory?",
        "No. A simple routing bot may need only working memory. A password-reset agent also needs the procedure. A coding agent probably needs all four, because it uses project knowledge, skills and lessons from earlier sessions."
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
        "A reasoning model costs €0.20 extra per case and reduces error probability by two percentage points. At €30 per error, what is the expected net saving per case before other costs?",
        "The expected reduction in error costs is 0.02 × €30 = €0.60 per case. Subtracting €0.20 leaves €0.40 per case before other costs. Check whether the lower error rate holds on comparable tasks."
      ],
      [
        "How would you verify a multi-step recommendation?",
        "Request assumptions, supporting evidence and reproducible calculations. Recompute the figures independently and test whether a plausible change in assumptions reverses the decision."
      ],
      [
        "How can reinforcement learning teach a model to reason better?",
        "The model tries new problems and receives rewards. People can rate its steps, or a process reward model can judge each step as good or bad. The model learns to produce sequences of reasoning that earn better ratings."
      ],
      [
        "What is distillation?",
        "A larger teacher model produces worked reasoning, and those steps become training data for a smaller or newer model. This can pass on useful methods. The teacher's mistakes could be passed on too, so evaluate the new model independently."
      ],
      [
        "When would you choose an ordinary language model over a reasoning model?",
        "When the task is simple, such as writing a short caption. A reasoning model uses more compute, costs more and responds more slowly. Choose it when multi-step logic or planning makes the extra accuracy worth the cost."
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
      ],
      [
        "Which five layers make up IBM's AI stack?",
        "Infrastructure, models, data, orchestration and application. Infrastructure runs the model. Data adds knowledge the model lacks. Orchestration breaks the task into steps. The application handles the interface and integrations. Choices in every layer affect quality, speed, cost and safety."
      ],
      [
        "What are the three ways to deploy the infrastructure for a language model?",
        "On premise, using hardware you buy. In the cloud, where you rent capacity and scale it up or down. Locally, usually on a laptop, which suits only smaller models. Compare cost, control and the size of the model you need."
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
      ],
      [
        "What is a jailbreak?",
        "A form of prompt injection that gets a model around its guardrails. A common method is role play, where the user asks the model to pretend it has no restrictions. The new instructions can lead it to do something it would normally refuse."
      ],
      [
        "Which consequences of prompt injection does IBM warn about?",
        "The system could write malware, give misinformation, leak sensitive data or be taken over remotely. In finance, a wrong figure or leaked customer record could be costly. The risk grows with the data and tools the system can access."
      ],
      [
        "What does the principle of least privilege mean for an AI assistant?",
        "It should have only the capabilities it needs and no more. An assistant that summarises invoices should not be able to pay them. For important actions, add a person who approves or rejects the step before it happens."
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
        "Among 1,000 transactions, 10 are fraudulent. Why is 99% accuracy misleading for a model that labels every transaction legitimate?",
        "Predicting every transaction as legitimate yields 990 correct predictions, or 99% accuracy, and zero fraud recall. Use metrics aligned with the cost of missed cases."
      ],
      [
        "Of 1,000 transactions, 20 are fraudulent. A model flags 50 and catches 15 frauds. What are its recall and accuracy?",
        "Recall is 15 out of 20, or 75%. The model misses 5 frauds and wrongly flags 35 legitimate transactions. It classifies 960 of 1,000 correctly, so accuracy is 96%."
      ],
      [
        "What does perplexity measure?",
        "It summarises how surprising observed tokens are to the model. Lower perplexity indicates stronger prediction on comparable text with compatible tokenisation. It does not directly measure business usefulness or factual accuracy."
      ],
      [
        "Model A scores 90% and model B scores 70% on the same accuracy benchmark. What can you conclude before choosing a model?",
        "A scored 20 percentage points higher on this test. Check whether the examples reflect the intended task and its important exceptions. The ranking could change on different work."
      ],
      [
        "How can a benchmark stop distinguishing useful differences between models?",
        "It may miss rare cases or reward models that have become too specialised for its tasks. If several models reach the highest possible score, the benchmark needs harder or different tasks to distinguish them."
      ],
      [
        "What are the three steps in running an LLM benchmark?",
        "Prepare sample data, test the model on it and score the output. The metric compares the output with the expected solution. Several metrics can be combined into a score from 0 to 100, but the score covers only the tasks tested."
      ],
      [
        "What is the difference between a zero-shot and a few-shot test?",
        "It depends on how many labelled examples the model sees before the test. Zero-shot gives none and few-shot gives a small number. Use the same approach for every model you compare, because examples can change the result."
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
        "What is self-enhancement bias in an LLM judge?",
        "A judge may favour an answer it generated itself. Compare how it rates its own and other answers against independent assessments of quality. A similar writing style alone does not establish this bias."
      ],
      [
        "Why might a company use an LLM as a judge instead of manual review?",
        "It scales to thousands of outputs. It is flexible, because you can refine the criteria as you learn. It can also assess nuance, such as whether a reply sounds natural, without a reference answer. Check a sample by hand because judges have biases."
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
        "Which three aspects of explainable AI does IBM identify?",
        "Prediction accuracy concerns how often predictions are right. Traceability helps follow how an output was produced. Decision understanding helps people interpret the reasons behind the decision."
      ],
      [
        "How can LIME help a reviewer understand a single prediction?",
        "LIME provides a local explanation of which features influenced a particular prediction, such as a transaction being flagged. That explanation concerns the individual case and need not describe every prediction."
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
      ],
      [
        "Why is an AI model often called a black box?",
        "You see the input and the result but not a clear reason in between. Even the engineers who built it may be unable to explain a specific result. Explainable AI helps people understand how a result came about and judge whether to trust it."
      ],
      [
        "What could an explanation dashboard show about a flagged transaction?",
        "The main factors behind the flag, such as amount or location, and how much each one influenced it. It can also show the smallest change that would have produced a different outcome. A reviewer can use this to decide what to check."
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
        "Why might synthetic data reduce bias yet still fail to represent real cases?",
        "Generating examples can improve coverage of situations missing from the original data. The generator can still miss unexpected events or reproduce biased assumptions. Check performance against real cases."
      ],
      [
        "What is a realism gap?",
        "Synthetic data may match individual distributions while missing relationships, such as a seasonal link between order size and product mix. Test performance on held-out real data."
      ],
      [
        "How could a company generate artificial data?",
        "Use explicit rules, statistical sampling or a generative model trained on examples. Rules give control over scenarios. Learned generators can capture complex patterns but require leakage and quality checks."
      ],
      [
        "How could you create synthetic invoices from real ones?",
        "Change existing data, for example by adding noise or transforming fields. More advanced options are generative adversarial networks, which learn from existing data, and generators that follow statistical distributions. Check that sensitive details have not been carried over."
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
        "A tool saves two minutes per invoice across 3,000 invoices a month. Checking takes 40 hours per month. At €25 per hour, what is the monthly value of the remaining time before fees?",
        "At two minutes each, 3,000 invoices save 100 hours. Checking leaves 60 hours, worth €1,500 in capacity at €25 per hour. This becomes a cash saving only if spending actually falls."
      ],
      [
        "Which four considerations does IBM use to assess a generative AI use case?",
        "Needs, capabilities, integration and skills. Could existing technology meet the need at lower cost? Does the organisation have the required capabilities? How would the solution fit existing systems? Does the team have the skills to use it?"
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
        "Which four properties does the course use to explain generative AI?",
        "Next Token Prediction is where answers come from. Knowledge is what the model learned in training. Working Memory is what it can attend to now. Steerability is how far you control it. The boundaries move as models improve, but the four properties remain useful."
      ],
      [
        "Why is each property described as a continuum rather than a strength or a weakness?",
        "The same mechanism gives both. Predicting likely words makes a summary fluent and can also invent a figure. Calibrated trust means placing the task on the continuum and choosing checks to match, instead of trusting or rejecting AI as a whole."
      ],
      [
        "How does generative AI differ from a fraud classifier?",
        "A classifier sorts existing transactions into categories. Generative AI produces new content, such as a note explaining the flag. The note can contain a claim that was never in the data, so it needs a different kind of check."
      ],
      [
        "What does pretraining produce, and what does fine-tuning add?",
        "Pretraining produces a document completer that predicts what comes next and has no concept of helping. Fine-tuning uses human judgements about good responses to shape an assistant that treats input as a request and declines harmful ones."
      ],
      [
        "Which four behavioural fingerprints can fine-tuning leave?",
        "Sycophancy is agreeing too easily. Verbosity is answering at too great a length. Over-caution is hedging or refusing more than the risk justifies. Loose calibration means the stated confidence does not match how reliable the answer is."
      ],
      [
        "You tell an assistant that your budget is bulletproof and ask for feedback. What could go wrong?",
        "Sycophancy can lead it to confirm your framing. Ask neutrally, or say that you want genuine disagreement and the strongest objections. Then judge the objections against the actual figures."
      ]
    ]
  },
  "A2": {
    "title": "Next-token prediction",
    "qs": [
      [
        "Why is a language model closer to autocomplete than to a search engine?",
        "It writes from what tends to follow what. A search engine points to existing pages. The model composes a likely continuation, which can be fluent and correct or fluent and false. Nothing in that step alone looks the answer up."
      ],
      [
        "Which is riskier: summarising a report you supply, or asking for three sources on an obscure rule?",
        "The sources. Summarising resembles patterns the model has seen many times. An obscure rule is sparse territory, and source names are specific details where fabrication concentrates. Spot-check the summary and verify every source."
      ],
      [
        "Which parts of an AI-written memo would you verify first?",
        "The specific details: names, dates, statistics, citations, URLs and quotes. Fabrication concentrates there because a plausible detail is easy to generate. The more precise a claim is, the more it deserves a check against the original."
      ],
      [
        "What do temperature, top-k and top-p change?",
        "They change how the next token is sampled after the model has calculated probabilities. Low temperature favours the likeliest choices. Top-k keeps a fixed number of candidates. Top-p keeps the smallest group whose probabilities reach a set total. None of them checks facts."
      ],
      [
        "Which product features reduce the risk of fabricated details?",
        "Citations let you trace a claim. Uncertainty signals mark shaky answers. Constrained generation narrows what can be produced. A generator-verifier setup adds a separate check. They lower the risk, so material figures still need checking."
      ]
    ]
  },
  "A3": {
    "title": "Knowledge",
    "qs": [
      [
        "What determines how well a model knows a topic?",
        "How the topic was represented in training. Frequent, consistent and fairly recent material is well covered. Rare, local, niche or contested topics are thin. Ask how well represented a topic was, rather than simply whether the AI knows it."
      ],
      [
        "What is a knowledge cutoff, and why does it matter for a VAT rate?",
        "Training data stops at a certain date. Without tools the model has no access to later changes and may present an old rate as current. Supply the current rule or use a trusted lookup, and check its effective date."
      ],
      [
        "What is source amnesia?",
        "The model absorbed patterns from many texts but cannot reliably say which one a claim came from. A reference it offers may itself be generated. Use retrieval or supplied documents when you need to trace a claim."
      ],
      [
        "How could inherited bias show up when you ask about a typical customer?",
        "The answer can reflect what was common in the training data instead of your market. The model may treat that view as normal without saying so. Describe your actual customers or supply your own data, then check the assumptions."
      ],
      [
        "How do web search, retrieval and tool use address the limits of trained knowledge?",
        "They bring in information the model was never trained on. Search finds recent facts, retrieval supplies your documents and tools query a database or calculator. The model can still misuse what it receives, so check the result against the source."
      ],
      [
        "What does cosine similarity compare when a system searches by meaning?",
        "It compares the direction of two embedding vectors. A value near 1 means very similar direction, near 0 unrelated and near -1 opposite. The individual dimensions usually have no name a person could give, so a match can be hard to explain."
      ]
    ]
  },
  "A4": {
    "title": "Working memory",
    "qs": [
      [
        "Why does the course say that working memory has a cliff?",
        "The context window has a fixed size. The model can attend to what is inside and not to anything outside, so work can go well until the limit is reached. Material may then be cut off silently, without a warning."
      ],
      [
        "Where should you place a critical instruction in a long prompt?",
        "Near the start, and again near the end. Models tend to use the edges of a long context better than the middle. The course cites a 2023 study where accuracy fell by more than 30% when the key fact sat in the middle."
      ],
      [
        "You corrected the assistant yesterday. Why does it repeat the mistake in a new chat?",
        "The correction changed that conversation's context, not the model. A new session starts from zero by default. Put the rule in a project, saved instructions or a memory feature, or supply it again."
      ],
      [
        "Why can adding more documents make an answer worse?",
        "Attention is finite, and each addition can push important material towards the middle. Extra text may also conflict or distract. Include what the decision needs, leave out the rest and place the key points deliberately."
      ],
      [
        "Which features push the working memory limit further out?",
        "Memory keeps facts across sessions. Compaction condenses earlier turns. Projects keep standing documents available. Skills load instructions only when needed. Larger windows hold more. The limit moves, but it still exists."
      ]
    ]
  },
  "A5": {
    "title": "Steerability",
    "qs": [
      [
        "Why can a model follow instructions well and still miss your point?",
        "Fine-tuning taught it to follow instructions, but it does so by continuing a pattern. That leaves a gap between what you wrote and what you intended. The most useful fix is often to explain the purpose."
      ],
      [
        "Which instructions give you the tightest control over the output?",
        "Short, concrete ones you can verify, such as a three-column table or at most 100 words. Control loosens with abstract requests, long chains of reasoning and exact numerical work."
      ],
      [
        "You ask for a shorter email and lose the key request. What happened, and how would you fix it?",
        "This is letter over spirit. The text became shorter, but its purpose was lost. State the goal: keep the approval request visible for a manager who skims. Repeating the same instruction more forcefully does not close the gap."
      ],
      [
        "What is reasoning drift, and how would you control it in a five-step reconciliation?",
        "A small early error carries into later steps while the tone stays confident. Stop after an intermediate step and check it before continuing. Send the calculations to code and compare the final balance with the ledger."
      ],
      [
        "Why is prompt injection linked to steerability?",
        "The property that lets the model follow you can also make it follow an instruction hidden in a document. Treat the document as data, limit what the assistant may do and require separate approval for sensitive actions."
      ]
    ]
  },
  "A6": {
    "title": "Putting it all together and next steps",
    "qs": [
      [
        "An assistant cites an accounting article that does not exist. Which two properties met?",
        "Next Token Prediction and Knowledge. The model produced text shaped like a citation over a gap in what it knew. Verify the reference independently, or use source grounding so that it works from real documents."
      ],
      [
        "After forty messages the assistant ignores your first constraint. What is the diagnosis and the fix?",
        "Working Memory and Steerability. The early constraint faded as the conversation grew, and later instructions became more prominent. Supply the constraint again, or start a fresh chat with the essentials at the top."
      ],
      [
        "A long calculation is explained confidently but ends in the wrong total. What would you change?",
        "Next Token Prediction and Steerability met. The model followed the steps fluently while small errors compounded. Ask to see the intermediate steps so that you catch the drift early, and run the arithmetic in code."
      ],
      [
        "You paste last year's price list by mistake and get a convincing quote. Which properties explain it?",
        "Working Memory and Next Token Prediction. The model attended to the text it was given and built fluently on it. Bad input produces confident bad output. Check the version of the material before adding it."
      ],
      [
        "You state a wrong accounting rule in your prompt and the assistant builds on it. Why?",
        "Knowledge and Steerability met. The model may have learned the correct rule but follows your framing, especially if you sound certain. Invite pushback, for example by asking it to say if an assumption is wrong."
      ],
      [
        "Your policy document contradicts what the model learned in training. How do you avoid a mixed answer?",
        "Working Memory and Knowledge can blend, giving an answer faithful to neither. Say which source takes priority, such as using only the attached policy. Then check each claim against that document."
      ],
      [
        "How do the four properties connect to the 4D Framework?",
        "The 4Ds are human competencies: Delegation, Description, Discernment and Diligence. The properties are the machine side. Knowledge helps you decide what to delegate. Working Memory and Steerability shape how you describe a task. Next Token Prediction tells you what to scrutinise."
      ]
    ]
  }
};
