# Sliders

slug: sliders  |  updated: 2026-07-17T07:12:59.594Z

## Overview

- Three variants: Standard, centered, range
- Has five sizes, vertical and horizontal orientation, and an optional inset icon
- Sliders should present the full range of available values
- The slider value should take effect immediately

> **Video:** Sliders change values along a range *(Picture: A vertical slider changes the brightness of bedroom lights.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The slider includes expressive configurations for orientation, shape sizes, and an inset icon. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Updated on Android Views (MDC-Android) and Jetpack Compose.

Variants and naming:

- Changed **continuous** slider to **standard** slider
- The **discrete** slider is now the **stops** configuration

New configurations:

- Orientation: Horizontal, vertical
- Optional inset icon (standard slider only)
- Sizes: XS (existing default), S, M, L, XL

> **Figure:** Standard slider; Centered slider; Range slider *(Picture: 3 M3 Expressive sliders.)*

### Previous updates

#### Visual refresh to improve non-text contrast

**Dec 2023:** Updated on Android Views (MDC-Android) and Jetpack Compose.

- **Configuration:** Added centered configuration and range selection
- **Shape:** New shape for slider tracks and handles. Slider elements change shape when selected.
- **Motion:** Slider handle adjusts width upon selection. Slider tracks adjust in shape when sliding to the edge.
- **Color:** Refreshed color mappings

> **Figure:** M3 visual refresh: Sliders have a stop indicator, larger label text, and a vertical handle that narrows when pressed. Centered sliders start from the middle instead of the leading edge. *(Picture: M3 visually-refreshed slider.)*

### Differences from M2

- **Color**: New color mappings and compatibility with dynamic color

> **Figure:** M2: Sliders have a circular handle and a small label when pressed *(Picture: M2 slider.)*

> **Figure:** M3: Sliders have new color mappings and support dynamic color *(Picture: Original M3 slider.)*

## Specs

### Variants

> **Figure:** Standard; Centered; Range *(Picture: 3 variants of sliders.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Standard | Available as “continuous” slider | Available |
| Centered | Available (web only) | Available |
| Range | Available | Available |
| Discrete | Available | Available as “stops” configuration |

### Configurations

> **Figure:** Orientation: Horizontal, vertical; Size: XS, S, M, L, XL *(Picture: Orientation and size configurations of sliders.)*

> **Figure:** Inset icon; Stops; Value indicator *(Picture: Optional anatomy configurations of sliders.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Inset icon | No (default) | Available | Available |
| Inset icon | Yes | -- | Available |
| Orientation | Horizontal (default) | Available | Available |
| Orientation | Vertical | -- | Available |
| Size | XS (default) | Available | Available |
| Size | S, M, L, XL | -- | Available on Android Views (MDC-Android). Available as tokens on other platforms.* |
| Stop indicators | No (default), Yes | Available as “discrete” slider | Available |
| Value Indicator | No (default), Yes | Available | Available |

*Configurations only available using tokens don’t have implemented presets in code. To change the size, swap the default size tokens md.comp.slider.**xsmall**.[...] with those of the desired size.

### Tokens & specs

Slider tokens are organized into a common token set, and token sets for each size. Switch token sets from the table’s menu. [Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Slider (`md.comp.slider`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Stop indicator | `stop-indicator.size` | 4dp |
| Enabled / Stop indicator | `stop-indicator.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Stop indicator | `stop-indicator.trailing-space` | `md.sys.measurement.space50` = 4dp |
| Enabled / Stop indicator | `stop-indicator.color` | `md.sys.color.on-secondary-container` |
| Enabled / Stop indicator | `stop-indicator.color-selected` | `md.sys.color.on-primary` |
| Enabled / Container | `active.stop-indicator.container.color` | `md.sys.color.on-primary` |
| Enabled / Container | `active.stop-indicator.container.opacity` | 1 |
| Enabled / Container | `inactive.stop-indicator.container.color` | `md.sys.color.on-secondary-container` |
| Enabled / Container | `inactive.stop-indicator.container.opacity` | 1 |
| Enabled / Track | `active.track.height` | 16dp |
| Enabled / Track | `inactive.track.height` | 16dp |
| Enabled / Track | `active.track.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Track | `active.track.outer-corner.corner-size` | `md.sys.shape.corner.full` = full |
| Enabled / Track | `active.track.inner-corner.corner-size` | corners 0dp 2dp 2dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Track | `inactive.track.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Track | `active.track.color` | `md.sys.color.primary` |
| Enabled / Track | `inactive.track.color` | `md.sys.color.secondary-container` |
| Enabled / Handle | `handle.height` | 44dp |
| Enabled / Handle | `handle.width` | 4dp |
| Enabled / Handle | `handle.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Handle | `handle.color` | `md.sys.color.primary` |
| Enabled / Handle | `active.handle.color` | `md.sys.color.primary` |
| Enabled / Handle | `active.handle.height` | 44dp |
| Enabled / Handle | `active.handle.width` | 4dp |
| Enabled / Handle | `active.handle.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Handle | `active.handle.leading-space` | `md.sys.measurement.space75` = 6dp |
| Enabled / Handle | `active.handle.trailing-space` | `md.sys.measurement.space75` = 6dp |
| Enabled / Handle | `active.handle.padding` | `md.sys.measurement.space75` = 6dp |
| Disabled / Stop indicator | `disabled.active.stop-indicator.container.color` | `md.sys.color.inverse-on-surface` |
| Disabled / Stop indicator | `disabled.inactive.stop-indicator.container.color` | `md.sys.color.on-surface` |
| Disabled / Track | `disabled.active.track.color` | `md.sys.color.on-surface` |
| Disabled / Track | `disabled.active.track.opacity` | 0.38 |
| Disabled / Track | `disabled.inactive.track.color` | `md.sys.color.on-surface` |
| Disabled / Track | `disabled.inactive.track.opacity` | 0.12 |
| Disabled / Handle | `disabled.handle.color` | `md.sys.color.on-surface` |
| Disabled / Handle | `disabled.handle.opacity` | 0.38 |
| Disabled / Handle | `disabled.handle.width` | 4dp |
| Hovered / Handle | `hover.handle.width` | 4dp |
| Focused / Track | `focus.active.track.color` | `md.sys.color.primary` |
| Focused / Track | `focus.inactive.track.color` | `md.sys.color.secondary-container` |
| Focused / Handle | `focus.handle.width` | 2dp |
| Pressed (ripple) / Handle | `pressed.handle.color` | `md.sys.color.primary` |
| Pressed (ripple) / Handle | `pressed.handle.width` | 2dp |
| Pressed (ripple) / Track | `pressed.active.track.color` | `md.sys.color.primary` |
| Pressed (ripple) / Track | `pressed.inactive.track.color` | `md.sys.color.secondary-container` |
| Pressed (ripple) / Value indicator | `value-indicator.container.color` | `md.sys.color.inverse-surface` |
| Pressed (ripple) / Value indicator | `value-indicator.label.label-text.font` | `md.sys.typescale.label-large.font` |
| Pressed (ripple) / Value indicator | `value-indicator.label.label-text.color` | `md.sys.color.inverse-on-surface` |
| Pressed (ripple) / Value indicator | `value-indicator.label.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Pressed (ripple) / Value indicator | `value-indicator.label.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Pressed (ripple) / Value indicator | `value-indicator.label.label-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Pressed (ripple) / Value indicator | `value-indicator.label.label-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Pressed (ripple) / Value indicator | `value-indicator.active.bottom-space` | `md.sys.measurement.space150` = 12dp |

*43 deprecated tokens left out.*

#### Tokens: Slider - Size - Xsmall (`md.comp.slider.xsmall`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Active track | `active.track.height` | 16dp |
| Active track | `active.track.shape.leading` | 8dp |
| Inactive track | `inactive.track.height` | 16dp |
| Inactive track | `inactive.track.shape.trailing` | 8dp |
| Handle | `active.handle.height` | 44dp |

#### Tokens: Slider - Size - Small (`md.comp.slider.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Active track | `active.track.height` | 24dp |
| Active track | `active.track.shape.leading` | 8dp |
| Inactive track | `inactive.track.height` | 24dp |
| Inactive track | `inactive.track.shape.trailing` | 8dp |
| Handle | `active.handle.height` | 44dp |

#### Tokens: Slider - Size - Medium (`md.comp.slider.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Active track | `active.track.height` | 40dp |
| Active track | `active.track.shape.leading` | 12dp |
| Inactive track | `inactive.track.height` | 40dp |
| Inactive track | `inactive.track.shape.trailing` | 12dp |
| Handle | `active.handle.height` | 52dp |
| Icon | `icon.padding` | 6dp |
| Icon | `icon.size` | 24dp |

#### Tokens: Slider - Size - Large (`md.comp.slider.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Active track | `active.track.height` | 56dp |
| Active track | `active.track.shape.leading` | 16dp |
| Inactive track | `inactive.track.height` | 56dp |
| Inactive track | `inactive.track.shape.trailing` | 16dp |
| Handle | `active.handle.height` | 68dp |
| Icon | `icon.padding` | 6dp |
| Icon | `icon.size` | 24dp |

#### Tokens: Slider - Size - Xlarge (`md.comp.slider.xlarge`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Active track | `active.track.height` | 96dp |
| Active track | `active.track.shape.leading` | 28dp |
| Inactive track | `inactive.track.height` | 96dp |
| Inactive track | `inactive.track.shape.trailing` | 28dp |
| Handle | `active.handle.height` | 108dp |
| Icon | `icon.padding` | 8dp |
| Icon | `icon.size` | 32dp |

### Anatomy

> **Figure:** Value indicator (optional); Stop indicators (optional); Active track; Handle; Inactive track; Inset icon (optional) *(Picture: 6 elements of a slider.)*

### Color

> **Figure:** Slider color roles used for light and dark schemes: Inverse surface; Inverse on surface; Primary; On primary; Primary; Secondary container; On secondary container; On secondary container; On primary *(Picture: 9 color roles of a slider.)*

### States

> **Figure:** Enabled; Disabled; Hovered; Focused; Pressed *(Picture: 5 states of sliders in light and dark schemes.)*

### Measurements

> **Figure:** Padding and size measurements for common sliders *(Picture: Common slider padding and size measurements.)*

> **Figure:** Padding and size measurements for XS, S, M, L, and XL sliders *(Picture: Slider padding and size measurements at each size configuration, XS to XL.)*

| Attribute | XS | S | M | L | XL |
| --- | --- | --- | --- | --- | --- |
| Track height | 16dp | 24dp | 40dp | 56dp | 96dp |
| Label container height | 44dp |  |  |  |  |
| Label container width | 48dp |  |  |  |  |
| Handle height | 44dp | 44dp | 52dp | 68dp | 108dp |
| Handle width | 4dp |  |  |  |  |
| Track shape | 8dp | 8dp | 12dp | 16dp | 28dp |
| Inset icon size | -- | -- | 24dp | 24dp | 32dp |

## Guidelines

> **Video:** Sliders can adjust values in real time, such as image attributes *(Picture: Photo editor with sliders labeled pop, sharpen, and denoise being adjusted.)*

### Usage

Sliders are used to select values along a track. They’re ideal for adjusting settings such as volume and brightness, or changing the intensity of image filters.

Sliders can use icons or labels to represent a numeric or relative scale.

> **Figure:** Use sliders to pick a value from a range, like volume loudness *(Picture: Sound settings screen with continuous sliders labeled call volume and alarm volume.)*

Changes made with sliders must take effect immediately, so people can understand the effects of their selection as they're moving the slider.

> **Video:** Selection changes are immediate *(Picture: The brightness slider changes the screen’s brightness in real time.)*

There are three different variants of sliders: **standard**, **centered**, and **range:**

Standard sliders select one value from a range of values. Use this when the slider should start from zero or the beginning of a sequence.

> **Figure:** Horizontal standard slider *(Picture: Horizontal standard slider with an end stop indicator.)*

> **Figure:** Vertical standard slider *(Picture: Vertical standard slider with an end stop indicator.)*

Centered sliders select a value from a positive and negative value range. Use this when zero, or the default value, is in the middle of the range.

> **Figure:** Horizontal centered slider *(Picture: Horizontal centered slider with a negative value and visible stop indicators at each end.)*

> **Figure:** Vertical centered slider *(Picture: Vertical centered slider with a negative value and visible stop indicators at each end.)*

Range sliders select two values on one slider to create a range. Use this when defining a minimum and maximum value.

Avoid using range sliders vertically, as this can add too much cognitive load. People are used to most sliders being horizontal.

> **Do:** Horizontal range slider *(Picture: Horizontal range selection slider with 2 values selected, and a stop indicator at each end.)*

> **Don't:** Because of the additional cognitive load of a range slider, avoid using it in vertical orientation. *(Picture: Vertical range slider with 2 values selected, and a stop indicator at each end.)*

### Anatomy

> **Figure:** Value indicator (optional); Stop indicators (optional); Active track; Handle; Inactive track; Inset icon (optional) *(Picture: 6 elements of a slider.)*

#### Track

The track shows the full range of values that can be selected on the slider. It has two sections: active and inactive.

- The **active** section of the track is from the minimum value to the handle. For range sliders, the active track is between the two handles.
- The **inactive** section of the track is from the handle to the maximum value, or outside the two handles of a range slider.

For left-to-right (LTR) languages, the values increase from left to right. For right-to-left (RTL) languages, this is reversed.

> **Figure:** The track on a slider shows the available range *(Picture: Sliders for font size and display size with stop indicators along the track.)*

#### Handle

The handle can be moved along the track to choose a value.

When sliders have two handles, the handles choose the minimum and maximum values in a range.

The handle changes shape to indicate when it’s pressed.

> **Figure:** A handle changes shape when it's being pressed or dragged *(Picture: The handle is a vertical line on the current value of the slider. It shrinks in width when selected.)*

> **Figure:** Two handles are used for sliders with range selection *(Picture: 2 unselected handles on a slider with range selection.)*

### Configurations

#### Value

The value displays the specific value that corresponds with the handle’s placement.

A value appears when interacting with the corresponding handle. For range sliders, only one value should be shown at a time.

If the value is shown elsewhere, the indicator is not required.

> **Figure:** A value can appear while the handle is being pressed or dragged *(Picture: A value of 50 is above a slider handle in the middle of the track.)*

> **Figure:** For range sliders, the value only appears on one handle at a time *(Picture: A value of 75 is above the pressed range slider handle. The unselected slider doesn’t show the value.)*

Instead of showing the built-in value label, a separate text input field can be added outside of the slider. If this is added, the slider and value in this text field should automatically update to match each other.

Make sure people can tab to the text field directly after the slider.

> **Video:** Use **Tab** to navigate to values that are shown outside the slider, like a text input field *(Picture: Navigating to an adjacent text label, changing the value to 100 using arrow keys. The slider auto-updates based on input value.)*

#### Stop indicators

Stop indicators show which predetermined values can be chosen on the slider. The slider handle snaps to the closest stop.

Avoid having too many stop indicators on a slider, because it can become visually crowded and difficult to adjust the value.

All sliders have stops at the end of the inactive track to ensure at least a 3:1 contrast with the background. If the inactive track has this level of contrast already, the end stops can be removed.

> **Figure:** Stop indicators show each available value on a slider *(Picture: Stop indicators are equally spaced out on a slider.)*

Icons or text can be added outside the slider to indicate the range of values and make the slider more accessible. This can be used instead of a stop indicator.

> **Figure:** Plus and minus icons, or text, can be added to the left and right of the slider *(Picture: Plus and minus icons on each end of the slider.)*

#### Orientation

Sliders can be oriented either horizontally or vertically, depending on what is best for your use case.

> **Figure:** Standard slider in horizontal orientation *(Picture: Horizontal slider.)*

> **Figure:** Standard slider in vertical orientation *(Picture: Vertical slider. Zero is at the bottom.)*

#### Inset icon

Standard sliders that are M, L, or XL can include an icon within the track. This icon should illustrate what the slider controls. Avoid adding inset icons to XS or S sliders.

When there’s not enough space for the icon on the active track, like at a low value, the icon moves to the inactive track.

Consider swapping which icon is displayed at zero, like a volume icon becoming a mute icon.

> **Do:** Inset icons change placement based on the handle *(Picture: Inset icon on the active track when the handle is at 50%, and on the inactive track when the handle is at 0.)*

> **Don't:** Don’t use an inset icon with sliders that have track thicknesses under 40dp *(Picture: An inset icon on an XS slider. The icon bounds are cut off by the slider container.)*

Don’t use inset icons on centered or range sliders. It makes it unclear where the start of the slider is.

> **Don't:** Don’t use an inset icon on a centered slider *(Picture: Centered slider with an inset icon on one end, and a stop indicator on the other.)*

> **Don't:** Don’t use an inset icon on a range slider *(Picture: Range slider with an inset icon on one end, and a stop indicator on the other.)*

#### Size

Sliders come in different sizes: XS, S, M, L, and XL. Use larger sizes to increase the targets and provide a larger visual emphasis.

The active and inactive tracks should always be the same size.

> **Figure:** XS: 16dp; S: 24dp; M: 40dp; L: 56dp; XL: 96dp *(Picture: 5 sizes of sliders.)*

XL sliders should be reserved for hero moments, where the slider itself is the most important element on the page.

> **Figure:** XL sliders should be the focus of the page *(Picture: An XL slider used to adjust living room temperature on mobile. No other controls are on screen.)*

### Behaviors

#### Select & drag

Select a value by dragging the handle.

> **Video:** **Standard slider**: The handle drags smoothly *(Picture: Slider handle moves smoothly. The value increases and decreases by single digits.)*

> **Video:** **Slider with stop indicators:** The handle snaps to the closest stop indicator while dragged *(Picture: Slider handle snaps to the nearest multiple of 10 when moved.)*

#### Select jump

Select a value by selecting part of the track.

> **Video:** **Standard****slider**: The handle moves to the selected location *(Picture: Slider handle moves smoothly to selected value of the slider.)*

> **Video:** **Slider with stop indicators:** The handle moves to the closest stop indicator *(Picture: Slider handle moves smoothly to the closest stop indicator value.)*

#### Select & arrow

Select a value using the keyboard.

**Tab:** Focus lands on handle

**Arrows:** Selected value increases or decreases by one value or stop indicator

**Space & arrows:** Selected value increases or decreases by a larger interval or stop indicator

> **Video:** **Standard****slider**: The handle moves one value *(Picture: Tab selects the slider, and arrow keys move the value by 1.)*

> **Video:** **Slider with stop indicators:** The handle moves to the next stop indicator *(Picture: Tab selects the slider, and arrow keys move the value by 10.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate to a slider
- Select a range by controlling a handle along a track
- Get appropriate feedback based on input type

### Interaction & style

The slider handle shrinks in width and the value appears to provide a visual cue to the user that the handle is being pressed.

**Touch**

When tapped or dragged, the handle width shrinks to provide interaction feedback, and the value appears.

**Cursor**

When hovered, the cursor changes. When clicked and dragged, the handle width shrinks, and the value appears.

> **Video:** The slider handle changes width during interaction *(Picture: Dragging a slider using a mouse cursor and by touch. Handle width shrinks when dragged.)*

#### Focus and navigation

Initial focus lands directly on the handle, since it’s the primary interactive element of the slider.

The slider value can then be adjusted using the arrow keys or other keyboard navigation options.

> **Video:** Use arrow keys to change the slider value *(Picture: Using keyboard navigation on a slider. Tab to the handle, and use arrow keys to change the value.)*

### Color contrast

Use visual anchors so the end of the slider’s inactive track has at least 3:1 contrast with the background. The stop indicator makes the end easily visible on most backgrounds.

> **Figure:** A stop indicator on the inactive track makes it easier to identify the end of the slider on a low-contrast background *(Picture: The inactive track has contrast below 3:1 with the background. The stop indicator is above 3:1. Slider is accessible.)*

Alternatively, icons or other elements that have a 3:1 contrast with the background can be used to indicate the ends of the slider’s inactive track.

> **Figure:** Icons make it easier to identify the ends of the slider on a low-contrast background *(Picture: The inactive track has contrast ratio below 3:1 with the background. The icon is above 3:1. The slider is accessible.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Moves focus to the slider handle |
| Arrows | Increase and decrease the value by one value or one stop indicator |
| Space & Arrows | Increase and decrease the value by one interval or one stop indicator |
| Home or End | Set the slider to the first and last values on the slider |

### Labeling elements

The accessibility label for a slider is typically the same as the slider's adjacent text label. It should have the **slider** role.

> **Figure:** A slider’s accessibility label should match the adjacent UI text *(Picture: Annotated aria tags of a slider.)*

If the UI text is correctly linked to the slider, assistive tech (such as a screenreader) will read the UI text followed by the component’s role.

> **Figure:** Icon buttons placed outside the slider should have the button role *(Picture: Annotated aria tags of a slider with stepper icons.)*
