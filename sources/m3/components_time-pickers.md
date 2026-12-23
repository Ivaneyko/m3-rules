# Time pickers

slug: time-pickers  |  updated: 2026-11-23T18:36:53.462Z

## Overview

- Time pickers can be placed on a page, embedded directly within lists and sheets, or presented as modals
- Use **scroll pickers** inline, **dial pickers** in a modal, and have an option to swap these to **input pickers** for text input
- Can adapt to 12-hour and 24-hour time, horizontal or vertical orientations
- Only use for selecting hours and minutes
- Make sure time can easily be selected on a mobile device

> **Figure:** Time selection can be paired with day of the week and accessed through multiple inputs *(Picture: A scroll time picker, with the ability to select day of the week, next to a 12-hour dial time picker.)*

### Availability & resources

### M3 Expressive update

The expressive update added the scroll time picker variant, updated shapes, and updated color styling to all variants. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**Note:** In Jetpack Compose, the Expressive styling is called "vibrant"

**Oct 2026**

Variants and naming

- Added **scroll time picker**
- Updated **input time picker** and **dial time picker** with expressive styles

Expressive styles

- Higher contrast on hour and minute fields, and dial selector
- Expressive button shape, color, and behavior for AM and PM buttons
- Removed **select time** label

> **Figure:** The expressive update added **scroll time pickers**, and updated **input** and **dial time pickers** *(Picture: Expressive variants for time picker: scroll, input, and dial.)*

### Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with dynamic color

> **Figure:** M2: Time pickers had different color mappings *(Picture: Time picker’s old color mappings. The selected hour of 7 and AM text is purple, on a purple background.)*

> **Figure:** M3: Time pickers have new color mappings compatible with dynamic color *(Picture: Time picker's new color mappings. The selected hour of 7 and AM text is black, with different background colors.)*

## Specs

### Expressive variants

Scroll time picker was added in the expressive update. Input and dial time pickers have updated visuals.

> **Figure:** Scroll time picker; Input time picker; Dial time picker *(Picture: Three expressive variants: scroll, input, and dial time pickers.)*

### Baseline variants

Baseline variants for input time picker and dial time picker are no longer recommended. [Jump to baseline time picker specs](/m3/pages/time-pickers/specs#298a79d2-01ae-42ac-bbf0-ec89cecd7d6e)

> **Figure:** Baseline time pickers are no longer recommended: 1. Input time picker 2. Dial time picker *(Picture: Baseline versions of input and dial time picker.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Scroll time picker | -- | Available |
| Input time picker | Available | Available |
| Dial time picker | Available | Available |

### Configurations

#### Behavior: Inline or modal

Expressive scroll and input time pickers can be placed inline with page content. Baseline input time pickers are only available as modal.

##### Scroll time picker

> **Figure:** Inline; Modal *(Picture: Inline and modal scroll time pickers. Modal has text buttons for OK and Cancel.)*

##### Input time picker

> **Figure:** Inline; Modal *(Picture: Inline and modal input time pickers. Modal has text buttons for OK and Cancel.)*

##### Dial orientation: horizontal or vertical

> **Figure:** Vertical layout (default on mobile); Horizontal layout *(Picture: Comparing vertical and horizontal dial time pickers.)*

##### Time length: 12-hour or 24-hour

24-hour time pickers don’t have the AM or PM buttons, so are have a smaller width when modal. Dial time pickers have an outer dial for 0 to 11, and an inner dial for 12 to 23.

###### Scroll time picker

> **Figure:** Inline; Modal *(Picture: 2 24-hour scroll time pickers with vertical and horizontal layouts.)*

###### Dial time picker

> **Figure:** 24h dial in vertical layout (default on mobile); 24h dial in horizontal layout *(Picture: 2 24-hour dial time pickers with vertical and horizontal layouts.)*

###### Input time picker

> **Figure:** Inline; Modal *(Picture: 12-hour and 24-hour input time pickers.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Behavior | Inline | Available (input only) | Available (input & scroll only) |
|  | Modal | Available | Available |
| Time length | 12-hour, 24-hour | Available | Available |
| Dial orientation | Horizontal, vertical | Available | Available |

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values. [Learn more about design tokens](/m3/pages/design-tokens)

#### Tokens: Time pickers (`md.comp.time-pickers`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `padding.vertical` | `md.sys.measurement.space150` = 12dp |
| Enabled | `padding.horizontal` | `md.sys.measurement.space150` = 12dp |
| Enabled | `dial.horizontal.padding.horizontal` | `md.sys.measurement.space300` = 24dp |
| Enabled | `dial.horizontal.padding.vertical` | `md.sys.measurement.space300` = 24dp |
| Enabled | `dial.gap.vertical` | `md.sys.measurement.space150` = 12dp |
| Enabled | `dial.horizontal.gap.vertical` | `md.sys.measurement.space300` = 24dp |
| Enabled | `dial.horizontal.gap.horizontal` | 52dp |
| Enabled | `gap.fields-periods` | `md.sys.measurement.space100` = 8dp |
| Enabled | `dial.horizontal.gap.fields-periods` | `md.sys.measurement.space200` = 16dp |
| Enabled | `period-selector.gap` | `md.sys.measurement.space100` = 8dp |
| Enabled | `dial.horizontal.period-selector.gap` | `md.sys.measurement.space200` = 16dp |
| Enabled | `gap.actions` | `md.sys.measurement.space100` = 8dp |
| Enabled | `inline.gap.periods-input-toggle` | `md.sys.measurement.space100` = 8dp |
| Enabled | `modal.container.color` | `md.sys.color.surface-container` |
| Enabled | `modal.container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Enabled | `separator.color` | `md.sys.color.on-surface` |
| Enabled | `separator.width` | 16dp |
| Enabled | `separator.label-text.type` | `md.sys.typescale.emphasized.display-large` = 57/64 500 tracking -0.25 |
| Enabled | `period-selector.unselected.container.color` | `md.sys.color.surface-container-lowest` |
| Enabled | `period-selector.selected.container.color` | `md.sys.color.primary-container` |
| Enabled | `period-selector.unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `period-selector.selected.label-text.color` | `md.sys.color.on-primary-container` |
| Enabled | `period-selector.unselected.label-text.type` | `md.sys.typescale.title-medium` = 16/24 500 tracking 0.15 |
| Enabled | `period-selector.selected.label-text.type` | `md.sys.typescale.emphasized.title-medium` = 16/24 700 tracking 0.15 |
| Enabled | `modal.period-selector.unselected.shape` | `md.sys.shape.corner.full` = full |
| Enabled | `modal.period-selector.selected.shape` | `md.sys.shape.corner.large` = 16dp |
| Enabled | `modal.period-selector.width` | 56dp |
| Enabled | `modal.period-selector.unselected.state-layer.color` | `md.sys.color.on-surface` |
| Enabled | `modal.period-selector.selected.state-layer.color` | `md.sys.color.on-primary-container` |
| Enabled | `inline.period-selector.width` | 40dp |
| Enabled | `inline.period-selector.selected.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled | `dial.horizontal.period-selector.width` | 100dp |
| Enabled | `dial.horizontal.period-selector.selected.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled | `scroll-field.container.height` | 120dp |
| Enabled | `scroll-field.container.width` | 100dp |
| Enabled | `inline.scroll-field.items.gap` | `md.sys.measurement.space300` = 24dp |
| Enabled | `dial.vertical.scroll-field.container.width` | 132dp |
| Enabled | `dial.face.container.size` | 256dp |
| Enabled | `dial.face.container.color` | `md.sys.color.surface-container-lowest` |
| Enabled | `dial.hour.unselected.label-text.color` | `md.sys.color.on-surface` |
| Enabled | `dial.hour.selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled | `dial.hour.label-text.type` | `md.sys.typescale.body-large` = 16/24 400 tracking 0.5 |
| Enabled | `dial.selector.handle.container.size` | 48dp |
| Enabled | `dial.selector.center.container.size` | 8dp |
| Enabled | `dial.selector.track.width` | 2dp |
| Enabled | `dial.selector.handle.container.color` | `md.sys.color.primary` |
| Enabled | `dial.selector.center.container.color` | `md.sys.color.primary` |
| Enabled | `dial.selector.track.color` | `md.sys.color.primary` |
| Enabled | `dial.selector.transition` | `md.sys.motion.spring.fast.spatial` |
| Enabled | `dial.selector.selected.state-layer.color` | `md.sys.color.on-primary` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.indicator.color` | `md.sys.color.secondary` |
| Focused | `focused.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused | `focused.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

### Anatomy

#### Scroll time picker

> **Figure:** Scroll field; Separator; Period selector; Input mode toggle *(Picture: Diagram identifying the 4 elements of a scroll time picker.)*

#### Input & dial time picker

> **Figure:** Scroll field; Selected active value; Separator; Container; Toggle label button; Period selector label text; Clock dial selector center; Clock dial selector track; Text buttons; Icon button; Clock dial selector container; Clock dial label text; Clock dial container *(Picture: Diagram identifying the 13 elements of a dial and input time picker.)*

### Color

#### Scroll time picker color

> **Figure:** Scroll time picker color roles used for light and dark themes: Surface container lowest; On surface; On surface; Outline; Primary container; On primary container; Surface container lowest; On surface variant; On surface variant *(Picture: Side-by-side light and dark diagrams identifying the 9 different color elements of a scroll time picker.)*

#### Dial & input time picker color

> **Figure:** Dial and input time picker color roles used for light and dark themes: Primary; Primary; On surface; Surface container lowest; Primary container; On primary container; Surface container lowest; On surface variant; Surface container lowest; On surface; Primary; On surface variant; Primary *(Picture: Side-by-side light and dark themed diagrams identifying the 13 different color elements of a dial and input time picker.)*

### States

> **Figure:** States for scroll (default), text input, and AM/PM buttons: Enabled; Hovered; Focused; Pressed; Disabled; Error *(Picture: Digram showing the 4 interactive states of a time picker, in both light theme and dark theme.)*

> **Figure:** States for clock dials: Enabled; Hovered; Focused *(Picture: Digram showing the 3 interactive states of a time picker’s clock dials, in both light and dark theme.)*

### Measurements

#### Inline time picker (input & scroll)

> **Figure:** Scroll time picker padding and size measurements *(Picture: Diagram of scroll time picker measurements.)*

#### Modal time picker (input & scroll)

> **Figure:** Input time picker padding and size measurements *(Picture: Diagram of input time picker measurements.)*

#### Dial time picker (vertical)

> **Figure:** Vertical dial time picker padding and size measurements *(Picture: Diagram of vertical dial time picker measurements.)*

#### Dial time picker (horizontal)

> **Figure:** Horizontal dial time picker padding and size measurements *(Picture: Diagram of horizontal dial time picker measurements.)*

### Baseline

#### Tokens & specs

Select a token set to view in the table's menu. Baseline time picker token sets are organized into dial and input sets. [Learn more about design tokens](/m3/pages/design-tokens)

#### Tokens: Time picker - Input (`md.comp.time-input`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Enabled / Container | `time-input-field.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `time-input-field.container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `period-selector.selected.container.color` | `md.sys.color.tertiary-container` |
| Enabled / Container | `period-selector.container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `period-selector.outline.color` | `md.sys.color.outline` |
| Enabled / Container | `period-selector.outline.width` | 1dp |
| Enabled / Container | `time-input-field.container.width` | 96dp |
| Enabled / Container | `time-input-field.container.height` | 72dp |
| Enabled / Container | `period-selector.container.width` | 52dp |
| Enabled / Container | `period-selector.container.height` | 72dp |
| Enabled / Label text | `time-input-field.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `time-input-field.label-text.font` | `md.sys.typescale.display-medium.font` |
| Enabled / Label text | `time-input-field.label-text.line-height` | `md.sys.typescale.display-medium.line-height` = 52pt |
| Enabled / Label text | `time-input-field.label-text.size` | `md.sys.typescale.display-medium.size` = 45pt |
| Enabled / Label text | `time-input-field.label-text.weight` | `md.sys.typescale.display-medium.weight` = 400 |
| Enabled / Label text | `time-input-field.label-text.tracking` | `md.sys.typescale.display-medium.tracking` = 0pt |
| Enabled / Label text | `time-input-field.label-text.type` | `md.comp.time-input.time-input-field.label-text.font` = 45/52 400 |
| Enabled / Label text | `period-selector.selected.label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled / Label text | `period-selector.unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `period-selector.label-text.font` | `md.sys.typescale.title-medium.font` |
| Enabled / Label text | `period-selector.label-text.line-height` | `md.sys.typescale.title-medium.line-height` = 24pt |
| Enabled / Label text | `period-selector.label-text.size` | `md.sys.typescale.title-medium.size` = 16pt |
| Enabled / Label text | `period-selector.label-text.weight` | `md.sys.typescale.title-medium.weight` = 500 |
| Enabled / Label text | `period-selector.label-text.tracking` | `md.sys.typescale.title-medium.tracking` = 0.15pt |
| Enabled / Label text | `period-selector.label-text.type` | `md.comp.time-input.period-selector.label-text.font` = 16/24 500 tracking 0.15 |
| Enabled / Headline | `headline.color` | `md.sys.color.on-surface-variant` |
| Enabled / Headline | `headline.font` | `md.sys.typescale.label-medium.font` |
| Enabled / Headline | `headline.line-height` | `md.sys.typescale.label-medium.line-height` = 16pt |
| Enabled / Headline | `headline.size` | `md.sys.typescale.label-medium.size` = 12pt |
| Enabled / Headline | `headline.weight` | `md.sys.typescale.label-medium.weight` = 500 |
| Enabled / Headline | `headline.tracking` | `md.sys.typescale.label-medium.tracking` = 0.5pt |
| Enabled / Headline | `headline.type` | `md.comp.time-input.headline.font` = 12/16 500 tracking 0.5 |
| Enabled / Supporting text | `time-input-field.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `time-input-field.supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `time-input-field.supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `time-input-field.supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `time-input-field.supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `time-input-field.supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Supporting text | `time-input-field.supporting-text.type` | `md.comp.time-input.time-input-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Separator | `time-input-field.separator.color` | `md.sys.color.on-surface` |
| Enabled / Separator | `time-input-field.separator.font` | `md.sys.typescale.display-large.font` |
| Enabled / Separator | `time-input-field.separator.line-height` | `md.sys.typescale.display-large.line-height` = 64pt |
| Enabled / Separator | `time-input-field.separator.size` | `md.sys.typescale.display-large.size` = 57pt |
| Enabled / Separator | `time-input-field.separator.weight` | `md.sys.typescale.display-large.weight` = 400 |
| Enabled / Separator | `time-input-field.separator.tracking` | `md.sys.typescale.display-large.tracking` = -0.25pt |
| Enabled / Separator | `time-input-field.separator.type` | `md.comp.time-input.time-input-field.separator.font` = 57/64 400 tracking -0.25 |
| Hovered / Label text | `time-input-field.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / Label text | `period-selector.selected.hover.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered / Label text | `period-selector.unselected.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `time-input-field.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `time-input-field.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `period-selector.selected.hover.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered / State layer | `period-selector.unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `period-selector.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `time-input-field.focus.container.color` | `md.sys.color.primary-container` |
| Focused / Container | `time-input-field.focus.outline.color` | `md.sys.color.primary` |
| Focused / Container | `time-input-field.focus.outline.width` | 2dp |
| Focused / Label text | `time-input-field.focus.label-text.color` | `md.sys.color.on-primary-container` |
| Focused / Label text | `period-selector.selected.focus.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused / Label text | `period-selector.unselected.focus.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `period-selector.selected.focus.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused / State layer | `period-selector.unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `period-selector.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Label text | `period-selector.selected.pressed.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed (ripple) / Label text | `period-selector.unselected.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `period-selector.selected.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed (ripple) / State layer | `period-selector.unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `period-selector.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*1 deprecated token left out.*

#### Tokens: Time picker - Dial (`md.comp.time-picker`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `clock-dial.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `clock-dial.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Enabled / Container | `time-selector.selected.container.color` | `md.sys.color.primary-container` |
| Enabled / Container | `time-selector.unselected.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `time-selector.container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `period-selector.selected.container.color` | `md.sys.color.tertiary-container` |
| Enabled / Container | `period-selector.container.shape` | `md.sys.shape.corner.small` = 8dp |
| Enabled / Container | `period-selector.outline.color` | `md.sys.color.outline` |
| Enabled / Container | `period-selector.outline.width` | 1dp |
| Enabled / Container | `clock-dial.selector.handle.container.color` | `md.sys.color.primary` |
| Enabled / Container | `clock-dial.selector.handle.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `clock-dial.selector.center.container.color` | `md.sys.color.primary` |
| Enabled / Container | `clock-dial.selector.center.container.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `clock-dial.selector.track.container.color` | `md.sys.color.primary` |
| Enabled / Container | `time-selector.container.width` | 96dp |
| Enabled / Container | `time-selector.24h-vertical.container.width` | 114dp |
| Enabled / Container | `time-selector.container.height` | 80dp |
| Enabled / Container | `period-selector.vertical.container.width` | 52dp |
| Enabled / Container | `period-selector.vertical.container.height` | 80dp |
| Enabled / Container | `period-selector.horizontal.container.width` | 216dp |
| Enabled / Container | `period-selector.horizontal.container.height` | 38dp |
| Enabled / Container | `clock-dial.container.size` | 256dp |
| Enabled / Container | `clock-dial.selector.handle.container.size` | 48dp |
| Enabled / Container | `clock-dial.selector.center.container.size` | 8dp |
| Enabled / Container | `clock-dial.selector.track.container.width` | 2dp |
| Enabled / Label text | `time-selector.selected.label-text.color` | `md.sys.color.on-primary-container` |
| Enabled / Label text | `time-selector.unselected.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `time-selector.label-text.font` | `md.sys.typescale.display-large.font` |
| Enabled / Label text | `time-selector.label-text.line-height` | `md.sys.typescale.display-large.line-height` = 64pt |
| Enabled / Label text | `time-selector.label-text.size` | `md.sys.typescale.display-large.size` = 57pt |
| Enabled / Label text | `time-selector.label-text.weight` | `md.sys.typescale.display-large.weight` = 400 |
| Enabled / Label text | `time-selector.label-text.tracking` | `md.sys.typescale.display-large.tracking` = -0.25pt |
| Enabled / Label text | `time-selector.label-text.type` | `md.comp.time-picker.time-selector.label-text.font` = 57/64 400 tracking -0.25 |
| Enabled / Label text | `period-selector.selected.label-text.color` | `md.sys.color.on-tertiary-container` |
| Enabled / Label text | `period-selector.unselected.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `period-selector.label-text.font` | `md.sys.typescale.title-medium.font` |
| Enabled / Label text | `period-selector.label-text.line-height` | `md.sys.typescale.title-medium.line-height` = 24pt |
| Enabled / Label text | `period-selector.label-text.size` | `md.sys.typescale.title-medium.size` = 16pt |
| Enabled / Label text | `period-selector.label-text.weight` | `md.sys.typescale.title-medium.weight` = 500 |
| Enabled / Label text | `period-selector.label-text.tracking` | `md.sys.typescale.title-medium.tracking` = 0.15pt |
| Enabled / Label text | `period-selector.label-text.type` | `md.comp.time-picker.period-selector.label-text.font` = 16/24 500 tracking 0.15 |
| Enabled / Label text | `clock-dial.selected.label-text.color` | `md.sys.color.on-primary` |
| Enabled / Label text | `clock-dial.unselected.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `clock-dial.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `clock-dial.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `clock-dial.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `clock-dial.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `clock-dial.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `clock-dial.label-text.type` | `md.comp.time-picker.clock-dial.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Headline | `headline.color` | `md.sys.color.on-surface-variant` |
| Enabled / Headline | `headline.font` | `md.sys.typescale.label-medium.font` |
| Enabled / Headline | `headline.line-height` | `md.sys.typescale.label-medium.line-height` = 16pt |
| Enabled / Headline | `headline.size` | `md.sys.typescale.label-medium.size` = 12pt |
| Enabled / Headline | `headline.weight` | `md.sys.typescale.label-medium.weight` = 500 |
| Enabled / Headline | `headline.tracking` | `md.sys.typescale.label-medium.tracking` = 0.5pt |
| Enabled / Headline | `headline.type` | `md.comp.time-picker.headline.font` = 12/16 500 tracking 0.5 |
| Enabled / Separator | `time-selector.separator.color` | `md.sys.color.on-surface` |
| Enabled / Separator | `time-selector.separator.font` | `md.sys.typescale.display-large.font` |
| Enabled / Separator | `time-selector.separator.line-height` | `md.sys.typescale.display-large.line-height` = 64pt |
| Enabled / Separator | `time-selector.separator.size` | `md.sys.typescale.display-large.size` = 57pt |
| Enabled / Separator | `time-selector.separator.weight` | `md.sys.typescale.display-large.weight` = 400 |
| Enabled / Separator | `time-selector.separator.tracking` | `md.sys.typescale.display-large.tracking` = -0.25pt |
| Enabled / Separator | `time-selector.separator.type` | `md.comp.time-picker.time-selector.separator.font` = 57/64 400 tracking -0.25 |
| Hovered / Label text | `time-selector.selected.hover.label-text.color` | `md.sys.color.on-primary-container` |
| Hovered / Label text | `time-selector.unselected.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / Label text | `period-selector.selected.hover.label-text.color` | `md.sys.color.on-tertiary-container` |
| Hovered / Label text | `period-selector.unselected.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `time-selector.selected.hover.state-layer.color` | `md.sys.color.on-primary-container` |
| Hovered / State layer | `time-selector.unselected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `time-selector.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `period-selector.selected.hover.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Hovered / State layer | `period-selector.unselected.hover.state-layer.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `period-selector.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Label text | `time-selector.selected.focus.label-text.color` | `md.sys.color.on-primary-container` |
| Focused / Label text | `time-selector.unselected.focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / Label text | `period-selector.selected.focus.label-text.color` | `md.sys.color.on-tertiary-container` |
| Focused / Label text | `period-selector.unselected.focus.label-text.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `time-selector.selected.focus.state-layer.color` | `md.sys.color.on-primary-container` |
| Focused / State layer | `time-selector.unselected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `time-selector.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `period-selector.selected.focus.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Focused / State layer | `period-selector.unselected.focus.state-layer.color` | `md.sys.color.on-surface-variant` |
| Focused / State layer | `period-selector.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Label text | `time-selector.selected.pressed.label-text.color` | `md.sys.color.on-primary-container` |
| Pressed (ripple) / Label text | `time-selector.unselected.pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Label text | `period-selector.selected.pressed.label-text.color` | `md.sys.color.on-tertiary-container` |
| Pressed (ripple) / Label text | `period-selector.unselected.pressed.label-text.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `time-selector.selected.pressed.state-layer.color` | `md.sys.color.on-primary-container` |
| Pressed (ripple) / State layer | `time-selector.unselected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `time-selector.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `period-selector.selected.pressed.state-layer.color` | `md.sys.color.on-tertiary-container` |
| Pressed (ripple) / State layer | `period-selector.unselected.pressed.state-layer.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / State layer | `period-selector.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*3 deprecated tokens left out.*

### Configurations

Vertical and horizontal orientation for dial time picker is the same for expressive and baseline.

##### 24-hour dial time picker

> **Figure:** 24h dial in vertical layout (default on mobile); 24h dial in horizontal layout *(Picture: 2 24-hour baseline time picker dials with vertical and horizontal layouts.)*

##### 12-hour and 24-hour input time pickers

> **Figure:** 12h input; 24h input *(Picture: Compare 12-hour and 24-hour baseline time picker inputs.)*

#### Anatomy

##### Input time picker

> **Figure:** Headline; Time input field separator; Container; Period selector container; Period selector label text; Text buttons; Icon button; Time input field supporting text; Time input field label text; Time input field container *(Picture: Diagram identifying the 10 elements of a baseline input time picker.)*

##### Dial time picker

> **Figure:** Headline; Time selector separator; Container; Period selector container; Period selector label text; Clock dial selector center; Clock dial selector track; Text buttons; Icon button; Clock dial selector container; Clock dial label text; Clock dial container; Time selector label text; Time selector container *(Picture: Diagram identifying the 14 elements of a baseline dial time picker.)*

#### Color

##### Input time picker color

> **Figure:** Input time picker color roles used for light and dark themes: On surface variant; On surface; Surface container highest; On surface; Tertiary container; On tertiary container; Surface container high; Outline; On surface; Primary; On surface variant; On primary container; Primary container *(Picture: Side-by-side light and dark diagrams indicating the 13 different color elements of a time picker input.)*

##### Dial time picker color

> **Figure:** Dial time picker color roles used for light and dark themes: On surface variant; On surface; Surface container highest; On surface; Tertiary container; On tertiary container; Surface container high; Outline; On surface; Primary; On primary; Primary; On surface variant; On surface; Surface container highest; On primary container; Primary container *(Picture: Side-by-side light and dark diagrams identifying the 17 different color elements of a baseline dial time picker.)*

#### States

> **Figure:** Enabled; Hover; Focus; Pressed *(Picture: Digram showing the 4 interactive states of a time picker, in both light theme and dark theme.)*

[States specs can be found in the token module above](/m3/pages/time-pickers/specs#2ccd9809-9246-4667-85fa-7747f4ac7349)

#### Measurements

##### Input time picker

> **Figure:** Time picker input padding and size measurements *(Picture: Diagram of time picker input measurements.)*

| Element | Attribute | Value |
| --- | --- | --- |
| Container | Width | Dynamic |
| Container | Height | Dynamic |
| Container | Headline alignment | Left |
| Container | Top/bottom padding | 24dp |
| Container | Left/right padding | 24dp |
| Time input field container | Width | 96dp |
| Time input field container | Height | 72dp |
| Period selector container | Width | 52dp |
| Period selector container | Height | 72dp |

##### Dial time picker (vertical)

> **Figure:** Vertical dial time picker padding and size measurements *(Picture: Diagram of baseline vertical dial time picker measurements.)*

| Element | Attribute | Value |
| --- | --- | --- |
| Container | Width | Dynamic |
| Container | Height | Dynamic |
| Container | Headline alignment | Left |
| Container | Top/bottom padding | 24dp |
| Container | Left/right padding | 24dp |
| Time selector container | Width | 96dp |
| Time selector container | Width (24h vertical) | 114dp |
| Time selector container | Height | 80dp |
| Period selector container | Width (vertical layout) | 52dp |
| Period selector container | Height (vertical layout) | 80dp |
| Period selector container | Width (horizontal layout) | 216dp |
| Period selector container | Height (horizontal layout) | 38dp |
| Clock dial container | Size | 256dp |
| Clock dial selector handle | Size | 48dp |
| Clock dial selector center | Size | 8dp |
| Clock dial selector track | Width | 2dp |

##### Dial time picker (horizontal)

> **Figure:** Horizontal dial time picker padding and size measurements *(Picture: Diagram of baseline horizontal dial time picker measurements.)*

| Element | Attribute | Value |
| --- | --- | --- |
| Container | Width | Dynamic |
| Container | Height | Dynamic |
| Container | Headline alignment | Left |
| Container | Top/bottom padding | 24dp |
| Container | Left/right padding | 24dp |
| Time selector container | Width | 96dp |
| Time selector container | Width (24h vertical) | 114dp |
| Time selector container | Height | 80dp |
| Period selector container | Width (vertical layout) | 52dp |
| Period selector container | Height (vertical layout) | 80dp |
| Period selector container | Width (horizontal layout) | 216dp |
| Period selector container | Height (horizontal layout) | 38dp |
| Clock dial container | Size | 256dp |
| Clock dial selector handle | Size | 48dp |
| Clock dial selector center | Size | 8dp |
| Clock dial selector track | Width | 2dp |

## Guidelines

> **Figure:** Use the time picker that best complements the available space and existing interaction patterns: Scroll time picker; Input time picker; Dial input picker *(Picture: Full-scale presentation of three time picker variants: scroll, input, and dial.)*

### Usage

Time pickers are used to enter a specific time value, usually hours and minutes. They can be placed inline with other content, on surfaces like bottom sheets, side sheets, menus, or in modal dialogs. Whenever possible, place time pickers inline so surrounding content remains visible.

Time pickers can be used for a wide range of use cases, like:

- Setting an alarm
- Scheduling a meeting
- Choosing a time range

There are three time pickers: **scroll**, **input**, and **dial**.

> **Figure:** A scroll time picker can be used inline to set an alert *(Picture: Scroll time picker setting an alert with an option for recurring alert and additional fields for day of week and AM or PM.)*

#### Scroll time picker

The scroll time picker is a compact way to select time. It’s best placed inline with other content, but can also be used on surfaces like a sheet, menu, or modal dialog.

Use **scroll** time pickers instead of **dial** pickers when you want people to see surrounding content.

**Scroll** time pickers can toggle to **input** time pickers.

> **Figure:** A scroll time picker for a 12-hour clock, with AM/PM selector visible *(Picture: Scroll time picker for a 12-hour clock, with AM/PM selector visible.)*

#### Input time picker

The input time picker uses keyboard entry to input time. Similar to scroll time picker, it can be used inline or modal, on any kind of surface.

Both the **dial** and **scroll** time pickers are built to toggle to **input** time pickers to ensure accessible time entry.

> **Figure:** Input selector for a 12-hour clock, with AM/PM selector *(Picture: Input time picker for a 12-hour clock with the hour field active and highlighted and AM/PM selector visible.)*

#### Dial time picker

Dial time pickers are the most engaging way to select time, but they take up the most space, and are only available in modal dialogs, not inline.

Avoid using dial time pickers for granular time selection, such as milliseconds for a stopwatch application.

**Dial** time pickers can toggle to **input** time pickers.

> **Figure:** When using a 12-hour clock for dial select, numbers only appear in the outer ring *(Picture: Dial time picker for a 12-hour clock with hour 7 selected.)*

#### Toggling to input selector

The input selector can be toggled from either the dial or scroll selector using the keyboard icon button.

Toggle back to dial picker with a clock icon. Toggle back to scroll picker with a swipe icon.

> **Video:** Selecting the keyboard icon switches to direct input. Selecting the dial icon switches back to dial input. *(Picture: Dial time picker with keyboard icon button for toggling to input.)*

#### 24-hour time selection

The time picker should auto-adjust to 24-hour time settings, removing the AM and PM buttons, and adding the inner dial. For dial picker, time moves from 0-11 on the outer dial, switches to 12-23 on the inner dial, and returns to 00 on the outer dial for the 24th hour.

> **Figure:** 24-hour scroll and input time pickers have no AM and PM buttons *(Picture: Time picker with scroll input, with the hour field set to 18 and the minute field set to 30.)*

> **Figure:** 24-hour dial time picker has no AM and PM buttons, and has an inner dial *(Picture: Time picker with dial input selecting hour 20. Hours 0–11 use an outer dial, while hours 13–24 use an inner dial.)*

#### Alternate time selection components

Only use time pickers when any time can be chosen, down to the minute. If people only need to choose from preset times or intervals, consider using a simpler, smaller component like a button group, menu, or combo box.

> **Do:** Use button groups when certain time options are unavailable *(Picture: Button groups listing multiple reservation times, with some missing.)*

> **Do:** Use menus or combo boxes when time options are limited and part of a range *(Picture: A calendar app showing multiple times for a meeting, in 15-minute increments.)*

### Customization

#### Text & containers

Typography can be customized for more expressive time selection experiences, such as stretching, narrowing, and rounding the text.

When using narrower and larger typography, use taller scroll field heights so the surrounding options are at least half-visible.

> **Figure:** Adjust scroll field container height when increasing size of typography *(Picture: Scroll time picker with large, bold, and narrow numerals.)*

#### Color

When customizing color, make sure both active and inactive values maintain the required contrast ratio with the scroll field background.

> **Figure:** When customizing color, maintain proper contrast between the numerals and scroll field *(Picture: Scroll time picker with custom colors applied.)*

#### Container (modal)

When in a modal dialog, the time picker container should always be visible, appearing above other screen elements in front of a scrim.

The container usually isn’t needed when inline with other content.

> **Figure:** Input time picker modal (with a container); Input time picker inline (without a container) *(Picture: 2 input time pickers, with and without containers.)*

#### Input toggle button

An icon button must be present to toggle from a dial or scroll time picker to an input time picker.

If not using the built-in toggle, make sure a toggle is placed nearby.

> **Don't:** Don’t remove the built-in toggle button from dial or scroll time pickers without providing another way to toggle *(Picture: Cropped portion of dial selector without keyboard icon, removing path to input selector.)*

### Placement

#### Inline

Whenever possible, place time pickers inline with content, rather than as a modal dialog. This makes it much easier for people to reference other content on the page when making their decision.

> **Video:** Inline time pickers can be shown and hidden to preserve space when not in use *(Picture: A UI displaying a scroll time picker for the specific time of an event, surrounded by fields for date and setting time zone.)*

#### Menus

On touch devices, when time pickers can't be placed inline, consider using a scroll time picker in a menu.

> **Video:** If inline layout is not possible, use a menu to fully display the time picker *(Picture: Scroll time picker displayed in a menu.)*

#### Modals

Time pickers can be in modal dialogs above a scrim. However, modals should be used rarely, when the UI is too cluttered for more components.

Dial time pickers are only available in modals.

> **Figure:** Modals block all other actions when active, though can save space in a busy UI *(Picture: A modal showing input time picker above a UI filled with fields for event details.)*

### Adaptive design

Scroll and input time pickers can resize to fit the container they’re placed in. Each field should resize evenly.

> **Video:** Scroll fields should expand in larger panes to allow for larger tap targets *(Picture: A calendar app using inline scroll time picker that expands when moving from compact to larger breakpoints.)*

Dial time pickers should swap orientation or variant depending on the breakpoint and available vertical space. Avoid adding scrolling to dial time pickers.

For example:

- At larger breakpoints with more space, swap from the vertical to horizontal dial time picker
- When vertical space is reduced, like rotating a phone, swap to the landscape dial picker to avoid scrolling or cutting off the dial
- When vertical space is very limited, or the interface is zoomed in, swap from dial to a scroll or input time picker

> **Don't:** Don’t cut off the dial time picker. Instead, swap to horizontal orientation, or to another time picker. *(Picture: A dial time picker in vertical configuration, which is too tall for mobile in landscape mode.)*

### Behavior

#### Scroll time pickers

Swipe the scroll fields to select a time value. Values snap into place when released.

Tap the inactive value above or below to navigate to it.

The keyboard icon swaps the component to an input time picker.

> **Video:** The scroll time picker supports both scrolling and direct input *(Picture: Scroll time picker with options to swipe and tap, or select the keyboard icon for direct input.)*

#### Dial time pickers

When the dial time picker is opened, the hour field is selected by default. Once hour is selected by dial, the minutes field will activate to then select minutes by dial.

Selecting either field will reactivate the corresponding dial to select another option.

The keyboard icon swaps the component to an input time picker.

> **Video:** The dial time picker supports both direct and dial input *(Picture: Dial time picker with hour field selected, and keyboard icon to access direct input.)*

#### Input time picker

Select a text field to activate the keyboard entry and input a time value.

Errors should appear below the time picker, and highlight the invalid field with an error color scheme.

> **Figure:** The swipe icon allows the input selector to switch to scroll selector *(Picture: Input time picker with swiping icon to access scroll selector.)*

#### Modals & motion

When appearing in a modal, time pickers use [appearing and disappearing transitions](/m3/pages/dialogs/guidelines#71058dbd-d228-4cd5-95e6-eb39761f4c29) similar to dialogs.

The **OK** button confirms the selection and closes the modal. The **Cancel** button, and interacting on the scrim, dismisses the changes and closes the modal.

> **Video:** **OK** or **Cancel** closes the modal *(Picture: Time picker enter and exit transitions based on dialogs.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Select or enter hours, minutes, seconds, or milliseconds
- Choose between 12-hour or 24-hour clock format
- Enter time selection directly using input fields

### Interaction & style

Material requires time pickers to allow direct time entry through text input in addition to the scroll and dial selector. This toggle is built into the component by default.

Allowing text input makes it easier for those using keyboard inputs rather than touch screens.

> **Figure:** Text input is available for both dial and scroll time pickers *(Picture: Time picker with active manual text input for hours.)*

#### Targets

Targets for a scroll field’s inactive values need to be at least 48dp high.

The tap targets for the AM/PM button and input toggle need to be at least 48x48dp.

> **Figure:** Scroll fields, whether active or inactive, must be at least 48dp high *(Picture: Diagram showing scroll fields' target sizes.)*

Targets for each dial item need to be at least 48x48dp.

> **Figure:** Dial targets should be a minimum of 48x48dp *(Picture: Dial time picker selector specs, selecting hour 7.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** | Focus lands on (non-disabled) time slot, and moves to the next element |
| **Shift** + **Tab** | Focus moves to the previous element |
| **Arrow keys** | Focus moves between hours or minutes, once hour or minute field is selected. When AM/PM radio group is focused, selection moves between AM and PM. Up / down moves to previous / next option in scroll field. |
| **Space** or **Enter** | Activates the (non-disabled) time slot or button. Allows direct entry of numbers in input. Confirms hour and minute for dial, input, and scroll. |

### Labeling elements

The hour and minute fields have different roles depending on the type of time picker.

> **Figure:** On dial time pickers, the fields are toggles, not directly editable text fields *(Picture: Accessibility tag on a dial time picker's hour field lists “Toggle” for the element.)*

> **Figure:** On input time pickers, the fields are text inputs *(Picture: Accessibility tag on an input time picker's hour field lists “Text input” for role.)*

> **Figure:** On scroll time pickers, the fields are rotors *(Picture: Accessibility tag on a scroll time picker's hour field lists “Rotor” for element.)*

The AM/PM buttons use a **radio group** role, as only one can be selected at a time.

> **Figure:** The AM/PM buttons are **radio group**. Selecting one unselects the other. *(Picture: Accessibility tag on the AM button lists “Label: AM, Role: Button.”)*

Each hour on the dial input is listed out of 12 for a 12-hour dial. Minutes are listed out of 60. Examples:

- “Hour 7 of 12”
- “Hour 23”
- “Minute 24 of 60”

> **Figure:** The label on a dial time picker shows the hour out of 12, on a 12-hour dial *(Picture: Accessibility tag on the time picker's dial selector lists "Hour 7 of 12.”)*

| **Element** | **Accessibility label** | **Role (Wiz and Jetpack Compose)** | **Role (Android Views)** |
| --- | --- | --- | --- |
| Hour input | Hour | Text input | Text input |
| Hour scroll | Hour | Rotor (element) | Rotor (element) |
| Hour dial | Hour | Toggle (element) | Toggle (element) |
| Minute input | Minute | Text input | Text input |
| Minute dial | Minute | Rotor (element) | Rotor (element) |
| Minute toggle | Minute | Toggle (element) | Toggle (element) |
| AM/PM selection | AM PM | Radio group | Radio group |
| Picker toggle button | Toggle input picker Toggle dial picker Toggle scroll picker | Button | Button |
| Cancel button | Cancel | Button | Button |
| OK button | OK | Button | Button |
| Clock dial time selection | 12-hour: Hour {Value} of 12 24-hour: Hour {Value} Minutes: Minute {Value} of 60 | Button | Button |

### Navigation

#### Initial focus

Initial focus lands on the hour field.

> **Figure:** The hour field is focused first *(Picture: Dial time picker with hour in focus.)*

#### Dial navigation

**Tab** to move through the hour, minute, and AM/PM options. Use arrow keys to toggle between AM and PM, and **Enter** to select.

**Enter** on the hour or minute field will allow selection of specific numbers. Once focus moves to the dial, it begins on minute 0 or hour 12. **Right** or **Down** will move through hours or minutes clockwise. **Left** or **Up** will move counter-clockwise.

Selecting **Enter** will confirm hour or minute.

> **Video:** **Right** or **Down** moves the dial clockwise. **Left** or **Up** moves the dial counter-clockwise. *(Picture: A dial time picker with Tab and Left key moving the dial selector clockwise.)*
