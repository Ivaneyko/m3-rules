# Icon buttons

slug: icon-buttons  |  updated: 2026-07-17T07:05:03.790Z

## Overview

- Icon buttons must use a system icon with a clear meaning
- Two variants: default and toggle
- Many configurations: Color, size, width, and shape
- On web, display a tooltip describing the action while hovering
- In toggle buttons, use the outlined style of an icon for the unselected state, and the filled style for the selected state

> **Figure:** Standard, filled unselected, filled selected, filled tonal, and outlined icon buttons *(Picture: 5 kinds of outline buttons.)*

### Availability & resources

### M3 Expressive update

**May 2025**

Icon buttons now have a wider variety of shapes and sizes, changing shape when selected. When placed in button groups, icon buttons interact with each other when pressed. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Default and toggle (selection)
- Color styles are now configurations. (filled, tonal, outlined, standard)

Shapes:

- Round and square options
- Shape morphs when pressed
- Shape morphs when selected

Sizes:

- Extra small
- Small (default)
- Medium
- Large
- Extra large

Widths:

- Narrow
- Default
- Wide

> **Figure:** Five sizes; Two shapes; Three widths *(Picture: Icon buttons can vary in size, shape, and width.)*

### Differences from M2

- **Color:** New color mappings and compatibility with dynamic color
- **Variants and naming:** Icon buttons were called toggle buttons. There are now two variants of icon buttons: default and toggle.

> **Figure:** Default icon buttons; Toggle icon buttons *(Picture: Icon buttons were known as toggle buttons in M2.)*

## Specs

### Variants

> **Figure:** Default icon button; Toggle icon button *(Picture: Side by side view of default and toggle icon buttons.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Default | Available | Available |
| Toggle (selection) | Available | Available |

### Configurations

> **Figure:** Five sizes; Two shapes; Four color styles; Three widths *(Picture: Side by side view of size, shape, color, and width variations.)*

| Category | Options | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Size | Small (default) | Available | Available |
| Size | XS, M, L, XL | -- | Available |
| Shape | Round (default) | Available | Available |
| Shape | Square | -- | Available |
| Color | Filled (default), tonal, outlined, standard | Available | Available |
| Width | Default | Available | Available |
| Width | Narrow, wide | -- | Available |

### Tokens & specs

Icon button token sets are organized by common tokens, color, and size. Select the token set from the table’s menu. [Learn about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: Icon button - Color - Filled (`md.comp.icon-button.filled`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.primary` |
| Enabled | `unselected.container.color` | `md.sys.color.surface-container` |
| Enabled | `selected.container.color` | `md.sys.color.primary` |
| Enabled | `icon.color` | `md.sys.color.on-primary` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.icon.color` | `md.sys.color.on-primary` |
| Disabled | `disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-primary` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.on-primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-primary` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.icon.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-primary` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.on-primary` |

#### Tokens: Icon button - Color - Tonal (`md.comp.icon-button.tonal`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.secondary-container` |
| Enabled | `unselected.container.color` | `md.sys.color.secondary-container` |
| Enabled | `selected.container.color` | `md.sys.color.secondary` |
| Enabled | `icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `selected.icon.color` | `md.sys.color.on-secondary` |
| Disabled | `disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.on-secondary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-secondary-container` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.on-secondary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-secondary-container` |
| Focused | `selected.focused.icon.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.on-secondary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.on-secondary` |

#### Tokens: Icon button - Color - Outlined (`md.comp.icon-button.outlined`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `outline.color` | `md.sys.color.outline-variant` |
| Enabled | `unselected.outline.color` | `md.sys.color.outline-variant` |
| Enabled | `selected.container.color` | `md.sys.color.inverse-surface` |
| Enabled | `icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.icon.color` | `md.sys.color.inverse-on-surface` |
| Disabled | `disabled.outline.color` | `md.sys.color.outline-variant` |
| Disabled | `unselected.disabled.outline.color` | `md.sys.color.outline-variant` |
| Disabled | `selected.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `selected.disabled.container.opacity` | 0.1 |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.inverse-on-surface` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.inverse-on-surface` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.inverse-on-surface` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.icon.color` | `md.sys.color.inverse-on-surface` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.inverse-on-surface` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.inverse-on-surface` |

#### Tokens: Icon button - Color - Standard (`md.comp.icon-button.standard`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `unselected.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.icon.color` | `md.sys.color.primary` |
| Disabled | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.icon.opacity` | 0.38 |
| Hovered | `hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.state-layer.color` | `md.sys.color.primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `unselected.hovered.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `selected.hovered.icon.color` | `md.sys.color.primary` |
| Focused | `focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.state-layer.color` | `md.sys.color.primary` |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `unselected.focused.icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `selected.focused.icon.color` | `md.sys.color.primary` |
| Pressed | `pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `unselected.pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `selected.pressed.icon.color` | `md.sys.color.primary` |

#### Tokens: Icon button - Size - Xsmall (`md.comp.icon-button.xsmall`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 32dp |
|  | `icon.size` | 20dp |
|  | `narrow.leading-space` | `md.sys.measurement.space50` = 4dp |
|  | `narrow.trailing-space` | `md.sys.measurement.space50` = 4dp |
|  | `default.leading-space` | `md.sys.measurement.space75` = 6dp |
|  | `default.trailing-space` | `md.sys.measurement.space75` = 6dp |
|  | `wide.leading-space` | `md.sys.measurement.space125` = 10dp |
|  | `wide.trailing-space` | `md.sys.measurement.space125` = 10dp |
|  | `container.shape.round` | `md.sys.shape.corner.full` = full |
|  | `container.shape.square` | `md.sys.shape.corner.medium` = 12dp |
|  | `outlined.outline.width` | 1dp |
|  | `pressed.container.shape` | `md.sys.shape.corner.small` = 8dp |
|  | `pressed.container.corner-size.motion.spring.damping` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
|  | `pressed.container.corner-size.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
|  | `selected.container.shape.round` | `md.sys.shape.corner.medium` = 12dp |
|  | `selected.container.shape.square` | `md.sys.shape.corner.full` = full |

#### Tokens: Icon button - Size - Small (`md.comp.icon-button.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 40dp |
|  | `icon.size` | 24dp |
|  | `narrow.leading-space` | `md.sys.measurement.space50` = 4dp |
|  | `narrow.trailing-space` | `md.sys.measurement.space50` = 4dp |
|  | `default.leading-space` | `md.sys.measurement.space100` = 8dp |
|  | `default.trailing-space` | `md.sys.measurement.space100` = 8dp |
|  | `wide.leading-space` | `md.sys.measurement.space175` = 14dp |
|  | `wide.trailing-space` | `md.sys.measurement.space175` = 14dp |
|  | `container.shape.round` | `md.sys.shape.corner.full` = full |
|  | `container.shape.square` | `md.sys.shape.corner.medium` = 12dp |
|  | `outlined.outline.width` | 1dp |
|  | `pressed.container.shape` | `md.sys.shape.corner.small` = 8dp |
|  | `pressed.container.corner-size.motion.spring.damping` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
|  | `pressed.container.corner-size.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
|  | `selected.container.shape.round` | `md.sys.shape.corner.medium` = 12dp |
|  | `selected.container.shape.square` | `md.sys.shape.corner.full` = full |

#### Tokens: Icon button - Size - Medium (`md.comp.icon-button.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `icon.size` | 24dp |
|  | `narrow.leading-space` | `md.sys.measurement.space150` = 12dp |
|  | `narrow.trailing-space` | `md.sys.measurement.space150` = 12dp |
|  | `default.leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `default.trailing-space` | `md.sys.measurement.space200` = 16dp |
|  | `wide.leading-space` | `md.sys.measurement.space300` = 24dp |
|  | `wide.trailing-space` | `md.sys.measurement.space300` = 24dp |
|  | `container.shape.round` | `md.sys.shape.corner.full` = full |
|  | `container.shape.square` | `md.sys.shape.corner.large` = 16dp |
|  | `outlined.outline.width` | 1dp |
|  | `pressed.container.shape` | `md.sys.shape.corner.medium` = 12dp |
|  | `pressed.container.corner-size.motion.spring.damping` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
|  | `pressed.container.corner-size.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
|  | `selected.container.shape.round` | `md.sys.shape.corner.large` = 16dp |
|  | `selected.container.shape.square` | `md.sys.shape.corner.full` = full |

#### Tokens: Icon button - Size - Large (`md.comp.icon-button.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `icon.size` | 32dp |
|  | `narrow.leading-space` | `md.sys.measurement.space200` = 16dp |
|  | `narrow.trailing-space` | `md.sys.measurement.space200` = 16dp |
|  | `default.leading-space` | `md.sys.measurement.space400` = 32dp |
|  | `default.trailing-space` | `md.sys.measurement.space400` = 32dp |
|  | `wide.leading-space` | `md.sys.measurement.space600` = 48dp |
|  | `wide.trailing-space` | `md.sys.measurement.space600` = 48dp |
|  | `container.shape.round` | `md.sys.shape.corner.full` = full |
|  | `container.shape.square` | `md.sys.shape.corner.extra-large` = 28dp |
|  | `outlined.outline.width` | 2dp |
|  | `pressed.container.shape` | `md.sys.shape.corner.large` = 16dp |
|  | `pressed.container.corner-size.motion.spring.damping` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
|  | `pressed.container.corner-size.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
|  | `selected.container.shape.round` | `md.sys.shape.corner.extra-large` = 28dp |
|  | `selected.container.shape.square` | `md.sys.shape.corner.full` = full |

#### Tokens: Icon button - Size - Xlarge (`md.comp.icon-button.xlarge`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 136dp |
|  | `icon.size` | 40dp |
|  | `narrow.leading-space` | `md.sys.measurement.space400` = 32dp |
|  | `narrow.trailing-space` | `md.sys.measurement.space400` = 32dp |
|  | `default.leading-space` | `md.sys.measurement.space600` = 48dp |
|  | `default.trailing-space` | `md.sys.measurement.space600` = 48dp |
|  | `wide.leading-space` | `md.sys.measurement.space900` = 72dp |
|  | `wide.trailing-space` | `md.sys.measurement.space900` = 72dp |
|  | `container.shape.round` | `md.sys.shape.corner.full` = full |
|  | `container.shape.square` | `md.sys.shape.corner.extra-large` = 28dp |
|  | `outlined.outline.width` | 3dp |
|  | `pressed.container.shape` | `md.sys.shape.corner.large` = 16dp |
|  | `pressed.container.corner-size.motion.spring.damping` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
|  | `pressed.container.corner-size.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
|  | `selected.container.shape.round` | `md.sys.shape.corner.extra-large` = 28dp |
|  | `selected.container.shape.square` | `md.sys.shape.corner.full` = full |

### Anatomy

> **Figure:** Icon; Container *(Picture: Diagram indicating anatomy of filled icon button.)*

### Color

There are four built-in color styles: filled, tonal, outlined, and standard. Default and toggle buttons use different color roles per style.

**Note:** These color roles were chosen to create design coherence and familiarity. Other color roles can be used as long as the container and text have a 3:1 contrast ratio. For example, tertiary and on tertiary.

> **Figure:** A: Filled, B: Tonal, C: Outlined, D: Standard Default; Toggle, unselected; Toggle, selected *(Picture: Color roles of default and toggle buttons in 4 visual styles.)*

|  | 1. Default | 2. Toggle, unselected | 3. Toggle, selected |
| --- | --- | --- | --- |
| Filled container Filled icon | Primary On primary | Surface container On surface variant | Primary On primary |
| Tonal container Tonal icon | Secondary container On secondary container | Secondary container On secondary container | Secondary On secondary |
| Outlined container Outlined icon | Outline variant (outline) On surface variant | Outline variant (outline) On surface variant | Inverse surface Inverse on surface |
| Standard icon | On surface variant | On surface variant | Primary |

### States

States are visual representations used to communicate the status of a component or interactive element. State layers slightly change button color. Disabled states have different base colors. [View tokens for details](/m3/pages/design-tokens/overview)

#### Filled button states

##### Default

> **Figure:** Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of filled icon button.)*

##### Toggle

> **Figure:** A: Unselected. B: Selected Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of filled toggle icon button.)*

#### Tonal button states

##### Default

> **Figure:** Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of tonal icon button.)*

##### Toggle

> **Figure:** A: Unselected. B: Selected Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of tonal toggle icon button.)*

#### Outlined button states

##### Default

> **Figure:** Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of outlined icon button.)*

##### Toggle

> **Figure:** A: Unselected. B: Selected Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of outlined toggle icon button.)*

#### Standard icon button states

The standard icon button’s container is invisible at rest, but visible when the state layer is applied.

##### Default

> **Figure:** Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of standard icon button.)*

##### Toggle

> **Figure:** A: Unselected. B: Selected Enabled; Disabled (10% state layer); Hovered (8% state layer); Focused (10% state layer); Pressed (10% state layer) *(Picture: 5 states of standard toggle icon button.)*

### Shape morph

#### Pressed state

While pressed, icon buttons can morph to become more square.

Both round and square icon buttons should have the same pressed shape radius.

The corner radius value differs for each button size. [See full icon button corner measurements](/m3/pages/icon-buttons/specs#b3df1f02-d313-44e9-9542-37f7e0e24dc7)

> **Figure:** A. Round, B. Square Enabled; Hovered; Pressed *(Picture: Shape changes for round and square icon buttons in 3 states.)*

#### When selected

In addition to changing shape when pressed, toggle icon buttons also change the resting shape from round (unselected) to square (selected) by default.

If the resting shape is square, the selected shape should be round.

> **Figure:** A. Round, B. Square Enabled; Hovered; Pressed; Selected *(Picture: Shape changes for round and square toggle icon buttons in 3 states.)*

### Measurements

> **Figure:** A. Extra small B. Small C. Medium D. Large E. Extra large Icon size; Default width size; Narrow width size; Wide width size *(Picture: Diagram of 5 sizes of icon buttons in 4 widths.)*

#### Target sizes

Extra small and small icon buttons must have a target size of 48x48dp or larger to be accessible.

> **Figure:** A. Extra small icon button size B. Small icon button size Narrow width; Default width; Wide width *(Picture: Diagram of target sizes.)*

#### Button corner radius

> **Figure:** Diagram of icon button corner radius.

|  | XS | S | M | L | XL |
| --- | --- | --- | --- | --- | --- |
| A. Round button | Full | Full | Full | Full | Full |
| B. Square button | 12dp | 12dp | 16dp | 28dp | 28dp |
| C. Pressed state | 8dp | 8dp | 12dp | 16dp | 16dp |

### Baseline tokens

Use the table's menu to select a token set. Filled, tonal, and outlined icon button tokens are now deprecated in favor of the new token sets. All other tokens are still available in the module at the top of the page.

#### Tokens: [Deprecated] Icon button - Filled (`md.comp.filled-icon-button`)

*39 deprecated tokens left out.*

#### Tokens: [Deprecated] Icon button - Tonal (`md.comp.filled-tonal-icon-button`)

*39 deprecated tokens left out.*

#### Tokens: [Deprecated] Icon button - Outlined (`md.outlined-icon-button`)

*36 deprecated tokens left out.*

## Guidelines

> **Video:** Icon buttons can be a wide variety of sizes, shapes, and colors. When placed in a button group, adjacent icon buttons respond to one another when pressed. *(Picture: Illustrative example of icon buttons in a variety of sizes and shapes.)*

### Usage

Use icon buttons to display common actions. There are two variants: **default** and **toggle**.

- Default icon buttons can open other elements, such as a menu or search.
- Toggle icon buttons can represent binary actions that can be toggled on and off, such as **favorite** or **bookmark**.

Icon buttons can be placed directly on the background or in most container components, such as cards, app bars, and toolbars.

Multiple icon buttons can be placed in a standard button group to add interaction and motion between the buttons when pressed. [More about standard button groups](/m3/pages/button-groups/overview)

> **Figure:** Icon buttons can be used within other components, such as in a toolbar or card *(Picture: Icon buttons in a toolbar.)*

#### Color

There are four icon button color styles, in order of emphasis:

1. Filled
2. Tonal
3. Outlined
4. Standard

For the highest emphasis, use the filled style. For the lowest emphasis, use standard.

> **Figure:** The default (left) and toggle (right) icon buttons are available in all four color styles *(Picture: Diagram of default and toggle icon buttons in 4 color styles.)*

Use a filled, tonal, or outlined icon button when the button needs more visual separation from the background.

Choose the right style and emphasis for the situation.

> **Do:** Use icons with a background to make them easy to see on any surface *(Picture: ‘Heart” icon on a background about a cooking show.)*

> **Do:** When mixing button variants, use color styles to make the primary action clear *(Picture: Text button and icon button in an app together.)*

Use the **filled** style for visual impact and key actions that require high emphasis.

Avoid overusing the filled style on a screen. Use them sparingly.

> **Video:** Use filled icon buttons for high emphasis actions, such as downloading or deleting *(Picture: Cards that swipe to reveal buttons with actions.)*

Use the **tonal** style as a middle ground between filled and outlined icon buttons. It’s useful for secondary actions paired with a high emphasis action.

For example, use the tonal style for actions like **Raise hand** in a video meeting. When selected, its visual emphasis is greater than the outlined menu button, but less than the filled **End call** button.

> **Figure:** Leverage the different color styles to establish emphasis and direct people to important actions *(Picture: Icons found on the bottom of a telephone screen, including a “hang up” icon with a bright red tone.)*

Use the **outlined** style for medium-emphasis buttons. It’s useful when the button isn’t the main focus of the interaction, such as browsing through sets of cards.

Use the **standard** style for low-emphasis buttons, or when placing buttons on a colorful surface.

> **Figure:** Outlined buttons indicate that more content is available without grabbing attention *(Picture: Left and right arrow outlined icon buttons indicating that more cards are available to browse.)*

#### Size & width

Icon buttons are available in five different sizes:

- Extra small - 32dp
- Small - 40dp (default)
- Medium - 56dp
- Large - 96dp
- Extra large - 136dp

And three widths:

- Default
- Narrow
- Wide

Use size and width to provide emphasis and visual hierarchy in a page with multiple buttons. The main action should be the most visually prominent, whether through color or size, like starting and stopping a timer or playing and pausing a song.

> **Figure:** Use different button colors and sizes to provide visual hierarchy and emphasize primary actions *(Picture: Variety of buttons in a timer app.)*

Not all icon buttons will need to emphasize a primary and secondary action.

When buttons have a similar importance, they should be the same size.

> **Figure:** When everything should have the same emphasis, use icon buttons that are the same size *(Picture: Uniform button sizes in a calculator app.)*

### Anatomy

> **Figure:** Icon; Container *(Picture: Diagram of anatomy of outlined, standard, and filled icon buttons.)*

#### Icon

Icons visually communicate the button’s action. Their meaning should be clear and unambiguous. [Browse popular icons](https://fonts.google.com/icons)

Default icon buttons should use filled icons.

Toggle buttons should use an outlined icon when unselected, and a filled version of the icon when selected.

> **Figure:** Ensure the meaning of the icon is clear, such as a heart indicating Favorite *(Picture: “Heart” icon in a restaurant app.)*

##### Icon accessibility requirements

For selected toggle buttons, if a filled version of an icon doesn’t exist, increase the icon weight to semibold. If semibold doesn’t provide enough visual change, use bold.

This is to ensure that selection is communicated through at least two properties, rather than just color. This requirement doesn't apply to default non-toggle buttons.

> **Figure:** Icons without a fill should be semibolded when selected *(Picture: Selected, semi-bold icon in a text editing app.)*

#### Container

The container provides increased contrast and hierarchy in places that need more visual separation from the background or other elements.

> **Figure:** The container provides visual separation from the background image *(Picture: Container separating a video call preview with actions you can take.)*

### Placement

Icon buttons are commonly used in other components, such as app bars and cards.

These buttons should be used for common, easily understandable actions.

Only use a few icon buttons at once.

> **Figure:** App bars often contain icon buttons *(Picture: App bar with icon buttons.)*

In dense layouts, group popular actions by placing many icon buttons next to each other in components like a toolbar or button group.

These components draw attention or add interaction between buttons.

> **Figure:** A toolbar is a collection of icon buttons and other components *(Picture: Toolbar with icon buttons and FAB.)*

### Behavior

#### Hover

On hover, the icon button displays a tooltip describing its action, rather than the name of the icon itself.

> **Video:** The tooltip label text should be clear and concise *(Picture: The text Add to favorites appears as a tooltip when the curser is placed on a heart shaped icon.)*

#### Selection

Toggle icon buttons allow a single choice to be selected or deselected, such as adding or removing something from favorites.

When placed in a button group, icon buttons change shape to help the selected button stand out.

[More on button groups](/m3/pages/button-groups/overview)

> **Do:** Use toggle icon buttons when the icon can be selected *(Picture: A star-shaped toggle icon button to add or remove a song from favorites.)*

> **Don't:** Don’t use toggle icon buttons for actions that don’t have a selected state, such as an icon button for an overflow menu *(Picture: A toggle icon button to open an overflow menu.)*

The icon should become filled to represent selection.

If a filled version of the icon doesn't exist, use semibold weight instead.

> **Video:** When making a selection, such as bookmarking or saving a video, the icon transitions from outlined (unselected) to filled (selected) *(Picture: An outlined-style bookmark icon in an unselected state changing to a filled-style selected state.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Understand meaning of the icon
- Navigate to and activate an icon button
- When applicable, a tooltip should be available to help describe the icon button's purpose

### Interaction & style

Ensure the icon has contrast of at least 3:1 with the surface or background.

> **Do:** Icon buttons should have a 3:1 contrast ratio with the surface or background *(Picture: Icon button with correct contrast ratio.)*

> **Don't:** Avoid using colors with contrast below 3:1 *(Picture: Icon button with insufficient contrast ratio.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| Tab | Focus lands on (non-disabled) icon button |
| Space or Enter | Activates the (non-disabled) icon button |

### Labeling elements

The accessibility label for icon buttons describes the action the button is executing, such as **Add to favorites**, **Bookmark**, or **Send message**.

> **Figure:** The icon button label describes the action, such as Add to favorites for the heart icon *(Picture: Icon button label and role.)*

### Layout & density

Groups of similar components can be nested together inside a component, or they can stand alone.

The target size of each icon button should be at least 48dp, even when nested.

> **Figure:** Icon buttons can be used within other components, such as an app bar *(Picture: Icon buttons with 48dp target sizes.)*

#### Avoid applying density by default

Don't apply density to icon buttons by default. This lowers their targets below the required 48x48 CSS pixels minimum size.

Provide density options that allow people to choose a higher density, such as selecting a denser layout or changing the theme. Controls for adjusting density must maintain a target size of at least 48x48 CSS pixels.

### Hover

On web, icon buttons should display a tooltip with an accessibility label.

> **Figure:** The tooltip label text should be clear and concise *(Picture: “Heart” icon with "Add to favorites" tooltip on hover.)*
