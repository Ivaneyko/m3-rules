# Containment: cards, lists, dividers, carousel, dialogs, sheets

Sources read: 2026-12-30 ([snapshot](../sources/SNAPSHOT.md)). Sizes in dp (`1dp` = `1px` on the web). *Tokens* marks values from the Compose tokens ([component-tokens](../sources/tokens/component-tokens.md)); *site tokens* marks the token tables on m3.material.io, in each page's Specs section.

## Cards

Token tables on the site (*site tokens*): [Card - Elevated](../sources/m3/components_cards.md#tokens-card---elevated-mdcompelevated-card), [Card - Filled](../sources/m3/components_cards.md#tokens-card---filled-mdcompfilled-card), [Card - Outlined](../sources/m3/components_cards.md#tokens-card---outlined-mdcompoutlined-card).

| Variant | Container | Elevation | Outline | Corners |
| --- | --- | --- | --- | --- |
| Elevated | `surface-container-low` | 1 | — | 12 |
| Filled | `surface-container-highest` | 0 | — | 12 |
| Outlined | `surface` | 0 | 1, `outline-variant` | 12 |

Icons 24, `primary` (*tokens* `ElevatedCardTokens`, `FilledCardTokens`, `OutlinedCardTokens`). Side padding **16**; at most **8** between cards ([cards → measurements](../sources/m3/components_cards.md#measurements)).

- **For content and actions about one subject**, easy to scan, with a clear hierarchy; can lead into more detail ([cards → usage](../sources/m3/components_cards.md#usage)).
- **Don't force content into cards** when spacing, headings or dividers give a simpler hierarchy ([same](../sources/m3/components_cards.md#usage)).
- The three variants work the same; choose by style. Filled separates least, elevated more, outlined most ([same](../sources/m3/components_cards.md#usage)).
- Only the container is required; size follows content. Content: thumbnail, image, video, headline, subhead, supporting text; dividers full width for expandable parts, inset between related content ([anatomy](../sources/m3/components_cards.md#anatomy)).
- Avoid text or icons on images; if needed, add a scrim or a shape behind them for contrast ([layering text, icons, and images](../sources/m3/components_cards.md#layering-text-icons-and-images)).
- **A card is either one directly actionable target, or a non-actionable container holding actions** (buttons, links, controls). Never both, so actions aren't stacked ([cards → accessibility](../sources/m3/components_cards.md#interaction--style)).
- Only an actionable card shows hover, a ripple and focus. With non-actionable cards, Tab goes straight to their actions ([same](../sources/m3/components_cards.md#interaction--style)).
- An overflow menu sits in the upper-right or lower-right corner ([actions](../sources/m3/components_cards.md#actions)).
- **Collections** (grid, list, carousel) share one resting elevation; sorting and filtering sit **outside** the collection and apply to every card ([cards in a collection](../sources/m3/components_cards.md#cards-in-a-collection)).
- **Don't scroll inside a card on mobile.** Content taller than the card is truncated, and the card expands (container transform, for hero moments). The expanded card may scroll with the screen. **On desktop**, a card's content may expand and scroll inside it ([behavior → expanding](../sources/m3/components_cards.md#expanding), [scrolling](../sources/m3/components_cards.md#scrolling), [scrolling on desktop](../sources/m3/components_cards.md#scrolling-on-desktop)).
- **Navigating** from a card to the next level uses the forward and backward transition ([navigation](../sources/m3/components_cards.md#navigation)).
- **Swipe**: one swipe action per card. No swipeable content (carousels, pagination) inside a card ([pick up & move](../sources/m3/components_cards.md#pick-up--move)).
- A moved card rises and goes in front of everything except app bars and navigation, without pushing other elements away ([same](../sources/m3/components_cards.md#pick-up--move)).
- Dragging and swiping need a single-pointer alternative, such as a menu opened by a tap or long press. The menu doesn't cover the dragged card ([dragging and dismissing](../sources/m3/components_cards.md#dragging-and-dismissing)).
- **Adaptive**: on compact, consider a list instead of cards; on large windows use columns, rows or carousels instead of stretching cards across the screen ([adaptive design](../sources/m3/components_cards.md#adaptive-design)).
- **Keyboard**: a directly actionable card is **one Tab stop** (role **button** or **link**), activated with **Space** or **Enter**. A non-actionable card is no Tab stop and has no role; Tab visits each of its actions before the next card. A decorative image in a card is hidden from screen readers ([focus](../sources/m3/components_cards.md#focus), [keyboard navigation](../sources/m3/components_cards.md#keyboard-navigation), [labeling elements](../sources/m3/components_cards.md#labeling-elements)).

## Lists

Token tables on the site (*site tokens*): [List - Common](../sources/m3/components_lists.md#tokens-list---common-mdcomplist), [List - Expand](../sources/m3/components_lists.md#tokens-list---expand-mdcomplistexpand).

M3 Expressive adds the **expressive list**, recommended for new designs, in **standard** or **segmented** style with highlighted selection ([lists → M3 Expressive update](../sources/m3/components_lists.md#m3-expressive-update)).

| Part | Value |
| --- | --- |
| Item height | one line 56, two lines 72, three lines 88 |
| Padding | 16 start and end, 10 top and bottom, 12 between elements |
| Leading | icon 24 (expressive 20), avatar 40 (full), image 56×56 (expressive corners 8, baseline 0), video 100×56 (large 114×64), corners 8 |
| Trailing icon | 24 (expressive 20) |
| Container | list 16 corners; expressive item 4, hovered 12, focused or pressed 16, selected 16 (*tokens* `ListTokens`); segmented items 2 apart |
| Colour | item `surface`; label `on-surface` (body large); supporting text `on-surface-variant` (body medium); trailing text `on-surface-variant` (label small); overline label small; leading and trailing icons `on-surface-variant`; avatar `primary-container` / `on-primary-container` (title medium) |
| Selected item | `secondary-container`, all content `on-secondary-container` |
| Divider | 16 inset at both ends (*tokens*); the baseline layout table gives 16 at the start and **24** at the end, and 24 trailing padding |
| Alignment | elements centred; **top-aligned** when the item is 88 or taller or has three or more lines |

(*tokens* `ListTokens`; [shape morphing](../sources/m3/components_lists.md#shape-morphing), [baseline layout](../sources/m3/components_lists.md#layout), [differences from M2 to M3 baseline](../sources/m3/components_lists.md#differences-from-m2-to-m3-baseline))

The baseline list is no longer recommended for new designs; on the web expressive lists are built on baseline ones. Standard and segmented are a visual choice only ([variants](../sources/m3/components_lists.md#variants), [styles](../sources/m3/components_lists.md#styles)).

- Lists group text, icons, images and actions vertically, for reading and for choosing discrete items ([usage](../sources/m3/components_lists.md#usage)).
- **Every item puts the same element in the same place**; visuals at the **leading edge**, never in the middle ([usage](../sources/m3/components_lists.md#usage), [leading media](../sources/m3/components_lists.md#leading-media)).
- **Order items logically** (alphabetical, numerical), short and easy to scan ([lists](../sources/m3/components_lists.md)).
- Keep the label brief. Label and supporting text may wrap or truncate. **Supporting text is 1–3 lines**, truncated by screen size. Trailing text is supplemental (a price, a count, a date) ([usage](../sources/m3/components_lists.md#usage), [label & supporting text](../sources/m3/components_lists.md#label--supporting-text), [trailing text](../sources/m3/components_lists.md#trailing-text)).
- **Slots** (leading, content, trailing) need custom code and aren't accessible by default. Keep the list rules, standard padding and **48** targets. The content slot is the widest. Leading holds an avatar, checkbox, icon, image, radio, switch or video. Trailing holds a checkbox, icon, icon button, radio, switch or text ([flexibility & slots](../sources/m3/components_lists.md#flexibility--slots)).
- **One selection mode per list** at a time, and **one selection interaction per item** ([list selection](../sources/m3/components_lists.md#list-selection), [selection lists](../sources/m3/components_lists.md#selection-lists)).
- Round or expressive avatars for people and entities; square or rectangular images for products and videos ([avatars](../sources/m3/components_lists.md#avatars)).
- **A trailing icon shows status** (locked, pinned) and **isn't interactive**. A trailing action is an **icon button**. Selecting or switching uses a selection control. Size and colour make the primary action area stand out. Secondary actions (bookmark, menu) sit at the trailing end, **two or three at most** ([icons](../sources/m3/components_lists.md#icons), [primary & secondary action areas](../sources/m3/components_lists.md#primary--secondary-action-areas), [list selection modes → multi-action](../sources/m3/components_lists.md#multi-action)).
- **Badges in list items aren't supported on the web** ([lists → anatomy](../sources/m3/components_lists.md#anatomy)).
- **Selection controls**: checkboxes for several, switches for settings, radio buttons for one; at the leading or trailing end. The **whole item** shows the selected state ([selection controls](../sources/m3/components_lists.md#selection-controls), [list selection modes](../sources/m3/components_lists.md#list-selection-modes)).
- **Modes** ([list selection modes](../sources/m3/components_lists.md#list-selection-modes)):
  - **single-select**: radio buttons; no nested actions, no checkboxes;
  - **multi-select**: checkboxes or switches; no nested actions, no radios;
  - **single-action**: the whole item does one thing; no nested actions, no selected state;
  - **multi-action**: the primary action takes most of the item, with extra actions at the trailing end;
  - **non-interactive**.
- **Gaps for contained (segmented) lists; dividers only for uncontained or complex lists** that need a stronger split ([gaps & dividers](../sources/m3/components_lists.md#gaps--dividers)).
- **Adaptive**: edge to edge on compact, opening a details page. List and details side by side from medium. On larger windows a list may become cards, a carousel or several columns, and show more of each item. Keep 40–60 characters per line (up to 120 on large screens, with more line height) ([line length](../sources/m3/components_lists.md#line-length), [swap components](../sources/m3/components_lists.md#swap-components), [compact breakpoints](../sources/m3/components_lists.md#compact-breakpoints), [medium & expanded breakpoints](../sources/m3/components_lists.md#medium--expanded-breakpoints)).
- **Expand and collapse**: an item holding other items opens like a folder, with a container transform; its trailing expand icon sits in a round `surface-container` container while open (*site tokens* `md.comp.list.expand`) ([expand & collapse](../sources/m3/components_lists.md#expand--collapse)).
- **Swipe to reveal** is Android Views only; the primary action is the last, end-aligned one, and a full swipe triggers it. Swiped actions need another way in: a more icon, a tap, double tap or long press ([swipe](../sources/m3/components_lists.md#swipe), [configurations](../sources/m3/components_lists.md#configurations)).
- **Selection is never shown by colour alone**: add a radio button or checkbox, an icon, or a non-colour style ([indicate selection with more than color](../sources/m3/components_lists.md#indicate-selection-with-more-than-color)).
- **Keyboard** ([keyboard navigation](../sources/m3/components_lists.md#keyboard-navigation), [focus](../sources/m3/components_lists.md#focus)):
  - **Tab** moves to the list and out of it. Focus goes to the **selected item**, otherwise the first.
  - **Down** or **Right** moves to the next item, **Up** or **Left** to the previous, **wrapping** at the ends.
  - **Space** or **Enter** selects or activates.
  - In a multi-action list the item itself isn't selectable. Tab focuses its first action, and the arrows move between all the actions, across items.
- **Accessible names**: an item is named by its label and supporting text. On the web, a selectable list is a **listbox** named by its kind of selection, and its items are **options** with a selected state. A list you can't select from has no role ([labeling elements](../sources/m3/components_lists.md#labeling-elements)).

## Dividers

Token tables on the site (*site tokens*): [Divider](../sources/m3/components_divider.md#tokens-divider-mdcompdivider).

1 thick, `outline-variant` (*tokens* `DividerTokens`).

| Divider | Start margin | End margin |
| --- | --- | --- |
| Full width | 0 | 0 |
| Inset | 16 | 0 |
| Middle inset | 16 | 16 |

Any width; 4 between a divider and its supporting text; 8 above and 8 below a divider ([divider → measurements](../sources/m3/components_divider.md#measurements)). The page's text calls inset dividers "equally indented from both sides by default", while its table gives the inset divider 0 at the end and only the middle-inset one 16 at both; the table above follows the measurements table ([inset dividers](../sources/m3/components_divider.md#inset-dividers)).

- **Full width** between larger, unrelated sections, or between interactive and non-interactive areas (in a card); **inset** between related items, aligned with their leading element (an icon or avatar) ([divider → full-width](../sources/m3/components_divider.md#full-width-dividers), [inset](../sources/m3/components_divider.md#inset-dividers)).
- Use dividers **sparingly**; too many clutter the screen. Make them **visible but not bold**. Use one only when open space can't group the items, and to **group** things, not to separate every item. List items with a repeating format may need only the space between them ([divider](../sources/m3/components_divider.md), [full-width dividers](../sources/m3/components_divider.md#full-width-dividers), [using dividers both ways on the same screen](../sources/m3/components_divider.md#using-dividers-both-ways-on-the-same-screen)).
- **Both kinds on one screen** reinforce the hierarchy: full width between kinds of content, inset between nested items ([same](../sources/m3/components_divider.md#using-dividers-both-ways-on-the-same-screen)).
- A **vertical divider** may separate content on a large screen (text from media) ([vertical divider](../sources/m3/components_divider.md#vertical-divider)).
- Dividers are decorative: **no contrast minimum** ([divider → accessibility](../sources/m3/components_divider.md)).

## Carousel

Token tables on the site (*site tokens*): [Carousel item](../sources/m3/components_carousel.md#tokens-carousel-item-mdcompcarousel-item).

| Layout | For | Scrolling |
| --- | --- | --- |
| Multi-browse | Many visual items at once (photos); on compact at most 3 items with text | Snap |
| Uncontained | Traditional carousel, customised or text-heavy items flowing past the edge; multi-aspect ratio variant for items 9:16 to 16:9 | Default or snap |
| Hero, center-aligned hero | Spotlighting one large item with a peek at the next | Snap |
| Full-screen | Vertical, immersive feeds; portrait on compact and medium only | Snap only |

([carousel → usage](../sources/m3/components_carousel.md#usage))

| Layout | Padding | Between items | Item corners | Small items |
| --- | --- | --- | --- | --- |
| Multi-browse, hero, center-aligned hero | 16 at the sides, 8 top and bottom | 8 | 28 | 40–56 wide |
| Uncontained (and multi-aspect ratio) | 16 at the leading edge only, 8 top and bottom | 8 | 28 | — |
| Full-screen | 0 | 16 | — | — |

Items are `surface`, corners 28; an outlined item has a 1 `outline` border (*site tokens* `md.comp.carousel-item`). Items are vertically centred (centred in full-screen); large and medium items are dynamic in width ([carousel → multi-browse measurements](../sources/m3/components_carousel.md#measurements), [full-screen measurements](../sources/m3/components_carousel.md#measurements-5)).

- Items are fully visible except in the uncontained layout ([usage](../sources/m3/components_carousel.md#usage)); items are `surface` ([specs → color](../sources/m3/components_carousel.md#color)). Any layout may be centred; centre-aligned hero is the usual one ([usage](../sources/m3/components_carousel.md#usage)).
- **Items**: large (adjustable maximum width, never too small to recognise), medium (dynamic), small (40–56). They change size as they move, with a parallax effect. Uncontained items are one size. Use the multi-aspect ratio layout only when items really differ in width ([carousel items](../sources/m3/components_carousel.md#carousel-items), [uncontained multi-aspect ratio](../sources/m3/components_carousel.md#uncontained-multi-aspect-ratio), [scrolling](../sources/m3/components_carousel.md#scrolling)).
- **Text** is optional and brief, at most two lines on compact unless the background is simple, and shortened on smaller items; for lots of text use the uncontained layout or cards ([item text](../sources/m3/components_carousel.md#item-text-optional)).
- **How many**: up to three items on compact, more on larger windows; full-screen always one. Full-screen is **portrait only**, never landscape, and snaps to the container's edges ([adaptive design](../sources/m3/components_carousel.md#adaptive-design), [full-screen](../sources/m3/components_carousel.md#full-screen), [scrolling](../sources/m3/components_carousel.md#scrolling)).
- **On a vertically scrolling page, all items must be reachable without scrolling sideways.** Add a **Show all** button below the carousel (4 padding), or a **48** arrow icon button beside its leading-aligned header. Either opens a vertical page of every item that repeats the header. Don't add arrows or icons inside or beside the carousel, or cover it; other buttons go above or below. Full-screen carousels don't need this ([accessibility requirements on scrolling pages](../sources/m3/components_carousel.md#accessibility-requirements-on-scrolling-pages), [requirements on scrolling pages](../sources/m3/components_carousel.md#requirements-on-scrolling-pages)).
- With **reduced motion**, no parallax and no growing items; items reach the window's edges ([reduced motion](../sources/m3/components_carousel.md#reduced-motion)).
- **Keyboard**: **Tab** puts focus on the first item. **Tab** or the **arrows** move between items. **Space** or **Enter** activates one. **Up** and **Down** leave the carousel for the next element (such as Show all). The container itself never takes focus ([initial focus](../sources/m3/components_carousel.md#initial-focus), [keyboard navigation](../sources/m3/components_carousel.md#keyboard-navigation)).
- **Accessible name**: the container has the **container** role and a label; each item's label says which item it is and how many there are ([labeling elements](../sources/m3/components_carousel.md#labeling-elements)).

## Dialogs

Token tables on the site (*site tokens*): [Dialog - Basic](../sources/m3/components_dialogs.md#tokens-dialog---basic-mdcompdialog), [Dialog - Full screen](../sources/m3/components_dialogs.md#tokens-dialog---full-screen-mdcompfull-screen-dialog).

| Part | Basic dialog |
| --- | --- |
| Container | `surface-container-high`, elevation 3, corners 28 |
| Width | 280–560 |
| Padding | 24 all sides; 16 icon–title, 16 title–body, 24 body–actions, 8 between buttons |
| Icon | 24, `secondary`; with an icon the content is centred, without it start-aligned |
| Text | headline `on-surface`, headline small; supporting text `on-surface-variant`, body medium; actions `primary`, label large |

([dialogs → basic dialog measurements](../sources/m3/components_dialogs.md#basic-dialog-measurements); colours *tokens* `DialogTokens`)

- **For critical information or a decision that blocks the app's normal use**, sparingly. **Low or medium priority is a snackbar**, a choice without interruption a menu ([usage](../sources/m3/components_dialogs.md#usage), [similar components](../sources/m3/components_dialogs.md#similar-components)).
- **One task per dialog**; surfaces behind a dialog get a **scrim** ([dialogs](../sources/m3/components_dialogs.md), [container and scrim](../sources/m3/components_dialogs.md#container-and-scrim)).
- **Headline**: a brief, clear statement or question. **No apologies, no "Warning!", no "Are you sure?"** It may wrap to a second line. In a full-screen dialog, a long or variable headline (translations) goes in the content area, not the app bar ([headline](../sources/m3/components_dialogs.md#headline-optional)).
- **Buttons** ([buttons](../sources/m3/components_dialogs.md#buttons)):
  - At the **trailing edge**: the **confirming action nearest the edge**, the dismissing one before it.
  - **At most two.** One alone is only for acknowledging; two means confirm and dismiss.
  - A confirming action may be disabled until a choice is made. **A dismissing action never is.**
  - **No third action** (Learn more): expand inline instead.
  - Stacked buttons put the confirming one on top.
- **Full-screen dialog** ([saving selections](../sources/m3/components_dialogs.md#saving-selections), [confirmation](../sources/m3/components_dialogs.md#confirmation), [dialog windows](../sources/m3/components_dialogs.md#dialog-windows), [full-screen dialog](../sources/m3/components_dialogs.md#full-screen-dialog), [navigation](../sources/m3/components_dialogs.md#navigation)):
  - **Use it for** a series of tasks (a new calendar event), forms with keyboard input, changes not saved instantly, or content that opens more dialogs.
  - **Compact only.** Medium and up use a basic dialog.
  - Save confirms. The close X (the app bar's only navigation) or Cancel dismisses. Closing with unsaved changes asks in a basic dialog.
  - The confirm label says what happens (Send, Create), never Done, OK or Close.
  - **Its confirm button is never disabled.** A basic dialog follows it only when the action fails.
  - It's the only dialog that other dialogs or menus may open over. A FAB opens it with a container transform.
  - Sizes: corners 0, at most 560 wide; header 56 with a start-aligned headline and a 24 close icon; a bottom action bar 56 high across the full width; dividers 1; 24 padding at the top and sides, 8 between elements ([full-screen dialog measurements](../sources/m3/components_dialogs.md#full-screen-dialog-measurements)).
  - Colours (*site tokens* `md.comp.full-screen-dialog`): container and header `surface`, elevation 0; on scroll the header turns `surface-container` at elevation 2; headline `on-surface` title large; close icon 24 `on-surface`; the confirm action `primary` label large. The page's colour list starts with `surface-container-high` instead ([full-screen dialog color](../sources/m3/components_dialogs.md#full-screen-dialog-color)).
- **Errors**: field errors inline, all at once; general errors (network) in a basic dialog when confirming fails ([error messages](../sources/m3/components_dialogs.md#error-messages)).
- **Position**: centred by default; on larger windows it may be placed elsewhere, at least **56** from the window's edges; never partly off screen or covered ([adaptive design](../sources/m3/components_dialogs.md#expanded-breakpoint), [position](../sources/m3/components_dialogs.md#position)).
- **Scrolling**: avoid it; if needed, the title stays at the top and the buttons at the bottom; the dialog never scrolls with the page behind it ([scrolling](../sources/m3/components_dialogs.md#scrolling)).
- **Motion**: it appears with the enter and exit transition ([appearing](../sources/m3/components_dialogs.md#appearing)).
- **Focus** goes to the first interactive element when it opens, and cycles inside it with Tab and Shift+Tab. Space or Enter triggers the focused element ([initial focus](../sources/m3/components_dialogs.md#initial-focus), [keyboard navigation](../sources/m3/components_dialogs.md#keyboard-navigation)). Focus returns to what opened it when it closes ([foundations → focus](../foundations/icons-and-accessibility.md#focus-and-keyboard)). **Esc** closes it ([keyboard navigation](../sources/m3/components_dialogs.md#keyboard-navigation)).
- **Accessible name**: the headline; on the web a basic dialog has the **alertdialog** role; its buttons and fields are named by their own rules ([labeling elements](../sources/m3/components_dialogs.md#labeling-elements)).

## Bottom sheets

Token tables on the site (*site tokens*): [Sheets - Bottom](../sources/m3/components_bottom-sheets.md#tokens-sheets---bottom-mdcompsheetbottom).

| Part | Value |
| --- | --- |
| Container | `surface-container-low`, top corners 28, elevation 1 |
| Width | full width up to **640**, with a **72** top margin; wider windows give it a **56** top margin and 56 side margins |
| Drag handle | 32×4, `on-surface-variant`, centred, 16 above and below, a **48** target; optional |
| Scrim | modal sheets only |

([bottom sheets → measurements](../sources/m3/components_bottom-sheets.md#measurements); *tokens* `SheetBottomTokens`)

- Supplementary content and actions, at **compact and medium** window sizes; secondary, never the product's main content ([bottom sheets](../sources/m3/components_bottom-sheets.md), [usage](../sources/m3/components_bottom-sheets.md#usage)).
- **Standard**: lives beside the main UI, both usable (a music player, details over a map); has preset heights, and at full height a collapse icon in an app bar ([standard bottom sheets](../sources/m3/components_bottom-sheets.md#standard-bottom-sheets)).
- **Modal**: blocks the app like a dialog. On phones it's an alternative to a menu or a simple dialog, especially for long lists or items with descriptions and icons. **Mobile only.** It opens at **at most 50%** of the screen height, can be pulled to full height, and scrolls inside. It closes on a choice, a scrim tap, a swipe down, or its close button, which a full-height sheet shows ([modal bottom sheets](../sources/m3/components_bottom-sheets.md#modal-bottom-sheets), [visibility](../sources/m3/components_bottom-sheets.md#visibility)).
- **Heights**: preset heights, or a collapsed and an expanded state. Dragging or selecting the handle moves between them or closes the sheet. The **scrim always closes** it. Resizing never needs dragging: without a drag handle, add a button that does it. The top **48** of a resizable sheet is its handle's target. Content scrolls inside the sheet, independent of the page ([behavior](../sources/m3/components_bottom-sheets.md#behavior), [custom positioning](../sources/m3/components_bottom-sheets.md#custom-positioning), [touch target area](../sources/m3/components_bottom-sheets.md#touch-target-area), [dragging](../sources/m3/components_bottom-sheets.md#dragging), [scrolling](../sources/m3/components_bottom-sheets.md#scrolling)).
- **Keyboard**: Tab reaches the drag handle; Space or Enter steps through the heights ([bottom sheets → keyboard navigation](../sources/m3/components_bottom-sheets.md#keyboard-navigation), [initial focus](../sources/m3/components_bottom-sheets.md#initial-focus)). **Label only the drag handle**, as a **button** ([labeling](../sources/m3/components_bottom-sheets.md#labeling)).
- On medium and expanded windows it has a maximum width; for more complex tasks and flows consider a non-transient surface such as a floating sheet. From expanded up (desktop) a side sheet can show the same content instead ([adaptive design](../sources/m3/components_bottom-sheets.md#medium--expanded-breakpoints)).

## Side sheets

Token tables on the site (*site tokens*): [Sheets - Side](../sources/m3/components_side-sheets.md#tokens-sheets---side-mdcompsheetside).

- **Standard**: supplementary content or actions beside the main content (filters, details), mostly on **medium and expanded** windows. It stays while the content is used, and the content area shrinks to make room. **Modal** on compact: it must be closed to use the content ([side sheets → usage](../sources/m3/components_side-sheets.md#usage), [adaptive design](../sources/m3/components_side-sheets.md#adaptive-design)).
- At the **trailing edge** (left in RTL), full height, fixed width (**400** max as a third pane, [foundations → layout](../foundations/layout.md#panes)); may be inset **16** from the edges, no more ([usage](../sources/m3/components_side-sheets.md#usage)).
- **A close affordance (a close icon button) is always present.** The accessibility tab requires it; the anatomy calls it highly recommended. Add a back button for a second level. Add a divider between action buttons and content, or between the user's and the system's content. Action buttons (Save, Edit) get emphasis by elevation, fill and tone ([anatomy](../sources/m3/components_side-sheets.md#anatomy), [interaction & style](../sources/m3/components_side-sheets.md#interaction--style)).
- **The sources disagree on the width**: the page gives a maximum of 400, the site's token table a docked width of **256** (*site tokens* `md.comp.sheet.side`). Name both rather than picking one.
- **Colours**: standard `surface`, modal `surface-container-low` with a scrim. Modal corners **16** on the side facing the content; a detached sheet 16 all round. Headline `on-surface-variant` title large. Text and icons `on-surface-variant`. Divider `outline-variant` (the page; the site's token table gives the divider `outline`) ([standard side sheet color](../sources/m3/components_side-sheets.md#standard-side-sheet-color), [modal side sheet color](../sources/m3/components_side-sheets.md#modal-side-sheet-color), [differences from M2](../sources/m3/components_side-sheets.md#differences-from-m2)).
- A modal sheet on small screens may become a standard one on larger screens; the width has a default but can change with the layout; **in RTL it sits at the left edge**, all elements reversed ([content](../sources/m3/components_side-sheets.md#content-optional), [adaptive design](../sources/m3/components_side-sheets.md#adaptive-design), [RTL language support](../sources/m3/components_side-sheets.md#rtl-language-support)).
- **Padding**: 24 at the start and end (16 at the start before a leading icon), 12 between the top elements ([side sheets → standard side sheet measurements](../sources/m3/components_side-sheets.md#standard-side-sheet-measurements), [modal side sheet measurements](../sources/m3/components_side-sheets.md#modal-side-sheet-measurements)).
- **Bottom actions**: 72 high, 16 above and 24 below, aligned to the **start** (left in left-to-right) ([side sheets → modal side sheet measurements](../sources/m3/components_side-sheets.md#modal-side-sheet-measurements)).
- **Scrolls vertically on its own, never horizontally** ([behavior](../sources/m3/components_side-sheets.md#behavior)).
- **Accessibility**: role **dialog**; its actions are in the Tab order; **Tab** reaches the icon buttons, **Space** or **Enter** activates them ([labeling](../sources/m3/components_side-sheets.md#labeling), [initial focus](../sources/m3/components_side-sheets.md#initial-focus), [keyboard navigation](../sources/m3/components_side-sheets.md#keyboard-navigation)).
- Elevation: standard (docked) 0, modal 1 ([foundations → elevation](../foundations/elevation.md#levels)).
