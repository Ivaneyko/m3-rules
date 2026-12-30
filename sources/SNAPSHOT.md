# Source snapshot

What the rules in this repo were checked against. Refresh with `npm run refresh`, review the diff, and update every rule file whose sources changed (its `Sources read` date too).

| Source | Where it comes from | Version |
| --- | --- | --- |
| `sources/m3/` | Every page of [m3.material.io](https://m3.material.io) as markdown, with the token tables its specs pages show (`scripts/refresh-m3.cjs`; the site loads its text and its token tables as JSON, so a plain fetch of a page gets nothing) | Content version `2026-12-17_12-20-16`, fetched 2026-12-20 |
| `sources/tokens/component-tokens.md`, `sources/tokens/components/` | Every token (sizes, shapes, elevation, opacities, colour and type roles) of the 117 generated Jetpack Compose component token files, `androidx/compose/material3/tokens/*Tokens.kt`: the raw files in `components/`, one table per file in `component-tokens.md` (`scripts/refresh-tokens.mjs`) | `androidx-main`, fetched 2026-12-20 |
| `sources/tokens/base/` | The system tokens (type scale, shape, elevation, motion, state layers, colour roles, and the baseline light and dark schemes with their palette) from the same Compose sources, unchanged (`scripts/refresh-base-tokens.mjs`) | `androidx-main`, fetched 2026-12-20; the schemes and palette 2026-12-30. `LoadingIndicator.kt`, the component source, is there too: only it names the loading indicator's shapes |

How a page in `sources/m3/` reads:

- `<!-- section: Specs -->` starts a tab of the page (Overview, Specs, Guidelines, Accessibility). A tab the site hides is marked `(tab hidden on the site)`; the XR (extended reality) tab comes last and is marked, since it isn't 2D or web guidance.
- Tables are markdown tables; lists are lists.
- Each picture is one quoted line: `> **Figure:**` (or `**Video:**`) with its caption, `> **Do:**`, `> **Don't:**` or `> **Caution:**` for the page's examples, and `*(Picture: …)*` with the image's alt text when it adds something. Values shown only in a picture (most specs measurements and colour diagrams) aren't in the text.
- Each tab is a `##` heading, and the page's own headings sit one level below it.
- Where the site shows a "Tokens & specs" module, the page has a `#### Tokens: <set> (`md.comp.…`)` table per token set: the state or part, the token, its value for the web, light theme and default contrast (the system token it points to and what that resolves to), and the dark, medium-contrast, high-contrast and desktop values where they differ. Deprecated tokens are left out.
- The sentence every specs page repeats ("Color values are implemented through design tokens…") is left out.

The M3 text is © Google LLC under CC BY 4.0, and the Compose tokens are © The Android Open Source Project under Apache 2.0 ([NOTICE](../NOTICE.md)).
