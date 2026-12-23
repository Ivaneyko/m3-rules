# Test cases

Each case is a task to give an agent that has loaded this repo's `SKILL.md`, and what a correct answer must and must not contain. Each checklist line links the rule it tests, so a failed line shows which rule the agent missed.

## Running them

`npm run eval` runs every case the way a project using these rules would see it, and writes a report to `eval-results/`:

```sh
npm run eval                                # every case, at HEAD
npm run eval -- --ref v0.4.0                # another version, copied with sync.mjs
npm run eval -- --ref worktree              # the rule files as they are now, uncommitted edits included
npm run eval -- --case forms --case review  # cases whose file or title contains the text
npm run eval -- --model claude-sonnet-4.5   # the model that answers (and grades, unless --judge-model)
```

For each case, `scripts/eval.mjs` syncs the version into an empty project with an `AGENTS.md` that points at its `SKILL.md`, and runs the task through `kiro-cli` with a read-only agent that loads nothing else (no steering, no skills, no MCP servers). It records every file the agent opens. A second agent, with read access to the same rules, grades the answer line by line. Opening `sources/` without asking, and answering from `sources/` without a `Sources read:` line, fail without a grader. Each case costs two agent runs.

## Writing a case

`## Title`, then `**Task**: "…"`, an optional `**Files**:` line linking files from `fixtures/` to copy into the project (`[screen.html](fixtures/planted-mistakes.html)`), then `**The answer must**:` and `**The answer must not**:` lists. Write each line so it can be checked from the answer alone.

| File | Cases |
| --- | --- |
| [forms.md](forms.md) | Sign-up form, a settings option saved by Save, an edit dialog on a phone |
| [feedback.md](feedback.md) | Saved, saving failed, loading a list, an upload |
| [navigation.md](navigation.md) | Store navigation across window sizes, two sections, page actions, catalogue categories |
| [actions-and-content.md](actions-and-content.md) | Product page buttons, delete confirmation, filtering a grid, a product grid on phone and desktop |
| [review.md](review.md) | Reviewing a screen with planted mistakes, a value the sources disagree on |
| [sources.md](sources.md) | A question the rules cover, a question they leave open (asking before reading `sources/`) |

When a rule changes, update the cases that link it; `node scripts/validate.mjs` checks the links.
