# Navigation bar

slug: navigation-bar  |  updated: 2026-08-18T05:24:51.350Z

## Overview

- Use navigation bars in compact or medium breakpoints
- Can contain 3-5 destinations of equal importance
- Destinations don't change. They should be consistent across app screens.

> **Figure:** Navigation bar for compact and medium breakpoints *(Picture: Two navigation bars of different widths with 4 destinations.)*

### Availability & resources

### M3 Expressive update

**May 2025**

A new flexible navigation bar was introduced to replace the baseline navigation bar. It’s shorter and supports horizontal navigation items in medium windows. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Baseline navigation bar is no longer recommended
- Added **flexible** navigation bar
  - Shorter height
  - Can be used in medium breakpoints with horizontal navigation items

Color:

- Active label changed from **on-surface-variant** to **secondary**

> **Figure:** The flexible navigation bar is shorter and can be used in medium windows with horizontal nav items *(Picture: Navigation bar in M3 Expressive. It’s shorter than the baseline nav bar.)*

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Elevation: No shadow
- Layout: Container height is taller
- States: The active destination can be indicated with a pill shape in a contrasting color
- Name: Bottom navigation has been renamed **navigation bar**

> **Figure:** M2: A drop shadow indicates placement on top of content. Filled and regular weight icons indicate active states. *(Picture: M2 nav bar with a drop shadow and no active indicator.)*

> **Figure:** M3: Taller and no drop shadow. Filled icons and an active indicator indicate active state. *(Picture: M3 nav bar with a surface color and active indicator.)*

## Specs

### Variants

> **Figure:** Flexible navigation bar *(Picture: The recommended flexible navigation bar.)*

#### Baseline variants

The baseline nav bar is no longer recommended, and should be replaced by the flexible nav bar, which is shorter and supports horizontal navigation items in medium windows. [View baseline nav bar specs](/m3/pages/navigation-bar/specs#46dc2521-acf0-44e3-bbc0-78dc225b9749)

> **Figure:** Navigation bar (not recommended) *(Picture: 1 baseline navigation bar.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Flexible navigation bar | -- | Available |
| Navigation bar | Available | Not recommended. Use **flexible navigation bar**. |

### Configurations

In compact windows, navigation bars use vertical items. In medium windows, navigation bars should use horizontal items.

> **Figure:** Vertical navigation items; Horizontal navigation items *(Picture: Two size configurations for navigation bar and items.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Navigation item layout | Vertical (default) | Available | Available |
| Navigation item layout | Horizontal | -- | Available |

### Tokens & specs

Use the table's menu to switch between token sets for the navigation bar and the nav items. [Learn about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: Nav bar - Common (`md.comp.nav-bar`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color / Pressed | `item.active.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Hovered | `item.active.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Pressed | `item.active.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Hovered | `item.active.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Pressed | `item.inactive.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Hovered | `item.inactive.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Focused | `item.active.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Focused | `item.active.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Color / Focused | `item.inactive.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Enabled | `container.elevation` | `md.sys.elevation.level2` = 3dp |
| Color / Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Color / Enabled | `container.color` | `md.sys.color.surface-container` |
| Color / Enabled | `item.active.indicator.color` | `md.sys.color.secondary-container` |
| Color / Enabled | `item.active.label-text.color` | `md.sys.color.secondary` |
| Color / Enabled | `item.inactive.label-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `item.active.icon.color` | `md.sys.color.on-secondary-container` |
| Color / Enabled | `item.inactive.icon.color` | `md.sys.color.on-surface-variant` |
| Nav item | `item.between-space` | `md.sys.measurement.space0` = 0dp |
| Nav item | `item.active-indicator.shape` | `md.sys.shape.corner.full` = full |
| Nav item | `item.active-indicator.icon-label-space` | 4dp |
| Nav item | `item.icon.size` | 24dp |
| Container | `container.height` | 64dp |
| Container | `container.shape` | `md.sys.shape.corner.none` = 0dp |

#### Tokens: Nav bar - Item - Vertical (`md.comp.nav-bar.item.vertical`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `label-text.font` | `md.sys.typescale.label-medium` = 12/16 500 tracking 0.5 |
|  | `active-indicator.height` | 32dp |
|  | `active-indicator.width` | 56dp |
|  | `container.between-space` | `md.sys.measurement.space75` = 6dp |
|  | `active-indicator.icon-label-space` | `md.sys.measurement.space50` = 4dp |

#### Tokens: Nav bar - Item - Horizontal (`md.comp.nav-bar.item.horizontal`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `label-text.font` | `md.sys.typescale.label-medium` = 12/16 500 tracking 0.5 |
|  | `active-indicator.height` | 40dp |
|  | `active-indicator.leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `active-indicator.trailing-space` | `md.sys.measurement.space200` = 16dp |
|  | `active-indicator.icon-label-space` | `md.sys.measurement.space50` = 4dp |

### Anatomy

> **Figure:** Container; Icon; Label text; Active indicator; Small badge (optional); Large badge (optional); Large badge label *(Picture: Seven elements of the navigation bar.)*

### Color

> **Figure:** Navigation bar color roles used for light and dark schemes: Surface container; On-secondary container; Secondary; Secondary container; On-surface variant; On-surface variant *(Picture: Six color roles of the navigation bar.)*

For badge color roles, go to [badge specs](/m3/pages/badges/specs).

### States

States are visual representations used to communicate the status of a component or an interactive element.

> **Figure:** Enabled; Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: Four states of the navigation bar items.)*

### Measurements

The navigation bar stretches the full window width.

> **Figure:** Navigation bar padding and size measurements *(Picture: Navigation bar padding and size measurements.)*

Vertical navigation items dynamically change width to equally fit the container. Horizontal navigation items have a fixed width, so extra space is added to the ends of the navigation bar instead.

> **Figure:** Navigation bar width and margins for compact and medium windows. Vertical navigation item; Margin from window edge; Horizontal navigation item *(Picture: Navigation bar and item widths.)*

### Baseline navigation bar

> **Figure:** Container; Icon; Label text; Active indicator; Small badge; Large badge; Large badge label *(Picture: 7 elements of baseline navigation bar.)*

#### Tokens & specs

These tokens are for the baseline navigation bar.

#### Tokens: Navigation bar (baseline) (`md.comp.navigation-bar`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Enabled / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Enabled / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Enabled / Container | `container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.none` = 0dp |
| Enabled / Container | `container.height` | 80dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-medium.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-medium.line-height` = 16pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-medium.size` = 12pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-medium.weight` = 500 |
| Enabled / Label text | `active.label-text.weight` | `md.sys.typescale.label-medium.weight.prominent` = 700 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-medium.tracking` = 0.5pt |
| Enabled / Label text | `label-text.type` | `md.comp.navigation-bar.label-text.font` = 12/16 500 tracking 0.5 |
| Enabled / Label text | `active.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `inactive.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `active.hover.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `inactive.hover.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `active.focus.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `inactive.focus.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `active.pressed.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `inactive.pressed.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `icon.size` | 24dp |
| Enabled / Icon | `active.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `inactive.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `active.hover.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `inactive.hover.icon.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `active.focus.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `inactive.focus.icon.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `active.pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `inactive.pressed.icon.color` | `md.sys.color.on-surface` |
| Enabled / Active indicator | `active-indicator.color` | `md.sys.color.secondary-container` |
| Enabled / Active indicator | `active-indicator.height` | 32dp |
| Enabled / Active indicator | `active-indicator.width` | 64dp |
| Enabled / Active indicator | `active-indicator.shape` | `md.sys.shape.corner.full` = full |
| Enabled / State layer | `active.hover.state-layer.color` | `md.sys.color.on-surface` |
| Enabled / State layer | `inactive.hover.state-layer.color` | `md.sys.color.on-surface` |
| Enabled / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Enabled / State layer | `active.focus.state-layer.color` | `md.sys.color.on-surface` |
| Enabled / State layer | `inactive.focus.state-layer.color` | `md.sys.color.on-surface` |
| Enabled / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Enabled / State layer | `active.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Enabled / State layer | `inactive.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Enabled / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*8 deprecated tokens left out.*

#### Tokens: Nav bar - Common (`md.comp.nav-bar`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color / Pressed | `item.active.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Hovered | `item.active.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Pressed | `item.active.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Hovered | `item.active.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Pressed | `item.inactive.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Hovered | `item.inactive.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Focused | `item.active.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Focused | `item.active.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Color / Focused | `item.inactive.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Color / Enabled | `container.elevation` | `md.sys.elevation.level2` = 3dp |
| Color / Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Color / Enabled | `container.color` | `md.sys.color.surface-container` |
| Color / Enabled | `item.active.indicator.color` | `md.sys.color.secondary-container` |
| Color / Enabled | `item.active.label-text.color` | `md.sys.color.secondary` |
| Color / Enabled | `item.inactive.label-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `item.active.icon.color` | `md.sys.color.on-secondary-container` |
| Color / Enabled | `item.inactive.icon.color` | `md.sys.color.on-surface-variant` |
| Nav item | `item.between-space` | `md.sys.measurement.space0` = 0dp |
| Nav item | `item.active-indicator.shape` | `md.sys.shape.corner.full` = full |
| Nav item | `item.active-indicator.icon-label-space` | 4dp |
| Nav item | `item.icon.size` | 24dp |
| Container | `container.height` | 64dp |
| Container | `container.shape` | `md.sys.shape.corner.none` = 0dp |

#### Tokens: Nav bar - Item - Vertical (`md.comp.nav-bar.item.vertical`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `label-text.font` | `md.sys.typescale.label-medium` = 12/16 500 tracking 0.5 |
|  | `active-indicator.height` | 32dp |
|  | `active-indicator.width` | 56dp |
|  | `container.between-space` | `md.sys.measurement.space75` = 6dp |
|  | `active-indicator.icon-label-space` | `md.sys.measurement.space50` = 4dp |

#### Tokens: Nav bar - Item - Horizontal (`md.comp.nav-bar.item.horizontal`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `label-text.font` | `md.sys.typescale.label-medium` = 12/16 500 tracking 0.5 |
|  | `active-indicator.height` | 40dp |
|  | `active-indicator.leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `active-indicator.trailing-space` | `md.sys.measurement.space200` = 16dp |
|  | `active-indicator.icon-label-space` | `md.sys.measurement.space50` = 4dp |

#### Color

> **Figure:** Navigation bar color roles used for light and dark schemes: Surface; On secondary container; On surface; Secondary container; On surface variant; On surface variant *(Picture: 6 color roles of baseline navigation bar.)*

For badge color roles, go to [badge specs](/m3/pages/badges/specs).

#### States

States are visual representations used to communicate the status of a component or an interactive element.

> **Figure:** Navigation bar states: Enabled; Hovered; Focused; Pressed *(Picture: 4 states of baseline navigation bar.)*

### Measurements

> **Figure:** Navigation bar padding and size measurements *(Picture: Baseline navigation bar padding and size measurements.)*

> **Figure:** Navigation bar target size and margins *(Picture: Baseline navigation bar target size and margins.)*

### Configurations

> **Figure:** 3 destinations; 4 destinations; 5 destinations *(Picture: 3 configurations of the baseline navigation bar.)*

## Guidelines

> **Figure:** Navigation bars adapt to different breakpoints *(Picture: A nav bar with vertical items in a compact window, and horizontal items in a medium window.)*

### Usage

Navigation bars provide access to three to five destinations. The nav bar is positioned at the bottom of windows for convenient access.

Each destination is represented by an icon and label text. One navigation destination is always active.

When a navigation bar icon is tapped or focused, people are taken to the navigation destination associated with that icon.

> **Figure:** Navigation bars can have three to five destinations *(Picture: A nav bar for a music app with 4 destinations: Home, Browse, Radio, Library, It’s in a compact window.)*

Navigation bars should be used for:

- Three to five main pages in the product
- Mobile or tablet only

Navigation bars shouldn’t be used for accessing single tasks, such as viewing one email.

> **Figure:** On mobile or tablet, navigation bars should be used for top-level destinations *(Picture: A nav bar for a music app with 4 destinations: Home, Browse, Radio, Library. It’s in a medium window.)*

The navigation items can be **vertical** or **horizontal**.

- Use vertical items in compact windows, like mobile
- Use horizontal items in medium windows, like tablets

> **Figure:** Vertical navigation items work best in compact windows. Horizontal items work best in medium windows. *(Picture: A nav bar with vertical items in a compact window, and horizontal items in a medium window.)*

For products with more than five navigation items, don’t use a navigation bar; the elements may collide and there likely won’t be enough space for translated text.

Instead, consider using tabs to organize similar content within a page, or hide the navigation behind a menu icon using a modal expanded navigation rail.

> **Don't:** Avoid putting more than five navigation items in a navigation bar *(Picture: A nav bar with 7 items in a compact window.)*

> **Don't:** Don’t remove the labels from navigation items *(Picture: A nav bar with no labels for each page item.)*

> **Don't:** Don’t use a navigation bar for fewer than three destinations. Instead, use tabs. *(Picture: A nav bar with 2 page items.)*

> **Figure:** Use navigation for distinct pages and tabs for related content within a page *(Picture: A nav bar is on the Library page of a music app. Tabs at the top of the page have secondary navigation for playlists, artists, albums, and songs.)*

> **Don't:** Navigation bar destinations have fixed positions. Don’t scroll them or modify their positions. *(Picture: Nav bar using horizontal items in a compact window. The items are too wide and flow off screen.)*

### Anatomy

> **Figure:** Container; Icon; Label text; Active indicator; Large badge (optional); Small badge (optional) *(Picture: 6 elements of the nav bar.)*

#### Container

The container should always be placed at the bottom of the product and span the full length of the window. Navigation items are centered within the container.

The container has a color fill to provide separation from other content.

> **Figure:** The navigation bar container holds all elements *(Picture: The nav bar at the bottom of a medium window has a color fill to differentiate from the background.)*

#### Navigation items

Navigation items hold all elements for each destination: the icon, label text, and active indicator. They can be **vertical**, with the text below the icon and indicator, or **horizontal**, with the icon and text beside each other inside the indicator.

Vertical items are best in compact windows, and horizontal items are best in medium windows.

Horizontal items are centered in the nav bar with outer margins.

> **Figure:** The navigation bar is divided into equal-width segments with padding from the window edge *(Picture: The nav bar in a medium window with padding on each side.)*

#### Icons

Navigation rail items must use icons that symbolize the content of their page. Browse [popular icon](https://fonts.google.com/icons).

Use a filled icon for the active destination and outlined icons for inactive destinations. If an icon doesn’t have a filled version, apply **semibold** weight to the icon instead.

> **Do:** Use filled icons when the navigation item is active *(Picture: An active nav item with a filled icon compared to inactive items with outlined icons.)*

> **Caution:** If a filled version of an icon is unavailable, the icon’s weight must increase *(Picture: An active nav item with a semibold icon compared to inactive items with outlined icons.)*

Active and inactive icons must have a minimum 3:1 contrast ratio with the container.

> **Don't:** Don’t use multiple or low-contrast colors in a navigation bar, as they make it harder for people to distinguish the active item and navigate to other destinations *(Picture: 4 nav items that are each different colors with low contrast with the background.)*

#### Active indicator

The active indicator shows which page from the nav bar is currently being displayed.

> **Do:** Use the active indicator only for the active destination *(Picture: The current page in a nav bar has an active indicator.)*

> **Don't:** Don’t use the active indicator for more than one destination at a time *(Picture: All items in a nav bar have active indicators.)*

#### Label text

The label text should be a short, meaningful description of each navigation destination and another way for people to understand an icon’s meaning.

All navigation items require a label text. It should be 1-2 words.

> **Figure:** Label text must be brief and clear *(Picture: A nav bar on a music app with clearly labelled destinations: home, browse, radio, library.)*

> **Do:** Use brief text labels to identify the purpose of a destination *(Picture: A nav bar with 1-word labels for each page.)*

> **Don't:** Don’t wrap or truncate text as it can make the label hard to understand *(Picture: A nav bar with “Music catalog” for a label. The label is truncated.)*

> **Don't:** Don’t shrink longer text to fit on a single line *(Picture: A nav bar with “Music catalog” for a label. The label is a smaller size to make the text fit.)*

#### Badges (optional)

Navigation bars can display badges in the upper right corners of the destination icon.

Badges can contain dynamic information, such as the number of new messages.

> **Figure:** Use a small badge to indicate an update, and a large badge to show the amount of updates *(Picture: A nav bar with a destination called “Go” with a small badge and one called “Saved” with a large badge saying “3.”)*

> **Figure:** Badges overlap the icon in both vertical and horizontal navigation items *(Picture: Horizontal nav items with the badges in the same place of the icon as vertical nav items.)*

### Placement

The floating action button (FAB) is placed above the navigation bar. Nav bars are always placed at the bottom of the window.

> **Do:** The FAB should be right-aligned above the navigation bar

> **Don't:** Don’t cover the navigation bar with a FAB *(Picture: A mobile page with a FAB overlapping a nav bar.)*

Navigation bars can be temporarily covered by dialogs, bottom sheets, navigation drawers, the on-screen keyboard, or other elements needed to complete a flow. They should not be permanently obstructed on any screen.

> **Video:** The search feature of the screen triggers the on-screen keyboard, temporarily covering the bottom navigation bar until the search flow is completed *(Picture: The navigation bar being covered by a bottom sheet when users take an action on screen.)*

### Adaptive design

Adaptive design allows an interface to respond or change based on context, such as the user, device, and usage. More on [adaptive design](/m3/pages/layout-overview/adaptive-design)

#### Resizing

Only use navigation bars for compact and medium breakpoints.

**Compact**: For narrow windows, use a navigation bar or modal navigation rail.

**Medium**: Use a navigation bar or navigation rail. Decide based on whether horizontal or vertical space is more important.

**Expanded and extra-large**: Use a navigation rail instead. Decide based on available window space and the number of navigation destinations.

> **Video:** Navigation bars are best suited for compact and medium breakpoints *(Picture: A music app with a nav bar adapting to larger screens, where it changes to horizontal items, and then into a nav rail.)*

The navigation bar container spans 100% of the window width.

> **Figure:** Navigation bars use 100% of the screen width *(Picture: Navigation bar spanning the full width of a compact window.)*

The navigation bar is used on smaller devices. It’s not intended for desktop.

> **Don't:** Don’t use navigation bars for desktop layouts. Instead, use a navigation rail or tabs. *(Picture: Navigation bar spanning the full width of an expanded window size.)*

#### Presentation

In medium breakpoints, use horizontal nav items to better use available space.

Horizontal nav items should remain centered with the same padding at each breakpoint.

> **Figure:** A navigation bar in horizontal orientation keeps the same spacing between destinations *(Picture: Horizontal nav items have the same width in medium and expanded windows. Only the padding changes.)*

### Behavior

#### Navigation

When selecting a navigation bar item not currently selected, the product navigates to that destination’s screen using a [top level](/m3/pages/motion-transitions/transition-patterns#f852afd2-396f-49fd-a265-5f6d96680e16) transition pattern. It can either remember where you left off, or reset to the default view.

1. **Preserve state**: If someone has interacted with this destination, it returns to their scroll position, current tab, and in-line search status.
2. **Reset state**: Any prior user interactions are reset, including scroll position, tab selection, and in-line search.

Choose the behavior that best suits the product and user needs. For example, an app that requires frequent switching between sections should preserve each section’s state.

> **Video:** After selecting an item on the bottom navigation bar, the app navigates to that destination’s screen

Re-selecting the currently active destination should reset the scroll position to the top of the page.

**Don't swipe between destinations**

Swiping across the screen does not navigate between destinations, and is not supported by the navigation bar. Swipe behavior should be reserved for related items, such as cards in a carousel, or actions such as archiving a list item.

> **Video:** Selecting the already selected navigation item scrolls to the top of the screen *(Picture: Selecting the currently active nav item scrolls the page content back to the top.)*

#### Scrolling

Upon scroll, the navigation bar can appear or disappear.

Don’t hide the navigation bar on scroll when a [screen reader](https://m3.material.io/foundations/overview/assistive-technology#ec6f3e84-a51c-4dc0-a353-6844f5bde698) is active.

> **Video:** Scrolling downward can hide the navigation bar; scrolling upward reveals it *(Picture: When scrolling on the page, the nav bar scrolls the opposite direction off screen.)*

#### Selection

The icon becomes filled and the active indicator expands from the center of the icon when switching between destinations.

The active indicator animation should only apply on one axis to better represent a flat, shared plane.

> **Video:** An active indicator appears when the item is selected. *(Picture: The active indicator expands from the target when a destination is selected)*

When a destination is tapped, the destination screens use a [top level](/m3/pages/motion-transitions/transition-patterns#f852afd2-396f-49fd-a265-5f6d96680e16) transition pattern. In addition, the icon becomes filled and the active indicator expands from the center of the icon.

> **Video:** Tapping a destination uses a top level transition pattern *(Picture: Selecting the home item changes the entire page contents.)*

## Accessibility

### Use cases

People should be able to do the following using the assistive technology:

- Move between navigation destinations
- Select a particular navigation destination from a set
- Get appropriate feedback based on input type

### Interaction & style

**Touch**

- When a navigation item is tapped, the active indicator appears in place, providing feedback that it’s selected
- A touch ripple passes through the indicator
- The icon switches from outlined to filled
- The icon changes color

> **Video:** Touch: Tap *(Picture: On a navigation bar, when the Home and Explore icons are tapped, an active indicator is displayed as interaction feedback.)*

**Cursor**

- When hovered, the active indicator appears in a reduced state providing a visual cue that the destination is interactive
- When clicked (in both active and inactive states), a ripple passes through the indicator
- The icon switches from outlined to filled
- The icon changes color, becoming darker

> **Video:** Cursor: Hover, Click *(Picture: On a navigation bar, the hover and click interactions on the Home and Explore icons have different interaction feedback.)*

#### Text scaling and truncation

When someone sets their device to show a larger text size, the navigation bar should grow vertically to accommodate larger labels while retaining the default padding. It’s okay for scaled text to wrap in navigation items.

To remain accessible, ensure the full label is always visible on-screen at up to 2x text sizing. Beyond this size, text can truncate.

> **Figure:** Text scaled to 1.5 size *(Picture: Nav bar with text scaled to 1.5x size. Some labels are on two lines, others are on one line.)*

> **Figure:** Text scaled to 2x size *(Picture: Nav bar with text scaled to 2x size. Some labels wrap to two lines.)*

### Initial focus

Initial focus lands directly on the first navigation item, since that is the first interactive element of the component.

> **Figure:** Focus lands on first navigation item *(Picture: Focus order and keyboard navigation of a nav bar.)*

> **Figure:** The navigation item is selected with Space/Enter *(Picture: Activating a nav item with space on a keyboard.)*

### Visual indicators

Use a filled icon with a bold label for selected destinations. For unselected destinations use an outlined icon with a medium label.

If an icon doesn’t have a filled style, use a thicker or heavier version of the icon instead.

> **Do:** Use a filled icon for the selected navigation destination to differentiate from the other destinations *(Picture: A nav bar with a filled icon for the selected nav item.)*

> **Don't:** Don’t use outlined icons on selected nav items *(Picture: A nav bar with an outlined icon for the selected nav item.)*

> **Figure:** When selected, the icon fills, darkens, and is backed by an active indicator shape *(Picture: 2 nav items, one selected, one unselected.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Move between navigation items |
| Space / Enter | Selects the focused navigation item |

### Labeling elements

The accessibility label for a navigation item is typically the same as the destination name.

> **Figure:** A navigation bar’s accessibility label can incorporate its adjacent UI text *(Picture: Accessibility label and role defined for a Home icon on a navigation bar.)*

When the visible UI text is ambiguous, accessibility labels need to be more descriptive. For example, a navigation destination visibly labeled **Library** would benefit from additional information in its accessibility label to clarify the destination’s intent.

Note: On Android Views (MDC-Android), a more descriptive accessibility label is not available and the role is not announced.

> **Figure:** While the visible label text reads **Library**, the accessibility label for this destination clarifies its function: **Music library** *(Picture: Accessibility labels of a navigation bar.)*

## XR (extended reality only, not 2D or web; tab hidden on the site)

**Note:** This is a rapidly changing space. Guidelines are primarily intended for designers at this time. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR-specific navigation bar with custom specs and guidance. See [XR developer documentation](http://developer.android.com/design/ui/xr/guides/foundations) for more details.

### Anatomy

> **Figure:** Container; Icon; Active indicator; Small badge (optional); Large badge (optional); Large badge label (optional); Label text *(Picture: Diagram of navigation bar orbiter identifying 7 internal elements of the component.)*

### Color & elevation

On XR, color is used to highlight elevated UI elements and orbiters. With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the navigation bar displays above the spatial panel, on the Z-axis. Color communicates elevation on UI elements and orbiters. Elevated nav bars can use any of these color options:

> **Figure:** Surface container; Surface container high; Surface container highest; Tertiary container *(Picture: 4 versions of elevation color strategy.)*

### Measurements

> **Figure:** Navigation bar orbiter padding and measurements *(Picture: Measurements and padding for navigation bar orbiter.)*

### Usage

In full space, a navigation bar can appear in an orbiter for a more immersive experience. Currently, spatial capabilities, such as orbiters, are only available in full space. In home space, use a regular navigation bar on the same plane as the body content to mimic a 2D experience.

> **Video:** Navigation bar behavior and placement changing when going from a 2D to a 3D experience *(Picture: Interface showcasing navigation bar behavior and placement when transitioning from a 2D to 3D experience.)*

### Behavior

#### Global context

When placed in global context, the navigation bar orbiter is centered at the bottom of the app it controls. It stays anchored to the app during layout or content changes. This ensures navigation elements are easy to find and use.

> **Video:** A navigation bar orbiter centered and anchored to the bottom of the app *(Picture: A navigation bar orbiter placed in global context.)*

#### Local context

When placed in local context, the navigation bar orbiter is centered at the bottom of the spatial panel it controls. It repositions in response to layout or content changes.

> **Caution:** Use caution before placing a navigation bar in local context. If it contains navigation elements that affect the overall app, a navigation bar orbiter should be placed in global context. *(Picture: A navigation bar orbiter placed in local context.)*

### Placement

#### Navigation context

The position of the navigation bar orbiter should communicate its navigational context:

- Use **offset positioning** for global actions that affect the overall app experience
- Use **inset positioning** for local actions that are specific to a spatial panel

A navigation bar orbiter can either overlap or be positioned adjacent to spatial panels with a 20dp margin for visual separation.

> **Video:** Position the navigation bar orbiter to reflect context: offset for global actions, inset for spatial panel-specific actions *(Picture: Navigation bar orbiter offset and inset positioning.)*

#### Inset positioning

Don’t obstruct content. To ensure a balanced and uncluttered layout, a navigation bar orbiter should overlap spatial panels by 12dp and no more than half their height.

> **Don't:** Avoid overlapping an inset a navigation bar orbiter by more than half its height *(Picture: Navigation bar orbiter inset positioning beyond the 12dp recommendation.)*

#### Horizontal alignment

The navigation bar orbiter placement shouldn't exceed the width of adjacent spatial panels.

> **Don't:** The navigation bar orbiter shouldn’t exceed the width of the spatial panel *(Picture: Nav bar orbiter placement that exceeds the width of its spatial panel.)*

#### Spatial panel alignment

A navigation bar orbiter should always be placed at the bottom of a spatial panel and within the immediate field of view (FOV). Follow common usability practices to make the experience easy to use and consistent across platforms.

Avoid placing the navigation bar orbiter at the top of a spatial panel, as this area is typically reserved for app bar orbiters or other critical UI elements.

> **Don't:** Don't position a navigation bar orbiter at the top of a spatial panel. Position it at the bottom in the field of view to maintain usability and minimize interaction effort. *(Picture: Nav bar orbiter incorrectly placed above a spatial panel.)*

### Accessibility considerations

[XR accessibility](https://developer.android.com/design/ui/xr/guides/get-started#make-app) guidelines are still evolving. XR navigation bars should follow applicable Material [nav bar accessibility standards](/m3/pages/navigation-bar/accessibility).
