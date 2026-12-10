# Flight Recorder — Apollo 13

## Elevator pitch

Ask how the Apollo 13 crew adapted a square air-filter cartridge, inspect the flight records behind the answer, and see which finding disappears when you withhold one connection.

## What it does

Flight Recorder helps teachers, students and researchers trace a historical claim to its source. Its browser workbench contains 20 mission events, 12 people, systems or operations, and seven source publications. Each finding links to a document and a specific passage. A reader can save the question, citations and evidence paths in a receipt that another reader can replay. [Try the guided investigation](https://lyjlcbhtq.github.io/apollo-13-flight-recorder/?demo=1)

## How it uses AI

The public demo retrieves evidence locally. It combines full-text results with cosine similarity from a 96-dimensional mission glossary and hashed terms, follows up to three stored relationships, and assembles an answer from cited records. For a model-assisted follow-up, the local Python edition gives Qwen2.5-1.5B-Instruct a question and a list of neighboring records. The model picks a record, then the application checks the connection in native Relate and retrieves the citation. The 90-second demo includes a real model call. [Watch the demo](https://youtu.be/pUG1QbM8AL4) · [Reproduce the local model run](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/blob/main/reviews/local-inference.md)

## Example input and output

Ask “How did the crew adapt the square carbon dioxide filters?” The four results include Swigert’s report of fitting an Odyssey cartridge to an Aquarius suit hose and the mission report’s cabin readings of 0.1–1.8 mm Hg during use of the supplemental cartridges. Withhold the **verified by** link and repeat the same question. Three records remain, including the assembly report. Restoring the link brings the measured outcome back. [Original result](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/blob/main/qa/final/baseline.json) · [Result with the link withheld](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/blob/main/qa/final/withheld.json)

## Tests and limits

All eight engine and native integration tests passed. After corrections, all 13 previously tested retrieval questions passed as regression checks on this one curated mission. On four separate held-out follow-up questions, Qwen chose a real neighbor four times and the intended record three times. When asked which spacecraft supplied charging power, it chose the command-module restart event. The expected record was Aquarius. [Test report](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/blob/main/qa/TEST_REPORT.md) · [Recorded model selections](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/blob/main/reviews/model-1.5b.json)

## Test the evidence yourself

Does a source that mentions the camera tell you who held it? For AI OpenBuild we froze six new questions and their scoring criteria, replayed the released database, and built an interactive audit of the answers and their citations. Choose a verdict before revealing the reference. In this deliberately difficult set, the public retriever fully answered one of three factual questions. It labelled all three missing-detail results as supported. In the photograph example it accurately credited the crew, while the identity of the individual photographer remained unknown. These six targeted cases expose a failure mode. They do not estimate accuracy across the archive. [Review the six cases](https://lyjlcbhtq.github.io/apollo-13-evidence-audit/site/) · [Reproduce the checks](https://github.com/lyjlcbhtq/apollo-13-evidence-audit/blob/main/CHECKS.md)

## Original work, prior entry and credits

This is a solo student entry from lyjlcbhtq. The workbench was first built for and submitted to the Relate by Neo4j Hackathon on December 10, 2026, during the AI OpenBuild build window. Its six original repository commits span 09:54–12:07 UTC. The evidence graph, browser investigation, receipt verifier, optional local model and narrated demo were part of that first entry. The six-question evaluation and its interactive review page were created for AI OpenBuild. OpenAI Codex and GPT agents performed much of the research, implementation, testing, evaluation, narration scripting and submission drafting under the entrant’s direction. [Original repository and commit history](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/commits/main/) · [Earlier Devpost entry](https://devpost.com/software/flight-recorder-apollo-13)

The original application code uses the MIT license. Relate uses Apache 2.0, and the three bundled typefaces use the SIL Open Font License. The project links its historical summaries to NASA publications. The photograph in the page header is NASA image AS13-59-8500A, credited in the workbench. The optional Qwen weights use Apache 2.0 and are obtained separately. [Project credits](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/blob/main/THIRD_PARTY.md) · [NASA photograph](https://www.nasa.gov/image-article/damage-from-apollo-13-explosion/) · [NASA media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/) · [Qwen license](https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct-GGUF/blob/main/LICENSE)
