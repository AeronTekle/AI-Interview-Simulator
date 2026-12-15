# AI job interview simulator

Practise explaining AI to a hiring manager for a junior business analyst role. The website is a two-question warm-up. The local project runs a longer, adaptive interview.

## Local project

Open this folder as its **own project** in ChatGPT desktop with Codex or a compatible coding assistant that reads AGENTS.md. Keep the hidden .agents folder in place. In a new project chat, say **Start an interview**. Answer one question per turn. Aim for 40–50 seconds per answer. You can ask for clarification, skip a question, pause or end early.

The interviewer starts with a basic concept, then moves through an explanation, a business application, a failure and a decision. A typical run has five questions. The pace targets about five minutes of speech. The instructions also allow a short follow-up. At the end, the interviewer explains strengths, gaps, mistakes and what to revisit. It saves the complete dialogue as a Markdown file in practice/. Only submit a complete session. Your chat assistant supplies the model. The files and retrieval code run locally, and the assistant may use an online service.

### Knowledge base

- [Course notes](knowledge/course.md) cover the six public modules of Anthropic Academy’s AI Capabilities and Limitations and Karpathy’s training and inference examples.
- [Source cards](knowledge/videos.json) contain original summaries, questions, misconception checks and timestamped links from Karpathy and all 24 IBM videos. They are sufficient to use the project after cloning.
- The private study copy uses 25 caption files in knowledge/transcripts/. They are excluded from Git along with all practice sessions. The Karpathy export stops at 3:03:47. The remaining section is covered in the study notes. Public copies use the same source cards without redistributing the captions.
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

## Website

Open the [live interview](https://aerontekle.github.io/AI-Interview-Simulator/). Answer each question separately. After the second answer, select **Get feedback**. The default is Gemini 3.1 Flash-Lite through a server-side API connection. Visitors do not enter a key. Choose **Save transcript** before leaving the page or **Practise again** for another scenario.

Only the scenario number and the two answers go to the server. It validates the request, adds the matching questions and grading guide, then asks Google Gemini for feedback. The server stores its API key as a hosted secret and tracks aggregate request counts only. Avoid real personal or company information. Check the feedback against the linked materials.

The shared service accepts at most four requests per minute and 20 per UTC day. Google's own quota may be lower. In a supported desktop Chrome browser, **AI settings** also offers on-device feedback. This option may need a model download and can be used with a local copy of docs/index.html. The cloud option requires the live website.

## Checks

Run `python3 tests/project.py` and `node tests/website.cjs` (Node 20+). These offline checks use temporary data and mocked model responses. They do not measure model accuracy or spend API quota.
