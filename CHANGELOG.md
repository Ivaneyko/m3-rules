# Changelog

Each version is a git tag (`vX.Y.Z`) on `main`; `npm run sync` copies a tagged version into a project. A minor version adds rules, files or sections; a patch version fixes or completes existing rules.

## 0.5.0 (2026-12-30)

A local playground shows how the rules look, and the rules are filled in where building it showed a gap ([#19](https://github.com/Ivaneyko/m3-rules/issues/19)). The site's content is unchanged (content version `2026-12-17_12-20-16`).

### Added

- `npm run playground`: a page per component with when to use it, screens at phone, tablet and desktop widths, and a theme builder. It isn't copied into projects.
- Button shape motion: corners animate on press and selection, with the spring values and a web curve (`components/actions.md`).
- Spacing inside a rich tooltip, and one tooltip at a time (`components/feedback.md`).
- The loading indicator's seven shapes, in order (`components/feedback.md`).
- The radio button's selected dot and ring (`components/inputs.md`).
- The Compose baseline light and dark colour schemes, the palette and `LoadingIndicator.kt` in `sources/tokens/base/`.

## 0.4.3 (2026-12-30)

A full re-read of the rule files and their sources fixed wrong values, rules stated more broadly than the source, and a few gaps ([#34](https://github.com/Ivaneyko/m3-rules/issues/34)). The sources are unchanged (content version `2026-12-17_12-20-16`).

### Fixed

- A disabled button's label is `on-surface` at 38% (the site's token table), not the Compose tokens' `on-surface-variant` (`components/actions.md`, `foundations/states.md`).
- A rounded docked toolbar is allowed on the web and large screens (`patterns/anti-patterns.md`).
- The four-tab limit applies to fixed tabs on compact windows; use scrollable tabs for more (`components/navigation.md`, `patterns/anti-patterns.md`).
- Contrast levels: medium guarantees 3:1, high emphasises essential elements at 7:1 (`foundations/color.md`).
- Menu group padding is 2 (the site), not 4 (Compose) (`components/inputs.md`).
- A large FAB isn't only for tablets, and the upper left on expanded windows is something to consider and test (`components/actions.md`, `patterns/adaptive-layouts.md`).
- App bar heights 136 and 152 are the heights with a subtitle, and the 80 navigation bar is the baseline one (`components/navigation.md`).
- A disabled filled text field's 4% is the baseline value; the expressive field's is 10% (`foundations/states.md`).
- A wrong colour sentence about scroll fields is gone, and the time picker's sizes are more complete (`components/inputs.md`).
- Medium windows have a fourth reading for navigation (`foundations/layout.md`).

### Added

- Expressive list item corners when hovered, focused and pressed (`components/containment.md`).
- Focus rules for floating and docked panes (`foundations/layout.md`), and the selected item in a two-pane list-detail (`patterns/adaptive-layouts.md`).
- No all-caps text, and no italic sentences (`foundations/writing.md`).
- The baseline extended FAB in the table of replaced components (`SKILL.md`).

### Settled

- The baseline menu's selected item is `surface-container-highest`, from the select's token tables (`components/inputs.md`).

## 0.4.2 (2026-12-23)

The rules are written in plainer language, so smaller models follow them too. Runs of the eval on three models found the gaps ([#32](https://github.com/Ivaneyko/m3-rules/issues/32)).

### Changed

- **Plain-language pass** over every rule file: a bullet that packed several rules into one sentence is now split into one rule per bullet or sentence, with the rule first and its values after it. No value, token or source link was dropped.
- `SKILL.md`: when a rule settles a choice, apply it and name the rule, and ask only about what the rules leave open.
- A browser's own `<input type="date">` isn't an M3 date picker (`components/inputs.md`, `patterns/component-selection.md`, `patterns/anti-patterns.md`). M3 doesn't mention native inputs; the rule says so.
- `patterns/anti-patterns.md`: an `aria-label` alone doesn't replace a visible label; a button drawn smaller than 48 (an S button is 40 high) is fine when its target is 48 × 48.
- `components/containment.md`: the side sheet's width disagreement (400 on the page, 256 in the site's token table) is its own bullet.
- The review case's page uses a plain text field instead of a search field, since a search bar is rightly named by its hint text.

### Eval

The answering model's results; Sonnet 5.5 grades every run.

| Model | v0.4.1 | 0.4.2 |
| --- | --- | --- |
| Claude Haiku 5.5 | 76 / 82 lines, 15 / 19 cases | 80 / 82 lines, 17 / 19 cases |
| Claude Sonnet 5.5 | 82 / 82, 19 / 19 | 81 / 82, 18 / 19 (one case rerun after its grader returned no verdict) |

GPT 6 Luna varied too much between runs (68 to 76 of 82) to measure a change.

## 0.4.1 (2026-12-23)

The test cases now run automatically, and the rules a first baseline run showed agents missing stand out ([#30](https://github.com/Ivaneyko/m3-rules/issues/30)).

### Added

- **`npm run eval`** (`scripts/eval.mjs`): each case in `tests/cases/` runs against a fresh, read-only agent that sees only the synced rules and an `AGENTS.md`, through `kiro-cli`; a second agent with read access to the same rules grades the answer line by line. Opening `sources/` without asking and a missing `Sources read:` line fail without a grader. `--ref worktree` tests uncommitted edits. The report lists failed lines, the files each agent opened and every answer.
- Case files can attach files to the project with a `**Files**:` line; the review case now has a real page with its planted mistakes (`tests/cases/fixtures/planted-mistakes.html`).

### Changed

- Three rules agents missed in the baseline are now bullets of their own, with a matching line in `patterns/anti-patterns.md`: every XS and S button, whatever its style, keeps a 48 × 48 target (`components/actions.md`); a wait over 5 s lets people leave the page (`components/feedback.md`); the app bar holds two actions at most and the rest go in a toolbar, not an overflow menu in the app bar (`components/navigation.md`).
- Case lines that couldn't be checked from the answer alone are reworded (filter chips built on buttons, a date of birth as a plain text field, the section to ask about, an order page without an app bar).

## 0.4.0 (2026-12-23)

The snapshot now carries the token tables m3.material.io shows on its specs pages, and every page reads as clean markdown. Every rule file was checked again, line by line, against the page text, the site's token tables and the Compose tokens.

### Added

- **Token tables in `sources/m3/`**: `scripts/refresh-m3.cjs` fetches each specs page's "Tokens & specs" module (37 components, 52 tables) and writes it into the page's Specs section: every token, the system token it points to and its value for the web, light theme and default contrast, plus dark, contrast and desktop values where they differ. `SKILL.md` puts them right after the page text in the order of sources, ahead of the Compose tokens and the specs pictures.
- **A readable page format**: each tab (Overview, Specs, Guidelines, Accessibility) is a heading; tables and lists are markdown; each picture is one line, marked Do, Don't, Caution, Figure, Video or Card; XR guidance comes last; repeated boilerplate is left out. `sources/SNAPSHOT.md` describes the format. `refresh-m3.cjs json <slug>` prints a page's raw JSON.
- **Every component section links its token tables** on the site, and values the tables give that the rules lacked are added: the keyboard focus indicator (3dp, `secondary`, 2dp outside or 3dp inside), button group heights, chip vertical padding, select menu items, scroll field container and type, date and time picker sizes and type, navigation bar and rail item spacing, the drawer's type, the carousel item outline, the expanding list icon, and the `shadow` role for shadows.
- Rules the sources had: links are underlined; button groups take their buttons' density and show pressed inner corners per size; the extended FAB never sits over another actionable element; menu, switch, checkbox, docked date picker, expressive time picker, full-screen dialog, floating-toolbar FAB, pane drag handle and progress wave values.

### Changed

- **Expressive text fields** in `components/inputs.md`, from the site's `md.comp.text-fields`: corners **12** (not 16), the outlined field's outline `outline-variant`, the raised label and supporting text **label small**, the error state `error-container` with an `error` outline, the keyboard focus ring `primary`. 0.3.1 had read these from the specs pictures.
- **Menus**: item labels label large and supporting text body small, the focused menu's corners 16. **Extended FAB**: the small one's label is title medium.
- **Open notes settled** by the token tables: the small extended FAB's label, the keyboard focus indicator, the tabs indicator corners (3, 3, 0, 0) and heights (48, 64). New Open note: the outer corners of connected text fields.
- `tests/cases/`: the two cases about disagreeing sources use current ones (side sheet width, connected text field corners).
- Sources that disagree are now named: button group XS inner corners, scroll field widths, modal date picker height, side sheet width and divider, the switch's selected icon, tabs indicator corners, navigation rail and drawer colours, toolbar elevation, divider insets.
- Corrected: disabled opacities and colours in `foundations/states.md`, list trailing text (label small) and expressive icons (20), the carousel's accessible name, split button corners on hover and focus, colour contrast levels; the navigation bar's elevation note settled.

### Removed

- The default surface-mapping table in `foundations/color.md`, which wasn't in the source text and contradicted the component tokens.

## 0.3.1 (2026-12-20)

Three of 0.3.0's Open notes settled from the specs pictures of the same content version ([#26](https://github.com/Ivaneyko/m3-rules/issues/26)).

### Changed

- **Expressive text fields** in `components/inputs.md`: 56 high, 8 top and bottom, 16 sides, corners 16; focus shows the caret, the raised label and the clear icon, with no indicator or outline change; hover and error states; connected fields 2 apart with 16 outer and 4 inner corners.
- **Chips**: 8 from the edge to an icon, 4 between the icon and the label, as the tokens say.
- **Tabs** in `components/navigation.md`: 48 and 64 high with the divider inside, as the tokens say.

### Open

- The small extended FAB's label style (title medium on the page, label large in the tokens); the picture doesn't show it.

## 0.3.0 (2026-12-20)

The snapshot refreshed to m3.material.io content version `2026-12-17_12-20-16` and the current Compose tokens, and every component page read again in full ([#24](https://github.com/Ivaneyko/m3-rules/issues/24)).

### Changed

- **Chips** in `components/inputs.md`: M3 Expressive keeps filter and input chips with new corners (12, full when selected) and colours; **assist and suggestion chips become XS buttons**. Multi-action targets, placement, reflow, roles (radio button for single-select chips).
- **Text fields**: the expressive restyle (no active indicator, rounded corners, label inside, `surface-container` fill), filled by default and outlined only for contrast, one variant per page, 20 between fields, connected fields, the alert role for errors; the baseline values kept beside them.
- **Required fields** in `patterns/forms.md` and `components/inputs.md`: every required field is identified, by a note, "Required"/"Optional" supporting text or asterisks. This replaces 0.2.2's rule that a form of only required fields marks none.
- **Buttons**: text buttons are `primary` in the tokens too; XS side padding 12 and icon gap 4; selected toggle shapes; button group spacing per size and no standard icon or text buttons in a group; split button colour styles; large FAB and extended FAB sizes and colour styles; surface FABs no longer recommended.
- **Lists, cards, carousel, dialogs, sheets, dividers**: trailing icons show status only, slots, selection modes, swipe on Android Views only; cards scroll inside only on desktop; carousel item text and counts; the full-screen dialog's confirm is never disabled; bottom sheet drag handle padding 16 and resizing without dragging; side sheets always have a close button; dividers are decorative.
- **Snackbar, tooltips, progress and loading indicators**: placement per window size, plain tooltip token sizes, circular indicators 24–240, loading indicator size and pull-to-refresh.
- **Checkbox, radio, switch, menus, slider, search, date and time pickers**: label colours and density; radio groups can't be cleared; selected menu items and focus; slider inset icons and stop colours; contained search recommended; expressive time pickers, baseline input and dial pickers no longer recommended.
- **Tabs, toolbars, app bars, navigation bar, rail and drawer**: tab heights and divider colour (an Open note), toolbar colours for both variants, search app bar sizes, navigation drawer colours and closing.
- `SKILL.md` → M3 Expressive at a glance lists the newly replaced components; `foundations/typography.md` names Roboto Flex and the semibold weight from the tokens; `foundations/input-methods.md` adds text selection and Esc details.
- `scripts/refresh-base-tokens.mjs` and `scripts/refresh-tokens.mjs` read `StateLayerTokens.kt` (androidx removed `StateTokens.kt`); `component-tokens.md` explains `MeasurementTokens`.

### Open

- Expressive text fields: "fully round" or 16 corners, no height, no focused state in text; chip padding beside an icon (4 or 8); tab heights (47/63 or 48/64); the small extended FAB's label (title medium or label large).

## 0.2.2 (2026-12-10)

A form whose every field is required ([#22](https://github.com/Ivaneyko/m3-rules/issues/22)).

### Changed

- **Required fields** in `patterns/forms.md` and `components/inputs.md`: a form whose every field is required (a sign-in) marks none and has no note, as the text-field page's login example shows; marks are for forms that mix required and optional fields.

## 0.2.1 (2026-11-30)

Button group rules a project needs when building a connected group ([#20](https://github.com/Ivaneyko/m3-rules/issues/20), [#21](https://github.com/Ivaneyko/m3-rules/pull/21)).

### Added

- **Button groups** in `components/actions.md`: the states each group shows (no error state), labels on one line and never truncated, and the open points the sources don't settle (labels that don't fit a small window, a group beside a label in a row).

## 0.2.0 (2026-11-25)

Rules the snapshot had and the rule files left out ([#15](https://github.com/Ivaneyko/m3-rules/issues/15), [#16](https://github.com/Ivaneyko/m3-rules/pull/16)).

### Added

- **Select** (text field with a menu) and **scroll fields** in `components/inputs.md`.
- **Navigation drawer** in `components/navigation.md`, marked no longer recommended, for existing drawers.
- **New foundation files**: `foundations/rtl.md` (right-to-left), `foundations/input-methods.md` (mouse, keyboard, touch, gestures), `foundations/writing.md` (UI text, translation, alt text, truncation, 200% text, notifications), `foundations/tokens.md` (design tokens).
- **Desktop** section in `patterns/adaptive-layouts.md`.
- **Component dimensions**: text field padding and spacing; menu widths and item heights; chip padding; card, carousel, divider, full-screen dialog, sheet, search, slider (XS–XL), tooltip, badge, switch, date and time picker and progress indicator sizes.
- **Keyboard, accessible names and initial focus** for checkbox, radio, switch, chips, menus, slider, search, date and time pickers, lists, cards, carousel, icon buttons, button groups, split button, FABs, dialogs, sheets, tooltips, badges, progress and loading indicators.
- **Behaviour**: menu placement, context menus, submenus and adaptive menus; FAB and extended FAB motion; date picker ranges and date input rules; search results.
- Static and dynamic colour sources in `foundations/color.md`; padding steps and spacers in `foundations/layout.md`; the web implementation status in `SKILL.md`.

### Changed

- The snackbar names the disagreement between the page (two lines 64 high on compact) and the tokens (68).
- Open notes for the checkbox keyboard table (a copy of the chips one) and the alt text length (140 or 125 characters).

### Removed

- The side sheet Open note claiming the padding values had no labels.

## 0.1.2 (2026-11-20)

### Changed

- FAB size by context, connected button group inner corners and minimum width, side sheet bottom actions ([#13](https://github.com/Ivaneyko/m3-rules/issues/13), [#14](https://github.com/Ivaneyko/m3-rules/pull/14)).

## 0.1.1 (2026-11-20)

### Changed

- `SKILL.md` asks before reading `sources/`, one section at a time ([#11](https://github.com/Ivaneyko/m3-rules/issues/11), [#12](https://github.com/Ivaneyko/m3-rules/pull/12)).

## 0.1.0 (2026-11-20)

First version ([#5](https://github.com/Ivaneyko/m3-rules/pull/5)).

- Repository skeleton, the source snapshot of m3.material.io and the Compose tokens, and `npm run validate`.
- Foundations, components, patterns, anti-patterns and test cases.
- `npm run sync` to copy a tagged version into a project.
