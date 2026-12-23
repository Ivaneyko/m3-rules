# Date pickers

slug: date-pickers  |  updated: 2026-10-22T09:39:07.139Z

## Overview

- Date pickers can display past, present, or future dates
- Three variants: docked, modal, modal input
- Clearly indicate important dates, such as current and selected days
- Follow common patterns, like a calendar view

> **Figure:** Docked date picker; Modal date picker; Modal date input *(Picture: 3 variants of date pickers side-by-side. The docked date picker has an outlined text field above a calendar view. The modal date picker allows people to select a date from a calendar view. The modal date input lets someone type in a date.)*

### Availability & resources

### Differences from M2

- Typography and spacing: Titles and labels are larger and have increased spacing to accommodate 48dp target size
- Color: New color mappings and compatibility with dynamic color
- Variants: The three variants of date pickers have been renamed to not be device-dependent. The former desktop date picker is now known as the docked date picker. The former mobile date picker and date input are now known as modal date picker and modal date input to reinforce that the user must take an action.

> **Figure:** M2: Date pickers had a drop shadow and different color mappings *(Picture: Old version of a date picker with a white background and shadows.)*

> **Figure:** M3: Date pickers have larger typography, no shadow, and new color mappings compatible with dynamic color *(Picture: New version of date picker with a colorful background, rounded corners, and no shadows.)*

## Specs

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values.

#### Tokens: Date picker - Docked (`md.comp.date-picker.docked`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Enabled / Container | `date.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `date.today.container.outline.color` | `md.sys.color.primary` |
| Enabled / Container | `date.today.container.outline.width` | 1dp |
| Enabled / Container | `date.selected.container.color` | `md.sys.color.primary` |
| Enabled / Container | `menu-button.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `menu.list-item.selected.container.color` | `md.sys.color.surface-variant` |
| Enabled / Container | `container.width` | 360dp |
| Enabled / Container | `container.height` | 456dp |
| Enabled / Container | `date.container.width` | 48dp |
| Enabled / Container | `date.container.height` | 48dp |
| Enabled / Container | `menu-button.container.height` | 40dp |
| Enabled / Container | `menu.list-item.container.height` | 48dp |
| Enabled / Label text | `weekdays.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `weekdays.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `weekdays.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `weekdays.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `weekdays.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `weekdays.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `weekdays.label-text.type` | `md.comp.date-picker.docked.weekdays.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `date.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `date.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `date.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `date.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `date.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `date.label-text.type` | `md.comp.date-picker.docked.date.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `date.unselected.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `date.unselected.outside-month.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `date.unselected.outside-month.label-text.opacity` | 0.38 |
| Enabled / Label text | `date.today.label-text.color` | `md.sys.color.primary` |
| Enabled / Label text | `date.selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled / Label text | `menu-button.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `menu-button.label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `menu-button.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `menu-button.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `menu-button.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `menu-button.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `menu-button.label-text.type` | `md.comp.date-picker.docked.menu-button.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `menu.list-item.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `menu.list-item.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `menu.list-item.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `menu.list-item.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `menu.list-item.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `menu.list-item.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `menu.list-item.label-text.type` | `md.comp.date-picker.docked.menu.list-item.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Icon | `menu-button.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `menu-button.icon.size` | 18dp |
| Enabled / Leading icon | `menu.list-item.selected.leading-icon.color` | `md.sys.color.on-surface` |
| Enabled / Leading icon | `menu.list-item.selected.leading-icon.size` | 24dp |
| Enabled / State layer | `date.state-layer.shape` | `md.sys.shape.corner.full` = full |
| Enabled / State layer | `date.state-layer.width` | 40dp |
| Enabled / State layer | `date.state-layer.height` | 40dp |
| Enabled / Header | `header.height` | 64dp |
| Disabled / Label text | `menu-button.disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `menu-button.disabled.label-text.opacity` | 0.38 |
| Disabled / Icon | `menu-button.disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `menu-button.disabled.icon.opacity` | 0.38 |
| Hovered / Label text | `menu-button.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Label text | `menu.list-item.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `date.unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `date.selected.hover.state-layer.color` | `md.sys.color.on-primary` |
| Hovered / State layer | `date.today.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `date.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `menu-button.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `menu-button.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `menu.list-item.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `menu.list-item.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `menu-button.hover.icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Leading icon | `menu.list-item.selected.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Label text | `menu-button.focus.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Label text | `menu.list-item.focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / State layer | `date.unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `date.selected.focus.state-layer.color` | `md.sys.color.on-primary` |
| Focused / State layer | `date.today.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `date.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `menu-button.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `menu-button.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `menu.list-item.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `menu.list-item.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `menu-button.focus.icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Leading icon | `menu.list-item.selected.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Label text | `menu-button.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Label text | `menu.list-item.pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `date.unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `date.selected.pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed (ripple) / State layer | `date.today.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `date.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `menu-button.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `menu-button.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `menu.list-item.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `menu.list-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `menu-button.pressed.icon.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Leading icon | `menu.list-item.selected.pressed.leading-icon.color` | `md.sys.color.on-surface-variant` |

*1 deprecated token left out.*

#### Tokens: Date picker - Modal (`md.comp.date-picker.modal`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Enabled / Container | `range-selection.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `range-selection.container.shape` | `md.sys.shape.corner.none` = 0dp |
| Enabled / Container | `date.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `date.today.container.outline.color` | `md.sys.color.primary` |
| Enabled / Container | `date.today.container.outline.width` | 1dp |
| Enabled / Container | `date.selected.container.color` | `md.sys.color.primary` |
| Enabled / Container | `range-selection.active-indicator.container.color` | `md.sys.color.secondary-container` |
| Enabled / Container | `range-selection.active-indicator.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `year-selection.year.selected.container.color` | `md.sys.color.primary` |
| Enabled / Container | `container.width` | 360dp |
| Enabled / Container | `container.height` | 524dp |
| Enabled / Container | `header.container.width` | 360dp |
| Enabled / Container | `header.container.height` | 120dp |
| Enabled / Container | `range-selection.header.container.height` | 128dp |
| Enabled / Container | `date.container.width` | 40dp |
| Enabled / Container | `date.container.height` | 40dp |
| Enabled / Container | `year-selection.year.container.width` | 72dp |
| Enabled / Container | `year-selection.year.container.height` | 36dp |
| Enabled / Container | `range-selection.active-indicator.container.height` | 40dp |
| Enabled / Label text | `weekdays.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `weekdays.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `weekdays.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `weekdays.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `weekdays.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `weekdays.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `weekdays.label-text.type` | `md.comp.date-picker.modal.weekdays.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `date.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `date.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `date.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `date.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `date.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `date.label-text.type` | `md.comp.date-picker.modal.date.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `date.unselected.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `date.today.label-text.color` | `md.sys.color.primary` |
| Enabled / Label text | `date.selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled / Label text | `range-selection.date.in-range.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled / Label text | `year-selection.year.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `year-selection.year.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `year-selection.year.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `year-selection.year.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `year-selection.year.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `year-selection.year.label-text.type` | `md.comp.date-picker.modal.year-selection.year.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `year-selection.year.selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled / Label text | `year-selection.year.unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Subhead | `range-selection.month.subhead.color` | `md.sys.color.on-surface-variant` |
| Enabled / Subhead | `range-selection.month.subhead.font` | `md.sys.typescale.title-small.font` |
| Enabled / Subhead | `range-selection.month.subhead.line-height` | `md.sys.typescale.title-small.line-height` = 20pt |
| Enabled / Subhead | `range-selection.month.subhead.size` | `md.sys.typescale.title-small.size` = 14pt |
| Enabled / Subhead | `range-selection.month.subhead.weight` | `md.sys.typescale.title-small.weight` = 500 |
| Enabled / Subhead | `range-selection.month.subhead.tracking` | `md.sys.typescale.title-small.tracking` = 0.1pt |
| Enabled / Subhead | `range-selection.month.subhead.type` | `md.comp.date-picker.modal.range-selection.month.subhead.font` = 14/20 500 tracking 0.1 |
| Enabled / Headline | `header.headline.color` | `md.sys.color.on-surface-variant` |
| Enabled / Headline | `header.headline.font` | `md.sys.typescale.headline-large.font` |
| Enabled / Headline | `header.headline.line-height` | `md.sys.typescale.headline-large.line-height` = 40pt |
| Enabled / Headline | `header.headline.size` | `md.sys.typescale.headline-large.size` = 32pt |
| Enabled / Headline | `header.headline.weight` | `md.sys.typescale.headline-large.weight` = 400 |
| Enabled / Headline | `header.headline.tracking` | `md.sys.typescale.headline-large.tracking` = 0pt |
| Enabled / Headline | `header.headline.type` | `md.comp.date-picker.modal.header.headline.font` = 32/40 400 |
| Enabled / Headline | `range-selection.header.headline.font` | `md.sys.typescale.title-large.font` |
| Enabled / Headline | `range-selection.header.headline.line-height` | `md.sys.typescale.title-large.line-height` = 28pt |
| Enabled / Headline | `range-selection.header.headline.size` | `md.sys.typescale.title-large.size` = 22pt |
| Enabled / Headline | `range-selection.header.headline.weight` | `md.sys.typescale.title-large.weight` = 400 |
| Enabled / Headline | `range-selection.header.headline.tracking` | `md.sys.typescale.title-large.tracking` = 0pt |
| Enabled / Headline | `range-selection.header.headline.type` | `md.comp.date-picker.modal.range-selection.header.headline.font` = 22/28 400 |
| Enabled / Supporting text | `header.supporting-text.type` | `md.comp.date-picker.modal.header.supporting-text.font` = 14/20 500 tracking 0.1 |
| Enabled / State layer | `date.state-layer.shape` | `md.sys.shape.corner.full` = full |
| Enabled / State layer | `year-selection.year.state-layer.shape` | `md.sys.shape.corner.full` = full |
| Enabled / State layer | `date.state-layer.width` | 40dp |
| Enabled / State layer | `date.state-layer.height` | 40dp |
| Enabled / State layer | `year-selection.year.state-layer.width` | 72dp |
| Enabled / State layer | `year-selection.year.state-layer.height` | 36dp |
| Enabled / Header | `header.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Header | `header.supporting-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Header | `header.supporting-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Header | `header.supporting-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Header | `header.supporting-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Header | `header.supporting-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Hovered / State layer | `date.unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `date.selected.hover.state-layer.color` | `md.sys.color.on-primary` |
| Hovered / State layer | `date.today.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `date.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `range-selection.date.in-range.hover.state-layer.color` | `md.sys.color.on-primary-container` |
| Hovered / State layer | `range-selection.date.in-range.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `year-selection.year.unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `year-selection.year.selected.hover.state-layer.color` | `md.sys.color.on-primary` |
| Hovered / State layer | `year-selection.year.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / State layer | `range-selection.date.in-range.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `date.unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `date.selected.focus.state-layer.color` | `md.sys.color.on-primary` |
| Focused / State layer | `date.today.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `date.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `range-selection.date.in-range.focus.state-layer.color` | `md.sys.color.on-primary-container` |
| Focused / State layer | `year-selection.year.unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `year-selection.year.selected.focus.state-layer.color` | `md.sys.color.on-primary` |
| Focused / State layer | `year-selection.year.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `range-selection.date.in-range.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `date.unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `date.selected.pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed (ripple) / State layer | `date.today.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `date.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `range-selection.date.in-range.pressed.state-layer.color` | `md.sys.color.on-primary-container` |
| Pressed (ripple) / State layer | `year-selection.year.unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `year-selection.year.selected.pressed.state-layer.color` | `md.sys.color.on-primary` |
| Pressed (ripple) / State layer | `year-selection.year.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*4 deprecated tokens left out.*

#### Tokens: Date picker - Modal input (`md.comp.date-input.modal`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Enabled / Container | `container.width` | 328dp |
| Enabled / Container | `container.height` | 512dp |
| Enabled / Container | `header.container.width` | 328dp |
| Enabled / Container | `header.container.height` | 120dp |
| Enabled / Headline | `header.headline.color` | `md.sys.color.on-surface-variant` |
| Enabled / Headline | `header.headline.font` | `md.sys.typescale.headline-large.font` |
| Enabled / Headline | `header.headline.line-height` | `md.sys.typescale.headline-large.line-height` = 40pt |
| Enabled / Headline | `header.headline.size` | `md.sys.typescale.headline-large.size` = 32pt |
| Enabled / Headline | `header.headline.weight` | `md.sys.typescale.headline-large.weight` = 400 |
| Enabled / Headline | `header.headline.tracking` | `md.sys.typescale.headline-large.tracking` = 0pt |
| Enabled / Headline | `header.headline.type` | `md.comp.date-input.modal.header.headline.font` = 32/40 400 |
| Enabled / Supporting text | `header.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `header.supporting-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Supporting text | `header.supporting-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Supporting text | `header.supporting-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Supporting text | `header.supporting-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Supporting text | `header.supporting-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Supporting text | `header.supporting-text.type` | `md.comp.date-input.modal.header.supporting-text.font` = 14/20 500 tracking 0.1 |

*1 deprecated token left out.*

### Docked date picker

> **Figure:** Outlined text field; Menu button: Month selection; Menu button: Year selection; Icon button; Weekdays label text; Unselected date; Today’s date; Outside month date; Text buttons; Selected date; Container *(Picture: Diagram indicating the 11 elements of a docked date picker.)*

> **Figure:** Outlined text field; Menu button: Month selection (pressed); Menu button: Year selection (disabled); Header; Menu; Selected list item; Unselected menu list item; Container *(Picture: Diagram indicating 8 elements of a docked date picker with an open dropdown menu showing the months May to November.)*

#### Docked date picker color

> **Figure:** Docked date picker color roles used for light and dark themes: Primary; On surface variant; On surface variant; On surface; On surface; Primary; On surface variant; Primary; Surface container high; Primary; On primary *(Picture: 11 color roles of a docked date picker in light and dark themes.)*

> **Figure:** Docked date picker menu color roles used for light and dark themes: Primary; On surface variant; On surface; Outline variant; Surface container high; Surface variant; On surface *(Picture: 7 color roles of a docked date picker menu in light and dark themes.)*

#### Docked date picker measurements

> **Figure:** Docked date picker padding and size measurements *(Picture: Diagram of padding, size, and layout measurements.)*

> **Figure:** Docked date picker month menu padding and size measurements *(Picture: Diagram of padding, size, and layout measurements.)*

#### Docked date picker configurations

> **Figure:** Day selection; Month selection; Year selection *(Picture: 3 configurations of docked date picker.)*

### Modal date picker

> **Figure:** Headline; Supporting text; Header; Container; Icon button; Icon buttons; Weekdays; Today’s date; Unselected date; Text buttons; Selected date; Menu button; Divider *(Picture: Diagram indicating the 13 elements of a modal date picker in the day selection view.)*

> **Figure:** Headline; Supporting text; Header; Container; Icon button; Unselected year; Selected year; Text buttons; Divider; Menu button *(Picture: 10 elements of a modal date picker menu.)*

> **Figure:** Headline; Supporting text; Icon button; Header; Text button; Icon button; Weekdays label text; Container; Today’s date; Unselected date; In-range active indicator; In-range date; Month subhead; Selected date; Divider *(Picture: Diagram indicating the 15 elements of a modal date picker when selecting a range of dates.)*

#### Modal date picker color

> **Figure:** Modal date picker color roles used for light and dark themes in a day selection menu: On surface; On surface variant; Surface container high; On surface variant; On surface variant; On surface; Primary; On surface; Primary; Primary; On surface variant; Outline variant *(Picture: 12 color roles of a modal date picker day selection view.)*

> **Figure:** Modal date picker color roles used for light and dark themes in a year selection menu: On surface; On surface variant; Surface container high; On surface variant; On surface variant; Primary; Primary; Outline variant; On surface variant *(Picture: Diagram of 9 color roles of a modal date picker year selection view.)*

> **Figure:** Modal date picker range selector color roles used for light and dark themes: On surface; On surface variant; On surface variant; Surface container high; Primary; On surface variant; On surface; Primary; On surface; Secondary container; On secondary container; Outline variant; On surface variant; Primary *(Picture: Diagram of 14 color roles of a modal date picker when selecting a range of dates.)*

#### Modal date picker measurements

> **Figure:** Modal date picker padding and size measurements *(Picture: Diagram of size and padding measurements in day selection view.)*

> **Figure:** Modal date picker year selector padding and size measurements *(Picture: Diagram of size and padding measurements in year selection view.)*

> **Figure:** Modal date picker date range selector padding and size measurements *(Picture: Diagram of size and padding measurements when selecting a range of dates.)*

#### Modal date picker configurations

> **Figure:** Single date selection; Date range selection; Year selection *(Picture: 3 configurations of a modal date picker shown in dark mode.)*

### Modal date input

> **Figure:** Headline; Supporting text; Header; Container; Icon button; Outlined text field; Text buttons; Divider *(Picture: Diagram indicating the 8 elements of a modal date input.)*

#### Modal date input color

> **Figure:** Modal date input color roles used for light and dark themes: On surface; On surface variant; Surface container high; On surface variant; Primary; Primary; Outline variant *(Picture: Diagram indicating the 7 color roles of a modal date input.)*

#### Modal date input measurements

> **Figure:** Modal date input padding and size measurements *(Picture: Diagram of the padding and size measurements of a modal date input.)*

#### Modal date input configurations

> **Figure:** Single date input; Date range input *(Picture: 2 configurations of modal date input.)*

### Element states

> **Figure:** States for date and year selection: Default (enabled); Disabled; Hovered; Focused; Pressed (ripple) *(Picture: Diagram of 5 various states for date and year elements within date pickers.)*

## Guidelines

> **Figure:** Docked date picker on desktop *(Picture: A date picker opens in a form UI.)*

### Usage

Date pickers let people select a date or range of dates. They should be suitable for the context in which they appear.

Date pickers can be embedded into:

1. Dialogs on compact [breakpoints](/m3/pages/breakpoints) like mobile
2. Text field drop-downs on medium and expanded breakpoints like tablet and desktop

> **Figure:** Date picker dialog on mobile; Date picker text field dropdown on desktop *(Picture: 2 date picker variations: a dialog on mobile and a dropdown within a text field on desktop.)*

There are three variants of date pickers:

1. Docked date picker
2. Modal date picker
3. Modal date input

> **Figure:** 1. Docked date picker *(Picture: A docked date picker component.)*

> **Figure:** 2. Modal date picker *(Picture: A modal date picker component.)*

> **Figure:** 3. Modal date input *(Picture: A modal date input component.)*

### Anatomy

#### Docked date picker

> **Figure:** Text field; Menu button; Icon button; Label text; Menu; Text buttons; Container *(Picture: 7 elements of a docked date picker.)*

> **Figure:** 1. Text field 2. Menu button 3. Menu *(Picture: 3 elements of a docked date picker.)*

#### Modal date picker

> **Figure:** Headline; Supporting text; Container; Icon button; Previous/next month buttons; Day of week labels; Today’s date; Unselected date; Text buttons; Selected date; Menu button; Divider *(Picture: 12 elements of a modal date picker.)*

> **Figure:** Headline; Supporting text; Container; Icon button; Unselected year; Selected year; Text buttons; Divider; Menu button *(Picture: 9 elements of a modal date picker.)*

#### Modal date input

> **Figure:** 1. Headline 2. Supporting text 3. Container 4. Icon button 5. Date input 6. Text buttons 7. Divider *(Picture: 7 elements of a modal date input.)*

#### Full-screen date picker

> **Figure:** 1. Headline 2. Supporting text 3. Icon button 4. Container 5. Text button 6. Icon button 7. Divider 8. Day of week labels 9. Today’s date 10. Selected date range 11. Unselected date 12. Text buttons 13. Selected date range start date 14. Month label *(Picture: 14 elements of a full-screen date picker.)*

### Docked date picker

#### Usage

Docked date pickers allow the selection of a specific date and year. The docked date picker displays a date input field by default, and a dropdown calendar appears when the user taps on the input field. Either form of date entry can be interacted with.

Docked date pickers are ideal for navigating dates in both the near future or past and the distant future or past, as they provide multiple ways to select dates.

> **Figure:** Docked date picker on desktop *(Picture: Docked date picker on a desktop screen.)*

#### Behavior

Dates can be added by using a keyboard or by navigating the calendar UI; both options are immediately available when the docked date picker is accessed.

> **Figure:** Docked date picker *(Picture: Docked date picker with a text field and the UI picker showing the selected date.)*

> **Video:** Docked date pickers adjust size dynamically *(Picture: Animation of a docked date picker adjusting its size to the selected month.)*

> **Video:** The year selection menu replaces the calendar view *(Picture: Animation of a docked date picker changing from calendar view to year selection menu view.)*

#### Month selection

Month selection can be navigated with the corresponding back and next arrows or by tapping the dropdown menu.

> **Figure:** Docked date picker month selection *(Picture: Docked date picker with a list of months May through September. August is selected.)*

#### Year selection

Year selection can be navigated with the corresponding back and next arrows or by tapping the dropdown menu.

> **Figure:** Docked date picker year selection *(Picture: Docked date picker with a list of years 2025 to 2029. 2025 is selected.)*

### Modal date picker

#### Behavior

Modal date pickers navigate across dates in several ways:

- To navigate across months, swipe horizontally
- To navigate across years, scroll vertically
- To access the year picker, tap the year

Don’t use a modal date picker to prompt for dates in the distant past or future, such as a date of birth. In these cases, use a modal input picker or a docked date picker instead.

> **Video:** To navigate across months, swipe horizontally *(Picture: Animation of a docked date picker being swiped horizontally to navigate across months.)*

> **Video:** To navigate across years, tap the year picker and scroll vertically *(Picture: Animation of a year picker in a docked date picker being tapped and scrolled vertically to navigate across years.)*

#### Date range selection

Date range selection provides a start and end date. Common use cases include:

- Booking a flight
- Reserving a hotel

Modal date pickers navigate across date ranges in several ways:

- To select a range of dates, tap the start and end dates on the calendar
- To navigate across months, scroll vertically

> **Video:** Modal date range picker *(Picture: Animation of a date range being selected on a modal date range picker.)*

> **Video:** Modal date range picker with vertical scroll *(Picture: Animation of a modal date range picker being scrolled vertically to navigate across months.)*

### Modal date input

#### Usage

Modal date inputs allow the manual entry of dates using the numbers on a keyboard. People can input a date or a range of dates in a dialog.

> **Figure:** Modal date with manual input *(Picture: A modal date input component.)*

> **Do:** For dates that don’t require a calendar view, the modal date input can be the default view *(Picture: A modal date input component showing a day in 1979, which would be difficult to choose using UI.)*

> **Do:** Alternatively, a text field with appropriate hint text can prompt for dates, such as in a form *(Picture: A modal date input with hint text for entering the date.)*

#### Behavior

You can swap between the modal date picker and modal date input using the edit or calendar icon.

> **Video:** Switching from a modal date picker to a mobile date input for selecting ranges *(Picture: Animation of a modal date picker switching to a modal date input when the range selection icon is tapped.)*

> **Video:** Switching from a modal date picker to a modal date input for selecting a single date *(Picture: Animation of a modal date picker switching to a modal date input when the edit icon is tapped.)*

#### Compact breakpoint

On compact [breakpoints](/m3/pages/breakpoints/overview), such as mobile, a full-screen modal date picker is recommended to increase readability and touch target size. It can cover the entire screen.

> **Figure:** A full-screen modal date picker on mobile *(Picture: A full-screen view of modal date picker on a mobile device.)*

#### Medium and expanded breakpoints

The docked date picker works best for medium and expanded breakpoints. It displays a date input field by default, and a dropdown calendar appears when a person taps on the input field. A person can interact with either form of date entry.

Docked date pickers are ideal for navigating dates in both the near future or past, and in the distant future or past, as they provide multiple ways to select dates.

> **Figure:** A docked date picker with a full calendar view is best used on larger devices *(Picture: A docked date picker displaying a full calendar view on a large screen device.)*

#### Selection

Selection is indicated through color, drawing visual attention. In date ranges, start and end dates are selected, while dates in-between appear connected with a subtle highlight.

> **Video:** Differences between selected the selected date range (August 17–23) and today's date (August 5) are shown through color and fill *(Picture: Animation of a modal date range picker showing visual differences between selecting a date range and today's date.)*

#### Appearing and disappearing

Like other kinds of dialogs, modal date pickers use an enter and exit transition pattern to appear on the screen.

To exit a date picker, the input can either be confirmed (**OK**) or dismissed (** Cancel**). Interacting outside of the dialog will also dismiss the time picker. Unless one of these actions is taken, a time picker will continue to retain focus. Mobile full-screen pickers also have an additional close affordance (x) icon button and **Save** confirmation.

Docked date pickers appear just below the input field.

> **Video:** Modal date pickers can be dismissed through interacting with content outside the dialog, or with the action buttons in the lower right *(Picture: Animation of a modal date picker's enter and exit transition.)*

> **Video:** Interacting with the input for a docked date picker makes the calendar view appear below *(Picture: Animation of a docked date picker's calendar icon being clicked making the calendar view appear for date selection.)*

#### Responsive layout

The sizing of the docked and modal date picker components don’t scale responsively to different breakpoints.

> **Don't:** Don’t scale the date picker responsively to a larger size *(Picture: Docked date picker enlarged on a large screen responsively.)*

## Accessibility

### Use cases

People should be able to:

- Enter dates manually by inputting text, without using the picker
- Use multiple input methods, making it accessible to those using assistive technology

On the docked date picker, the text field can be used for input.

On the modal date picker, the date input option should be available using the edit icon.

### Interaction & style

The edit icon indicates the ability to switch to the modal date input.

Interactive targets for all elements meet Material's 48x48dp minimum touch target requirement. Increasing density would negatively impact accessibility by limiting tappable/clickable targets.

> **Figure:** The edit icon indicates the ability to switch to the modal date input *(Picture: Date picker with the edit icon focused.)*

> **Figure:** Touch targets are 48x48dp *(Picture: Touch target used to select September 17 to 23 on a date picker.)*

### Date entry methods

The date entry component offers two ways to enter a date:

- Direct text entry into a text field
- Through the date picker

The calendar icon is the exclusive entry point for the date picker.

This improves efficiency for a screen reader and other keyboard users, as it makes interaction with the date picker optional and reduces the amount of key presses required to input a date.

Each input is a separate tab stop, which improves discoverability of the control.

> **Figure:** Entering a date either through direct text entry or the date picker *(Picture: Text input field next to a date picker icon provides a choice of how to enter the date.)*

### Accessible date input

Automatically format the date after the user hits “Enter“ or navigates out of the text field. Don't automatically format the date by adding slashes or other special characters while the user is typing (also known as input masks). This can cause confusion for people using screen readers because it changes what they typed.

To reduce errors, accept a range of formats including dashes, spaces, slashes, dots, and 0 to the left of a single digit month/day. This is especially helpful for assistive technology users who might be more prone to errors when interacting with complex inputs.

> **Figure:** The text field's logic can adapt to the user's actual input format, applying the correct formatting after the user has completed their text entry *(Picture: Numeric entry 08172323 automatically formatted to 08/17/2023.)*

### Optional **Clear** button

If it's not needed for your use case, remove the **Clear** button from the screen to reduce the number of tab stops for keyboard users.

> **Figure:** Remove non-critical actions to reduce the number of tab stops for keyboard users *(Picture: Optional clear button on lower left corner of a date picker.)*

### Affordance for keyboard shortcuts

Ensure keyboard shortcuts are readily available for keyboard and screen reader users by providing the shortcut key in the tooltip. It should be included in the hint description to be read out by the screen reader.

As shown here, the previous year button is interactive and can therefore be focused via the keyboard. Upon focus, the tooltip explains the behavior of the button and shows the shortcut key.

> **Figure:** Keyboard tooltip example for date picker *(Picture: Shift + Page up is the keyboard shortcut to go to the previous year on a date picker.)*

### Truncated labels & tooltips

Truncating labels isn't ideal, but tooltips allow the full text to be shown on hover or keyboard focus.

Days of the week are not interactive and are therefore not focusable via keyboard, yet the tooltip is available on hover. The date picker relies on the conventionality of these abbreviations for some assistive technology users.

> **Figure:** Days of the week are not navigable via keyboard, so the tooltip is shown only on pointer hover *(Picture: A pointer hover over the “T” day on a date picker produces the tooltip “Tuesday.”)*

### Color contrast between dates

Dates should have contrast of at least 4.5:1 between the link text colors and the background.

> **Figure:** Dates pass the 4.5:1 contrast minimum *(Picture: A date picker’s label text passes the color contrast minimum of 4.5:1.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| Enter/return | Enter/return |
| Enter/return | Closes the calendar and saves the selected date |
| Page up/down | Move to the same date on next/previous month |
| Home/End | Move to the first day of the month |
| Shift + Page up/down | Moves to the same date in the next/previous year |
| Shift + M | Moves to the month list dropdown |
| Shift + Y | Moves to the year list dropdown |

### Labeling elements

The text field's accessibility label should clearly state the purpose of the input (for example, event date or reservation date) and should match the placeholder text when the field is empty.

The helper text (below the text field) should specify the date format (for example, MM/DD/YYYY or YYYY/MM/DD) and act as a description for the text field. The default helper text is "MM/DD/YYYY," but this can be customized.

> **Figure:** The accessibility label clearly states the kind of input as an event date *(Picture: Text field accessibility labels.)*

| **Element** | **A11y label** | **Role** |
| --- | --- | --- |
| Previous / next month and year | “{label}” | Button |
| Month and year dropdowns | “{label}” | Button |
| Days of the week | Column header |  |
| Month grid | Grid |  |

### Screen reader verbalizations

To support screen reader users, labels are used to enumerate the complete date. This allows screen reader users to hear the full context of "Monday, August 17” instead of just part of the date.

> **Figure:** Screen readers will state the full day, month, date, and year instead of just the number 17 *(Picture: Current date label providing day, month, and year for screen reader accessibility.)*
