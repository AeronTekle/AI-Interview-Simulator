# AI job interview simulator

Practise explaining AI to a hiring manager for a junior business analyst role. The website is a two-question warm-up. The local project runs a longer, adaptive interview.

## [Study library](https://aerontekle.github.io/AI-Interview-Simulator/study.html)

Search 284 original revision questions and answers. The 52 Karpathy questions, 198 IBM questions and 34 Anthropic questions cover 31 topics. Video links provide access to the original recording and a suggested starting point for each topic. The Anthropic questions follow the readings and activities in the assigned course.

Try explaining an idea in 45 seconds. Apply it to a decision and give a way to check the outcome. Mark each question Confident or Review again. The progress filter lets you revisit difficult questions. Your marks stay in this browser on this device. For targeted practice, select **Interview on this section**. Only the AI interview uses model requests.

## [Five-minute oral practice](https://aerontekle.github.io/AI-Interview-Simulator/oral.html)

Choose from eight original business scenarios covering all 31 course topics. Answer five questions aloud before opening the worked answers, course links and follow-ups. The clock is optional. This self-study page uses no microphone or API and does not produce an interview transcript.

## Local project

Open this folder as its **own project** in ChatGPT desktop with Codex or a compatible coding assistant that reads AGENTS.md. Keep the hidden .agents folder in place. In a new project chat, say **Start an interview**. Answer one question per turn. Aim for 40–50 seconds per answer. You can ask for clarification, skip a question, pause or end early.

The interviewer starts with a basic concept, then moves through an explanation, a business application, a failure and a decision. A typical run has five questions. The pace targets about five minutes of speech. The instructions also allow a short follow-up. At the end, the interviewer explains strengths, gaps, mistakes and what to revisit. It saves the complete dialogue as a Markdown file in practice/. Only submit a complete session. Your chat assistant supplies the model. The files and retrieval code run locally, and the assistant may use an online service.

### Knowledge base

- [Course notes](knowledge/course.md) cover the readings in all six modules of Anthropic Academy’s AI Capabilities and Limitations and Karpathy’s training and inference examples.
- [Source cards](knowledge/videos.json) contain original summaries, questions, misconception checks and timestamped links from Karpathy and all 24 IBM videos. They are sufficient to use the project after cloning.
- The private study copy uses 25 caption files in knowledge/transcripts/. They are excluded from Git along with all practice sessions. The private Karpathy captions continue through the final line at 3:31:17 using the assigned YouTube transcript. Public copies use the same source cards without redistributing the captions.
- **Get the transcripts.** Run `python3 -m venv .venv && .venv/bin/pip install youtube-transcript-api` and then `.venv/bin/python get_transcripts.py`. The script downloads the captions of the 25 assigned videos to knowledge/transcripts/. YouTube may pause downloads for a few hours. Run the script again later and it continues where it stopped. Until then the interview uses the source cards. Short videos are then read in full during an interview, and Karpathy’s lecture in five-minute parts.
- To attach your own YouTube transcript export, use the card ID as its filename, for example knowledge/transcripts/I09.txt. Include a line reading “Video ID: T-D1OfcDW1M” in the first five lines and start each caption with a timestamp such as [4:17]. The helper checks the ID before using the passage.

### How it runs

[AGENTS.md](AGENTS.md) routes the start request to the [interview skill](.agents/skills/ai-interview/SKILL.md). The Python helper selects sources and writes transcripts. It does not conduct the conversation on its own. It needs Python 3.9 or newer with no external packages. The skill can read the cards directly if Python is unavailable.

| Route | Interview setting |
| --- | --- |
| 1 | Expense policy |
| 2 | Customer email |
| 3 | Document search |
| 4 | Supplier enquiries |
| 5 | Invoice review |
| 6 | Anomaly detection |

Request a setting by name or let the interviewer choose. To inspect evidence outside a session, run `python3 interview.py round 1` or `python3 interview.py read I09` from the project root.

For a closer look, run `python3 study.py search "context window"` or `python3 study.py section I04-4`. The search ranks the same 284 revision questions as the website and searches available local captions in overlapping passages. `python3 study.py check` reports which private caption files are available. Topic references are starting points. Check each match before relying on it.

## Website

Open the [live interview](https://aerontekle.github.io/AI-Interview-Simulator/). Choose a topic or leave **Surprise me** selected. Press **Start interview**. Gemini 3.1 Flash-Lite generates one basic question using a selected course reading or video. After the first answer, it generates a follow-up that tests how the candidate applies the concept. Only after the second answer does it review strengths, omissions, errors and what to study. Select **Save transcript** before leaving the page.

### How the course materials guide the questions

The 31 starting topics come from 24 IBM videos, Karpathy’s talk and six Anthropic course modules. Run `python3 build_course.py` to refresh docs/course.js from knowledge/videos.json and knowledge/course.md. The website uses the study notes. It does not upload transcripts, read private files or send the local project's sample questions to Gemini. The on-device interview uses docs/interview.js and topic summaries. Hosted Gemini interviews use a server-side set of longer notes organised by the section IDs in docs/revision.js. The server receives the chosen section ID and the exchanges needed for each step.

The hosted service selects the first study passage, then uses the actual exchange to rank further sections from that topic and a related topic. Eight numerical sections always show all the figures needed. A follow-up keeps its adaptive wording and gains the missing figures. The same wording goes into the review and the transcript. The review includes an example and compares each response to the question. Each question request must return a single question and the ID of a supporting point. The application checks the ID, topic vocabulary and question format. These checks cannot guarantee correct interpretation. Use the linked course passages in the final review to check the AI. The transcript includes both questions, both answers, feedback, model names, notes and source links.

### Quota and privacy

No personal key is required. In Gemini mode the interview service sends the first answer to Google when generating the follow-up and both answers when grading. Use fictional details. The server stores its API key as a hosted secret and tracks aggregate usage and service status. It does not save interview text.

A normal cloud interview makes three model requests. Simply opening the page uses none. Choose the model before starting a Gemini interview. The shared limits are four requests per minute and 20 per UTC day. Retries also count, and Google may impose lower limits. In a supported desktop Chrome browser, **AI settings** offers on-device interviewing as an alternative. It may require a model download. Cloud mode requires the live site.

## Checks

Run `python3 tests/project.py` and `node tests/website.cjs` (Node 20+). These offline checks use temporary data and mocked model responses. They do not measure model accuracy or spend API quota.
