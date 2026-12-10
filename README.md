# Apollo 13 Evidence Audit

A source can be relevant and still leave the question unanswered. The crew photographed damage to the service module. Does the record identify who held the camera?

[Open the six-case evidence audit](https://lyjlcbhtq.github.io/apollo-13-evidence-audit/site/) · [Run the original investigation workbench](https://lyjlcbhtq.github.io/apollo-13-flight-recorder/)

This companion to **Flight Recorder — Apollo 13** was created for [AI OpenBuild](https://ai-openbuild.devpost.com/). It lets a reader inspect the verbatim response from a recorded run, read the cited evidence, and decide whether the answer meets the question. The reference verdict and expected facts can then be revealed. The live workbench runs the original retrieval engine independently.

## Evidence and reproducibility

The six [questions and scoring criteria](FROZEN_QUESTIONS.json) were fixed before running them. They were written with access to the archive and earlier tests. The scoring rubric requires a direct answer to the whole question or an explicit acknowledgment when a requested detail is absent. The [case-by-case report](CHECKS.md) records one full answer out of three factual questions and zero explicit abstentions out of three questions about omitted details. The [original workbench](https://github.com/lyjlcbhtq/apollo-13-flight-recorder) includes the replay command and the NASA source credits. This small test focuses on a particular failure mode.

To view the audit locally, run `python -m http.server 8000 --bind 127.0.0.1` here and open `http://127.0.0.1:8000/site/`. The static site uses local files. No API key, installation or model download is required. To compare the published receipts with a fresh run, install the original workbench dependencies, then run `python verify.py /path/to/flight-recorder` from this repository. Original software, data curation, testing and this companion used substantial OpenAI Codex assistance. The [entry statement](ENTRY_TEXT.md) distinguishes the prior Relate submission from the new AI OpenBuild work.
