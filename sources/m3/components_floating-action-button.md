# FABs

slug: fab  |  updated: 2026-12-02T22:38:27.797Z

## Overview

- Use a FAB for the most common or important action on a screen
- Make sure the icon in a FAB is clear and understandable
- FABs persist on the screen when content is scrolling
- Three variants: FAB, medium FAB, large FAB

> **Figure:** FAB; Medium FAB; Large FAB *(Picture: The 3 sizes of floating action buttons.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The FAB has new sizes to match the extended FAB and more color options. The small FAB is no longer recommended. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Added **medium** FAB size
- **Small** FAB size is no longer recommended
- FAB and large FAB sizes are unchanged
- FAB variants are based on size, not color

Color:

- Added tone color styles:
  - Primary
  - Secondary
  - Tertiary
- Renamed existing tonal color styles to match their token names:
  - **Primary** to **Primary container**
  - **Secondary** to **Secondary container**
  - **Tertiary** to **Tertiary container**
  - The values haven't changed
- Surface color FABs are no longer recommended

> **Figure:** FABs have updated colors and sizes *(Picture: 4 FABs showing the colors available after the expressive update.)*

### Differences from M2

> **Figure:** M2: FABs are circles and always have a drop shadow *(Picture: M2 circular FAB with a plus icon.)*

> **Figure:** M3: FABs have a boxier shape, can use dynamic color, and include a new large FAB variation *(Picture: M3 rounded corner square FAB with an artist’s palette icon.)*

## Specs

### Variants

> **Figure:** FAB; Medium FAB; Large FAB *(Picture: An icon on the container of a FAB, medium FAB, and large FAB.)*

#### Baseline variants

The small FAB is still available, but no longer recommended. [Jump to baseline specs](/m3/pages/fab/specs#cd336045-e97d-4a6d-ac23-f778fa695e3c)

> **Figure:** 1. Small FAB *(Picture: An icon on the container of a small FAB.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| FAB | Available | Available |
| Medium FAB | -- | Available |
| Large FAB | Available | Available |
| Small FAB | Available | Not recommended. Use a larger size. |

### Configurations

In the expressive update, the **primary**, **secondary**, and **tertiary** set colors were renamed to **primary container**, **secondary container**, and **tertiary container** to match the actual color roles used. New primary, secondary, and tertiary color styles were created to match the corresponding color roles. [View details in the color styles section](/m3/pages/fab/specs#67e71ec7-b520-405a-aa06-2decfa0b92a3)

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Color | Primary container, secondary container, tertiary container | Available as primary, secondary, tertiary | Available |
| Color | Primary. secondary, tertiary | -- | Available |

### Tokens & specs

Use the table's menu to select a token set. FAB tokens are organized by size and color. [Learn more about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: FAB - Size - Regular (`md.comp.fab`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `container.width` | 56dp |
|  | `icon.size` | 24dp |
|  | `container.shape` | `md.sys.shape.corner.large` = 16dp |

#### Tokens: FAB - Size - Medium (`md.comp.fab.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 80dp |
|  | `container.width` | 80dp |
|  | `icon.size` | 28dp |
|  | `container.shape` | `md.sys.shape.corner.large-increased` = 20dp |

#### Tokens: FAB - Size - Large (`md.comp.fab.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `container.width` | 96dp |
|  | `icon.size` | 36dp |
|  | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |

#### Tokens: FAB - Color - Tonal primary (`md.comp.fab.primary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary-container` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `icon.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary-container` |

#### Tokens: FAB - Color - Tonal secondary (`md.comp.fab.secondary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary-container` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary-container` |

#### Tokens: FAB - Color - Tonal tertiary (`md.comp.fab.tertiary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary-container` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-tertiary-container` |

#### Tokens: FAB - Color - Primary (`md.comp.fab.primary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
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

*19 deprecated tokens left out.*

#### Tokens: FAB - Color - Secondary (`md.comp.fab.secondary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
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

*19 deprecated tokens left out.*

#### Tokens: FAB - Color - Tertiary (`md.comp.fab.tertiary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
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

*19 deprecated tokens left out.*

### Anatomy

> **Figure:** 1. Container 2. Icon *(Picture: 2 elements of the FAB.)*

### Color

#### Color styles

FABs can use several combinations of **color** and **on-color** styles, such as **primary** and **on-primary**. The following color mappings provide the same legibility and functionality, so the color mapping you use depends on style alone.

> **Figure:** Primary container & On primary container (default); Secondary container & On secondary container; Tertiary container & On tertiary container; Primary & On primary; Secondary & On secondary; Tertiary & On tertiary *(Picture: 6 FAB color styles in light and dark themes. Each style has 2 color roles, 1 for the container and icon.)*

#### Baseline color styles

Surface FAB color styles are still available, but no longer recommended.

> **Figure:** Surface FABs *(Picture: Baseline FAB style in all 3 sizes.)*

### States

States are visual representations used to communicate the status of a component or interactive element.

When using a non-default color mapping for FABs, make sure the state layer color is the same as the icon color. For example, the state layer color for the **primary** color style should be md.sys.color.primary.

> **Figure:** Enabled; Hovered (8% state layer) - elevation 4; Focused (10% state layer); Pressed (10% state layer) *(Picture: 4 states of a FAB shown in light and dark themes.)*

### Measurements

#### FAB

> **Figure:** FAB size measurements *(Picture: FAB size measurements.)*

> **Figure:** FAB padding measurements *(Picture: FAB padding measurements.)*

#### Medium FAB

> **Figure:** Medium FAB size measurements *(Picture: Medium FAB size measurements.)*

> **Figure:** Medium FAB padding measurements *(Picture: Medium FAB padding measurements.)*

#### Large FAB

> **Figure:** Large FAB size measurements *(Picture: Large FAB size measurements.)*

> **Figure:** Large FAB padding measurements *(Picture: Large FAB padding measurements.)*

### Baseline tokens & specs

Use the table's menu to select a token set. This only includes tokens for small and surface FABs, which are both no longer recommended. It doesn't include other colors, or large or regular FABs, since those are still currently used.

#### Tokens: FAB - Color - Surface (`md.comp.fab.surface`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `lowered.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Enabled / Container | `container.width` | 56dp |
| Enabled / Container | `container.height` | 56dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `lowered.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Icon | `icon.size` | 24dp |
| Enabled / Icon | `icon.color` | `md.sys.color.primary` |
| Hovered / Container | `hover.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered / Container | `lowered.hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `hover.icon.color` | `md.sys.color.primary` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `focus.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused / Container | `lowered.focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `focus.icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed (ripple) / Container | `lowered.pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `pressed.icon.color` | `md.sys.color.primary` |

*1 deprecated token left out.*

## Guidelines

> **Figure:** FABs have multiple sizes that scale with the breakpoint *(Picture: 3 screens with various FAB sizes.)*

### Usage

Use a FAB for the most important action on a screen; it appears in front of all other content.

The FAB can be aligned left, center, or right. It can be positioned above the navigation bar, or nested within it.

> **Figure:** FABs can use dynamic color *(Picture: A Compose FAB is positioned above a nav bar on a mobile email inbox.)*

There are three FAB sizes:

1. FAB
2. Medium FAB (most recommended)
3. Large FAB

Choose the FAB size based on the visual hierarchy of your layout.

Note: The small FAB is no longer recommended.

> **Figure:** FAB; Medium FAB; Large FAB *(Picture: 3 FAB sizes.)*

The FAB is the smallest size, and is best used in compact windows where other actions may be present on screen.

The medium FAB is recommended for most situations, and works best in compact and medium windows. Use it for important actions without taking up too much space.

A large FAB is useful in any breakpoint when the layout calls for a clear and prominent primary action, but is best suited for expanded and larger breakpoints, where its size helps draw attention.

> **Figure:** Use a medium FAB in most breakpoints *(Picture: A medium FAB over an email app UI.)*

> **Figure:** Use a large FAB when the primary action needs to be prominent *(Picture: A large FAB over an email app UI.)*

> **Do:** FABs are not needed on every screen, such as when images represent primary actions *(Picture: A photo feed with no FAB.)*

> **Don't:** Don't display multiple FABs on a single screen *(Picture: A screen with 3 FABs makes it hard to tell what the primary action should be.)*

A FAB can transform into an extended FAB on larger screens, or it can transition into a FAB menu when selected. Use a FAB menu when there are many kinds of actions relevant to the FAB.

[More on FAB menus](/m3/pages/fab-menu)

> **Figure:** Use the extended FAB when label text is necessary *(Picture: A extended FAB saying “Share” with a less popular share icon.)*

> **Figure:** Use the FAB menu when there are many kinds of actions relevant to the FAB *(Picture: A FAB menu showing 3 actions related to sharing.)*

### Actions

A FAB can trigger an action on the current screen, or it can perform an action that creates a new screen.

A FAB promotes an important, constructive action such as:

- Create
- Favorite
- Share
- Start a process

> **Do:** Use FABs for primary, positive actions *(Picture: FABS for 12 common actions including, create, edit, and navigate.)*

Avoid using a FAB for minor or destructive actions, such as:

- Archive or trash
- Alerts or errors
- Limited tasks like cutting text
- Controls better suited to a toolbar, like to adjust volume or font color

> **Don't:** Don’t use FABs for minor, overflow, unclear, or destructive actions *(Picture: FABs for 18 minor or destructive actions, such as cut, trash, and volume.)*

### Anatomy

> **Figure:** Container; Icon *(Picture: 2 elements of a FAB.)*

#### Container

The FAB is typically displayed in a square container. The container shouldn’t be covered by other elements, such as badges.

The container must have sufficient color contrast with the surface it’s placed on.

> **Figure:** A FAB container color needs to stand out from its background *(Picture: A bright colored FAB has high contrast with the background.)*

#### Icon

An icon in a FAB should be clear and understandable. When hovering over a FAB on web products, FABs should display a tooltip with an accompanying icon text label. Use a filled icon instead of an outlined icon.

A FAB shouldn't contain notifications or actions found elsewhere on a screen.

> **Do:** Use clear and simple icons such as add, message, or edit *(Picture: 4 FABs each with a simple icon.)*

> **Don't:** Don’t use confusing or open-ended icons to symbolize less common actions *(Picture: 4 FABs each with an ambiguous icon.)*

### Adaptive design

In compact and medium breakpoints, the best place for the FAB is typically the lower right corner of a screen, since it’s easy to reach and is less likely to cover important content.

In expanded breakpoints, consider placing the FAB in the upper left corner, like in the navigation rail. This positions it as one of the first interactive elements people see when they land on the page.

Adjust the size of the FAB based on the context. Use a medium FAB for mobile layouts, and large FAB for tablets and large screens.

> **Figure:** For large screens, place the FAB in the upper left corner *(Picture: Large screen layout showing FAB in upper left region of the screen, below navigation rail icon.)*

> **Do:** A FAB can be used within a navigation component, such as a navigation rail *(Picture: A screen layout with several interactive elements. A single FAB is in the navigation rail.)*

> **Don't:** Individual components, such as cards, shouldn’t have their own FAB *(Picture: A busy screen layout with 8 cards, each with their own FAB.)*

### Behaviors

#### Appearing

When a FAB animates on screen, it expands outward from a central point. The icon within it can be animated as well.

While FABs should be relevant to screen content, they aren't attached to the surface on which content appears. FABs move separately from other UI elements because of their relative importance.

**Screen transitions**

FABs can morph to launch related actions. When a screen changes its layout, the FAB should disappear and reappear during the transition.

**Reappearance**

The FAB should only reappear if it's relevant to the new screen. It should reappear in the same position, if possible.

> **Video:** FAB animating on screen *(Picture: FAB appearing from the bottom of the screen, moving to a position above the navigation bar.)*

#### Expanding

The FAB can expand and adapt to any shape using a container transform transition pattern. This includes a surface that's part of the app structure, or a surface that spans the entire screen.

The FAB can also transition into a FAB menu.

[More on FAB menus](/m3/pages/fab-menu)

> **Video:** FABs can expand and adapt to any shape *(Picture: Compose FAB expands to container size, opening a draft email screen.)*

#### Scrolling

FABs remain in place on scroll.

Extended FABs can collapse into a FAB on scroll and expand on reaching the bottom of the view.

> **Video:** FABs stay in place above a scrolling background *(Picture: Extended FAB collapsed into a FAB when scrolling on the page.)*

#### Moving across tabs

When tabs are present, the FAB should briefly disappear, then reappear when the new content moves into place. This shows that the FAB is not connected to any particular tab.

> **Do:** The FAB should disappear and reappear when switching pages *(Picture: FAB blinks away and reappears with new screen content.)*

Don't animate the FAB with body content.

> **Don't:** Don’t keep the FAB on screen when switching pages *(Picture: FAB moves horizontally when scrolling between tabs.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate to and activate the FAB
- Perform an action with the FAB
- Expand and minimize an extended FAB

### Interaction & style

Don't disable the FAB. If the action represented in the FAB is unavailable, the FAB shouldn't appear.

Ensure the icon has a minimum 3:1 contrast ratio with the container.

> **Do:** FAB icons are above the 3:1 contrast ratio *(Picture: FAB with highly contrasting bright container and dark icon.)*

> **Don't:** Avoid using colors with a contrast below 3:1 *(Picture: FAB with low-contrasting dark container and dark icon.)*

### Focus

Ensure the FAB is prioritized in the overall focus order to create an efficient experience for people who navigate UIs with assistive tech.

On mobile, the focus order may start with the app bar, move to the navigation bar, and then skip past any other content on the page to land on the FAB.

Consider displaying a tooltip when the FAB is focused. This is supported on web.

> **Figure:** Tooltips surface the FAB’s label when focused *(Picture: A focused FAB with a tooltip saying “Compose” appearing below it.)*

### Layout & position

To make it easier for users of screen readers to reach a primary action such as a FAB on expanded breakpoints, consider placing the FAB in the upper left region.

However, it’s critical to test placement options with users to see if the upper left region is the best position in all browser windows. For compact and medium breakpoints, the best place for the FAB is the lower right corner of a screen.

> **Figure:** In compact windows, place the FAB in the bottom trailing edge *(Picture: FAB in the lower right region of a small screen.)*

> **Figure:** In expanded windows, place the FAB in the navigation rail *(Picture: FAB in the upper left region of a large screen.)*

To ensure accessibility for keyboard users on the web, avoid positioning the FAB in a way that completely obscures the focus indicator of an actionable element.

It’s okay to partially cover the desired element, as long as the focus indicators are still visible.

> **Do:** The FAB can partially cover an actionable element, as long as the focus indicator is still clearly visible *(Picture: FAB in the lower right region doesn’t obscure the focus indicator of an actionable icon.)*

> **Don't:** Don’t completely obscure an actionable element and its focus indicator *(Picture: FAB in the lower right region obscures an actionable icon and its focus indicator.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** | Focus lands on the FAB |
| **Space** or **Enter** | Perform the default action on an item |

### Labeling elements

The accessibility label should describe the action that the button is performing, such as **Compose a new message**.

> **Figure:** The accessibility label of the FAB with a pencil icon describes the action of composing a new message *(Picture: Accessibility label and accessibility role of a FAB.)*
