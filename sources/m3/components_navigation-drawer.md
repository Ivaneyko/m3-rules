# Navigation drawer

slug: navigation-drawer  |  updated: 2026-07-30T07:35:20.442Z

## Overview

**Note:** The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](/m3/pages/navigation-rail/overview/), which has mostly the same functionality of the navigation drawer and adapts better across breakpoints.

- Use standard navigation drawers in expanded, large, and extra-large breakpoints
- Use modal navigation drawers in compact and medium breakpoints
- Can be open or closed by default
- Two variants: standard and modal
- Put the most frequent destinations at the top and group related destinations together

> **Figure:** Standard navigation drawer; Modal navigation drawer *(Picture: 2 variants of navigation drawers: standard and modal.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The navigation drawer is no longer recommended. Use the expanded navigation rail instead. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Variants: Distinguishes two separate variants of navigation drawer: Standard and modal
- Shape: Rounded corners at the ending edge of the drawer
- States: Updated color and shape for indicating selected state

> **Figure:** M2: Navigation drawer had square corners and a rectangular shape indicating the active destination *(Picture: M2 navigation drawer with 4 destinations in a mail app. The active destination “Inbox” is rectangular.)*

> **Figure:** M3: Navigation drawer has rounded corners, new color mappings, and an updated style for indicating the active destination *(Picture: M3 navigation drawer with 4 destinations in a mail app. The active destination “Inbox” has rounded corners.)*

## Specs

**Note:** The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](/m3/pages/navigation-rail/overview/), which has mostly the same functionality of the navigation drawer and adapts better across breakpoints.

> **Figure:** Container; Headline; Label text; Active indicator; Badge label text; Scrim; Icon *(Picture: Navigation drawer diagram numbering 7 elements)*

### Tokens & specs

The navigation drawer has one token set. [Learn about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: Navigation drawers (baseline) (`md.comp.navigation-drawer`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `modal.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `standard.container.color` | `md.sys.color.surface` |
| Enabled / Container | `modal.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `standard.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `container.height` | 100% |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.large.end` = corners 0dp 16dp 16dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Container | `bottom.container.shape` | `md.sys.shape.corner.large.top` = corners 16dp 16dp 0dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Container | `container.width` | 360dp |
| Enabled / Label text | `active.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled / Label text | `inactive.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `active.label-text.weight` | `md.sys.typescale.label-large.weight.prominent` = 700 |
| Enabled / Label text | `label-text.type` | `md.comp.navigation-drawer.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Icon | `active.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `inactive.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `icon.size` | 24dp |
| Enabled / Headline | `headline.color` | `md.sys.color.on-surface-variant` |
| Enabled / Headline | `headline.font` | `md.sys.typescale.title-small.font` |
| Enabled / Headline | `headline.line-height` | `md.sys.typescale.title-small.line-height` = 20pt |
| Enabled / Headline | `headline.size` | `md.sys.typescale.title-small.size` = 14pt |
| Enabled / Headline | `headline.tracking` | `md.sys.typescale.title-small.tracking` = 0.1pt |
| Enabled / Headline | `headline.weight` | `md.sys.typescale.title-small.weight` = 500 |
| Enabled / Headline | `headline.type` | `md.comp.navigation-drawer.headline.font` = 14/20 500 tracking 0.1 |
| Enabled / Active indicator | `active-indicator.color` | `md.sys.color.secondary-container` |
| Enabled / Active indicator | `active-indicator.height` | 56dp |
| Enabled / Active indicator | `active-indicator.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Active indicator | `active-indicator.width` | 336dp |
| Enabled / Large badge label | `large-badge-label.color` | `md.sys.color.on-surface-variant` |
| Enabled / Large badge label | `large-badge-label.font` | `md.sys.typescale.label-large.font` |
| Enabled / Large badge label | `large-badge-label.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Large badge label | `large-badge-label.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Large badge label | `large-badge-label.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Large badge label | `large-badge-label.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Large badge label | `large-badge-label.type` | `md.comp.navigation-drawer.large-badge-label.font` = 14/20 500 tracking 0.1 |
| Hovered / Label text | `active.hover.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered / Label text | `inactive.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `active.hover.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `inactive.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `active.hover.icon.color` | `md.sys.color.on-secondary-container` |
| Hovered / Icon | `inactive.hover.icon.color` | `md.sys.color.on-surface` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Focused / Label text | `active.focus.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused / Label text | `inactive.focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / State layer | `active.focus.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `inactive.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `active.focus.icon.color` | `md.sys.color.on-secondary-container` |
| Focused / Icon | `inactive.focus.icon.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Label text | `active.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / Label text | `inactive.pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `active.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `inactive.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `active.pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / Icon | `inactive.pressed.icon.color` | `md.sys.color.on-surface` |

*5 deprecated tokens left out.*

### Color

> **Figure:** Navigation drawer color roles used for light and dark schemes: Surface container low; On surface variant; On secondary container; On secondary container; Secondary container; On secondary container; On surface variant; On surface variant; Scrim *(Picture: Navigation drawer diagram numbering 9 color roles.)*

For divider color roles, go to [divider specs](/m3/pages/divider/specs).

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

> **Figure:** Navigation drawer states: Enabled; Hovered; Focused; Pressed *(Picture: 4 navigation drawers illustrating enabled, hovered, focused, and pressed states.)*

[State specs are in the tokens module above](/m3/pages/navigation-drawer/specs#6207b00f-a259-41d2-8146-b6efc6380976)

### Measurements

#### Standard navigation drawer

> **Figure:** Element size measurements *(Picture: Standard navigation drawer with measurements shown for various elements.)*

> **Figure:** Padding and margins *(Picture: Standard navigation drawer with measurements shown for padding and margins.)*

| Attribute | Value |
| --- | --- |
| Container height | 100% |
| Container width | 360dp |
| Container shape | 0,16,16,0dp corner radii |
| Icon size | 24dp |
| Active indicator height | 56dp |
| Active indicator shape | 28dp |
| Active indicator width | 336dp |
| Horizontal label alignment | Start-aligned |
| Left padding | 28dp |
| Right padding | 28dp |
| Active indicator padding | 12dp |
| Padding between elements | 0dp |

#### Modal navigation drawer

> **Figure:** Element size measurements *(Picture: Modal navigation drawer with measurements shown for various elements.)*

> **Figure:** Padding and margins *(Picture: Modal navigation drawer with measurements shown for padding and margins.)*

| Attribute | Value |
| --- | --- |
| Container height | 100% |
| Container width | 360dp |
| Icon size | 24dp |
| Active indicator height | 56dp |
| Active indicator shape | 28dp |
| Active indicator width | 336dp |
| Horizontal label alignment | Start-aligned |
| Left padding | 28dp |
| Right padding | 28dp |
| Active indicator padding | 12dp |
| Padding between elements | 0dp |

## Guidelines

**Note:** The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](/m3/pages/navigation-rail/overview/), which has mostly the same functionality of the navigation drawer and adapts better across breakpoints.

> **Figure:** Navigation drawer with 4 primary destinations

### Usage

Navigation drawers provide access to destinations and app functionality, such as switching accounts. They can either be permanently on-screen or opened and closed by a navigation menu icon. One navigation destination is always active.

Navigation drawers are recommended for:

- Apps with 5 or more top-level destinations
- Apps with 2 or more levels of navigation hierarchy
- Quick navigation between unrelated destinations
- Replacing the navigation rail or navigation bar on large screens

> **Do:** Use a navigation drawer for 5 or more primary destinations, or more than 1 level of navigation hierarchy *(Picture: Navigation drawer with multiple destinations in a mail app.)*

Avoid using a navigation drawer with other primary navigation components, such as a navigation bar.

Instead, choose a single navigation component based on product requirements and breakpoints:

- Navigation bars for compact breakpoints
- Navigation rails for medium and expanded breakpoints
- Standard navigation drawers for expanded, large and extra-large breakpoints

> **Caution:** Avoid using two navigation components on the same screen *(Picture: Standard navigation drawer and navigation bar used together.)*

There are two variants of navigation drawers:

1. Standard navigation drawer
2. Modal navigation drawer

> **Figure:** Standard navigation drawer *(Picture: Standard navigation drawer with destinations in mail app.)*

> **Figure:** Modal navigation drawer *(Picture: Modal navigation drawer with destinations and scrim.)*

#### Standard navigation drawer

Standard navigation drawers provide access to drawer destinations and app content for layouts in expanded, large, and extra-large breakpoints.

Standard drawers can be permanently visible (best for frequently switching destinations) or opened and closed by tapping a menu icon (best for focusing more on screen content).

In medium and compact breakpoints, use modal drawers instead.

> **Figure:** Standard navigation drawer providing access to drawer destinations next to app content *(Picture: Standard navigation drawer in a mail app with active destination “Inbox” next to app content.)*

#### Modal navigation drawer

Modal navigation drawers use a scrim to block interaction with the rest of an app’s content, and don’t affect the screen’s layout grid.

Modal navigation drawers can be used in any breakpoint, but are primarily used in compact and medium sizes where space is limited or prioritized for app content.

They can be swapped with standard drawers on expanded, large, and extra-large breakpoints.

> **Figure:** Modal navigation drawer using a scrim to block interaction with the rest of an app’s content *(Picture: Modal navigation drawer with 1 active destination and scrim.)*

Modal navigation drawers are always opened by an action outside of the drawer, such as clicking a navigation menu icon in a navigation rail.

Modal drawers can be dismissed by:

- Selecting a drawer item
- Tapping the scrim
- Swiping toward the drawer’s anchoring edge (for example, swiping right-to-left for a left-aligned navigation drawer)

> **Figure:** A modal drawer opened by an action such as clicking a navigation menu icon (1) *(Picture: Diagram noting a navigation menu icon in a navigation rail.)*

Modal drawers can be dismissed by tapping the scrim or swiping the drawer toward its anchoring screen edge.

> **Figure:** 1. Dismiss by tapping the scrim 2. Dismiss by swiping the drawer *(Picture: 2 modal navigations illustrating tapping the scrim or swiping to dismiss a modal drawer)*

### Anatomy

Navigation drawers are essentially a list contained within a side sheet. They can also include headers, subheads, and dividers to organize longer lists.

> **Figure:** Navigation drawers can include headers, subheads, and dividers to organize longer lists Active Indicator; Icon; Label; Badge label; Sheet; Divider; Section label (optional); Scrim *(Picture: Navigation drawer diagram numbering 8 elements.)*

#### Sheet

A sheet holds all navigation drawer elements. Side sheets are used as the container for standard and modal navigation drawers.

Navigation drawers that open from the side are always placed on the start edge of the screen, on the left for left-to-right (LTR) languages, and on the right for right-to-left (RTL) languages.

> **Do:** A navigation drawer opens from the left side of the screen for left-to-right languages *(Picture: Modal navigation drawer opening from left side of screen.)*

#### Divider (optional)

Dividers can be used to separate groups of destinations within the navigation drawer.

> **Do:** Use full-width dividers (1) to separate groups of destinations *(Picture: Navigation drawer using horizontal dividers to separate a group of destinations)*

> **Don't:** Don’t use dividers to separate individual destinations *(Picture: Navigation drawer using horizontal dividers to separate individual destinations)*

#### Active indicator

The active indicator is a background shape communicating which destination of the navigation drawer is currently being displayed.

> **Figure:** The active indicator (1) is a background shape communicating which destination of the navigation drawer is currently being displayed *(Picture: Navigation drawer diagram numbering 1 element.)*

#### Label text and icons

Destinations in a navigation drawer take the form of actionable list items. Each item describes its destination using label text and an optional icon.

> **Figure:** Actionable list items in a navigation drawer describe each destination using (1) an optional icon and (2) required label text *(Picture: Navigation drawer diagram numbering 2 elements.)*

Label text should be clear and short enough that it isn’t cut off by the sheet.

> **Figure:** Navigation drawers can use text labels without icons *(Picture: Navigation drawer using only label text for 4 destinations. Label text “Inbox” in active destination.)*

> **Do:** Keep text labels concise, but truncate them if they extend beyond the container width *(Picture: Navigation drawer with 1 truncated text label.)*

> **Don't:** Don’t wrap label text *(Picture: Navigation drawer with 1 text label with wrapped label text.)*

> **Don't:** Don’t shrink text size in order to fit a text label on a single line *(Picture: Navigation drawer with 1 text label featuring smaller text.)*

Icons can supplement labels as indicators of a destination. When used, they should always be placed before text. Other app components and content should reference these icons.

> **Do:** Use recognizable icons when conventions exist *(Picture: Navigation drawer with active destination “Inbox” featuring recognizable icon.)*

> **Don't:** Don’t apply icons to some destinations and not others. Icons should be used for all destinations, or none. *(Picture: Navigation drawer with 4 destinations, 2 with text label and icon, 2 with only text label.)*

#### Section label (optional)

Short subhead section labels can help group related destinations in the navigation drawer.

> **Figure:** Related destinations can be grouped using short subhead section labels in the navigation drawer *(Picture: Navigation drawer showing subhead section labels.)*

#### Scrim (modal only)

Modal navigation drawers use a scrim to block interaction with the rest of the app. The scrim is placed directly behind the drawer’s sheet and can be tapped or clicked to dismiss the drawer.

> **Figure:** Scrim applied behind a modal navigation drawer *(Picture: Modal navigation drawer with scrim placed behind.)*

### Responsive layout

A product’s navigation component should change to suit the breakpoint and form factor of the screen.

Modal navigation drawers can be used at any breakpoint but are most common in compact and medium breakpoints.

Standard navigation drawers are best for expanded, large, and extra-large breakpoints.

Use a transition when swapping components. For example, when switching from a portrait to landscape layout, the navigation rail should transform into a navigation drawer.

> **Figure:** Standard navigation drawers change size to suit the device’s screen *(Picture: Navigation rail changing to navigation. drawer on a larger screen)*

#### Compact breakpoint

Use modal navigation drawers in compact breakpoints. Or swap the drawer for a navigation bar.

On web, when the screen size is smaller than 320 CSS pixels, swap the navigation drawer for a navigation bar to ensure accessibility.

> **Figure:** Use a modal navigation drawer on mobile screens *(Picture: Modal navigation drawer with 1 active destination.)*

#### Medium & expanded breakpoints

Use a modal navigation drawer alone or with a navigation rail on medium and expanded breakpoints.

When a navigation rail and modal navigation drawer are used together, the drawer can repeat destinations in the navigation rail as long as the drawer offers enough visual separation between levels of the navigation hierarchy.

A standard navigation drawer can be used in [single pane layouts](/m3/pages/understanding-layout/parts-of-layout) in expanded breakpoints.

> **Video:** Use a navigation rail on tablet screens, or also allow a drawer to open and close via a menu icon *(Picture: Navigation drawer on tablet with 1 active destination.)*

#### Large and extra-large breakpoints

For web experiences on laptop and desktop devices, use either a standard navigation drawer, or a navigation rail that transitions into a modal navigation drawer.

> **Figure:** Use a standard navigation drawer on large and desktop screens *(Picture: Navigation drawer showing 1 active destination.)*

### Behavior

#### Scrolling

Navigation drawers can be vertically scrolled, independent of the rest of the screen’s content and UI. If the list of navigation destinations is longer than the height of the drawer, the drawer’s contents can be scrolled within the drawer.

> **Video:** When a navigation drawer is scrolled, the body content should remain stationary *(Picture: A navigation drawer on the left region of an email app is scrolled vertically without disturbing the rest of the content.)*

#### Visibility

**Dismissible standard drawers** can be used for layouts that prioritize content (such as a photo gallery) or for apps where users are unlikely to switch destinations often. They should use a visible navigation menu icon to open and close the drawer.

> **Figure:** A standard dismissible navigation drawer is opened and closed by tapping the navigation menu icon in the app bar (1), and remains open until the menu icon is tapped again (2) *(Picture: Side-by-side standard navigation drawer opened and then closed after tapping menu bar.)*

**Permanently visible standard drawers** allow quick navigation between unrelated destinations. They can’t be closed or dismissed by the user.

> **Figure:** A permanently-visible standard navigation drawer on desktop *(Picture: Standard navigation drawer moving between destinations.)*

#### Appearing

When a navigation drawer animates on screen, it uses an [enter and exit](/m3/pages/motion-transitions) transition pattern.

> **Video:** A navigation drawer animating on screen *(Picture: In an email app, navigation drawer opens on menu icon click, and closes on outside click.)*

## Accessibility

**Note:** The navigation drawer is no longer recommended in the Material 3 Expressive update. For those who have updated, use an [expanded navigation rail](/m3/pages/navigation-rail/overview/), which has mostly the same functionality of the navigation drawer and adapts better across window size classes.

### Use cases

Users should be able to:

- Move between navigation destinations with assistive technology
- Select a particular navigation destination from a set
- Get appropriate feedback based on input type

### Interaction & style

**Touch**

- When a navigation item is tapped, the active indicator appears in place, providing feedback to the user that it is selected
- A touch ripple passes through the indicator
- The icon switches from outlined to filled
- The icon changes color, becoming darker

> **Video:** Touch: Tap *(Picture: Active indicator and other visual cues appear when nav drawers are tapped.)*

**Cursor**

- When hovered, the hover indicator appears providing a visual cue that the destination is interactive
- When clicked, a ripple passes through the indicator
- The icon switches from outlined to filled
- The icon changes color, becoming darker in light theme and lighter in dark theme, to increase the contrast

> **Video:** Cursor: Hover, Click *(Picture: When a cursor goes over a navigation drawer, a hover indicator appears. When tapped, the active indicator appears.)*

### Initial focus

Initial focus lands directly on the first navigation item, since that is the first interactive element of the component.

> **Figure:** Focus lands on first navigation item *(Picture: 1. Tab lands on the first navigation item, Inbox. 2. Down arrow to get to the second navigation item, Outbox.)*

### Closing

The modal navigation drawer can be dismissed by selecting the scrim that covers the rest of the screen.

> **Figure:** Select the scrim to close the navigation drawer *(Picture: A navigation drawer with a scrim covering the body content. A touch target is selecting the scrim.)*

### Visual indicators

Icons are the primary focus of the navigation and such give the dominant cue of its state. Use a filled icon for the selected destination to differentiate from the outlined icons of non-selected destinations.

> **Figure:** The navigation item is selected via **Space**/** Enter** *(Picture: Space + enter is used to select the navigation item inbox.)*

> **Do:** Use a filled icon for the selected navigation destination to differentiate from the other destinations *(Picture: A navigation drawer with the home destination using a filled icon.)*

> **Don't:** Avoid keeping the icon style for the selected navigation destination the same as unselected destination's icons. This removes an important visual indicator of which destination is active. *(Picture: A navigation drawer with the home destination using an outlined icon.)*

> **Figure:** When selected, the icon fills, darkens in light theme (or lightens in dark theme), and is backed by an active indicator shape *(Picture: A selected home icon using a filled icon and active indicator and a unselected home icon using an outlined icon.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| Tab | Focus lands on the first navigation destination |
| Space or Enter | Selects the focused navigation destination, and focus moves to the newly opened section (if applicable) |
| Arrow | Navigate between destinations within the navigation drawer |

### Labeling elements

The accessibility label for a navigation item is typically the same as the destination name.

If the UI text is correctly linked, assistive tech (such as a screenreader) will read the UI text followed by the component’s role.

For Android Views (MDC-Android), a more descriptive accessibility label is not available to be set and the role is not announced.

> **Figure:** A navigation drawer’s accessibility label can incorporate its adjacent UI text *(Picture: A navigation drawer item’s label text and accessibility label both read “photos.” The role is “tab.”)*

When the visible UI text is ambiguous, accessibility labels need to be more descriptive. For example, a navigation destination visibly labeled **Recents** would benefit from additional information in its accessibility label to clarify the destination’s intent.

> **Figure:** While the visible label text reads **Recents,** the accessibility label for this destination clarifies its function: **Recent images** *(Picture: A navigation drawer item’s label text is “recents”, the accessibility label is “recent images.” The role is “tab.”)*
