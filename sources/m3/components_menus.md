# Menus

slug: menus  |  updated: 2026-11-23T18:36:53.462Z

## Overview

- Use a **menu** to show a temporary set of actions. To show actions on screen at all times, use a **toolbar** instead
- Menus can open from many components, including icon buttons, split buttons, and text fields
- **Context menus** provide actions for a specific element, like an image or highlighted text, and usually open with a secondary click

> **Figure:** Vertical menus can include vibrant colors, gaps, dividers, and submenus to organize a list of choices *(Picture: 1 vertical menu with vibrant colors opens from a split button, and 1 vertical menu with a submenu.)*

### Availability & resources

### M3 Expressive update

**November 2025**

**Vertical menus** were introduced with new shapes, color styles, selection states, and refined submenu motion. Gaps can be used for a more flexible layout on Android. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants:

- Added **vertical menus**, recommended for new designs
- Baseline **menu** is still available

Color styles:

- Standard
- Vibrant

> **Figure:** Vibrant colors help selected menu items stand out *(Picture: A vertical menu using shape and vibrant color to show a selected state.)*

### Differences from M2

- **Color**: New color mappings and compatibility with dynamic color
- **Variants**: Dropdown menu and exposed dropdown menu are now both referred to as menu, since they differ only in the element which opens the menu surface

> **Figure:** M2: Former menu colors don’t contrast with the background *(Picture: Menu with gray color.)*

> **Figure:** M3: Menus feature new color mappings and dynamic color *(Picture: Menu with purple background and outline.)*

## Specs

### Variants

#### Vertical menus

Use vertical menus for a more expressive look and feel, including rounded corners, standard and vibrant color styles, more selection states, and submenu motion.

> **Figure:** Vertical menu with gap; Vertical menu with divider *(Picture: 2 vertical menus use shape and color to indicate selected state.)*

#### Baseline variant

In M3 Expressive, baseline menu is still available to use, but doesn’t have the latest shapes, color styles, selection states, and motion. [See baseline menu specs](/m3/pages/menus/specs#a80df2f9-8610-4ce0-b3a3-b9ee749d5c98)

> **Figure:** A baseline **menu** has square corners, as compared to a **vertical menu’s** round corners and expressive styling *(Picture: A baseline menu variant with square corners and standard colors.)*

| **Variant** | **M3** | **M3 Expressive** |
| --- | --- | --- |
| Vertical menus | -- | Available |
| Menu (baseline) | Available | Available |

### Configurations

#### Vertical menus layout

> **Figure:** Standard; Grouped *(Picture: 2 menus: 1 standard, and 1 with a gap, creating groups.)*

| **Category** | **Configuration** | **M3** | **M3 Expressiv****e** |
| --- | --- | --- | --- |
| Color | Standard | Available | Available |
| Color | Vibrant | -- | Available |
| Layout | Standard | Available | Available |
| Layout | Grouped | -- | Available |

### Tokens & specs

Browse the component elements, attributes, tokens, and their values. [Learn about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Menus - Common (`md.comp.menus`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Typography | `menu-item.label-text.font` | `md.sys.typescale.label-large.font` |
| Typography | `menu-item.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Typography | `menu-item.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Typography | `menu-item.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Typography | `menu-item.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Typography | `menu-item.supporting-text.font` | `md.sys.typescale.body-small.font` |
| Typography | `menu-item.supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Typography | `menu-item.supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Typography | `menu-item.supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Typography | `menu-item.supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Typography | `menu-item.trailing-supporting-text.font` | `md.sys.typescale.label-large.font` |
| Typography | `menu-item.trailing-supporting-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Typography | `menu-item.trailing-supporting-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Typography | `menu-item.trailing-supporting-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Typography | `menu-item.trailing-supporting-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Shape / Horizontal, Default | `horizontal.container.shape` | `md.sys.shape.corner.full` = full |
| Shape / Selected | `menu-item.selected.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape / Horizontal, Default | `horizontal.menu-item.hovered.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape / Horizontal, Default | `horizontal.menu-item.focused.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape / Horizontal, Default | `horizontal.menu-item.pressed.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape / Default | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape / Horizontal, Selected | `horizontal.menu-item.selected.hovered.shape` | `md.sys.shape.corner.full` = full |
| Shape / Horizontal icon-only, selected | `horizontal.icon-only.menu-item.selected.shape` | `md.sys.shape.corner.full` = full |
| Shape / Default | `active.container.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape / Horizontal, Selected | `horizontal.menu-item.selected.focused.shape` | `md.sys.shape.corner.full` = full |
| Shape / Default | `inactive.container.shape` | `md.sys.shape.corner.small` = 8dp |
| Shape / Horizontal, Selected | `horizontal.menu-item.selected.pressed.shape` | `md.sys.shape.corner.full` = full |
| Shape / Default | `group.shape` | `md.sys.shape.corner.small` = 8dp |
| Shape / Default | `menu-item.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Shape / Default | `menu-item.first-child.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape / Default | `menu-item.first-child.inner-corner.corner-size` | `md.sys.shape.corner.extra-small` = 4dp |
| Shape / Default | `menu-item.last-child.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape / Default | `menu-item.last-child.inner-corner.corner-size` | `md.sys.shape.corner.extra-small` = 4dp |
| Layout / Horizontal icon-only | `horizontal.icon-only.menu-item.leading-space` | `md.sys.measurement.space200` = 16dp |
| Layout / Horizontal icon-only | `horizontal.icon-only.menu-item.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Layout / Horizontal icon-only | `horizontal.icon-only.menu-item.top-space` | `md.sys.measurement.space200` = 16dp |
| Layout / Horizontal icon-only | `horizontal.icon-only.menu-item.bottom-space` | `md.sys.measurement.space200` = 16dp |
| Layout / Horizontal icon-only | `horizontal.icon-only.gap` | `md.sys.measurement.space50` = 4dp |
| Layout / Horizontal | `horizontal.container.top-space` | `md.sys.measurement.space100` = 8dp |
| Layout / Horizontal | `horizontal.container.bottom-space` | `md.sys.measurement.space100` = 8dp |
| Layout / Horizontal | `horizontal.menu-item.leading-space` | `md.sys.measurement.space150` = 12dp |
| Layout / Horizontal | `horizontal.menu-item.trailing-space` | `md.sys.measurement.space150` = 12dp |
| Layout / Horizontal | `horizontal.menu-item.between-space` | `md.sys.measurement.space150` = 12dp |
| Layout / Horizontal | `horizontal.menu-item.top-space` | `md.sys.measurement.space75` = 6dp |
| Layout / Horizontal | `horizontal.menu-item.bottom-space` | `md.sys.measurement.space75` = 6dp |
| Layout / Default | `gap` | `md.sys.measurement.space25` = 2dp |
| Layout / Default | `group.padding` | `md.sys.measurement.space25` = 2dp |
| Layout / Default | `container.elevation` | `md.sys.elevation.level2` = 3dp |
| Layout / Default | `menu-item.height` | 44dp |
| Layout / Default | `menu-item.top-space` | `md.sys.measurement.space100` = 8dp |
| Layout / Default | `menu-item.bottom-space` | `md.sys.measurement.space100` = 8dp |
| Layout / Default | `menu-item.leading-space` | `md.sys.measurement.space200` = 16dp |
| Layout / Default | `menu-item.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Layout / Default | `menu-item.between-space` | `md.sys.measurement.space150` = 12dp |
| Layout / Default | `menu-item.leading-icon.size` | 20dp |
| Layout / Default | `menu-item.trailing-icon.size` | 20dp |
| Focus ring | `menu-item.focus.indicator.color` | `md.sys.color.secondary` |
| Focus ring | `menu-item.focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focus ring | `menu-item.focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |

#### Tokens: Menus - Color - Vibrant (`md.comp.menus.vibrant`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.tertiary-container` |
| Enabled | `menu-item.color` | `md.sys.color.tertiary-container` |
| Enabled | `section-label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `menu-item.label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `menu-item.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `menu-item.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `menu-item.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `menu-item.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Enabled | `icon-button.container.color` | `md.sys.color.tertiary-container` |
| Enabled | `icon-button.icon.color` | `md.sys.color.on-tertiary-container` |
| Disabled | `menu-item.disabled.label-text.color` | `md.sys.color.on-tertiary-container` |
| Disabled | `menu-item.disabled.label-text.opacity` | 0.38 |
| Disabled | `menu-item.disabled.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Disabled | `menu-item.disabled.supporting-text.opacity` | 0.38 |
| Disabled | `menu-item.disabled.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Disabled | `menu-item.disabled.trailing-supporting-text.opacity` | 0.38 |
| Disabled | `menu-item.disabled.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Disabled | `menu-item.disabled.leading-icon.opacity` | 0.38 |
| Disabled | `menu-item.disabled.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Disabled | `menu-item.disabled.trailing-icon.opacity` | 0.38 |
| Disabled | `icon-button.disabled.icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `menu-item.hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `menu-item.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `menu-item.hovered.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `menu-item.hovered.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `menu-item.hovered.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered | `menu-item.hovered.leading-icon.color` | `md.sys.color.tertiary` |
| Hovered | `menu-item.hovered.trailing-icon.color` | `md.sys.color.tertiary` |
| Hovered | `icon-button.hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused | `menu-item.focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused | `menu-item.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `menu-item.focused.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused | `menu-item.focused.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Focused | `menu-item.focused.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Focused | `menu-item.focused.leading-icon.color` | `md.sys.color.tertiary` |
| Focused | `menu-item.focused.trailing-icon.color` | `md.sys.color.tertiary` |
| Focused | `icon-button.focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `menu-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `menu-item.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `menu-item.pressed.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `menu-item.pressed.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `menu-item.pressed.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed | `menu-item.pressed.leading-icon.color` | `md.sys.color.tertiary` |
| Pressed | `menu-item.pressed.trailing-icon.color` | `md.sys.color.tertiary` |
| Pressed | `icon-button.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Active | `menu-item.active.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Active | `menu-item.active.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Enabled, Selected | `menu-item.selected.container.color` | `md.sys.color.tertiary` |
| Enabled, Selected | `menu-item.selected.supporting-text.color` | `md.sys.color.on-tertiary` |
| Enabled, Selected | `menu-item.selected.trailing-supporting-text.color` | `md.sys.color.on-tertiary` |
| Enabled, Selected | `menu-item.selected.label-text.color` | `md.sys.color.on-tertiary` |
| Enabled, Selected | `menu-item.selected.leading-icon.color` | `md.sys.color.on-tertiary` |
| Enabled, Selected | `menu-item.selected.trailing-icon.color` | `md.sys.color.on-tertiary` |
| Enabled, Selected | `icon-button.selected.container.color` | `md.sys.color.tertiary` |
| Enabled, Selected | `icon-button.selected.icon.color` | `md.sys.color.on-tertiary` |
| Disabled, Selected | `menu-item.selected.disabled.label-text.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.supporting-text.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.trailing-supporting-text.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.leading-icon.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.trailing-icon.opacity` | 0.38 |
| Disabled, Selected | `icon-button.selected.disabled.icon.color` | `md.sys.color.on-tertiary` |
| Hovered, Selected | `menu-item.selected.hovered.state-layer.color` | `md.sys.color.on-tertiary` |
| Hovered, Selected | `menu-item.selected.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered, Selected | `menu-item.selected.hovered.label-text.color` | `md.sys.color.on-tertiary` |
| Focused, Selected | `menu-item.selected.focused.state-layer.color` | `md.sys.color.on-tertiary` |
| Focused, Selected | `menu-item.selected.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused, Selected | `menu-item.selected.focused.label-text.color` | `md.sys.color.on-tertiary` |
| Pressed, Selected | `menu-item.selected.pressed.state-layer.color` | `md.sys.color.on-tertiary` |
| Pressed, Selected | `menu-item.selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed, Selected | `menu-item.selected.pressed.label-text.color` | `md.sys.color.on-tertiary` |

#### Tokens: Menus - Color - Standard (`md.comp.menus.standard`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.surface-container-low` |
| Enabled | `section-label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `menu-item.container.color` | `md.sys.color.surface-container-low` |
| Enabled | `menu-item.label-text.color` | `md.sys.color.on-surface` |
| Enabled | `menu-item.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `menu-item.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `menu-item.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `menu-item.trailing-supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `icon-button.container.color` | `md.sys.color.surface-container-low` |
| Enabled | `icon-button.icon.color` | `md.sys.color.on-surface-variant` |
| Disabled | `menu-item.disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled | `menu-item.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled | `menu-item.disabled.label-text.opacity` | 0.38 |
| Disabled | `menu-item.disabled.supporting-text.opacity` | 0.38 |
| Disabled | `menu-item.disabled.trailing-supporting-text.color` | `md.sys.color.on-surface` |
| Disabled | `menu-item.disabled.trailing-supporting-text.opacity` | 0.38 |
| Disabled | `menu-item.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled | `menu-item.disabled.leading-icon.opacity` | 0.38 |
| Disabled | `menu-item.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled | `menu-item.disabled.trailing-icon.opacity` | 0.38 |
| Disabled | `disabled.icon-button.icon.color` | `md.sys.color.on-surface` |
| Hovered | `menu-item.hovered.state-layer.color` | `md.sys.color.on-surface` |
| Hovered | `menu-item.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered | `menu-item.hovered.label-text.color` | `md.sys.color.on-surface` |
| Hovered | `menu-item.hovered.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `menu-item.hovered.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered | `icon-button.hovered.state-layer.color` | `md.sys.color.on-surface` |
| Focused | `menu-item.focused.state-layer.color` | `md.sys.color.on-surface` |
| Focused | `menu-item.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `menu-item.focused.label-text.color` | `md.sys.color.on-surface` |
| Focused | `menu-item.focused.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `menu-item.focused.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused | `icon-button.focused.state-layer.color` | `md.sys.color.on-surface` |
| Pressed | `menu-item.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed | `menu-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed | `menu-item.pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed | `menu-item.pressed.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `menu-item.pressed.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Pressed | `icon-button.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Enabled, Active | `menu-item.active.state-layer.color` | `md.sys.color.on-surface` |
| Enabled, Active | `menu-item.active.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Enabled, Selected | `menu-item.selected.container.color` | `md.sys.color.tertiary-container` |
| Enabled, Selected | `menu-item.selected.label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Selected | `menu-item.selected.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Selected | `menu-item.selected.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Selected | `menu-item.selected.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Selected | `menu-item.selected.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled, Selected | `icon-button.selected.container.color` | `md.sys.color.tertiary-container` |
| Enabled, Selected | `icon-button.selected.icon.color` | `md.sys.color.on-tertiary-container` |
| Disabled, Selected | `menu-item.selected.disabled.container.color` | `md.sys.color.tertiary-container` |
| Disabled, Selected | `menu-item.selected.disabled.container.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.label-text.color` | `md.sys.color.on-tertiary-container` |
| Disabled, Selected | `menu-item.selected.disabled.label-text.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Disabled, Selected | `menu-item.selected.disabled.leading-icon.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Disabled, Selected | `menu-item.selected.disabled.trailing-icon.opacity` | 0.38 |
| Disabled, Selected | `menu-item.selected.disabled.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Disabled, Selected | `icon-button.disabled.icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `menu-item.selected.hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `menu-item.selected.hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered, Selected | `menu-item.selected.hovered.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `menu-item.selected.hovered.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `menu-item.selected.hovered.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `menu-item.selected.hovered.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `menu-item.selected.hovered.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Hovered, Selected | `icon-button.selected.hovered.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `menu-item.selected.focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `menu-item.selected.focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused, Selected | `menu-item.selected.focused.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `menu-item.selected.focused.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `menu-item.selected.focused.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `menu-item.selected.focused.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `menu-item.selected.focused.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Focused, Selected | `icon-button.selected.focused.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `menu-item.selected.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `menu-item.selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed, Selected | `menu-item.selected.pressed.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `menu-item.selected.pressed.supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `menu-item.selected.pressed.trailing-supporting-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `menu-item.selected.pressed.leading-icon.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `menu-item.selected.pressed.trailing-icon.color` | `md.sys.color.on-tertiary-container` |
| Pressed, Selected | `icon-button.selected.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |

### Anatomy

#### Vertical menus

> **Figure:** Menu item; Leading icon (optional); Menu item text; Trailing icon (optional); Badge (optional); Trailing text (optional); Container; Supporting text (optional); Label text (optional); Gap (optional); Divider (optional) *(Picture: A diagram of a vertical menu.)*

### Color

Menus have two color mappings:

- Standard: Surface-based
- Vibrant: Tertiary-based

These mappings provide options for lower or higher visual emphasis. Vibrant menus are more prominent so should be used sparingly.

> **Figure:** Standard color scheme; Vibrant color scheme *(Picture: 2 vertical menus: 1 with lower visual emphasis, and 1 vibrant menu with bold shades.)*

#### Standard colors

> **Figure:** Vertical menus color roles used for light and dark themes: On surface variant; On surface; On surface (state layer); Surface container low; On surface variant; On surface variant; Tertiary container (selected); On tertiary container (selected); On surface variant; On surface variant; On tertiary container (selected) *(Picture: 2 vertical menus with standard color roles mapped to 11 elements.)*

#### Vibrant colors

> **Figure:** Vertical menus color roles used for light and dark themes: On tertiary container; On tertiary container; On tertiary container (state layer); Tertiary container; On tertiary container; On tertiary container; Tertiary (selected); On tertiary (selected); On tertiary container; On tertiary container; On tertiary (selected) *(Picture: 2 vertical menus with vibrant color roles mapped to 11 elements.)*

### States

States are visual representations used to communicate the status of a component or an interactive element. [More on interaction states](/m3/pages/interaction-states/overview)

Shape morphing in vertical menus creates an expressive active state. As focus moves between submenus, the corner shape changes to highlight the active menu. [More on menu focus](/m3/pages/menus/guidelines#7cc1d01b-a454-48c7-8306-e60347ffd17f)

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed; Active (main menu reveals submenu) *(Picture: 6 vertical menu states in light and dark themes.)*

### Measurements

> **Figure:** Vertical menu padding and size measurements *(Picture: Vertical menu marked with spacing and padding measurements.)*

### Menu (baseline)

The baseline menu variant is available and continues to work in existing products. However, M3 expressive vertical menus are recommended for new designs.

#### Baseline tokens & specs

Browse the component elements, attributes, tokens, and their values. [Learn about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Menu (baseline) (`md.comp.menu`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.color` | `md.sys.color.surface-container` |
| Enabled | `container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled | `container.elevation` | `md.sys.elevation.level2` = 3dp |

*45 deprecated tokens left out.*

#### Anatomy

> **Figure:** List item; List item leading icon; List item trailing icon; Container; List item trailing text; Divider *(Picture: Diagram of 6 elements of a baseline menu.)*

#### Color

> **Figure:** Baseline menu color roles used for light and dark themes: On surface variant; On surface; On surface - opacity: 0.08; Surface container; On surface variant; On surface variant; On surface variant; Surface container highest; Outline variant *(Picture: 9 color roles of a baseline menu in light and dark themes.)*

#### States

##### Default menu items

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed *(Picture: Diagram numbering the 5 default states of a baseline menu.)*

##### Selected menu items

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed *(Picture: 5 states of a selected baseline menu item.)*

[State specs are in the token module above](/m3/pages/menus/specs#c811d2fa-469a-4e4e-9d9f-0f535c5c9b4c)

#### Measurements

> **Figure:** Baseline menu padding and size measurements *(Picture: Diagram of a baseline menu’s padding, text alignment, height, and width.)*

| Attribute | Value |
| --- | --- |
| Container width | 112dp min, 280dp max |
| Corner radius | 4dp |
| Vertical label text alignment | Center-aligned |
| Horizontal label text alignment | Start-aligned |
| Left/right padding | 12dp |
| Left/right padding with-icon | 12dp |
| List item height | 48dp |
| Padding between elements within a list item | 12dp |
| Divider top/bottom padding | 8dp |
| Divider height | 1dp |
| Divider width | Dynamic |
| Leading/trailing icon size | 24dp |

#### Configurations

A baseline menu appears when a person interacts with a button, action, or other control.

A few examples:

1. Button
2. Text field
3. Icon button
4. Selected text

> **Figure:** Examples of 4 baseline menu inputs.

## Guidelines

> **Video:** A menu in the **vibrant** color style is more expressive, and one with **standard** colors is more utilitarian *(Picture: 2 vertical menus, 1 with vibrant colors, 1 with standard colors and grouped items.)*

### Usage

Use a menu to show a temporary set of actions. To show actions on screen at all times, use a toolbar instead.

A menu takes up less space than a set of radio buttons or chips.

#### Color options

Menus have two color mappings:

- Standard: Surface-based, lower visual emphasis
- Vibrant: Tertiary-based, higher visual emphasis

Vibrant menus are more prominent, and should be used sparingly.

> **Figure:** On web, menus can open submenus *(Picture: Menu shows item “Line spacing” opening a submenu. In the second menu, “Custom 1.2” is selected with vibrant color.)*

#### Opening menus

Menus temporarily appear in front of all other permanent UI elements.

A menu should open when a person:

- Selects an element, such as an icon, button, or text field
- Performs a specific action to trigger the menu, like right-click or press-and-hold

Use menus in situations that need extra actions, like:

- Overflow menus
- Text field dropdown menus
- Select menus
- Context menus

> **Figure:** Menus appear in front of all other UI elements *(Picture: A grouped menu with Undo, Redo, Cut, Copy, and Paste options appear over highlighted text in an ebook.)*

#### Menu groups

Vertical menu items can be grouped by adding a divider or small gap. Use groups to bundle similar actions together.

[Gaps and dividers guidelines](/m3/pages/menus/guidelines#d75ac70c-9122-4b4c-bd60-b856bc66c9bc)

> **Figure:** Menu items can be grouped to be more scannable: Standard vertical menu; Grouped vertical menu *(Picture: 2 vertical menus: a standard menu with no gap and a grouped menu with 1 gap.)*

#### Context menus

Context menus provide a list of additional actions a person can take on an item. A secondary click, like a right-click on a mouse or a two-finger tap on a trackpad, opens a context menu.

> **Figure:** A context menu appears when right clicking with a mouse or trackpad. It can reveal key actions related to the associated content. *(Picture: A context menu pops up from a newspaper link. The menu items are: Open in new window, Save link as, Copy address, and Inspect.)*

### Anatomy

> **Figure:** Menu item; Leading icon (optional); Menu item text; Trailing icon (optional); Badge (optional); Trailing text (optional); Container; Supporting text (optional); Label text (optional); Gap (optional); Divider (optional) *(Picture: Diagram outlining 11 elements of a menu’s anatomy.)*

#### Menu items

Menu items can include label text, leading icons, trailing icons, and keyboard commands.

When a menu item can only be used under specific conditions, it should appear disabled rather than be removed.

> **Figure:** The **Redo** action is disabled when that action isn’t available *(Picture: Menu shows 1 item that’s disabled, “Redo”. The text color of the disabled item is lighter than the active items.)*

#### Gaps & dividers (optional)

Gaps and dividers can be used to separate and group menu items.

**Gaps**

Use a gap to visually divide menu items into distinct groups. Gaps are more expressive than dividers and make the relationship between items clear.

- Avoid changing the size of the gap
- Limit the number of gaps in a menu to one or two
- Don’t use gaps in scrollable menus

> **Figure:** Gaps separate menu items using expressive shapes *(Picture: 2 vertical menus with 5 items. A gap separates items into a group of 3 and group of 2.)*

**Note:** Gaps are not currently available on web

**Dividers**

Dividers create a more subtle separation between items. Use a divider for:

- Scrollable menus
- Text fields with a dropdown menu, where a grouped treatment isn’t appropriate

On web, use a divider to separate menu items.

> **Figure:** Dividers separate menu items in baseline menus and on web *(Picture: A menu on a web interface with items separated by a divider line.)*

### Flexibility & slots

Menus have custom slots that support more flexible item layouts.

When creating a complicated menu, think of the menu item as a container with a swappable slot.

Slots work best with simple content such as:

- Images
- Progress indicators
- Color swatches

> **Figure:** Slots can appear anywhere in a menu *(Picture: A menu showing an undefined slot that could be used for a different element, such as an image.)*

**Slot accessibility**

Use caution when adding slots to menus:

- Make sure the menu remains accessible
- Elements must follow the rules and interaction patterns of the menu component
- Keep the same menu item padding
- Targets should be 48x48dp or larger

Don't add buttons, switches, or other direct actions into the menu item. Nested elements should only perform one action. Adding multiple actions can break keyboard navigation and screen reader functionality.

[More on required accessibility guidelines](/m3/pages/menus/accessibility/)

> **Caution:** Reserve the use of slots for use cases that maintain the menu’s accessibility and functionality *(Picture: 1 diagram and 1 menu showing icons in each item’s leading slot.)*

### Placement

A menu is positioned relative to the window edge. It typically appears below, next to, or in front of the element that generates it.

If a menu is in a position to be cut off, it should automatically reposition to appear to the left, right, or above the element that generates it.

> **Figure:** Menus can appear around or in front of the element that opened them *(Picture: 6 abstract shapes showing how a menu can extend from the edge of the screen.)*

#### Submenus

Submenus should open next to the parent menu item without overlapping it.

Submenus are best used on large screens where there's space. [See adaptive guidance](/m3/pages/menus/guidelines#e588ae16-7a76-4bf9-8532-8d931a13ca35) for alternatives on mobile.

> **Figure:** Position submenus to the side of the parent item *(Picture: A submenu opens to the right of its parent menu item, and doesn’t cover it. A selected submenu item includes a checkmark and vibrant highlight.)*

**Note:** Submenus are not currently available on Jetpack Compose

### Adaptive design

#### Compact breakpoints

Consider adapting menus into bottom sheets on small screens. They have more space to display additional items and longer labels.

> **Figure:** A bottom sheet can replace a menu on smaller screens *(Picture: A bottom sheet shows longer labels and improved readability on a compact window.)*

#### Other breakpoints

On medium and expanded windows, menus are most effective as they appear in context with the content. On larger screens, menus can also display more items, and can use submenus to organize complex sets of options.

> **Figure:** On large screens, a menu is often more appropriate than a bottom sheet *(Picture: A menu with vibrant color on a mid-size screen, with the same elements as a bottom sheet.)*

### Behavior

#### Appearing

A menu can appear when a person interacts with an element on the page, like a button, text field, filter chip, or highlighted text.

A menu’s position on screen affects where and how it appears. If opened at the top of the screen, it expands downwards to avoid being cropped.

> **Video:** Menus at different positions on a screen open in different directions, adapting to the available space *(Picture: A menu activated at the top of the screen expands downwards, then a menu opened at the bottom of the screen expands upward.)*

> **Video:** A menu can open from a split button *(Picture: A menu expands downward from the top of the screen, appearing below a split button.)*

> **Video:** A menu can appear in context, like next to highlighted text or a selected image *(Picture: A menu expands both above and below a line of selected text, separated by a gap.)*

> **Video:** A menu can open from a text field *(Picture: Selecting the “Phone type” text field reveals a menu with multiple options: Business, Mobile (selected), and Home.)*

> **Video:** A menu can open from a filter chip *(Picture: A filter chip for “Cycling” in a map UI reveals more menus items: Running, Walking, and Hiking.)*

**Motion**

Menus use an enter and exit transition. This animation creates a relationship between the menu and the element that generates it.

When a menu expands, the trigger element becomes pressed. When an item is selected, a ripple appears on touch.

> **Video:** A menu expands when opened, and has a ripple when an item is selected *(Picture: An animation for entering a new contact’s address. The state selection menu expands and the state California is selected.)*

In dense products, such as on desktop, menus can open instantly to reduce motion.

> **Video:** Desktop menus can open instantly *(Picture: A menu for changing a font type opens instantly on a desktop UI.)*

#### Searching and filtering

A menu can be paired with a text field to help people choose the right option. This pattern is also known as a combo box or autocomplete.

As text is entered, the list highlights the nearest matching value, or filters to the items matching the input.

[More on this pattern at the W3C](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/)

> **Video:** As a person types in the text field, the menu options filter to match the input *(Picture: An animation showing a text field being typed into. As text is added, the list of menu items below filters down to show only matching options.)*

#### Scrolling

Menus can scroll when all menu items can’t display at once. In this state, menus show a persistent scrollbar.

Don’t use gaps if a menu scrolls; this is currently unsupported.

> **Video:** When content is scrollable, menus display scrollbars *(Picture: A font menu on a document shows a scrollbar to access font options not currently visible.)*

#### Selecting

When a menu is opened, the corresponding button or icon button should remain the same visually, with the addition of a pressed state.

This should happen even when opening from a keyboard shortcut.

> **Figure:** Tapping the icon triggers a menu. Choosing a menu option doesn’t change the icon generating the menu. *(Picture: The overflow icon remains the same, even after the menu is opened.)*

#### Single- and multi-select menus

Menus can allow either single-select or multi-select actions:

- **Single-select** menus can have one item selected at a time. When a new item is selected, the previously selected item is automatically unselected.
- **Multi-select** menus can have many selected items. They stay open until the person dismisses the menu.

[More on selection accessibility requirements](/m3/pages/menus/accessibility#149778c9-eb42-4a56-8a0b-9932181ac2cd)

> **Figure:** Menus can be single- or multi-select *(Picture: 1 menu for dietary options shows a single selection, Vegan. Another menu shows Vegan and Nut-free selections at the same time.)*

### Focus

When a menu has multiple submenus, focus follows the current hovered or focused submenu.

**Shape morphing**

As a person moves from one submenu to the next, the corners of the focused submenu become more rounded, while the unfocused submenu becomes less rounded. This adds a dynamic quality to menu interactions.

> **Video:** On a custom menu, the corner shape changes to indicate focus as the cursor moves across submenus *(Picture: On a submenu next to a main menu, a selected item’s corner shape expands for added emphasis.)*

### Density

On web only, density levels control the spacing between elements. Increasing density decreases the top and bottom padding. [More on layout density](/m3/pages/understanding-layout/density)

> **Figure:** Density of menus from 0 to -3 *(Picture: 4 menus becoming increasingly dense and compressed.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate to, open, and close a menu
- Navigate between and select menu items

### Interaction & style

Menu items need certain cues to clearly show when they're selected:

- By default, menu items change shape and color when selected
- The default color contrast is 3:1 between selected and unselected menu items
- It's recommended to include another visual cue, like a checkmark

> **Figure:** Use multiple visual cues like color, shape, and icons to show that an item is selected *(Picture: A state dropdown menu with the selected item Alaska highlighted in a vibrant color, with a checkmark icon.)*

### Flexibility & slots

Use caution when adding slots to menus:

- Make sure the menu remains accessible
- Elements must follow the rules and interaction patterns of the menu component
- Keep the same menu item padding
- Targets should be 48x48dp or larger

Don't add buttons, switches, or other direct actions into the menu item. Nested elements should only perform one action. Adding multiple actions can break keyboard navigation and screen reader functionality.

[More on slots in menus](/m3/pages/menus/guidelines#8a1684bb-99a5-4a73-91a0-068d0b406127)

> **Caution:** Reserve the use of slots for use cases that maintain the menu’s accessibility and functionality *(Picture: 1 diagram and 1 menu showing icons in each item’s leading slot.)*

### Focus

**Initial focus**

When a menu opens, focus should be placed on the first menu item. This allows people using a keyboard or other assistive technologies to begin navigating the menu immediately.

**Exiting a menu**

People expect to exit a menu by:

- Selecting an option
- Tapping **Escape** or outside of the menu
- Using the system back button

Where focus is placed after closing the menu depends on the app.

> **Figure:** Keyboard navigation on Android and web: **Tab** to select a menu item; **Space** or **Enter** to open a menu; **Space** or **Enter** to select a menu item; **Escape** to close a menu *(Picture: 4 common keyboard navigation methods for menus on Android and web.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** | Focus lands on menu |
| **Space** or**Enter** | For closed menus: Opens menu or submenu For open menus: Selects a menu item |
| **Up** and **Down** arrows | For closed menus: Opens menu For open menus: Moves focus to the next item |
| **Left** and **Right** arrows | Opens or closes a submenu |
| **Letters** | Focus moves to the next menu item starting with letter |
| **Escape** | Closes menu |

### Interactability

Disabled menu items can receive focus but aren't selectable.

Dividers and gaps can't receive focus.

> **Do:** Disabled menu items can receive focus *(Picture: A disabled menu item “Share” is in focus.)*

> **Don't:** A divider or gap can’t receive focus *(Picture: A divider with focus.)*

### Labeling elements

Accessibility labels are used with assistive technology devices like screen readers.

The accessibility label should be the same as the menu item text.

The role is [dependent on platform](/m3/pages/menus/accessibility#9c562e2c-da3a-4212-a2e3-ac91ba450b65).

> **Figure:** The menu item’s accessibility label aligns with the UI text *(Picture: A “Preview” menu item has an accessibility label of ”preview”.)*

| **Element** | **A11y label** | **Role (Web)** | **Role (Android Views)** | **Role (Jetpack Compose)** |
| --- | --- | --- | --- | --- |
| Menu item text | Preview | Menu item | Generic actionable element | Generic actionable element |

For menu items with text and an icon, the icon’s accessibility label should be marked as **decorative** to avoid redundant verbalizations.

> **Figure:** For menu items with text and an icon, the icon’s accessibility label is **decorative** *(Picture: A menu item icon of an eye next to the word “preview” has a note of “Decorative.”)*
