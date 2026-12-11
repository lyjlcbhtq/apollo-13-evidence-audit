# Apollo 13 evidence audit · independent review, December 11

The revised workbench answers the six original questions, up from one. On the last six questions, which the developer had never seen, it answered all three factual questions and abstained on two of the three unavailable details. The remaining failure matters in practice. When asked for the **radio frequency** of Swigert’s call to Houston, the workbench quoted the call and marked it supported. The case contains no frequency.

[Compare the two runs in the browser](https://lyjlcbhtq.github.io/apollo-13-evidence-audit/site/) · [Run the workbench](https://lyjlcbhtq.github.io/apollo-13-flight-recorder/) · [Original revision](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/tree/c6bc0407abaa25f0d21d0be9dff91e16a8702530) · [Revised engine](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/tree/082b1ea5db2d028749509642c77b2ab6c2648d4a)

| Frozen question set | Original submission | First revised attempt on that set | Shipping revision |
| --- | --- | --- | --- |
| Original six, already known during development | 1/6 | 6/6 | 6/6 |
| First independent set, 6 facts and 6 missing details | 9/12 | 9/12 | 12/12 after feedback |
| Second independent set, 4 facts and 4 missing details | 5/8 | 5/8 | 8/8 after feedback |
| Final independent set, 3 facts and 3 missing details | 5/6 | 5/6 | 5/6, no subsequent tuning |

Each new set was written from the same small archive by a separate AI reviewer, frozen before the next candidate was inspected and kept from the development agent. The original engine and each candidate ran on the same native database, SHA-256 `7cceaeac99a2182505392f02a5b5aaf8b688414d1d544e8faca1f38189a96258`. A factual pass required the complete answer and a matching cited source. An unavailable detail required an explicit acknowledgement. A related citation alone earned no credit. These are small corpus-aware samples.

- **First set.** The initial revision correctly refused the unsupported oxygen-mass question, while incorrectly refusing to name Jack Swigert as the person who reported the first adapter assembly. It also treated a book’s publication year and a panel’s width as supported. The next revision corrected all three. [Questions](runs/2026-12-11/round1-questions.json) · [Original](runs/2026-12-11/round1-original.json) · [First attempt](runs/2026-12-11/round1-first-attempt.json) · [Second attempt](runs/2026-12-11/round1-second-attempt.json) · [Release](runs/2026-12-11/round1-shipped.json)
- **Second set.** The first attempt rejected missing temperatures and designer names more reliably, but mistook “how long afterwards” for a physical length and missed a place-and-date request. It also used a battery’s start time to support a question about electric charge. The shipping revision distinguishes these quantities and answers all eight. [Questions](runs/2026-12-11/round2-questions.json) · [Original](runs/2026-12-11/round2-original.json) · [First attempt](runs/2026-12-11/round2-first-attempt.json) · [Release](runs/2026-12-11/round2-shipped.json)
- **Final set.** Both the original and shipping engines got the gauge reading, alarm and telemetry interruption, and Aquarius’s two supplies right. They abstained on cartridge weight and helicopter registration. Both missed the radio-frequency abstention. [Questions](runs/2026-12-11/round3-questions.json) · [Original](runs/2026-12-11/round3-original.json) · [Release](runs/2026-12-11/round3-shipped.json)

The three independent question files have SHA-256 digests `7a884ef5bfb6ec8bafecd0aea700255672223a2fc468baeb7c3a25186cf6c6dd`, `2422390be8c1c42f3cf7dbf8877c4e80647eaf7ab24d6167ee8d2ea53e975ed8` and `01d363831c605eaf5da46cb388b1442e2da01482ca9bf3bca9c9b4f0c8738a5b`, in test order. Run any fixture from the workbench checkout with `node reviews/replay_questions.mjs /absolute/path/to/questions.json`.
