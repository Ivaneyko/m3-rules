# Actions: buttons, icon buttons, button groups, split button, FABs

Sources read: 2026-12-30 ([snapshot](../sources/SNAPSHOT.md)). Sizes in dp (`1dp` = `1px` on the web). *Tokens* marks values from the Compose tokens ([component-tokens](../sources/tokens/component-tokens.md)); *site tokens* marks the token tables on m3.material.io, in each page's Specs section.

## Buttons

Token tables on the site (*site tokens*): [Button - Color - Elevated](../sources/m3/components_buttons.md#tokens-button---color---elevated-mdcompbuttonelevated), [Button - Color - Filled](../sources/m3/components_buttons.md#tokens-button---color---filled-mdcompbuttonfilled), [Button - Color - Tonal](../sources/m3/components_buttons.md#tokens-button---color---tonal-mdcompbuttontonal), [Button - Color - Outlined](../sources/m3/components_buttons.md#tokens-button---color---outlined-mdcompbuttonoutlined), [Button - Color - Text](../sources/m3/components_buttons.md#tokens-button---color---text-mdcompbuttontext), [Button - Size - Xsmall](../sources/m3/components_buttons.md#tokens-button---size---xsmall-mdcompbuttonxsmall), [Button - Size - Small](../sources/m3/components_buttons.md#tokens-button---size---small-mdcompbuttonsmall), [Button - Size - Medium](../sources/m3/components_buttons.md#tokens-button---size---medium-mdcompbuttonmedium), [Button - Size - Large](../sources/m3/components_buttons.md#tokens-button---size---large-mdcompbuttonlarge), [Button - Size - Xlarge](../sources/m3/components_buttons.md#tokens-button---size---xlarge-mdcompbuttonxlarge), [[Deprecated] Button - Elevated](../sources/m3/components_buttons.md#tokens-deprecated-button---elevated-mdcompelevated-button), [[Deprecated] Button - Filled](../sources/m3/components_buttons.md#tokens-deprecated-button---filled-mdcompfilled-button), [[Deprecated] Button - Tonal](../sources/m3/components_buttons.md#tokens-deprecated-button---tonal-mdcompfilled-tonal-button), [[Deprecated] Button – Outlined](../sources/m3/components_buttons.md#tokens-deprecated-button--outlined-mdcompoutlined-button), [[Deprecated] Button - Text](../sources/m3/components_buttons.md#tokens-deprecated-button---text-mdcomptext-button).

**Shape motion.** A button's corners **animate, never jump**, both when pressed and when a toggle is selected or unselected ([M3 Expressive update](../sources/m3/components_buttons.md#m3-expressive-update), [shape morph](../sources/m3/components_buttons.md#shape-morph)); connected button groups do the same. Corners are a **fast spatial** spring and colour a fast effects one ([foundations → motion](../foundations/motion.md#springs-components)). For pressed corners the site's tokens give damping **0.9**, stiffness **1400** (`pressed.container.corner-size.motion.spring.*`), the standard scheme's values, although the motion page says components use the expressive one; on the web that is `cubic-bezier(0.27, 1.06, 0.18, 1)` over 350ms ([web curves](../foundations/motion.md#on-the-web-springs-as-curves)). On the web, write a fully round corner as **half the height**, not `9999px`: CSS can't animate smoothly from `9999px`, and beside a small corner it shrinks that corner to 0.

**Variants**: default and **toggle** (selection). **Configurations**: five sizes (XS, S default, M, L, XL), two shapes (round default, square), five colour styles (elevated, filled default, tonal, outlined, text) ([buttons → variants, configurations](../sources/m3/components_buttons.md#configurations)). Small buttons use **16dp** side padding; 24dp is no longer recommended ([M3 Expressive update](../sources/m3/components_buttons.md#m3-expressive-update)).

| Size | Height | Side padding | Icon | Icon–label gap | Outline (outlined) | Square corners | Pressed corners |
| --- | --- | --- | --- | --- | --- | --- | --- |
| XS | 32 | 12 | 20 | 4 | 1 | 12 | 8 |
| S | 40 | 16 | 20 | 8 | 1 | 12 | 8 |
| M | 56 | 24 | 24 | 8 | 1 | 16 | 12 |
| L | 96 | 48 | 32 | 12 | 2 | 28 | 16 |
| XL | 136 | 64 | 40 | 16 | 3 | 28 | 16 |

Round buttons are fully rounded at every size; a selected round toggle takes the square corners, a selected square one turns fully round. Labels: label large (XS, S), title medium (M), headline small (L), headline large (XL) ([corner sizes](../sources/m3/components_buttons.md#corner-sizes), [when selected](../sources/m3/components_buttons.md#when-selected); *tokens* `Button{XSmall…XLarge}Tokens` in [component-tokens](../sources/tokens/component-tokens.md#buttonsmalltokens)).

| Style | Container | Label and icon | Selected toggle | Elevation (rest / hover) |
| --- | --- | --- | --- | --- |
| Filled | `primary` | `on-primary` | unselected `surface-container` with `on-surface-variant`; selected `primary` with `on-primary` | 0 / 1 |
| Tonal | `secondary-container` | `on-secondary-container` | selected `secondary` with `on-secondary` | 0 / 1 |
| Outlined | none, `outline-variant` outline | `on-surface-variant` | selected `inverse-surface` with `inverse-on-surface` | 0 |
| Elevated | `surface-container-low` | `primary` | selected `primary` with `on-primary` | 1 / 2 |
| Text | none (shows only on interaction) | `primary` | no toggle: toggle buttons don't use the text style | 0 |

(*tokens* `FilledButtonTokens`, `FilledTonalButtonTokens`, `OutlinedButtonTokens`, `ElevatedButtonTokens`, `TextButtonTokens` in [component-tokens](../sources/tokens/component-tokens.md#filledbuttontokens); the page's colour table in [buttons → color](../sources/m3/components_buttons.md#color), which also allows other roles when container and text keep 3:1). Disabled: container `on-surface` at 10%; label and icon `on-surface` at 38%; the outlined button's outline stays `outline-variant` (*site tokens* `md.comp.button.*` `disabled.*`, [buttons → color](../sources/m3/components_buttons.md#tokens-button---color---filled-mdcompbuttonfilled); the Compose tokens give the label `on-surface-variant` instead; [foundations → states](../foundations/states.md#disabled)).

**Guidelines** ([buttons → guidelines](../sources/m3/components_buttons.md#usage)):

- **By emphasis** ([color styles](../sources/m3/components_buttons.md#color-styles)):
  - **Filled**: the important, final action that completes a flow (Save, Join now, Confirm). **Ideally one per page.**
  - **Tonal**: a lower-priority action that needs more weight than an outline (Next in onboarding).
  - **Outlined**: important actions that aren't the main one, often beside a filled button.
  - **Text**: the lowest priority, often in cards, dialogs and snackbars.
  - **Elevated**: only when the button must stand out from a busy background.
- Don't overuse buttons; put low-priority actions in overflow menus, icon buttons, chips or links ([usage](../sources/m3/components_buttons.md#usage)).
- **Label**: 1–3 words, **sentence case**, on **one line, never wrapped or truncated** ([label text](../sources/m3/components_buttons.md#label-text)).
- **Width** fits the label and may stretch with the layout, **never narrower than the label**; on large windows constrain it or place it beside other elements so it doesn't become a long bar ([usage](../sources/m3/components_buttons.md#usage), [container](../sources/m3/components_buttons.md#container), [adaptive design](../sources/m3/components_buttons.md#resizing)).
- **Icon**: optional, **one**, at the **leading** side (the right in RTL), never stacked above the label ([icon](../sources/m3/components_buttons.md#icon-optional)).
- Outlined and text buttons depend on colour to be recognised: keep them away from look-alikes (an outlined button looks like a chip) and off busy backgrounds such as images ([label text](../sources/m3/components_buttons.md#label-text), [outlined style](../sources/m3/components_buttons.md#outlined-style)).
- **Never underline a text button**; use a link in body text ([text style](../sources/m3/components_buttons.md#text-style)).
- In dialogs, text buttons align to the **trailing edge** ([text style](../sources/m3/components_buttons.md#text-style)).
- **Toggle buttons** are for binary choices (Save, Favorite): outlined icon when off, filled when on (or a heavier weight); the label length stays about the same in both states ([toggle buttons](../sources/m3/components_buttons.md#toggle-buttons)).
- Icon and label stay grouped and centred as the button widens ([resizing](../sources/m3/components_buttons.md#resizing)).
- **Across window sizes** buttons may move (end-aligned under the content on compact, start-aligned beside it on large), but **keep the same order** for screen readers and the keyboard ([resizing](../sources/m3/components_buttons.md#resizing), [presentation](../sources/m3/components_buttons.md#presentation)).
- **Rapid clicks** (next track): on the web a modified motion curve keeps overlapping animations smooth ([rapid clicks](../sources/m3/components_buttons.md#rapid-clicks)).

- **Every XS (32) and S (40) button keeps a 48 × 48 target, whatever its style** (filled, tonal, outlined, elevated or text): the target reaches past the visible container, and targets sit at least 8 apart ([target areas](../sources/m3/components_buttons.md#target-areas), [foundations → targets](../foundations/icons-and-accessibility.md#targets)).

**Accessibility** ([buttons → accessibility](../sources/m3/components_buttons.md#use-cases)):

- **3:1** against the background, measured on the container (elevated, filled, tonal) or on the label (outlined, text).
- XS and S keep a **48×48** target.
- **Tab** reaches it; **Space or Enter** activates it.
- The accessibility label matches the visible label, with context only when needed.

([interaction & style](../sources/m3/components_buttons.md#interaction--style), [keyboard navigation](../sources/m3/components_buttons.md#keyboard-navigation), [labeling elements](../sources/m3/components_buttons.md#labeling-elements), [target areas](../sources/m3/components_buttons.md#target-areas)).

## Icon buttons

Token tables on the site (*site tokens*): [Icon button - Color - Filled](../sources/m3/components_icon-buttons.md#tokens-icon-button---color---filled-mdcompicon-buttonfilled), [Icon button - Color - Tonal](../sources/m3/components_icon-buttons.md#tokens-icon-button---color---tonal-mdcompicon-buttontonal), [Icon button - Color - Outlined](../sources/m3/components_icon-buttons.md#tokens-icon-button---color---outlined-mdcompicon-buttonoutlined), [Icon button - Color - Standard](../sources/m3/components_icon-buttons.md#tokens-icon-button---color---standard-mdcompicon-buttonstandard), [Icon button - Size - Xsmall](../sources/m3/components_icon-buttons.md#tokens-icon-button---size---xsmall-mdcompicon-buttonxsmall), [Icon button - Size - Small](../sources/m3/components_icon-buttons.md#tokens-icon-button---size---small-mdcompicon-buttonsmall), [Icon button - Size - Medium](../sources/m3/components_icon-buttons.md#tokens-icon-button---size---medium-mdcompicon-buttonmedium), [Icon button - Size - Large](../sources/m3/components_icon-buttons.md#tokens-icon-button---size---large-mdcompicon-buttonlarge), [Icon button - Size - Xlarge](../sources/m3/components_icon-buttons.md#tokens-icon-button---size---xlarge-mdcompicon-buttonxlarge), [[Deprecated] Icon button - Filled](../sources/m3/components_icon-buttons.md#tokens-deprecated-icon-button---filled-mdcompfilled-icon-button), [[Deprecated] Icon button - Tonal](../sources/m3/components_icon-buttons.md#tokens-deprecated-icon-button---tonal-mdcompfilled-tonal-icon-button).

**Variants**: default and toggle. **Colour styles** by emphasis: filled, tonal, outlined, standard. **Five sizes**, **three widths** (narrow, default, wide), round or square ([icon buttons → usage](../sources/m3/components_icon-buttons.md#usage)).

| Size | Height | Icon | Side padding narrow / default / wide | Square corners | Pressed | Selected round → | Outline |
| --- | --- | --- | --- | --- | --- | --- | --- |
| XS | 32 | 20 | 4 / 6 / 10 | 12 | 8 | 12 | 1 |
| S | 40 | 24 | 4 / 8 / 14 | 12 | 8 | 12 | 1 |
| M | 56 | 24 | 12 / 16 / 24 | 16 | 12 | 16 | 1 |
| L | 96 | 32 | 16 / 32 / 48 | 28 | 16 | 28 | 2 |
| XL | 136 | 40 | 32 / 48 / 72 | 28 | 16 | 28 | 3 |

(*tokens* `IconButton{XSmall…XLarge}Tokens`: a selected round button turns square at the "selected round" step, a selected square one turns fully round)

| Style | Container | Icon | Selected toggle | Unselected toggle |
| --- | --- | --- | --- | --- |
| Filled | `primary` | `on-primary` | `primary` / `on-primary` | `surface-container` / `on-surface-variant` |
| Tonal | `secondary-container` | `on-secondary-container` | `secondary` / `on-secondary` | `secondary-container` / `on-secondary-container` |
| Outlined | none, `outline-variant` outline | `on-surface-variant` | `inverse-surface` / `inverse-on-surface` | outline, `on-surface-variant` |
| Standard | none | `on-surface-variant` | icon `primary` | icon `on-surface-variant` |

(*tokens* `FilledIconButtonTokens`, `FilledTonalIconButtonTokens`, `OutlinedIconButtonTokens`, `StandardIconButtonTokens`)

**Guidelines** ([icon buttons → guidelines](../sources/m3/components_icon-buttons.md#usage)):

- **Default** icon buttons open things (a menu, search); **toggle** ones are on/off (Favorite, Bookmark) ([usage](../sources/m3/components_icon-buttons.md#usage)).
- **By emphasis**: **filled** for high-emphasis key actions, used sparingly. **Tonal** sits between filled and outlined, for a secondary action beside a high-emphasis one. **Outlined** for medium emphasis. **Standard** for low emphasis, or on a colourful surface ([color](../sources/m3/components_icon-buttons.md#color)).
- Use size, width and colour for hierarchy; **buttons of similar importance are the same size** ([size & width](../sources/m3/components_icon-buttons.md#size--width)).
- **Icons**: default icon buttons use filled icons; toggles use an outlined icon off and filled on. Without a filled version, a selected icon becomes **semibold** (or bold), so selection never shows by colour alone ([icon](../sources/m3/components_icon-buttons.md#icon), [icon accessibility requirements](../sources/m3/components_icon-buttons.md#icon-accessibility-requirements)).
- Use only a few at once, for common, clear actions; many go in a toolbar or button group ([placement](../sources/m3/components_icon-buttons.md#placement)).
- **On hover an icon button shows a tooltip** describing the action, not the icon's name ([behavior → hover](../sources/m3/components_icon-buttons.md#hover)).
- **No toggle icon button for an action without a selected state** (an overflow menu) ([selection](../sources/m3/components_icon-buttons.md#selection)).
- **Targets at least 48**, also inside another component; the icon **3:1** against its background; **no density by default**, only as an option whose own controls stay 48 × 48 ([target sizes](../sources/m3/components_icon-buttons.md#target-sizes), [layout & density](../sources/m3/components_icon-buttons.md#layout--density), [interaction & style](../sources/m3/components_icon-buttons.md#interaction--style)).
- **Accessible name**: the action it performs (Add to favorites, Send message). **Tab** reaches an enabled icon button, **Space** or **Enter** activates it ([labeling elements](../sources/m3/components_icon-buttons.md#labeling-elements), [keyboard navigation](../sources/m3/components_icon-buttons.md#keyboard-navigation)).

## Button groups

Token tables on the site (*site tokens*): [Button group standard - Size - Xsmall](../sources/m3/components_button-groups.md#tokens-button-group-standard---size---xsmall-mdcompbutton-groupstandardxsmall), [Button group standard - Size - Small](../sources/m3/components_button-groups.md#tokens-button-group-standard---size---small-mdcompbutton-groupstandardsmall), [Button group standard - Size - Medium](../sources/m3/components_button-groups.md#tokens-button-group-standard---size---medium-mdcompbutton-groupstandardmedium), [Button group standard - Size - Large](../sources/m3/components_button-groups.md#tokens-button-group-standard---size---large-mdcompbutton-groupstandardlarge), [Button group standard - Size - Xlarge](../sources/m3/components_button-groups.md#tokens-button-group-standard---size---xlarge-mdcompbutton-groupstandardxlarge), [Button group connected - Size - Xsmall](../sources/m3/components_button-groups.md#tokens-button-group-connected---size---xsmall-mdcompbutton-groupconnectedxsmall), [Button group connected - Size - Small](../sources/m3/components_button-groups.md#tokens-button-group-connected---size---small-mdcompbutton-groupconnectedsmall), [Button group connected - Size - Medium](../sources/m3/components_button-groups.md#tokens-button-group-connected---size---medium-mdcompbutton-groupconnectedmedium), [Button group connected - Size - Large](../sources/m3/components_button-groups.md#tokens-button-group-connected---size---large-mdcompbutton-groupconnectedlarge), [Button group connected - Size - Xlarge](../sources/m3/components_button-groups.md#tokens-button-group-connected---size---xlarge-mdcompbutton-groupconnectedxlarge).

- **Standard group**: related buttons that react to each other. The group hugs its buttons ([button groups → usage](../sources/m3/components_button-groups.md#usage), [container](../sources/m3/components_button-groups.md#container)).
  - Pressing one button changes its width and shape, and the neighbours move (*tokens*: the pressed button widens by 15%, `PressedItemWidthMultiplierPercent`).
  - **Same size and shape for all** by default. Use several sizes only for hero moments, and not often. Use another shape only for a selected button, or to add meaning or contrast.
  - Buttons are **XS 18, S 12, M–XL 8 apart**, keeping 48 targets. Don't reduce that padding at XS and S (*tokens* `StandardButtonGroupSmallTokens`; [measurements](../sources/m3/components_button-groups.md#standard-button-group-1), [interaction & style](../sources/m3/components_button-groups.md#interaction--style)).
- **Connected group**: selecting options, switching views or sorting. **Replaces the segmented button.** Only for **toggle buttons** in single- or multi-select; never when none can be toggled; **never mixed colour styles** ([usage](../sources/m3/components_button-groups.md#usage), [color](../sources/m3/components_button-groups.md#color)).
  - Buttons are **2dp apart** at every size.
  - Outer corners: full in a round group; XS 4, S 8, M 8, L 16, XL 20 in a square group.
  - Inner corners: **XS 4, S 8, M 8, L 16, XL 20** (the page; the site's token table gives XS 8, `md.comp.button-group.connected.xsmall` `inner-corner.corner-size`).
  - Inner corners while pressed: **XS, S and M 4, L 12, XL 16** (*site tokens* `pressed.inner-corner.corner-size`).
  - A selected button's inner corners: **50%** (round) (*tokens* `ConnectedButtonGroupSmallTokens`; [shape](../sources/m3/components_button-groups.md#connected-button-group)).
  - XS and S groups keep **48dp** targets and a **48dp** minimum button width ([minimum widths](../sources/m3/components_button-groups.md#minimum-widths)).
  - **Spans the width** of its page or surface, with a maximum width on large windows ([container](../sources/m3/components_button-groups.md#container)).
- **Height**: a group is as tall as its buttons, XS 32, S 40, M 56, L 96, XL 136 (*site tokens* `md.comp.button-group.*` `container.height`).
- **Colour**: the groups have none of their own; buttons use the filled, tonal, outlined or elevated styles. **Avoid standard icon buttons and text buttons** in a group (no container) ([anatomy → color](../sources/m3/components_button-groups.md#color)).
- **Selection**: single-select, multi-select or selection-required ([configurations](../sources/m3/components_button-groups.md#configurations)).
- Both kinds ([adaptive design](../sources/m3/components_button-groups.md#resizing), [presentation](../sources/m3/components_button-groups.md#presentation)):
  - **One line, never wrapped.** Several groups may be stacked, but they don't interact vertically.
  - Widths are **fixed** per breakpoint, or **flexible**. Use smaller, narrower buttons on compact and larger ones on large windows.
  - On small windows, trailing buttons may collapse into an overflow menu at the end.
  - The main action stays the most prominent at every breakpoint.
  - Don't stretch icon buttons beyond "wide".
- **States**: an unselected button shows enabled, disabled, hovered, focused and pressed; a connected group's selected button shows enabled, hovered, focused and pressed. **Neither group has an error state** ([states](../sources/m3/components_button-groups.md#states)).
- **Labels**: each button's label follows the buttons' label rule above: one line, **never wrapped or truncated** ([labeling elements](../sources/m3/components_button-groups.md#labeling-elements), [buttons → label text](../sources/m3/components_buttons.md#label-text)).
- **Keyboard and names**: the group's container takes no focus and needs no label. **Tab** reaches the group and lands on its first button. **Arrow keys** move between its buttons. **Space** or **Enter** activates. Each button is named like any button or icon button ([initial focus](../sources/m3/components_button-groups.md#initial-focus), [keyboard navigation](../sources/m3/components_button-groups.md#keyboard-navigation), [labeling elements](../sources/m3/components_button-groups.md#labeling-elements)). The page's keyboard table says it differently, **Tab** "navigate between buttons" and the arrows "inside the component"; this rule follows the initial-focus text and its figure.
- **Density**: a group takes the height of the buttons inside it, density included ([density](../sources/m3/components_button-groups.md#density)).

Open: the sources don't say what a connected group does when its labels don't fit a small window, beyond trailing buttons collapsing into an overflow menu ([presentation](../sources/m3/components_button-groups.md#presentation)), or whether a connected group placed beside a label in a row spans the rest of that row ([container](../sources/m3/components_button-groups.md#container)).

## Split button

Token tables on the site (*site tokens*): [Split button - Size - Xsmall](../sources/m3/components_split-button.md#tokens-split-button---size---xsmall-mdcompsplit-buttonxsmall), [Split button - Size - Small](../sources/m3/components_split-button.md#tokens-split-button---size---small-mdcompsplit-buttonsmall), [Split button - Size - Medium](../sources/m3/components_split-button.md#tokens-split-button---size---medium-mdcompsplit-buttonmedium), [Split button - Size - Large](../sources/m3/components_split-button.md#tokens-split-button---size---large-mdcompsplit-buttonlarge), [Split button - Size - Xlarge](../sources/m3/components_split-button.md#tokens-split-button---size---xlarge-mdcompsplit-buttonxlarge), [Button - Color - Elevated](../sources/m3/components_split-button.md#tokens-button---color---elevated-mdcompbuttonelevated), [Button - Color - Filled](../sources/m3/components_split-button.md#tokens-button---color---filled-mdcompbuttonfilled), [Button - Color - Tonal](../sources/m3/components_split-button.md#tokens-button---color---tonal-mdcompbuttontonal), [Button - Color - Outlined](../sources/m3/components_split-button.md#tokens-button---color---outlined-mdcompbuttonoutlined).

A main action plus a menu of related ones, in the button sizes XS–XL and the **elevated, filled, tonal or outlined** styles; **its colour doesn't change when selected**, only a state layer shows ([split button → usage](../sources/m3/components_split-button.md#usage), [configurations](../sources/m3/components_split-button.md#configurations), [color](../sources/m3/components_split-button.md#color)).

| Size | Height | Leading button padding (start / end) | Trailing button padding | Trailing icon | Inner corners (rest / hovered, focused or pressed) |
| --- | --- | --- | --- | --- | --- |
| XS | 32 | 12 / 10 | 13 | 22 | 4 / 8 |
| S | 40 | 16 / 12 | 13 | 22 | 4 / 12 |
| M | 56 | 24 / 24 | 15 | 26 | 4 / 12 |
| L | 96 | 48 / 48 | 29 | 38 | 8 / 20 |
| XL | 136 | 64 / 64 | 43 | 50 | 12 / 20 |

- The two parts are **2dp apart**, with full outer corners.
- The inner corners change on hover, focus and press (*tokens* give the same `InnerHoveredCornerCornerSize` and `InnerPressedCornerCornerSize`; [states](../sources/m3/components_split-button.md#states)).
- When the menu is open, the trailing button's inner corners turn **50%**.
- The trailing button's icon sits optically off-centre when closed (XS and S −1, M −2, L −3, XL −6), and centred when open (*tokens* `SplitButton{XSmall…XLarge}Tokens`; [measurements](../sources/m3/components_split-button.md#measurements)).

- **Size by emphasis**: larger in large windows or for a hero moment; it may differ in size from the buttons beside it. It usually opens a menu; another component (a card) is allowed, an oddly modified menu isn't. Mirrored in RTL ([usage](../sources/m3/components_split-button.md#usage), [anatomy](../sources/m3/components_split-button.md#anatomy)).

- The leading button holds an icon, a label or both. A label is brief, **1–2 words**, with the icon that best matches the action. The trailing button always shows the **expand/collapse icon**. It **rotates 180°** inwards when the menu opens, with the standard motion scheme, not the expressive one ([anatomy](../sources/m3/components_split-button.md#anatomy), [behavior](../sources/m3/components_split-button.md#behavior)).
- The menu opens **4dp** from the button, aligned with the trailing button where possible, otherwise with one of the button's sides ([menu placement](../sources/m3/components_split-button.md#menu-placement)).
- Each part has a **48×48** target.
- Focus goes to the leading button, then the trailing one. **Tab** moves between them; **Space** or **Enter** activates.
- The trailing button's label says more options exist, tied to the main action (Watch later → "More watch options"), and says whether the menu is open.

([split button → accessibility](../sources/m3/components_split-button.md#interaction--style), [labeling elements](../sources/m3/components_split-button.md#labeling-elements), [initial focus](../sources/m3/components_split-button.md#initial-focus), [keyboard navigation](../sources/m3/components_split-button.md#keyboard-navigation)).

## FAB

Token tables on the site (*site tokens*): [FAB - Size - Regular](../sources/m3/components_floating-action-button.md#tokens-fab---size---regular-mdcompfab), [FAB - Size - Medium](../sources/m3/components_floating-action-button.md#tokens-fab---size---medium-mdcompfabmedium), [FAB - Size - Large](../sources/m3/components_floating-action-button.md#tokens-fab---size---large-mdcompfablarge), [FAB - Color - Tonal primary](../sources/m3/components_floating-action-button.md#tokens-fab---color---tonal-primary-mdcompfabprimary-container), [FAB - Color - Tonal secondary](../sources/m3/components_floating-action-button.md#tokens-fab---color---tonal-secondary-mdcompfabsecondary-container), [FAB - Color - Tonal tertiary](../sources/m3/components_floating-action-button.md#tokens-fab---color---tonal-tertiary-mdcompfabtertiary-container), [FAB - Color - Primary](../sources/m3/components_floating-action-button.md#tokens-fab---color---primary-mdcompfabprimary), [FAB - Color - Secondary](../sources/m3/components_floating-action-button.md#tokens-fab---color---secondary-mdcompfabsecondary), [FAB - Color - Tertiary](../sources/m3/components_floating-action-button.md#tokens-fab---color---tertiary-mdcompfabtertiary), [FAB - Color - Surface](../sources/m3/components_floating-action-button.md#tokens-fab---color---surface-mdcompfabsurface).

**Sizes**: FAB, **medium FAB (most recommended)**, large FAB. **The small FAB is no longer recommended** ([FAB → M3 Expressive update](../sources/m3/components_floating-action-button.md#m3-expressive-update), [usage](../sources/m3/components_floating-action-button.md#usage)).

| Size | Container | Icon | Corners |
| --- | --- | --- | --- |
| FAB | 56 | 24 | 16 |
| Medium FAB | 80 | 28 | 20 |
| Large FAB | 96 | 36 | 28 |

(*tokens* `FabBaselineTokens`, `FabMediumTokens`, `FabLargeTokens`; the small FAB in `FabSmallTokens` is 40 with 12 corners)

- **Colour**: tonal `primary-container` / `on-primary-container` or `secondary-container` / `on-secondary-container` (and tertiary), or the solid accent colours (`primary` / `on-primary` and the others). **Elevation 3**, 4 on hover, **0 in a navigation rail** (*tokens* `FabPrimaryContainerTokens`, `FabSecondaryContainerTokens`, `Fab{Primary,Secondary,Tertiary}Tokens`; [M3 Expressive update](../sources/m3/components_floating-action-button.md#m3-expressive-update); [foundations → elevation](../foundations/elevation.md#levels)).
- **For the screen's most important, constructive action** (create, favourite, share, start); **never** a minor, destructive, overflow or unclear action, or a control that belongs in a toolbar ([actions](../sources/m3/components_floating-action-button.md#actions)).
- **At most one per screen**, and not on every screen ([usage](../sources/m3/components_floating-action-button.md#usage)). Never on a card or another component of its own ([adaptive design](../sources/m3/components_floating-action-button.md#adaptive-design)).
- **Placement**: lower right on compact and medium; on expanded, consider the upper left, as in the navigation rail, and test it with users. It may be aligned left, centre or right, above the navigation bar or nested in it, in front of all content ([adaptive design](../sources/m3/components_floating-action-button.md#adaptive-design), [usage](../sources/m3/components_floating-action-button.md#usage)).
- **Surface FABs are no longer recommended.** With a non-default colour, the state layer takes the icon's colour. The icon has **3:1** against the container, and the container stands out from the surface ([M3 Expressive update](../sources/m3/components_floating-action-button.md#m3-expressive-update), [states](../sources/m3/components_floating-action-button.md#states), [interaction & style](../sources/m3/components_floating-action-button.md#interaction--style), [container](../sources/m3/components_floating-action-button.md#container)).
- **Never disabled**: an unavailable action has no FAB ([interaction & style](../sources/m3/components_floating-action-button.md#interaction--style)).
- **Size by context**: the **FAB (56)** is best in compact windows where other actions may be on screen. The **medium FAB** suits most other cases, in compact and medium windows. The **large FAB** suits any window whose layout needs one very prominent action, and expanded and larger windows best ([usage](../sources/m3/components_floating-action-button.md#usage), [adaptive design](../sources/m3/components_floating-action-button.md#adaptive-design)).
- **Motion**:
  - It **stays in place on scroll** ([scrolling](../sources/m3/components_floating-action-button.md#scrolling)).
  - It appears by expanding from its centre ([appearing](../sources/m3/components_floating-action-button.md#appearing)).
  - On a layout change it disappears and reappears, **only if relevant**, in the same place if possible.
  - Switching **tabs** hides it briefly and brings it back as the new content settles. It is never animated with the content ([moving across tabs](../sources/m3/components_floating-action-button.md#moving-across-tabs)).
  - It may expand into a surface (container transform) or a FAB menu ([expanding](../sources/m3/components_floating-action-button.md#expanding)).
- **Accessibility**: named by its action (Compose a new message). **Early in the focus order**: on mobile, after the app bar and navigation bar, before the content. A tooltip on focus on the web. **Tab** reaches it; **Space** or **Enter** activates. It may cover part of another element but **never hides a focus indicator** ([labeling elements](../sources/m3/components_floating-action-button.md#labeling-elements), [focus](../sources/m3/components_floating-action-button.md#focus), [keyboard navigation](../sources/m3/components_floating-action-button.md#keyboard-navigation), [layout & position](../sources/m3/components_floating-action-button.md#layout--position)).
- **Icon**: clear, **filled**; on the web a **tooltip on hover**. No badges over it; no notifications in it, and no action found elsewhere on the screen ([anatomy](../sources/m3/components_floating-action-button.md#anatomy), [icon](../sources/m3/components_floating-action-button.md#icon)).

## Extended FAB

Token tables on the site (*site tokens*): [Extended FAB - Size - Small](../sources/m3/components_extended-fab.md#tokens-extended-fab---size---small-mdcompextended-fabsmall), [Extended FAB - Size - Medium](../sources/m3/components_extended-fab.md#tokens-extended-fab---size---medium-mdcompextended-fabmedium), [Extended FAB - Size - Large](../sources/m3/components_extended-fab.md#tokens-extended-fab---size---large-mdcompextended-fablarge), [Extended FAB - Color - Tonal primary](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---tonal-primary-mdcompextended-fabprimary-container), [Extended FAB - Color - Tonal secondary](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---tonal-secondary-mdcompextended-fabsecondary-container), [Extended FAB - Color - Tonal tertiary](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---tonal-tertiary-mdcompextended-fabtertiary-container), [Extended FAB - Color - Primary](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---primary-mdcompextended-fabprimary), [Extended FAB - Color - Secondary](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---secondary-mdcompextended-fabsecondary), [Extended FAB - Color - Tertiary](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---tertiary-mdcompextended-fabtertiary), [Extended FAB - Size - Baseline](../sources/m3/components_extended-fab.md#tokens-extended-fab---size---baseline-mdcompextended-fab), [Extended FAB - Color - Surface](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---surface-mdcompextended-fabsurface), [Extended FAB - Color - Branded](../sources/m3/components_extended-fab.md#tokens-extended-fab---color---branded-mdcompextended-fabbranded).

| Size | Height | Side padding | Icon | Icon–label gap | Corners |
| --- | --- | --- | --- | --- | --- |
| Small | 56 | 16 | 24 | 8 | 16 |
| Medium | 80 | 26 | 28 | 12 | 20 |
| Large | 96 | 28 | 36 | 16 | 28 |

- Margins **16** ([extended FAB → measurements](../sources/m3/components_extended-fab.md#measurements)).
- Labels: **title medium** (small), title large (medium), headline small (large) (*tokens* `ExtendedFab{Small,Medium,Large}Tokens`).
- Colour: `primary-container` / `on-primary-container` by default, or the secondary and tertiary containers, or `primary` / `on-primary` and the other solid accents. Elevation 3, 4 on hover (*tokens* `ExtendedFabPrimaryContainerTokens`, `ExtendedFabSecondaryContainerTokens`, `ExtendedFabPrimaryTokens`; [extended FAB → color](../sources/m3/components_extended-fab.md#color)).
- The baseline and surface extended FABs are no longer recommended. The small one replaces the baseline ([extended FAB → M3 Expressive update](../sources/m3/components_extended-fab.md#m3-expressive-update)).

The small extended FAB's label is **title medium**: the page says so ([baseline variants](../sources/m3/components_extended-fab.md#baseline-variants)) and the site's token table agrees (`md.comp.extended-fab.small` `label-text`); the Compose `ExtendedFabSmallTokens` still give label large.

- **Size**: the large one can suit a compact window with one prominent action; medium or large in larger windows ([choosing a size](../sources/m3/components_extended-fab.md#choosing-a-size)).
- **Position**: on compact and medium at the bottom, centred or at the trailing edge; from expanded up at the **bottom right in both LTR and RTL**, or in the navigation rail. Its elements mirror in RTL ([breakpoints](../sources/m3/components_extended-fab.md#breakpoints), [right-to-left languages](../sources/m3/components_extended-fab.md#right-to-left-languages)).
- **Motion**: it expands onto the screen (enter and exit) and can expand into any surface (container transform) ([appearing](../sources/m3/components_extended-fab.md#appearing), [expanding](../sources/m3/components_extended-fab.md#expanding)).

- For **long scrolling views** that need the action always available (checkout), or when a label explains the action better than an icon ([usage](../sources/m3/components_extended-fab.md#usage)).
- **One per screen**; never one option among several actions (use filled buttons) ([additional emphasis](../sources/m3/components_extended-fab.md#additional-emphasis)).
- Label **1–2 words**, never wrapped or truncated; an icon is optional, **never an icon alone**; the container hugs its content ([anatomy](../sources/m3/components_extended-fab.md#anatomy)).
- Not on toolbars, cards or other containers, not in the upper half of a phone screen, **not with a floating toolbar**, and never over another actionable element ([placement](../sources/m3/components_extended-fab.md#placement), [interaction & style](../sources/m3/components_extended-fab.md#interaction--style)).
- Becomes a FAB when space is short; a FAB in a collapsed rail becomes an extended FAB when the rail expands ([responsive layout](../sources/m3/components_extended-fab.md#responsive-layout)).
- **On scroll** it may shrink to a FAB going down and grow back going up (the FAB page says: on reaching the bottom of the view) (the shape changes, the icon moves to the start, the label fades in) ([scrolling](../sources/m3/components_extended-fab.md#scrolling), [FAB → scrolling](../sources/m3/components_floating-action-button.md#scrolling)).
- **Accessibility**: icon and label are **one focusable element**, early in the focus order, with no tooltip. The accessible name **starts with the visible label's first word** (Create → "Create a new invite"). **Tab** reaches it, **Space** or **Enter** activates ([initial focus](../sources/m3/components_extended-fab.md#initial-focus), [labeling elements](../sources/m3/components_extended-fab.md#labeling-elements), [keyboard navigation](../sources/m3/components_extended-fab.md#keyboard-navigation)).

## FAB menu

Token tables on the site (*site tokens*): [FAB menu - Common](../sources/m3/components_fab-menu.md#tokens-fab-menu---common-mdcompfab-menu), [FAB menu close button - Color - Primary](../sources/m3/components_fab-menu.md#tokens-fab-menu-close-button---color---primary-mdcompfab-menuprimaryclose-button), [FAB menu close button - Color - Secondary](../sources/m3/components_fab-menu.md#tokens-fab-menu-close-button---color---secondary-mdcompfab-menusecondaryclose-button), [FAB menu close button - Color - Tertiary](../sources/m3/components_fab-menu.md#tokens-fab-menu-close-button---color---tertiary-mdcompfab-menutertiaryclose-button), [FAB menu list items - Color - Primary](../sources/m3/components_fab-menu.md#tokens-fab-menu-list-items---color---primary-mdcompfab-menuprimary-container), [FAB menu list items - Color - Secondary](../sources/m3/components_fab-menu.md#tokens-fab-menu-list-items---color---secondary-mdcompfab-menusecondary-container), [FAB menu list items - Color - Tertiary](../sources/m3/components_fab-menu.md#tokens-fab-menu-list-items---color---tertiary-mdcompfab-menutertiary-container).

Replaces the speed dial and stacked small FABs ([FAB menu → M3 Expressive update](../sources/m3/components_fab-menu.md#m3-expressive-update)).

- **Opens only from a FAB**, never from an extended FAB or anything else; appears where the FAB was; aligned to the **trailing edge** (mirrored in RTL) ([usage](../sources/m3/components_fab-menu.md#usage)).
- **2–6 closely related items**, each with a **label** (never removed) and an icon (removed only if needed); items hug their content, no fixed widths, all rounded ([usage](../sources/m3/components_fab-menu.md#usage), [anatomy](../sources/m3/components_fab-menu.md#anatomy)).
- **Not with a floating toolbar or a navigation rail** ([usage](../sources/m3/components_fab-menu.md#usage)).
- The colour set (primary, secondary, tertiary) matches the FAB's ([color sets](../sources/m3/components_fab-menu.md#color-sets)).
- The FAB turns into the **close button**; items enter with the enter-and-exit transition from the FAB's top trailing corner ([appearing](../sources/m3/components_fab-menu.md#appearing)).
- **Focus** stays on the close button when the menu opens, then runs from the top item to the bottom. **Tab** moves on; **Space** or **Enter** activates. **On the web**, follow the FAB and [menu](inputs.md#menus) rules, and name the FAB after the menu it opens. It never hides a focus indicator. On short windows the items scroll behind the close button ([initial focus](../sources/m3/components_fab-menu.md#initial-focus), [keyboard navigation](../sources/m3/components_fab-menu.md#keyboard-navigation), [web](../sources/m3/components_fab-menu.md#web), [appearing](../sources/m3/components_fab-menu.md#appearing), [scrolling](../sources/m3/components_fab-menu.md#scrolling)).
- Margins **16dp**, or **24dp** on large and extra-large windows. It stays anchored to the same corner at every size, with a FAB size suited to the window. **On the web it is a menu component**: it opens **4** from the FAB, with the baseline menu's states and specs ([adaptive layout](../sources/m3/components_fab-menu.md#adaptive-layout), [measurements](../sources/m3/components_fab-menu.md#measurements)).
- Sizes (*tokens* `FabMenuBaselineTokens`): close button 56, fully round, icon 20, elevation 3, 8 from the items; items 56 high, 24 side padding, icon 24, title medium, 8 icon–label gap, **4 between items**, fully round, elevation 0 (as the [elevation page](../sources/m3/styles_elevation.md#component-elevation) lists them).
