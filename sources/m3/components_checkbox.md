# Checkbox

slug: checkbox  |  updated: 2026-08-12T09:52:55.631Z

## Overview

- Use checkboxes (instead of switches or radio buttons) if multiple options can be selected from a list
- Label should be scannable
- Selected items are more prominent than unselected items

> **Figure:** Unselected, selected (hover), and indeterminate checkboxes *(Picture: 3 checkboxes in a diagram demonstrating all three states.)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- States: New indeterminate states as well as error states for unselected, selected, and indeterminate

> **Figure:** M2 *(Picture: Color mapping of a checkbox in M2.)*

> **Figure:** M3 *(Picture: Color mapping of a checkbox in M3 with new color.)*

## Specs

### Tokens & specs

Browse the component elements, attributes, tokens, and their values.

#### Tokens: Checkbox (`md.comp.checkbox`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.size` | 18dp |
| Enabled / Container | `container.shape` | 2dp |
| Enabled / Container | `unselected.outline.color` | `md.sys.color.on-surface-variant` |
| Enabled / Container | `unselected.outline.width` | 2dp |
| Enabled / Container | `selected.container.color` | `md.sys.color.primary` |
| Enabled / Container | `selected.outline.width` | 0dp |
| Enabled / Container | `unselected.error.outline.color` | `md.sys.color.error` |
| Enabled / Container | `selected.error.container.color` | `md.sys.color.error` |
| Enabled / Icon | `icon.size` | 18dp |
| Enabled / Icon | `selected.icon.color` | `md.sys.color.on-primary` |
| Enabled / Icon | `selected.error.icon.color` | `md.sys.color.on-error` |
| Enabled / State layer | `state-layer.size` | 40dp |
| Enabled / State layer | `state-layer.shape` | `md.sys.shape.corner.full` = full |
| Disabled / Container | `unselected.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled / Container | `unselected.disabled.outline.width` | 2dp |
| Disabled / Container | `unselected.disabled.container.opacity` | 0.38 |
| Disabled / Container | `selected.disabled.container.color` | `md.sys.color.on-surface` |
| Disabled / Container | `selected.disabled.container.opacity` | 0.38 |
| Disabled / Container | `selected.disabled.container.outline.width` | 0dp |
| Disabled / Icon | `selected.disabled.icon.color` | `md.sys.color.surface` |
| Hovered / Container | `unselected.hover.outline.color` | `md.sys.color.on-surface` |
| Hovered / Container | `unselected.hover.outline.width` | 2dp |
| Hovered / Container | `selected.hover.container.color` | `md.sys.color.primary` |
| Hovered / Container | `selected.hover.outline.width` | 0dp |
| Hovered / Container | `unselected.error.hover.outline.color` | `md.sys.color.error` |
| Hovered / Container | `selected.error.hover.container.color` | `md.sys.color.error` |
| Hovered / State layer | `selected.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `unselected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `unselected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `error.hover.state-layer.color` | `md.sys.color.error` |
| Hovered / State layer | `error.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `selected.hover.icon.color` | `md.sys.color.on-primary` |
| Hovered / Icon | `selected.error.hover.icon.color` | `md.sys.color.on-error` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `unselected.focus.outline.color` | `md.sys.color.on-surface` |
| Focused / Container | `unselected.focus.outline.width` | 2dp |
| Focused / Container | `selected.focus.container.color` | `md.sys.color.primary` |
| Focused / Container | `selected.focus.outline.width` | 0dp |
| Focused / Container | `unselected.error.focus.outline.color` | `md.sys.color.error` |
| Focused / Container | `selected.error.focus.container.color` | `md.sys.color.error` |
| Focused / State layer | `error.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `selected.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `unselected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `unselected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `error.focus.state-layer.color` | `md.sys.color.error` |
| Focused / Icon | `selected.focus.icon.color` | `md.sys.color.on-primary` |
| Focused / Icon | `selected.error.focus.icon.color` | `md.sys.color.on-error` |
| Pressed (ripple) / Container | `unselected.pressed.outline.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Container | `unselected.pressed.outline.width` | 2dp |
| Pressed (ripple) / Container | `selected.pressed.container.color` | `md.sys.color.primary` |
| Pressed (ripple) / Container | `selected.pressed.outline.width` | 0dp |
| Pressed (ripple) / Container | `unselected.error.pressed.outline.color` | `md.sys.color.error` |
| Pressed (ripple) / Container | `selected.error.pressed.container.color` | `md.sys.color.error` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `error.pressed.state-layer.color` | `md.sys.color.error` |
| Pressed (ripple) / State layer | `error.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `selected.pressed.icon.color` | `md.sys.color.on-primary` |
| Pressed (ripple) / Icon | `selected.error.pressed.icon.color` | `md.sys.color.on-error` |

*16 deprecated tokens left out.*

### Checkbox

> **Figure:** Container; Icon *(Picture: Diagram of checkbox indicating the 2 parts of its anatomy.)*

### Color

> **Figure:** Checkbox; State-layer; Icon *(Picture: Checkbox color roles in light and dark themes.)*

#### Adjacent text label color

Use the color role **on surface** for adjacent text labels. This remains the same even if interacting with the label or component.

> **Figure:** The text color remains the same regardless if the checkbox is selected or not *(Picture: Checkboxes with text labels. The text color is the same for checked and unchecked checkboxes.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed *(Picture: Side by side view of states in light and dark themes.)*

### Measurements

> **Figure:** Diagram of a selected checkbox with a container width and height of 18dp and a state-layer width and height of 40dp.

| Attribute | Value |
| --- | --- |
| Container size | 18dp |
| Container corner shape | 2dp |
| Icon size | 18dp |
| Icon alignment | Center-aligned |
| Target size | 48dp |
| State-layer size | 40dp |

## Guidelines

> **Figure:** Checkboxes in a list of items *(Picture: A list of burger additions represented with checkboxes.)*

### Usage

Use checkboxes to:

- Select one or more options from a list
- Present a list containing sub-selections
- Turn an item on or off in a desktop environment
- Visually group similar options together

> **Figure:** Checkboxes select multiple, related options *(Picture: List of 80's songs indicating choice through checkbox selection.)*

Checkboxes should be used instead of switches if multiple, related options can be selected from a list. Checkboxes visually group similar items effectively and take up less space than switches.

> **Do:** Checkboxes let users select one or more options from a list. A parent checkbox allows for easy selection or deselection of all items. *(Picture: List indicating choice with checkbox selection.)*

> **Don't:** If a list consists of multiple options, don't use switches. Instead, use checkboxes. Checkboxes imply the items are related, and take up less visual space. *(Picture: A list with multiple switches selected.)*

#### Alternate selection controls

Checkboxes, radio buttons, and switches are the three main selection controls. They all help people make choices, like selecting options or switching settings on or off.

- Use checkboxes to select multiple related options in a list.
- Use radio buttons to select a single option in a list.
- Use switches to select standalone or more verbose options in a list, like settings.

> **Figure:** Radio buttons *(Picture: Diagram of 2 radio buttons, one selected and one unselected.)*

> **Figure:** Switches *(Picture: Diagram of 2 switches, one selected and one unselected.)*

### Anatomy

> **Figure:** 1. Container 2. Icon *(Picture: Diagram of checkbox indicating the 2 parts of its anatomy.)*

### Responsive layout

In expanded breakpoints, placing checkboxes within a contained region such as a side sheet can help group related controls and available actions.

> **Figure:** A side sheet can group related controls on larger screens *(Picture: Desktop screen showing music albums and a side sheet containing checkboxes for filtering music genres.)*

### Behavior

Multiple checkboxes in a list can be selected.

> **Video:** Selecting multiple items in a list using checkboxes *(Picture: Using checkboxes to select a list of extra ingredients, like pickles and tomatoes, to add to a meal.)*

Checkboxes can have a parent-child relationship with other checkboxes.

- When the parent checkbox is checked, all child checkboxes are checked
- If a parent checkbox is unchecked, all child checkboxes are unchecked
- If some, but not all, child checkboxes are checked, the parent checkbox becomes an indeterminate checkbox. Checking an indeterminate checkbox checks all child items.

> **Video:** Use a parent checkbox to make it more efficient to select many items *(Picture: Checking parent checkbox also checks child items. Unchecking one child item makes parent indeterminate.)*

When selected, a checkbox clearly and instantly communicates its selected state.

If used to turn something on or off, the action should be immediately executed.

> **Video:** Turning an item on or off using a checkbox *(Picture: Selecting a checkbox for turning on dark mode immediately changes the phone theme.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Navigate to a checkbox
- Toggle the checkbox on and off
- Get appropriate feedback based on input type documented under [Interaction & style](/m3/pages/checkbox/accessibility#6a2f55e5-2fa0-4204-b6d1-62362dda89c7)

### Interaction & style

Users should be able to select either the text label or the checkbox to select an option.

> **Figure:** A checkbox selected via the text label *(Picture: In a list, checkboxes for 2 items are selected via their text labels.)*

The parent checkbox has three states: selected, unselected, and indeterminate.

Checkboxes can be selected or unselected regardless of the state of the other checkboxes in a group.

If some, but not all, child checkboxes are checked, the parent checkbox becomes indeterminate. Selecting an indeterminate parent checkbox will check all of its child checkboxes.

> **Figure:** An indeterminate selection indicating that at least one checkbox is selected within a group *(Picture: In a list, a child checkbox for 1 item is selected and the parent checkbox is in indeterminate state.)*

### Avoid applying density by default

Don't apply density to checkboxes by default — this lowers their targets below our best practice of 48x48 CSS pixels. Instead, give people a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure that this density setting can be easily reverted when it's active, keep all the targets to change it at minimum 48x48 CSS pixels each.

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Moves focus to enabled chip or chip group |
| **Space** or **Enter** | Activates, selects, or deselects the focused chip |
| **Backspace** or **Delete** | Removes currently focused input chip |
| **Arrows** | Moves focus between chips |

### Labeling elements

If the UI text is correctly linked to the checkbox, assistive tech (such as a screen reader) will read the UI text followed by the component’s role.

The accessibility label for an individual checkbox is typically the same as its adjacent text label.

> **Figure:** The accessibility label clearly states the text label of the checkbox *(Picture: Accessibility labels of a checkbox.)*
