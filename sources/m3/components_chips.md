# Chips

slug: chips  |  updated: 2026-12-08T06:58:08.043Z

## Overview

- Use chips to allow user input or to filter information
- Two expressive variants: filter and input
- Four baseline variants: filter, input, assist, and suggestion
- Elevation configuration can be used to provide more visual separation

> **Figure:** Filter and input chips feature updated color and corner radii *(Picture: 2 expressive chip variants, filter and input, in 2 UIs.)*

### Availability & resources

### M3 Expressive update

The expressive update changed the shape and color of filter and input chips, and recommends migrating assist and suggestion chips to buttons. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**Note:** Expressive is known as vibrant in Compose code.

**Aug 2026**

Variants

- Updated **filter chips** and **input chips** with expressive styles
- People chips are fully rounded in selected and unselected states
- **Assist chips** and **suggestion chips** are recommended to become XS buttons, with square and outlined or elevated styling

Expressive styles:

- Unselected corner radii is 12dp
- Selected state is fully rounded
- For filter, assist, and suggestion: Icon color uses **on surface variant** instead of **primary**
- For assist and suggestion: Label text uses **on surface variant** instead of **on surface**

> **Figure:** Only **filter chips** and **input chips** are used in expressive *(Picture: Chart showing assist and suggestion chips becoming buttons. Input and filter chips gain expressive corners and color.)*

### Previous updates

#### Stroke color softened to improve hierarchy

**Aug 2024**

Updated stroke color from **outline** to **outline variant**.

> **Figure:** The stroke color was softened to improve visual hierarchy between chips and buttons *(Picture: A chip with a clear outline is now a chip with a subtle outline.)*

### Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with dynamic color
- Shape: Rounded rectangle
- Variants: Action chips have been separated into assist chips and suggestion chips. Choice chips are now a subset of filter chips.

> **Figure:** M2: Variants of chips are input, choice, filter, and action chips *(Picture: M2 chip variants.)*

> **Figure:** M3: Variants of chips updated to assist, filter, input, and suggestion chips *(Picture: M3 chip variants.)*

#### People chips

People chips are the smallest representation of a person that contains rich info and actions.

> **Figure:** People chips contain a person’s info and actions *(Picture: People chip with round avatar and fully rounded corners.)*

## Specs

### Variants

**Filter** chips and **input** chips have new colors and shapes in the expressive update. **Assist** and **suggestion chips** are no longer recommended, and should be replaced with extra-small buttons.

> **Figure:** Filter chip; Input chip *(Picture: 2 expressive chip variants: filter and input.)*

#### Baseline variants: Filter, suggestion, assist, & input chips

Baseline chips are still available to use, but don’t have the latest color update and corner shapes. [Jump to baseline chips specs](/m3/pages/chips/specs#0712b915-5d5b-4c1e-a023-ab28519003ad)

> **Figure:** Baseline chips don’t have a fully rounded selection state and lack expressive’s color update *(Picture: 4 baseline chip variants: assist, filter, input, and suggestion.)*

| **Variant** | **M3** | **M3 Expressive** |
| --- | --- | --- |
| Input chip | Available | Available |
| Filter chips | Available | Available |
| Assist chips | Available | Not recommended. Use XS button |
| Suggestion chips | Available | Not recommended. Use XS button |

### Configurations

#### Filter chip: elevated or outlined

> **Figure:** Outlined; Elevated *(Picture: Elevated configurations for an expressive filter chip, offering slight contrast between container and background.)*

#### Input chip: default or avatar

The avatar configuration rounds corners and adds a leading image. Use this configuration for people chips.

> **Figure:** Default; Avatar *(Picture: Unselected and selected states for an expressive input chip’s default and avatar configurations.)*

| **Category** | **Configuration** | **M3** | **M3 Expressive** |
| --- | --- | --- | --- |
| Style | Elevated, outlined | Available | Available |
| Input chip shape | Default, avatar | Available | Available |

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and values. [More on design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Chips (`md.comp.chips`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Layout | `container.height` | 32dp |
| Layout | `padding.vertical` | `md.sys.measurement.space75` = 6dp |
| Layout | `gap.horizontal` | `md.sys.measurement.space50` = 4dp |
| Layout | `filter.padding.leading` | `md.sys.measurement.space200` = 16dp |
| Layout | `filter.padding.trailing` | `md.sys.measurement.space200` = 16dp |
| Layout | `input.padding.leading` | `md.sys.measurement.space150` = 12dp |
| Layout | `input.padding.trailing` | `md.sys.measurement.space150` = 12dp |
| Layout | `input.with-avatar.padding.leading` | `md.sys.measurement.space50` = 4dp |
| Layout | `with-leading-icon.padding.leading` | `md.sys.measurement.space100` = 8dp |
| Layout | `with-trailing-icon.padding.trailing` | `md.sys.measurement.space100` = 8dp |
| Layout | `leading-icon.size` | 18dp |
| Layout | `trailing-icon.size` | 18dp |
| Layout | `avatar.shape` | `md.sys.shape.corner.full` = full |
| Layout | `avatar.size` | 24dp |
| Layout | `label-text.type` | `md.sys.typescale.label-large` = 14/20 500 tracking 0.1 |
| Enabled | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled | `filter.elevated.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled | `filter.elevated.unselected.container.color` | `md.sys.color.surface-container-low` |
| Enabled | `unselected.container.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled | `input.with-avatar.unselected.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled | `unselected.outline.color` | `md.sys.color.outline-variant` |
| Enabled | `unselected.outline.width` | 1dp |
| Enabled | `filter.elevated.unselected.outline.width` | 0dp |
| Enabled | `unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `unselected.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `unselected.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled | `selected.container.color` | `md.sys.color.secondary-container` |
| Enabled | `selected.outline.width` | 0dp |
| Enabled | `selected.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled | `selected.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `selected.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Enabled | `unselected.state-layer.color` | `md.sys.color.on-surface-variant` |
| Enabled | `selected.state-layer.color` | `md.sys.color.on-secondary-container` |
| Enabled | `state-layer.opacity` | 0 |
| Disabled | `unselected.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled | `unselected.disabled.outline.opacity` | 0.1 |
| Disabled | `selected.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled | `selected.disabled.container.opacity` | 0.1 |
| Disabled | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.label-text.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.trailing-icon.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.leading-icon.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.avatar.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `hovered.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Hovered | `filter.elevated.hovered.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.indicator.color` | `md.sys.color.secondary` |
| Focused | `focused.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused | `focused.indicator.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Pressed | `pressed.container.shape` | `md.sys.shape.corner.small` = 8dp |
| Pressed | `pressed.container.shape.motion` | `md.sys.motion.spring.fast.spatial` |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Dragged | `dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Dragged | `dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |

*18 deprecated tokens left out.*

### Anatomy

#### Filter & input chip

> **Figure:** Container; Label text; Trailing icon; Leading icon *(Picture: Expressive filter and input chip diagram numbering 4 elements.)*

### Color

#### Filter & input chip

> **Figure:** Chip color roles used for light and dark themes: Outline variant; On surface variant; Secondary container; On secondary container; Surface container low (optional for outline) *(Picture: Diagram for expressive filter and input chips numbering 5 color elements.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

#### Filter chip

> **Figure:** Selected and unselected filter chip states: Enabled; Disabled; Hovered; Focused; Pressed; Dragged *(Picture: 24 expressive filter chips showing combinations of elevated, non-elevated, selected, and non-selected styles, and 6 interaction states.)*

#### Input chip

> **Figure:** Selected and unselected input chip states: Enabled; Disabled; Hovered; Focused; Pressed; Dragged *(Picture: 33 expressive input chips illustrating combinations of styles, selection and non-selection, and 6 interaction states.)*

### Measurements

#### Filter chip measurements

> **Figure:** Filter chip padding and size measurements *(Picture: 3 expressive filter chips with measurements for leading, trailing, and no icon.)*

#### Input chip measurements

People chips are fully rounded in both selected and unselected states.

> **Figure:** Input chip padding and size measurements *(Picture: 2 expressive input chips with measurements: 1 with a trailing icon only; 1 with an avatar as a leading icon and a trailing icon.)*

#### Multi-action component

Filter and input chips can have multiple actions. Each action's tap target needs to be at least 48x48dp.

For a filter chip:

- Tapping the left target selects the chip
- Tapping the right target reveals more filter options in a menu

> **Figure:** Filter chip tap targets allow: Selection; Opening additional filter options *(Picture: Diagram showing left and right tap targets for a filter chip.)*

For an input chip:

- Tapping the left target selects the chip and prepares it to be edited or moved
- Tapping the right target, with a **Remove** icon, deletes the chip

> **Figure:** Input chip tap targets allow: Selection; Deleting the chip *(Picture: Diagram showing left and right tap targets for an input chip.)*

### Baseline chips

**Assist** and **suggestion** chips are only available in baseline. They’re no longer recommended in M3 Expressive; use extra-small [buttons](/m3/pages/common-buttons/overview) instead.

#### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and values.

#### Tokens: Chip - Assist (`md.comp.assist-chip`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `container.height` | 32dp |
| Enabled / Container | `flat.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `flat.outline.color` | `md.sys.color.outline-variant` |
| Enabled / Container | `flat.outline.width` | 1dp |
| Enabled / Container | `elevated.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `elevated.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `elevated.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.assist-chip.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `label-text.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `with-icon.icon.size` | 18dp |
| Enabled / Icon | `with-icon.icon.color` | `md.sys.color.primary` |
| Disabled / Container | `flat.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `flat.disabled.outline.opacity` | 0.12 |
| Disabled / Container | `elevated.disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled / Container | `elevated.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `elevated.disabled.container.opacity` | 0.12 |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Disabled / Icon | `with-icon.disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `with-icon.disabled.icon.opacity` | 0.38 |
| Hovered / Container | `elevated.hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `with-icon.hover.icon.color` | `md.sys.color.primary` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `flat.focus.outline.color` | `md.sys.color.on-surface` |
| Focused / Container | `elevated.focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `with-icon.focus.icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Container | `elevated.pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / Label text | `pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `with-icon.pressed.icon.color` | `md.sys.color.primary` |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Dragged / Label text | `dragged.label-text.color` | `md.sys.color.on-surface` |
| Dragged / State layer | `dragged.state-layer.color` | `md.sys.color.on-surface` |
| Dragged / State layer | `dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Dragged / Icon | `with-icon.dragged.icon.color` | `md.sys.color.primary` |

*1 deprecated token left out.*

#### Tokens: Chip - Filter (`md.comp.filter-chip`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `container.height` | 32dp |
| Enabled / Container | `flat.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `flat.unselected.outline.color` | `md.sys.color.outline-variant` |
| Enabled / Container | `flat.unselected.outline.width` | 1dp |
| Enabled / Container | `flat.selected.container.color` | `md.sys.color.secondary-container` |
| Enabled / Container | `flat.selected.outline.width` | 0dp |
| Enabled / Container | `elevated.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `elevated.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `elevated.unselected.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `elevated.selected.container.color` | `md.sys.color.secondary-container` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.filter-chip.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `selected.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `with-icon.icon.size` | 18dp |
| Enabled / Icon | `with-leading-icon.selected.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `with-leading-icon.unselected.leading-icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `with-trailing-icon.selected.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `with-trailing-icon.unselected.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Disabled / Container | `flat.disabled.unselected.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `flat.disabled.unselected.outline.opacity` | 0.12 |
| Disabled / Container | `flat.disabled.selected.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `flat.disabled.selected.container.opacity` | 0.12 |
| Disabled / Container | `elevated.disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled / Container | `elevated.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `elevated.disabled.container.opacity` | 0.12 |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Disabled / Icon | `with-leading-icon.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `with-leading-icon.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Icon | `with-trailing-icon.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `with-trailing-icon.disabled.trailing-icon.opacity` | 0.38 |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `flat.unselected.focus.outline.color` | `md.sys.color.on-surface-variant` |
| Focused / Container | `elevated.focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / Container | `flat.selected.focus.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focused / Container | `flat.unselected.focus.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focused / Label text | `unselected.focus.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Label text | `selected.focus.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `unselected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `selected.focus.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `with-leading-icon.unselected.focus.leading-icon.color` | `md.sys.color.primary` |
| Focused / Icon | `with-trailing-icon.unselected.focus.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Icon | `with-leading-icon.selected.focus.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Focused / Icon | `with-trailing-icon.selected.focus.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Hovered / Container | `elevated.hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / Container | `flat.selected.hover.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Hovered / Container | `flat.unselected.hover.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Hovered / Label text | `unselected.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Label text | `selected.hover.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `unselected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `selected.hover.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `with-trailing-icon.selected.hover.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Hovered / Icon | `with-leading-icon.selected.hover.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Hovered / Icon | `with-trailing-icon.unselected.hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Icon | `with-leading-icon.unselected.hover.leading-icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Container | `elevated.pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / Container | `flat.selected.pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed (ripple) / Container | `flat.unselected.pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed (ripple) / Label text | `unselected.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Label text | `selected.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `with-leading-icon.unselected.pressed.leading-icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Icon | `with-trailing-icon.unselected.pressed.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Icon | `with-leading-icon.selected.pressed.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / Icon | `with-trailing-icon.selected.pressed.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Dragged / Label text | `unselected.dragged.label-text.color` | `md.sys.color.on-surface-variant` |
| Dragged / Label text | `selected.dragged.label-text.color` | `md.sys.color.on-secondary-container` |
| Dragged / State layer | `unselected.dragged.state-layer.color` | `md.sys.color.on-surface-variant` |
| Dragged / State layer | `unselected.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Dragged / State layer | `selected.dragged.state-layer.color` | `md.sys.color.on-secondary-container` |
| Dragged / State layer | `selected.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Dragged / Icon | `with-leading-icon.unselected.dragged.leading-icon.color` | `md.sys.color.primary` |
| Dragged / Icon | `with-trailing-icon.unselected.dragged.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Dragged / Icon | `with-leading-icon.selected.dragged.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Dragged / Icon | `with-trailing-icon.selected.dragged.trailing-icon.color` | `md.sys.color.on-secondary-container` |

*16 deprecated tokens left out.*

#### Tokens: Chip - Input (`md.comp.input-chip`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Avatar | `with-avatar.avatar.size` | 24dp |
| Enabled / Avatar | `with-avatar.avatar.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `container.height` | 32dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `unselected.outline.color` | `md.sys.color.outline-variant` |
| Enabled / Container | `unselected.outline.width` | 1dp |
| Enabled / Container | `selected.container.color` | `md.sys.color.secondary-container` |
| Enabled / Container | `selected.outline.width` | 0dp |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.input-chip.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `selected.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled / Label text | `unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `with-leading-icon.leading-icon.size` | 18dp |
| Enabled / Leading icon | `with-leading-icon.selected.leading-icon.color` | `md.sys.color.primary` |
| Enabled / Leading icon | `with-leading-icon.unselected.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `with-trailing-icon.trailing-icon.size` | 18dp |
| Enabled / Trailing icon | `with-trailing-icon.selected.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Trailing icon | `with-trailing-icon.unselected.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Disabled / Container | `disabled.unselected.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `disabled.unselected.outline.opacity` | 0.12 |
| Disabled / Container | `disabled.selected.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `disabled.selected.container.opacity` | 0.12 |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `with-leading-icon.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `with-leading-icon.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `with-trailing-icon.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `with-trailing-icon.disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Avatar | `with-avatar.disabled.avatar.opacity` | 0.38 |
| Hovered / Label text | `unselected.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Label text | `selected.hover.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `unselected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `selected.hover.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Leading icon | `with-leading-icon.unselected.hover.leading-icon.color` | `md.sys.color.primary` |
| Hovered / Leading icon | `with-leading-icon.selected.hover.leading-icon.color` | `md.sys.color.primary` |
| Hovered / Trailing icon | `with-trailing-icon.unselected.hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `with-trailing-icon.selected.hover.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `unselected.focus.outline.color` | `md.sys.color.on-surface-variant` |
| Focused / Label text | `unselected.focus.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Label text | `selected.focus.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `unselected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `selected.focus.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Leading icon | `with-leading-icon.unselected.focus.leading-icon.color` | `md.sys.color.primary` |
| Focused / Leading icon | `with-leading-icon.selected.focus.leading-icon.color` | `md.sys.color.primary` |
| Focused / Trailing icon | `with-trailing-icon.unselected.focus.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `with-trailing-icon.selected.focus.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / Label text | `unselected.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Label text | `selected.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Leading icon | `with-leading-icon.unselected.pressed.leading-icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Leading icon | `with-leading-icon.selected.pressed.leading-icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Trailing icon | `with-trailing-icon.unselected.pressed.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Trailing icon | `with-trailing-icon.selected.pressed.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Dragged / Label text | `unselected.dragged.label-text.color` | `md.sys.color.on-surface-variant` |
| Dragged / Label text | `selected.dragged.label-text.color` | `md.sys.color.on-secondary-container` |
| Dragged / State layer | `unselected.dragged.state-layer.color` | `md.sys.color.on-surface-variant` |
| Dragged / State layer | `unselected.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Dragged / State layer | `selected.dragged.state-layer.color` | `md.sys.color.on-secondary-container` |
| Dragged / State layer | `selected.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Dragged / Trailing icon | `with-trailing-icon.unselected.dragged.trailing-icon.color` | `md.sys.color.primary` |
| Dragged / Trailing icon | `with-trailing-icon.selected.dragged.trailing-icon.color` | `md.sys.color.primary` |
| Dragged / Leading icon | `with-leading-icon.unselected.dragged.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Dragged / Leading icon | `with-leading-icon.selected.dragged.leading-icon.color` | `md.sys.color.on-secondary-container` |

*28 deprecated tokens left out.*

#### Tokens: Chip - Suggestion (`md.comp.suggestion-chip`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `container.height` | 32dp |
| Enabled / Container | `flat.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `flat.outline.color` | `md.sys.color.outline-variant` |
| Enabled / Container | `flat.outline.width` | 1dp |
| Enabled / Container | `elevated.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `elevated.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `elevated.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Icon | `with-leading-icon.leading-icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `with-leading-icon.leading-icon.size` | 18dp |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.suggestion-chip.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `label-text.color` | `md.sys.color.on-surface-variant` |
| Disabled / Container | `flat.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `flat.disabled.outline.opacity` | 0.12 |
| Disabled / Container | `elevated.disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled / Container | `elevated.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `elevated.disabled.container.opacity` | 0.12 |
| Disabled / Icon | `with-leading-icon.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `with-leading-icon.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Hovered / Container | `elevated.hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / Icon | `with-leading-icon.hover.leading-icon.color` | `md.sys.color.primary` |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `flat.focus.outline.color` | `md.sys.color.on-surface-variant` |
| Focused / Container | `elevated.focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / Icon | `with-leading-icon.focus.leading-icon.color` | `md.sys.color.primary` |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Container | `elevated.pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / Icon | `with-leading-icon.pressed.leading-icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Label text | `pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Dragged / Icon | `with-leading-icon.dragged.leading-icon.color` | `md.sys.color.primary` |
| Dragged / Label text | `dragged.label-text.color` | `md.sys.color.on-surface-variant` |
| Dragged / State layer | `dragged.state-layer.color` | `md.sys.color.on-surface-variant` |
| Dragged / State layer | `dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |

*1 deprecated token left out.*

#### Configurations

##### Elevated or outlined

> **Figure:** Assist, filter, and suggestion chip outlined; Assist, filter, and suggestion chip elevated *(Picture: Elevated configurations for baseline filter chip variants, offering slight contrast between container and background.)*

##### Input chip: default or avatar

> **Figure:** Default; Avatar *(Picture: Unselected and selected states for baseline input chips’ default and avatar configurations.)*

#### Anatomy

##### Suggestion & assist chips

Suggestion and assist chips have the same anatomy in expressive and baseline.

> **Figure:** Container; Label text; Leading icon *(Picture: Baseline assist and suggestion chip diagram numbering 3 elements.)*

#### Color

##### Filter chip

> **Figure:** Suggestion chip color roles used for light and dark themes: Surface container low (optional for outline); On surface variant; On surface; Outline variant; On secondary container; Secondary container *(Picture: Baseline filter chip diagram numbering 6 color elements.)*

##### Input chip

> **Figure:** Suggestion chip color roles used for light and dark themes: Primary; On surface variant; Outline variant; On secondary container; Primary; Secondary container; Surface container low (optional for outline) *(Picture: Baseline input chip diagram numbering 7 color elements.)*

##### Assist chip

> **Figure:** Assist chip color roles used for light and dark themes: Surface container low (optional for outline); On surface; Outline variant; Primary *(Picture: Baseline assist chip diagram numbering 4 color elements.)*

##### Suggestion chip

> **Figure:** Suggestion chip color roles used for light and dark themes: Outline variant; Surface container low (optional for outline); On surface variant *(Picture: Baseline suggestion chip diagram numbering 3 color elements.)*

#### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

##### Assist chip

> **Figure:** Regular and elevated assist chip states: Enabled; Disabled; Hovered; Focused; Pressed; Dragged *(Picture: 36 baseline assist chips illustrating combinations of styles, selection and non-selection, and 6 interaction states.)*

##### Suggestion chip

> **Figure:** Regular and elevated suggestion chip states: Enabled; Disabled; Hovered; Focused; Pressed; Dragged *(Picture: 24 baseline suggestion chips illustrating combinations of styles across 6 interaction states.)*

[State specs are in the token module above](/m3/pages/chips/specs#0712b915-5d5b-4c1e-a023-ab28519003ad)

#### Measurements

##### Filter chip

> **Figure:** Filter chip padding and size measurements *(Picture: Baseline filter chip measurements, including leading, trailing, and both leading and trailing icons.)*

| **Attribute** | **Baseline** | **M3 Expressive** |
| --- | --- | --- |
| Padding between elements | 8dp | 4dp |
| Left/right padding with icon | 8dp | 4dp |
| Corner radius | 8dp | 12dp |

##### Input chip

> **Figure:** Input chip padding and size measurements *(Picture: Baseline input chip, in both default and avatar configurations.)*

| **Attribute** | **Baseline** | **M3 Expressive** |
| --- | --- | --- |
| Right padding for avatar | 8dp | 4dp |
| Space between elements | 8dp | 4dp |
| Corner radius | 8dp (people chips fully rounded) | 12dp |

##### Assist chip

> **Figure:** Assist chip padding and size measurements *(Picture: 3 baseline assist chips with measurements shown for variants with and without a leading icon.)*

| **Attribute** | **Value** |
| --- | --- |
| Height | 32dp |
| Shape | 8dp corner radius |
| Icon size | 18dp |
| Vertical label text alignment | Center-aligned |
| Horizontal label text alignment | Start-aligned |
| Left/right padding | 16dp |
| Left/right padding with icon | 8dp |
| Padding between elements | 8dp |

##### Suggestion chip

> **Figure:** Suggestion chip padding and size measurements *(Picture: 2 baseline suggestion chips with measurements shown for variants with and without a leading icon.)*

| **Attribute** | **Value** |
| --- | --- |
| Container height | 32dp |
| Container shape | 8dp corner radius |
| Icon size | 18dp |
| Vertical label text alignment | Center-aligned |
| Horizontal label text alignment | Start-aligned |
| Left/right padding without icon | 16dp |
| Left/right padding with icon | 8dp |
| Padding between elements | 8dp |

## Guidelines

> **Figure:** There are two expressive variants of chips: filter and input *(Picture: A UI using expressive filter chips to sort restaurants and an email compose UI using expressive input chips for a recipient.)*

### Usage

Chips help people enter information, make selections, or filter content. Use them to help people accomplish their current task faster and easier.

Use buttons for primary choices, like starting or ending tasks. Use chips for secondary choices, like refining results or offering additional options.

> **Figure:** Chips can help narrow down results *(Picture: 4 filter chips filtering notes by personal, work, health, and learning.)*

#### Choosing a chip

Choose a chip based on its purpose and author:

- For actions, use an assist chip
- To filter results, use a filter chip
- For content generated by a product, use a suggestion chip
- For content generated by a person, use an input chip

> **Figure:** There are two expressive chip variants: Use filter chips to narrow down results; Use input chips for options generated by a person *(Picture: 2 expressive chip variants: filter and input.)*

#### Filter chips

Filter chips use tags or descriptive words to filter content. They can be a good alternative to button groups, multi-select button groups, or checkboxes when viewing a list or search results.

A leading checkmark icon can be added to the starting edge of the chip to clarify selection.

Write filter chips with nouns that describe the category to **include** in the results. Avoid negative phrases like **Exclude images**.

> **Figure:** Filter chips rely on tags or descriptive words to filter content *(Picture: 4 filter chips labeled “Docs,” “Slides,” “Sheets,” and “Images” with “Slides” and “Sheets” selected.)*

Tap a chip to select it. Multiple chips can be selected or unselected.

> **Figure:** An checkmark can be added to indicate when a filter chip is selected *(Picture: 6 filter chips representing apartment amenities in a real estate app. 3 selected chips include checkmarks.)*

> **Figure:** Filter chip suggestions can dynamically change as a person starts to select filters *(Picture: 2 amenities chips and 2 neighborhoods are selected, with chips produced based on previous selections.)*

Avoid mixing chip set behaviors. All chip sets on a page should be either single-select or multi-select.

> **Video:** Filter chips can be set so that selecting a single chip automatically deselects all other chips in the set *(Picture: 4 filter chips labeled “Extra soft,” “Soft,” “Medium,” and “Hard.” First, the “Extra soft” chip is selected, then it deselects as the “Medium” chip is selected.)*

When combined with a menu, the filter chip opens a list of a limited set of selectable options.

Note: Full support for Wiz, with a clear button affordance, is in progress.

> **Caution:** In compact windows, make sure the whole chip opens the menu. Otherwise, the target area is likely too small to be accessible. *(Picture: In a trail selector mobile app, a person selects the whole chip to change the menu selection from Walking to Cycling.)*

Filter chips can be used with other components, such as search fields and sheets.

> **Figure:** Filter chips can be shown underneath a search field *(Picture: 4 filter chips below a search field.)*

> **Figure:** Use a side sheet to organize many filter chips *(Picture: Filter chips used as tags in a side sheet on a file application.)*

Filter chips should be used to present multiple options.

> **Don't:** Avoid using filter chips to present only a single option *(Picture: Single filter chip option of “Apartment” beneath the header “Category.”)*

#### Input chips

Input chips are usually paired with text fields or search. Text input by a user should be converted into input chips.

> **Figure:** Input chips transform text based on a person’s input *(Picture: Contacts as 2 input chips in a draft event invite.)*

Input chips should be editable when selected.

> **Video:** Input chips converted from email addresses are editable *(Picture: Input chip transformed into a contact in the “To” field of an email draft.)*

> **Video:** Using the **Backspace** key with the cursor before a chip selects the entire chip. The chip can then be deleted when the user taps the **Backspace** key again. *(Picture: Animation showing selection of chip with Backspace key.)*

A single field can contain multiple input chips. These chips can be reordered or moved into other fields. This makes it easy to add, rearrange, and remove contacts.

> **Figure:** Multiple input chips can go into one field *(Picture: 2 input chips in the “To” field of an email draft.)*

> **Figure:** Input chips can be moved from one field to another *(Picture: 1 input chip moved from the “To” field to the “CC” field of an email draft.)*

Input chips can expand to show more information or options. A container transform transition pattern is used to reveal additional content.

> **Video:** Input chips can expand to display contact information *(Picture: Contact input chip expands to show multiple email addresses for that contact.)*

Input chips can work as custom filter chips.

> **Figure:** Input chips can be a more flexible way to filter search results, compared to filter chips *(Picture: Input chips for “Bread,” “Lettuce,” and “Cheese” are used to filter.)*

#### Chips vs. buttons in expressive

For expressive, replace all assist and suggestion chips with XS buttons. They have a single action, which is easily replaced by a button. [More information on baseline](/m3/pages/chips/guidelines#8d453d50-8d8e-43aa-9ae3-87ed134d2e64)

Input and filter chips should still be used in expressive. They are both [multi-action](/m3/pages/chips/specs#4e6e7711-0aa3-449e-8196-4bca8793c4d4), with functionality that can’t be replaced by buttons.

> **Figure:** Replace single-action chips with XS buttons *(Picture: Assist and suggestion chips becomes XS buttons.)*

#### Trailing icon

On input chips, the trailing icon is required and must be used to remove the chip.

On filter chips, it's optional, and can be used either to open a menu or remove the chip.

Trailing icons must have a 48x48dp target that doesn't interfere with the chip's primary action (select, edit, drag).

The minimum width for multi-action chips is 88dp. This allows the two touch targets to remain accessible while providing adequate spacing for other chips.

> **Figure:** Interaction targets for actions like **Edit** or **Close** have a size of 48x48dp. This can be comfortably achieved by setting the minimum container width to 88dp. *(Picture: A chip with 88dp min width has 2 touch targets of 48x48dp.)*

#### Leading icon or image (optional)

Chips can contain a leading icon, logo, or circular image. Leading circular images are larger than leading icons, at 24dp rather than 18dp. Use a system icon to help identify a chip's category.

> **Figure:** Chips can contain a logo, icon, or circular image *(Picture: 2 input chips, one with a leading circular avatar and the other with a leading icon.)*

#### Shadows & elevation

Chip containers can use an elevated configuration if placed on top of an image or dynamic background.

If placed directly on the page, use the outlined configuration instead.

> **Figure:** When on complicated backgrounds, chip containers can be elevated *(Picture: 3 elevated filter chips above image of tents.)*

> **Don't:** Chips shouldn't be elevated when placed directly on the page *(Picture: 4 elevated chips above blank background.)*

> **Don't:** Avoid using elevation to indicate a chip's pressed state. Instead, use the visual ripple effect. *(Picture: Elevated chip in pressed state.)*

#### Label text

Keep labels short. Since chips often scroll horizontally, labels should be 20 characters or fewer to avoid fatigue.

Skip conventional grammar rules, such as articles (find “the” fastest route), to save space.

> **Do:** Keep chip labels short *(Picture: Filter chip in maps app labeled “Fastest route.”)*

> **Don't:** Avoid chip labels longer than 20 characters *(Picture: Filter chip in maps app labeled “Find the fastest route.”)*

### Placement

Keep an 8dp gap between chips, and maintain 48x48dp target sizes.

> **Figure:** Margin between chips; Margin between each line *(Picture: Diagram of margins between a set of chips.)*

Chips should be used in a set. If space is tight, the set can scroll horizontally, otherwise chips should overflow to the next line. Chips should truncate when the full label can't fit on screen.

Chips can be integrated with other components, like input chips in a text or search field.

> **Figure:** Input chip sets can wrap to a new row if all chips need to be visible *(Picture: 4 input chips wrapping to 2 rows.)*

> **Figure:** Input chip sets can scroll horizontally *(Picture: 3 input chips horizontally scrolling.)*

> **Video:** Overflowed chips in a text field should follow the same behavior as regular text. An unfocused text field with overflowed content should display the beginning of the input. Tapping the field snaps the user to the end of the input with the cursor and keyboard active. *(Picture: Animation of overflowed chips in a text field.)*

#### RTL languages

The trailing icon is always aligned to the end side of the container. It’s placed:

- On the right for left-to-right (LTR) languages, such as English
- On the left for right-to-left (RTL) languages, such as Farsi

> **Figure:** Place the trailing icon on the left for a RTL language like Farsi *(Picture: UI in Farsi with right-aligned text and trailing icons on left.)*

### Assist chips (baseline)

Assist chips represent smart or automated actions that can span multiple apps, such as opening a calendar event from the home screen. Assist chips function as though the person asked an assistant to complete the action. They should appear dynamically and contextually in a UI.

In expressive, replace assist chips with XS buttons. As they are single-action, they can’t be toggled, and have no selection state.

> **Figure:** The text in most assist chips begins with a short verb, like **Get** or **Add** *(Picture: 2 assist chips labeled “Add to my itinerary” and “12 mins from hotel” on map screen about Los Cantantes.)*

> **Figure:** An assist chip can surface supplemental information like a calendar event, as well as provide contextual actions *(Picture: 2 assist chips labeled “Event location” and “Chat” on phone lock screen.)*

> **Figure:** During an interaction, assist chips can transform into modals, transition into full-screen views of new content, or readjust to display more results inline *(Picture: Assist chip transformed into time picker with radio buttons.)*

Assist chips can trigger an action or show progress and confirmation.

Write assist chips like buttons: start with a verb. Adjust text dynamically if the state changes, like **Save** to **Saved**.

> **Video:** Tapping an assist chip triggers a contextual action *(Picture: Assist chip to “share with Ping” generates means to share over chat, email, and video.)*

> **Video:** Assist chips can show progress and confirmation feedback *(Picture: Assist chip showing confirmation upon selection.)*

Assist chips are displayed after primary content, such as below a card or persistently at the bottom of a screen.

> **Figure:** Assist chips should be shown underneath primary content *(Picture: 3 assist chips labeled “Turn on lights,” “Set alarm,” and "Close blinds" on "Welcome home" screen.)*

### Suggestion chips (baseline)

Suggestion chips help narrow a person’s intent by presenting dynamically-generated suggestions, such as possible responses or search filters.

Write suggestion chips as nouns or short phrases, depending on context. Avoid exceeding 20 characters when possible.

In expressive, replace suggestion chips with XS buttons. As they are single-action, they can’t be toggled, and have no selection state.

> **Figure:** The text labels within suggestion chips are most often nouns or short phrases *(Picture: 3 suggestion chips offering ID options in a photo-recognition app.)*

> **Figure:** Suggestion chips can offer quick-reply options in a chat or email app *(Picture: 3 suggestion chips with automated reply options in a chat app.)*

> **Figure:** A suggestion chip can help the user start a search *(Picture: 2 visible suggestion chips with search options “What song is this?” and “What are the lyrics?”)*

## Accessibility

### Use cases

People should be able to do the following with assistive technology:

- Use a chip to perform an action
- Navigate to a chip
- Activate a chip

### Interaction & style

The chip label needs at least 3:1 contrast with the background.

> **Figure:** High contrast helps differentiate chips clustered together *(Picture: UI with chip label that passes 3:1 contrast.)*

#### Reflow methods

When there are too many chips to fit on one row, provide a way to display them all at once and avoid scrolling.

**Reflow method:** Use a button as a leading element to reflow the horizontal set. This should shift down the content below and make room for all chips to show.

> **Video:** The **Show all** button is used to reflow the set, displaying all chips at once and pushing down the content below *(Picture: Selecting a filter chip pushes chips previously reachable only by scroll below, making them all visible.)*

**Menu method:** Create a leading button to preview all chip categories in a menu. Use this option to avoid shifting the position of the content below.

> **Video:** The **Show all** leading button shows a menu of chip options, keeping the place of content below *(Picture: Selecting a filter button produces a menu displaying all previously hidden categories.)*

#### Avoid applying density by default

Don't apply density to chips by default — this lowers their targets below the standard 48x48 CSS pixels. Instead, provide a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure that this density setting can be easily reverted when it's active, keep all the targets to change it at minimum 48x48 CSS pixels each.

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Moves focus to an enabled chip or chip set |
| **Space** or **Enter** | Activates, selects, or deselects the focused chip |
| **Backspace** or **Delete** | Removes currently focused input chip |
| **Arrows** | Moves focus between chips |

### Labeling elements

The accessibility label for a chip is the chip's label text. Additional actions, like **Remove**, are labeled separately.

Chips should use a **Button** role, with the exception of single-select chips, which should use a **Radio button** role.

> **Figure:** The role for single-select chips is **Radio button** *(Picture: Accessibility label for a chip is the same as the label text: “Hard.”)*

#### Selection

**Space** or **Enter** toggles selection on the focused chip.

- Single-select chip sets: Only one chip can be selected at a time. Selecting another chip from the set deselects the current one.
- Multi-select chip sets: Multiple chips can be selected at once from the group. They must be focused, and selected, one at a time.

> **Figure:** While multiple chips can be selected, only one can be in focus *(Picture: A multi-select chip for “Slides” has an accessibility label of “Slides” and role of “Button.”)*

#### Input chip remove action

There are two ways to remove an input chip:

- Focus and select the trailing close chip.
- Press the **Delete** key to remove the entire chip.

> **Figure:** Focus and select the trailing close icon as a second way to delete input chips *(Picture: A focused remove action within a chip.)*

#### Showing chip interactivity

Material requires that chips use a secondary indicator to show that they are interactive in context, allowing users with low vision and cognitive disabilities to see them.

Use one of the following methods:

- Add a label before the chip group suggesting interaction, such as **Select type**

> **Figure:** Labels introducing a chip group can indicate that they are selectable *(Picture: Label saying “Select type” above a series of chips, with “Extra soft” selected.)*

- Provide interactive page context, such as **Filter results**, indicating chips can be selected to narrow results

> **Figure:** Page context can indicate how search results will be narrowed by selecting chips *(Picture: Page context saying “Filter results” above chips listing different categories.)*

- Use the **outline** color role, instead of **outline variant**, to ensure a minimum 3:1 contrast
- Include an interactive chip label, such as **Turn on lights**, or leading icon

> **Figure:** Chips can show they are interactive with a darker outline color stroke *(Picture: Chips using darker outline to enhance contrast.)*

> **Figure:** Chips can also use a leading icon or label to show interactivity *(Picture: A chip labeled “Turn on lights” with a leading icon related to lights.)*
