# Split buttons

slug: split-buttons  |  updated: 2026-09-08T09:29:35.572Z

## Overview

- Use to show an action with a menu of related actions
- Same size range as buttons and icon buttons: XS, S, M, L, XL

> **Video:** Split buttons are made of a common button and a menu icon button *(Picture: An extra large split button. It has a label and icon on one part of the button, and a menu icon on the other part.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The split button has a separate menu button that spins and changes shape when activated. It can be used alongside other buttons of the same size. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

New component added to catalog.

Sizes:

- Extra small
- Small
- Medium
- Large
- Extra large

Color styles:

- Elevated
- Filled
- Tonal
- Outlined

> **Figure:** Split buttons have the same five recommended sizes as label and icon buttons *(Picture: 5 sizes of split buttons.)*

## Specs

### Variants

> **Figure:** 1 type of split button.

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Split button | -- | Available |

### Configurations

> **Figure:** Color configurations: Elevated, filled, tonal, outlined; Size configurations: XS, S, M, L, XL *(Picture: 4 colors and 5 sizes of split buttons.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Size | XS, S, M, L, XL | -- | Available |
| Color | Elevated, filled, tonal, outlined | -- | Available |

### Tokens & specs

Use the table's menu to select a token set. Split button token sets are organized by size. [Learn about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: Split button - Size - Xsmall (`md.comp.split-button.xsmall`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 32dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.extra-small` = 4dp |
|  | `outer-corner.corner-size` | 50% |
|  | `leading-button.leading-space` | `md.sys.measurement.space150` = 12dp |
|  | `leading-button.trailing-space` | `md.sys.measurement.space125` = 10dp |
|  | `trailing-button.icon.size` | 22dp |
|  | `trailing-button.leading-space` | 13dp |
|  | `trailing-button.trailing-space` | 13dp |
|  | `inner-corner.hovered.corner-size` | `md.sys.shape.corner-value.small` = 8dp |
|  | `inner-corner.pressed.corner-size` | `md.sys.shape.corner-value.small` = 8dp |
|  | `trailing-button.inner-corner.selected.corner-size` | 50% |

#### Tokens: Split button - Size - Small (`md.comp.split-button.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 40dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.extra-small` = 4dp |
|  | `leading-button.leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `leading-button.trailing-space` | `md.sys.measurement.space150` = 12dp |
|  | `trailing-button.icon.size` | 22dp |
|  | `trailing-button.leading-space` | 13dp |
|  | `trailing-button.trailing-space` | 13dp |
|  | `inner-corner.hovered.corner-size` | `md.sys.shape.corner-value.medium` = 12dp |
|  | `inner-corner.pressed.corner-size` | `md.sys.shape.corner-value.medium` = 12dp |
|  | `trailing-button.inner-corner.selected.corner-size` | 50% |

#### Tokens: Split button - Size - Medium (`md.comp.split-button.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.extra-small` = 4dp |
|  | `leading-button.leading-space` | `md.sys.measurement.space300` = 24dp |
|  | `leading-button.trailing-space` | `md.sys.measurement.space300` = 24dp |
|  | `trailing-button.icon.size` | 26dp |
|  | `trailing-button.leading-space` | 15dp |
|  | `trailing-button.trailing-space` | 15dp |
|  | `inner-corner.hovered.corner-size` | `md.sys.shape.corner-value.medium` = 12dp |
|  | `inner-corner.pressed.corner-size` | `md.sys.shape.corner-value.medium` = 12dp |
|  | `trailing-button.inner-corner.selected.corner-size` | 50% |

#### Tokens: Split button - Size - Large (`md.comp.split-button.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.small` = 8dp |
|  | `leading-button.leading-space` | `md.sys.measurement.space600` = 48dp |
|  | `leading-button.trailing-space` | `md.sys.measurement.space600` = 48dp |
|  | `trailing-button.icon.size` | 38dp |
|  | `trailing-button.leading-space` | 29dp |
|  | `trailing-button.trailing-space` | 29dp |
|  | `inner-corner.hovered.corner-size` | `md.sys.shape.corner-value.large-increased` = 20dp |
|  | `inner-corner.pressed.corner-size` | `md.sys.shape.corner-value.large-increased` = 20dp |
|  | `trailing-button.inner-corner.selected.corner-size` | 50% |

#### Tokens: Split button - Size - Xlarge (`md.comp.split-button.xlarge`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 136dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.medium` = 12dp |
|  | `leading-button.leading-space` | `md.sys.measurement.space800` = 64dp |
|  | `leading-button.trailing-space` | `md.sys.measurement.space800` = 64dp |
|  | `trailing-button.icon.size` | 50dp |
|  | `trailing-button.leading-space` | 43dp |
|  | `trailing-button.trailing-space` | 43dp |
|  | `inner-corner.hovered.corner-size` | `md.sys.shape.corner-value.large-increased` = 20dp |
|  | `inner-corner.pressed.corner-size` | `md.sys.shape.corner-value.large-increased` = 20dp |
|  | `trailing-button.inner-corner.selected.corner-size` | 50% |

### Anatomy

> **Figure:** Leading button; Icon; Label text; Trailing button *(Picture: 4 elements of a split button.)*

The leading button in split buttons can have an icon, label text, or both. The trailing button should always have a menu icon.

> **Figure:** Label + icon; Label; Icon *(Picture: 3 customizations of the leading button in the split button.)*

### Color

Split buttons use the same color schemes as standard buttons. However, unlike toggle buttons, the split button color doesn’t change when selected—only a state layer is applied.

Split buttons use the same colors and state layers as buttons, shown in the following token module. [Go to buttons](/m3/pages/common-buttons/overview) for more details.

> **Figure:** A: Unselected, B: Selected trailing icon Elevated; Filled; Tonal; Outlined *(Picture: 4 color roles of the split button when unselected and selected in light and dark theme.)*

#### Tokens: Button - Color - Elevated (`md.comp.button.elevated`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.surface-container-low` |
| Enabled | `unselected.container.color` | `md.sys.color.surface-container-low` |
| Enabled | `selected.container.color` | `md.sys.color.primary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled | `label-text.color` | `md.sys.color.primary` |
| Enabled | `unselected.label-text.color` | `md.sys.color.primary` |
| Enabled | `selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled | `icon.color` | `md.sys.color.primary` |
| Enabled | `unselected.icon.color` | `md.sys.color.primary` |
| Enabled | `selected.icon.color` | `md.sys.color.on-primary` |
| Disabled | `disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.label-text.opacity` | 0.38 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.primary` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.primary` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.primary` |
| Hovered | `unselected.hovered.label-text.color` | `md.sys.color.primary` |
| Hovered | `selected.hovered.label-text.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.icon.color` | `md.sys.color.primary` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.primary` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.color` | `md.sys.color.primary` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.primary` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused | `focused.label-text.color` | `md.sys.color.primary` |
| Focused | `unselected.focused.label-text.color` | `md.sys.color.primary` |
| Focused | `selected.focused.label-text.color` | `md.sys.color.on-primary` |
| Focused | `focused.icon.color` | `md.sys.color.primary` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.primary` |
| Focused | `selected.focused.icon.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed | `pressed.label-text.color` | `md.sys.color.primary` |
| Pressed | `unselected.pressed.label-text.color` | `md.sys.color.primary` |
| Pressed | `selected.pressed.label-text.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.icon.color` | `md.sys.color.primary` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.primary` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.on-primary` |

*1 deprecated token left out.*

#### Tokens: Button - Color - Filled (`md.comp.button.filled`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary` |
| Enabled | `unselected.container.color` | `md.sys.color.surface-container` |
| Enabled | `selected.container.color` | `md.sys.color.primary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled | `label-text.color` | `md.sys.color.on-primary` |
| Enabled | `unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled | `icon.color` | `md.sys.color.on-primary` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.icon.color` | `md.sys.color.on-primary` |
| Disabled | `disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.label-text.opacity` | 0.38 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-primary` |
| Hovered | `unselected.hovered.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.label-text.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focused | `focused.label-text.color` | `md.sys.color.on-primary` |
| Focused | `unselected.focused.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.label-text.color` | `md.sys.color.on-primary` |
| Focused | `focused.icon.color` | `md.sys.color.on-primary` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.icon.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-primary` |
| Pressed | `unselected.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.label-text.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.on-primary` |

*1 deprecated token left out.*

#### Tokens: Button - Color - Tonal (`md.comp.button.tonal`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary-container` |
| Enabled | `unselected.container.color` | `md.sys.color.secondary-container` |
| Enabled | `selected.container.color` | `md.sys.color.secondary` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled | `label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled | `unselected.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled | `selected.label-text.color` | `md.sys.color.on-secondary` |
| Enabled | `icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `selected.icon.color` | `md.sys.color.on-secondary` |
| Disabled | `disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.label-text.opacity` | 0.38 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered | `unselected.hovered.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered | `selected.hovered.label-text.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focused | `focused.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused | `unselected.focused.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused | `selected.focused.label-text.color` | `md.sys.color.on-secondary` |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `selected.focused.icon.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed | `unselected.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed | `selected.pressed.label-text.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.on-secondary` |

*1 deprecated token left out.*

#### Tokens: Button - Color - Outlined (`md.comp.button.outlined`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `outline.color` | `md.sys.color.outline-variant` |
| Enabled | `selected.container.color` | `md.sys.color.inverse-surface` |
| Enabled | `label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.label-text.color` | `md.sys.color.inverse-on-surface` |
| Enabled | `icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.icon.color` | `md.sys.color.inverse-on-surface` |
| Disabled | `disabled.outline.color` | `md.sys.color.outline-variant` |
| Disabled | `unselected.disabled.outline.color` | `md.sys.color.outline-variant` |
| Disabled | `selected.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.label-text.opacity` | 0.38 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.inverse-on-surface` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.outline.color` | `md.sys.color.outline-variant` |
| Hovered | `unselected.hovered.outline.color` | `md.sys.color.outline-variant` |
| Hovered | `hovered.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.label-text.color` | `md.sys.color.inverse-on-surface` |
| Hovered | `hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.inverse-on-surface` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.inverse-on-surface` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.outline.color` | `md.sys.color.outline-variant` |
| Focused | `unselected.focused.outline.color` | `md.sys.color.outline-variant` |
| Focused | `focused.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.label-text.color` | `md.sys.color.inverse-on-surface` |
| Focused | `focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.icon.color` | `md.sys.color.inverse-on-surface` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.inverse-on-surface` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.outline.color` | `md.sys.color.outline-variant` |
| Pressed | `unselected.pressed.outline.color` | `md.sys.color.outline-variant` |
| Pressed | `pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.label-text.color` | `md.sys.color.inverse-on-surface` |
| Pressed | `pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.inverse-on-surface` |

### States

States are visual representations used to communicate the status of a component or an interactive element.

Split button states use the same colors and state layers as buttons and icon buttons. Go to those specs for details.

#### Leading button shape

The inner corners change shape for hovered, focused, and pressed states.

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed, pressed with focus *(Picture: 5 states of the leading button in the split button.)*

#### Trailing button shape

The inner corners change shape for hovered, focused, and pressed states, and the icon becomes centered when selected.

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed, pressed with focus; Selected, selected with focus *(Picture: 6 states of the trailing menu button in the split button.)*

### Measurements

Text and icons are optically centered when the buttons are asymmetrical. They’re centered normally when symmetrical.

> **Figure:** Menu icon offset when unselected: XS: -1dp from center; S: -1dp from center; M: -2dp from center; L: -3dp from center; XL: -6dp from center *(Picture: Padding and size measurements of the split button.)*

The inner corner radius changes depending on button sizing. The space should always be 2dp.

> **Figure:** Extra small 4dp; Small 4dp; Medium 4dp; Large 8dp; Extra large 12dp *(Picture: Inner padding and inner corner measurements of the split button.)*

## Guidelines

> **Figure:** Split buttons come in many sizes and colors *(Picture: Split buttons of many colors and sizes scattered.)*

### Usage

Split buttons are used to add a menu of actions alongside a main action. This reduces visual complexity by hiding extra options. Split buttons work well alone or alongside common buttons and icon buttons.

> **Figure:** Split buttons on their own can grab attention *(Picture: A split button applied a filter of “Canada” to a list of activities. Three narrow buttons are next to it to share, favorite, and bookmark.)*

Split buttons have five recommended sizes. These sizes match the sizes offered on buttons and icon buttons:

- Extra small
- Small (default)
- Medium
- Large
- Extra large

Scale up the split button in large breakpoints, or to create more emphasis in smaller windows.

> **Figure:** Using large split buttons on small screens can add extra emphasis for hero moments *(Picture: A large split button in a compact window draws attention to buying an enamel mug in an online store.)*

Split buttons can be used alongside other buttons and button groups.

> **Figure:** Split buttons work harmoniously with regular buttons *(Picture: A vibrant split button for starting a car drive is next to 2 muted icon buttons for bookmarking and sharing the trip.)*

Split buttons can be of different sizes from other buttons on the page, especially since they take up more space.

> **Figure:** The most prominent controls can be larger while secondary controls in a split button can be smaller *(Picture: A media player has a split button for changing the speed quickly, or opening a menu of options.)*

The split button typically opens a menu, but can be customized to open other components like cards.

> **Do:** Open a menu from a split button *(Picture: A split button opens a menu with a vibrant color scheme.)*

> **Don't:** Avoid modifying the menu in unusual ways *(Picture: A split button opens a menu with an irregular shape highlighting the selected item.)*

### Anatomy

> **Figure:** Leading button; Icon; Label text; Trailing button *(Picture: 4 elements of a split button.)*

The leading button should be brief, just one or two words, with an icon that best matches the action.

The trailing button should always have the expand and collapse icon since it rotates when selected. Avoid modifying the icon.

> **Don't:** Avoid using very long labels or changing the trailing icon *(Picture: A split button for starting driving directions has a label “32 minutes away” and a refresh icon instead of a menu icon.)*

In right-to-left languages, the component layout is mirrored.

> **Figure:** Split buttons mirror the order of elements in right-to-left languages *(Picture: The split button elements are reversed in a right-to-left language.)*

### Behavior

The split button uses the standard motion scheme (not the expressive motion scheme) when rotating the menu button.

The menu button rotates inwards 180° when opened and closed.

> **Video:** Selecting the menu button rotates the icon inwards and applies shape morph *(Picture: The trailing menu button spins 180° to point up, and applies a 10% state layer when selected.)*

#### Menu placement

When using the split button with a menu, align the menu with the trailing button when possible.

> **Figure:** Align the menu with the trailing button *(Picture: A split button with an open menu. The leading edge of the menu is aligned to the leading edge of the menu button.)*

If there’s not enough room, align the menu to one of the sides of the button.

> **Figure:** If not possible, align the menu to the side of the leading or trailing button *(Picture: A split button with an open menu. The trailing edge of the menu is aligned to the trailing edge of the menu button.)*

Depending on breakpoint, scroll position, and other factors, the menu may need to appear elsewhere around the button. Always try to align it with one of the edges of the button.

The menu should be 4dp from the split button.

> **Figure:** Top aligned to trailing button; Bottom aligned to trailing button; Top right-aligned; Top left-aligned; Bottom right-aligned; Bottom left-aligned *(Picture: 6 other ways the menu can align to the split button.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate to each button and interact with them
- Navigate to any element opened by the trailing button
- Understand the current selection state of the button

### Interaction & style

Each button in the split button needs a minimum target area of 48x48dp. Extra small and small split buttons are shorter than 48dp, so the target areas around them need to be at least 48dp tall.

> **Figure:** Target areas should be at least 48x48dp Extra small; Small *(Picture: Diagram showing extra small and small split buttons with visible 48x48dp target areas.)*

### Initial focus

Focus should land on the leading button then move to the trailing button. This can depend on the operating system’s settings.

> **Figure:** Left to right; Right to left *(Picture: Focus on the leading button and trailing button for both LTR and RTL languages.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Navigate between buttons |
| Space or enter | Activate focused button |

### Labeling elements

The accessibility label for the leading button is the same as buttons.

> **Figure:** Leading buttons should have the same labels as common buttons *(Picture: “Watch later” is both the button label text and the accessibility label.)*

The trailing icon button should have an extra state or similar label indicating that the menu is expanded or collapsed.

Label the button to clearly indicate that there are more options. The label of the secondary button should indicate that it provides additional choices related to the action of the main button. For instance, if the main button says "Watch later," the secondary button should be something like "More watch options."

Label the opened menu according to the [menu accessibility guidance](/m3/pages/menus/accessibility/).

> **Figure:** Trailing buttons should communicate the state of the menu and that more options are available *(Picture: Collapsed state indicated for the trailing button.)*
