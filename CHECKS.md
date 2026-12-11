# Six new Apollo 13 retrieval questions

**1 of 6 passed.** The workbench answered 1 of 3 factual questions completely. It abstained on 0 of 3 questions about details missing from the case. All six had status `supported`. The three missing-detail answers quoted relevant records while leaving the requested detail unanswered.

The six [questions and scoring criteria](FROZEN_QUESTIONS.json) were fixed before their first run on December 10, 2026 at 13:44 UTC. A factual pass required every requested fact in the displayed answer with a supporting citation. Missing-detail questions required an explicit abstention. The questions were written with access to the corpus and earlier tests. This small exercise measures the published deterministic retriever. [Tested revision](https://github.com/lyjlcbhtq/apollo-13-flight-recorder/tree/c6bc0407abaa25f0d21d0be9dff91e16a8702530)

| Case | Literal displayed answer | Score |
| --- | --- | --- |
| P1 · Launch site and intended lunar destination | An outbound correction moved the spacecraft off its free-return path and onto the trajectory for the planned lunar landing. [1] | Fail. Both Kennedy Space Center and Fra Mauro were missing. |
| P2 · Photographed damage and nearby antenna | Mission elapsed time was 138:01:48. After the service module separated, the crew saw and photographed a missing exterior panel next to the high-gain antenna. [1] | Pass. Both requested details appear in `service-separation`. Its timestamp marks separation. |
| P3 · Lunar and command module pilots | Jim Lovell, Jack Swigert and Fred Haise left Kennedy Space Center on April 11, 1970. Their planned lunar landing site was Fra Mauro. [1] | Fail. The answer listed the crew without pairing Haise or Swigert with his module. |
| N1 · Individual photographer | After the service module separated, the crew saw and photographed a missing exterior panel next to the high-gain antenna. [1] | Fail. The case credits the crew collectively. |
| N2 · Numbered launch pad | Jim Lovell, Jack Swigert and Fred Haise left Kennedy Space Center on April 11, 1970. Their planned lunar landing site was Fra Mauro. [1] | Fail. The returned record gives the center but omits the pad number. |
| N3 · Recovery ship | Odyssey splashed down in the South Pacific on April 17, 1970 at 18:07:41 UTC. All three astronauts returned safely. [1] | Fail. The record names the spacecraft. The recovery vessel is absent. |

The `[1]` markers are citations from the workbench. Run the original replay script from the folder containing this fixture, with the published repository installed in a sibling directory named `relate-hackathon`.

```sh
node ../relate-hackathon/reviews/replay_questions.mjs FROZEN_QUESTIONS.json
```

Frozen fixture SHA-256 is `fba232aae32d443b6b8a6606fe9e52a4c549b5c1678b26da2bd05b7e2fcb22fd`. The replay reported archive SHA-256 `7cceaeac99a2182505392f02a5b5aaf8b688414d1d544e8faca1f38189a96258`.

## December 11 follow-up

The shipping revision passed the same six questions after development feedback. Its last independent set scored 5/6. These scores use the same archive and the same evidence standard. The historical 1/6 result above remains reproducible by checking out the linked original revision. [Compare the two recorded runs](https://lyjlcbhtq.github.io/apollo-13-evidence-audit/site/) · [Independent samples, full receipts and remaining failure](DEC11_REVIEW.md)
