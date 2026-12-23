# Scroll fields

slug: scroll-fields  |  updated: 2026-11-17T22:18:50.735Z

## Overview

- Two different modes of input: scroll and input
- Three recommended sizes: small (1-2 digits), medium (3 digits), and large (4 digits)
- Can be finite or an infinitely looping list
- Can be combined to select different measurements and include multiple values

> **Figure:** Scroll fields come in three sizes: small, medium, and large *(Picture: 6 variations of the scroll field at varying widths.)*

### Availability & resources

### M3 Expressive update

The scroll field was introduced in the expressive update. More on M3 Expressive

## Specs

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values. [Learn more about design tokens](/m3/pages/design-tokens)

#### Tokens: Scroll field (`md.comp.scroll-field`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled | `container.height` | 200dp |
| Enabled | `container.min-height` | 120dp |
| Enabled | `container-2-digits.min-width` | 100dp |
| Enabled | `container-3-digits.min-width` | 120dp |
| Enabled | `container-4-digits.min-width` | 186dp |
| Enabled | `items.gap` | `md.sys.measurement.space200` = 16dp |
| Enabled | `container.shape` | `md.sys.shape.corner.large` = 16dp |
| Enabled | `container.color` | `md.sys.color.surface-container-lowest` |
| Enabled | `item.unselected.color` | `md.sys.color.outline` |
| Enabled | `item.unselected.label-text.type` | `md.sys.typescale.display-medium` = 45/52 400 |
| Enabled | `item.selected.color` | `md.sys.color.on-surface` |
| Enabled | `item.selected.label-text.type` | `md.sys.typescale.emphasized.display-large` = 57/64 500 tracking -0.25 |
| Enabled | `selection.transition` | `md.sys.motion.spring.fast.spatial` |
| Enabled | `state-layer.color` | `md.sys.color.on-surface` |
| Enabled | `active.container.outline.color` | `md.sys.color.primary` |
| Enabled | `active.container.outline.width` | 2dp |
| Enabled | `active.item.selected.color` | `md.sys.color.primary` |
| Enabled | `active.caret.color` | `md.sys.color.primary` |
| Disabled | `container.disabled.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `item.disabled.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `active.container.disabled.outline.color` | `md.sys.color.on-surface` |
| Disabled | `active.container.disabled.outline.opacity` | `md.sys.state.disabled.state-layer-opacity` = 0.38 |
| Disabled | `active.item.selected.disabled.color` | `md.sys.color.on-surface` |
| Hovered | `hovered.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused | `focused.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused | `focused.indicator.color` | `md.sys.color.secondary` |
| Focused | `focused.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused | `focused.indicator.outline.outer-offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |

### Anatomy

> **Figure:** Scroll field container; Inactive number; Active number; Selected scroll field container; Selected active number; Cursor *(Picture: Diagram identifying the 6 elements of a scroll field.)*

### Color

> **Figure:** Scroll field color roles used for light and dark themes: Surface container lowest; Outline; On surface; Primary; Primary; Primary *(Picture: Side-by-side light and dark diagrams indicating the 6 different color elements of a scroll field.)*

### States

> **Figure:** Enabled (inactive); Hovered (inactive); Focused (inactive); Disabled (inactive); Enabled (active); Hovered (active); Focused (active); Disabled (active) *(Picture: Side-by-side light and dark diagram showing the 8 interactive states of scroll fields.)*

### Measurements

Scroll fields hug the contents by default, down to a minimum width and height per size. In larger windows, the fields can fill the container instead, or have a custom fixed size.

> **Figure:** Small (1-2 digits); Medium (3 digits); Large (4 digits) *(Picture: Diagram of width and height measurements for scroll fields, by number of digits.)*

### High contrast

High contrast mode is an accessibility feature that aims to maximize legibility by using a limited color palette, like black and white. [Learn more about high contrast](/m3/pages/color/how-the-system-works#0207ef40-7f0d-4da8-9280-f062aa6b3e04)

> **Figure:** Scroll field in high-contrast mode *(Picture: Two fields, one with scroll and one with direct input, using high-contrast mode.)*

## Guidelines

> **Video:** Scroll fields provide a flexible, focused way for people to input or adjust specific measurements and numeric values *(Picture: Close-up of a scroll field component selecting height.)*

### Usage

Scroll fields are an expressive way to select from a list of options. They're best used for numbers, but can be customized to many different use cases.

> **Figure:** Scroll fields are best used for choosing from a list of numbers *(Picture: Fitness app with scroll fields used to set desired heart rate.)*

Scroll fields can be used for time selection, as well as other units of measurement like distance, weight, or temperature.

> **Figure:** Temperature can be set through paired scroll fields *(Picture: UI displaying scroll fields setting temperature.)*

Use scroll fields alongside other controls, like button groups, to set more specific filters or add greater choice.

If using scroll fields to choose time, use a time picker instead.

> **Figure:** Scroll fields can be used along with options for day to add precision *(Picture: Bottom sheet with an alarm using scroll fields for time, along with button group options for date of week.)*

Multiple scroll fields can be placed side by side. If each scroll field is tracking a different value, clearly label each field.

> **Figure:** Add labels to scroll fields affecting different values *(Picture: A timer with three scroll fields aligned to hours, minutes, and seconds.)*

#### Support keyboard input

For accessibility, scroll fields should have an option to swap to text input for keyboard users. Place this button near the scroll field.

In scroll time pickers, this button is built-in.

> **Figure:** When scroll fields are present, the keyboard icon allows switching to text input *(Picture: Fitness app displaying a field for calories through scroll, with a keyboard icon to switch to text input.)*

### Anatomy

The scroll field has different parts that can be customized.

> **Figure:** Scroll field container; Inactive value; Active value *(Picture: Diagram of scroll field listing container, inactive value, and active value.)*

> **Figure:** Selected scroll field container with highlight; Selected active value; Cursor *(Picture: Diagram of scroll field elements with an active value and a container using a highlight and cursor.)*

### Behavior

#### Scrolling

To scroll between values in a field, swipe the field, or tap the inactive value above or below to navigate to it.

> **Video:** Scroll through values by swiping or tapping the inactive values *(Picture: ISO values are listed on a camera app, with inactive values scrollable by swiping or selecting the values themselves.)*

#### Motion

Scrolled items snap to always be vertically centered. The active value is darker with an increased font size.

> **Video:** The item in the center of the container snaps into place *(Picture: Month and day in separate scroll fields being used for date selection.)*

#### Input behavior

When text input is selected, the numeric or standard keyboard can be used to select values.

For strings, the selection should auto-complete based on the initial character entered.

Any errors should appear below the scroll fields, and should highlight the incorrect value.

> **Video:** Choosing text input swaps the focused scroll field to a text field *(Picture: UI for logging water shows numeric values added by keyboard after first selecting keyboard icon.)*

### Sizing

Material recommends only using up to four digits in scroll fields. However, more digits can still be added as needed. There are three size options with their own minimum widths:

- Small (1-2 digits): 100dp
- Medium (3 digits): 144dp
- Large (4 digits): 186dp

> **Figure:** Small (1-2 digits); Medium (3 digits); Large (4 digits) *(Picture: Three different sizes of scroll fields: small with 2 digits, medium with 3 digits, and large with 4 digits.)*

Avoid very long lists in scroll fields, such as consecutive numbers with five or more digits. Values should be quick to scroll to.

To avoid excessive scrolling time, add intervals between values, or use a different component for precise entry, like a text field.

> **Don't:** Using five or more digits implies a long scroll time, unless values aren’t consecutive *(Picture: A banking app set to transfer money with the dollar amount running to five digits on a scroll field.)*

### Placement

#### Inline is preferred

Whenever possible, place scroll fields inline with content. When scroll fields are inline, people can easily see surrounding content.

> **Figure:** Inline scroll fields are ideal for multiple values that should be set together, like ISO, shutter speed, and aperture camera settings *(Picture: Camera app showing values for aperture and shutter speed above a scroll field to select ISO value.)*

#### Non-modal dialog

When scroll fields can’t be placed inline, use a popup container like a non-modal dialog.

> **Figure:** When space is limited, scroll fields can be placed in a non-modal dialog *(Picture: An option to select a “custom amount” produces 2 scroll fields as a non-modal dialog to select total amount in ounces or liters.)*

#### Modal dialog

Modal dialogs should be used rarely, when the UI is too cluttered for a non-modal dialog.

> **Caution:** Scroll fields can be placed in modals if needed *(Picture: A modal listing temperature settings through two scroll fields.)*

### Adaptive design

On larger screens, consider increasing scroll field height and width to more comfortably fill the containers they’re placed within.

> **Video:** A taller and wider scroll field better fits the larger layout *(Picture: Scroll fields adapt to smaller or larger device size, filling the space.)*

#### Customizations

Scroll fields can be customized to have a fixed size, or to adapt in size depending on the space they’re placed in. To preserve usability:

- Visually crop inactive values to indicate that more values are available by scrolling
- Corner radius shouldn't be less than 16dp

> **Figure:** Scroll fields are customizable to fit panes of any size *(Picture: Custom widths for a scroll field.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Select or enter values and units of measurement
- Enter measurement selection manually using input fields

### Interaction & style

#### Include both swipe & text input options

Any scroll field needs a way to also input text with a keyboard, like a toggle button next to the scroll fields, or a separate text field.

Material's scroll time picker has a built-in button that toggles to an input time picker. Consider using a similar pattern.

> **Video:** Scroll fields are always paired with an input toggle in time pickers to allow text input *(Picture: The keyboard toggle on a scroll field activates input mode and allows direct entry of liters.)*

#### Targets

Targets for inactive values need to maintain a minimum height of 48dp, which stretches outside the container by default.

> **Figure:** All inactive values present should have a minimum 48dp height *(Picture: Diagram showing scroll field’s tap targets.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Focus lands on scroll field |
| **Space** or **Enter** | Activates the scroll field |
| **Up** / **Down** | Selects option above or below in scroll field’s list |
