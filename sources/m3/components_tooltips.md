# Tooltips

slug: tooltips  |  updated: 2026-12-03T22:59:37.700Z

## Overview

- Use tooltips to add additional context to a button or other UI element
- Two variants: plain and rich
- Use plain tooltips to describe elements or actions of icon buttons
- Use rich tooltips to provide more details, like describing the value of a feature
- Rich tooltips can include an optional title, link, and buttons

> **Figure:** Plain tooltip; Rich tooltip *(Picture: 2 variants of tooltips.)*

### Availability & resources

### Differences from M2

- **Color**: New color mappings and compatibility with dynamic color
- **Shape**: Rich tooltips have more rounded corners

> **Figure:** M2: Rich tooltips have slightly rounded corners *(Picture: M2 rich tooltip.)*

> **Figure:** M3: Rich tooltips have more rounded corners and support dynamic color *(Picture: M3 rich tooltip.)*

## Specs

### Tokens & specs

Select a component variant below to see its attributes, tokens, and values.

#### Tokens: Tooltip - Plain (`md.comp.plain-tooltip`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Container | `container.color` | `md.sys.color.inverse-surface` |
| Container | `container.shape` | `md.sys.shape.corner.extra-small` = 4dp |
| Layout | `min-width` | 40dp |
| Layout | `min-height` | 24dp |
| Supporting text | `supporting-text.color` | `md.sys.color.inverse-on-surface` |
| Supporting text | `supporting-text.type` | `md.sys.typescale.body-small` = 12/16 400 tracking 0.4 |
| Layout | `max-width` | 320dp |
| Layout | `max-height` | 56dp |
| Layout | `gap.trigger-tooltip` | `md.sys.measurement.space50` = 4dp |
| Layout | `padding.vertical` | `md.sys.measurement.space50` = 4dp |
| Layout | `padding.horizontal` | `md.sys.measurement.space100` = 8dp |

*5 deprecated tokens left out.*

#### Tokens: Tooltip - Rich (`md.comp.rich-tooltip`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled / Label text | `action.label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `action.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `action.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `action.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `action.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `action.label-text.type` | `md.comp.rich-tooltip.action.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `action.label-text.color` | `md.sys.color.primary` |
| Enabled / Subhead | `subhead.font` | `md.sys.typescale.title-small.font` |
| Enabled / Subhead | `subhead.line-height` | `md.sys.typescale.title-small.line-height` = 20pt |
| Enabled / Subhead | `subhead.size` | `md.sys.typescale.title-small.size` = 14pt |
| Enabled / Subhead | `subhead.weight` | `md.sys.typescale.title-small.weight` = 500 |
| Enabled / Subhead | `subhead.tracking` | `md.sys.typescale.title-small.tracking` = 0.1pt |
| Enabled / Subhead | `subhead.type` | `md.comp.rich-tooltip.subhead.font` = 14/20 500 tracking 0.1 |
| Enabled / Subhead | `subhead.color` | `md.sys.color.on-surface-variant` |
| Enabled / Supporting text | `supporting-text.font` | `md.sys.typescale.body-medium.font` |
| Enabled / Supporting text | `supporting-text.line-height` | `md.sys.typescale.body-medium.line-height` = 20pt |
| Enabled / Supporting text | `supporting-text.size` | `md.sys.typescale.body-medium.size` = 14pt |
| Enabled / Supporting text | `supporting-text.weight` | `md.sys.typescale.body-medium.weight` = 400 |
| Enabled / Supporting text | `supporting-text.tracking` | `md.sys.typescale.body-medium.tracking` = 0.25pt |
| Enabled / Supporting text | `supporting-text.type` | `md.comp.rich-tooltip.supporting-text.font` = 14/20 400 tracking 0.25 |
| Enabled / Supporting text | `supporting-text.color` | `md.sys.color.on-surface-variant` |
| Hovered / Label text | `action.hover.label-text.color` | `md.sys.color.primary` |
| Hovered / State layer | `action.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `action.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Label text | `action.focus.label-text.color` | `md.sys.color.primary` |
| Focused / State layer | `action.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `action.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Label text | `action.pressed.label-text.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `action.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `action.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*1 deprecated token left out.*

### Plain tooltip

> **Figure:** Supporting text; Container *(Picture: 2 elements of a plain tooltip.)*

#### Plain tooltip colors

> **Figure:** Plain tooltip color roles used for light and dark themes: Inverse on surface; Inverse surface *(Picture: 2 color roles of a plain tooltip.)*

#### Plain tooltip measurements

> **Figure:** Plain tooltip padding and size measurements *(Picture: Measurements of a plain tooltip.)*

| Attribute | Value |
| --- | --- |
| Container height | 24dp min |
| Padding | 8dp |

### Rich tooltip

> **Figure:** Subhead; Container; Supporting text; Text button *(Picture: 4 elements of a rich tooltip.)*

#### Rich tooltip colors

> **Figure:** Rich tooltip color roles used for light and dark themes: On surface variant; Surface container; On surface variant; Primary *(Picture: 4 color roles of a rich tooltip.)*

#### Rich tooltip measurements

> **Figure:** Rich tooltip padding and size measurements *(Picture: Measurements of a rich tooltip.)*

| Attribute | Value |
| --- | --- |
| Top padding | 12dp |
| Bottom padding | 8dp |
| Leading and trailing padding | 16dp |

#### Rich tooltip configurations

Rich tooltips can have a headline, body, and up to two buttons. The headline and number of buttons can be configured.

> **Figure:** Subhead, supporting text, and two buttons; Subhead, supporting text, and one button; Subhead and supporting text; Supporting text and one button; Supporting text and two buttons *(Picture: 5 common configurations of a rich tooltip.)*

## Guidelines

> **Figure:** Plain and rich tooltips serve different purposes *(Picture: A plain tooltip labeling a button, and a rich tooltip announcing new settings available.)*

### Usage

A tooltip provides additional context for a UI element.

**Plain tooltips**

Plain tooltips briefly describe a UI element. They're best used for labelling UI elements with no text, like icon-only buttons and fields.

**Rich tooltips**

Rich tooltips provide additional context about a UI element. They can optionally contain a subhead, buttons, and hyperlinks.

Rich tooltips are best used for longer text like definitions or explanations.

> **Figure:** Plain tooltip; Rich tooltip *(Picture: 2 variants of tooltips.)*

> **Do:** Use plain tooltips to label icon-only buttons *(Picture: Plain tooltip labeling an icon-only button in Google Meet as "Present now".)*

> **Don't:** Plain tooltips aren't needed when the UI element already has label text *(Picture: Button with an icon and label text saying "Edit". It has a plain tooltip on hover that also says "Edit".)*

> **Do:** Use rich tooltips to provide extra information and actions about a UI element or new feature *(Picture: Rich tooltip describing a new button for adding people. It has a subhead, description, and a button to learn more.)*

> **Don't:** Don't hide critical information within tooltips as it’s easy to miss. Use an interruptive dialog instead. *(Picture: Rich tooltip explaining that an action is destructive and permanently deletes files.)*

### Anatomy

#### Plain tooltip

> **Figure:** Container; Supporting text *(Picture: 2 elements of a plain tooltip.)*

#### Supporting text

> **Do:** Briefly describe a UI element *(Picture: Plain tooltip for an icon-only button shaped like a gear. The tooltip text is "Settings".)*

> **Caution:** Avoid wrapping text to multiple lines or including many pieces of information *(Picture: Plain tooltip for the account switcher. The supporting text includes the user's name and email address on new lines.)*

#### Rich tooltip

> **Figure:** Subhead (optional); Container; Supporting text; Text button (optional) *(Picture: 4 elements of a rich tooltip.)*

#### Subhead (optional)

Keep subheads brief, ideally to one line. They should summarize or describe the message of the rich tooltip.

Subheads are important to include when the rich tooltip appears automatically, like when the page loads.

> **Do:** Summarize the message in a few words *(Picture: Rich tooltip with a brief subhead, supporting text, and a text button.)*

> **Don't:** Avoid wrapping to more than one line *(Picture: Rich tooltip with a subhead wrapping to multiple lines.)*

#### Text buttons (optional)

Rich tooltips can have up to two text buttons. These should be brief and relevant to the message in the supporting text.

Keep buttons short so they can be side by side. Avoid stacking them when possible.

> **Caution:** Avoid stacking buttons *(Picture: Rich tooltip with 2 buttons stacked on each other.)*

### Placement

#### Plain tooltips

By default, plain tooltips are positioned directly above the parent element.

- If there's a visual boundary, like a button, the distance is 4dp
- If there's no visual boundary, like with text baselines, the distance is 8dp

If the element is in an app bar, the plain tooltip appears below the element at the same distance.

> **Figure:** Plain tooltip with a 4dp distance between the target and tooltip *(Picture: Plain tooltip appearing 4dp below a button with a clear visual boundary.)*

#### Rich tooltips

By default, rich tooltips are positioned to the bottom right of the parent element. They adjust position to avoid going off screen. Tooltips shouldn't cover the parent element.

**Dynamic positioning**

The position of the tooltip adjusts in increments of 8dp to avoid going off-screen.

**Desktop placement**

On desktop, tooltips may appear centered below the parent element and remain visible while moving within the target region.

> **Figure:** Four different rich tooltip locations based on dynamic positioning *(Picture: A rich tooltip in 4 different corners. It changes position to remain fully on screen.)*

### Behavior

To show a tooltip, hover on the parent element on desktop, or tap and hold the element on mobile. Persistent rich tooltips only appear when clicked or tapped.

#### Transient by default

Both plain and rich tooltips disappear 1.5 seconds after navigating away from the target region.

Triggering a new tooltip immediately closes any other open tooltip.

> **Video:** Tooltips disappear after a 1.5 second delay when no other element is hovered *(Picture: Hovering and moving from a button with a plain tooltip.)*

> **Don't:** Only display one tooltip at a time *(Picture: 2 buttons both showing plain tooltips at once.)*

#### Persistent rich tooltips

Persistent rich tooltips appear when either:

- The parent element is clicked
- The page loads and a new feature is being explained

Persistent rich tooltips remain active even when leaving the target region. They only disappear once a person interacts with another UI element. Hovering doesn't trigger the tooltip.

When appearing on page load, the tooltip can introduce and explain new features on various parent elements.

Avoid using persistent rich tooltips on icon buttons.

> **Don't:** Don’t use a persistent rich tooltip on icon buttons *(Picture: Persistent rich tooltip about a new sharing feature in the Photos app. The button says "Learn more.”)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Receive a tooltip message
- Activate a tooltip with a keyboard or switch input

### Interaction & style

Plain and rich tooltips without required actions should remain on screen long enough for people to receive the information without disrupting their existing flow or task.

> **Do:** Plain tooltips should remain on the screen temporarily after the cursor moves away *(Picture: A cursor hovers over an icon that identifies it as a star, which remains after moving away.)*

Tooltips can appear when an actionable element, like a button or navigation rail, is hovered or focused. However, this tooltip shouldn’t hide crucial information.

Rich tooltips can also appear by selecting an element instead of hovering or focusing on it.

> **Figure:** Tooltips can appear on hover or focus to explain actions *(Picture: A cursor hovers over a favorite button producing text about finding this item later in favorites.)*

> **Figure:** Rich tooltips can appear when an element is selected *(Picture: An information button in a selected state produces text about finding this item later in favorites.)*

### Focus order

Tooltip containers should not block important information or prevent a person from completing an action.

Focus order within the rich tooltip moves top to bottom between interactive elements.

Avoid trapping screen reader and keyboard focus on rich tooltips.

People should be able to move linearly through the rest of the page.

> **Figure:** Parent element; Inline link; Text button *(Picture: Different elements of a rich tooltip are given a focus order, moving from parent element to inline link to text button.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** | Focus lands on button, if available |
| **Space** or **Enter** | Activates the focused element |

### Labeling elements

Tooltips should have the **Tooltip** role, or similar.

Label all elements in the tooltip according to their own accessibility guidance.

> **Figure:** The tooltip container should have the **Tooltip** role *(Picture: A rich and plain tooltip with all elements matched to accessibility labels.)*
