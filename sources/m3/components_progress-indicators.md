# Progress indicators

slug: progress-indicators  |  updated: 2026-07-29T13:37:47.883Z

## Overview

- Two variants: linear and circular
- Use the same configuration for all instances of a process (like loading)
- They capture attention through motion
- Option to apply a wave to the active track for use cases that would benefit from increased expressiveness

> **Figure:** Linear and circular progress indicators have visual configurations for shape and thickness *(Picture: 8 progress indicators configured to show different thickness and shape.)*

### Availability & resources

### M3 Expressive update

**Aug 2024**

The progress indicators have configurations for height and wavy shape. Choose the visual style that best fits your product. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

- Track height: Configurable
- Shape: Wavy

> **Video:** Progress indicators have a new rounded, colorful style, and more configurations to choose from, including a wavy shape and variable track height *(Picture: Progress indicators used when loading a page and for processing a payment.)*

### Previous updates

**Dec 2023: Non-text contrast (NTC)**

- Anatomy: Added an end stop indicator to improve accessibility
- Contrast: Higher contrast between track and active indicator to enhance the perception of progress
- Motion: New motion behavior
- Shape: Rounded corners

> **Figure:** Progress indicators have a new rounded, colorful style *(Picture: GM3 linear and circular progress indicators)*

### Differences from M2

**July 2022: Added to Material 3**

- **Color:** New color mappings and compatibility with dynamic color

> **Figure:** M2: Progress indicators have a boxier, neutral style *(Picture: M2 linear and circular progress indicators.)*

> **Figure:** M3: Progress indicators are compatible with dynamic color *(Picture: M3 linear and circular progress indicators.)*

## Specs

### Variants

> **Figure:** Linear progress indicator; Circular progress indicator *(Picture: 2 variant of progress indicators.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Linear progress indicator | Available | Available |
| Circular progress indicator | Available | Available |

### Configurations

> **Figure:** Behavior: Determinate and indeterminate; Thickness: Default (4dp) and variable; Shape: Flat and wavy *(Picture: 4 configurations of the linear determinate progress indicator.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Behavior | Determinate (default), Indeterminate | Available | Available |
| Track thickness | Fixed (4dp) | Available | Available |
| Track thickness | Configurable | -- | Available |
| Shape | Flat (default) | Available | Available |
| Shape | Wavy | -- | Available |

### Tokens & specs

Browse the component elements, attributes, tokens, and their values. [View baseline tokens](/m3/pages/progress-indicators/specs#c6f484b0-2bc6-4d37-bd75-f859a35a3594)

#### Tokens: Progress Indicator - Common (`md.comp.progress-indicator`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color | `active-indicator.color` | `md.sys.color.primary` |
| Color | `track.color` | `md.sys.color.secondary-container` |
| Color | `stop-indicator.color` | `md.sys.color.primary` |
| Shape | `active-indicator.shape` | `md.sys.shape.corner.full` = full |
| Shape | `track.shape` | `md.sys.shape.corner.full` = full |
| Shape | `stop-indicator.shape` | `md.sys.shape.corner.full` = full |

*4 deprecated tokens left out.*

#### Tokens: Progress indicator - Linear (`md.comp.progress-indicator.linear`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Linear - baseline | `height` | 4dp |
| Linear - baseline | `with-wave.height` | 10dp |
| Linear - baseline | `active-indicator.thickness` | 4dp |
| Linear - baseline | `track.thickness` | 4dp |
| Linear - baseline | `stop-indicator.size` | 4dp |
| Linear - baseline | `track-active-indicator-space` | `md.sys.measurement.space50` = 4dp |
| Linear - baseline | `stop-indicator.trailing-space` | `md.sys.measurement.space0` = 0dp |
| Linear - baseline | `active-indicator.wave.amplitude` | 3dp |
| Linear - baseline | `active-indicator.wave.wavelength` | 40dp |
| Linear - baseline | `indeterminate.active-indicator.wave.wavelength` | 20dp |

*7 deprecated tokens left out.*

#### Tokens: Progress indicator - Circular (`md.comp.progress-indicator.circular`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Circular - baseline | `size` | 40dp |
| Circular - baseline | `with-wave.size` | 48dp |
| Circular - baseline | `active-indicator.thickness` | 4dp |
| Circular - baseline | `track.thickness` | 4dp |
| Circular - baseline | `track-active-indicator-space` | `md.sys.measurement.space50` = 4dp |
| Circular - baseline | `active-indicator.wave.amplitude` | 1.6dp |
| Circular - baseline | `active-indicator.wave.wavelength` | 15dp |

*4 deprecated tokens left out.*

### Anatomy

> **Figure:** Active indicator; Track; Stop indicator *(Picture: 3 elements of a progress indicator.)*

### Color

> **Figure:** Progress indicator color roles used for light and dark schemes: Primary; Secondary container *(Picture: 2 color roles of a linear progress indicator in light and dark themes: the active indicator and stop indicator are primary and the track is secondary container.)*

### Measurements

Wavy indicators use **amplitude** and **wavelength** to determine the shape of the wave. The height is the overall container height.

> **Figure:** **Amplitude** measures from the center of the resting position to the center of the peak *(Picture: Definitions of wave measurements for height and amplitude.)*

> **Figure:** **Wavelength** measures the distance between two adjacent peaks *(Picture: Definitions of wave measurements for wavelength.)*

> **Figure:** Size measurements for linear progress indicators. The thicker variants are provided as sample measurement for makers to adjust the default version based on their use cases. *(Picture: Linear progress indicator measurements.)*

> **Figure:** Size measurements for circular progress indicators. The thicker variants are provided as sample measurement for makers to adjust the default version based on their use cases. *(Picture: Circular progress indicator measurements.)*

> **Figure:** The linear progress indicator is inset from the edge of the screen by 4dp *(Picture: 4dp padding on the left and right of the linear progress indicator.)*

### Baseline tokens

The circular and linear progress indicator had separate token sets. These are no longer recommended.

#### Tokens: [Deprecated] Progress indicator - Circular (`md.comp.circular-progress-indicator`)

*8 deprecated tokens left out.*

#### Tokens: [Deprecated] Progress indicator - Linear (`md.comp.linear-progress-indicator`)

*10 deprecated tokens left out.*

## Guidelines

> **Video:** Progress indicators communicate the status of an ongoing process *(Picture: Primary colored horizontal line fills a contrasting track from left to right and reaches the end when the app is loaded.)*

### Usage

Use progress indicators to show the status of ongoing processes, such as loading an app, submitting a form, or saving updates.

When multiple items are loading, use a single progress indicator to show progress for the group. Don’t add progress indicators to every activity.

> **Do:** Indicate overall progress of a group of items *(Picture: One progress indicator showing the loading progress for a page of podcasts.)*

> **Don't:** Don’t show the progress of each activity in a group *(Picture: Two progress indicators showing the loading progress of two podcasts.)*

Choose a loading or progress indicator that corresponds to the expected wait time and kind of process.

If the wait is very long, consider allowing people to navigate away from the page while the process finishes up.

| **Expected wait time** | **Recommendation** |
| --- | --- |
| Instant (under 200ms) | No indicator |
| Short (between 200ms and 5s) | Loading indicator |
| Long (Over 5s) | Progress indicator |

> **Video:** **Instant (under 200ms):** Display the content immediately *(Picture: Screen without latency without progress indicator.)*

> **Video:** **Short (between 200ms and 5s):** Use a loading indicator *(Picture: Screen with slight lag with loading indicator.)*

> **Video:** **Long (over 5s):** Use a progress indicator *(Picture: Screen with long lag and progress indicator.)*

There are two variants of progress indicators:

1. Linear
2. Circular

**Linear** indicators are best when placed on the edge of a container.

**Circular** indicators are best when centered in an element.

A process should be represented by the same variant of progress indicator throughout the product. For example, if refreshing uses a circular indicator in one place, it should use circular indicators everywhere.

> **Figure:** Linear indicator; Circular indicator *(Picture: 1. A primary colored horizontal line fills a contrasting track from left to right. 2. A circle appears from 0 to 360 degrees.)*

Progress indicators behave differently based on the time of progress being tracked:

- **Determinate**: Known progress and wait time
- **Indeterminate**: Unknown progress and wait time

When using a **determinate** indicator, the indicator must accurately represent the progress of what it's measuring.

Use **indeterminate** indicators to show that a process is happening, but the wait time is unknown.

> **Video:** Determinate progress indicators fill from 0% to 100%; Indeterminate progress indicators move along a fixed track, growing and shrinking in size *(Picture: Linear and circular progress indicators show both determinate and indeterminate progress.)*

As more information about a process becomes available, a progress indicator should change from **indeterminate** to **determinate**.

> **Video:** A linear progress indicator changes from indeterminate to determinate while loading a screen *(Picture: On a track, a contrasting primary-colored horizontal line grows and shrinks, then fills it from left to right as app loads.)*

### Anatomy

> **Video:** Active indicator; Track; Stop indicator *(Picture: 1. The track is a horizontal line. 2. A primary colored line over the contrasting colored track is the progress indicator.)*

#### Active indicator

The active indicator shows the progress that has been made so far.

In indeterminate processes, it grows and shrinks along the track repeatedly.

> **Video:** Linear indicators animate from the leading to the trailing edge along the track. Circular indicators animate from the top of the track, clockwise by default. *(Picture: A primary colored horizontal line fills a contrasting line from left to right.)*

The active indicator appears as soon as progress begins. At low percentages where space is limited, this should appear as a dot to help people understand that there’s progress underway.

> **Figure:** When progress first begins, the active indicator appears as a dot *(Picture: A linear and circular progress indicator at 1% progress, where the active indicator has only just appeared.)*

The active indicator has two shape options: **flat** and **wavy**. Use the shape that best fits the product’s tone.

The wavy shape can make longer processes feel less static and is best used when a more expressive style is appropriate.

When using the wavy shape, the overall height of the component changes. At very small sizes, the wavy shape may not be as visible.

> **Video:** Wavy linear indicators increase the height of the overall container *(Picture: Examples of flat and wavy active indicator.)*

#### Stop indicator

The stop indicator is a 4dp circle that marks the end of a linear determinate progress indicator to meet Material's accessibility standards.

It's not used for indeterminate or circular progress indicators.

The stop indicator is required if the track has a contrast below 3:1 with its container or the surface behind the container.

> **Do:** Use a stop indicator when placing the progress indicator inside a container with low contrast *(Picture: A primary colored horizontal line fills a contrasting line from left to right.)*

> **Caution:** Only remove the end stop indicator if there's a visual contrast of at least 3:1 with surrounding surfaces *(Picture: An invisible circular track fills with color from 0 to 360 degrees.)*

### Placement

Place a linear progress indicator along the edge of a container that’s loading. If the container changes shape, place it on the edge that animates. It can also be placed in the middle of a container.

Use a single progress indicator at the top of a page to show progress of the whole group. Don’t add one for every element unless they’re activated independently.

> **Video:** When at the top of a screen, a progress indicator shows that all of the page content is loading *(Picture: Progress indicator at top of screen, indicating page content is loading.)*

> **Video:** When attached to a card, a progress indicator shows that just the card content is loading *(Picture: Progress indicator on a card, indicating that the card's content is loading.)*

> **Video:** A progress indicator on the expanding edge of a card shows that the edge may expand to show the loaded content *(Picture: Linear indicator shows the loading progress of a selected news article in a list.)*

Circular progress indicators should be centered directly on the container or page that's loading, such as a button or card.

When loading more items on a page, place the circular progress indicator in the empty space where the new content will appear, not overlapping existing content.

However, if the content does not take long to load, consider using a loading indicator instead.

> **Video:** A circular progress indicator can show that the page is loading *(Picture: As content loads, the screen is blank except for a circular progress indicator.)*

> **Video:** A circular progress indicator can show where new items will appear on a page. A loading indicator also works well in this space. *(Picture: As container content loads, the container is blank except for a circular progress indicator.)*

#### Progress indicators in buttons

A circular indicator can be placed in a button to show that the button’s action is currently in progress.

In very small buttons, use the flat shape since the wavy shape is not as visible at that size.

To ensure a minimum 3:1 contrast ratio, change the active indicator color to be the same color as the button’s icon or label text, and remove the track.

> **Do:** Use circular indicators for short, indeterminate activities under 5 seconds *(Picture: Determinate circular indicator active for 2 seconds after download button is selected, reflecting download progress.)*

> **Don't:** Avoid applying progress indicators to every button in a list *(Picture: Shows idea of indeterminate circular indicators active on multiple buttons as cluttered and confusing.)*

### Responsive layout

#### Right-to-left languages

Linear progress indicators should be mirrored horizontally for products using right-to-left (RTL) languages.

Circular progress indicators don’t need to be mirrored.

> **Figure:** Linear progress indicators can flow from right to left in right-to-left (RTL) languages *(Picture: Mirrored right-to-left progress indicator.)*

#### Large screens

Circular progress indicators have flexible sizes. They can range from 24dp to 240dp, depending on the placement and the breakpoint. Avoid exceeding the minimum and maximum sizes.

Reserve very large progress indicators for large and extra-large windows, such as desktop.

> **Figure:** The waveform should scale with the size so the proportions look the same across sizes *(Picture: Circular progress indicators can range in size from 24dps to 240dps.)*

Linear progress indicators dynamically adjust to fit the width of the window or element they’re placed within, such as a card. They shouldn’t be used in any elements smaller than 40dp.

The padding on each end should be 4dp minimum, but can be modified.

> **Figure:** The linear progress indicator should always span the width of the UI element it’s placed within *(Picture: Linear progress indicators can dynamically adjust to any width.)*

## Accessibility

### Use cases

People should be able to do the following using the assistive technology:

- Navigate to the progress indicator
- Understand what progress the indicator is communicating

### Interaction & style

The active indicator, which displays progress, provides visual contrast of at least 3:1 against most background colors.

> **Figure:** The progress indicator and stop indicator provide visual contrast of at least 3:1 against most background colors *(Picture: Dark line of progress indicator stands out against the lighter colored track.)*

When integrated into another component, such as a button, make sure that the active indicator provides visual contrast of at least 3:1 against the other component.

For the active indicator, use the same color as the label text or icon. The track should be removed.

> **Do:** Ensure the indicator’s color provides at least 3:1 contrast against the surface it's on *(Picture: Circular indicator on button passes 3 to 1 contrast test.)*

> **Don't:** Avoid using a color below 3:1 contrast *(Picture: Circular indicator on button fails 3 to 1 contrast test.)*

For linear progress indicators, the stop indicator is required if the track has a contrast below 3:1 with its container or the surface behind the container.

Essentially, the end of the track must be easy to identify.

> **Do:** Only remove the stop indicator when the linear progress indicator has at least a 3:1 color contrast with surrounding containers and surfaces *(Picture: Bright container holding the progress bar is on a dark surface, passing the 3:1 color contrast.)*

> **Don't:** Avoid removing the stop indicator if any adjacent containers or surfaces are below the 3:1 color contrast *(Picture: Bright container holding progress indicator is on a bright surface, failing the 3:1 color contrast.)*

### Labeling elements

Since the progress indicator is a visual cue, it needs an accessibility label to describe the kind and amount of progress made.

Use the **progress bar** accessibility role, and write an accessibility label that describes the purpose of the progress indicator. The label should include the process, such as "loading,” and the affected content, such as a page, article, or episode. For example: "Loading news article" or "Refreshing page."

> **Figure:** Progress indicator labels should explain which items are loading *(Picture: Determinate linear progress indicator has an accessibility label of “loading news article” and role of “progressbar”.)*

> **Figure:** A label on an intedeterminate progress indicator on a screen which is loading a set of podcast episodes *(Picture: Indeterminate linear progress indicator has an accessibility label of “loading my episodes” and role of “progressbar.”)*
