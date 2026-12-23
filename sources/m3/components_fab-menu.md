# FAB menu

slug: fab-menu  |  updated: 2026-07-17T06:58:33.953Z

## Overview

- Opens from a FAB to show 2–6 related actions floating on screen
- One FAB menu size for all sizes of FABs
- Not used with extended FABs
- Available in primary, secondary, and tertiary color sets

> **Figure:** The FAB menu comes in three color sets: primary, secondary, tertiary *(Picture: 3 FAB menus in different color schemes.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The FAB menu adds more options to the FAB. It should replace the speed dial and any usage of stacked small FABs. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

New component added to catalog:

- One menu size that pairs with any FAB
- Replaces any usage of stacked small FABs

Color:

- Contrasting close button and item colors
- Supports dynamic color
- Compatible with any FAB color style

> **Figure:** The FAB menu uses contrasting color and large items to focus attention. It can open from any size FAB. *(Picture: 4 screens. The FAB menu is on the first, and 3 FABs of different sizes are on the others.)*

### Differences from M2

> **Figure:** M2: The speed dial used small round FABs *(Picture: M2 speed dial.)*

> **Figure:** M3: The FAB menu uses dynamic color and a larger item size *(Picture: GM3 FAB menu.)*

## Specs

### Variants

> **Figure:** There’s one variant of FAB menu *(Picture: The FAB menu in its single variant.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| FAB menu | -- | Available |

### Configurations

> **Figure:** Three color sets: Primary; Secondary; Tertiary *(Picture: 3 color configurations of FAB menus.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Color | Primary set, secondary set, tertiary set | -- | Available |

### Tokens & specs

Use the table's menu to switch token sets. The FAB menu has a common token set and six color sets, three for each element (close button and menu item). [Learn about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: FAB menu - Common (`md.comp.fab-menu`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Close button | `close-button.container.height` | 56dp |
| Close button | `close-button.container.width` | 56dp |
| Close button | `close-button.icon.size` | 20dp |
| Close button | `close-button.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Close button | `close-button.container.shape` | `md.sys.shape.corner.full` = full |
| Close button | `close-button.between-space` | `md.sys.measurement.space100` = 8dp |
| List item | `menu-item.container.height` | 56dp |
| List item | `menu-item.label-text` | `md.sys.typescale.title-medium` = 16/24 500 tracking 0.15 |
| List item | `menu-item.icon.size` | 24dp |
| List item | `menu-item.container.elevation` | `md.sys.elevation.level0` = 0dp |
| List item | `menu-item.container.shape` | `md.sys.shape.corner.full` = full |
| List item | `menu-item.leading-space` | `md.sys.measurement.space300` = 24dp |
| List item | `menu-item.icon-label-space` | `md.sys.measurement.space100` = 8dp |
| List item | `menu-item.trailing-space` | `md.sys.measurement.space300` = 24dp |
| List item | `menu-item.between-space` | `md.sys.measurement.space50` = 4dp |

#### Tokens: FAB menu close button - Color - Primary (`md.comp.fab-menu.primary.close-button`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `icon.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary` |

#### Tokens: FAB menu close button - Color - Secondary (`md.comp.fab-menu.secondary.close-button`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `icon.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary` |

#### Tokens: FAB menu close button - Color - Tertiary (`md.comp.fab-menu.tertiary.close-button`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `icon.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-tertiary` |

#### Tokens: FAB menu list items - Color - Primary (`md.comp.fab-menu.primary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `list-item.container.color` | `md.sys.color.primary-container` |
| Enabled | `list-item.container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `list-item.icon.color` | `md.sys.color.on-primary-container` |
| Enabled | `list-item.label-text.color` | `md.sys.color.on-primary-container` |
| Hovered | `list-item.hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `list-item.hovered.state-layer.color` | `md.sys.color.on-primary-container` |
| Hovered | `list-item.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `list-item.hovered.icon.color` | `md.sys.color.on-primary-container` |
| Hovered | `list-item.hovered.label-text.color` | `md.sys.color.on-primary-container` |
| Focused | `list-item.focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `list-item.focused.state-layer.color` | `md.sys.color.on-primary-container` |
| Focused | `list-item.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `list-item.focused.icon.color` | `md.sys.color.on-primary-container` |
| Focused | `list-item.focused.label-text.color` | `md.sys.color.on-primary-container` |
| Pressed | `list-item.pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `list-item.pressed.state-layer.color` | `md.sys.color.on-primary-container` |
| Pressed | `list-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `list-item.pressed.icon.color` | `md.sys.color.on-primary-container` |
| Pressed | `list-item.pressed.label-text.color` | `md.sys.color.on-primary-container` |

#### Tokens: FAB menu list items - Color - Secondary (`md.comp.fab-menu.secondary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `list-item.container.color` | `md.sys.color.secondary-container` |
| Enabled | `list-item.container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `list-item.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `list-item.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered | `list-item.hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `list-item.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `list-item.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `list-item.hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `list-item.hovered.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused | `list-item.focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `list-item.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `list-item.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `list-item.focused.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `list-item.focused.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed | `list-item.pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `list-item.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `list-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `list-item.pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `list-item.pressed.label-text.color` | `md.sys.color.on-secondary-container` |

#### Tokens: FAB menu list items - Color - Tertiary (`md.comp.fab-menu.tertiary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `list-item.container.color` | `md.sys.color.tertiary-container` |
| Enabled | `list-item.container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `list-item.icon.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `list-item.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `list-item.hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `list-item.hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `list-item.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `list-item.hovered.icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `list-item.hovered.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused | `list-item.focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `list-item.focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused | `list-item.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `list-item.focused.icon.color` | `md.sys.color.on-tertiary-container` |
| Focused | `list-item.focused.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `list-item.pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `list-item.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `list-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `list-item.pressed.icon.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `list-item.pressed.label-text.color` | `md.sys.color.on-tertiary-container` |

### Anatomy

> **Figure:** Close button; Menu item *(Picture: 2 elements of a FAB menu.)*

> **Figure:** The FAB menu can have up to six items *(Picture: 5 FAB menus showing the range of 2–6 items.)*

### Color

> **Figure:** On primary container; Primary container; On primary; Primary; On secondary container; Secondary container; On secondary; Secondary; On tertiary container; Tertiary container; On tertiary; Tertiary *(Picture: 12 colors of the FAB menu.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states)

#### Close button

> **Figure:** Close button states in light and dark themes: Enabled; Hovered; Focused; Pressed *(Picture: 4 states of the FAB menu close button.)*

#### Menu item

> **Figure:** Menu item states in light and dark themes: Enabled; Hovered; Focused; Pressed *(Picture: 4 states of the FAB menu items.)*

### Measurements

FAB menu items share the same measurements as the medium button specs.

The close button should always be 56dp.

> **Figure:** FAB menu size measurements *(Picture: FAB menu size measurements.)*

The FAB menu animates from the top trailing edge of the FAB to ensure a smooth animation.

> **Figure:** The FAB should always have 16dp margins *(Picture: FAB on a mobile screen with 16dp margins annotated.)*

> **Figure:** The close button and FAB share the top trailing corner as an anchor and appear in the same place *(Picture: FAB menu opened from a FAB has matching margins of 16dp.)*

Larger FABs will place the FAB menu slightly higher, with larger margins underneath.

> **Figure:** The medium FAB placement has 16dp margins *(Picture: Medium FAB on a mobile screen with 16dp margins annotated.)*

> **Figure:** The close button is placed higher to align with the top of the medium FAB *(Picture: FAB menu opened from the medium FAB has a 40dp margin from bottom of screen.)*

> **Figure:** The large FAB placement has 16dp margins *(Picture: Large FAB on a mobile screen with 16dp margins annotated.)*

> **Figure:** The close button is placed higher to align with the top of the large FAB *(Picture: FAB menu opened from the large FAB has a 56dp margin from bottom of screen.)*

On web, the FAB menu opens from the FAB, and inherits its states and specs from the baseline menu component.

The gap between the FAB and menu can vary, but 4dp is recommended.

> **Figure:** Spacing and interaction on FAB menu for web: Enabled; Hovered; Selected *(Picture: FAB menu on web states and specifications.)*

## Guidelines

> **Figure:** Use the FAB menu to show multiple related actions in a prominent, expressive style *(Picture: On a page of music albums, a FAB menu shows options to make a new playlist, collection, or station.)*

### Usage

A FAB menu opens from a FAB to show multiple related actions. It should always appear in the same place as the FAB that opened it.

This makes actions immediately accessible, and keeps the UI clean by concealing actions when they’re not needed.

Don’t open a FAB menu from an extended FAB or any other component.

> **Figure:** The FAB menu should always open from a FAB *(Picture: 1 mobile screen with a FAB, 1 with a FAB menu. Both are right aligned.)*

The FAB menu should be aligned to the trailing edge of the window.

In right-to-left (RTL) languages, this means the FAB and FAB menu should be aligned to the left edge, and the layout of elements should be mirrored.

> **Figure:** In RTL languages, the FAB menu should be left-aligned with the icon and text placement mirrored *(Picture: 1 mobile screen with a FAB, 1 with a FAB menu. Both are left aligned and mirrored for a right-to-left language.)*

FAB menus can contain 2–6 items. These should be closely related under a single action, like **Share**.

Avoid grouping unrelated actions in the same FAB menu.

> **Do:** FAB menus can have 2-6 items *(Picture: A FAB menu with 5 options on a photo gallery UI.)*

> **Don't:** Don’t use a FAB menu with one item *(Picture: A FAB menu with 1 option on a photo gallery UI.)*

When a FAB is paired with other components, like the floating toolbar or navigation rail, don’t use the FAB menu. This prevents cognitive overload and interface clutter.

> **Do:** FABs can be placed next to toolbars and other components *(Picture: A toolbar with a FAB directly next to it.)*

> **Don't:** Don't use a FAB menu with a toolbar or navigation rail *(Picture: A toolbar with a FAB menu next to it.)*

#### Color sets

FAB menus have three color sets: primary, secondary, and tertiary. Use the color set that best matches the FAB color style.

Use the primary FAB menu color set with the **primary** or **primary container** FAB color styles.

> **Figure:** A primary FAB is paired with a primary FAB menu *(Picture: A FAB menu using the primary color set.)*

Use the secondary FAB menu color set with the **secondary** or **secondary container** FAB color styles.

> **Figure:** A secondary FAB is paired with a secondary FAB menu *(Picture: A FAB menu using the secondary color set.)*

Use the tertiary FAB menu color set with the **tertiary** or **tertiary container** FAB color styles.

> **Figure:** A tertiary FAB is paired with a tertiary FAB menu *(Picture: A FAB menu using the tertiary color set.)*

### Anatomy

> **Figure:** Close button; List item *(Picture: 2 elements of a FAB menu.)*

FAB menu items should always have label text. The icons shouldn’t be removed since they make each item easy to identify.

> **Caution:** Only remove the icon if necessary. The icon provides a differentiation between items. *(Picture: A FAB menu with 3 options for selecting Food, People, or Nature. There are no icons next to the text.)*

> **Don't:** Don’t remove the label *(Picture: A FAB menu with 3 options for selecting Food, People, or Nature. The options are only icons, no text.)*

The list item should always hug its contents and look consistent. Avoid truncating text or setting fixed widths. All FAB menu elements should be rounded.

> **Do:** Keep the padding between the container and icon, icon and text, and text and container consistent *(Picture: A FAB menu used out of the box with no configurations.)*

> **Don't:** Don’t expand container sizes *(Picture: FAB menu items are equal width despite having different lengths of text.)*

> **Don't:** Don’t change FAB menu shapes *(Picture: FAB menu items are square instead of round.)*

### Adaptive layout

The FAB menu can open from any sized FAB. Use with a FAB size suitable for the window size class. For example, larger FABs are recommended for larger windows.

> **Video:** The FAB menu works in any window size. Pair it with the FAB suitable for that window size. *(Picture: The same FAB menu used in medium and compact window sizes.)*

The FAB menu should remain anchored to the same corner or edge regardless of window size.

In large and extra large windows, the FAB and FAB menu margins should increase from 16dp to 24dp.

> **Figure:** On desktop, use larger FABs and margins *(Picture: A FAB menu with 24dp margins from the edge of the window.)*

On web, the FAB menu uses a menu component for an experience that's consistent with other desktop apps.

> **Figure:** The same FAB menu options on both large window (left) and an Android compact window (right) *(Picture: A FAB menu using menu component on web and traditional FAB menu on compact screen.)*

### Behavior

#### Appearing

The FAB should transform into the close button of the FAB menu. The menu items should appear using the [enter and exit](/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition.

Originate the transition from one of the FAB's trailing corners, preferably the top-aligned corner.

> **Video:** Animate FAB menus from the top-aligned corner of FABs *(Picture: A FAB transforms into a FAB menu while anchoring the animation to the top right corner of the FAB.)*

To ensure accessibility for keyboard users on the web, avoid positioning the FAB menu to completely obscure the focus indicator of an actionable element.

Partially covering the desired element is fine, as long as the focus indicator is visible.

> **Do:** Ensure the actionable element and its focus indicator are visible behind the FAB menu *(Picture: FAB menu doesn’t obscure actionable element and its focus indicator.)*

> **Don't:** Don’t block an actionable element and its focus indicator completely with the FAB menu *(Picture: FAB menu obscures both an actionable element and its focus indicator.)*

#### Scrolling

When window height is limited, like when viewing phones in horizontal orientation, FAB menu items can scroll.

The items should scroll behind the close button.

> **Video:** FAB menus can scroll if the window height is too short to contain all the options *(Picture: A FAB menu with 6 items scrolls off screen on a horizontal-oriented device. Scrolled items move behind the close button.)*

#### Expanding

Any FAB menu item can expand and adapt to any shape using a [container transform](/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187) transition pattern. This includes a surface that is part of the app structure, or a surface that spans the entire screen.

> **Video:** FAB menu items can transition into any kind of shape when selected *(Picture: A FAB menu item expands and transforms into a full screen dialog.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate and interact with the FAB menu
- Ensure focus is correct when navigating through the menu

### Interaction & style

FAB menu elements meet the minimum target size of 48dp.

> **Figure:** FAB menus have 48x48dp minimum width and sufficient spacing by default *(Picture: FAB menu measurement annotations. All elements are larger than the minimum target size.)*

When the FAB menu can scroll, make sure the items scroll behind the close button.

The close button should always be easy to access and unobstructed.

> **Do:** Allow the menu items to scroll behind the close button *(Picture: FAB menu items are scrolling behind the close button.)*

> **Don't:** Don’t obstruct the close button in short screens like horizontal orientation *(Picture: FAB menu items are scrolling in front of the close button.)*

### Initial focus

When the FAB is selected, the FAB menu opens, and initial focus remains on the close button, which takes the place of the original FAB.

Then the focus moves from the top menu item to the bottom.

> **Figure:** Focus lands on the close button. People can then navigate through all the items. Close button; First menu item; Second menu item; Third menu item *(Picture: 4 FAB menus with the focus order labelled. Focus moves from the close button at the bottom to the topmost menu item next.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** | Navigate to the next interactive element |
| **Space** or **Enter** | Activate the focused button or item |

### Labeling elements

#### Android

On Android, a FAB menu’s close button should include a state to tell screen readers what action will occur when it's toggled. The close button should be labeled:

- Label: Toggle menu
- Role: Button
- State: Expanded or collapsed

> **Figure:** On Android, the **close button** accessibility labels should include a toggle menu label, button role, and an expanded or collapsed state *(Picture: Accessibility labels for the close button on an Android device.)*

FAB menu items should be labeled:

- Label: Match the item’s UI text, such as **Reply all**
- Role: Button

> **Figure:** Label FAB menu items to match their UI text, like **Reply all**, and use the button role *(Picture: Accessibility labels for a FAB menu item on an Android device.)*

#### Web

On web, a FAB menu is a combination of a FAB and a menu component. The FAB opens the menu. Follow the [accessibility guidelines for FABs](/m3/pages/fab/accessibility) and [menus](/m3/pages/menus/accessibility).

The FAB's accessibility label should describe the menu that the FAB will open.
