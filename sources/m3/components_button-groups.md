# Button groups

slug: button-groups  |  updated: 2026-09-16T18:22:44.866Z

## Overview

- Two variants: **standard** and **connected**
- Applies shape morph when pressed and selected
- Connected button groups replace the segmented button
- Works with all button sizes: XS, S, M, L, and XL
- Support for single-select, multi-select, and selection-required

> **Figure:** Button groups can contain buttons and icon buttons *(Picture: A standard button group and a segmented button group.)*

### Availability & resources

### M3 Expressive update

Button groups apply shape, motion, and width changes to buttons and icon buttons to make them more interactive. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**May 2025**

New component added to catalog.

Variants and naming:

- Added standard button group
- Added connected button group
  - Use instead of segmented button, which is no longer recommended

Configurations:

- Works with all button sizes: XS, S, M, L, and XL
- Applies default shape to all buttons: round or square

> **Figure:** Button groups are containers that hold buttons of many shapes and sizes *(Picture: Standard button group in 3 of 5 available sizes, and segmented button group with just icon buttons and just common buttons.)*

## Specs

### Variants

> **Figure:** Standard button group; Connected button group *(Picture: Various colors and shapes of standard and connected button groups.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Standard button group | -- | Available |
| Connected button group | Available as segmented button | Available |

### Configurations

> **Figure:** Configurations for both variants of button groups: Extra small; Small; Medium; Large; Extra large; Single-select and multi-select; Round and square *(Picture: Five sizes of button groups and two shapes of button groups.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Size | XS, S, M, L, XL | -- | Available |
| Default shape | Round, square | -- | Available |
| Selection | Single-select, multi-select, selection-required | Available as segmented button | Available |

### Tokens & specs

Standard and connected button group tokens are organized by size. Select the variant and size from the token set menu. Go to the [button](/m3/pages/common-buttons/specs/) and [icon button](/m3/pages/icon-buttons/specs/) pages to view their tokens. [Learn about design tokens](/m3/pages/design-tokens/overview/)

#### Tokens: Button group standard - Size - Xsmall (`md.comp.button-group.standard.xsmall`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 32dp |
|  | `between-space` | 18dp |
| Pressed | `pressed.item.width.motion.spring.dampening` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
| Pressed | `pressed.item.width.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
| Pressed | `pressed.item.width.multiplier` | 15% |

#### Tokens: Button group standard - Size - Small (`md.comp.button-group.standard.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 40dp |
|  | `between-space` | `md.sys.measurement.space150` = 12dp |
| Pressed | `pressed.item.width.motion.spring.dampening` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
| Pressed | `pressed.item.width.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
| Pressed | `pressed.item.width.multiplier` | 15% |

#### Tokens: Button group standard - Size - Medium (`md.comp.button-group.standard.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `between-space` | `md.sys.measurement.space100` = 8dp |
| Pressed | `pressed.item.width.motion.spring.dampening` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
| Pressed | `pressed.item.width.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
| Pressed | `pressed.item.width.multiplier` | 15% |

#### Tokens: Button group standard - Size - Large (`md.comp.button-group.standard.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `between-space` | `md.sys.measurement.space100` = 8dp |
| Pressed | `pressed.item.width.motion.spring.dampening` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
| Pressed | `pressed.item.width.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
| Pressed | `pressed.item.width.multiplier` | 15% |

#### Tokens: Button group standard - Size - Xlarge (`md.comp.button-group.standard.xlarge`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 136dp |
|  | `between-space` | `md.sys.measurement.space100` = 8dp |
| Pressed | `pressed.item.width.motion.spring.dampening` | `md.sys.motion.spring.fast.spatial.damping` = numeric 0.9 |
| Pressed | `pressed.item.width.motion.spring.stiffness` | `md.sys.motion.spring.fast.spatial.stiffness` = numeric 1400 |
| Pressed | `pressed.item.width.multiplier` | 15% |

#### Tokens: Button group connected - Size - Xsmall (`md.comp.button-group.connected.xsmall`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 32dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.small` = 8dp |
|  | `pressed.inner-corner.corner-size` | `md.sys.shape.corner-value.extra-small` = 4dp |
|  | `selected.inner-corner.corner-size` | 50% |

#### Tokens: Button group connected - Size - Small (`md.comp.button-group.connected.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 40dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.small` = 8dp |
|  | `pressed.inner-corner.corner-size` | `md.sys.shape.corner-value.extra-small` = 4dp |
|  | `selected.inner-corner.corner-size` | 50% |

#### Tokens: Button group connected - Size - Medium (`md.comp.button-group.connected.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 56dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.small` = 8dp |
|  | `pressed.inner-corner.corner-size` | `md.sys.shape.corner-value.extra-small` = 4dp |
|  | `selected.inner-corner.corner-size` | 50% |

#### Tokens: Button group connected - Size - Large (`md.comp.button-group.connected.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 96dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.large` = 16dp |
|  | `pressed.inner-corner.corner-size` | `md.sys.shape.corner-value.medium` = 12dp |
|  | `selected.inner-corner.corner-size` | 50% |

#### Tokens: Button group connected - Size - Xlarge (`md.comp.button-group.connected.xlarge`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 136dp |
|  | `between-space` | `md.sys.measurement.space25` = 2dp |
|  | `container.shape` | `md.sys.shape.corner.full` = full |
|  | `inner-corner.corner-size` | `md.sys.shape.corner-value.large-increased` = 20dp |
|  | `pressed.inner-corner.corner-size` | `md.sys.shape.corner-value.large` = 16dp |
|  | `selected.inner-corner.corner-size` | 50% |

### Anatomy

Button groups are invisible containers that add padding between buttons and modify button shape. They don’t contain any buttons by default.

> **Figure:** Container *(Picture: The container outlined on both variants of button groups.)*

#### Common layouts

Mix and match buttons and icon buttons for different scenarios.

> **Figure:** Label buttons; Label buttons and icon buttons; Extra small icon buttons; Large icon buttons *(Picture: 4 common layouts of button groups.)*

#### Color

Button groups have no color properties. They can use the default button or toggle button color styles, like filled, tonal, and outlined. Avoid using standard icon buttons or text buttons, as they have no container treatment.

> **Figure:** Filled; Tonal; Outlined; Elevated *(Picture: The container outlined on both variants of button groups.)*

### Selection & activation

**Standard button groups** add interaction between adjacent buttons when a button is selected or activated.

This interaction changes the width, shape, and padding of the selected or activated button, which adjusts the width of buttons directly next to it.

> **Video:** A selected button changes shape, and briefly changes the width of itself and adjacent buttons *(Picture: A selected button in a standard group bounces against its adjacent button, changing their widths.)*

**Connected button groups** don’t add any interaction between buttons when selected or activated.

They only affect the shape of the button being selected or activated.

> **Video:** A selected button changes shape without affecting adjacent buttons *(Picture: A selected button in a connected button group only changes its own shape.)*

### States

#### Standard button group

When a button is pressed, standard button groups modify the width and shape of that button and adjacent buttons.

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed *(Picture: 5 states of a standard button group.)*

When a toggle button is selected in a standard button group, its shape should change between square and round. The color should change according to the [button specs](/m3/pages/common-buttons/specs).

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed *(Picture: 5 states of a standard button group with toggle buttons.)*

#### Connected button group

Connected button groups have different shape changes than standard button groups. Selecting a button does not affect adjacent buttons.

> **Figure:** Connected button group unselected states: Enabled; Disabled; Hovered; Focused; Pressed *(Picture: 5 states of a segmented button group.)*

> **Figure:** Connected button group selected states: Enabled; Hovered; Focused; Pressed *(Picture: 4 states of a segmented button group with toggle buttons.)*

### Measurements

#### Standard button group

Standard groups apply padding between all buttons. The amount of padding changes based on button size to ensure a minimum accessible target size of 48dp. More details on padding: [Button specs](/m3/pages/common-buttons/specs), [icon button specs](/m3/pages/icon-buttons/specs)

> **Figure:** Standard button group inner padding: XS: 18dp; S: 12dp; M: 8dp; L: 8dp; XL: 8dp *(Picture: Standard button group padding measurements.)*

#### Connected button group

For all connected button groups, use 2dp padding. This provides visual consistency at scale.

> **Figure:** Round connected button group inner padding is 2dp at every size. The outer shape is fully round, and the inner shape remains square with the following corner sizes: XS: 4dp; S: 8dp; M: 8dp; L: 16dp; XL: 20dp *(Picture: Connected button group padding and corner radius measurements.)*

> **Figure:** Square connected button group inner padding is 2dp at every size. The outer shape has the following corner sizes: XS: 4dp; S: 8dp; M: 8dp; L: 16dp; XL: 20dp *(Picture: Connected button group padding and corner radius measurements for square buttons.)*

#### Minimum widths

Extra small and small connected button groups have 48dp target areas and a minimum width of 48dp.

> **Figure:** Extra small; Small *(Picture: 48x48dp accessible target areas on the XS and S connected button groups.)*

### Density

Button groups adapt to density of the buttons inside. [More on density](/m3/pages/grids-spacing/density)

> **Figure:** Button groups adapt to the height of the buttons inside, including when density is applied *(Picture: Connected button groups at 0, -1, -2, and -3 density.)*

## Guidelines

> **Video:** Standard button groups add interaction between adjacent buttons *(Picture: A video call with a standard button group. Selecting the mic changes shape and color, and bounces against adjacent buttons.)*

### Usage

There are two variants of button groups: **standard** and **connected**.

**Standard button groups** add interaction between adjacent buttons so they respond to each other. When a button in a standard group is selected:

- The selected button changes shape and width
- A selected toggle button also changes color
- Adjacent buttons move and temporarily change width

> **Figure:** Button groups add more expression to a product *(Picture: A welcome screen with a colorful standard button group. 2 pink icon buttons are narrow, and 1 purple button is labelled “Get started".)*

Mix and match the different button variants, widths, and colors to emphasize what’s important, and to visually group related buttons.

By default, all buttons in a standard group should be the same size (XS to XL) and shape (round or square).

- Only use multiple sizes in a group for hero moments
- Avoid mixing sizes frequently
- Only use a different shape in a group when a button is selected, or to add meaning or contrast

> **Do:** Use the same shapes for buttons in a group, but change other properties like width and color *(Picture: A standard button group with 3 buttons of different colors but the same square shape.)*

> **Caution:** Reserve shape differences in button groups for key interactions *(Picture: A standard button group with 3 buttons, including a round primary button. A square button is used to add items.)*

**Connected button groups** help people select options, switch views, or sort elements in a page.

They behave similarly to standard groups, except they don’t affect adjacent buttons.

Connected groups should replace the baseline segmented button, which is no longer recommended.

> **Video:** Connected button groups can be used to toggle between similar actions *(Picture: Selecting a button in a connected button group labelled “My files,” “Shared,” and “Computers.”)*

Use connected button groups when the button content is related, and buttons can be selected.

> **Figure:** Closely related actions work well in a connected button group *(Picture: A shopping app with an option to choose the volume of an item using a connected button group.)*

Connected button groups should be used for single or multi-select patterns that use toggle buttons.

Avoid using a connected group when none of the buttons can be toggled.

> **Figure:** Use the connected button group with single or multi-select patterns *(Picture: 2 filters using connected button groups of 2 and 4 items. The group with 4 items has multiple buttons selected.)*

#### Color

Avoid mixing color styles in connected button groups; it can make selection and emphasis unclear.

> **Don't:** Don’t mix color styles in connected button groups *(Picture: Selecting a button in a connected button group labelled “My files,” “Shared,” and “Computers.”)*

### Anatomy

> **Figure:** Container *(Picture: 1 element of a button group.)*

#### Container

The standard button group container has padding between buttons so they can animate width and shape without disrupting the product layout.

The standard button group hugs the width of the buttons inside.

> **Figure:** Button groups can animate without affecting their surroundings *(Picture: The container hugs the buttons. Inner padding is highlighted.)*

The connected button group should span the width of the page or surface it’s placed on, increasing the button widths inside.

In larger windows, consider adding a maximum width to the connected group to avoid it growing too wide.

> **Figure:** Connected button groups increase the widths of each button inside and expand to their container width *(Picture: 2 connected button groups, with 2 and 4 buttons respectively, spanning the same width on a screen, with margins from the edge.)*

### Adaptive design

Adaptive design allows an interface to respond or change based on context, such as the user, device, and usage. [More on adaptive design](/m3/pages/layout-overview/adaptive-design/)

#### Resizing

Button groups should move through layouts together in a single line. They shouldn’t wrap to a second line. Multiple button groups can be stacked to keep items close together. However, button groups don’t interact vertically.

Button groups and individual buttons can be set to **fixed** or **flexible** resizing:

- **Fixed**: Manually define the button width (narrow to wide), size (XS to XL), or padding at each breakpoint.
- **Flexible**: Automatically increase or decrease the width of buttons and the button group. Button groups grow until all flexible buttons are at their largest width.

If adjusting button width manually, avoid stretching icon buttons beyond the wide setting.

> **Figure:** Buttons can have width, size, and padding manually adjusted to fit different breakpoints *(Picture: Two button groups, each with distinct width, size, and padding adjusted to fit two different window sizes.)*

In compact windows, consider using smaller, narrower buttons so all buttons in the button group can fit. In large and extra large windows, consider using larger, wider buttons to better fill in the available space.

Flexible buttons or button groups will automatically adjust width.

> **Video:** Set the size, shape, and padding to manually adjust the button group at different breakpoints *(Picture: Button group is adjusted to fill the window size.)*

When scaling to larger breakpoints, make sure that the visual hierarchy of each button is preserved using qualities like color and size.

For example, the primary action should remain the largest, widest, or most visually prominent button at all breakpoints.

> **Video:** Maintain hierarchy across layouts and devices *(Picture: Narrow buttons in a group on a compact window become a mixture of wide and narrow buttons on a larger window.)*

#### Presentation

Buttons at the trailing edge of the button group can be customized to collapse into an overflow menu at smaller breakpoints, and become visible again at larger sizes. Place the overflow menu at the trailing end of the group.

Buttons outside the group aren’t affected by button group behavior.

> **Video:** Buttons should become hidden in an overflow menu or visible again, depending on screen size. Buttons outside the button group, like the **end call** button, will not be affected. *(Picture: Buttons collapse into an overflow menu when window size shrinks, and reappear when window size expands.)*

### Behavior

#### Pressed

When a button is pressed, it changes width and shape.

In a standard button group, pressing a button also affects the width of adjacent buttons.

In a connected button group, only the shape of the pressed button changes.

> **Video:** Pressing buttons in a standard group changes the width of adjacent buttons *(Picture: In a calculator app, pressing numbers changes the width of adjacent numbers.)*

#### Selected

A selected button should change shape from round to square, or square to round.

> **Video:** Selected buttons should change shape *(Picture: A video call with a standard button group. Selecting the mic changes shape and color, and bounces against adjacent buttons.)*

## Accessibility

### Use cases

People should be able to do the following with assistive technology:

- Navigate to and interact with each button in the group
- Identify when buttons are selected

### Interaction & style

Each button in a group should have a minimum 48x48dp target.

Extra small and small button groups have larger inner padding to ensure accessible targets. Avoid reducing the padding in these sizes.

> **Figure:** Extra small button group; Small button group *(Picture: Extra small and small button groups with 48x48dp target areas annotated over top. The area is larger than the buttons.)*

#### Initial focus

The button group container is not a focusable element. Initial focus should land on the first button in the group and then move to each button.

> **Figure:** Initial focus should land on the first button, not on the container *(Picture: Focus order lands on the first button, then the next buttons.)*

Use **Tab** to navigate to a button group, the arrow keys to navigate between each item in the group, and **Space** or **Enter** to select a focused button.

> **Figure:** **Tab**: Initial focus lands on the first button; Arrow keys: Navigate between items; **Space** or **Enter**: Selects a focused item *(Picture: Button group with annotations for navigation with Tab and selecting with Space or Enter.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Navigate between buttons |
| Arrow keys | Navigate inside the component |
| **Space** or **Enter** | Activate a focused button |

### Labeling elements

The button group container doesn't need to be labeled. Label each button according to the button and icon button accessibility guidance.

> **Figure:** Label each button within the button group *(Picture: In a messaging products, an email icon is labelled “email” with the role “button”.)*
