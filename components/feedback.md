# Feedback: snackbar, tooltips, badges, progress and loading indicators

Sources read: 2026-12-30 ([snapshot](../sources/SNAPSHOT.md)). Sizes in dp (`1dp` = `1px` on the web). *Tokens* marks values from the Compose tokens ([component-tokens](../sources/tokens/component-tokens.md)); *site tokens* marks the token tables on m3.material.io, in each page's Specs section.

## Snackbar

Token tables on the site (*site tokens*): [Snackbars](../sources/m3/components_snackbar.md#tokens-snackbars-mdcompsnackbar).

| Part | Value |
| --- | --- |
| Container | `inverse-surface`, corners 4, elevation 3, opaque (slight transparency only if the text stays clearly legible); keep the default colours and shape |
| Height | one line 48, two lines 68 (*tokens* `ContainerHeight`, `LargeContainerHeight`); the page says 48 to **64** on compact windows ([compact breakpoint](../sources/m3/components_snackbar.md#compact-breakpoint)) |
| Text | `inverse-on-surface`, body medium |
| Action | text button, `inverse-primary`, label large |
| Close icon | 24, `inverse-on-surface` |

(*tokens* `SnackbarTokens`)

- **A short, low-priority update about a process** the app performed or will perform. It doesn't block the page and needs no action; high-priority messages are dialogs ([snackbar → usage](../sources/m3/components_snackbar.md#usage), [similar components](../sources/m3/components_snackbar.md#similar-components)).
- **One at a time**; consecutive ones appear one after another, never stacked or side by side; an updated one may replace an outdated one at once ([usage](../sources/m3/components_snackbar.md#usage), [consecutive snackbars](../sources/m3/components_snackbar.md#consecutive-snackbars)).
- **Text** about the process, **one line where possible, two at most on compact**. **No icons, no styled text, no inline links** (use a button or another component) ([text label](../sources/m3/components_snackbar.md#text-label)).
- **Action** ([container](../sources/m3/components_snackbar.md#container), [action](../sources/m3/components_snackbar.md#action), [anatomy](../sources/m3/components_snackbar.md#anatomy)):
  - **At most one action**, a **text button** (Undo, Retry), in a colour distinct from the text.
  - **Never a filled or elevated button.** A Dismiss action is unnecessary.
  - **Never the only way to reach a core task.**
  - A long action may sit on a third line. An optional close button may show.
- **Placement** ([placement](../sources/m3/components_snackbar.md#placement), [responsive layout](../sources/m3/components_snackbar.md#medium--expanded-breakpoints)):
  - At the bottom, in front of the content, nudged up past a FAB or docked toolbar.
  - **Above a FAB**, never in front of or behind it.
  - Never in front of navigation or frequently used targets. Never fully covering a focused element.
  - Full width only when there's no persistent navigation. It may push a FAB up.
  - On compact, it keeps a fixed distance from the sides and bottom.
  - On medium and larger windows, it widens for longer text (40–60 characters a line, single line preferred). It keeps a flexible distance from the trailing edge and is left- or centre-aligned consistently.
  - **Never flush to an edge.**
- **Duration**: without an action it may close after **4–10 s**; **with an action it stays** until used or dismissed ([appearing and disappearing](../sources/m3/components_snackbar.md#appearing-and-disappearing)).
- **On the web an auto-dismissing snackbar is inaccessible on its own**: also show the news **inline**, near what triggered it (Save becomes Saved), **or** give it an action so it doesn't close by itself ([accessibility requirements for web](../sources/m3/components_snackbar.md#accessibility-requirements-for-web)).
- **Focus**: announce it through a **polite live region**. **Don't move focus** to it or trap focus in it. On the web, offer a documented shortcut to reach an actionable snackbar. When it closes, focus returns to the element that triggered it, or the next logical one. A snackbar shown at app launch is announced after the page title. Esc dismisses a focused snackbar ([focus](../sources/m3/components_snackbar.md#focus), [keyboard navigation](../sources/m3/components_snackbar.md#keyboard-navigation), [labeling elements](../sources/m3/components_snackbar.md#labeling-elements)).
- Don't animate other components (a FAB) with the snackbar's animation ([consecutive snackbars](../sources/m3/components_snackbar.md#consecutive-snackbars)).

## Tooltips

Token tables on the site (*site tokens*): [Tooltip - Plain](../sources/m3/components_tooltips.md#tokens-tooltip---plain-mdcompplain-tooltip), [Tooltip - Rich](../sources/m3/components_tooltips.md#tokens-tooltip---rich-mdcomprich-tooltip).

| Variant | Container | Text | Size |
| --- | --- | --- | --- |
| Plain | `inverse-surface`, corners 4 | `inverse-on-surface`, body small | at least 24 high, 8 padding (the page); *tokens*: 8 at the sides, 4 top and bottom, 40–320 wide, 24–56 high, 4 from its element |
| Rich | `surface-container`, corners 12, elevation 2 | subhead `on-surface-variant` title small; text `on-surface-variant` body medium; actions `primary` label large | padding 12 top, 8 bottom, 16 sides |

([tooltips → plain tooltip measurements](../sources/m3/components_tooltips.md#plain-tooltip-measurements), [rich tooltip measurements](../sources/m3/components_tooltips.md#rich-tooltip-measurements); *tokens* `PlainTooltipTokens`, `RichTooltipTokens`)

- **Inside a rich tooltip** (the [specs picture](../sources/m3/components_tooltips.md#rich-tooltip-measurements)): 12 above the subhead, **4** between subhead and text, **12** between text and actions, 8 below; an action's **label lines up with the text** at 16. Open: the sources don't give the action's button size or how far its state layer reaches; an extra small text button (12 side padding) keeps that layer 4 inside the edge.
- **One tooltip shows at a time**: opening one closes another at once, without waiting out its 1.5 s.
- **Plain** tooltips label an element **without text** (icon-only buttons, fields). They're **not needed when the element already has a label**. **Rich** tooltips explain (definitions, a new feature), with an optional one-line subhead and **up to two text buttons**, side by side ([usage](../sources/m3/components_tooltips.md#usage), [anatomy](../sources/m3/components_tooltips.md#rich-tooltip)).
- **Never hide critical information in a tooltip**; use a dialog ([usage](../sources/m3/components_tooltips.md#usage)).
- Plain text stays on one line ([supporting text](../sources/m3/components_tooltips.md#supporting-text)). A rich tooltip's subhead is one line that summarises the message. It's **needed when the tooltip appears by itself** (on page load). The buttons are short and side by side, not stacked ([subhead](../sources/m3/components_tooltips.md#subhead-optional), [text buttons](../sources/m3/components_tooltips.md#text-buttons-optional)).
- **Placement** ([placement](../sources/m3/components_tooltips.md#placement)):
  - A plain tooltip sits **above** its element: **4** away when the element has a visible boundary (a button), **8** when it doesn't (text). In an app bar it sits **below**.
  - A rich tooltip sits at the bottom right, never covering its element, and moves in 8 steps to stay on screen. On desktop it may be centred below.
- **Behaviour**: shown on **hover** (desktop), **long press** (mobile) and focus. It goes **1.5 s** after the pointer leaves. **One at a time.** A **persistent** rich tooltip opens on click or on page load (introducing a feature) and stays until another element is used. **Not on icon buttons** ([behavior](../sources/m3/components_tooltips.md#behavior), [interaction & style](../sources/m3/components_tooltips.md#interaction--style)).
- **Focus** moves top to bottom through a rich tooltip's links and buttons and is never trapped there ([focus order](../sources/m3/components_tooltips.md#focus-order)).
- **Accessibility**: role **tooltip**; elements inside are named by their own rules; **Tab** reaches a rich tooltip's button, **Space** or **Enter** activates it ([labeling elements](../sources/m3/components_tooltips.md#labeling-elements), [keyboard navigation](../sources/m3/components_tooltips.md#keyboard-navigation)).

## Badges

Token tables on the site (*site tokens*): [Badges](../sources/m3/components_badges.md#tokens-badges-mdcompbadge).

| Variant | Size | Colour |
| --- | --- | --- |
| Small (a dot) | 6, corners 3 | `error` |
| Large (a count) | 16 for one digit, up to 16 × 34 at the most characters; corners 8; 4 padding "between badge and text container" (the page's label) | `error`, label `on-error`, label small |

Both fully rounded (*tokens* `BadgeTokens`). From the icon's top trailing corner to the badge's bottom leading corner (height × width): **6 × 6** for a small badge, **14 × 12** for a large one ([badges → measurements](../sources/m3/components_badges.md#measurements)).

- On a **navigation destination's icon** (navigation bar, rail, app bars, tabs): a small badge for an unread notification, a large one for a count or status ([badges → usage](../sources/m3/components_badges.md#usage)).
- **Anchored inside the icon's bounding box at its ending edge, never over the icon**, in a fixed position (mirrored in RTL); a growing count keeps the placement ([container](../sources/m3/components_badges.md#container)).
- **At most four characters**, a + included (`999+`); never cut off or colliding ([label text](../sources/m3/components_badges.md#label-text)).
- A small badge where space is tight (app bars); a large badge where nothing collides (a rail), or at the trailing edge when text follows ([placement](../sources/m3/components_badges.md#placement)).
- **Keep the default colours**; custom ones need 3:1. An unread badge **disappears once its destination is selected** ([container](../sources/m3/components_badges.md#container), [interaction & style](../sources/m3/components_badges.md#interaction--style)).
- **Accessible name**: read after its destination; a count reads its number, a dot reads **New notification** ([labeling elements](../sources/m3/components_badges.md#labeling-elements)).

## Progress and loading indicators

| Wait | Use |
| --- | --- |
| Under 200 ms | Nothing; show the content |
| 200 ms – 5 s | **Loading indicator** |
| Over 5 s | **Progress indicator** (and consider letting people leave the page) |

([progress indicators → usage](../sources/m3/components_progress-indicators.md#usage), [loading indicator → usage](../sources/m3/components_loading-indicator.md#usage))

### Progress indicators

Token tables on the site (*site tokens*): [Progress Indicator - Common](../sources/m3/components_progress-indicators.md#tokens-progress-indicator---common-mdcompprogress-indicator), [Progress indicator - Linear](../sources/m3/components_progress-indicators.md#tokens-progress-indicator---linear-mdcompprogress-indicatorlinear), [Progress indicator - Circular](../sources/m3/components_progress-indicators.md#tokens-progress-indicator---circular-mdcompprogress-indicatorcircular), [[Deprecated] Progress indicator - Circular](../sources/m3/components_progress-indicators.md#tokens-deprecated-progress-indicator---circular-mdcompcircular-progress-indicator), [[Deprecated] Progress indicator - Linear](../sources/m3/components_progress-indicators.md#tokens-deprecated-progress-indicator---linear-mdcomplinear-progress-indicator).

| Part | Linear | Circular |
| --- | --- | --- |
| Size | 4 high (10 with the wave) | 40 (48 with the wave) |
| Track and indicator | 4 thick, 4 apart | 4 thick, 4 apart |
| Colours | indicator `primary`, track `secondary-container` | same |

(*tokens* `LinearProgressIndicatorTokens`, `CircularProgressIndicatorTokens`, `ProgressIndicatorTokens`)

- The wave (*tokens*): linear amplitude 3 and wavelength 40 (20 when indeterminate); circular amplitude 1.6 and wavelength 15.
- A linear indicator fills the width of what it sits in, inset at least **4** at each end. It **never sits in an element smaller than 40** ([measurements](../sources/m3/components_progress-indicators.md#measurements)).
- A circular one is **24–240**. The very large sizes are only for large and extra-large windows. The wave scales with it ([large screens](../sources/m3/components_progress-indicators.md#large-screens)).
- Track thickness is 4 by default, and configurable in Expressive ([configurations](../sources/m3/components_progress-indicators.md#configurations)).

- **A wait over 5 s lets people leave the page** while the process finishes, where the product allows it; offer that alongside the progress indicator ([usage](../sources/m3/components_progress-indicators.md#usage)).
- **One indicator for a group** of loading items, not one each ([usage](../sources/m3/components_progress-indicators.md#usage)).
- **Linear** along the edge of what loads (the top of the page for the whole page, the expanding edge of a card); **circular** centred on what loads, or in the empty space where new items will appear, **never over existing content** ([placement](../sources/m3/components_progress-indicators.md#placement)).
- **Determinate** must show real progress; **indeterminate** when the time is unknown; switch from indeterminate to determinate when the progress becomes known ([usage](../sources/m3/components_progress-indicators.md#usage)).
- **The same process uses the same variant everywhere** in the product ([same](../sources/m3/components_progress-indicators.md#usage)).
- The active indicator appears as a **dot** at the very start. Linear ones run from the leading to the trailing edge; circular ones run clockwise from the top. The shape is **flat** or **wavy**. Wavy is expressive and suits long processes; it makes the component taller and is less visible when tiny ([active indicator](../sources/m3/components_progress-indicators.md#active-indicator)).
- A **stop indicator** (a 4 dot at the end of a linear determinate track, never on indeterminate or circular ones) is required when the track has under 3:1 contrast with its container or the surface behind it ([stop indicator](../sources/m3/components_progress-indicators.md#stop-indicator)).
- **In a button**: a circular indicator, flat in very small buttons, **in the button's label or icon colour with no track** for 3:1; not on every button in a list ([progress indicators in buttons](../sources/m3/components_progress-indicators.md#progress-indicators-in-buttons)).
- Linear indicators mirror in RTL; circular ones don't ([right-to-left languages](../sources/m3/components_progress-indicators.md#right-to-left-languages)).
- **Accessible name**: role **progressbar**, named by the process and what it affects (Loading news article, Refreshing page) ([labeling elements](../sources/m3/components_progress-indicators.md#labeling-elements)).

### Loading indicator

Token tables on the site (*site tokens*): [Loading indicator](../sources/m3/components_loading-indicator.md#tokens-loading-indicator-mdcomploading-indicator).

| Part | Value |
| --- | --- |
| Size | 48 (the shape 38 inside), any size from **24 to 240** |
| Default | indicator `primary` |
| Contained | a circle of `primary-container`, indicator `on-primary-container` |

([loading indicator → measurements](../sources/m3/components_loading-indicator.md#measurements), [responsive layout](../sources/m3/components_loading-indicator.md#responsive-layout); *tokens* `LoadingIndicatorTokens`)

- For **short, indeterminate waits**; it **replaces the indeterminate circular progress indicator** for those ([usage](../sources/m3/components_loading-indicator.md#usage); [SKILL → M3 Expressive at a glance](../SKILL.md#m3-expressive-at-a-glance)).
- **Never turns into a progress indicator**; to go from unknown to known progress, use an indeterminate then determinate progress indicator ([usage](../sources/m3/components_loading-indicator.md#usage)).
- **Centred** on the page or container that loads, or in the space where new content will appear, not over existing content; may sit in a button ([placement](../sources/m3/components_loading-indicator.md#placement)).
- **Always an ongoing process, never decoration** ([loading indicator](../sources/m3/components_loading-indicator.md)).
- Use the **contained** form over other content and for pull-to-refresh, not directly on a surface ([container](../sources/m3/components_loading-indicator.md#container-optional)).
- **Size**: 48 by default; scale it with the pane or window, keeping the container ratio, between 24 and 240 ([responsive layout](../sources/m3/components_loading-indicator.md#responsive-layout), [larger windows](../sources/m3/components_loading-indicator.md#larger-windows)).
- **Pull-to-refresh** (Jetpack Compose only): at the start of lists, grids and card collections with frequent updates; refreshes only past a threshold, and stays in view until the new content shows ([pull-to-refresh](../sources/m3/components_loading-indicator.md#pull-to-refresh), [threshold requirements](../sources/m3/components_loading-indicator.md#threshold-requirements)).
- In another component (a button) the indicator keeps **3:1** contrast against it. Pull-to-refresh needs a single-pointer alternative, such as a refresh button ([loading indicator → interaction & style](../sources/m3/components_loading-indicator.md#interaction--style)).
- **Accessible name**: as for progress indicators: role **progressbar**, named by its purpose (Refreshing page) ([labeling elements](../sources/m3/components_loading-indicator.md#labeling-elements)).
- The seven shapes, in order: **soft burst, 9-sided cookie, pentagon, pill, sunny, 4-sided cookie, oval** (Compose [`LoadingIndicator.kt`](../sources/tokens/base/LoadingIndicator.kt), `IndeterminateIndicatorPolygons`; the site gives only the count). Their outlines are Compose `MaterialShapes`, which have no web version.
- Its active indicator is a looping morph of seven Material shapes ([active indicator](../sources/m3/components_loading-indicator.md#active-indicator)); the morph API isn't on the web ([foundations → shape](../foundations/shape.md#expressive-shapes-and-morphing)).
