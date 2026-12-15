# AI Capabilities and Limitations

These study notes apply the [six-module Coursera syllabus](https://www.coursera.org/learn/ai-capabilities-and-limitations) and the [public Anthropic Academy lesson descriptions](https://anthropic.skilljar.com/ai-capabilities-and-limitations) to business examples. They do not reproduce the enrolment-only readings. Examples, questions and controls are my own applications.

1. **Getting started.** Separate what a model learned, how its behaviour was refined and what the application supplies today. A polite assistant can be wrong. Diagnose the failure before changing the prompt.
2. **Next Token Prediction.** A likely continuation is useful for drafting a routine reminder. It can also invent a reference number when the format is familiar but the number is missing. Require a missing-value marker and check the record.
3. **Knowledge.** A widely known term is easier to recall than a recent internal policy. Find the dated, authoritative record before making a claim. A prompt asking for certainty cannot install missing facts.
4. **Working Memory.** Relevant text must be available now. It may be omitted, truncated or overlooked. Select the applicable clauses, include exceptions and reserve space for the response. A fresh chat can only use history if the system supplies it.
5. **Steerability.** Specify the task and a testable output. For example, request an invoice ID, amount and supporting line, with null for missing fields. Verify both the structure and the values. A valid format can contain a false value.
6. **When properties collide.** An expense assistant invents a mileage rate. First check whether the current rate was available. Then test a short extract against the whole manual. Finally ask for a quoted rate or “missing”. Keep other inputs fixed to isolate the cause. Check improvement on new claims.

## Karpathy study guide

Use [the assigned talk](https://www.youtube.com/watch?v=7xTGNNLPyMI) alongside card K. The browser’s local caption export ends at 3:03:47. The remaining section is covered here using the [timestamped transcript](https://youtube2text.diguardia.org/v/deep-dive-into-llms-like-chatgpt-7xTGNNLPyMI).

- 12:10 and 26:47. Token boundaries can split words or numbers. The model repeatedly predicts a distribution and a decoding method selects the next piece.
- 1:00:29 and 1:23:28. Demonstrations teach conversational behaviour. A plausible imitation can still supply an invented fact.
- 2:10:12 and 2:51:20. Distinguish tasks with checkable rewards from subjective preferences estimated with a learned reward model.
- [3:03:50](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11030s). Optimizing an imperfect reward too far can increase the score while harming quality. A grader that likes long reports may reward padding.
- [3:10:43](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11443s). The idea of representing inputs in pieces extends beyond written text. More modalities and longer tasks increase the need for oversight.
- [3:15:32](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11732s) and [3:23:25](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=12205s). Preference comparisons help compare systems. Verify performance on the actual task. Pretraining, supervised examples and rewards serve different purposes. Test capabilities directly because tasks that seem easy to a person can still be difficult for a model.
