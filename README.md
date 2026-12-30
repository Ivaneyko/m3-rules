# m3-rules

Material 3 Expressive rules for AI coding agents and the people working with them, taken from [m3.material.io](https://m3.material.io) and the Material 3 tokens, written for the web.

Start with [SKILL.md](SKILL.md): it routes a task to the one or two files it needs and states the source contract every rule follows.

## What's here

| Path | What |
| --- | --- |
| `SKILL.md` | The entry point, in [Agent Skills](https://agentskills.io) format: which file to read for a task, the source contract, the M3 Expressive status |
| `foundations/` | States, colour roles, typography, shape, elevation, motion, layout, icons and accessibility, input methods, right-to-left, writing, design tokens |
| `components/` | Each component: when to use it, its spec values, its guidelines, accessibility, and the sources |
| `patterns/` | Choosing a component, placing feedback, forms, adaptive layouts, anti-patterns |
| `sources/` | The snapshot every rule is checked against ([SNAPSHOT](sources/SNAPSHOT.md)) |
| `scripts/` | `refresh-*` take a new snapshot; `validate.mjs` checks the rules against the source contract; `sync.mjs` copies a tagged version into a project; `eval.mjs` runs the test cases |
| `tests/cases/` | Tasks for checking an agent against the rules; `npm run eval` runs and grades them |

These rules are **project-neutral**. They don't name a component library, a theme's colours, a typeface or a product's screens. A project keeps those choices, and any approved departures from the spec, in its own rule files.

## Using it in a project

Copy a tagged version into the project with the sync script, from a clone of this repo:

```sh
npm run sync -- ../my-project                 # the latest tag, into ../my-project/docs/rules/m3
npm run sync -- ../my-project --ref v0.2.0    # a given tag
npm run sync -- ../my-project --dir docs/m3   # another folder
```

It copies `SKILL.md`, `foundations/`, `components/`, `patterns/`, `sources/`, `LICENSE` and `NOTICE.md` as they are at the tag, not the working tree, and writes `.m3-rules.json` with the tag, the commit and the file list. Running it again with a newer tag replaces those files and removes the ones the new tag dropped; other files in the folder stay. It refuses a folder it didn't create.

Point the project's agent instructions at the copied `SKILL.md`. The agent answers from the rule files and asks you before it opens anything in `sources/`, naming the file and section ([SKILL → Reading sources](SKILL.md#reading-sources)). Don't edit the copy: project choices and approved departures from the spec go in the project's own rule files.

## Releases

What changed in each version is in [CHANGELOG.md](CHANGELOG.md). To release: in one PR, set `version` in `package.json` and add the version's section to the changelog; after the merge, tag the merge commit `vX.Y.Z` and publish a GitHub release with that section as its notes.

## Working on it

```sh
npm run validate   # the source contract: sources cited, links and headings resolve, read dates present
npm run refresh    # a new snapshot of m3.material.io and the Compose tokens, then review the diff
npm run eval       # run tests/cases/ against a fresh agent and grade the answers (needs kiro-cli)
```

### Playground

`npm run playground` serves test pages on `http://127.0.0.1:4173`: one per component, listed by the site's categories, and screens that combine them (sign-up, settings, an adaptive store), shown in a viewer at phone, tablet and desktop widths. They show how the rules look; a wrong page means fixing the rule or the page. Each component page starts with when to use the component, where to put it and what to avoid. `tokens.css` is generated from `sources/tokens/base/` and the HTML pages from `scripts/playground-pages.mjs` and `scripts/playground-usage.mjs`, so edit those, not the output. The theme builder generates a colour scheme from a source colour and applies it to every page; it needs `npm install` once, for Google's `material-color-utilities`. The fonts and icons load from Google Fonts. `npm run sync` doesn't copy the playground into projects.

A change to a rule cites the source it comes from. A refresh that changes a source updates every rule file built on it in the same PR, with a new `Sources read` date.

## License

The rules and scripts are MIT ([LICENSE](LICENSE)). The Material Design text is © Google LLC under CC BY 4.0, and the token values are © The Android Open Source Project under Apache 2.0 ([NOTICE](NOTICE.md)).
