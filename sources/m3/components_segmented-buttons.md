# Segmented buttons

slug: segmented-buttons  |  updated: 2026-09-16T18:16:25.985Z

## Overview

**Note:** Segmented buttons are no longer recommended in the Material 3 expressive update. For those who have updated, use the [connected button group](/m3/pages/button-groups/overview/) instead, which has mostly the same functionality but with an updated visual design.

- Segmented buttons can contain icons, label text, or both
- Two variants: single-select and multi-select
- Use for simple choices between two to five items (for more items or complex choices, use chips)

> **Figure:** Single-select segmented button; Multi-select segmented button *(Picture: Two variants of segmented buttons.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The segmented button is no longer recommended. Use the [connected button group](/m3/pages/button-groups/overview/) instead. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

### Differences from M2

- **Color:** New color mappings and compatibility with dynamic color
- **Icons:** Optional check icon to indicate selected state
- **Layout:** Taller container height of 40dp
- **Name and variants:** Segmented buttons were previously known as toggle buttons. They now have two official variants: single-select and multi-select.
- **Shape:** Fully rounded corners
- **Typography:** Labels use sentence case instead of all caps

> **Figure:** Segmented buttons now have a container height of 40dp *(Picture: Diagram indicating the fully rounded corner radius of a segmented button.)*

> **Figure:** M2: Segmented buttons had a small corner radius and label text in all caps *(Picture: Segmented buttons with M2 color mappings, all caps text labels, boxy shape, and shorter height.)*

> **Figure:** M3: Segmented buttons have fully rounded corners, sentence-case text, different height, and new color mappings *(Picture: Segmented buttons with M3 color mappings, sentence case text labels, fully round shape, and taller height.)*

## Specs

**Note:** Segmented buttons are no longer recommended in the Material 3 expressive update. For those who have updated, use the [connected button group](/m3/pages/button-groups/overview/) instead, which has mostly the same functionality but with an updated visual design.

> **Figure:** Container; Icon (optional for unselected state); Label text *(Picture: Diagram of segmented button indicating 3 parts of its anatomy.)*

### Tokens and specs

Browse the component elements, attributes, tokens, and their values. [Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Segmented button - Outlined (`md.comp.outlined-segmented-button`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `outline.color` | `md.sys.color.outline` |
| Enabled / Container | `outline.width` | 1dp |
| Enabled / Container | `container.height` | 40dp |
| Enabled / Container | `selected.container.color` | `md.sys.color.secondary-container` |
| Enabled / Container | `shape` | `md.sys.shape.corner.full` = full |
| Enabled / Label text | `unselected.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `selected.label-text.color` | `md.sys.color.on-secondary-container` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `label-text.type` | `md.comp.outlined-segmented-button.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Icon | `unselected.with-icon.icon.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `selected.with-icon.icon.color` | `md.sys.color.on-secondary-container` |
| Enabled / Icon | `with-icon.icon.size` | 18dp |
| Disabled / Container | `disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `disabled.outline.opacity` | 0.12 |
| Disabled / Label text | `disabled.label-text.color` | `md.sys.color.on-surface` |
| Disabled / Label text | `disabled.label-text.opacity` | 0.38 |
| Disabled / Icon | `disabled.icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `disabled.icon.opacity` | 0.38 |
| Hovered / Label text | `unselected.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / Label text | `selected.hover.label-text.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `unselected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `selected.hover.state-layer.color` | `md.sys.color.on-secondary-container` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `unselected.hover.icon.color` | `md.sys.color.on-surface` |
| Hovered / Icon | `selected.hover.icon.color` | `md.sys.color.on-secondary-container` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Label text | `unselected.focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / Label text | `selected.focus.label-text.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `unselected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `selected.focus.state-layer.color` | `md.sys.color.on-secondary-container` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `unselected.focus.icon.color` | `md.sys.color.on-surface` |
| Focused / Icon | `selected.focus.icon.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / Label text | `unselected.pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Label text | `selected.pressed.label-text.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.color` | `md.sys.color.on-secondary-container` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `unselected.pressed.icon.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Icon | `selected.pressed.icon.color` | `md.sys.color.on-secondary-container` |

### Color

> **Figure:** Segmented button color roles used for light and dark schemes: On surface; Outline; Secondary container; On secondary container *(Picture: Diagram of segmented button indicating its color mappings)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

#### Unselected

> **Figure:** Unselected button states: Enabled; Disabled; Hovered; Focused; Pressed *(Picture: Side by side view of segmented buttons with 5 unselected states.)*

#### Selected

> **Figure:** Selected button states: Selected; Hovered on selected; Focused on selected; Pressed on selected *(Picture: Side by side view of segmented buttons with 4 selected states.)*

### Measurements

> **Figure:** Padding and container size; Target size *(Picture: Diagram indicating layout values, paddings, and target size for segmented buttons)*

| Attribute | Value |
| --- | --- |
| Container width | Dynamic based on labels |
| Segment width | Container width / total segments (Example: 1/3) |
| Height | 40dp |
| Outline width | 1dp |
| Label alignment | Center |
| Left/right padding | Min 12dp |
| Padding between elements | 8dp |
| Target size | 48dp |

#### Density

Density can be used in denser UIs where space is limited. Density is only applied to the height.

> **Figure:** Each step down in density removes 4dp from the height *(Picture: Side by side view of segmented buttons with 4 different density heights)*

## Guidelines

**Note:** Segmented buttons are no longer recommended in the Material 3 expressive update. For those who have updated, use the [connected button group](/m3/pages/button-groups/overview/) instead, which has mostly the same functionality but with an updated visual design.

> **Figure:** Single-select; Multi-select *(Picture: Two types of segmented buttons.)*

### Usage

Segmented buttons help people select options, switch views, or sort elements.

> **Figure:** A segmented button can help switch between viewing restaurant and bar options *(Picture: A segmented button for switching between restaurants and bar options.)*

There are 2 variants of segmented buttons:

1. Single-select
2. Multi-select

> **Figure:** Single-select segmented button can only have 1 segment selected; Multi-select segmented button can have multiple segments selected *(Picture: Side by side view of single and multi-select segmented buttons)*

### Anatomy

> **Figure:** Segment; Container; Icon (optional); Label text (optional); Selected icon *(Picture: Diagram of segmented button indicating 5 parts of its anatomy)*

#### Segments

Segmented buttons can have 2-5 segments. Each segment is clearly divided and contains label text, an icon, or both.

> **Figure:** There can be anywhere from 2 to 5 segments in single-select and multi-select segmented buttons *(Picture: Side by side view of segmented buttons each with additional segment starting from 2 to 5)*

> **Do:** Segmented buttons are best used for selecting between 2 and 5 choices *(Picture: Mobile UI of data usage screen with segmented button)*

> **Don't:** Don’t use more than five segments in a single segmented button. Choices should be scoped. If you have more than five choices, consider using another component, such as chips. *(Picture: Incorrect use of segmented button with 6 segments)*

#### Container

Like common buttons, segmented buttons have fully rounded corners by default.

> **Figure:** Segmented buttons have fully rounded corners *(Picture: Close up detail of segmented button with fully rounded corners)*

#### Icons

Icons may be used as labels by themselves or alongside text.

If an icon is used without label text, it must clearly communicate the option it represents.

> **Figure:** Segmented buttons can include icons *(Picture: Side by side view of segmented buttons with different configurations of icons and label text)*

#### Label text

Labels should be short and succinct. If a label is too long to fit within its segment, consider using an icon alone.

> **Figure:** Use labels that are as clear and short as possible *(Picture: Mobile UI of music app showing a segmented button with options for music, albums, podcasts)*

> **Do:** Keep labels short and consistent in length *(Picture: Segmented button with options for day, week, month)*

> **Don't:** Don’t allow segments to wrap onto a new line *(Picture: Segmented button with 4 segments. 3 are next to each other. The 4th is wrapped on a new line.)*

> **Do:** Use consistent label types *(Picture: Segmented button with text labels reading day, week, month)*

> **Caution:** Icons can be used in place of labels, but they must clearly communicate their meaning *(Picture: Segmented button with icons only labels for walking, transit, driving)*

> **Don't:** Avoid mixing icon-only labels with text labels. Choose one label type and use that type for all segments. *(Picture: Segmented button with 2 icon only options indicating favorite and bookmark and 3rd option with text label reading recent)*

### Single-select

Use a single-select segmented button to select one option from a set, switch between views, or sort elements from up to five options.

For example, use a single-select segmented button to choose one of a set of sizes, such as this beverage size selector.

> **Figure:** A single select segmented button for choosing beverage size *(Picture: Mobile UI for ecommerce app with segmented button with 3 beverage size options)*

### Multi-select

Use a multi-select segmented button to select or sort from two to five options. Unlike single-select, selection is not required and a user may concurrently select anywhere from all to none of the options.

For example, multi-select segmented buttons can be used to filter by price range when searching for a restaurant.

> **Figure:** A multi-select segmented button for filtering restaurant search options *(Picture: Mobile UI for ecommerce app with multi-select segmented button with 4 price range options)*

### Placement

Segmented buttons should have adequate margins from the edge of the viewport or frame.

On larger screens, set a maximum padding for all button segments so the set doesn't fill the screen.

> **Do:** Allow adequate space for margins. The button container shouldn’t reach the edge of the viewport. *(Picture: Mobile UI with 2-segment segmented button and 4-segment segmented button each with same margins to the viewport edge.)*

> **Do:** Set a maximum padding within the segments to ensure usability on larger screens *(Picture: Game store UI with a segmented button the proper width)*

> **Don't:** Don’t allow segmented buttons to span the full width of larger screens or panes. This can leave too much padding on either side of the segment label, making the button less usable. *(Picture: Game store UI with a segmented button improperly spanning the entire width of the screen)*

Segmented buttons can be placed on other components, such as bottom sheets or full-screen dialogs.

> **Figure:** A segmented button can be placed on a bottom sheet *(Picture: Mobile UI with segmented button in bottom sheet)*

### Behavior

When using both icons and label text in segmented buttons, the icon label is replaced by the checkmark icon when the segment is selected.

> **Video:** Icons become checkmarks when selected in buttons that also use label text *(Picture: Segmented button with icon and text labels with checkmark icon in selected segment)*

## Accessibility

**Note:** Segmented buttons are no longer recommended in the Material 3 expressive update. For those who have updated, use the [connected button group](/m3/pages/button-groups/overview/) instead, which has mostly the same functionality but with an updated visual design.

### Use cases

Users should be able to:

- Navigate to and activate segmented buttons with assistive tech
- Understand what each segment selection will do

#### Interaction & style

For keyboard navigation, **Tab** navigates to the button, and arrow keys navigate between the individual segments.

For single-select segments, **Space** or **Enter** will select or unselect the focused segment.

For multi-select segments, **Space** or **Enter** will:

- Select an unselected segment
- Select all of the segments
- Unselect a selected segment

> **Figure:** Use **Tab** to navigate through segments, and **Space** or **Enter** to select and unselect *(Picture: Tab moves the focus through segments of a segmented button. Space or enter selects and unselects segments.)*

#### Color contrast

Segmented buttons are clusters of similar components, so the outline should have at least a 3:1 contrast ratio with the background or surface. This helps distinguish each button.

Both a checkmark icon and a color change are used to distinguish selection. Make sure color isn’t the only way to show selection.

> **Do:** Use an outline with a surface contrast of at least 3:1 *(Picture: The outline of segmented buttons on the surface passes the minimum contrast of 3:1.)*

> **Don't:** The segmented button shouldn't have a contrast outline less than 3:1 *(Picture: The outline of segmented buttons on the surface fails the minimum contrast of 3:1.)*

#### Initial focus

Focus will start in the first segment. Depending on the direction of the language, it is either the most left or the most right segment.

For single select and multi-select, the first segment will be focused regardless of selection state.

> **Figure:** Focus begins on the left for left-to-right languages and on the right for right-to-left languages *(Picture: Segmented button focus starts on the left for left-to-right languages and on the right for right-to-left languages.)*

#### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Navigate between buttons |
| Arrow keys | Navigate inside the component |
| **Space** or **Enter** | Activate a focused button |

#### Labeling elements

The accessibility label for a segmented button comes from the visible label text on such as **Relevance** and **Distance**.

If the segmented button displays icons without label text, the accessibility label describes the action that the button is expressing, such as **Inexpensive** for one currency symbol.

> **Figure:** The label for segmented button matches the text label *(Picture: The the text and accessibility role for the left-most section of a segmented button following “sort by” is is “relevance.”)*

Single-select segmented buttons behave like radio buttons: only one option can be selected at a time. The label is **Radiogroup**.

Multi-select buttons behave like checkboxes: more than one option can be selected. The label is **Checkbox**.

> **Figure:** The role for the multi-select segmented button is **Checkbox** *(Picture: Selected price range segmented buttons range from $ to $$$$. The accessibility label of the $ button is “inexpensive.”)*
