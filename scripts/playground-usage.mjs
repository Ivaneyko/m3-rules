// What each component page says about using it, taken from the rule files (components/*.md and
// patterns/component-selection.md). `use`: what it is for, `where`: placement, `avoid`: mistakes.
export const usage = {
  'navigation-drawer': {
    use: ['Only to keep an existing drawer: the expanded navigation rail replaces it.', 'Five or more destinations or two levels of hierarchy.'],
    where: ['Standard on expanded and larger windows, modal on compact and medium.'],
    avoid: ['Together with another primary navigation.', 'Icons on only some destinations.'],
  },
  checkbox: {
    use: ['One or more options from a list, sub-selections, or one item on or off.'],
    where: ['In forms and lists, with an adjacent label that also selects it.'],
    avoid: ['A choice of exactly one: use radios.', 'Density by default.'],
  },
  'radio-button': {
    use: ['Exactly one of five or fewer options, all visible.'],
    where: ['Listed vertically, one pre-selected.'],
    avoid: ['Horizontal or nested groups.', 'No way to opt out when opting out is needed.'],
  },
  switch: {
    use: ['A binary setting that takes effect at once, without Save.'],
    where: ['Settings lists, always with an inline label.'],
    avoid: ['Two opposing options: use a connected button group.', 'Replacing a button.', 'Text inside the switch.', 'Values saved by a Submit button.'],
  },
  chips: {
    use: ['Filter chips narrow results; input chips hold what the person entered.'],
    where: ['In a set 8 apart, that wraps or scrolls.'],
    avoid: ['A single filter chip.', 'Labels over 20 characters.', 'Primary actions: use buttons.'],
  },
  menus: {
    use: ['A temporary set of actions or choices.'],
    where: ['Beside, below or above the element that opens it; a bottom sheet on compact.'],
    avoid: ['Removing unavailable items: disable them.', 'Switches or buttons inside items.', 'Always-needed actions: use a toolbar.'],
  },
  sliders: {
    use: ['A value along a range where changes take effect at once.'],
    where: ['Larger sizes for emphasis; XL only as the focus of a page.'],
    avoid: ['Too many stops.', 'Vertical range sliders.', 'An inset icon below size M.'],
  },
  'text-fields': {
    use: ['Entering text. Filled by default.'],
    where: ['Full width only on compact; 20 apart.'],
    avoid: ['Mixing filled and outlined.', 'Placeholders as labels.', 'Errors that don’t say how to fix.'],
  },
  select: {
    use: ['One option from a list where space matters.'],
    where: ['In forms, as a text field with a dropdown icon.'],
    avoid: ['Five or fewer options that could stay visible: use radios.'],
  },
  search: {
    use: ['Search bar for one view, search app bar when search is the main function, an icon when secondary.'],
    where: ['Top of its pane. Docked view on medium and expanded, full-screen on compact.'],
    avoid: ['surface-container-high on a surface-container background.', 'Suggestions a screen reader isn’t told about.'],
  },
  'date-pickers': {
    use: ['Docked for near and distant dates, modal for near ones, modal input for typed dates.'],
    where: ['Dialog on compact, field dropdown on medium and expanded.'],
    avoid: ['The modal calendar for a date of birth.', 'The browser’s own date input.', 'Input masks.'],
  },
  'time-pickers': {
    use: ['Only when any minute can be chosen. Scroll, input or dial.'],
    where: ['Inline where possible; the dial only in a modal.'],
    avoid: ['A dial that scrolls or is cut off.', 'No text input alternative.', 'Preset times: use buttons.'],
  },
  'scroll-fields': {
    use: ['Picking a number from a list: weight, distance, temperature.'],
    where: ['Inline, with a text input alternative.'],
    avoid: ['Times: use a time picker.', 'More than four digits.'],
  },
  'app-bars': {
    use: ['Navigation, a headline and one action, two at most, for the current page.', 'Search on a home page; medium or large flexible to emphasise the headline.'],
    where: ['Top of the page, full window width, default height.'],
    avoid: ['More than two page actions: use a toolbar.', 'A truncated headline.', 'More than one filled or tonal button.'],
  },
  'navigation-bar': {
    use: ['Three to five top-level destinations.'],
    where: ['Bottom of compact and medium windows; a FAB sits above it.'],
    avoid: ['Desktop.', 'Fewer than three destinations: use tabs.', 'Truncated labels, or a toolbar on the same screen.'],
  },
  'navigation-rail': {
    use: ['Collapsed: 3–7 destinations. Expanded (from a menu button) replaces the drawer and may add secondary ones.'],
    where: ['Leading edge, medium to extra-large windows, outside every pane.'],
    avoid: ['A rail together with a navigation bar.', 'A FAB below the destinations.'],
  },
  tabs: {
    use: ['Related content at the same level. Primary for the main set, secondary below them.'],
    where: ['At the top of the content, under the app bar.'],
    avoid: ['Sequential content.', 'More than four fixed tabs on compact: scroll them.', 'Icons on only some tabs.'],
  },
  toolbars: {
    use: ['Actions for the page, more than an app bar holds. Docked for global ones, floating for contextual ones.'],
    where: ['Docked at the bottom; floating 16 from the edge (24 when vertical).'],
    avoid: ['Together with a navigation bar.', 'A filled button and a FAB together.'],
  },
  cards: {
    use: ['Content and actions about one subject, easy to scan.', 'Filled separates least, elevated more, outlined most.'],
    where: ['Grids and collections at one shared elevation, 8 apart.', 'Columns or rows on large windows; consider a list on compact.'],
    avoid: ['A card that is both clickable and holds buttons.', 'Cards where spacing or headings would do.', 'Scrolling inside a card on mobile.'],
  },
  lists: {
    use: ['Text, icons and images listed vertically, for reading and choosing.', 'One selection mode per list: radios, checkboxes, switches or a single action.'],
    where: ['Edge to edge on compact; list and details side by side from medium.', 'Segmented lists use gaps; dividers only for uncontained ones.'],
    avoid: ['Moving the same element between positions.', 'More than two or three trailing actions.', 'Selection shown by colour alone.'],
  },
  dividers: {
    use: ['To group content when open space can’t.'],
    where: ['Full width between unrelated sections; inset between related items.'],
    avoid: ['A divider between every item.', 'Heavy or bold lines.'],
  },
  carousel: {
    use: ['A collection of visual items that scrolls; text is optional and brief.'],
    where: ['Up to three items on compact, more on larger windows. Full-screen is portrait only.'],
    avoid: ['Items reachable only by sideways scrolling: add Show all.', 'Arrows or icons inside or over the carousel.', 'Lots of text: use cards.'],
  },
  dialogs: {
    use: ['Critical information or a decision that blocks normal use.', 'Full-screen for forms with typing, on compact only.'],
    where: ['Centred; actions at the trailing edge, confirm nearest the edge.'],
    avoid: ['“Are you sure?”, “Warning!” or apologies.', 'More than two actions.', 'A disabled dismiss button.', 'Low-priority news: use a snackbar.'],
  },
  'bottom-sheets': {
    use: ['Secondary content and actions; a modal one instead of a menu for long lists.'],
    where: ['Compact and medium windows; up to 640 wide. Modal only on phones.'],
    avoid: ['The product’s main content.', 'Resizing that needs a drag: keep the handle a button.'],
  },
  'side-sheets': {
    use: ['Filters or details beside the main content.'],
    where: ['Trailing edge. Standard on medium and expanded, modal on compact.'],
    avoid: ['No close button.', 'Sideways scrolling.'],
  },
  buttons: {
    use: ['Filled: the final action of a flow (Save, Confirm), ideally one per page.', 'Tonal: lower priority with more weight than outlined. Outlined: important, not the main action. Text: lowest priority.', 'Elevated: only to stand out from a busy background. Toggle buttons: binary choices.'],
    where: ['In forms, cards and dialogs; text buttons at a dialog’s trailing edge.', 'Keep the same order across window sizes.'],
    avoid: ['Labels over 1–3 words, wrapped or truncated; use sentence case.', 'Underlined text buttons.', 'A button narrower than its label, or a long bar on large windows.'],
  },
  'icon-buttons': {
    use: ['Default opens things (menu, search); toggle is on or off (favourite, bookmark).', 'Filled for key actions, sparingly; tonal, outlined, standard for less.'],
    where: ['App bars, toolbars, list items and cards.', 'Buttons of similar importance share a size. Always with a tooltip.'],
    avoid: ['Many at once: use a toolbar or group.', 'A toggle for an action with no selected state.', 'Selection shown by colour alone.'],
  },
  'button-groups': {
    use: ['Standard: related actions that react to each other.', 'Connected: choosing options, switching views, sorting. It replaces the segmented button.'],
    where: ['One line, spanning its page or surface, with a maximum width on large windows.'],
    avoid: ['Text or standard icon buttons in a group.', 'Mixed colour styles in a connected group.', 'Wrapping to a second line.'],
  },
  'split-button': {
    use: ['A main action plus a menu of closely related ones.'],
    where: ['Where one action leads and its variants are wanted nearby; larger for hero moments.'],
    avoid: ['A colour change when selected.', 'A label longer than 1–2 words.', 'Replacing the menu with an unrelated component.'],
  },
  fabs: {
    use: ['The screen’s most important constructive action: create, share, start. Medium suits most cases.'],
    where: ['Lower right on compact and medium; consider the upper left (rail) on expanded.'],
    avoid: ['More than one per screen.', 'Destructive, minor or overflow actions.', 'A disabled FAB: remove it instead.'],
  },
  'extended-fab': {
    use: ['Long scrolling views needing the action at hand, or when a label explains better than an icon.'],
    where: ['Bottom centre or trailing edge on compact and medium; bottom right from expanded.'],
    avoid: ['An icon alone.', 'Labels over two words.', 'Using it with a floating toolbar or inside cards.'],
  },
  'fab-menu': {
    use: ['2–6 closely related actions behind one FAB.'],
    where: ['At the trailing edge, where the FAB was.'],
    avoid: ['Opening from an extended FAB.', 'Items without labels.', 'Use with a floating toolbar or navigation rail.'],
  },
  badges: {
    use: ['An unread notification (small dot) or a count or status (large) on a navigation destination.'],
    where: ['On icons in the navigation bar, rail, app bars and tabs.', 'At the icon’s ending edge, never over the icon.', 'A dot where space is tight, a count where nothing collides.'],
    avoid: ['More than four characters (999+).', 'Keeping the badge after its destination is opened.', 'Custom colours without 3:1 contrast.'],
  },
  progress: {
    use: ['A wait over 5 s. Determinate when real progress is known, indeterminate when it isn’t.', 'Wavy suits long, expressive processes.'],
    where: ['Linear along the edge of what loads.', 'Circular centred on what loads, or where new items will appear.', 'In a button: circular, in the label’s colour, with no track.'],
    avoid: ['One indicator per item in a group.', 'Covering existing content.', 'Different variants for the same process.', 'Blocking a long wait with no way to leave the page.'],
  },
  'loading-indicator': {
    use: ['A short wait of unknown length, 200 ms to 5 s. It replaces the indeterminate circular indicator.'],
    where: ['Centred on the page or container that loads, or in a button.', 'Contained over other content and for pull to refresh.'],
    avoid: ['Waits under 200 ms: show nothing.', 'Using it as decoration.', 'Turning it into a progress indicator.'],
  },
  snackbar: {
    use: ['A short, low-priority update about something the app did or will do.'],
    where: ['At the bottom, in front of content, above a FAB or docked toolbar.', 'Left or centre aligned from medium windows, never flush to an edge.', 'On the web, also show an auto-closing message’s news inline.'],
    avoid: ['More than one action, or a filled button.', 'The only way to reach a core task.', 'Icons, styled text or links.', 'High-priority messages: use a dialog.'],
  },
  tooltips: {
    use: ['Plain: names an element with no text, such as an icon button.', 'Rich: explains a term or a new feature, with up to two text buttons.'],
    where: ['Plain above its element, below in an app bar.', 'Rich at the bottom right, never covering its element.'],
    avoid: ['Critical information: use a dialog.', 'A tooltip on an element that already has a label.', 'A persistent tooltip on an icon button.'],
  },
};
