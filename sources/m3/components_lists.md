# Lists

slug: lists  |  updated: 2026-12-08T13:03:06.128Z

## Overview

- Use lists to help people find a specific item and act on it
- Order list items in logical ways, like alphabetical or numerical
- Keep items short and easy to scan
- Show icons, text, and actions in a consistent format
- Choose between standard and segmented styles

> **Figure:** A list item's label text, supporting text, image, and trailing icon can be customized to create a variety of lists *(Picture: 1 list contains 3 items, each with a label text, supporting text, and trailing text. A music app shows list items with leading images.)*

### Availability & resources

### M3 Expressive update

Lists have a new segmented visual style, improved selection treatment, and support for slots. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**December 2025**

Variants:

- Added **expressive** list
  - Recommended for new designs

- List (baseline) is still available

New visual styles:

- Standard or segmented
- Highlighted selection states
- Flexible slots

Supported platforms:

- [Android Views (MDC-Android)](https://github.com/material-components/material-components-android/blob/master/docs/components/List.md#m3-expressive)
- [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#ListItem%28kotlin.Function0,androidx.compose.ui.Modifier,kotlin.Function0,kotlin.Function0,kotlin.Function0,kotlin.Function0,androidx.compose.material3.ListItemColors,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp%29)

> **Figure:** Expressive lists feature improved selection states *(Picture: 2 party planning lists with 2 completed list items each. In 1 list, the selected items are highlighted.)*

### Differences from M2 to M3 baseline

- **Color:** New color mappings and compatibility with dynamic color
- **Layout:** Padding and spacing rules are updated to be more consistent
- **Height:** The tallest element within a list item determines the list item’s height - either 56dp, 72dp, or 88dp
- **Alignment:**
  - In most cases, elements in a list item are middle-aligned
  - If a list is 88dp or larger, or contains three or more lines of text, elements are top-aligned

> **Figure:** M2: Non-standard heights and alignments *(Picture: 3 variants of lists in M2.)*

> **Figure:** M3 (baseline): Standardized heights and alignments *(Picture: 3 variants of lists in M3 baseline.)*

## Specs

### Variants

#### Expressive lists

Use the expressive list variant for more flexible styling, highlighted selection states, and customizable slots.

> **Figure:** An **expressive list** has a segmented style and round corners *(Picture: 2 expressive lists: a photos list on a tablet, and a song list on mobile.)*

#### Baseline lists

Baseline lists are still available to use, but don’t have the latest visual style, selection treatment, and slot functionality.

On web, expressive lists are built on top of baseline lists.

[See baseline list specs](/m3/pages/lists/specs#94cf7f4d-fe29-4fab-9aae-a99e9b754329)

> **Figure:** **Baseline list items** have square corners and standard colors *(Picture: 3 baseline list items with square corners.)*

| **Variants** | **M3** | **M3 Expressive** |
| --- | --- | --- |
| Lists (expressive) | -- | Available |
| Lists (baseline) | Available | Not recommended. Use expressive lists instead. |

### Configurations

#### Styles

The standard and segmented styles are a visual choice, and don’t affect a list’s behavior.

> **Figure:** Standard; Segmented *(Picture: A standard list and segmented list in dark mode.)*

#### List selection

A list can have only one selection mode at a time. For example, a single-action list can change to a multi-select list, but can’t be both at once.

> **Figure:** In a **single-action list**, each item is a single tappable area *(Picture: A single-action list with 4 items and no additional actions.)*

> **Figure:** **Multi-action list** items include a primary action, and one or more secondary actions *(Picture: A list with 4 items. Each item has 2 trailing icons for additional actions.)*

> **Figure:** A **single-select list** *(Picture: A list with radio buttons and 1 item selected.)*

> **Figure:** A **multi-select list** *(Picture: A list with checkboxes and 2 items selected.)*

#### List interactions

Lists can:

- [Expand and collapse](/m3/pages/lists/guidelines#90a236ee-b587-4361-8911-34006f25a6f1)
- [Swipe to reveal](/m3/pages/lists/guidelines#01204f7d-ce32-4739-aece-e95db24858c9)*

[More on list interaction accessibility](/m3/pages/lists/accessibility#a6f937f5-3e1f-4db4-ba35-ac6dd9fef140)

> **Video:** A list can **expand** to include multiple items *(Picture: 1 list item expands into a list with 6 items, then collapses.)*

> **Figure:** A list item can be **swiped** to reveal more actions *(Picture: A list item is swiped, and reveals 3 more actions.)*

| **Category** | **Configuration** | **M3** | **M3 Expressive** |
| --- | --- | --- | --- |
| Styles | Standard | Available | Available |
| Styles | Segmented | -- | Available |
| Selection modes | Single-action, multi-action, single-select, multi-select | Available | Available |
| Interactions | Expand, swipe* | Available | Available |

* Swipe-to-reveal interactions are only available on Android Views

### Tokens & specs

Use the table's menu to select a token set. The **common** set combines baseline tokens with new expressive shapes and sizes. The **expand** set has tokens for the expand interaction. [Learn about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: List - Common (`md.comp.list`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color / Enabled | `list-item.container.color` | `md.sys.color.surface` |
| Color / Enabled | `list-item.segmented.container.color` | `md.sys.color.surface` |
| Color / Enabled | `list-item.label-text.color` | `md.sys.color.on-surface` |
| Color / Enabled | `list-item.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.overline.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.unselected.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled | `list-item.trailing-supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.leading-avatar.color` | `md.sys.color.primary-container` |
| Color / Enabled | `list-item.leading-avatar-label.color` | `md.sys.color.on-primary-container` |
| Color / Enabled | `list-item.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Color / Disabled | `list-item.disabled.state-layer.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.state-layer.opacity` | 0.1 |
| Color / Disabled | `list-item.disabled.label-text.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.label-text.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.supporting-text.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.overline.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.overline.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.leading-icon.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.trailing-icon.opacity` | 0.38 |
| Color / Hovered | `list-item.hover.state-layer.color` | `md.sys.color.on-surface` |
| Color / Hovered | `list-item.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Hovered | `list-item.hover.label-text.color` | `md.sys.color.on-surface` |
| Color / Hovered | `list-item.hover.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Hovered | `list-item.hover.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Focused | `list-item.focus.state-layer.color` | `md.sys.color.on-surface` |
| Color / Focused | `list-item.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Color / Focused | `list-item.focus.label-text.color` | `md.sys.color.on-surface` |
| Color / Focused | `list-item.focus.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Focused | `list-item.focus.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Color / Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Color / Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Color / Pressed (ripple) | `list-item.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Color / Pressed (ripple) | `list-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Pressed (ripple) | `list-item.pressed.label-text.color` | `md.sys.color.on-surface` |
| Color / Pressed (ripple) | `list-item.pressed.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Pressed (ripple) | `list-item.pressed.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Dragged (baseline only) | `list-item.dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Color / Dragged (baseline only) | `list-item.dragged.label-text.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Dragged (baseline only) | `list-item.dragged.state-layer.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Color / Dragged (baseline only) | `list-item.selected.dragged.state-layer.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Color / Dragged (baseline only) | `list-item.dragged.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.dragged.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.container.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.container.color` | `md.sys.color.secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.container.opacity` | 0.38 |
| Color / Enabled - Selected | `list-item.selected.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.label-text.color` | `md.sys.color.on-surface` |
| Color / Pressed - Selected | `list-item.selected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.supporting-text.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.label-text.opacity` | 0.38 |
| Color / Pressed - Selected | `list-item.selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Enabled - Selected | `list-item.selected.trailing-supporting-text.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Color / Pressed - Selected | `list-item.selected.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Enabled - Selected | `list-item.selected.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.supporting-text.opacity` | 0.38 |
| Color / Pressed - Selected | `list-item.selected.pressed.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-supporting-text.color` | `md.sys.color.on-surface` |
| Color / Pressed - Selected | `list-item.selected.pressed.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.overline.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-supporting-text.opacity` | 0.38 |
| Color / Disabled - Selected | `list-item.selected.disabled.overline.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.overline.opacity` | 0.38 |
| Color / Disabled - Selected | `list-item.selected.disabled.state-layer.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.state-layer.opacity` | 0.1 |
| Color / Disabled - Selected | `list-item.selected.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.leading-icon.opacity` | 0.38 |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-icon.opacity` | 0.38 |
| Color / Focused - Selected | `list-item.selected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Color / Focused - Selected | `list-item.selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Color / Focused - Selected | `list-item.selected.focus.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Focused - Selected | `list-item.selected.focus.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Focused - Selected | `list-item.selected.focus.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Hovered - Selected | `list-item.selected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Color / Hovered - Selected | `list-item.selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Hovered - Selected | `list-item.selected.hover.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Hovered - Selected | `list-item.selected.hover.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Hovered - Selected | `list-item.selected.hover.trailing-icon.color` | `md.sys.color.on-surface` |
| Spacing | `list-item.leading-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `list-item.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `list-item.top-space` | `md.sys.measurement.space125` = 10dp |
| Spacing | `list-item.bottom-space` | `md.sys.measurement.space125` = 10dp |
| Spacing | `list-item.between-space` | `md.sys.measurement.space150` = 12dp |
| Spacing | `divider.leading-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `divider.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `divider.top-space` | `md.sys.measurement.space0` = 0dp |
| Spacing | `divider.bottom-space` | `md.sys.measurement.space0` = 0dp |
| Spacing | `segmented.gap` | `md.sys.measurement.space25` = 2dp |
| Shape | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.container.shape` | `md.sys.shape.corner.none` = 0dp |
| Shape | `list-item.container.expressive.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Shape | `list-item.disabled.container.expressive.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Shape | `list-item.hovered.container.expressive.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape | `list-item.focused.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.pressed.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.dragged.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.disabled.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.hovered.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.focused.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.pressed.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.dragged.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.leading-avatar.shape` | `md.sys.shape.corner.full` = full |
| Shape | `list-item.leading-video.shape` | `md.sys.shape.corner.small` = 8dp |
| Shape | `list-item.leading-image.shape` | `md.sys.shape.corner.none` = 0dp |
| Shape | `list-item.leading-image.expressive.shape` | `md.sys.shape.corner.small` = 8dp |
| Shape | `list-item.selected.container.shape` | `md.sys.shape.corner.large` = 16dp |
| Size and typography | `list-item.leading-avatar-label.type` | `md.comp.list.list-item.leading-avatar-label.font` = 16/24 500 tracking 0.15 |
| Size and typography | `list-item.leading-avatar.size` | 40dp |
| Size and typography | `list-item.leading-avatar-label.font` | `md.sys.typescale.title-medium.font` |
| Size and typography | `list-item.leading-avatar-label.line-height` | `md.sys.typescale.title-medium.line-height` = 24pt |
| Size and typography | `list-item.leading-avatar-label.size` | `md.sys.typescale.title-medium.size` = 16pt |
| Size and typography | `list-item.leading-avatar-label.tracking` | `md.sys.typescale.title-medium.tracking` = 0.15pt |
| Size and typography | `list-item.leading-avatar-label.weight` | `md.sys.typescale.title-medium.weight` = 500 |
| Size and typography | `list-item.leading-icon.size` | 24dp |
| Size and typography | `list-item.leading-icon.expressive.size` | 20dp |
| Size and typography | `list-item.leading-image.width` | 56dp |
| Size and typography | `list-item.leading-image.height` | 56dp |
| Size and typography | `list-item.leading-video.width` | 100dp |
| Size and typography | `list-item.small.leading-video.width` | 100dp |
| Size and typography | `list-item.small.leading-video.height` | 56dp |
| Size and typography | `list-item.large.leading-video.width` | 114dp |
| Size and typography | `list-item.large.leading-video.height` | 64dp |
| Size and typography | `list-item.one-line.container.height` | 56dp |
| Size and typography | `list-item.two-line.container.height` | 72dp |
| Size and typography | `list-item.three-line.container.height` | 88dp |
| Size and typography | `list-item.trailing-icon.size` | 24dp |
| Size and typography | `list-item.trailing-icon.expressive.size` | 20dp |
| Size and typography | `list-item.label-text.type` | `md.comp.list.list-item.label-text.font` = 16/24 400 tracking 0.5 |
| Size and typography | `list-item.label-text.font` | `md.sys.typescale.body-large.font` |
| Size and typography | `list-item.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Size and typography | `list-item.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Size and typography | `list-item.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Size and typography | `list-item.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Size and typography | `list-item.trailing-supporting-text.type` | `md.comp.list.list-item.trailing-supporting-text.font` = 11/16 500 tracking 0.5 |
| Size and typography | `list-item.trailing-supporting-text.font` | `md.sys.typescale.label-small.font` |
| Size and typography | `list-item.trailing-supporting-text.line-height` | `md.sys.typescale.label-small.line-height` = 16pt |
| Size and typography | `list-item.trailing-supporting-text.size` | `md.sys.typescale.label-small.size` = 11pt |
| Size and typography | `list-item.trailing-supporting-text.tracking` | `md.sys.typescale.label-small.tracking` = 0.5pt |
| Size and typography | `list-item.trailing-supporting-text.weight` | `md.sys.typescale.label-small.weight` = 500 |
| Size and typography | `list-item.supporting-text.type` | `md.comp.list.list-item.supporting-text.font` = 14/20 400 tracking 0.25 |
| Size and typography | `list-item.supporting-text.font` | `md.sys.typescale.body-medium.font` |
| Size and typography | `list-item.supporting-text.line-height` | `md.sys.typescale.body-medium.line-height` = 20pt |
| Size and typography | `list-item.supporting-text.size` | `md.sys.typescale.body-medium.size` = 14pt |
| Size and typography | `list-item.supporting-text.tracking` | `md.sys.typescale.body-medium.tracking` = 0.25pt |
| Size and typography | `list-item.supporting-text.weight` | `md.sys.typescale.body-medium.weight` = 400 |
| Size and typography | `list-item.overline.type` | `md.comp.list.list-item.overline.font` = 11/16 500 tracking 0.5 |
| Size and typography | `list-item.overline.font` | `md.sys.typescale.label-small.font` |
| Size and typography | `list-item.overline.line-height` | `md.sys.typescale.label-small.line-height` = 16pt |
| Size and typography | `list-item.overline.size` | `md.sys.typescale.label-small.size` = 11pt |
| Size and typography | `list-item.overline.tracking` | `md.sys.typescale.label-small.tracking` = 0.5pt |
| Size and typography | `list-item.overline.weight` | `md.sys.typescale.label-small.weight` = 500 |

*6 deprecated tokens left out.*

#### Tokens: List - Expand (`md.comp.list.expand`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color | `expanded.list-item.container.color` | `md.sys.color.surface` |
| Color | `expanded.list-item.segmented.container.color` | `md.sys.color.surface` |
| Color | `collapsed.list-item.trailing-icon.container.color` | `md.sys.color.surface` |
| Color | `collapsed.list-item.trailing-icon.icon.color` | `md.sys.color.on-surface` |
| Color | `expanded.list-item.trailing-icon.container.color` | `md.sys.color.surface-container` |
| Color | `expanded.list-item.trailing-icon.icon.color` | `md.sys.color.on-surface` |
| Shape | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `trailing-icon.shape` | `md.sys.shape.corner.full` = full |

### Anatomy

> **Figure:** Container and label text are required. All other elements are optional: Container; Overline; Label text; Trailing text; Supporting text; Trailing icon; Divider; Leading avatar; Leading icon; Leading media - image or video *(Picture: Diagram with 10 elements that can be included in lists.)*

#### Flexibility & slots

The [M3 Design Kit](https://www.figma.com/community/file/1035203688168086460) includes lists with custom slots for designing flexible item layouts. Think of a custom list as a container with three different slots: leading, content, and trailing. Each slot can hold a different element.

##### **Slot accessibility**

Slots are not accessible by default. Consider the following:

- Elements must follow the rules, structure, and interaction patterns for lists
- Use standard list item padding
- Target size must be at least 48x48dp
- Don't add interactive elements that make the list item difficult to navigate, especially for people using screen readers

[More on required accessibility guidelines](/m3/pages/lists/accessibility#538f23f7-689c-4516-bfc8-5f6933a43f5e)

> **Caution:** Reserve the use of slots for use cases that maintain the list’s accessibility and functionality Leading slot; Content slot; Trailing slot *(Picture: A diagram with leading, content, and trailing slots.)*

**Caution:** Slots require custom code implementation that you must create and maintain

The **leading** and **trailing** slot positions must be a smaller width than the **content** section.

1. **Leading slots** can contain:

- Elements: Avatar, checkbox, icon, image, radio button, switch, or video thumbnail
- Customizations: Badge* or larger image

2. **Content slots** must be the largest-width slot and can contain:

- Default content: Label text, supporting text
- Optional add-ons: Badge*, icon, in-line label, or more text elements
- Avoid long lines of text to preserve readability

3. **Trailing slots** can contain:

- Elements: Checkbox, icon, icon button, radio button, or switch
- Trailing text

* Adding badges isn't supported on web

> **Figure:** The content slot must be the largest section, placed in the middle of the list item *(Picture: Slot diagram showing slot placement in the middle of the list.)*

##### Selection lists

For selection lists, use only one selection interaction per list item.

> **Do:** Use only one selection interaction per list item *(Picture: A selected list item with a checkmark in the leading slot.)*

> **Don't:** Don't use multiple selection interactions in one item *(Picture: A selected list item with both a checkmark in the leading slot and a bookmark in the trailing slot.)*

### Color

> **Figure:** List color roles used for light and dark themes: Surface; On surface variant; On surface; On surface variant; On surface variant; On surface variant; Outline variant; Primary container; On primary container; On surface variant *(Picture: 10 list element color roles in light mode and dark mode.)*

### States

States are visual representations used to communicate the status of a component or an interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

[More on list focus](/m3/pages/lists/accessibility#f7e067e1-722f-40c5-a95a-63929869bf3e)

#### Default list items

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed; Dragged *(Picture: 6 default list states in light and dark mode.)*

#### Selected list items

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed; Dragged *(Picture: 6 selected list states in light and dark mode.)*

### Measurements

> **Figure:** List item alignment, padding, and size measurements. The icon button height is dynamic, and automatically adjusts to fill the list item height. *(Picture: Size and padding measurements for list items.)*

#### Shape morphing

When a list item is selected, the corner shape changes to highlight the active item:

- Unselected corner radius: 4dp inner, 16dp outer
- Selected corner radius: 16dp

> **Figure:** Unselected list items have a 4dp inner corner radius, and 16dp outer corner radius *(Picture: A 3-item list. The middle item is unselected, with a 4dp corner radius.)*

> **Figure:** Selected list items have a 16dp corner radius all around *(Picture: A 3-item list. The middle item is selected, with a 16dp corner radius.)*

### List (baseline)

The baseline list variant is available and continues to work in existing products. However, the [expressive list](/m3/pages/lists/specs#ebf87f58-d5bf-4cb5-a856-d2bb104eec4d) variant is recommended for new designs.

#### Tokens & specs

Baseline list tokens are in the **common** token set. Note: This set also includes several expressive tokens.

#### Tokens: List - Common (`md.comp.list`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color / Enabled | `list-item.container.color` | `md.sys.color.surface` |
| Color / Enabled | `list-item.segmented.container.color` | `md.sys.color.surface` |
| Color / Enabled | `list-item.label-text.color` | `md.sys.color.on-surface` |
| Color / Enabled | `list-item.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.overline.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.leading-icon.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.unselected.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled | `list-item.trailing-supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `list-item.leading-avatar.color` | `md.sys.color.primary-container` |
| Color / Enabled | `list-item.leading-avatar-label.color` | `md.sys.color.on-primary-container` |
| Color / Enabled | `list-item.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Color / Disabled | `list-item.disabled.state-layer.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.state-layer.opacity` | 0.1 |
| Color / Disabled | `list-item.disabled.label-text.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.label-text.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.supporting-text.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.overline.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.overline.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.leading-icon.opacity` | 0.38 |
| Color / Disabled | `list-item.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled | `list-item.disabled.trailing-icon.opacity` | 0.38 |
| Color / Hovered | `list-item.hover.state-layer.color` | `md.sys.color.on-surface` |
| Color / Hovered | `list-item.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Hovered | `list-item.hover.label-text.color` | `md.sys.color.on-surface` |
| Color / Hovered | `list-item.hover.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Hovered | `list-item.hover.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Focused | `list-item.focus.state-layer.color` | `md.sys.color.on-surface` |
| Color / Focused | `list-item.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Color / Focused | `list-item.focus.label-text.color` | `md.sys.color.on-surface` |
| Color / Focused | `list-item.focus.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Focused | `list-item.focus.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Color / Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Color / Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Color / Pressed (ripple) | `list-item.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Color / Pressed (ripple) | `list-item.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Pressed (ripple) | `list-item.pressed.label-text.color` | `md.sys.color.on-surface` |
| Color / Pressed (ripple) | `list-item.pressed.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Pressed (ripple) | `list-item.pressed.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Dragged (baseline only) | `list-item.dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Color / Dragged (baseline only) | `list-item.dragged.label-text.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Dragged (baseline only) | `list-item.dragged.state-layer.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Color / Dragged (baseline only) | `list-item.selected.dragged.state-layer.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Color / Dragged (baseline only) | `list-item.dragged.leading-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Dragged (baseline only) | `list-item.dragged.trailing-icon.icon.color` | `md.sys.color.on-surface-variant` |
| Color / Dragged (baseline only) | `list-item.selected.dragged.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.container.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.container.color` | `md.sys.color.secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.container.opacity` | 0.38 |
| Color / Enabled - Selected | `list-item.selected.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.label-text.color` | `md.sys.color.on-surface` |
| Color / Pressed - Selected | `list-item.selected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.supporting-text.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.label-text.opacity` | 0.38 |
| Color / Pressed - Selected | `list-item.selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Enabled - Selected | `list-item.selected.trailing-supporting-text.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.supporting-text.color` | `md.sys.color.on-surface` |
| Color / Pressed - Selected | `list-item.selected.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Enabled - Selected | `list-item.selected.leading-icon.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.supporting-text.opacity` | 0.38 |
| Color / Pressed - Selected | `list-item.selected.pressed.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.trailing-icon.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-supporting-text.color` | `md.sys.color.on-surface` |
| Color / Pressed - Selected | `list-item.selected.pressed.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled - Selected | `list-item.selected.overline.color` | `md.sys.color.on-secondary-container` |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-supporting-text.opacity` | 0.38 |
| Color / Disabled - Selected | `list-item.selected.disabled.overline.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.overline.opacity` | 0.38 |
| Color / Disabled - Selected | `list-item.selected.disabled.state-layer.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.state-layer.opacity` | 0.1 |
| Color / Disabled - Selected | `list-item.selected.disabled.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.leading-icon.opacity` | 0.38 |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Disabled - Selected | `list-item.selected.disabled.trailing-icon.opacity` | 0.38 |
| Color / Focused - Selected | `list-item.selected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Color / Focused - Selected | `list-item.selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Color / Focused - Selected | `list-item.selected.focus.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Focused - Selected | `list-item.selected.focus.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Focused - Selected | `list-item.selected.focus.trailing-icon.color` | `md.sys.color.on-surface` |
| Color / Hovered - Selected | `list-item.selected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Color / Hovered - Selected | `list-item.selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Hovered - Selected | `list-item.selected.hover.label-text.color` | `md.sys.color.on-secondary-container` |
| Color / Hovered - Selected | `list-item.selected.hover.leading-icon.color` | `md.sys.color.on-surface` |
| Color / Hovered - Selected | `list-item.selected.hover.trailing-icon.color` | `md.sys.color.on-surface` |
| Spacing | `list-item.leading-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `list-item.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `list-item.top-space` | `md.sys.measurement.space125` = 10dp |
| Spacing | `list-item.bottom-space` | `md.sys.measurement.space125` = 10dp |
| Spacing | `list-item.between-space` | `md.sys.measurement.space150` = 12dp |
| Spacing | `divider.leading-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `divider.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Spacing | `divider.top-space` | `md.sys.measurement.space0` = 0dp |
| Spacing | `divider.bottom-space` | `md.sys.measurement.space0` = 0dp |
| Spacing | `segmented.gap` | `md.sys.measurement.space25` = 2dp |
| Shape | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.container.shape` | `md.sys.shape.corner.none` = 0dp |
| Shape | `list-item.container.expressive.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Shape | `list-item.disabled.container.expressive.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Shape | `list-item.hovered.container.expressive.shape` | `md.sys.shape.corner.medium` = 12dp |
| Shape | `list-item.focused.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.pressed.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.dragged.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.disabled.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.hovered.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.focused.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.pressed.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.selected.dragged.container.expressive.shape` | `md.sys.shape.corner.large` = 16dp |
| Shape | `list-item.leading-avatar.shape` | `md.sys.shape.corner.full` = full |
| Shape | `list-item.leading-video.shape` | `md.sys.shape.corner.small` = 8dp |
| Shape | `list-item.leading-image.shape` | `md.sys.shape.corner.none` = 0dp |
| Shape | `list-item.leading-image.expressive.shape` | `md.sys.shape.corner.small` = 8dp |
| Shape | `list-item.selected.container.shape` | `md.sys.shape.corner.large` = 16dp |
| Size and typography | `list-item.leading-avatar-label.type` | `md.comp.list.list-item.leading-avatar-label.font` = 16/24 500 tracking 0.15 |
| Size and typography | `list-item.leading-avatar.size` | 40dp |
| Size and typography | `list-item.leading-avatar-label.font` | `md.sys.typescale.title-medium.font` |
| Size and typography | `list-item.leading-avatar-label.line-height` | `md.sys.typescale.title-medium.line-height` = 24pt |
| Size and typography | `list-item.leading-avatar-label.size` | `md.sys.typescale.title-medium.size` = 16pt |
| Size and typography | `list-item.leading-avatar-label.tracking` | `md.sys.typescale.title-medium.tracking` = 0.15pt |
| Size and typography | `list-item.leading-avatar-label.weight` | `md.sys.typescale.title-medium.weight` = 500 |
| Size and typography | `list-item.leading-icon.size` | 24dp |
| Size and typography | `list-item.leading-icon.expressive.size` | 20dp |
| Size and typography | `list-item.leading-image.width` | 56dp |
| Size and typography | `list-item.leading-image.height` | 56dp |
| Size and typography | `list-item.leading-video.width` | 100dp |
| Size and typography | `list-item.small.leading-video.width` | 100dp |
| Size and typography | `list-item.small.leading-video.height` | 56dp |
| Size and typography | `list-item.large.leading-video.width` | 114dp |
| Size and typography | `list-item.large.leading-video.height` | 64dp |
| Size and typography | `list-item.one-line.container.height` | 56dp |
| Size and typography | `list-item.two-line.container.height` | 72dp |
| Size and typography | `list-item.three-line.container.height` | 88dp |
| Size and typography | `list-item.trailing-icon.size` | 24dp |
| Size and typography | `list-item.trailing-icon.expressive.size` | 20dp |
| Size and typography | `list-item.label-text.type` | `md.comp.list.list-item.label-text.font` = 16/24 400 tracking 0.5 |
| Size and typography | `list-item.label-text.font` | `md.sys.typescale.body-large.font` |
| Size and typography | `list-item.label-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Size and typography | `list-item.label-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Size and typography | `list-item.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Size and typography | `list-item.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Size and typography | `list-item.trailing-supporting-text.type` | `md.comp.list.list-item.trailing-supporting-text.font` = 11/16 500 tracking 0.5 |
| Size and typography | `list-item.trailing-supporting-text.font` | `md.sys.typescale.label-small.font` |
| Size and typography | `list-item.trailing-supporting-text.line-height` | `md.sys.typescale.label-small.line-height` = 16pt |
| Size and typography | `list-item.trailing-supporting-text.size` | `md.sys.typescale.label-small.size` = 11pt |
| Size and typography | `list-item.trailing-supporting-text.tracking` | `md.sys.typescale.label-small.tracking` = 0.5pt |
| Size and typography | `list-item.trailing-supporting-text.weight` | `md.sys.typescale.label-small.weight` = 500 |
| Size and typography | `list-item.supporting-text.type` | `md.comp.list.list-item.supporting-text.font` = 14/20 400 tracking 0.25 |
| Size and typography | `list-item.supporting-text.font` | `md.sys.typescale.body-medium.font` |
| Size and typography | `list-item.supporting-text.line-height` | `md.sys.typescale.body-medium.line-height` = 20pt |
| Size and typography | `list-item.supporting-text.size` | `md.sys.typescale.body-medium.size` = 14pt |
| Size and typography | `list-item.supporting-text.tracking` | `md.sys.typescale.body-medium.tracking` = 0.25pt |
| Size and typography | `list-item.supporting-text.weight` | `md.sys.typescale.body-medium.weight` = 400 |
| Size and typography | `list-item.overline.type` | `md.comp.list.list-item.overline.font` = 11/16 500 tracking 0.5 |
| Size and typography | `list-item.overline.font` | `md.sys.typescale.label-small.font` |
| Size and typography | `list-item.overline.line-height` | `md.sys.typescale.label-small.line-height` = 16pt |
| Size and typography | `list-item.overline.size` | `md.sys.typescale.label-small.size` = 11pt |
| Size and typography | `list-item.overline.tracking` | `md.sys.typescale.label-small.tracking` = 0.5pt |
| Size and typography | `list-item.overline.weight` | `md.sys.typescale.label-small.weight` = 500 |

*6 deprecated tokens left out.*

#### Color

> **Figure:** List color roles used for light and dark themes: Surface; On surface; On surface variant; On surface variant; On surface variant; Outline variant; Primary container; On primary container; On surface variant *(Picture: 9 baseline list element color roles in light and dark mode.)*

#### States

States are visual representations used to communicate the status of a component or interactive element.

> **Figure:** 1. Enabled 2. Disabled 3. Hovered 4. Focused 5. Pressed 6. Dragged *(Picture: 6 baseline list states in light and dark mode.)*

#### Layout

##### One-line lists

> **Figure:** Baseline one-line list alignment, padding, and size measurements *(Picture: Alignment, padding, and size specifications for baseline list items with 1 line of text.)*

> **Figure:** Baseline list item measurements and padding *(Picture: Measurements for a 3-item list with 1 line each.)*

##### Two-line lists

> **Figure:** Baseline two-line list alignment, padding, and size measurements *(Picture: Alignment, padding, and size specifications for baseline list items with 2 lines of text.)*

> **Figure:** Baseline list item measurements and padding *(Picture: Measurements for a 3-item list with 2 lines each.)*

##### Three-line lists

> **Figure:** Baseline three-line list alignment, padding, and size measurements *(Picture: Alignment, padding, and size specifications for baseline list items with 3 lines of text.)*

> **Figure:** Baseline list item measurements and padding *(Picture: Measurements for a 3-item list with 3 lines each.)*

| Attribute | Value |
| --- | --- |
| Label alignment | Center |
| Label alignment when height is 88dp or taller | Top |
| Label left padding | 16dp |
| Leading element alignment (vertical) | Center |
| Leading element alignment (vertical) when height is 88dp or taller | Top |
| Leading element left padding | 16dp |
| Leading icon alignment (vertical) | Top |
| Leading icon top padding | 8dp |
| Leading icon top padding when height is 88dp or taller | 12dp |
| Trailing element alignment (vertical) | Center |
| Trailing element alignment (vertical) when height is 88dp or taller | Top |
| Trailing element left padding | 16dp |
| Trailing element right padding | 24dp |
| Padding above/below divider | 0dp |
| Targets | 48dp |
| Divider full-width | 100% |
| Divider inset left padding | 16dp |
| Divider inset right padding | 24dp |

#### Configurations

##### Leading avatar

> **Figure:** With leading avatar; With leading avatar and trailing checkbox *(Picture: 1, 2, and 3-line list items with and without a leading avatar and trailing checkbox, in dark mode.)*

##### Leading image or thumbnail

> **Figure:** With leading image; With leading image and trailing checkbox *(Picture: 1, 2, and 3-line list items with and without a leading image and trailing checkbox, in dark mode.)*

##### Leading video

> **Figure:** With leading video; With leading video and trailing checkbox *(Picture: 1, 2, and 3-line list items with and without a leading video and trailing checkbox, in dark mode.)*

##### Leading icon

> **Figure:** With leading icon; With leading icon and trailing checkbox *(Picture: 1, 2, and 3-line list items with and without a leading icon and trailing checkbox, in dark mode.)*

##### Text-only

> **Figure:** With text only; With text and trailing checkbox *(Picture: 1, 2, and 3-line text only list items with and without a trailing checkbox, in dark mode.)*

##### Leading checkbox

> **Figure:** With leading checkbox; With leading checkbox and trailing text *(Picture: 1, 2, and 3-line list items with and without a leading checkbox and trailing text, in dark mode.)*

##### Leading radio button

> **Figure:** With leading radio button; With leading radio button and trailing text *(Picture: 1, 2, and 3-line list items with and without a leading radio button and trailing text, in dark mode.)*

##### Trailing switch

> **Figure:** With trailing switch; With leading icon and trailing switch *(Picture: 1, 2, and 3-line list items with and without a leading icon and trailing switch, in dark mode.)*

## Guidelines

> **Figure:** Lists can include a range of layout combinations: Leading images, videos, icons, or avatars; Trailing text, icons, or icon buttons *(Picture: 3 list items show different layout options, with varying sizes of elements in the leading slot.)*

### Usage

Lists are vertical groups of text, icons, images, and other elements, optimized for reading comprehension.

List items can contain multiple actions at once, like selection, icon buttons, overflow menus, and more.

> **Figure:** A clear visual hierarchy makes lists easy to scan and read *(Picture: 3 list items with avatars using different expressive shapes.)*

Use lists for communicating or selecting discrete items, such as choosing from a set of colors.

> **Figure:** Lists are an organized way to add imagery and supporting elements to selection. In this color selection example, the list contains color swatches, color names, and a checkbox action. *(Picture: A list of colors with Periwinkle selected.)*

A list should be easy to scan. Any element can be used to anchor and align list item content.

Place supporting visuals and primary text in the same position in each list item.

Don’t vary the position of elements within a list.

> **Figure:** Sample list; Content placement in a row; Supporting visuals are aligned for easy scanning; Primary text is aligned for easy scanning *(Picture: 4 versions of the same list highlighting avatar and text alignment.)*

List items can adapt to different lengths of text:

**Label text only**

A list item can contain a single line of label text. If the text doesn’t fit on one line, it can wrap or be truncated.

**Label text with supporting text**

A list item can include supporting text below the label text. Both the label and supporting text can wrap or be truncated.

> **Figure:** Three examples of list item sizes: Label text only; Label text with supporting text on one line; Label text with supporting text that wraps to two lines *(Picture: 3 lists show items with label text only, label text with 1-line of supporting text, and label text with 2-lines of supporting text.)*

### Anatomy

> **Figure:** Container and label text are required. All other elements are optional: Container; Label text; Supporting text; Trailing text; Trailing icon; Trailing selection control - checkbox, radio button, switch; Leading avatar container; Leading avatar text; Leading icon; Leading media - image or video *(Picture: List diagram with 10 elements.)*

#### Container

List containers hold all list items and their elements. List item size is determined by the tallest element within the list item. [See layout measurements](/m3/pages/lists/specs#1824b94d-7d17-4a29-889f-d277037a1313)

When a list item features an image, consider customizing the container color to use a content-based color scheme. This should be applied to either the enabled state or for an interaction.

> **Video:** A list item can include a leading image and a vibrant color *(Picture: A song list with a leading images. When selected, a list item’s container matches the image’s color scheme.)*

#### Label & supporting text

Keep label text brief.

To ensure list items are scannable:

- Limit supporting text to one to three lines
- Truncate supporting text, depending on screen size

[See adaptive guidance](/m3/pages/lists/guidelines#561cc637-aa43-4055-be1e-0716faeef7af)

> **Figure:** Limit supporting text to one to three lines *(Picture: A list item with a leading image, concise label text “Art events”, and 2 lines of truncated supporting text.)*

#### Icons

**Leading icon**

A leading icon should provide a quick visual cue that relates to the item's label text, helping people scan the list.

**Trailing icon**

A trailing icon shows an item's status, like locked or pinned. It isn't interactive.

To add a trailing action, use an icon button instead. Use [selection controls](/m3/pages/lists/guidelines#b40fa0fa-91da-4dd0-baa4-fe4010a7b53c) to let people select an item or turn a setting on or off.

> **Figure:** A leading icon should relate to the label text; A trailing icon shows status, like a locked or pinned state *(Picture: A list of items with leading and trailing icons on a mobile device.)*

#### Leading media

List items can contain a leading avatar, image, or video. Anchor visuals to the leading edge of the list to improve scannability.

Leading video thumbnails can open a video player or even play within the list.

> **Do:** Place supporting visuals, like thumbnails, at the leading edge of a row to improve scannability *(Picture: A list of plants with images at leading edge.)*

> **Caution:** Avoid placing visuals in the center of a row because it makes the list difficult to scan *(Picture: A list of plants with an image in the middle of the row makes it difficult to align the name and price.)*

##### Avatars

List items can include images in circular or expressive shapes to represent a person or entity.

Use square or rectangular images for other content, such as products or videos.

> **Figure:** Use an expressive, circular avatar to represent a person or entity *(Picture: List of contacts with avatars with a circular, expressive crop to indicate a person.)*

##### Primary & secondary action areas

Use size and color to draw attention to the most important aspect of the list item, usually the primary action area or key content.

[More on multi-action lists](/m3/pages/lists/guidelines#db85439b-0e67-43b0-a2dc-61395738af64)

> **Figure:** The primary action takes up more space: 1. Primary action area 2. Secondary action area *(Picture: A folder icon in the primary action area takes up the full height of the list item.)*

> **Figure:** Align content by importance: 1. More distinguishing content 2. Less distinguishing content *(Picture: A list item has an avatar in the more distinguishing content position on the left, and “15 mins” trailing text on the right.)*

#### Trailing text

Trailing text can provide additional meta-information about a list item, such as a price, count, or other details.

> **Figure:** Use trailing text for supplemental details, like a price, count, or date *(Picture: The date “Nov 17” as trailing text in a concert ticket list item.)*

#### Selection controls

Selection controls display list item actions. Position controls at the leading or trailing end of a list item:

- Use checkboxes to select multiple items
- Use switches to toggle settings on or off
- Use radio buttons to select a single item

> **Figure:** List items with: Checkboxes; Switches; Radio buttons *(Picture: 3 lists with different selection controls.)*

#### Gaps & dividers

Gaps or dividers can separate lists into items and groups:

- Use **gaps** for contained lists. Gaps leverage expressive shape and containment tactics.
- Limit **dividers** to uncontained or complex lists, only when a stronger visual separation is necessary.

> **Do:** Use **segmented gaps** and filled list items to define a list group *(Picture: Filled list items in an inbox separated by gaps.)*

> **Caution:** Limit the use of **dividers** to uncontained lists *(Picture: An uncontained list with city names separated by dividers.)*

### Adaptive design

#### Line length

In fluid layouts, avoid excessively long lines of text when expanding containers and text-heavy components. This often means changing margins and typography properties as the container scales.

> **Do:** Adjust margins to create a more comfortable line length for reading *(Picture: 4 list items with 2-line supporting text have adjusted margins to preserve readability.)*

Adapt the width of the list container based on a line’s length, or by switching to a multi-column layout.

> **Do:** A multi-column layout can help break up content when needed *(Picture: List items in a 2-column layout, with each item showing text preview.)*

The ideal line length for text is typically between 40 to 60 characters, but large-screen devices can accommodate up to 120 characters per line. If a line of text is close to 120 characters in length, consider increasing the line height to improve readability.

> **Don't:** Don’t scale components without adjusting other affected areas of the screen, such as text length. This can result in line lengths that make reading difficult. *(Picture: List items with elongated line length.)*

A list with a compact breakpoint can become part of a two-column layout at an expanded breakpoint, adjusting the amount of information shown in each list item.

> **Video:** Reduce the amount of information shown at compact breakpoints *(Picture: Animation of a list on mobile and the same list adapted into a 2-column layout on desktop.)*

#### Adapt list elements & layout

Lists can change their layout to adapt to different breakpoints. This affects the size and placement of content.

For example, a list at a compact breakpoint can adjust margins, spacing, or density to better fit an expanded window.

> **Video:** On larger screens, lists can show more content, like supporting text and larger imagery *(Picture: Photo list on mobile expands to allow larger images and longer descriptions on a tablet.)*

#### Swap components

Lists are just a compact composition of images, text, and actions. Other components, like cards and carousels, use the same elements but take up more space.

At larger breakpoints, consider swapping a list to a component with a similar purpose to take advantage of available space.

> **Video:** Information displayed in list items on mobile can change to cards on tablet and desktop *(Picture: A mobile photo list changes into cards in a larger window.)*

#### Compact breakpoints

Lists should extend edge-to-edge in compact windows. Selecting a list item should open a page with the details.

> **Video:** On small screens, people can navigate between lists and full-screen detailed views *(Picture: When opened, a mobile photo list item expands to fill the width of the screen.)*

#### Medium & expanded breakpoints

Medium and expanded breakpoints, such as tablet and desktop screens, can display primary and secondary content in the same view.

For example, a list and the detailed information can appear side-by-side.

> **Figure:** On larger screens, a list-detail view can be more appropriate *(Picture: A larger screen displays list items and a detailed expansion of one item on the same screen.)*

At a larger breakpoint, a list may transform into a carousel.

> **Video:** Lists can transform into carousels in expanded windows *(Picture: A photo list with thumbnails in a compact window expands into a carousel with large images in an expanded window.)*

Lists can also show more or less content as they scale up and down in size.

For example, a list item can reveal more content when the component expands.

> **Video:** List items reveal supporting text at expanded breakpoints *(Picture: A list expands from a compact to a medium window. The expanded items show supporting text.)*

### Behavior

#### List selection modes

The selected state applies to the entire list item. For example, when an item with a checkbox is selected, both the list item and the checkbox show a selected state.

##### Single-select

Lists can feature a single-selection component such as a radio button.

Single-select list items:

- Don’t support multi-actions
- Can’t have secondary nested actions
- Shouldn’t use checkboxes

> **Figure:** Use radio buttons to allow a single selection in a list *(Picture: A 3-item list with radio buttons, with 1 item selected.)*

##### Multi-select

Multi-select lists allow for multiple list items to be toggled on.

Multi-select list items:

- Pair well with checkboxes and switches
- Can’t have secondary nested actions
- Shouldn’t use radio buttons

> **Figure:** Use checkboxes or switches for multi-select lists *(Picture: A 3-item list with checkboxes and 2 items selected.)*

##### Single-action

In a single-action list, the entire list item performs one action, such as navigating to a new page.

Single-action list items:

- Can’t have secondary nested actions
- Can’t be toggled into a persistent selected state

> **Figure:** Use a single-action list for a primary action, like navigation *(Picture: A 3-item list where each item is a single tappable area.)*

##### Multi-action

Multi-action lists can support multiple nested actions within a list item.

The primary action should take up the majority of the space in the leading and content positions.

Place secondary actions, like a bookmark or menu, in the trailing position.

Limit trailing actions to two or three.

[More on multi-action accessibility](/m3/pages/lists/accessibility#b69b89a9-7ca0-4249-b25b-2d0c85a41dc0)

> **Figure:** Place secondary actions in the trailing position of a list item *(Picture: A 3-item song list where each item has 2 trailing icon buttons: a bookmark and overflow menu.)*

##### Non-interactive

Non-interactive lists can organize information in a scannable way. They don’t perform any actions and can’t be selected.

> **Figure:** Use non-interactive lists to make information easy to scan *(Picture: A 3-item non-interactive list showing a historic timeline of space travel.)*

#### List interactions

##### Expand & collapse

List items containing other list items can expand and collapse in a folder-like manner, to reveal or hide content.

Tapping a list item expands it vertically across the entire screen using a container transform transition pattern.

> **Video:** To expand a list item, display a parent-child transition *(Picture: On a to do list, an item expands, revealing nested child items.)*

##### Swipe

On Android, list items can reveal buttons on swipe. Use a mix of button styles for visual interest and hierarchy.

The primary action must be the final end-aligned option. A full swipe triggers this action, clearing the list item and all other actions off-screen.

Swipeable list items should include alternative ways to access hidden actions, such as a more icon.

[More on swipe accessibility](/m3/pages/lists/accessibility#32f5115c-b15e-4af6-8c1a-4807bee2bf7a)

> **Figure:** When a list item is swiped, it can be archived or reveal more actions *(Picture: List of recipes with “Fresh baked breads” swiped to reveal a archive icon.)*

## Accessibility

### Use cases

People should be able to do the following with assistive technology:

- Navigate to a list item
- Select a list item

### Indicate selection with more than color

To make selected items clear for everyone, don't rely on color as the only visual cue.

Use an additional indicator that an item is selected such as:

- Radio buttons or checkboxes
- Leading or trailing icons
- A visual style not related to color, like underlined text

> **Figure:** Use two visual cues to show a list item is selected, like a leading checkmark and filled color *(Picture: A selected list item with a colored background, and a check as the leading icon.)*

### Interaction & style

#### Touch

When a person taps on a list item, a touch ripple appears, indicating interaction feedback.

> **Video:** A ripple appears when a person taps on a list item to select it *(Picture: A 3-item list shows a touch ripple animation as the second item is tapped and selected.)*

#### Cursor

When hovered, the hover state provides a visual cue that a list item is interactive.

> **Figure:** Cursor: Hover *(Picture: A list with the second item visually altered while hovered over, with a cursor and darker fill.)*

> **Figure:** Cursor: Selected *(Picture: Selected list item with cursor, colored fill, and checked box.)*

#### Keyboard & switch

When a person tabs to a single-action list, a focus indicator appears, providing a visual cue that the first list item is now focused and action can be taken.

When a person interacts with the focused list item via **Space** or **Enter**, the action is performed.

> **Video:** **Tab** key navigates to the list. **Space** or **Enter** keys activate items. *(Picture: A focus indicator appears on the first item of a 3-item list, which is then selected.)*

#### Swipe

List items that can be swiped should include alternative ways to access hidden actions, such as a **more** icon.

Swipe alternatives can be:

- Single tap
- Double tap
- Long press
- Other single-point interactions

> **Figure:** List items can reveal more actions from swiping or using an accessible secondary action such as a double tap *(Picture: A list item has a “more” button selected to reveal additional actions.)*

### Focus

#### Single-action lists

The first element in a list should always receive focus, unless the list has a selected element. In that case, focus should go to the selected list item instead.

After an element is focused, a person should be able to navigate within the list using arrow keys.

> **Figure:** **Tab** key focuses on the first item or the selected item *(Picture: The first list item is automatically focused.)*

> **Figure:** **Arrow** keys navigate up and down through list items *(Picture: A second list item focused using an arrow key.)*

All list items must be able to be activated using the **Space** or **Enter** key.

[More on single-action lists](/m3/pages/lists/guidelines#3e45f939-457a-44a8-8551-a2354c521d26)

> **Figure:** **Space** or **Enter** keys activate an element in a list *(Picture: List item with focus indicator and filled checkbox, selected using the Space or Enter key.)*

#### Multi-action lists

Multi-action list items contain a primary action and at least one secondary action.

The list item as a whole isn't selectable; only the individual actions are.

A person should be able to use a keyboard to:

- **Tab** to the list item, which focuses the first element
- Move between between all focusable elements in the list using the arrow keys
- Activate a focused element using **Space** or **Enter**

[More on multi-action lists](/m3/pages/lists/guidelines#db85439b-0e67-43b0-a2dc-61395738af64)

> **Figure:** **Tab** brings the focus to the first action *(Picture: The first element in a multi-action list is focused automatically.)*

> **Figure:** **Down** and **Right** arrow keys move focus to the next action of the list item, or to the first action in the next item *(Picture: The list action, a bookmark, is focused using the Down or Right arrow.)*

> **Figure:** **Up** and **Left** arrow keys move focus to the previous action of the list item *(Picture: A trailing bookmark icon is focused in the second list item.)*

> **Figure:** If the focus is on a list item’s first action, the **Up** and **Left** arrows move focus back to the last action of the previous item *(Picture: Label text and supporting text of the second list item is in focus using the Up or Left arrow.)*

> **Figure:** The **Space** or **Enter** key activates a selected action in a list *(Picture: The Space or Enter key activates an overflow menu on a list item.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** | To move focus to the first list item, last list item, or outside of the list component |
| Down and right arrow keys | Moves to the next element in the list; if the focused element is the last in the list, it wraps back to the top of the list |
| Up and left arrow keys | Moves to the previous element in the list; if the focused element is the first in the list, it wraps back to the bottom of the list |
| **Space** or **Enter** | To select a list item not yet selected |

### Labeling elements

Accessibility labels are used with assistive devices like screen readers.

The accessibility label for a list item is typically the same as the **label text** and **supporting text**.

Some labels, roles, and states are [dependent on platform](/m3/pages/lists/accessibility#09e32b7d-78a1-45c1-be12-4c6646cfe1d1).

> **Figure:** A list item’s **label text** and **supporting text** is used for its accessibility label *(Picture: List item selected to show label of “Bread, sourdough or wheat”.)*

#### Platform-specific labels

##### Single-select lists

| **Trait** | **Web** | **Android Views (MDC-Android)** | **Jetpack Compose** |
| --- | --- | --- | --- |
| Aria label | Container label: Should describe selection type List item: Should match the visible label text | List item: Should match the visible label text | List item: Should match the visible label text |
| Role | Container: List box List item: Option | List item: Radio button | List item: Radio button |
| State | Selected or Not-selected | Checked or Not-checked | Checked or Not-checked |

##### Multi-select lists

| **Trait** | **Web** | **Android Views (MDC-Android)** | **Jetpack Compose** |
| --- | --- | --- | --- |
| Aria label | Container label: Should describe selection type List item: Should match the visible label text | List item: Should match the visible label text | List item: Should match the visible label text |
| Role | Container: List box List item: Option | List item: Checkbox | List item: Checkbox |
| State | Selected or Not-selected | Checked or Not-checked | Checked or Not-checked |

On web, a list container’s accessibility label describes the type of selection that can be made, and the role is **List box**.

> **Figure:** On web, a list container’s role is **List box** *(Picture: A list container is selected, showing a label of “Select either bread, pita, or rice” and role of “List box.”)*

On Jetpack Compose, the role applies to the list item as a whole.

If a list isn't selectable, the label text is read out without a role.

> **Figure:** When selectable, the role **Checkbox** applies to the entire list item on Jetpack Compose *(Picture: A selected list item shows a label of “Bread, sourdough, or wheat” and role of “Checkbox.”)*

On Android Views (MDC-Android), components contained within the list should be labeled according to that component’s specific guidelines:

- [Checkbox](/m3/pages/checkbox/accessibility)
- [Radio button](/m3/pages/radio-button/accessibility)

> **Figure:** On Android Views (MDC-Android), the accessibility label and role are applied to the interactive component by default *(Picture: Checkbox of a selected list item shows label of “Bread, sourdough or wheat” and role of “Checkbox.”)*
