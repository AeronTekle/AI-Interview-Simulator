# AI Capabilities and Limitations

The [assigned Anthropic Academy course](https://www.coursera.org/learn/ai-capabilities-and-limitations) lists six modules and thirteen readings, including four practice activities. The public syllabus gives the structure and learning objective. The explanations below connect those headings to the assigned Karpathy and IBM videos. The practice checks are study prompts, not copies of the enrolled readings.

1. **Getting started.** When a response surprises you, first identify the behaviour you expected. Separate what the model learned in training, the assistant behaviour shaped by examples and feedback, and what the current application supplied. A fluent response can still be factually wrong. Check the actual input before deciding where the failure occurred.
2. **Next Token Prediction.** At each step the model assigns probabilities to possible next tokens. A decoding method selects one and the sequence grows. Sampling can produce different wording from the same input. A familiar pattern can also lead to a convincing but unsupported continuation. Repeating an answer does not verify it.
3. **Knowledge.** Distinguish information represented in trained weights from evidence supplied for this request. A model may explain a familiar term while missing a recent change. Check whether the relevant source was available, whether it was current and whether the answer follows from it. Providing a source changes the input without retraining the model.
4. **Working Memory.** The current context has a finite token budget. Instructions, previous messages, retrieved passages and room for the reply all matter. A missing clause and a visible clause that the model overlooked can produce the same error. Compare the original input with a shorter version containing the same clause and its exceptions.
5. **Steerability.** An instruction can influence the task, wording and format of an answer. It cannot supply an absent fact. Keep the evidence fixed, make the required behaviour explicit and compare the results. Check factual support separately from compliance with the requested format.
6. **Putting it all together and next steps.** Several properties can contribute to one failure. A plausible answer may reflect a familiar pattern, missing knowledge, overlooked evidence or an unclear instruction. Change one condition at a time and inspect the effect. A single improved answer is evidence to investigate, not proof of a reliable fix.

## Reading map and oral practice

| Module | Assigned reading topics | Practice check using assigned videos |
| --- | --- | --- |
| 1 | Course introduction, meaning of AI and how AI gets its character | Explain why two assistants can behave differently. Separate pretraining, demonstrations and feedback. Use Karpathy and IBM I01–I02. |
| 2 | Next Token Prediction and Try it out | Repeat a prompt with sampling. Explain how one different token can change what comes next. Use Karpathy at 26:47 and IBM I01. |
| 3 | Knowledge and Try it out | Compare answers with and without a dated source. Identify the specific claim it supports. Use IBM I05 and I09. |
| 4 | Working Memory and Try it out | Keep the question fixed and move the relevant passage. Distinguish context capacity from use of the passage. Use IBM I04 at 10:10. |
| 5 | Steerability and Try it out | Compare a broad request with an explicit instruction while holding the source constant. Explain which difference concerns the prompt and which concerns context. Use IBM I10. |
| 6 | When Properties Collide and Next Steps | Diagnose an unsupported claim, test one explanation, then state what uncertainty remains. Use IBM I04, I05, I09 and I10. |

## Karpathy study guide

Use [the assigned talk](https://www.youtube.com/watch?v=7xTGNNLPyMI) alongside card K. The private copy includes the closing captions through 3:31:17. YouTube’s automatic captions can mishear technical terms. Check the linked recording when wording matters.

- 12:10 and 26:47. Token boundaries can split words or numbers. The model repeatedly predicts a distribution and a decoding method selects the next piece.
- 1:00:29 and 1:23:28. Demonstrations teach conversational behaviour. A plausible imitation can still supply an invented fact.
- 2:10:12 and 2:51:20. Distinguish tasks with checkable rewards from subjective preferences estimated with a learned reward model.
- [3:03:50](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11030s). Optimizing an imperfect reward too far can increase the score while harming quality.
- [3:10:43](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11443s). The idea of representing inputs in pieces extends beyond written text. More modalities and longer tasks increase the need for oversight.
- [3:15:32](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11732s) and [3:23:25](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=12205s). Preference comparisons help compare systems. Verify performance on the actual task. Pretraining, supervised examples and rewards serve different purposes. Test capabilities directly because tasks that seem easy to a person can still be difficult for a model.

- [3:09:02](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11342s). A model can handle advanced mathematics yet fail on a decimal comparison. Performance on one task does not establish reliability on another.
- [3:16:02](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=11762s) and [3:20:02](https://www.youtube.com/watch?v=7xTGNNLPyMI&t=12002s). Access to weights and the ability to run a model on a particular device are separate questions. Model size and numerical precision affect memory needs.
