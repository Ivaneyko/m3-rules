# Radio button

slug: radio-button  |  updated: 2026-08-04T10:48:45.543Z

## Overview

- Use radio buttons (not switches) when only one item can be selected from a list
- Label should be scannable
- Selected items are more prominent than unselected items

> **Figure:** Radio buttons can be selected *(Picture: 1 radio button is selected from a list of 4 radio buttons of different ringtones.)*

### Resources & availability

### What’s new

- Color: New color mappings and compatibility with dynamic color

> **Figure:** Radio buttons feature new color mappings *(Picture: App screen with 1 active button selected from list of 3 buttons.)*

## Specs

> **Figure:** Radio button icon *(Picture: Diagram of enabled radio button.)*

### Tokens & specs

[Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Radio Button (`md.comp.radio-button`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Icon | `selected.icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `unselected.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `icon.size` | 20dp |
| Enabled / State layer | `state-layer.size` | 40dp |
| Disabled / Icon | `disabled.selected.icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `disabled.selected.icon.opacity` | 0.38 |
| Disabled / Icon | `disabled.unselected.icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `disabled.unselected.icon.opacity` | 0.38 |
| Hovered / State layer | `selected.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `unselected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `unselected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `selected.hover.icon.color` | `md.sys.color.primary` |
| Hovered / Icon | `unselected.hover.icon.color` | `md.sys.color.on-surface` |
| Focused / State layer | `selected.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `unselected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `unselected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `selected.focus.icon.color` | `md.sys.color.primary` |
| Focused / Icon | `unselected.focus.icon.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `unselected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `selected.pressed.icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Icon | `unselected.pressed.icon.color` | `md.sys.color.on-surface` |

### Color

> **Figure:** Radio button color roles used for light and dark themes: Primary; On surface variant *(Picture: Diagram of selected and unselected radio button colors.)*

#### Adjacent text label color

Use the color role **on surface** for adjacent text labels. This remains the same even if interacting with the label or component.

> **Figure:** The text color remains the same regardless if the button is selected or not *(Picture: Radio buttons with labels. The labels are the same color for both selected and unselected radio buttons.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

> **Figure:** Enabled; Hover; Focus; Pressed; Disabled *(Picture: Diagram of radio button states including enabled, hover, focus, pressed, and disabled.)*

[State specs are in the token module above](/m3/pages/radio-button/specs#3eef19a6-cdcb-4ecf-b1af-2b8095d485ac)

### Measurements

> **Figure:** Radio button size measurements *(Picture: Diagram of radio button layout values.)*

| Attribute | Value |
| --- | --- |
| Icon size | 20dp |
| State layer size | 40dp |
| Target size | 48dp |

## Guidelines

> **Figure:** Radio buttons *(Picture: 1 radio button is selected from a list of 4 radio buttons of different ringtones.)*

### Usage

Radio buttons are the recommended way to allow users to make a single selection from a list of options.

Only one radio button can be selected at a time.

> **Video:** Radio buttons should always be accompanied by clear inline labels *(Picture: 1 of 3 languages is chosen using radio buttons. Selecting a language deselects the previous 1.)*

Use radio buttons to:

- Select a single option from a set
- Expose all available options

> **Figure:** Radio buttons are single-select, unlike checkboxes which are multi-select *(Picture: 2 radio buttons are used for allowing or turning off notifications. 2 checkboxes are used for microphone and location access.)*

> **Do:** Use radio buttons when only one option can be selected from a list *(Picture: Filter page with 4 sort by options as radio buttons. Relevance is selected.)*

> **Do:** Use checkboxes when multiple options can be selected from a list *(Picture: Meal options page with the Additions item selected, along with 4 nested checkboxes for selecting various toppings. All checkboxes are selected.)*

Avoid nesting radio buttons or using radio buttons to select multiple options.

> **Don't:** Don’t nest radio buttons *(Picture: Selected radio button with 2 nested radio buttons.)*

> **Don't:** Don’t allow radio buttons to select multiple options *(Picture: 2 radio buttons selected at once from a list of 3 buttons.)*

#### Alternate selection controls

Radio buttons are one of several selection controls, which allow people to make choices such as selecting options or switching settings on or off.

Switches and checkboxes are alternative selection controls that can be used to change settings or preferences.

> **Figure:** Switches *(Picture: A selected and unselected switch.)*

> **Figure:** Checkboxes *(Picture: An unselected and selected checkbox.)*

Use radio buttons when there are five or fewer options.

Consider using a drop-down menu instead of radio buttons when it’s important to save space on a screen. However, drop-down menus require additional steps for a person, both in the number of clicks and cognitive effort.

> **Do:** Use radio buttons when there are five or fewer options *(Picture: A filter UI with 1 radio button selected from a list of 3 buttons.)*

> **Do:** Consider using a drop-down menu instead of radio buttons when space is constrained *(Picture: A dropdown menu with a list of 4 options.)*

### Anatomy

> **Figure:** Selected icon; Adjacent label text; Unselected icon *(Picture: 3 elements of a radio button.)*

#### Adjacent label text

Always pair radio buttons with an adjacent label describing what the radio button selects.

Because only one radio button can be selected at a time, each choice must have its own label.

> **Video:** Radio button always need label text *(Picture: Checkout page with 2 radio buttons for home and office addresses. The labels are "Home" and "Office.")*

### Placement

Radio buttons are often arranged in stacked layouts.

> **Figure:** Settings page with 3 stacked radio buttons for selecting a language.

Radio buttons should be vertically listed and have one option always selected.

> **Do:** Radio buttons should always have one option pre-selected *(Picture: 3 radio buttons with 1 option selected.)*

> **Caution:** Avoid using horizontal radio button lists *(Picture: 2 radio buttons side by side with 1 option selected.)*

### Behavior

A radio button is successfully selected when a person clicks or taps either the radio button icon or the label.

> **Video:** Radio buttons should take effect immediately, unless they're in a dialog or page that needs to be saved *(Picture: Selecting the radio button for dark theme instantly changes the screen to dark theme.)*

## Accessibility

### Use cases

People should be able to do the following with assistive technology:

- Navigate to a radio button
- Select a radio button
- Get appropriate feedback based on input type

### Interaction & style

A radio button can be either selected or unselected. Selecting one radio button deselects any others. A radio group can start with one radio button selected, or none selected.

Once a radio button is selected, the group can’t be deselected. To let people opt out of their selection, either provide a **Not applicable** or **No option** radio button, or provide a separate way to deselect all radio buttons, like **Clear selection**.

People should be able to select either the text label or the radio button to select an option.

> **Video:** Only one radio button is selected at a time *(Picture: Selecting between radio buttons for a home and office address.)*

#### Avoid applying density by default

Don't apply density to radio buttons by default. This lowers their targets below Material's recommendation of 48x48 CSS pixels. Instead, give people a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure this density setting can be easily reverted when it's active, keep all targets to change it at a minimum of 48x48 CSS pixels each.

### Initial focus

When outside the radio group, **Tab** moves focus directly to the selected radio button, or the first one if none are selected.

**Shift+Tab** instead focuses on the last radio if none are selected.

Use the **arrows** to navigate between options.

> **Figure:** Tab brings the focus to the initially selected item or the initial radio option *(Picture: The Tab key focuses on the first of 2 stacked radio buttons.)*

> **Figure:** Arrows move to next element in a list *(Picture: The up and down arrow keys move through a list of stacked radio buttons.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Moves focus into the group to the selected radio button, or the first if none are selected |
| **Shift** + **Tab** | Moves focus into the group to the selected radio button, or the last if none are selected |
| **Arrows** | Moves focus and selects the previous or next radio button. Wraps focus and selection between the first and last radio buttons. |
| **Space** | Selects a focused radio button. If already selected, does nothing. |

### Labeling elements

If the UI text is correctly linked to the radio button, assistive tech such as a screenreader will read the UI text, followed by the component’s role.

The accessibility label for a group of radio buttons is typically the same as its title. The role is **Radio group**.

> **Figure:** Label the radio group based on the category title *(Picture: Accessibility tags for a radio button group.)*

The accessibility label for an individual radio button is typically the same as its adjacent text label.

> **Figure:** Label the radio button based on its label text *(Picture: Accessibility tags for a radio button.)*
