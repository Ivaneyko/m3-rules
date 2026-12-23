# Extended FABs

slug: extended-fab  |  updated: 2026-07-27T13:55:30.401Z

## Overview

- Use for the most common or important action on a screen
- Three variants: small, medium, and large
- Use instead of FAB when label text is needed to understand action

> **Figure:** Small extended FAB; Medium extended FAB; Large extended FAB *(Picture: 3 extended fab sizes.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The extended FAB now has three sizes: small, medium, and large, each with updated type styles. These align with the FAB sizes for an easier transition between FABs. The baseline extended FAB is no longer recommended and should be replaced with the small extended FAB. Surface and FABs are also no longer recommended. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Added new sizes
  - Small: 56dp
  - Medium: 80dp
  - Large: 96dp
- No longer recommended
  - Baseline extended FAB (56dp)
  - Surface extended FAB

Updates:

- Adjusted typography to be larger

> **Figure:** The baseline extended FAB is replaced with a set of small, medium, and large extended FABs with new typography *(Picture: The baseline extended FAB and the small, medium, and large extended FABs from the expressive update.)*

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Layout: Extended FAB is the same height as the FAB
- Shape: Boxier style with smaller corner radius

> **Figure:** M2: Extended FABs are pill-shaped and have a different height and elevation *(Picture: Diagram comparing the M2 FAB and extended FAB.)*

> **Figure:** M3: Extended FABs share the same height, boxier shape, and simpler elevation model as FABs *(Picture: Diagram comparing the M3 FAB and extended FAB.)*

## Specs

### Variants

> **Figure:** Small extended FAB; Medium extended FAB; Large extended FAB *(Picture: 3 variants of extended FABs.)*

#### Baseline variants

The baseline extended FAB is no longer recommended in the M3 expressive update. Use a small extended FAB; the type style was updated from **label large** to **title medium**, and the inner padding was reduced. [View baseline extended FAB specs](/m3/pages/extended-fab/specs#01e114e6-8c3d-4d39-9376-65aa5c10e01b)

> **Figure:** Extended FAB *(Picture: 1 baseline extended FAB.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Small extended FAB | -- | Available |
| Medium extended FAB | -- | Available |
| Large extended FAB | -- | Available |
| Extended FAB (baseline) | Available | Not recommended. Use **small extended FAB.** |

### Tokens & specs

Use the table's menu to select a token set. Extended FAB tokens are organized by size and color.

#### Tokens: Extended FAB - Size - Small (`md.comp.extended-fab.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `label-text` | `md.sys.typescale.title-medium` = 16/24 500 tracking 0.15 |
|  | `icon.size` | 24dp |
|  | `container.shape` | `md.sys.shape.corner.large` = 16dp |
|  | `leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `icon-label-space` | `md.sys.measurement.space100` = 8dp |
|  | `trailing-space` | `md.sys.measurement.space200` = 16dp |

#### Tokens: Extended FAB - Size - Medium (`md.comp.extended-fab.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 80dp |
|  | `label-text` | `md.sys.typescale.title-large` = 22/28 400 |
|  | `icon.size` | 28dp |
|  | `container.shape` | `md.sys.shape.corner.large-increased` = 20dp |
|  | `leading-space` | 26dp |
|  | `icon-label-space` | `md.sys.measurement.space150` = 12dp |
|  | `trailing-space` | 26dp |

#### Tokens: Extended FAB - Size - Large (`md.comp.extended-fab.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `label-text` | `md.sys.typescale.headline-small` = 24/32 400 |
|  | `icon.size` | 36dp |
|  | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
|  | `leading-space` | 28dp |
|  | `icon-label-space` | `md.sys.measurement.space200` = 16dp |
|  | `trailing-space` | 28dp |

#### Tokens: Extended FAB - Color - Tonal primary (`md.comp.extended-fab.primary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary-container` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-primary-container` |
| Enabled | `icon.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.icon.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary-container` |

#### Tokens: Extended FAB - Color - Tonal secondary (`md.comp.extended-fab.secondary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary-container` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled | `icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary-container` |

#### Tokens: Extended FAB - Color - Tonal tertiary (`md.comp.extended-fab.tertiary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary-container` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.icon.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-tertiary-container` |

#### Tokens: Extended FAB - Color - Primary (`md.comp.extended-fab.primary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-primary` |
| Enabled | `icon.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-primary` |
| Focused | `focused.icon.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary` |

*26 deprecated tokens left out.*

#### Tokens: Extended FAB - Color - Secondary (`md.comp.extended-fab.secondary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-secondary` |
| Enabled | `icon.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-secondary` |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary` |

*26 deprecated tokens left out.*

#### Tokens: Extended FAB - Color - Tertiary (`md.comp.extended-fab.tertiary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-tertiary` |
| Enabled | `icon.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.icon.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-tertiary` |

*26 deprecated tokens left out.*

### Anatomy

> **Figure:** Container; Label text; Icon *(Picture: 3 elements of extended FABs.)*

### Color

#### Color styles

Extended FABs can use several combinations of **color** and **on color** styles, such as **primary** and **on primary**. The following color mappings provide the same level of contrast and functionality, so choose a color mapping based on visual preference.

> **Figure:** Extended FAB color roles used for light and dark schemes: Primary container & on primary container (default); Secondary container & on secondary container; Tertiary container & on tertiary container; Primary & on primary; Secondary & on secondary; Tertiary & on tertiary *(Picture: 6 extended FAB color styles.)*

#### Baseline color styles

Extended FABs should no longer use surface color styles. They’re still available, but not recommended.

> **Figure:** Surface container FAB *(Picture: 1 baseline extended FAB color style.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

When using a non-default color mapping for extended FABs, make sure the state layer color is the same as the icon color. For example, the state layer color for primary mapping should be md.sys.color.primary.

> **Figure:** Enabled; Hovered - elevation 4; Focused; Pressed *(Picture: 4 states of extended FABs.)*

### Measurements

> **Figure:** Size and padding measurements of the small, medium, and large extended FABs *(Picture: Extended FAB padding and size measurements.)*

> **Figure:** Extended FABs should have margins of 16dp *(Picture: Extended FAB margin measurements.)*

### Baseline extended FAB

> **Figure:** Container; Label text; Icon *(Picture: 3 elements of baseline extended FAB.)*

#### Baseline configurations

> **Figure:** With icon *(Picture: Baseline extended FAB with icon.)*

> **Figure:** Without icon *(Picture: Baseline extended FAB without icon.)*

#### Baseline tokens

Use the table's menu to select a token set. The baseline extended FAB token sets are organized by common tokens, then by surface and branded color styles. Other color styles like primary, secondary, and tertiary are still used by the latest extended FABs.

#### Tokens: Extended FAB - Color - Tonal primary (`md.comp.extended-fab.primary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary-container` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-primary-container` |
| Enabled | `icon.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-primary-container` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-primary-container` |
| Focused | `focused.icon.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-primary-container` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary-container` |

#### Tokens: Extended FAB - Color - Primary (`md.comp.extended-fab.primary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-primary` |
| Enabled | `icon.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-primary` |
| Focused | `focused.icon.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary` |

*26 deprecated tokens left out.*

#### Tokens: Extended FAB - Size - Large (`md.comp.extended-fab.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `label-text` | `md.sys.typescale.headline-small` = 24/32 400 |
|  | `icon.size` | 36dp |
|  | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
|  | `leading-space` | 28dp |
|  | `icon-label-space` | `md.sys.measurement.space200` = 16dp |
|  | `trailing-space` | 28dp |

#### Tokens: Extended FAB - Size - Medium (`md.comp.extended-fab.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 80dp |
|  | `label-text` | `md.sys.typescale.title-large` = 22/28 400 |
|  | `icon.size` | 28dp |
|  | `container.shape` | `md.sys.shape.corner.large-increased` = 20dp |
|  | `leading-space` | 26dp |
|  | `icon-label-space` | `md.sys.measurement.space150` = 12dp |
|  | `trailing-space` | 26dp |

#### Tokens: Extended FAB - Color - Tonal secondary (`md.comp.extended-fab.secondary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary-container` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled | `icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary-container` |

#### Tokens: Extended FAB - Color - Tonal tertiary (`md.comp.extended-fab.tertiary-container`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary-container` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused | `focused.icon.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-tertiary-container` |

#### Tokens: Extended FAB - Size - Small (`md.comp.extended-fab.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `label-text` | `md.sys.typescale.title-medium` = 16/24 500 tracking 0.15 |
|  | `icon.size` | 24dp |
|  | `container.shape` | `md.sys.shape.corner.large` = 16dp |
|  | `leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `icon-label-space` | `md.sys.measurement.space100` = 8dp |
|  | `trailing-space` | `md.sys.measurement.space200` = 16dp |

#### Tokens: Extended FAB - Size - Baseline (`md.comp.extended-fab`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `label-text` | `md.sys.typescale.label-large` = 14/20 500 tracking 0.1 |
|  | `icon.size` | 24dp |
|  | `container.shape` | `md.sys.shape.corner.large` = 16dp |
|  | `leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `icon-label-space` | `md.sys.measurement.space150` = 12dp |
|  | `trailing-space` | `md.sys.measurement.space250` = 20dp |

#### Tokens: Extended FAB - Color - Tertiary (`md.comp.extended-fab.tertiary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-tertiary` |
| Enabled | `icon.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-tertiary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-tertiary` |
| Focused | `focused.icon.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-tertiary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-tertiary` |

*26 deprecated tokens left out.*

#### Tokens: Extended FAB - Color - Surface (`md.comp.extended-fab.surface`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `lowered.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Enabled / Container | `container.height` | 56dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `lowered.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.extended-fab.surface.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `label-text.color` | `md.sys.color.primary` |
| Enabled / Icon | `icon.size` | 24dp |
| Enabled / Icon | `icon.color` | `md.sys.color.primary` |
| Hovered / Container | `hover.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered / Container | `lowered.hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.primary` |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `hover.icon.color` | `md.sys.color.primary` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `focus.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused / Container | `lowered.focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.primary` |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `focus.icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed (ripple) / Container | `lowered.pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / Label text | `pressed.label-text.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `pressed.icon.color` | `md.sys.color.primary` |

*1 deprecated token left out.*

#### Tokens: Extended FAB - Color - Secondary (`md.comp.extended-fab.secondary`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary` |
| Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `label-text.color` | `md.sys.color.on-secondary` |
| Enabled | `icon.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary` |
| Focused | `focused.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.label-text.color` | `md.sys.color.on-secondary` |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary` |

*26 deprecated tokens left out.*

#### Tokens: Extended FAB - Color - Branded (`md.comp.extended-fab.branded`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `lowered.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Enabled / Container | `container.height` | 56dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `lowered.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.extended-fab.branded.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `label-text.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `icon.size` | 36dp |
| Hovered / Container | `hover.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Hovered / Container | `lowered.hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.primary` |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `focus.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Focused / Container | `lowered.focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.primary` |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Pressed (ripple) / Container | `lowered.pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / Label text | `pressed.label-text.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*1 deprecated token left out.*

#### Baseline colors

> **Figure:** Extended FAB color roles used for light and dark schemes: Primary container + shadow; On primary container; On primary container *(Picture: 3 baseline extended FAB color roles.)*

##### Additional color mappings

Extended FABs can use other combinations of container and icon colors. The color mappings below provide the same legibility and functionality as the default, so the color mapping you use depends on style alone.

> **Figure:** Extended FABs can use different combinations of container and icon colors *(Picture: 3 deprecated extended FABs with different container and icon colors.)*

#### Baseline states

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states)

> **Figure:** Enabled; Hovered; Focused; Pressed *(Picture: 4 states of baseline extended FAB.)*

#### Baseline measurements

> **Figure:** Extended FABs have a padding of 16dp *(Picture: Margins of baseline extended FAB.)*

> **Figure:** Extended FAB height, width, and icon size *(Picture: Size of baseline extended FAB while on screen.)*

| Attribute | Value |
| --- | --- |
| Container height | 56dp |
| Container width | Dynamic, 80dp min |
| Container shape | 16dp corner radius |
| Icon size | 24dp |
| Padding | 16dp |

## Guidelines

> **Figure:** Extended FABs are more prominent than regular FABs *(Picture: Vibrant extended FAB on an email screen.)*

### Usage

Use an extended FAB on screens with long, scrolling views that require persistent access to an action, such as a checkout screen.

Use it when label text helps understand the main action, or to add further emphasis to the button.

> **Figure:** Extended FABs ensure the main action is visible at all times *(Picture: A centered extended FAB is used to check out in a shopping app.)*

> **Figure:** Use an extended FAB to provide constant access to a primary action above long-scrolling surface content *(Picture: Extended FAB on an article with lots of body content to publish that article.)*

> **Figure:** Use an extended FAB to emphasize a page’s primary action *(Picture: Extended FAB on a task list to create a new task.)*

#### Additional emphasis

The extended FAB can provide more emphasis and clarity to a product’s primary action.

Since it has room for both a text label and icon, the extended FAB can be effective where an icon alone is ambiguous. However, the relationship between an extended FAB's icon and label should be clear.

> **Figure:** An extended FAB can be effective where an icon alone is too vague *(Picture: Extended FAB labeled “find flights” with an airplane icon, which would be unclear on its own.)*

Like the regular FAB, only one extended FAB should be used per screen.

Multiple FABs compete for attention.

If additional high-level actions are required, consider adding more buttons elsewhere on the page.

> **Do:** Only show one prominent action at a time with the extended FAB *(Picture: An extended FAB used on a screen.)*

> **Don't:** Don’t use multiple extended FABs in one screen as it disrupts visual hierarchy *(Picture: 2 extended FABs used on 1 screen.)*

The extended FAB shouldn't be used as an option in a set of actions.

Instead, use filled buttons for a similar level of emphasis.

> **Do:** Use a button with appropriate styling to emphasize it in a group of buttons *(Picture: Filled button labeled “finish setup” next to a “back” button.)*

> **Don't:** Don’t use the extended FAB to convey an option in a set of actions *(Picture: Extended FAB labeled “finish setup” next to a “back” button.)*

#### Choosing a size

There are three variants of extended FABs: small, medium, and large.

Choose an appropriately-sized extended FAB to add the right amount of emphasis for an action.

In compact windows with one prominent action, the large extended FAB can be appropriate.

In larger breakpoints, use a medium or large extended FAB.

> **Figure:** There are three sizes of extended FABs *(Picture: 1 large, 1 medium, and 1 small extended FAB on 3 different screen sizes.)*

### Anatomy

> **Figure:** Container; Label text; Icon (optional) *(Picture: 3 extended FAB elements.)*

#### Container

The extended FAB container is a rounded rectangle that hugs its contents.

The extended FAB grows and shrinks with text length.

> **Figure:** The extended FAB container hugs the icon and text *(Picture: Fixed-width extended FAB, centered, ignoring layout grid.)*

#### Icon (optional)

An extended FAB's icon should intuitively represent its action.

> **Do:** Unlike standard FABs, extended FABs don't require an icon *(Picture: Extended FAB without an icon, labeled “Save draft”.)*

> **Don't:** An extended FAB can't have an icon without a text label *(Picture: Extended FAB with icon only, with no label text.)*

#### Label text

The extended FAB’s label should clearly describe its action.

Use 1–2 words at most. Keep in mind that localization may increase the amount of characters and width of the extended FAB.

> **Do:** Shorten the text as much as needed. Include an icon for additional context. *(Picture: Extended FAB with short text “Save”.)*

> **Don't:** Avoid wrapping or truncating text *(Picture: Extended FAB with wrapping text “Save draft in folder”.)*

### Placement

> **Do:** Place the extended FAB above the rest of the UI, off of elements like app bars *(Picture: Extended FAB placed above navigation bar.)*

> **Don't:** Don’t place the extended FAB on top of toolbars. It disrupts the consistency of the elevation and surface layers. *(Picture: Extended FAB overlaid on a docked toolbar.)*

> **Don't:** Don’t place the extended FAB in the upper half of a mobile screen, as it disrupts the reading of the UI *(Picture: Extended FAB below an app bar at the top of a mobile screen.)*

> **Don't:** Don’t place extended FABs on cards or inside other containers *(Picture: An extended FAB labeled "Confirm" on a dialog to "Confirm your location".)*

Avoid putting other floating components, like the floating toolbar, on screen with the extended FAB.

> **Don't:** Floating toolbars can be paired with FABs, but not extended FABs *(Picture: The extended FAB is next to a floating toolbar.)*

### Responsive layout

The FAB and extended FAB can transform into each other depending on available space and layout.

In a collapsed navigation rail, a FAB would be used. When the rail is expanded, the FAB can transform into an extended FAB.

> **Figure:** When space is limited, an extended FAB can transform into a FAB *(Picture: Example of extended FAB transforming into standard FAB.)*

#### Right-to-left languages

Extended FABs should mirror their elements in right-to-left (RTL) languages.

> **Figure:** Icons should be placed to the left of labels for left-to-right (LTR) languages *(Picture: Extended FAB in a left-to-right language placed at the bottom right of a screen. The icon is to the left of the text.)*

> **Figure:** Icons should be placed to the right of labels for RTL languages *(Picture: Extended FAB in a right-to-left language placed at the bottom left of a screen. The icon is to the right of the text.)*

#### Breakpoints

In compact and medium breakpoints, the extended FAB should be placed at the bottom of the screen, either center-aligned or aligned to the trailing edge of the window.

> **Figure:** The extended FAB can be center-aligned *(Picture: Extended FAB center-aligned on a mobile screen.)*

> **Figure:** The extended FAB can be aligned to the trailing edge of the window *(Picture: Extended FAB right-aligned on a mobile screen.)*

In expanded and larger breakpoints, the extended FAB should appear either:

- At the bottom right edge of the window, in both LTR and RTL languages
- Within the navigation rail

> **Figure:** The extended FAB can be right-aligned in both LTR and RTL languages *(Picture: Extended FAB at bottom right of screen.)*

> **Figure:** The extended FAB can be at the top of the expanded navigation rail *(Picture: Extended FAB in navigation drawer.)*

### Behavior

#### Appearing

The extended FAB surface expands when appearing on screen using an [enter and exit](/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition pattern.

> **Video:** An extended FAB expands when appearing on screen *(Picture: Extended FAB appearing on screen.)*

#### Expanding

The extended FAB can expand and adapt to any shape using a [container transform](/m3/pages/motion-transitions/transition-patterns) transition pattern.

This includes a surface that is part of the app structure, or a surface that spans the entire screen.

> **Video:** An extended FAB can expand and adapt to any shape *(Picture: Extended FAB adapting to various shapes.)*

#### Transforming

The extended FAB can transform into a FAB on scroll to temporarily take up less space on screen.

> **Video:** An extended FAB can transform into a FAB *(Picture: Extended FAB transforming into a FAB when the page is scrolled.)*

#### Scrolling

The extended FAB can transform into a FAB when scrolling down, and back to an extended FAB when scrolling up.

> **Video:** An extended FAB collapses and expands when scrolling *(Picture: Extended FAB transforming while scrolling.)*

When the FAB switches to an extended FAB, the following transitions occur:

- The FAB shape changes
- FAB icon moves to the left
- FAB text label fades in

> **Video:** FAB switches to an extended FAB *(Picture: FAB transforming into extended FAB.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate to and activate the extended FAB

### Interaction & style

To make it easier for users of screen readers to reach a primary action such as an extended FAB, consider placing the action in the upper left region of large web screens, like in an expanded navigation rail.

In smaller windows, the best place for the extended FAB is the lower right corner of a screen.

> **Figure:** Extended FABs can be placed in the expanded navigation rail *(Picture: On a large screen, the Compose FAB is placed on the upper left region in an email app with the expanded window on the right.)*

> **Do:** Place extended FABs in an easy-to-reach place that doesn’t obstruct other actions *(Picture: In a compact window, the Compose FAB is placed on the lower right region in an email app.)*

> **Don't:** Don’t place extended FABs over another actionable element *(Picture: In a compact window, the Compose FAB is overlapping other buttons in an email app.)*

### Initial focus

Ensure the extended FAB is prioritized in the overall focus order to create an efficient experience for people who navigate UIs with assistive tech.

On mobile, the focus order may start with the app bar, move to the navigation bar, and then skip past any other content on the page to land on the extended FAB.

When using an extended FAB, both the visible label and icon should be treated as one focusable element. The extended FAB doesn’t need a tooltip because it already has a visible label.

> **Do:** Ensure extended FABs get focus when navigating with assistive technology *(Picture: A focused extended FAB in the lower right region of a mobile screen.)*

> **Don't:** Tooltips aren’t required since the extended FAB has label text *(Picture: A focused extended FAB with a tooltip matching the text label.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Moves focus to the extended FAB |
| **Space** or **Enter** | Activates the extended FAB |

### Labeling elements

To ensure the action is clear, use consistent icons and text labels, such as a **Compos****e** icon with a **Compose** text label.

The icon and text label combination should have one distinct purpose.

The accessibility label must include the same first word as the visible label. For example, if the visible button is **Create**, then the accessibility label might say **Create a new invite**.

> **Figure:** The accessibility label reads **Compose** to match the extended FAB's displayed label *(Picture: Accessibility labels of an extended FAB.)*
