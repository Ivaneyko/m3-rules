# Switch

slug: switch  |  updated: 2026-07-17T07:02:52.596Z

## Overview

- Use switches (not radio buttons) if the items in a list can be independently controlled
- Switches are the best way to let people adjust settings
- Make sure the switch’s selection (on or off) is visible at a glance

> **Figure:** Switches can be toggled on and off *(Picture: A switch in two states, off and on.)*

### Availability & resources

### Differences from M2

- Accessibility: Visual presentation is more accessible
- Color: New color mappings meet Material's non-text-contrast requirements in addition to compatibility with dynamic color
- Icons: Ability to have an optional icon within the switch handle
- Layout: Track is taller and wider

> **Figure:** M2: Switches have a circular handle that extends beyond the edge of the track *(Picture: M2 switches in off and on states.)*

> **Figure:** M3: Switches have a taller and wider track, new color mappings, and the ability to show an icon in the handle *(Picture: M3 switch shown toggled off and toggled on. When switched on, it has a checkmark icon.)*

## Specs

> **Figure:** Track; Handle (formerly "thumb"); Icon *(Picture: 3 elements of a switch.)*

### Tokens & specs

Browse the component elements, attributes, tokens, and their values. [Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Switch (`md.comp.switch`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Icon | `selected.icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `selected.icon.size` | 16dp |
| Enabled / Icon | `unselected.icon.color` | `md.sys.color.surface-container-highest` |
| Enabled / Icon | `unselected.icon.size` | 16dp |
| Enabled / Track | `track.height` | 32dp |
| Enabled / Track | `track.width` | 52dp |
| Enabled / Track | `unselected.track.outline.color` | `md.sys.color.outline` |
| Enabled / Track | `track.outline.width` | 2dp |
| Enabled / Track | `track.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Track | `selected.track.color` | `md.sys.color.primary` |
| Enabled / Track | `unselected.track.color` | `md.sys.color.surface-container-highest` |
| Enabled / Handle | `unselected.handle.height` | 16dp |
| Enabled / Handle | `with-icon.handle.height` | 24dp |
| Enabled / Handle | `selected.handle.height` | 24dp |
| Enabled / Handle | `pressed.handle.height` | 28dp |
| Enabled / Handle | `unselected.handle.width` | 16dp |
| Enabled / Handle | `with-icon.handle.width` | 24dp |
| Enabled / Handle | `selected.handle.width` | 24dp |
| Enabled / Handle | `pressed.handle.width` | 28dp |
| Enabled / Handle | `handle.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Handle | `selected.handle.color` | `md.sys.color.on-primary` |
| Enabled / Handle | `unselected.handle.color` | `md.sys.color.outline` |
| Enabled / State layer | `state-layer.size` | 40dp |
| Enabled / State layer | `state-layer.shape` | `md.sys.shape.corner.full` = full |
| Disabled / Icon | `disabled.selected.icon.color` | `md.sys.color.on-surface` |
| Disabled / Icon | `disabled.selected.icon.opacity` | 0.38 |
| Disabled / Icon | `disabled.unselected.icon.color` | `md.sys.color.surface-container-highest` |
| Disabled / Icon | `disabled.unselected.icon.opacity` | 0.38 |
| Disabled / Track | `disabled.track.opacity` | 0.12 |
| Disabled / Track | `disabled.selected.track.color` | `md.sys.color.on-surface` |
| Disabled / Track | `disabled.unselected.track.color` | `md.sys.color.surface-container-highest` |
| Disabled / Track | `disabled.unselected.track.outline.color` | `md.sys.color.on-surface` |
| Disabled / Handle | `disabled.unselected.handle.opacity` | 0.38 |
| Disabled / Handle | `disabled.selected.handle.opacity` | 1 |
| Disabled / Handle | `disabled.selected.handle.color` | `md.sys.color.surface` |
| Disabled / Handle | `disabled.unselected.handle.color` | `md.sys.color.on-surface` |
| Hovered / Icon | `selected.hover.icon.color` | `md.sys.color.primary` |
| Hovered / Icon | `unselected.hover.icon.color` | `md.sys.color.surface-container-highest` |
| Hovered / Track | `selected.hover.track.color` | `md.sys.color.primary` |
| Hovered / Track | `selected.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / Track | `selected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Track | `unselected.hover.track.color` | `md.sys.color.surface-container-highest` |
| Hovered / Track | `unselected.hover.track.outline.color` | `md.sys.color.outline` |
| Hovered / Track | `unselected.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / Track | `unselected.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Handle | `selected.hover.handle.color` | `md.sys.color.primary-container` |
| Hovered / Handle | `unselected.hover.handle.color` | `md.sys.color.on-surface-variant` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Icon | `selected.focus.icon.color` | `md.sys.color.primary` |
| Focused / Icon | `unselected.focus.icon.color` | `md.sys.color.surface-container-highest` |
| Focused / Track | `selected.focus.track.color` | `md.sys.color.primary` |
| Focused / Track | `selected.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / Track | `selected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Track | `unselected.focus.track.color` | `md.sys.color.surface-container-highest` |
| Focused / Track | `unselected.focus.track.outline.color` | `md.sys.color.outline` |
| Focused / Track | `unselected.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / Track | `unselected.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Handle | `selected.focus.handle.color` | `md.sys.color.primary-container` |
| Focused / Handle | `unselected.focus.handle.color` | `md.sys.color.on-surface-variant` |
| Pressed (ripple) / Icon | `selected.pressed.icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Icon | `unselected.pressed.icon.color` | `md.sys.color.surface-container-highest` |
| Pressed (ripple) / Track | `selected.pressed.track.color` | `md.sys.color.primary` |
| Pressed (ripple) / Track | `selected.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / Track | `selected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Track | `unselected.pressed.track.color` | `md.sys.color.surface-container-highest` |
| Pressed (ripple) / Track | `unselected.pressed.track.outline.color` | `md.sys.color.outline` |
| Pressed (ripple) / Track | `unselected.pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Track | `unselected.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Handle | `selected.pressed.handle.color` | `md.sys.color.primary-container` |
| Pressed (ripple) / Handle | `unselected.pressed.handle.color` | `md.sys.color.on-surface-variant` |

*6 deprecated tokens left out.*

### Color

> **Figure:** Switch color roles used for light and dark themes: Surface container highest; Outline; Outline; Primary; On primary; On primary container *(Picture: 6 color roles of a switch in light and dark themes.)*

#### Adjacent text label color

Use the color role **on surface** for adjacent text labels. This remains the same even if interacting with the label or component.

> **Figure:** The text label uses **on surface**. Supporting text may use **on surface variant**. *(Picture: The large body text adjacent to switches uses "on surface" color and the body text uses "on surface variant.")*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states)

> **Figure:** Enabled; Hovered; Focused; Pressed; Disabled *(Picture: 5 states of a switch shown in light and dark themes.)*

[State specs are in the token module above](/m3/pages/switch/specs#3708644e-b4d7-4237-bb0a-7afeeae4a9b0)

### Measurements

> **Figure:** Switches without icons *(Picture: Measurements of switches without icons.)*

> **Figure:** Pressed switches without icons *(Picture: Measurements of pressed switches without icons.)*

> **Figure:** Switches with icons *(Picture: Measurements of switches with icons.)*

> **Figure:** Pressed switches with icons *(Picture: Measurements of pressed switches with icons.)*

| Element | Attribute | Value |
| --- | --- | --- |
| Track | Height | 32dp |
| Track | Width | 52dp |
| Track | Outline width | 2dp |
| Track | Shape | [md.sys.shape.corner.full](/m3/pages/shape/corner-radius-scale#56e2bfb5-4bec-49bd-b3a3-bd822c8ab88e) |
| Handle | Height (unselected) | 16dp |
| Handle | Height - with icon | 24dp |
| Handle | Height (selected) | 24dp |
| Handle | Height (pressed) | 28dp |
| Handle | Width (unselected) | 16dp |
| Handle | Width - with icon | 24dp |
| Handle | Width (selected) | 24dp |
| Handle | Width (pressed) | 28dp |
| Handle | Shape | [md.sys.shape.corner.full](/m3/pages/shape/corner-radius-scale#56e2bfb5-4bec-49bd-b3a3-bd822c8ab88e) |
| State layer | Size | 40dp |
| State layer | Shape | [md.sys.shape.corner.full](/m3/pages/shape/corner-radius-scale#56e2bfb5-4bec-49bd-b3a3-bd822c8ab88e) |
| Target | Size | 48dp |
| Icon | Size (selected) | 16dp |
| Icon | Size (unselected) | 16dp |

### Configurations

1. Without icons
2. Icon on selected switch
3. Icon on selected and unselected switch

> **Figure:** 3 example switches with and without icons in on and off states.

## Guidelines

> **Figure:** Switches change settings and other options immediately *(Picture: A switch in 2 states, off and on.)*

### Usage

Switches are best used to adjust settings and other standalone options.

They make a binary selection:

- On and off
- True and false

The effects of a switch should start immediately, without needing to save.

> **Video:** Use a switch to turn an option on and off *(Picture: Toggling a switch turns on dark mode in Settings on a mobile device.)*

Use switches to:

- Toggle a single item on or off
- Immediately activate or deactivate something

> **Figure:** Switches are commonly used on mobile to turn settings on or off *(Picture: Switch used in notification settings to turn on and off the "play over notifications" function.)*

Switches control binary options, not opposing ones. A binary option represents a single selection that's either on or off.

Opposing options are when only one option in a set can be selected at a time, like a list or map view. Use a connected button group instead.

> **Do:** Use a connected button group to choose between opposing options *(Picture: A connected button group with options of List View and Map View.)*

> **Don't:** Avoid using switches to toggle between opposing options *(Picture: A switch with non-binary options of List View and Map View.)*

#### Alternate selection controls

Checkboxes, radio buttons, and switches are the three main kinds of selection controls. They help people make choices, like selecting options or turning settings on and off.

Use checkboxes to select multiple related options in a list.

Use radio buttons to select a single option in a list.

Use switches to select standalone or more verbose options in a list, like settings.

> **Figure:** Checkboxes *(Picture: 2 checkboxes, 1 unchecked and 1 checked.)*

> **Figure:** Radio buttons *(Picture: 2 radio buttons, 1 in an enabled state, 1 in a disabled state.)*

> **Do:** Use checkboxes (not switches) to let people select one or more options from a list *(Picture: Mobile screen with checkboxes to select list items and call to action button to update the list.)*

> **Don't:** A switch can't replace a button. People expect a call to action to be a button, not a switch. *(Picture: Mobile screen with checkboxes to select list items and call to action switch to update the list.)*

> **Do:** Use radio buttons (not switches) when only one item can be selected from a list *(Picture: Radio buttons used to select a language for a mobile app.)*

> **Don't:** Avoid using a switch to select multiple options that require people to save. Switches should be immediate. Use checkboxes instead. *(Picture: Mobile screen with switches to select list items and call to action button to update the list.)*

### Anatomy

> **Figure:** Track; Handle; Icon (optional) *(Picture: 3 elements of a switch.)*

#### Icon (optional)

The switch handle can contain an optional icon.

> **Video:** The icon within the handle should always communicate the switch's selection *(Picture: A checkmark appears on the filled circle of a handle when the switch is toggled on.)*

Icons can be used to visually emphasize the switch’s selection. The icon’s meaning should be clear and unambiguous to help the people understand whether switch is on or off.

> **Do:** Use icons that clearly communicate whether the switch is on or off, such as an X and a checkmark *(Picture: 2 switches, the unselected state icon is an X, and the selected state is a checkmark.)*

> **Don't:** Avoid using more ambiguous or non-binary icons, such as a moon or edit icon *(Picture: A switch’s unselected handle icon is a moon and the selected state icon is a pencil.)*

#### Label text

Switches should always be paired with an inline label describing what the switch controls when selected.

> **Do:** Keep labels short and direct. A label should describe what the control does when the switch is on. *(Picture: Switch label text: 1. Permission manager, App has access to your data. 2. Camera access, app has access to your camera. 3. Show password.)*

> **Don't:** Don't add label text into the switch; the font size would be too small to be accessible. Use an appropriate icon instead. *(Picture: On a mobile screen’s privacy settings, 2 switches have “On” label text and checkmark icons. The last switch has “Off” label text and no icon.)*

### Placement

Switches are often arranged in stacked layouts.

> **Figure:** Settings screens are common places to use switches *(Picture: Screen showing labels and stacked switches in varying on/off modes.)*

### Behavior

A switch is successfully toggled when the handle slides to the other side of the track after an interaction.

> **Video:** When selected, the switch handle slides to the opposite end of the track *(Picture: A switch is toggled to turn on airplane mode and Wi-Fi switch automatically turns off.)*

When a person toggles a switch, its handle size changes and the corresponding action takes effect immediately.

> **Video:** The **on** state of the switch is indicated by a larger handle size *(Picture: When selected the switch’s handle gets larger and a checkmark appears on the filled circle.)*

## Accessibility

### Use cases

People should be able to do the following with assistive technology:

- Navigate to a switch with a keyboard or switch input
- Toggle the switch on and off
- Get appropriate feedback based on input type documented under [Interaction & style](/m3/pages/switch/accessibility#c0e9fae1-48df-428b-b028-4f7be071ada3)

### Interaction & style

The switch handle increases in size to indicate interactivity for both touch and cursor control interactions.

**Touch**

When tapped or dragged, the handle size grows, providing interaction feedback.

**Cursor**

When hovered (in both on and off states), the hover area grows, providing a visual cue that the handle is interactive. When clicked, the handle size grows.

> **Figure:** Touch: Tap, Drag *(Picture: The switch handle increases in size when tapped and dragged.)*

> **Figure:** Cursor: Hover, Click *(Picture: The cursor changes from an arrow to a hand pointer when hovering over and clicking the switch.)*

#### Avoid applying density by default

Don't apply density to switches by default — this lowers their targets below our best practice of 48x48 CSS pixels. Instead, give people a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure that this density setting can easily be reverted when it's active, keep all targets to change it at a minimum 48x48 CSS pixels each.

### Initial focus

Initial focus lands directly on the switch’s handle, since it’s the primary interactive element of the component.

> **Figure:** Focus lands on the switch handle *(Picture: The focus is on the switch handle, which is toggled on.)*

> **Figure:** The switch is toggled using **Space** or **Enter** *(Picture: Space or Enter is used to toggle the switch off.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Focus lands on the switch handle |
| **Space** or**Enter** | Toggles the handle on and off |

### Labeling elements

The accessibility label for a switch uses the adjacent label text if implemented correctly.

Assistive tech such as a screen reader will read the UI text followed by the component’s role.

> **Figure:** A switch’s accessibility label can incorporate its adjacent UI text *(Picture: “Dark theme” is the switch’s adjacent label text and the accessibility label.)*

When the visible UI text is ambiguous, accessibility labels need to be more descriptive. For example, a switch visibly labelled **Photo album** would benefit from additional information to clarify the switch’s function.

Consider making the adjacent label text more descriptive when possible. This reduces the need for different accessibility text.

> **Figure:** While the visible label text reads **Photo album**, the accessibility label for this switch clarifies its function: **Photo album access** *(Picture: The accessibility label for the switch is “Photo album access” though the label text is “photo album.”)*
