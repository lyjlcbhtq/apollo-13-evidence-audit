"""Check the published audit against a fresh replay from the installed original project."""

import argparse
import hashlib
import json
from pathlib import Path
import subprocess


def check(original, revised=False):
    root = Path(__file__).resolve().parent
    fixture = root / "FROZEN_QUESTIONS.json"
    filename = "revised-receipts.json" if revised else "receipts.json"
    report = json.loads((root / "site" / filename).read_text(encoding="utf-8"))
    if hashlib.sha256(fixture.read_bytes()).hexdigest() != report['fixtureSha256']:
        raise ValueError('The frozen question file differs from the published fixture.')
    replay = subprocess.run(
        ['node', 'reviews/replay_questions.mjs', str(fixture)],
        cwd=original, check=True, stdout=subprocess.PIPE, encoding='utf-8',
    )
    result = json.loads(replay.stdout)
    if result['storeSha256'] != report['archiveSha256']:
        raise ValueError('The replay used another archive.')
    fresh = {q['id']: q for q in result['questions']}
    if set(fresh) != {case['id'] for case in report['cases']}:
        raise ValueError('The replay and the report contain different cases.')
    for case in report['cases']:
        row = fresh[case['id']]
        for field in ('question', 'expected', 'status', 'answer'):
            if row[field] != case[field]:
                raise ValueError(f"{case['id']}: {field} differs from the replay.")
        fields = ('id', 'path', 'url', 'locator')
        stored = [tuple(e[k] for k in fields) + (e['origin'],) for e in case['evidence']]
        actual = [tuple(e[k] for k in fields) + (e['why'],) for e in row['evidence']]
        if stored != actual:
            raise ValueError(f"{case['id']}: retrieved evidence differs from the replay.")
    print(f"Verified {len(fresh)} literal responses and their evidence paths.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('original', type=Path, help='Path to the installed Flight Recorder repository')
    parser.add_argument("--revised", action="store_true", help="Compare the December 11 receipts with the revised code")
    args = parser.parse_args()
    check(args.original.resolve(), args.revised)
