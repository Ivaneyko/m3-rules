# Text fields

slug: text-fields  |  updated: 2026-12-09T22:00:41.776Z

## Overview

- Text fields commonly appear in forms and dialogs
- Two variants: filled and outlined
- The text field’s state (empty, populated, error) should be visible at a glance
- Keep labels and error messages brief and actionable

> **Figure:** Text fields have an updated color and rounded shape that aligns with expressive *(Picture: Expressive, filled text fields in connected and standard arrangements.)*

### Availability & resources

### M3 Expressive update

The expressive update changed the color, layout, and shape of filled and outlined text fields, and removed the active indicator. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**June 2026**

Variants and naming:

- Updated **filled text field** and **outlined text field** with expressive styles

Expressive styles:

- Removed active indicator
- Updated to fully-round shape from square shape
- Moved label on **outlined text field** to match filled text field placement
- Label text changed from **primary** to **on surface variant**. Filled surface container changed from **container** to **surface container**.

> **Figure:** Filled text field; Outlined text field *(Picture: Expressive filled and outlined text fields.)*

### Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with dynamic color

> **Figure:** Text fields have new color mappings *(Picture: A filled and outlined text field with M3 color mappings.)*

## Specs

### Variants

Filled and outlined text fields have an expressive style with rounded corners, updated colors, and a compact design.

> **Figure:** Filled; Outlined *(Picture: Empty and populated filled and outlined expressive text fields.)*

### Baseline variants

Baseline filled and outlined text field variants are still available to use, but don’t have the latest visual style and shape. [See baseline text field specs](/m3/pages/text-fields/specs#2eefa57b-bf5f-4018-a0b3-68cce9b1f2be)

> **Figure:** Baseline filled text field (1) and outlined text field (2) are supported, but the new expressive text field is recommended for new designs *(Picture: Baseline variants for filled and outlined text fields.)*

| **Variant** | **M3** | **M3 Expressive** |
| --- | --- | --- |
| Filled text field | Available | Available |
| Outlined text field | Available | Available |

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values. [Learn about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Text fields (`md.comp.text-fields`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Layout & typography / Container | `padding.vertical` | `md.sys.measurement.space100` = 8dp |
| Layout & typography / Container | `with-input-text.padding.vertical` | `md.sys.measurement.space200` = 16dp |
| Layout & typography / Container | `padding.horizontal` | `md.sys.measurement.space200` = 16dp |
| Layout & typography / Container | `gap.horizontal` | `md.sys.measurement.space200` = 16dp |
| Layout & typography / Container | `supporting-text.padding.horizontal` | `md.sys.measurement.space200` = 16dp |
| Layout & typography / Container | `supporting-text.gap.horizontal` | `md.sys.measurement.space200` = 16dp |
| Layout & typography / Container | `gap.container-supporting-text` | `md.sys.measurement.space25` = 2dp |
| Layout & typography / Leading icon | `leading-icon.size` | 24dp |
| Layout & typography / Trailing icon button | `trailing-icon.size` | 24dp |
| Layout & typography / Trailing icon button | `container.min-height` | 56dp |
| Layout & typography / Trailing icon button | `label-text.type` | `md.sys.typescale.label-small` = 11/16 500 tracking 0.5 |
| Layout & typography / Trailing icon button | `label-text.without-placeholder.type` | `md.sys.typescale.body-large` = 16/24 400 tracking 0.5 |
| Layout & typography / Trailing icon button | `input-text.type` | `md.sys.typescale.body-large` = 16/24 400 tracking 0.5 |
| Layout & typography / Trailing icon button | `supporting-text.type` | `md.sys.typescale.label-small` = 11/16 500 tracking 0.5 |
| Enabled | `filled.container.color` | `md.sys.color.surface-container` |
| Enabled | `outline.color` | `md.sys.color.outline-variant` |
| Enabled | `outline.width` | 1dp |
| Enabled | `container.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled | `input-text.color` | `md.sys.color.on-surface` |
| Enabled | `input-text.placeholder.color` | `md.sys.color.on-surface-variant` |
| Enabled | `input-text.prefix.color` | `md.sys.color.on-surface` |
| Enabled | `input-text.suffix.color` | `md.sys.color.on-surface` |
| Enabled | `label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled | `leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled | `caret.color` | `md.sys.color.primary` |
| Enabled | `state-layer.color` | `md.sys.color.on-surface` |
| Disabled | `disabled.container.opacity` | 0.1 |
| Disabled | `disabled.active-indicator.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.label-text.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.input-text.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.supporting-text.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.leading-icon.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `disabled.trailing-icon.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.indicator.color` | `md.sys.color.primary` |
| Focused | `focused.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused | `focused.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Error | `error.container.color` | `md.sys.color.error-container` |
| Error | `error.container.outline` | `md.sys.color.error` |
| Error | `error.label-text.color` | `md.sys.color.error` |
| Error | `error.input-text.color` | `md.sys.color.on-surface` |
| Error | `error.input-text.placeholder.color` | `md.sys.color.on-surface-variant` |
| Error | `error.supporting-text.color` | `md.sys.color.error` |
| Error | `error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `error.trailing-icon.color` | `md.sys.color.error` |
| Error | `error.caret.color` | `md.sys.color.error` |
| Error | `error.state-layer.color` | `md.sys.color.on-error` |

### Anatomy

> **Figure:** Container; Leading icon (optional); Label text in empty field; Trailing icon (optional); Supporting text (optional); Suffix (optional); Input text in populated field; Caret; Label text in populated field; Prefix (optional) *(Picture: Diagram labeling the 10 parts of a filled expressive text field’s anatomy.)*

> **Figure:** Outline; Leading icon (optional); Label text in empty field; Trailing icon (optional); Supporting text (optional); Suffix (optional); Input text in populated field; Caret; Label text in populated field; Prefix (optional) *(Picture: Diagram labeling the 10 parts of an outlined expressive text field’s anatomy.)*

#### Optional anatomy & layout

> **Figure:** Empty and populated filled text fields with: Supporting text; Trailing icon; Leading icon; Leading and trailing icons; Prefix; Suffix; Multi-line text field *(Picture: 7 different arrangements of optional anatomy and layouts for empty and populated filled text fields, expressive version.)*

### Color

> **Figure:** Filled and outlined text field color roles used for light and dark themes: Surface container; On surface variant; On surface variant; On surface variant; On surface variant; On surface variant; On surface; Outline; Primary *(Picture: Diagrams of empty and populated expressive text fields, filled and outlined variants, showing 9 color mappings in light and dark themes.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

#### Filled text field

> **Figure:** Enabled (empty); Focused (empty); Hovered (empty); Error (empty); Disabled (empty); Enabled (populated); Focused (populated); Hovered (populated); Error (populated); Disabled (populated) *(Picture: Empty and populated expressive, filled text fields showing enabled, focused, hovered, error, and disabled states.)*

#### Outlined text field

> **Figure:** Enabled (empty); Focused (empty); Hovered (empty); Error (empty); Disabled (empty); Enabled (populated); Focused (populated); Hovered (populated); Error (populated); Disabled (populated) *(Picture: Empty and populated expressive, outlined text fields, showing enabled, focused, hovered, error, and disabled states.)*

### Measurements

> **Figure:** Padding and size measurements for filled expressive text fields; Padding and size measurements for outlined expressive text fields *(Picture: 2 diagrams showing layout values and padding for filled and outlined expressive text fields.)*

#### Customizing text fields

Grouping together related fields can be achieved by adjusting text field corner radius and reducing spacing between text fields.

> **Figure:** Corner radius specifications and spacing for connected fields; Corner radius specifications and spacing for standard fields *(Picture: 2 diagrams showing corner radii and spacing for standard and connected layouts for filled text fields.)*

### Baseline text fields

Baseline text fields provide Material's core functionality. Use expressive text fields for an updated visual style and shape. [Learn more about expressive text fields](/m3/pages/text-fields/specs#754056c9-0f97-4c82-bf13-6cc475a4c831)

#### Tokens & specs

Select a token set to view in the table's menu. Baseline time picker token sets are organized into filled and outlined sets. [Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Text field - Outlined (`md.comp.outlined-text-field`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Outline | `outline.width` | 1dp |
| Enabled / Outline | `outline.color` | `md.sys.color.outline` |
| Enabled / Label text | `label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `label-text.type` | `md.comp.outlined-text-field.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `label-text.populated.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Label text | `label-text.populated.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Leading icon | `leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `leading-icon.size` | 24dp |
| Enabled / Trailing icon | `trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `trailing-icon.size` | 24dp |
| Enabled / Supporting text | `supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Supporting text | `supporting-text.type` | `md.comp.outlined-text-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Input text | `input-text.color` | `md.sys.color.on-surface` |
| Enabled / Input text | `input-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Input text | `input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Input text | `input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Input text | `input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Input text | `input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Input text | `input-text.type` | `md.comp.outlined-text-field.input-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Input text | `input-text.suffix.color` | `md.sys.color.on-surface-variant` |
| Enabled / Input text | `input-text.prefix.color` | `md.sys.color.on-surface-variant` |
| Enabled / Input text | `input-text.placeholder.color` | `md.sys.color.on-surface-variant` |
| Enabled / Caret | `caret.color` | `md.sys.color.primary` |
| Enabled / Caret | `error.focus.caret.color` | `md.sys.color.error` |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Outline | `disabled.outline.width` | 1dp |
| Disabled / Outline | `disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Outline | `disabled.outline.opacity` | 0.12 |
| Disabled / Supporting text | `disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled / Supporting text | `disabled.supporting-text.opacity` | 0.38 |
| Disabled / Input text | `disabled.input-text.color` | `md.sys.color.on-surface` |
| Disabled / Input text | `disabled.input-text.opacity` | 0.38 |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / Leading icon | `hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Outline | `hover.outline.width` | 1dp |
| Hovered / Outline | `hover.outline.color` | `md.sys.color.on-surface` |
| Hovered / Input text | `hover.input-text.color` | `md.sys.color.on-surface` |
| Hovered / Supporting text | `hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.primary` |
| Focused / Leading icon | `focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `focus.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Outline | `focus.outline.width` | 3dp |
| Focused / Outline | `focus.outline.color` | `md.sys.color.primary` |
| Focused / Input text | `focus.input-text.color` | `md.sys.color.on-surface` |
| Focused / Supporting text | `focus.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Error | `error.outline.color` | `md.sys.color.error` |
| Error | `error.label-text.color` | `md.sys.color.error` |
| Error | `error.input-text.color` | `md.sys.color.on-surface` |
| Error | `error.supporting-text.color` | `md.sys.color.error` |
| Error | `error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `error.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.outline.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.label-text.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.input-text.color` | `md.sys.color.on-surface` |
| Error / Focus | `error.focus.supporting-text.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Focus | `error.focus.trailing-icon.color` | `md.sys.color.error` |
| Error / Hover | `error.hover.outline.color` | `md.sys.color.on-error-container` |
| Error / Hover | `error.hover.label-text.color` | `md.sys.color.on-error-container` |
| Error / Hover | `error.hover.input-text.color` | `md.sys.color.on-surface` |
| Error / Hover | `error.hover.supporting-text.color` | `md.sys.color.error` |
| Error / Hover | `error.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Hover | `error.hover.trailing-icon.color` | `md.sys.color.on-error-container` |

*4 deprecated tokens left out.*

#### Tokens: Text field - Filled (`md.comp.filled-text-field`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-small.top` = corners 4dp 4dp 0dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Label text | `label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `label-text.type` | `md.comp.filled-text-field.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `label-text.populated.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Label text | `label-text.populated.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Leading icon | `leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `leading-icon.size` | 24dp |
| Enabled / Trailing icon | `trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `trailing-icon.size` | 24dp |
| Enabled / Active indicator | `active-indicator.height` | 1dp |
| Enabled / Active indicator | `active-indicator.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `supporting-text.type` | `md.comp.filled-text-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Supporting text | `supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Input text | `input-text.color` | `md.sys.color.on-surface` |
| Enabled / Input text | `input-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Input text | `input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Input text | `input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Input text | `input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Input text | `input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Input text | `input-text.type` | `md.comp.filled-text-field.input-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Input text | `input-text.prefix.color` | `md.sys.color.on-surface-variant` |
| Enabled / Input text | `input-text.suffix.color` | `md.sys.color.on-surface-variant` |
| Enabled / Input text | `input-text.placeholder.color` | `md.sys.color.on-surface-variant` |
| Enabled / Caret | `caret.color` | `md.sys.color.primary` |
| Disabled / Container | `disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `disabled.container.opacity` | 0.04 |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Supporting text | `disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled / Supporting text | `disabled.supporting-text.opacity` | 0.38 |
| Disabled / Input text | `disabled.input-text.color` | `md.sys.color.on-surface` |
| Disabled / Input text | `disabled.input-text.opacity` | 0.38 |
| Disabled / Active indicator | `disabled.active-indicator.height` | 1dp |
| Disabled / Active indicator | `disabled.active-indicator.color` | `md.sys.color.on-surface` |
| Disabled / Active indicator | `disabled.active-indicator.opacity` | 0.38 |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Leading icon | `hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Input text | `hover.input-text.color` | `md.sys.color.on-surface` |
| Hovered / Supporting text | `hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Active indicator | `hover.active-indicator.height` | 1dp |
| Hovered / Active indicator | `hover.active-indicator.color` | `md.sys.color.on-surface` |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.primary` |
| Focused / Leading icon | `focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `focus.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Input text | `focus.input-text.color` | `md.sys.color.on-surface` |
| Focused / Supporting text | `focus.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Active indicator | `focus.active-indicator.height` | 2dp |
| Focused / Active indicator | `focus.active-indicator.color` | `md.sys.color.primary` |
| Focused / Active indicator | `focus.active-indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Error | `error.active-indicator.color` | `md.sys.color.error` |
| Error | `error.label-text.color` | `md.sys.color.error` |
| Error | `error.input-text.color` | `md.sys.color.on-surface` |
| Error | `error.supporting-text.color` | `md.sys.color.error` |
| Error | `error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `error.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.active-indicator.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.label-text.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.input-text.color` | `md.sys.color.on-surface` |
| Error / Focus | `error.focus.supporting-text.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Focus | `error.focus.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `error.focus.caret.color` | `md.sys.color.error` |
| Error / Hover | `error.hover.active-indicator.color` | `md.sys.color.on-error-container` |
| Error / Hover | `error.hover.label-text.color` | `md.sys.color.on-error-container` |
| Error / Hover | `error.hover.input-text.color` | `md.sys.color.on-surface` |
| Error / Hover | `error.hover.supporting-text.color` | `md.sys.color.error` |
| Error / Hover | `error.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Hover | `error.hover.trailing-icon.color` | `md.sys.color.on-error-container` |
| Error / Hover | `error.hover.state-layer.color` | `md.sys.color.on-surface` |
| Error / Hover | `error.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |

*1 deprecated token left out.*

#### Tokens: Text field - Select, outlined (`md.comp.outlined-select`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `text-field.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `text-field.container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Container | `text-field.outline.width` | 1dp |
| Enabled / Container | `text-field.outline.color` | `md.sys.color.outline` |
| Enabled / Container | `menu.container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `menu.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Container | `menu.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `menu.container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Container | `menu.list-item.container.height` | 48dp |
| Enabled / Container | `menu.list-item.selected.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Label text | `text-field.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `text-field.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `text-field.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `text-field.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `text-field.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `text-field.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `text-field.label-text.type` | `md.comp.outlined-select.text-field.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `text-field.label-text.populated.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Label text | `text-field.label-text.populated.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Label text | `menu.list-item.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `menu.list-item.label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `menu.list-item.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `menu.list-item.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `menu.list-item.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `menu.list-item.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `menu.list-item.label-text.type` | `md.comp.outlined-select.menu.list-item.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.size` | 24dp |
| Enabled / Leading icon | `text-field.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `text-field.leading-icon.size` | 24dp |
| Enabled / Leading icon | `menu.list-item.with-leading-icon.leading-icon.size` | 24dp |
| Enabled / Leading icon | `menu.list-item.with-leading-icon.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `text-field.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `text-field.trailing-icon.size` | 24dp |
| Enabled / Trailing icon | `menu.list-item.with-trailing-icon.trailing-icon.size` | 24dp |
| Enabled / Trailing icon | `menu.list-item.with-trailing-icon.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Divider | `menu.divider.color` | `md.sys.color.surface-variant` |
| Enabled / Divider | `menu.divider.height` | 1dp |
| Enabled / Supporting text | `text-field.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `text-field.supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `text-field.supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `text-field.supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `text-field.supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `text-field.supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Supporting text | `text-field.supporting-text.type` | `md.comp.outlined-select.text-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Input text | `text-field.input-text.color` | `md.sys.color.on-surface` |
| Enabled / Input text | `text-field.input-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Input text | `text-field.input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Input text | `text-field.input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Input text | `text-field.input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Input text | `text-field.input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Input text | `text-field.input-text.type` | `md.comp.outlined-select.text-field.input-text.font` = 16/24 400 tracking 0.5 |
| Disabled / Container | `text-field.disabled.outline.width` | 1dp |
| Disabled / Container | `text-field.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `text-field.disabled.outline.opacity` | 0.12 |
| Disabled / Label text | `text-field.disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `text-field.disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `text-field.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `text-field.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Supporting text | `text-field.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled / Supporting text | `text-field.disabled.supporting-text.opacity` | 0.38 |
| Disabled / Input text | `text-field.disabled.input-text.color` | `md.sys.color.on-surface` |
| Disabled / Input text | `text-field.disabled.input-text.opacity` | 0.38 |
| Hovered / Container | `text-field.hover.outline.width` | 1dp |
| Hovered / Container | `text-field.hover.outline.color` | `md.sys.color.on-surface` |
| Hovered / Label text | `text-field.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `text-field.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `text-field.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Leading icon | `text-field.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `text-field.hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Input text | `text-field.hover.input-text.color` | `md.sys.color.on-surface` |
| Hovered / Supporting text | `text-field.hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Container | `text-field.focus.outline.width` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Container | `text-field.focus.outline.color` | `md.sys.color.primary` |
| Focused / Label text | `text-field.focus.label-text.color` | `md.sys.color.primary` |
| Focused / Leading icon | `text-field.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `text-field.focus.trailing-icon.color` | `md.sys.color.primary` |
| Focused / Input text | `text-field.focus.input-text.color` | `md.sys.color.on-surface` |
| Focused / Supporting text | `text-field.focus.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Error | `text-field.error.outline.color` | `md.sys.color.error` |
| Error | `text-field.error.label-text.color` | `md.sys.color.error` |
| Error | `text-field.error.input-text.color` | `md.sys.color.on-surface` |
| Error | `text-field.error.supporting-text.color` | `md.sys.color.error` |
| Error | `text-field.error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `text-field.error.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.outline.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.label-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.input-text.color` | `md.sys.color.on-surface` |
| Error / Focus | `text-field.error.focus.supporting-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Focus | `text-field.error.focus.trailing-icon.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.outline.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.label-text.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.input-text.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.supporting-text.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Hover | `text-field.error.hover.trailing-icon.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.state-layer.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |

*4 deprecated tokens left out.*

#### Tokens: Text field - Select, filled (`md.comp.filled-select`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `text-field.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `text-field.container.shape` | `md.sys.shape.corner.extra-small.top` = corners 4dp 4dp 0dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Container | `menu.container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `menu.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Container | `menu.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `menu.container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Container | `menu.list-item.container.height` | 48dp |
| Enabled / Container | `menu.list-item.selected.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Label text | `text-field.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `text-field.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `text-field.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `text-field.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `text-field.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `text-field.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `text-field.label-text.type` | `md.comp.filled-select.text-field.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `text-field.label-text.populated.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Label text | `text-field.label-text.populated.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Label text | `menu.list-item.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `menu.list-item.label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `menu.list-item.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `menu.list-item.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `menu.list-item.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `menu.list-item.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `menu.list-item.label-text.type` | `md.comp.filled-select.menu.list-item.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.size` | 24dp |
| Enabled / Leading icon | `text-field.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `text-field.leading-icon.size` | 24dp |
| Enabled / Leading icon | `menu.list-item.with-leading-icon.leading-icon.size` | 24dp |
| Enabled / Leading icon | `menu.list-item.with-leading-icon.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `text-field.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `text-field.trailing-icon.size` | 24dp |
| Enabled / Trailing icon | `menu.list-item.with-trailing-icon.trailing-icon.size` | 24dp |
| Enabled / Trailing icon | `menu.list-item.with-trailing-icon.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Divider | `menu.divider.color` | `md.sys.color.surface-variant` |
| Enabled / Divider | `menu.divider.height` | 1dp |
| Enabled / Active indicator | `text-field.active-indicator.height` | 1dp |
| Enabled / Active indicator | `text-field.active-indicator.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `text-field.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `text-field.supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `text-field.supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `text-field.supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `text-field.supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `text-field.supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Supporting text | `text-field.supporting-text.type` | `md.comp.filled-select.text-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Input text | `text-field.input-text.color` | `md.sys.color.on-surface` |
| Enabled / Input text | `text-field.input-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Input text | `text-field.input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Input text | `text-field.input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Input text | `text-field.input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Input text | `text-field.input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Input text | `text-field.input-text.type` | `md.comp.filled-select.text-field.input-text.font` = 16/24 400 tracking 0.5 |
| Disabled / Container | `text-field.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `text-field.disabled.container.opacity` | 0.04 |
| Disabled / Label text | `text-field.disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `text-field.disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `text-field.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `text-field.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Supporting text | `text-field.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled / Supporting text | `text-field.disabled.supporting-text.opacity` | 0.38 |
| Disabled / Input text | `text-field.disabled.input-text.color` | `md.sys.color.on-surface` |
| Disabled / Input text | `text-field.disabled.input-text.opacity` | 0.38 |
| Disabled / Active indicator | `text-field.disabled.active-indicator.height` | 1dp |
| Disabled / Active indicator | `text-field.disabled.active-indicator.color` | `md.sys.color.on-surface` |
| Disabled / Active indicator | `text-field.disabled.active-indicator.opacity` | 0.38 |
| Hovered / Label text | `text-field.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `text-field.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `text-field.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Leading icon | `text-field.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `text-field.hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Input text | `text-field.hover.input-text.color` | `md.sys.color.on-surface` |
| Hovered / Supporting text | `text-field.hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Active indicator | `text-field.hover.active-indicator.height` | 1dp |
| Hovered / Active indicator | `text-field.hover.active-indicator.color` | `md.sys.color.on-surface` |
| Focused / Label text | `text-field.focus.label-text.color` | `md.sys.color.primary` |
| Focused / Leading icon | `text-field.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `text-field.focus.trailing-icon.color` | `md.sys.color.primary` |
| Focused / Input text | `text-field.focus.input-text.color` | `md.sys.color.on-surface` |
| Focused / Supporting text | `text-field.focus.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Active indicator | `text-field.focus.active-indicator.height` | 2dp |
| Focused / Active indicator | `text-field.focus.active-indicator.color` | `md.sys.color.primary` |
| Error | `text-field.error.active-indicator.color` | `md.sys.color.error` |
| Error | `text-field.error.label-text.color` | `md.sys.color.error` |
| Error | `text-field.error.input-text.color` | `md.sys.color.on-surface` |
| Error | `text-field.error.supporting-text.color` | `md.sys.color.error` |
| Error | `text-field.error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `text-field.error.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.active-indicator.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.label-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.input-text.color` | `md.sys.color.on-surface` |
| Error / Focus | `text-field.error.focus.supporting-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Focus | `text-field.error.focus.trailing-icon.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.active-indicator.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.label-text.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.input-text.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.supporting-text.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Hover | `text-field.error.hover.trailing-icon.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.state-layer.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |

*4 deprecated tokens left out.*

#### Tokens: Text field - Autocomplete, filled (`md.comp.filled-autocomplete`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `text-field.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `text-field.container.shape` | `md.sys.shape.corner.extra-small.top` = corners 4dp 4dp 0dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Container | `menu.container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `menu.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Container | `menu.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `menu.container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Label text | `text-field.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `text-field.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `text-field.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `text-field.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `text-field.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `text-field.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `text-field.label-text.type` | `md.comp.filled-autocomplete.text-field.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `text-field.label-text.populated.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Label text | `text-field.label-text.populated.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.size` | 24dp |
| Enabled / Leading icon | `text-field.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `text-field.leading-icon.size` | 20dp |
| Enabled / Trailing icon | `text-field.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `text-field.trailing-icon.size` | 24dp |
| Enabled / Active indicator | `text-field.active-indicator.height` | 1dp |
| Enabled / Active indicator | `text-field.active-indicator.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `text-field.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `text-field.supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `text-field.supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `text-field.supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `text-field.supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `text-field.supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Supporting text | `text-field.supporting-text.type` | `md.comp.filled-autocomplete.text-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Input text | `text-field.input-text.color` | `md.sys.color.on-surface` |
| Enabled / Input text | `text-field.input-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Input text | `text-field.input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Input text | `text-field.input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Input text | `text-field.input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Input text | `text-field.input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Input text | `text-field.input-text.type` | `md.comp.filled-autocomplete.text-field.input-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Caret | `text-field.caret.color` | `md.sys.color.primary` |
| Disabled / Container | `text-field.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `text-field.disabled.container.opacity` | 0.04 |
| Disabled / Label text | `text-field.disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `text-field.disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `text-field.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `text-field.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Supporting text | `text-field.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled / Supporting text | `text-field.disabled.supporting-text.opacity` | 0.38 |
| Disabled / Input text | `text-field.disabled.input-text.color` | `md.sys.color.on-surface` |
| Disabled / Input text | `text-field.disabled.input-text.opacity` | 0.38 |
| Disabled / Active indicator | `text-field.disabled.active-indicator.height` | 1dp |
| Disabled / Active indicator | `text-field.disabled.active-indicator.color` | `md.sys.color.on-surface` |
| Disabled / Active indicator | `text-field.disabled.active-indicator.opacity` | 0.38 |
| Hovered / Label text | `text-field.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `text-field.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `text-field.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Leading icon | `text-field.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `text-field.hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Input text | `text-field.hover.input-text.color` | `md.sys.color.on-surface` |
| Hovered / Supporting text | `text-field.hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Active indicator | `text-field.hover.active-indicator.height` | 1dp |
| Hovered / Active indicator | `text-field.hover.active-indicator.color` | `md.sys.color.on-surface` |
| Focused / Label text | `text-field.focus.label-text.color` | `md.sys.color.primary` |
| Focused / Leading icon | `text-field.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `text-field.focus.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Input text | `text-field.focus.input-text.color` | `md.sys.color.on-surface` |
| Focused / Supporting text | `text-field.focus.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Active indicator | `text-field.focus.active-indicator.height` | 2dp |
| Focused / Active indicator | `text-field.focus.active-indicator.color` | `md.sys.color.primary` |
| Error | `text-field.error.active-indicator.color` | `md.sys.color.error` |
| Error | `text-field.error.label-text.color` | `md.sys.color.error` |
| Error | `text-field.error.input-text.color` | `md.sys.color.on-surface` |
| Error | `text-field.error.supporting-text.color` | `md.sys.color.error` |
| Error | `text-field.error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `text-field.error.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.active-indicator.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.label-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.input-text.color` | `md.sys.color.on-surface` |
| Error / Focus | `text-field.error.focus.supporting-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Focus | `text-field.error.focus.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.caret.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.active-indicator.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.label-text.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.input-text.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.supporting-text.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Hover | `text-field.error.hover.trailing-icon.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.state-layer.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |

*13 deprecated tokens left out.*

#### Tokens: Text field - Autocomplete, outlined (`md.comp.outlined-autocomplete`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `text-field.container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `text-field.container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Container | `text-field.outline.width` | 1dp |
| Enabled / Container | `text-field.outline.color` | `md.sys.color.outline` |
| Enabled / Container | `menu.container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `menu.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Container | `menu.container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `menu.container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Enabled / Label text | `text-field.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Label text | `text-field.label-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Label text | `text-field.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Label text | `text-field.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Label text | `text-field.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Label text | `text-field.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Label text | `text-field.label-text.type` | `md.comp.outlined-autocomplete.text-field.label-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Label text | `text-field.label-text.populated.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Label text | `text-field.label-text.populated.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `menu.cascading-menu-indicator.icon.size` | 24dp |
| Enabled / Leading icon | `text-field.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Leading icon | `text-field.leading-icon.size` | 24dp |
| Enabled / Trailing icon | `text-field.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Trailing icon | `text-field.trailing-icon.size` | 24dp |
| Enabled / Supporting text | `text-field.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `text-field.supporting-text.font` | `md.sys.typescale.body-small.font` |
| Enabled / Supporting text | `text-field.supporting-text.line-height` | `md.sys.typescale.body-small.line-height` = 16pt |
| Enabled / Supporting text | `text-field.supporting-text.size` | `md.sys.typescale.body-small.size` = 12pt |
| Enabled / Supporting text | `text-field.supporting-text.weight` | `md.sys.typescale.body-small.weight` = 400 |
| Enabled / Supporting text | `text-field.supporting-text.tracking` | `md.sys.typescale.body-small.tracking` = 0.4pt |
| Enabled / Supporting text | `text-field.supporting-text.type` | `md.comp.outlined-autocomplete.text-field.supporting-text.font` = 12/16 400 tracking 0.4 |
| Enabled / Input text | `text-field.input-text.color` | `md.sys.color.on-surface` |
| Enabled / Input text | `text-field.input-text.font` | `md.sys.typescale.body-large.font` |
| Enabled / Input text | `text-field.input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Enabled / Input text | `text-field.input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Enabled / Input text | `text-field.input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Enabled / Input text | `text-field.input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Enabled / Input text | `text-field.input-text.type` | `md.comp.outlined-autocomplete.text-field.input-text.font` = 16/24 400 tracking 0.5 |
| Enabled / Caret | `text-field.caret.color` | `md.sys.color.primary` |
| Disabled / Container | `text-field.disabled.outline.width` | 1dp |
| Disabled / Container | `text-field.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `text-field.disabled.outline.opacity` | 0.12 |
| Disabled / Label text | `text-field.disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `text-field.disabled.label-text.opacity` | 0.38 |
| Disabled / Leading icon | `text-field.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Disabled / Leading icon | `text-field.disabled.leading-icon.opacity` | 0.38 |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Disabled / Trailing icon | `text-field.disabled.trailing-icon.opacity` | 0.38 |
| Disabled / Supporting text | `text-field.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Disabled / Supporting text | `text-field.disabled.supporting-text.opacity` | 0.38 |
| Disabled / Input text | `text-field.disabled.input-text.color` | `md.sys.color.on-surface` |
| Disabled / Input text | `text-field.disabled.input-text.opacity` | 0.38 |
| Hovered / Container | `text-field.hover.outline.width` | 1dp |
| Hovered / Container | `text-field.hover.outline.color` | `md.sys.color.on-surface` |
| Hovered / Label text | `text-field.hover.label-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / State layer | `text-field.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `text-field.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Leading icon | `text-field.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Trailing icon | `text-field.hover.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Hovered / Input text | `text-field.hover.input-text.color` | `md.sys.color.on-surface` |
| Hovered / Supporting text | `text-field.hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Focused / Container | `text-field.focus.outline.width` | 2dp |
| Focused / Container | `text-field.focus.outline.color` | `md.sys.color.primary` |
| Focused / Label text | `text-field.focus.label-text.color` | `md.sys.color.primary` |
| Focused / Leading icon | `text-field.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Trailing icon | `text-field.focus.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Focused / Input text | `text-field.focus.input-text.color` | `md.sys.color.on-surface` |
| Focused / Supporting text | `text-field.focus.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Error | `text-field.error.outline.color` | `md.sys.color.error` |
| Error | `text-field.error.label-text.color` | `md.sys.color.error` |
| Error | `text-field.error.input-text.color` | `md.sys.color.on-surface` |
| Error | `text-field.error.supporting-text.color` | `md.sys.color.error` |
| Error | `text-field.error.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error | `text-field.error.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.outline.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.label-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.input-text.color` | `md.sys.color.on-surface` |
| Error / Focus | `text-field.error.focus.supporting-text.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Focus | `text-field.error.focus.trailing-icon.color` | `md.sys.color.error` |
| Error / Focus | `text-field.error.focus.caret.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.outline.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.label-text.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.input-text.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.supporting-text.color` | `md.sys.color.error` |
| Error / Hover | `text-field.error.hover.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Error / Hover | `text-field.error.hover.trailing-icon.color` | `md.sys.color.on-error-container` |
| Error / Hover | `text-field.error.hover.state-layer.color` | `md.sys.color.on-surface` |
| Error / Hover | `text-field.error.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |

*13 deprecated tokens left out.*

#### Anatomy

> **Figure:** Leading icon (optional); Label text in populated field; Caret; Input text in populated field; Trailing icon (optional); Focused active indicator; Label text in empty field; Supporting text (optional); Container *(Picture: Diagram labeling the 9 parts of a baseline filled text field’s anatomy.)*

> **Figure:** Leading icon (optional); Label text in populated field; Caret; Input text in populated field; Trailing icon (optional); Focused active indicator; Label text in empty field; Supporting text (optional); Outline *(Picture: Diagram labeling the 9 parts of a baseline outlined text field’s anatomy.)*

#### Color

> **Figure:** Surface container highest; On surface variant; On surface variant; Primary; On surface variant; Primary; Primary; On surface; On surface; Primary; On surface variant; On surface variant *(Picture: Diagrams of empty and populated baseline text fields, filled and outlined variants, showing 12 color mappings.)*

#### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

##### Filled text field

> **Figure:** Enabled (empty); Focused (empty); Hovered (empty); Error (empty); Disabled (empty); Enabled (populated); Focused (populated); Hovered (populated); Error (populated); Disabled (populated) *(Picture: Empty and populated baseline, filled text fields showing enabled, focused, hovered, error, and disabled states.)*

##### Outlined text field

> **Figure:** Enabled (empty); Focused (empty); Hovered (empty); Error (empty); Disabled (empty); Enabled (populated); Focused (populated); Hovered (populated); Error (populated); Disabled (populated) *(Picture: Empty and populated baseline, outlined text fields, showing enabled, focused, hovered, error, and disabled states.)*

#### Measurements

Compared to expressive, filled and outline variants have different text heights and padding measurements for the text field and supporting text.

> **Figure:** Padding and size measurements for filled text field; Padding and size measurements for outlined text field *(Picture: 2 diagrams showing layout values and padding for filled and outlined baseline text fields.)*

| **Attribute** | **Baseline variants** | **Expressive variants** |
| --- | --- | --- |
| Left and right padding inside text field | 12dp | 16dp |
| Supporting text inset padding | 12dp | 16dp |
| Supporting text and character counter top padding | 4dp | 2dp |
| Supporting text height | 16dp | 12dp |
| Corner radius | 4dp | 16dp |

## Guidelines

> **Figure:** Text fields can be standalone or grouped depending on the complexity of the page *(Picture: 2 UIs showing forms with expressive filled text fields in connected and standard arrangements.)*

### Usage

Use a text field for entering text into a UI, such as contact or payment information.

Ideal text field width will vary depending on window size. They should only span full-width on compact windows. Use multiple panes on large and extra-large windows to shorten the fields.

> **Figure:** A text field can be used to enter personal information in a contact form *(Picture: Mobile UI of contact form with several text fields.)*

Filled has a container fill. Outlined has no container fill.

Filled text fields should be used by default. Only use outlined text fields when filled text fields have low contrast.

Use only one kind of text field variant per form.

> **Figure:** Filled text fields have a set container color *(Picture: Side by side view of a populated and unpopulated filled text field.)*

> **Figure:** Outlined text fields have no fill color *(Picture: Side by side view of a populated and unpopulated outlined text field.)*

> **Don't:** Don’t use a filled text field when the background surface is too similar to the container *(Picture: Filled text field with insufficient contrast with container.)*

> **Do:** Use an outlined text field when sharper contrast is needed *(Picture: Outlined text field that gives correct contrast with container.)*

> **Don't:** Don’t use a mix of filled and outlined text fields in the same page *(Picture: Filled text fields with one outlined text field on the same form.)*

### Layout

A text field can display input text in different layouts:

- **Single-line text** scrolls horizontally as text reaches the edge. Don't use when a long response is needed.
- **Multi-line text** grows vertically as text is entered. Use to keep initial layouts compact while adapting to changing size.
- **Fixed-height text** maintains an expanded vertical length. On web, use instead of multi-line fields to encourage longer responses.

> **Video:** **Single-line** allows the text string to continue horizontally without adding vertical length *(Picture: Text field with very long input text that scrolls sideways.)*

> **Video:** **Multi-line** adds vertical length as needed *(Picture: Text field with very long input text that wraps into a second line, expanding the text field container.)*

> **Video:** **Fixed height** maintains longer vertical length, and scrolls as needed *(Picture: Text area with enough space to allow a very long input text to wrap into a second line without the need to expand the container.)*

#### Space for text between standard fields

Spacing between standard text fields should be consistent and balanced. The minimum space of 20dp allows for error messages and supporting text without shifting surrounding content.

> **Figure:** The 20dp space between fields leaves room for necessary text *(Picture: Standard text fields with 20dp spacing between each field.)*

#### Label text

Text fields need label text to inform people what information is requested. Don’t truncate label text or wrap it to multiple lines.

Label text should:

- Always be visible
- Align with the input text
- Be short and clear
- Sit vertically centered
- Move to the top of the container when focused or filled

> **Video:** Label text should always be visible. When the field is selected, the label text moves from the middle of the text field to the top on both filled and outlined. *(Picture: Animation of 2 text fields’ label text changing position when empty and populated.)*

> **Don't:** Don’t truncate label text. Keep it short, clear, and fully visible. *(Picture: Text field label text that’s too long to fully display inside the text field container.)*

> **Don't:** Don’t allow label text to extend multiple lines *(Picture: Text field with very long label text split into 2 lines.)*

#### Indicating required text fields

All required fields must be clearly identified. This can be accomplished by:

- A note explaining all fields are required or optional
- "Required" or “Optional” as supporting text
- Adding an asterisk to required fields, and an explanation of the asterisk, ideally in the same color

> **Figure:** When most text fields in a form are required, indicate optional fields using supporting text *(Picture: Mobile UI of a contact form showing supporting text below the text field, indicating an input is required.)*

> **Figure:** Supporting text can mark required fields *(Picture: A text field listing apartment or suite as required through use of supporting text.)*

#### Prefix & suffix text

Use prefix and suffix text to show entry limits and what kind of information is required. Input text can be right aligned when using a suffix.

> **Figure:** Prefix text can include icons, like a currency symbol *(Picture: Text field with a currency prefix before the input text.)*

> **Figure:** Suffix text can show units of measure, like a maximum allowable amount *(Picture: Text field with a suffix after the input text indicating a maximum input of 100.)*

> **Figure:** Suffix text can display fixed details after input text, like an email domain *(Picture: Text field with a suffix after the input text indicating an email address.)*

#### Supporting text & counters

Supporting text should ideally be one line, but can wrap to multiple lines. It should always be visible.

Use character or word counters when text fields have length limits.

> **Figure:** Length limits should appear as character or word counters *(Picture: A text field with supporting text on the leading edge and a character counter aligned on the trailing edge.)*

#### Read-only fields

Read-only text fields display pre-filled text that can’t be edited.

Use supporting text to mark as read-only.

> **Figure:** A read-only text field can’t be altered *(Picture: Read-only filled text field.)*

#### Error text

Replace supporting text with error text when a text field is invalid. This maintains layout height without pushing content down.

When adding error text:

- If only one error is possible, error text should describe how to fix it
- If multiple errors are possible in the same field, error text should describe how to fix the most likely error

> **Video:** Error text replaces supporting text, explaining how to fix the entry *(Picture: Mobile UI of a sign up form indicating an invalid entry, and a hint on how to resolve appearing as supporting text below the container.)*

> **Don't:** Don't add error text in addition to supporting text, as it shifts content *(Picture: Mobile UI of a sign up form with an invalid text field entry. The regular supporting text remains above the error message.)*

> **Caution:** Longer errors can wrap to multiple lines as long as spacing between fields adjusts automatically. Avoid very long errors. *(Picture: Mobile UI of a sign up form with an invalid text field entry. The error message wraps to 2 lines.)*

#### Error icon

Use an error icon when showing an error state. This provides an additional indicator.

> **Figure:** The error icon can serve as a second visual indicator for errors *(Picture: Filled text field with error message and trailing error icon.)*

#### Icons & images

Icons, buttons, and images can be added to text fields. Common use cases:

1. **Icon button** Text fields can have nested icon buttons for actions like date pickers or microphone input. Make sure the button and text field both meet minimum tap targets.
2. **Success and error icons**
3. **Clear text** A clear icon button is part of the text field by default.
4. **Start voice input** A microphone icon indicates voice input is available.
5. **Dropdown arrow for a menu** A dropdown arrow indicates that a text field has a nested selection menu.
6. **Image** An image can help contextualize the required input, such as a credit card type. Images must be 24dp in height, allowing for optimal top and bottom padding within the field.

> **Figure:** Icon signifier; Success or error icon; Clear icon; Voice input icon; Dropdown arrow icon; Image *(Picture: Side by side view of text fields with different icons and images as leading and trailing elements within the container.)*

### Adaptive design

#### Large screen layouts

Text fields shouldn’t span the full width of expanded, large, or extra-large breakpoints, as it impacts readability.

Instead, consider using columns, multi-pane layouts, or containers to limit the maximum width of the text field.

> **Don't:** At expanded or larger breakpoints, avoid long, full-width text fields *(Picture: Large breakpoint with text fields spanning the complete width of the screen.)*

> **Do:** At compact breakpoints, text fields can span the full width of a window *(Picture: Compact UI for creating a new album with text fields spanning the entire width.)*

> **Do:** For medium and expanded breakpoints, text fields should be bound by flexible margins, containers, or placed alongside other elements *(Picture: Larger breakpoint showing text fields bordered by image to contain width.)*

#### RTL languages

All elements of the text field, including text entry and icon placement, should be reversed in right-to-left (RTL) languages.

Only reverse icon symbols according to the [bidirectionality & RTL guidelines](/m3/pages/bidirectionality-rtl).

> **Figure:** In RTL languages, text should input from the right, and icon placement should be flipped. Shown in English as an example. *(Picture: A RTL text field with icon and supporting text flipped in position.)*

### Connected text fields

Text fields can be customized to group a small number of related text fields together, making content easier to digest.

Note: This behavior is not built into the component itself. It must be set for each use.

> **Figure:** Connected fields create relationships between similar kinds of content *(Picture: 2 UIs showing sign-in and account creation forms using connected text fields to group personal information.)*

Only group three text fields or fewer. If more fields are needed, use drop down fields for additional options.

> **Do:** Group three or fewer text fields together *(Picture: 3 connected text fields with related information.)*

> **Don't:** Avoid grouping more than three text fields *(Picture: A contact form with 5 connected text fields.)*

#### Don’t group error text for multiple connected fields

Error text on connected fields should appear below the impacted text field, pushing down the next connected field.

Once the error is resolved, the text fields should reconnect.

> **Figure:** Errors in connected fields still appear beneath each field *(Picture: Connected text fields with error text pushing apart two rows of fields.)*

#### Connected text fields only have one line of error text

Error text on connected text fields must be one line only.

If the error text looks like it may wrap to a second line, use standard text fields instead.

> **Don't:** If a second line of error text is needed, don’t connect the text fields *(Picture: Error text on a connected field incorrectly wraps to a second line.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Navigate to and activate a text field
- Input information into a text field
- Receive and understand supporting text and error messages
- Navigate to and select interactive icons

### Interaction & style

An active state is shown by:

- Cursor and cancel icon appearing
- Label moving upward

> **Figure:** For both filled (1) and outlined (2), the label moves to the edge of the container when active *(Picture: 2 filled text fields both empty and populated, with label position, cancel icon, and cursor indicating active states.)*

Label and input text must provide at least 4:5:1 contrast with the background and container color. Icons must provide at least 3:1 contrast.

> **Do:** Make sure the label text has a minimum contrast of 4:5:1 with the background, and icons have a minimum contrast of 3:1 *(Picture: A filled text field with label text that passes the minimum contrast of 4:5:1 for text, and 3:1 for icons.)*

> **Don't:** Don't choose colors that won't pass Material's minimum contrast of 4:5:1 for label text, or 3:1 for icons *(Picture: A filled text field with label text that fails the minimum contrast of 4:5:1 for text, and 3:1 for icons.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Focus lands on leading icon button, if present, then text field. Skips focus if disabled. |

### Labeling elements

The accessibility label for a text field is the same as the text field label text. The role is **Input field**.

> **Figure:** A text field’s label should include its UI text *(Picture: The text field and accessibility label are both “email,” with “input field” as role.)*

#### Icons & buttons

Icon button labels should explain the action, like **Show password**, or **Hide password**.

When an icon isn’t a button, label the status or intent, like **Error**.

> **Figure:** When a text field’s trailing icon acts as a button, the accessibility label should clarify its function, while the role explains the component type *(Picture: The trailing icon’s accessibility label is “show password.” The role is “button.”)*

#### Supporting text

Supporting text should be included as helper text description, like the **aria-describedby** field on web.

As a fallback, the main label can contain both label text and supporting text.

> **Figure:** Include a text field’s supporting text in a separate accessibility label *(Picture: A text field’s accessibility label reads has “contact email,” for label, “input field” for role, and “enter a company email address” for description.)*

#### Errors

When there’s an error, the role is **Alert**, and supporting text is replaced by an error message.

> **Figure:** Text field error messages should use an **Alert** role *(Picture: The text field accessibility label is: UI text “Enter a 5-digit zip code.” The role is “Alert.”)*

#### Counters

The character counter's accessibility label tells people how many characters they can enter into the text field.

> **Figure:** The character counter’s label should include current characters and total allowable characters *(Picture: A character counter's accessibility label reads: “Character count, 148 of 200 characters entered.”)*

#### Asterisks in required fields

Asterisks can be used to mark required fields.

When using an asterisk in the label text, include it in the accessibility label.

> **Figure:** Include an asterisk in accessibility label if it’s included in the label text *(Picture: Accessibility label reads: “Username.” The role is “input field.”)*
