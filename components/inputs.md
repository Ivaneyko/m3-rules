# Selection and input: text fields, select, checkbox, radio, switch, chips, menus, slider, search, scroll fields, pickers

Sources read: 2026-12-30 ([snapshot](../sources/SNAPSHOT.md)). Sizes in dp (`1dp` = `1px` on the web). *Tokens* marks values from the Compose tokens ([component-tokens](../sources/tokens/component-tokens.md)); *site tokens* marks the token tables on m3.material.io, in each page's Specs section.

## Choosing a selection control

| The user… | Use |
| --- | --- |
| picks several related options from a list | Checkboxes |
| picks one option, **five or fewer**, all shown | Radio buttons |
| picks one option where space matters | A menu (it costs extra taps); in a form, a [select](#select-text-field-with-a-menu) |
| turns a **standalone** setting on or off, taking effect **at once** | Switch |
| picks one of two **opposing** options (list or map view) | Connected button group ([actions](actions.md#button-groups)) |
| filters a collection | Filter chips |

([checkbox → alternate selection controls](../sources/m3/components_checkbox.md#alternate-selection-controls), [radio button → alternate selection controls](../sources/m3/components_radio-button.md#alternate-selection-controls), [switch → usage](../sources/m3/components_switch.md#usage), [chips → filter chips](../sources/m3/components_chips.md#filter-chips))

## Text fields

Token tables on the site (*site tokens*): [Text fields](../sources/m3/components_text-fields.md#tokens-text-fields-mdcomptext-fields), [Text field - Outlined](../sources/m3/components_text-fields.md#tokens-text-field---outlined-mdcompoutlined-text-field), [Text field - Filled](../sources/m3/components_text-fields.md#tokens-text-field---filled-mdcompfilled-text-field), [Text field - Select, outlined](../sources/m3/components_text-fields.md#tokens-text-field---select-outlined-mdcompoutlined-select), [Text field - Select, filled](../sources/m3/components_text-fields.md#tokens-text-field---select-filled-mdcompfilled-select), [Text field - Autocomplete, filled](../sources/m3/components_text-fields.md#tokens-text-field---autocomplete-filled-mdcompfilled-autocomplete), [Text field - Autocomplete, outlined](../sources/m3/components_text-fields.md#tokens-text-field---autocomplete-outlined-mdcompoutlined-autocomplete).

M3 Expressive restyled both variants: **no active indicator**, rounded corners, a compact layout, the outlined field's label placed **inside** like the filled one, the label `on-surface-variant` instead of `primary`, the filled container `surface-container`. Expressive fields are recommended for new designs; baseline ones are still available ([text fields → M3 Expressive update](../sources/m3/components_text-fields.md#m3-expressive-update), [baseline variants](../sources/m3/components_text-fields.md#baseline-variants)).

| Part | Expressive (*site tokens* `md.comp.text-fields`) | Baseline (*site tokens* `md.comp.filled-text-field`, `md.comp.outlined-text-field`) |
| --- | --- | --- |
| Height | at least **56**, also the target | 56 |
| Container | filled: `surface-container`; outlined: `outline-variant` 1; corners **12** (`md.sys.shape.corner.medium`) on all four | filled: `surface-container-highest`, top corners 4, indicator 1 `on-surface-variant`, focused **2** `primary`; outlined: corners 4, `outline` 1, focused **3** `primary` |
| Padding | 8 top and bottom (16 with input text), sides **16**; 16 between an icon and the text; supporting text inset 16, **2** below the field, 16 before the counter | sides 12; supporting text inset 12, 4 below the field |
| Focused | the label moves to the top; the caret (`primary`) and the clear icon appear; the keyboard focus ring is `primary` (`focused.indicator.color`); no active indicator | indicator or outline `primary` |
| Hovered, focused, pressed | state layer `on-surface` (8%, 10%, 10%) | state layer |
| Error | container `error-container`, outline `error`, label, supporting text, trailing icon and caret `error`, state layer `on-error`; input text stays `on-surface` | indicator or outline, label and supporting text `error` |
| Text | input `on-surface` body large; label `on-surface-variant`, **body large in the empty field, label small once raised**; supporting text `on-surface-variant` label small; placeholder `on-surface-variant` | input `on-surface` body large; label `on-surface-variant` body large, focused `primary`; supporting `on-surface-variant` body small |
| Icons | 24, `on-surface-variant` (error trailing icon `error`); images 24 high | 24, `on-surface-variant` |

([anatomy](../sources/m3/components_text-fields.md#anatomy), [color](../sources/m3/components_text-fields.md#color), [states](../sources/m3/components_text-fields.md#states), [measurements](../sources/m3/components_text-fields.md#measurements), [baseline measurements, both columns](../sources/m3/components_text-fields.md#measurements-1); the site's token tables, [expressive](../sources/m3/components_text-fields.md#tokens-text-fields-mdcomptext-fields) and [baseline](../sources/m3/components_text-fields.md#tokens-text-field---filled-mdcompfilled-text-field)). The page's baseline-vs-expressive table gives the expressive corners as 16; the site's token table gives 12, and these rules follow the token table. Round 0.3.1 read 16 corners, an `outline` outline and "no focus change" from the specs pictures; the token table replaces those readings.

- **Filled by default**; outlined **only when a filled field has too little contrast** with its background. **One variant per form, never mixed on a page** ([usage](../sources/m3/components_text-fields.md#usage)).
- **Width**: full width only on **compact**; from medium up, flexible margins, containers, columns or panes, **never across the full width** of expanded and larger windows ([usage](../sources/m3/components_text-fields.md#usage), [large screen layouts](../sources/m3/components_text-fields.md#large-screen-layouts)).
- **Layout of the input**: single line (scrolls sideways; not for long answers), multi-line (grows), fixed height (scrolls; on the web, use it instead of multi-line for long answers) ([layout](../sources/m3/components_text-fields.md#layout)).
- **At least 20 between standard fields**, room for error and supporting text without moving what's around ([space for text between standard fields](../sources/m3/components_text-fields.md#space-for-text-between-standard-fields)).
- **Label**: every field has one, **always visible**, aligned with the input, short, vertically centred when empty, moving to the top when focused or filled; **never truncated or on two lines** ([label text](../sources/m3/components_text-fields.md#label-text)).
- **Required fields** are always identified, in one of these ways ([indicating required text fields](../sources/m3/components_text-fields.md#indicating-required-text-fields), [forms → required fields](../patterns/forms.md#required-fields)):
  - **a note** saying all fields are required (or optional);
  - **"Required" or "Optional" as supporting text**; when most fields are required, mark the optional ones;
  - an **asterisk** on required fields, with its explanation, ideally in the same colour.
- **Prefix** (currency) and **suffix** (unit, maximum, email domain); input may be right-aligned with a suffix ([prefix & suffix text](../sources/m3/components_text-fields.md#prefix--suffix-text)).
- **Supporting text** ideally one line (may wrap), **always visible**; a **character or word counter** when there's a limit ([supporting text & counters](../sources/m3/components_text-fields.md#supporting-text--counters)).
- **Errors**: error text **replaces** the supporting text, so the layout doesn't jump. It says **how to fix** the error (the most likely one when several are possible). A long error may wrap if the spacing adjusts. Add an **error icon** as a second signal ([error text](../sources/m3/components_text-fields.md#error-text), [error icon](../sources/m3/components_text-fields.md#error-icon)).
- **Icons**: an icon button (a date picker, a microphone), valid or error icons, a **clear** button (part of the field by default), voice input, a **dropdown arrow** for a nested menu, a **24-high image** (a card type). Buttons and the field both keep their minimum targets ([icons & images](../sources/m3/components_text-fields.md#icons--images)).
- **Read-only** fields are marked read-only in their supporting text ([read-only fields](../sources/m3/components_text-fields.md#read-only-fields)).
- **RTL**: input, icons and supporting text mirror; icon symbols reverse only as [right-to-left](../foundations/rtl.md) says ([RTL languages](../sources/m3/components_text-fields.md#rtl-languages)).
- **Connected fields**: **three or fewer** related fields, grouped with adjusted corners and less space. These are set per use, not built in. They sit **2** apart, with 4 on the inner corners (the specs picture). Standard fields are 20 apart. Each error sits under its own field, pushes the next one down, and is **one line**. When an error could wrap, use standard fields ([connected text fields](../sources/m3/components_text-fields.md#connected-text-fields), [customizing text fields](../sources/m3/components_text-fields.md#customizing-text-fields)).
- Open: the connected fields' outer corners. The specs picture shows 16 on the outer corners and on standard fields, while the token table gives standard fields 12 and has no connected-field token.
- **Active state**: the caret and the clear icon appear and the label moves up ([interaction & style](../sources/m3/components_text-fields.md#interaction--style)).
- **Contrast**: label and input text **4.5:1** against the background and container, icons **3:1** ([interaction & style](../sources/m3/components_text-fields.md#interaction--style)).
- **Keyboard**: **Tab** lands on a leading icon button, if any, then the field; disabled fields are skipped ([keyboard navigation](../sources/m3/components_text-fields.md#keyboard-navigation)).
- **Names** ([labeling elements](../sources/m3/components_text-fields.md#labeling-elements), [icons & buttons](../sources/m3/components_text-fields.md#icons--buttons), [supporting text](../sources/m3/components_text-fields.md#supporting-text), [errors](../sources/m3/components_text-fields.md#errors), [counters](../sources/m3/components_text-fields.md#counters), [asterisks in required fields](../sources/m3/components_text-fields.md#asterisks-in-required-fields)):
  - The field is named by its label, with the role **input field**.
  - Supporting text is its **description** (`aria-describedby`).
  - An error uses the **alert** role.
  - An icon button is named by its action (Show password), a status icon by its status (Error).
  - The counter reads current and total ("148 of 200 characters entered").
  - An asterisk in the label is part of the name too.

## Select (text field with a menu)

A select is a **text field** (filled or outlined, as above) whose trailing **dropdown icon** says it opens a menu of options ([text fields → icons & images](../sources/m3/components_text-fields.md#icons--images), [menus → opening menus](../sources/m3/components_menus.md#opening-menus)). M3 calls the old exposed dropdown menu just a **menu** ([menus → differences from M2](../sources/m3/components_menus.md#differences-from-m2)).

| Part | Value |
| --- | --- |
| Field | the text field's padding, colours and states; icons 24, except a filled select's leading icon, 20 in `FilledAutocompleteTokens` |
| Menu | items 48 high, label large (*site tokens* `md.comp.filled-select`, `md.comp.outlined-select`); baseline: `surface-container`, corners 4, elevation 2 (*tokens* `MenuContainer…`); items as in the [menu](#menus) |

(*tokens* `FilledAutocompleteTokens`, `OutlinedAutocompleteTokens`, which are baseline)

- **While the menu is open, the element that opened it keeps its pressed state**, also when opened from the keyboard ([selecting](../sources/m3/components_menus.md#selecting)).
- **Single-select**: choosing an item unselects the previous one. **Multi-select**: the menu stays open until it's dismissed ([single- and multi-select menus](../sources/m3/components_menus.md#single--and-multi-select-menus)).
- **Searching and filtering (combo box, autocomplete)**: a text field paired with the menu; as text is entered, the menu highlights the nearest match or filters to the matching items, following the W3C combo box pattern ([searching and filtering](../sources/m3/components_menus.md#searching-and-filtering)).
- **Long lists scroll** with a **persistent scrollbar**; a scrolling menu has no gaps, so groups use dividers ([scrolling](../sources/m3/components_menus.md#scrolling), [gaps & dividers](../sources/m3/components_menus.md#gaps--dividers-optional)).
- **Keyboard and names**: as for every [menu](#menus): Space, Enter or the Up and Down arrows open it, the arrows move through the options, Enter or Space picks one, Esc closes it.
- Five or fewer options that should all stay visible are radio buttons instead ([choosing a selection control](#choosing-a-selection-control)).

## Checkbox

Token tables on the site (*site tokens*): [Checkbox](../sources/m3/components_checkbox.md#tokens-checkbox-mdcompcheckbox).

| Part | Value |
| --- | --- |
| Box | 18, corners 2, unselected outline 2, `on-surface-variant` (error: `error`) |
| Selected | container `primary`, check `on-primary`; error: container `error`, check `on-error`; disabled: container `on-surface` at 38%, check `surface` |
| Target | 48, state layer 40; focus ring `secondary` |
| Label | adjacent, `on-surface`, unchanged by selection or interaction |

(*tokens* `CheckboxTokens`; [measurements](../sources/m3/components_checkbox.md#measurements), [adjacent text label color](../sources/m3/components_checkbox.md#adjacent-text-label-color))

- For **one or more** options from a list, sub-selections, or turning one item on or off on desktop (an on/off action happens at once) ([checkbox → usage](../sources/m3/components_checkbox.md#usage), [behavior](../sources/m3/components_checkbox.md#behavior)).
- **Parent and children**: checking the parent checks all; unchecking it unchecks all; **some checked makes the parent indeterminate**, and checking an indeterminate parent checks every child ([behavior](../sources/m3/components_checkbox.md#behavior)).
- Checkboxes rather than switches for several related options (they take less space); selecting the **label** selects the box too. On expanded windows related checkboxes may be grouped in a side sheet ([usage](../sources/m3/components_checkbox.md#usage), [interaction & style](../sources/m3/components_checkbox.md#interaction--style), [responsive layout](../sources/m3/components_checkbox.md#responsive-layout)).
- **No density by default** (targets drop below 48 × 48); offer it as an option ([avoid applying density by default](../sources/m3/components_checkbox.md#avoid-applying-density-by-default)).
- **Accessible name**: the adjacent text label, linked to the checkbox so a screen reader reads it and then the role ([labeling elements](../sources/m3/components_checkbox.md#labeling-elements)).

Open: the checkbox page's keyboard table repeats the chips table (focus moves between chips, Backspace removes an input chip), so the snapshot has no checkbox keys of its own. Check the page in a browser ([checkbox → keyboard navigation](../sources/m3/components_checkbox.md#keyboard-navigation)).

## Radio button

Token tables on the site (*site tokens*): [Radio Button](../sources/m3/components_radio-button.md#tokens-radio-button-mdcompradio-button).

Icon 20 with a **10** dot and a 2 ring when selected (the [specs picture](../sources/m3/components_radio-button.md#measurements)), state layer 40, target 48; selected `primary`, unselected `on-surface-variant`; adjacent label `on-surface` (*tokens* `RadioButtonTokens`; [measurements](../sources/m3/components_radio-button.md#measurements), [adjacent text label color](../sources/m3/components_radio-button.md#adjacent-text-label-color)).

- **One of five or fewer** options, all visible; never nested, never for several choices. To save space a drop-down menu is possible, at the cost of extra taps ([radio button → usage](../sources/m3/components_radio-button.md#usage), [alternate selection controls](../sources/m3/components_radio-button.md#alternate-selection-controls)).
- **Each has its own adjacent label**; listed **vertically**, never horizontally, with **one option pre-selected**; tapping the label selects it too ([adjacent label text](../sources/m3/components_radio-button.md#adjacent-label-text), [placement](../sources/m3/components_radio-button.md#placement), [behavior](../sources/m3/components_radio-button.md#behavior)).
- Once one is selected, the group **can't be cleared**. To let people opt out, add a **Not applicable** option or a separate **Clear selection**. (The accessibility tab allows a group to start with none selected; the placement guidance pre-selects one.) A choice **takes effect at once**, unless it's in a dialog or page that is saved ([interaction & style](../sources/m3/components_radio-button.md#interaction--style), [behavior](../sources/m3/components_radio-button.md#behavior)).
- **No density by default** ([avoid applying density by default](../sources/m3/components_radio-button.md#avoid-applying-density-by-default)).
- **Keyboard**: the group is **one Tab stop**. **Tab** lands on the selected button (the first if none is selected), **Shift+Tab** on the selected one (the last if none). **Arrows** move focus **and** selection, wrapping from last to first. **Space** selects the focused button ([keyboard navigation](../sources/m3/components_radio-button.md#keyboard-navigation), [initial focus](../sources/m3/components_radio-button.md#initial-focus)).
- **Accessible names**: the group is a **radio group** named by its title; each button by its adjacent label ([labeling elements](../sources/m3/components_radio-button.md#labeling-elements)).

## Switch

Token tables on the site (*site tokens*): [Switch](../sources/m3/components_switch.md#tokens-switch-mdcompswitch).

| Part | Value |
| --- | --- |
| Track | 52×32, fully round; on `primary`; off `surface-container-highest` with a 2 `outline` |
| Handle | off 16, `outline`; on 24, `on-primary`; with an icon 24; **pressed 28** (on: `primary-container`, off: `on-surface-variant`) |
| Icon | 16; on: `primary` (the site's token table; Compose `on-primary-container`), off: `surface-container-highest` |
| Target | state layer 40 in a 48 target |

([switch → measurements](../sources/m3/components_switch.md#measurements); colours *tokens* `SwitchTokens`)

- A **binary** setting (on/off, true/false) that **takes effect immediately, without Save**; **never two opposing options** (use a connected button group) ([switch → usage](../sources/m3/components_switch.md#usage)).
- **Always an inline label** (`on-surface`; supporting text `on-surface-variant`). It's short and says what the switch controls when on. **Never text inside the switch.** An icon in the handle is optional and must show on or off unambiguously (a check and an X, not a moon) ([label text](../sources/m3/components_switch.md#label-text), [icon](../sources/m3/components_switch.md#icon-optional), [adjacent text label color](../sources/m3/components_switch.md#adjacent-text-label-color)).
- **A switch never replaces a button** (a call to action is a button), and never selects several options that need saving (checkboxes) ([alternate selection controls](../sources/m3/components_switch.md#alternate-selection-controls)).
- The handle grows when pressed, dragged or toggled, and its hover area grows on hover; **no density by default** ([interaction & style](../sources/m3/components_switch.md#interaction--style), [avoid applying density by default](../sources/m3/components_switch.md#avoid-applying-density-by-default)).
- **Keyboard**: focus lands on the **handle**; **Space** or **Enter** toggles it ([keyboard navigation](../sources/m3/components_switch.md#keyboard-navigation), [initial focus](../sources/m3/components_switch.md#initial-focus)).
- **Accessible name**: the adjacent label. When it's ambiguous ("Photo album"), make the visible label more descriptive rather than adding different hidden text ([labeling elements](../sources/m3/components_switch.md#labeling-elements)).

## Chips

Token tables on the site (*site tokens*): [Chips](../sources/m3/components_chips.md#tokens-chips-mdcompchips), [Chip - Assist](../sources/m3/components_chips.md#tokens-chip---assist-mdcompassist-chip), [Chip - Filter](../sources/m3/components_chips.md#tokens-chip---filter-mdcompfilter-chip), [Chip - Input](../sources/m3/components_chips.md#tokens-chip---input-mdcompinput-chip), [Chip - Suggestion](../sources/m3/components_chips.md#tokens-chip---suggestion-mdcompsuggestion-chip).

M3 Expressive keeps two chips, **filter** and **input**, with new corners and colours. **Assist and suggestion chips are no longer recommended: use XS buttons** ([actions](actions.md#buttons)), square, outlined or elevated. Baseline chips are still available but lack the new shape and colour ([chips → M3 Expressive update](../sources/m3/components_chips.md#m3-expressive-update), [variants](../sources/m3/components_chips.md#variants), [chips vs. buttons in expressive](../sources/m3/components_chips.md#chips-vs-buttons-in-expressive)).

| Part | Filter and input chips (expressive) |
| --- | --- |
| Container | **32** high; corners **12** unselected, **full** when selected, 8 while pressed; outlined: `outline-variant` 1 (none when selected); elevated: `surface-container-low` |
| Selected | `secondary-container`; label and icons `on-secondary-container` |
| Unselected | label and icons `on-surface-variant`, label large |
| Icons | leading 18; avatar 24, round; trailing 18 |
| People chip | an input chip with an avatar, **fully round** selected and unselected |
| Padding | 6 top and bottom (*site tokens* `md.comp.chips` `padding.vertical`); sides **16** (filter) or **12** (input) without an icon, **8** beside an icon, **4** beside an avatar; **4** between elements |

(*tokens* `ChipsTokens`; [measurements](../sources/m3/components_chips.md#measurements), [configurations](../sources/m3/components_chips.md#configurations), [baseline vs. expressive values](../sources/m3/components_chips.md#measurements-1))

Baseline chips: 32 high, corners 8 (people chips round), label large; sides 16 without an icon, 8 with one; 8 between elements; assist and filter leading icons `primary`, assist label `on-surface` (*tokens* `AssistChipTokens`, `FilterChipTokens`, `InputChipTokens`, `SuggestionChipTokens`; [baseline chips](../sources/m3/components_chips.md#baseline-chips)).

The page's baseline-vs-expressive table gives 4 for "padding with icon"; the specs pictures (content version `2026-12-17_12-20-16`, read 2026-12-20) show what the tokens say: **8** from the edge to an icon, **4** between the icon and the label ([measurements](../sources/m3/components_chips.md#measurements-1)).

- **Buttons for primary choices** (starting or ending a task), **chips for secondary ones** (refining results, extra options) ([usage](../sources/m3/components_chips.md#usage)).
- **Variants**: **filter** to narrow down results (an alternative to button groups or checkboxes over a list or search results); **input** for content the person entered (a contact in To) ([choosing a chip](../sources/m3/components_chips.md#choosing-a-chip)).
- **Label 20 characters or fewer**; drop articles to save space ([label text](../sources/m3/components_chips.md#label-text)).
- **Elevate only over an image or busy background**; on a plain page use the outline; **never use elevation for the pressed state** (use the ripple) ([shadows & elevation](../sources/m3/components_chips.md#shadows--elevation)).
- **Multi-action**: a filter chip may select (left target) and open a menu (right). An input chip selects (left) and removes (right). **Each action has a 48×48 target.** A multi-action chip is at least **88** wide ([multi-action component](../sources/m3/components_chips.md#multi-action-component), [trailing icon](../sources/m3/components_chips.md#trailing-icon)).
- **Trailing icon**: **required on input chips (remove)**, optional on filter chips (remove or open a menu); its target never gets in the way of the chip's main action ([trailing icon](../sources/m3/components_chips.md#trailing-icon)).
- **Filter chips** ([filter chips](../sources/m3/components_chips.md#filter-chips)):
  - Labels are nouns for what to **include**, never "Exclude images".
  - A leading **check mark** may show selection.
  - All chip sets on a page are **either single-select or multi-select**.
  - On compact, the **whole chip** opens its menu.
  - **Never a single option.**
- **Input chips**: text the person types becomes chips. A chip is editable when selected. **Backspace** before a chip selects it; a second Backspace deletes it. Chips can be reordered or moved between fields. A chip may expand (container transform) to show more ([input chips](../sources/m3/components_chips.md#input-chips)).
- **Placement**: in a **set**, **8** apart, keeping 48×48 targets. The set scrolls sideways when space is tight; otherwise it wraps to the next line. A label that can't fit truncates. Overflowing chips in a text field behave like text: unfocused, the field shows the start; tapping it jumps to the end. The trailing icon sits at the end side (left in RTL) ([placement](../sources/m3/components_chips.md#placement), [RTL languages](../sources/m3/components_chips.md#rtl-languages)).
- **Too many for one row**: a leading **Show all** button that reflows the set (pushing content down), or one that opens a menu of all options (content stays put) ([reflow methods](../sources/m3/components_chips.md#reflow-methods)).
- **Density** is opt-in, never the default ([avoid applying density by default](../sources/m3/components_chips.md#avoid-applying-density-by-default)).
- **Contrast**: the label **3:1** against the background ([interaction & style](../sources/m3/components_chips.md#interaction--style)).
- **Keyboard**: **Tab** reaches the chip or chip set, **arrows** move between chips, **Space** or **Enter** activates, selects or deselects, **Backspace** or **Delete** removes a focused input chip ([keyboard navigation](../sources/m3/components_chips.md#keyboard-navigation)).
- **Roles and names**: role **button**, except single-select chips, which have role **radio button**. Named by the label text. Extra actions such as **Remove** get their own label. Only one chip has focus at a time ([labeling elements](../sources/m3/components_chips.md#labeling-elements), [selection](../sources/m3/components_chips.md#selection), [input chip remove action](../sources/m3/components_chips.md#input-chip-remove-action)).
- **Show that chips are interactive** by something besides their look: a label before the set (Select type), page context (Filter results), the **`outline`** role instead of `outline-variant` (3:1), or an action label or leading icon ([showing chip interactivity](../sources/m3/components_chips.md#showing-chip-interactivity)).

## Menus

Token tables on the site (*site tokens*): [Menus - Common](../sources/m3/components_menus.md#tokens-menus---common-mdcompmenus), [Menus - Color - Vibrant](../sources/m3/components_menus.md#tokens-menus---color---vibrant-mdcompmenusvibrant), [Menus - Color - Standard](../sources/m3/components_menus.md#tokens-menus---color---standard-mdcompmenusstandard), [Menu (baseline)](../sources/m3/components_menus.md#tokens-menu-baseline-mdcompmenu).

M3 Expressive adds **vertical menus**, recommended for new designs, in **standard** and **vibrant** colours ([menus → M3 Expressive update](../sources/m3/components_menus.md#m3-expressive-update)).

| Part | Vertical menu (*tokens*) |
| --- | --- |
| Container | standard `surface-container-low`, vibrant `tertiary-container`; corners 16; elevation 2; with submenus, the menu holding focus 16 and the others 8 (the site's `md.comp.menus` `active.container.shape`, `inactive.container.shape`; Compose gives the active one 24) |
| Items | 44 high (`Item`); corners 4, first and last 12, selected 12; padding 16 start and end, 8 top and bottom, 12 between elements; icons 20 |
| Groups | corners 8, **2** padding (the site's `md.comp.menus` `group.padding`; Compose `SegmentedMenuTokens` give 4), **2** gap between segments |
| Text | label `on-surface` **label large**, supporting `on-surface-variant` body small, trailing text `on-surface-variant` label large, icons `on-surface-variant`; vibrant: all `on-tertiary-container` (the site's `md.comp.menus`; Compose `SegmentedMenuTokens` give body large, body medium and label small) |
| Selected item | standard `tertiary-container` / `on-tertiary-container`; vibrant `tertiary` / `on-tertiary` |

(*tokens* `SegmentedMenuTokens`, `StandardMenuTokens`, `VibrantMenuTokens`; the baseline menu, `MenuTokens`, gives only `surface-container`, corners 4 and elevation 2. The select's token sets give the selected item `surface-container-highest` (*site tokens* `md.comp.filled-select` and `outlined-select` `menu.list-item.selected.container.color`; [menu (baseline) → color](../sources/m3/components_menus.md#color-1)))

Baseline menu: **112–280** wide, corners 4; items **48** high, 12 side padding (with or without an icon), 12 between elements, icons 24; dividers 1 high with 8 above and below ([menu (baseline) → measurements](../sources/m3/components_menus.md#measurements-1)).

- **A temporary set of actions**; actions that must always show go in a **toolbar**. Smaller than a set of radio buttons or chips ([usage](../sources/m3/components_menus.md#usage)).
- **Vibrant** sparingly ([color options](../sources/m3/components_menus.md#color-options)).
- Opens on selecting an element (an icon, a button, a text field) or a specific gesture (right-click, long press): overflow, text field dropdown, select and context menus ([opening menus](../sources/m3/components_menus.md#opening-menus)).
- **An item that can't be used now is disabled, not removed** ([menu items](../sources/m3/components_menus.md#menu-items)).
- **Groups**: gaps (one or two at most, never in a scrolling menu) or dividers. **Gaps aren't available on the web: use dividers there** ([gaps & dividers](../sources/m3/components_menus.md#gaps--dividers-optional)).
- **No buttons, switches or other direct actions inside an item**; slots (images, swatches, progress) keep the item's padding and 48 targets ([flexibility & slots](../sources/m3/components_menus.md#flexibility--slots)).
- **Context menus**: extra actions for an item, opened by a secondary click (right-click, two-finger tap) ([context menus](../sources/m3/components_menus.md#context-menus)).
- **Placement**: below, beside or in front of the element that opens it; **if it would be cut off it moves** to the left, right or above it; opened at the top of the screen it expands downwards ([placement](../sources/m3/components_menus.md#placement), [appearing](../sources/m3/components_menus.md#appearing)).
- **Submenus** open **next to the parent item without covering it**, best on large screens; focus follows the hovered or focused submenu ([submenus](../sources/m3/components_menus.md#submenus), [focus](../sources/m3/components_menus.md#focus)).
- **Adaptive**: on compact windows consider a **bottom sheet** instead (more room for items and long labels); on medium and larger windows a menu in context works best and may use submenus ([compact breakpoints](../sources/m3/components_menus.md#compact-breakpoints), [other breakpoints](../sources/m3/components_menus.md#other-breakpoints)).
- **Motion**: an enter and exit transition tied to the element that opened it, which shows its pressed state; dense products (desktop) may open menus instantly ([appearing](../sources/m3/components_menus.md#appearing)).
- **Keyboard** ([keyboard navigation](../sources/m3/components_menus.md#keyboard-navigation), [interactability](../sources/m3/components_menus.md#interactability)):
  - **Tab** reaches the menu.
  - **Space** or **Enter** opens a closed menu or submenu, and picks the focused item.
  - **Up** and **Down** open a closed menu and move through an open one.
  - **Left** and **Right** open and close a submenu.
  - A **letter** jumps to the next item starting with it.
  - **Esc** closes.
  - Disabled items take focus but can't be picked. Dividers and gaps never take focus.
- **Selected items** change shape and colour (3:1 against unselected ones); add another cue, such as a **check mark** ([interaction & style](../sources/m3/components_menus.md#interaction--style)).
- **Focus** goes to the **first item** when it opens; it closes on a choice, **Esc**, a click outside or the system back ([focus](../sources/m3/components_menus.md#focus-1)).
- Items may show keyboard commands; a text field's dropdown uses dividers rather than groups; **density** on the web only, by reducing top and bottom padding ([menu items](../sources/m3/components_menus.md#menu-items), [gaps & dividers](../sources/m3/components_menus.md#gaps--dividers-optional), [density](../sources/m3/components_menus.md#density)).
- **Accessible names**: an item is named by its text, role **menu item** on the web; an icon beside the text is **decorative** (hidden) ([labeling elements](../sources/m3/components_menus.md#labeling-elements)).

## Search

Token tables on the site (*site tokens*): [Search - View](../sources/m3/components_search.md#tokens-search---view-mdcompsearch-view), [Search - Bar](../sources/m3/components_search.md#tokens-search---bar-mdcompsearch-bar).

| Part | Value |
| --- | --- |
| Search bar | 56 high, **360–720** wide, fully round, `surface-container-high`, elevation 3; label start-aligned; 4 between the icons' targets and the label; text `on-surface` body large; leading icon `on-surface`, trailing `on-surface-variant`; avatar 30 |
| Focused search, contained style | full-screen: full width and height, background `surface-container-low`, the bar 56 high with 12 margins; docked: **360–720** wide, **240** high up to **⅔** of the screen, `surface-container-high`, the bar fully round, the results 2 below it with corners 12; bar padding 16 at each end, 4 between the icons' targets and the label |
| Focused search, divided style (baseline) | a divider (`outline`) between the bar and the results; docked corners 28, header 56; full-screen corners 0, header 72 |

([search → measurements](../sources/m3/components_search.md#measurements), [focused search](../sources/m3/components_search.md#focused-search), [color](../sources/m3/components_search.md#color); colours and the contained values *tokens* `SearchBarTokens`, `SearchViewTokens`)

**Contained** is the recommended style; **divided** is baseline, not recommended ([style](../sources/m3/components_search.md#style)).

- **Entry points**: a **search bar** to search one view ("Search your messages"); a **search app bar** when search is the main, global function; a **search icon button** when it's secondary ([search → usage](../sources/m3/components_search.md#usage)).
- **Focused search**: suggestions may show before typing, results while typing or after; both in a **list**, optionally with icons, category labels, avatars and filter chips; gaps group them ([usage](../sources/m3/components_search.md#usage), [gaps](../sources/m3/components_search.md#gaps)).
- **Layouts**: **docked** (a list below the bar, a scrim over the content), best on medium and expanded windows, or **full-screen**, the default on compact; swap between them by window size ([focused search layouts](../sources/m3/components_search.md#focused-search-layouts), [adaptive design](../sources/m3/components_search.md#adaptive-design)).
- When search is the primary action, focused search can be its own destination in the navigation bar ([focused search](../sources/m3/components_search.md#focused-search-1)).
- **Icons**: leading, a navigation icon button (menu, back) or a non-functional search icon. Trailing, **one or two** (voice search, location or profile, an overflow menu, a decorative search icon), or an avatar with at most one other. Focused search may show a **clear** icon. The **back** icon releases focus and dismisses suggestions ([icons & icon buttons](../sources/m3/components_search.md#icons--icon-buttons), [behavior → focused search](../sources/m3/components_search.md#focused-search-3)).
- **Hinted text** says what can be searched (Search your messages) and is replaced by the input. The bar stays in its pane, near what it searches, and scales with it ([text](../sources/m3/components_search.md#text), [adaptive design](../sources/m3/components_search.md#adaptive-design)).
- The bar sits at the **top**; margins **24 unfocused, 12 focused** in the contained style (recommended), keeping its shape ([anatomy](../sources/m3/components_search.md#search-bar-container)).
- **Running a search**: type and press **Enter**, or pick a suggestion or result. Results are a list below the bar that scrolls beneath it. The query stays visible but loses focus. A search icon or a **Results** label says what's shown. The bar either scrolls away and comes back on scrolling up, or stays fixed at the top ([search results](../sources/m3/components_search.md#search-results), [scroll](../sources/m3/components_search.md#scroll)).
- **Keyboard**: **Tab** and **Shift+Tab** move between elements, starting at the first one (often a leading icon button or the field); **Space** or **Enter** activates the field; **arrows** move through the results ([keyboard navigation](../sources/m3/components_search.md#keyboard-navigation), [initial focus](../sources/m3/components_search.md#initial-focus)).
- **Accessible names**: the bar is named by its hinted text; icon buttons as [icon buttons](actions.md#icon-buttons); suggestions and results are a list, and **a screen reader must announce when they appear** ([labeling elements](../sources/m3/components_search.md#labeling-elements), [autosuggest](../sources/m3/components_search.md#autosuggest)).
- **Never `surface-container-high` on a `surface-container` background** ([container color](../sources/m3/components_search.md#container-color)).

## Slider

Token tables on the site (*site tokens*): [Slider](../sources/m3/components_sliders.md#tokens-slider-mdcompslider), [Slider - Size - Xsmall](../sources/m3/components_sliders.md#tokens-slider---size---xsmall-mdcompsliderxsmall), [Slider - Size - Small](../sources/m3/components_sliders.md#tokens-slider---size---small-mdcompslidersmall), [Slider - Size - Medium](../sources/m3/components_sliders.md#tokens-slider---size---medium-mdcompslidermedium), [Slider - Size - Large](../sources/m3/components_sliders.md#tokens-slider---size---large-mdcompsliderlarge), [Slider - Size - Xlarge](../sources/m3/components_sliders.md#tokens-slider---size---xlarge-mdcompsliderxlarge).

| Part | Value |
| --- | --- |
| Track | 16 high, fully round; active `primary`, inactive `secondary-container` |
| Handle | 4 wide, 44 high, `primary`, 6 from the track |
| Stops | 4 dots; `on-secondary-container` on the inactive track, `on-primary` on the active one (*tokens* `InactiveStopIndicatorContainerColor`, `ActiveStopIndicatorContainerColor`) |
| Value | `inverse-surface` / `inverse-on-surface`, label large |

(*tokens* `SliderTokens`, which match the XS size below; M3 Expressive also adds sizes XS–XL and vertical sliders, [M3 Expressive update](../sources/m3/components_sliders.md#m3-expressive-update))

| Size | Track height | Track corners | Handle height | Inset icon |
| --- | --- | --- | --- | --- |
| XS | 16 | 8 | 44 | — |
| S | 24 | 8 | 44 | — |
| M | 40 | 12 | 52 | 24 |
| L | 56 | 16 | 68 | 24 |
| XL | 96 | 28 | 108 | 32 |

Handle 4 wide and value label 48 × 44 at every size ([sliders → measurements](../sources/m3/components_sliders.md#measurements)).

- For values along a range (volume, brightness, filter intensity); **changes take effect immediately** ([sliders → usage](../sources/m3/components_sliders.md#usage)).
- **Standard** (from zero), **centred** (zero or default in the middle), **range** (min and max); **no vertical range sliders** ([usage](../sources/m3/components_sliders.md#usage)).
- The value shows while dragging (one at a time on a range); not needed when shown elsewhere; a separate text field may mirror it and comes right after it in tab order ([value](../sources/m3/components_sliders.md#value)).
- **Stops** for preset values (the handle snaps); not too many. A stop at the end of the inactive track keeps 3:1 contrast ([stop indicators](../sources/m3/components_sliders.md#stop-indicators)).
- Values increase left to right, reversed in RTL; active and inactive tracks are always the same size ([track](../sources/m3/components_sliders.md#track), [size](../sources/m3/components_sliders.md#size)).
- **Sizes**: larger ones for bigger targets and emphasis; **XL only for a hero moment** where the slider is the page's focus. S–XL are presets on Android Views only, tokens elsewhere ([size](../sources/m3/components_sliders.md#size), [configurations](../sources/m3/components_sliders.md#configurations)).
- **Inset icon**: standard sliders of size **M, L or XL** only (track 40 or more), never on centred or range sliders; it moves to the inactive track when the active one is too short, and may change at zero (volume → mute) ([inset icon](../sources/m3/components_sliders.md#inset-icon)).
- Icons or text outside the slider (− and +) can show the range instead of stops ([stop indicators](../sources/m3/components_sliders.md#stop-indicators)).
- While pressed or dragged the handle **narrows** and the value appears ([interaction & style](../sources/m3/components_sliders.md#interaction--style)).
- **Input**: drag the handle, select a point on the track, or use the keyboard ([select & drag](../sources/m3/components_sliders.md#select--drag), [select jump](../sources/m3/components_sliders.md#select-jump), [select & arrow](../sources/m3/components_sliders.md#select--arrow)).
- **Keyboard**: **Tab** lands on the **handle**; **arrows** change the value by one value or stop; **Space** with the arrows by a larger interval; **Home** and **End** jump to the first and last values ([keyboard navigation](../sources/m3/components_sliders.md#keyboard-navigation), [focus and navigation](../sources/m3/components_sliders.md#focus-and-navigation)).
- **Accessible name**: the adjacent label; role **slider** ([labeling elements](../sources/m3/components_sliders.md#labeling-elements)).
- **The end of the inactive track needs 3:1** against the background: a stop indicator, or an icon or other element at the end ([color contrast](../sources/m3/components_sliders.md#color-contrast)).

## Scroll fields

Token tables on the site (*site tokens*): [Scroll field](../sources/m3/components_scroll-fields.md#tokens-scroll-field-mdcompscroll-field).

New in M3 Expressive: a vertical list of values the user scrolls or types into, finite or looping; several fields can sit side by side ([scroll fields → overview](../sources/m3/components_scroll-fields.md), [M3 Expressive update](../sources/m3/components_scroll-fields.md#m3-expressive-update)).

| Size | Digits | Minimum width |
| --- | --- | --- |
| Small | 1–2 | 100 |
| Medium | 3 | 144 (the page; the site's token table gives 120) |
| Large | 4 | 186 |

The container is 200 high (at least 120), corners 16, values 16 apart; inactive values `outline` display medium, the active value `on-surface` emphasized display large; the selected field gets a 2 `primary` outline (*site tokens* `md.comp.scroll-field`).

([sizing](../sources/m3/components_scroll-fields.md#sizing)) In the selected field, the active value and the cursor are `primary`. It supports high contrast mode ([color](../sources/m3/components_scroll-fields.md#color), [high contrast](../sources/m3/components_scroll-fields.md#high-contrast)).

- **For picking from a list**, best for numbers: distance, weight, temperature; next to other controls (a button group) for finer filters. **For a time, use a time picker** ([usage](../sources/m3/components_scroll-fields.md#usage)).
- **Label each field** when several sit side by side and track different values ([usage](../sources/m3/components_scroll-fields.md#usage)).
- **Four digits at most**; avoid very long lists (five-digit runs): add intervals, or use a text field for precise entry ([sizing](../sources/m3/components_scroll-fields.md#sizing)).
- **Size**: hugs its content, down to the size's minimum. On larger windows it may fill its container or take a fixed size. A custom size keeps the inactive values visibly cropped, so it reads as scrollable, and keeps **corners of at least 16** ([measurements](../sources/m3/components_scroll-fields.md#measurements), [adaptive design](../sources/m3/components_scroll-fields.md#adaptive-design), [customizations](../sources/m3/components_scroll-fields.md#customizations)).
- **Behaviour**: swipe, or tap the inactive value above or below. Values snap to the centre, and the active one is darker and larger. Typed strings auto-complete from the first character. **Errors show below the fields and highlight the wrong value** ([scrolling](../sources/m3/components_scroll-fields.md#scrolling), [motion](../sources/m3/components_scroll-fields.md#motion), [input behavior](../sources/m3/components_scroll-fields.md#input-behavior)).
- **Placement**: **inline** where possible; otherwise a non-modal dialog; a modal dialog only when the screen is too cluttered ([placement](../sources/m3/components_scroll-fields.md#placement)).
- **Always offer keyboard text input**, such as a toggle button beside the fields or a separate text field ([support keyboard input](../sources/m3/components_scroll-fields.md#support-keyboard-input), [include both swipe & text input options](../sources/m3/components_scroll-fields.md#include-both-swipe--text-input-options)).
- **Targets**: inactive values at least **48** high, reaching outside the container ([targets](../sources/m3/components_scroll-fields.md#targets)).
- **Keyboard**: **Tab** reaches the field, **Space** or **Enter** activates it, **Up** and **Down** pick the value above or below ([keyboard navigation](../sources/m3/components_scroll-fields.md#keyboard-navigation)).

## Date and time pickers

Token tables on the site (*site tokens*): [Date picker - Docked](../sources/m3/components_date-pickers.md#tokens-date-picker---docked-mdcompdate-pickerdocked), [Date picker - Modal](../sources/m3/components_date-pickers.md#tokens-date-picker---modal-mdcompdate-pickermodal), [Date picker - Modal input](../sources/m3/components_date-pickers.md#tokens-date-picker---modal-input-mdcompdate-inputmodal), [Time pickers](../sources/m3/components_time-pickers.md#tokens-time-pickers-mdcomptime-pickers), [Time picker - Input](../sources/m3/components_time-pickers.md#tokens-time-picker---input-mdcomptime-input), [Time picker - Dial](../sources/m3/components_time-pickers.md#tokens-time-picker---dial-mdcomptime-picker).

- **Date pickers** in a **dialog on compact**, in a **text field dropdown on medium and expanded** ([date pickers → usage](../sources/m3/components_date-pickers.md#usage)). Variants:
  - **Docked**: a date field with a dropdown calendar; keyboard or calendar both available; good for near and distant dates.
  - **Modal**: swipe months, scroll years; **not for distant dates such as a date of birth** (use modal input or docked); supports ranges (flights, hotels).
  - **Modal input**: typed dates; switch with the modal picker through the edit or calendar icon.
  - On compact, a **full-screen** modal picker is recommended.
  - **A browser's own date input (`<input type="date">`) is none of these**: it shows the browser's picker, not an M3 one. Build one of the variants above, or use a plain text field with the format in its supporting text. (M3 doesn't mention native inputs; this follows from the variants being the only date pickers it defines.)
  ([docked date picker](../sources/m3/components_date-pickers.md#docked-date-picker-1), [modal date picker](../sources/m3/components_date-pickers.md#modal-date-picker-1), [modal date input](../sources/m3/components_date-pickers.md#modal-date-input-1))
- Docked date picker (*site tokens* `md.comp.date-picker.docked`): 360×456, header 64, menu button icons 18, weekdays and dates body large, `surface-container-high`, corners 16, elevation 3; days 48, round; selected `primary`; today outlined 1 `primary`; month and year menu buttons 40 high, round; menu items 48 high, selected `surface-variant`.
- Modal date picker (*tokens* `DatePickerModalTokens`; the site's token table gives 524 high, and a 128 header for a range): 360×568, `surface-container-high`, corners 28, elevation 3; days 40, round; selected `primary` / `on-primary`; today outlined 1 `primary`; range `secondary-container`; years 72 × 36 with a round state layer.
- Modal date input (*tokens* `DateInputModalTokens`): 328×512, corners 28, header 120, elevation 3; the header's headline is headline large and its supporting text label large (*site tokens* `md.comp.date-input.modal`). Its container is `surface-container-high` on the page and in the site's token table; the Compose tokens give `surface` ([modal date input color](../sources/m3/components_date-pickers.md#modal-date-input-color)).
- **Fixed size**: docked and modal date pickers don't scale up on larger windows ([responsive layout](../sources/m3/components_date-pickers.md#responsive-layout)).
- When a date needs no calendar, the modal date input can be the default view, or a form can use a text field with hint text ([modal date input → usage](../sources/m3/components_date-pickers.md#usage-1)). A range picker scrolls months vertically ([date range selection](../sources/m3/components_date-pickers.md#date-range-selection)).
- All targets **48 × 48**; no added density ([interaction & style](../sources/m3/components_date-pickers.md#interaction--style)).
- **Time pickers** ([time pickers → usage](../sources/m3/components_time-pickers.md#usage)):
  - **Scroll**: compact, inline or on a sheet, menu or dialog; keeps surrounding content visible.
  - **Input**: keyboard entry, inline or modal; **both other pickers toggle to it** (keyboard icon) for accessible entry.
  - **Dial**: the most engaging, **modal only**; not for granular values (milliseconds).
  - Follows the **24-hour** setting (no AM/PM, an inner dial).
  - **Only when any minute can be chosen**; preset times use something simpler, such as buttons.
- **M3 Expressive** added the scroll picker and restyled the input and dial pickers: higher-contrast fields and dial selector, expressive AM/PM buttons, no "Select time" label. **Baseline input and dial pickers are no longer recommended** ([time pickers → M3 Expressive update](../sources/m3/components_time-pickers.md#m3-expressive-update), [baseline variants](../sources/m3/components_time-pickers.md#baseline-variants)).
- Expressive values (*site tokens* `md.comp.time-pickers`; [color](../sources/m3/components_time-pickers.md#color)):
  - fields `surface-container-lowest` with `on-surface` values; selected `primary-container` / `on-primary-container`; the dial selector `primary`;
  - modal container `surface-container`, corners 28; dial numbers body large;
  - scroll fields 120 high and 100 wide (132 in the vertical dial layout); the AM/PM selector 56 wide in a modal, 40 inline and 100 in the horizontal dial layout; padding 12 (24 in the horizontal dial layout);
  - in a modal the AM/PM buttons are fully round unselected, corners 16 selected (12 inline and in the horizontal dial layout);
  - AM/PM unselected `surface-container-lowest` / `on-surface-variant` title medium, selected `primary-container` / `on-primary-container` emphasized title medium;
  - the separator is emphasized display large, `on-surface`.
- **Placement**: **inline** whenever possible; it can show and hide. On touch devices, a scroll picker in a **menu** when inline won't fit. A modal only when the UI is too busy, with a container in front of a scrim; inline needs no container ([placement](../sources/m3/components_time-pickers.md#placement), [container](../sources/m3/components_time-pickers.md#container-modal)).
- **Adaptive**: scroll and input pickers resize evenly to their container. A dial picker **never scrolls or gets cut off**. It swaps to the horizontal layout with more width or less height, or to a scroll or input picker when height is very limited or zoomed in ([adaptive design](../sources/m3/components_time-pickers.md#adaptive-design)).
- **Behaviour**: the dial opens with the hour selected, then moves to minutes. Input errors show below the picker and highlight the wrong field. A modal closes on **OK** (confirm), or on **Cancel** or the scrim (discard). The input toggle is always present: keyboard icon to input, clock icon back to the dial, swipe icon back to scroll ([behavior](../sources/m3/components_time-pickers.md#behavior), [toggling to input selector](../sources/m3/components_time-pickers.md#toggling-to-input-selector), [input toggle button](../sources/m3/components_time-pickers.md#input-toggle-button)).
- **Customising**: larger or narrower type needs taller scroll fields, keeping neighbouring values at least half visible; custom colours keep contrast for active and inactive values ([customization](../sources/m3/components_time-pickers.md#customization)).
- Baseline dial picker (*tokens* `TimePickerTokens`): `surface-container-high`, corners 28, elevation 3; dial 256, `surface-container-highest`; selector `primary`, handle 48.
- **Date picker behaviour** ([docked behavior](../sources/m3/components_date-pickers.md#behavior), [month selection](../sources/m3/components_date-pickers.md#month-selection), [date range selection](../sources/m3/components_date-pickers.md#date-range-selection), [selection](../sources/m3/components_date-pickers.md#selection), [appearing and disappearing](../sources/m3/components_date-pickers.md#appearing-and-disappearing)):
  - The docked picker offers typing and the calendar at once, and opens **just below its field**.
  - The modal picker swipes months and scrolls years. Tapping the year opens the year list. Months and years also step with back and next arrows, or a dropdown.
  - A **range** picks a start and an end date. The days between are joined by a subtle highlight.
  - A modal picker closes on **OK**, **Cancel** or a click outside, and keeps focus until then. The full-screen one adds a close (X) button and **Save**.
- **Date input accessibility** ([date pickers → accessibility](../sources/m3/components_date-pickers.md#date-entry-methods)):
  - Two ways in: **typing in the field**, or the picker, whose **only entry point is the calendar icon**; each input is its own Tab stop.
  - **No input masks**: format the date only after **Enter** or leaving the field, and accept dashes, spaces, slashes, dots and a leading 0 ([accessible date input](../sources/m3/components_date-pickers.md#accessible-date-input)).
  - Remove the **Clear** button when it isn't needed (one less Tab stop) ([optional clear button](../sources/m3/components_date-pickers.md#optional-clear-button)).
  - Show each keyboard shortcut in its button's tooltip and hint ([affordance for keyboard shortcuts](../sources/m3/components_date-pickers.md#affordance-for-keyboard-shortcuts)); abbreviated weekday names get a tooltip on hover but take no focus ([truncated labels & tooltips](../sources/m3/components_date-pickers.md#truncated-labels--tooltips)).
  - Dates have **4.5:1** contrast with the background ([color contrast between dates](../sources/m3/components_date-pickers.md#color-contrast-between-dates)).
  - **Keys**: **Enter** closes the calendar and saves. **Page Up** / **Page Down** go to the same date in the next or previous month; with **Shift**, in the next or previous year. **Home** / **End** go to the first day of the month (the page's wording). **Shift+M** opens the month list, **Shift+Y** the year list ([keyboard navigation](../sources/m3/components_date-pickers.md#keyboard-navigation)).
  - **Names**: the field says what the date is for (Event date), matching its placeholder when empty. Its supporting text gives the **format** (MM/DD/YYYY). Previous and next month or year, and the month and year dropdowns, are buttons. Weekdays are column headers; the month is a grid. Dates are read in full ("Monday, August 17") ([labeling elements](../sources/m3/components_date-pickers.md#labeling-elements), [screen reader verbalizations](../sources/m3/components_date-pickers.md#screen-reader-verbalizations)).
- **Time picker accessibility**:
  - **Text input is required** next to the scroll and dial pickers (the built-in toggle) ([interaction & style](../sources/m3/components_time-pickers.md#interaction--style)).
  - Targets: a scroll field's inactive values **48** high; AM/PM, the input toggle and each dial item **48 × 48** ([targets](../sources/m3/components_time-pickers.md#targets)).
  - **Focus** starts on the **hour** field. **Tab** and **Shift+Tab** move between hour, minute and AM/PM. **Arrows** move between hours or minutes, switch AM and PM, and step a scroll field. **Space** or **Enter** activates, allows typing a number, and confirms. On the dial, focus starts at hour 12 or minute 0. **Right** or **Down** go clockwise, **Left** or **Up** counter-clockwise ([keyboard navigation](../sources/m3/components_time-pickers.md#keyboard-navigation), [initial focus](../sources/m3/components_time-pickers.md#initial-focus), [dial navigation](../sources/m3/components_time-pickers.md#dial-navigation)).
  - **Names**: "Hour" and "Minute" for the fields. They are **text inputs** in the input picker, **rotors** in the scroll picker and **toggles** in the dial picker. AM/PM is a **radio group**. Dial values read "Hour 7 of 12" (12-hour), "Hour 23" (24-hour), "Minute 24 of 60". The toggle reads "Toggle input picker" (or dial, scroll) ([labeling elements](../sources/m3/components_time-pickers.md#labeling-elements)).
- Baseline time picker sizes (the expressive token set above gives no field heights for the input and dial pickers) ([time pickers → baseline measurements](../sources/m3/components_time-pickers.md#measurements-1)): both pickers size to their content, headline start-aligned, **24** padding on every side.
  - **Input**: hour and minute fields 96 × 72; the AM/PM selector 52 × 72.
  - **Dial**: hour and minute selectors 96 × 80 (114 wide in the vertical 24-hour layout); the AM/PM selector 52 × 80 in its vertical layout, 216 × 38 in its horizontal one; dial 256, its handle 48, centre dot 8, track 2.
