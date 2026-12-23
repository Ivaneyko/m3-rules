# Dialogs

slug: dialogs  |  updated: 2026-07-28T07:11:26.061Z

## Overview

- Use dialogs to make sure users act on information
- Two variants: basic and full-screen
- Should be dedicated to completing a single task
- Can also display information relevant to the task
- Commonly used to confirm high-risk actions like deleting progress

> **Figure:** Basic dialog; Full-screen dialog *(Picture: Basic and full-screen dialog.)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Layout: Greater padding to account for the increased corner-radius and title size
- Position: Option for custom basic dialog positioning
- Shape: Increased corner-radius
- Typography: Larger and darker headline

> **Figure:** New updates to color, layout, position, shape, and typography *(Picture: Basic dialog with rounded corner, larger headline.)*

## Specs

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values.

#### Tokens: Dialog - Basic (`md.comp.dialog`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-high` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Enabled / Label text | `action.label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `action.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `action.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `action.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `action.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `action.label-text.type` | `md.comp.dialog.action.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `action.label-text.color` | `md.sys.color.primary` |
| Enabled / Icon | `with-icon.icon.size` | 24dp |
| Enabled / Icon | `with-icon.icon.color` | `md.sys.color.secondary` |
| Enabled / Headline | `headline.font` | `md.sys.typescale.headline-small.font` |
| Enabled / Headline | `headline.line-height` | `md.sys.typescale.headline-small.line-height` = 32pt |
| Enabled / Headline | `headline.size` | `md.sys.typescale.headline-small.size` = 24pt |
| Enabled / Headline | `headline.weight` | `md.sys.typescale.headline-small.weight` = 400 |
| Enabled / Headline | `headline.tracking` | `md.sys.typescale.headline-small.tracking` = 0pt |
| Enabled / Headline | `headline.type` | `md.comp.dialog.headline.font` = 24/32 400 |
| Enabled / Headline | `headline.color` | `md.sys.color.on-surface` |
| Enabled / Supporting text | `supporting-text.font` | `md.sys.typescale.body-medium.font` |
| Enabled / Supporting text | `supporting-text.line-height` | `md.sys.typescale.body-medium.line-height` = 20pt |
| Enabled / Supporting text | `supporting-text.size` | `md.sys.typescale.body-medium.size` = 14pt |
| Enabled / Supporting text | `supporting-text.weight` | `md.sys.typescale.body-medium.weight` = 400 |
| Enabled / Supporting text | `supporting-text.tracking` | `md.sys.typescale.body-medium.tracking` = 0.25pt |
| Enabled / Supporting text | `supporting-text.type` | `md.comp.dialog.supporting-text.font` = 14/20 400 tracking 0.25 |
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

*10 deprecated tokens left out.*

#### Tokens: Dialog - Full screen (`md.comp.full-screen-dialog`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `header.on-scroll.container.color` | `md.sys.color.surface-container` |
| Enabled / Container | `container.color` | `md.sys.color.surface` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.none` = 0dp |
| Enabled / Container | `header.container.height` | 56dp |
| Enabled / Container | `header.container.color` | `md.sys.color.surface` |
| Enabled / Container | `header.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `header.on-scroll.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Enabled / Label text | `header.action.label-text.font` | `md.sys.typescale.label-large.font` |
| Enabled / Label text | `header.action.label-text.line-height` | `md.sys.typescale.label-large.line-height` = 20pt |
| Enabled / Label text | `header.action.label-text.size` | `md.sys.typescale.label-large.size` = 14pt |
| Enabled / Label text | `header.action.label-text.weight` | `md.sys.typescale.label-large.weight` = 500 |
| Enabled / Label text | `header.action.label-text.tracking` | `md.sys.typescale.label-large.tracking` = 0.1pt |
| Enabled / Label text | `header.action.label-text.type` | `md.comp.full-screen-dialog.header.action.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `header.action.label-text.color` | `md.sys.color.primary` |
| Enabled / Icon | `header.icon.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `header.icon.size` | 24dp |
| Enabled / Headline | `header.headline.color` | `md.sys.color.on-surface` |
| Enabled / Headline | `header.headline.font` | `md.sys.typescale.title-large.font` |
| Enabled / Headline | `header.headline.line-height` | `md.sys.typescale.title-large.line-height` = 28pt |
| Enabled / Headline | `header.headline.size` | `md.sys.typescale.title-large.size` = 22pt |
| Enabled / Headline | `header.headline.weight` | `md.sys.typescale.title-large.weight` = 400 |
| Enabled / Headline | `header.headline.tracking` | `md.sys.typescale.title-large.tracking` = 0pt |
| Enabled / Headline | `header.headline.type` | `md.comp.full-screen-dialog.header.headline.font` = 22/28 400 |
| Hovered / Label text | `header.action.hover.label-text.color` | `md.sys.color.primary` |
| Hovered / State layer | `header.action.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `header.action.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Label text | `header.action.focus.label-text.color` | `md.sys.color.primary` |
| Focused / State layer | `header.action.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `header.action.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Label text | `header.action.pressed.label-text.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `header.action.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `header.action.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |

*23 deprecated tokens left out.*

### Basic dialogs

> **Figure:** Container; Icon (optional); Headline (optional); Supporting text; Divider (optional); Button label text; Scrim *(Picture: Anatomy diagram numbering dialog elements.)*

#### Basic dialog color

> **Figure:** Basic dialog color roles used for light and dark themes: Surface container high; Secondary; On surface; On surface variant; Primary; Scrim *(Picture: Color mapping diagram labeling 6 color roles across the dialog and scrim.)*

#### Basic dialog measurements

> **Figure:** Basic dialog padding and size measurements *(Picture: Annotated diagram showing padding values.)*

| Attribute | Value |
| --- | --- |
| Container shape | 28dp corner radius |
| Container height | Dynamic |
| Container width | Min 280dp; Max 560dp |
| Divider height | 1dp |
| Icon size | 24dp |
| Minimum width | 280dp |
| Maximum width | 560dp |
| Alignment with icon | Center-aligned |
| Alignment without icon | Start-aligned |
| Top/Left/right/bottom padding | 24dp |
| Padding between buttons | 8dp |
| Padding between title and body | 16dp |
| Padding between icon and title | 16dp |
| Padding between body and actions | 24dp |

### Full-screen dialogs

> **Figure:** Container; Header; Icon (close affordance); Headline (optional); Text button; Divider (optional) *(Picture: Diagram numbering 6 full-screen dialog elements.)*

#### Full-screen dialog color

> **Figure:** Full-screen dialog color roles used for light and dark themes: Surface container high; On surface; On surface; Primary; On surface variant *(Picture: Color mapping diagram shows 5 callout markers across the dialog.)*

#### Full-screen dialog measurements

> **Figure:** Full-screen dialog padding and size measurements *(Picture: Diagram noting layout measurements for padding values, title, height, and action regions.)*

| Attribute | Value |
| --- | --- |
| Container shape | 0dp corner radius |
| Container height | Dynamic |
| Container width | Container width; Max 560dp |
| Header height | 56dp |
| Header width | Container width |
| Headline text alignment | Start-aligned |
| Divider height | 1dp |
| Icon (close affordance) size | 24dp |
| Bottom action bar height | 56dp |
| Bottom action bar width | Container width |
| Top/left/right padding | 24dp |
| Padding between elements | 8dp |

## Guidelines

> **Figure:** A basic dialog *(Picture: Basic dialog in isolation)*

### Usage

A dialog is a modal window that appears in front of app content to provide critical information or ask for a decision. Dialogs disable all app functionality when they appear, and remain on screen until confirmed, dismissed, or a required action has been taken.

Dialogs are purposefully interruptive, so they should be used sparingly. A less disruptive alternative is to use a dropdown menu, which provides options without interrupting a user’s experience.

> **Figure:** There are two variants of dialogs: Basic dialog; Full-screen dialog *(Picture: Diagram of basic and full-screen dialogs.)*

> **Do:** Use dialogs for prompts that block an app’s normal operation, and for critical information that requires a specific user task, decision, or acknowledgement *(Picture: Dialog in front of app content.)*

> **Don't:** Don’t use dialogs for low- or medium-priority information. Instead use a snackbar, which can be dismissed or disappear automatically. *(Picture: Low-priority dialog in front of app content.)*

#### Similar components

Snackbars are also designed to show important messages.

Choose the right component based on the importance of the message. This component messaging strategy helps avoid overusing dialogs.

> **Figure:** Snackbars can disappear automatically *(Picture: Snackbar on a phone saying that new photos were synced to the device. No buttons exist.)*

| **Component** | **Importance** | **Action needed** |
| --- | --- | --- |
| Snackbar | Low importance | Optional: Snackbars may not have a button, and can disappear automatically |
| Dialog | High importance | Required: Dialogs block the main content until an action is confirmed |

### Anatomy

#### Basic dialog

> **Figure:** Container; Icon (optional); Headline (optional); Supporting text; Divider (optional); Buttons label text; Scrim *(Picture: Diagram of 7 elements of basic dialog.)*

#### Full-screen dialog

> **Figure:** Container; Header region; Icon (close affordance); Headline (optional); Button label text; Divider (optional) *(Picture: 6 elements of full-screen dialog.)*

#### Container and scrim

Dialog containers appear above other screen elements and hold the dialog’s headline, text, buttons, and list items.

To focus attention on the dialog, surfaces behind the container are scrimmed with a temporary overlay to make them less prominent.

> **Figure:** Basic dialogs appear over a background scrim *(Picture: Basic dialog shown above a scrim overlay that reduces the prominence of the background elements.)*

#### Headline (optional)

A dialog’s purpose should be communicated by its headline and buttons or actionable items.

Headlines should:

- Contain a brief, clear statement or question
- Avoid apologies (“Sorry for the interruption”), alarm (“Warning!”), or ambiguity (“Are you sure?”)

> **Do:** This dialog title poses a specific question, concisely explains what’s involved in the request, and provides clear actions *(Picture: Dialog title asking “Use location service?”)*

> **Don't:** Don’t use dialog titles that pose an ambiguous question *(Picture: Dialog title asking “Are you sure?”)*

Headlines should always be succinct. They can wrap to a second line if necessary, and be truncated.

In full-screen dialogs, long headlines or headlines of variable lengths (such as translations), can be placed in the content area instead of the app bar.

> **Caution:** Avoid placing long headlines in a full-screen dialog’s app bar (1), as the truncated text may lead to misunderstanding *(Picture: Example full-screen dialog with truncated long headline.)*

> **Do:** Find ways to shorten app bar text, and place longer headlines into the content area (1) of a full-screen dialog *(Picture: Example full-screen dialog with short headline, and longer text in content area.)*

#### Buttons

Dialog actions are most often represented as buttons and allow users to confirm, dismiss, or acknowledge something.

Buttons are aligned to the trailing edge of the dialog for easier interaction. The confirmation button is always closest to the edge.

Button alignment responds automatically for right-to-left languages, where the confirmation button is aligned to the left edge.

> **Do:** Disable confirming actions (1) until a choice is made. Dismissive actions are never disabled. *(Picture: Dialog with the confirmation button disabled because a required radio selection is missing.)*

> **Don't:** Don’t place dismissive actions (1) to the right of confirming actions. Instead, place them to the left of confirming actions. *(Picture: Dialog with the dismissing action "Cancel" on the right of the 2 buttons.)*

> **Do:** A single action may be provided only if it’s an acknowledgement *(Picture: Dialog with a single-action button: “OK”.)*

> **Don't:** Avoid presenting people with unclear choices. **Cancel** doesn't make sense here because no clear action is proposed. *(Picture: Dialog with 2 button choices: “Cancel”, “Got it”.)*

Dialogs should contain a maximum of two actions.

- If a single action is provided, it must be an acknowledgement action
- If two actions are provided, one must be a confirming action, and the other a dismissing action

> **Do:** Display two text buttons next to one another *(Picture: Dialog with 2 buttons side-by-side: “Disagree”, “Agree”.)*

> **Caution:** Stacked buttons accommodate longer button text, but take up more room. Confirming actions appear above dismissive actions. *(Picture: Dialog with 2 stacked buttons: “Turn on speed boost”, “No thanks”.)*

Providing a third action, such as **Learn more**, is not recommended as it navigates the user away from the dialog, leaving the dialog task unfinished.

Rather than adding a third action, an inline expansion can display more information. If more extensive information is needed, provide it prior to entering the dialog.

> **Caution:** The **Learn more** action (1) navigates away from this dialog, potentially leaving it in an indeterminate state *(Picture: Dialog with 3 text buttons: Learn more, Disagree, Agree.)*

### Basic dialog

Basic dialogs interrupt users with urgent information, details, or actions. Common use cases for basic dialogs include alerts, quick selection, and confirmation.

> **Figure:** Basic dialogs require a person to take action before it will close *(Picture: Example of basic dialog action request.)*

> **Figure:** Basic dialogs can give people the ability to provide confirmation of a choice before committing to it *(Picture: Example of basic dialog confirmation.)*

Basic dialogs most often appear as alerts or lists, but can have a variety of layouts and component combinations, including lists, date pickers, and time pickers.

> **Figure:** Date picker dialogs allow people to tap a date, then confirm it by tapping **OK** *(Picture: Date picker dialog.)*

> **Figure:** Time picker dialogs allow people to move the clock hand and then confirm by tapping **OK** *(Picture: Time picker dialog.)*

### Full-screen dialog

Full-screen dialogs fill the entire screen, containing actions that require a series of tasks to complete. One example is creating a calendar entry with the event title, date, location, and time.

Because they take up the entire screen, full-screen dialogs are the only dialogs over which other dialogs can appear.

Use a [container transform](/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187) pattern to transition a FAB into a full-screen dialog.

> **Video:** Full-screen dialogs contain actions that require a series of tasks to complete *(Picture: A FAB transitioning into a full-screen dialog.)*

When a full-screen dialog is closed without being saved, a basic dialog appears in front of it to confirm selections should be discarded without saving changes.

> **Video:** A basic modal dialog appears when a full-screen dialog is closed without being saved *(Picture: Closing a full-screen dialog triggers a basic dialog asking to discard the changes.)*

Full-screen dialogs may be used for content or tasks that meet any of these criteria:

- Dialogs that include components which require keyboard input, such as form fields
- When changes aren’t saved instantly
- When components within the dialog open additional dialogs

Full-screen dialogs are for compact breakpoints only, like mobile devices. For medium and expanded breakpoints, use a basic dialog.

#### Saving selections

To save a selection in a full-screen dialog, use **Save**. The close icon or dismissive action, such as **Cancel** or **Back**, should close the dialog.

#### Confirmation

The confirmation action should be clear about what happens next, like **Send** or **Create**. Avoid using vague terms like **Done**, **OK**, or **Close**. Only trigger an additional basic dialog if the action fails. Don’t disable the confirmation button.

> **Do:** A **Create** button is clear that the event will be created *(Picture: Full-screen dialog with create button as confirmation action.)*

> **Don't:** Don’t trigger a basic dialog when the confirming action is selected *(Picture: Full-screen dialog with an additional basic dialog asking if you want to create this event.)*

#### Dismissing

When someone dismisses a full-screen dialog, a basic dialog should appear to confirm that they want to discard the unsaved changes.

> **Do:** Use a basic dialog to confirm that the user wants to discard unsaved changes *(Picture: A basic dialog with options to either keep editing or discard unsaved changes.)*

> **Don't:** Don’t use the confirming action to dismiss the full-screen dialog *(Picture: A full-screen dialog with a Close button as the confirming action.)*

#### Error messages

Errors about the dialog fields should always appear inline where they occur. Some components like text fields have built-in error messaging, while others like checkboxes and radio buttons need error messages to be added next to the fields.

General errors such as network issues preventing saving or submitting should appear in a basic dialog when the confirming action fails.

Error messages should clearly but briefly explain the source of the error and how to fix it. Show all errors on the page at once so people can fix everything before trying again.

> **Do:** Error messages related to the fields should be displayed inline *(Picture: A full-screen dialog with inline error messages for text fields.)*

> **Caution:** Errors unrelated to the fields can be displayed in a basic dialog *(Picture: A basic dialog mentioning that entries were not saved due to a connection issue.)*

#### Dialog windows

Launching a full-screen dialog temporarily resets the app’s perceived elevation, allowing simple menus or dialogs to appear above the full-screen dialog. They cover the screen and don’t appear as a floating modal window.

#### Navigation

Because full-screen dialogs can only be completed, dismissed, or closed, the close “X” icon button should be the only navigation option in the app bar.

### Adaptive design

Dialogs can swap variants as the breakpoint changes. For example, a full-screen dialog can change into a basic dialog at larger breakpoints.

> **Figure:** Full-screen dialog on mobile; Dialog on a tablet *(Picture: Example of full-screen dialog on left, simple dialog on right)*

#### Medium breakpoint

Basic dialogs appear in a center position by default.

Their position can be overridden to provide a more ergonomic experience.

> **Figure:** Dialog custom positioned on the right side of the screen *(Picture: Basic dialog on tablet photos app.)*

#### Expanded breakpoint

Dialogs on expanded breakpoints, like desktop, are modal windows above a scrim. This puts the dialog at the forefront of a person's view, calling attention to the action prompted in the dialog.

> **Figure:** Desktop dialogs call attention to the required action *(Picture: Example of desktop dialog.)*

Basic dialogs can be custom-positioned anywhere on larger screens, respecting margins to prevent edge collision.

> **Figure:** Custom placement area for basic dialogs that respects a 56dp margin from the edges of the screen *(Picture: Basic dialog position diagram.)*

### Behavior

#### Appearing

Dialogs appear without warning, requiring users to stop their current task. They should be used sparingly, as not every choice or setting warrants interruption.

Dialogs use an [enter and exit](/m3/pages/motion-transitions/transition-patterns#e1c2a650-d7a4-4a6d-9025-e6b7845291ed) transition pattern to appear on screen.

> **Video:** A dialog appears with an enter and exit transition *(Picture: Dialog entering and exiting screen using fade transition.)*

#### Position

Dialogs retain focus until dismissed or an action has been taken, such as choosing a setting. They shouldn’t be obscured by other elements or appear partially on screen, with the exception of full-screen dialogs.

> **Figure:** Dialogs shouldn’t be obscured by other elements except for full-screen dialogs *(Picture: A basic dialog covering a full-screen dialog.)*

#### Scrolling

Most dialog content should avoid scrolling. Even when scrolling is required, the dialog title is pinned at the top, with buttons pinned at the bottom. This ensures selected content remains visible alongside the title and buttons, even upon scroll.

Dialogs don’t scroll with elements outside of the dialog, such as the background.

> **Video:** When viewing a scrollable list of options, the dialog title and buttons remain fixed *(Picture: Example of fixed dialog title and buttons.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Open and close a dialog
- Provide and submit other inputs if the dialog is interactive, such as a text field or selectable list
- Scroll the dialog to access all of its contents if that content extends beyond the container of the dialog

### Interaction & style

#### Use sparingly

Dialogs are purposefully interruptive. This means they appear in front of app content and disrupt the flow of content for people who may, for example, be using a screen reader to navigate the page.

As such, dialogs should be used sparingly and only to provide critical information. Less critical information should be presented in a non-blocking way within the flow of app content.

> **Do:** Present non-critical information using other UI within the flow of app content *(Picture: An inline tooltip doesn’t block a photo app’s content on a mobile screen. A modal dialog blocks the content of a photo app on a mobile screen.)*

> **Don't:** Avoid putting non-critical information in a dialog *(Picture: A modal dialog blocks the content of a photo app on a mobile screen. A modal dialog blocks the content of a photo app on a mobile screen.)*

#### 200% text size

Avoid excessive text wrapping or truncation by choosing concise strings.

On Android, headlines should be kept concise enough to fit within **four** lines after the text size is increased to 200%. If a headline exceeds this limit and gets truncated, provide an alternative way to access the full content in a single tap.

> **Caution:** Avoid excessive text wrapping or truncation by choosing concise strings *(Picture: A dialog with 200% text wraps multiple times in the header and description. It covers most of the mobile screen.)*

#### Elements within dialogs

Because dialogs can contain various elements within them, refer to the relevant accessibility guidelines for each element.

Some common examples include:

1. Text fields
2. Typography
3. Buttons

> **Figure:** Full-screen dialogs can contain various elements such as (1) text fields, (2) typography, and (3) buttons, which each may have their own accessibility guidelines *(Picture: 3 elements of a full-screen dialog.)*

### Initial focus

When a dialog appears, focus should automatically land on the first interactive element within the dialog.

> **Figure:** Initial focus lands on the first interactive element within a dialog. The tab key moves focus through the next interactive elements in a cycle. *(Picture: A modal dialog titled “Permanently delete?” whose second interactive element is focused by selecting the Tab key.)*

> **Figure:** The shift and tab keys together move focus in the opposite direction. The space or enter key triggers or commits the action of the focused element. *(Picture: A modal dialog titled “Permanently delete?” whose previous interactive element is focused on by selecting both the Shift and Tab keys.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Focus lands on the next interactive element contained in the dialog, or the first element if focus is currently on the last element |
| Shift + Tab | Focus lands on the previous interactive element contained in the dialog, or the last element if focus is currently on the first element |
| Space or Enter | Triggers or commits the action of the focused element |
| Escape | Closes the dialog |

### Labeling elements

The accessibility label for a dialog is typically the same as the dialog’s title or headline.

On web, basic dialogs should have the **alert dialog** role.

> **Figure:** Basic dialogs are known as alert dialogs on web *(Picture: An alert dialog with a title “Set up traffic updates?” Its label is “Set up traffic updates?” and its role as “Alert Dialog.”)*

Components contained within the dialog, such as buttons, should be labeled according to the guidelines specific to those components.

For common examples, see:

- Buttons
- Text fields

> **Figure:** Elements within a dialog should be labeled according to their guidelines *(Picture: A full-screen dialog titled “New event” containing a “Save” button and a text field, both with their own accessibility labels.)*

## XR (extended reality only, not 2D or web; tab hidden on the site)

**Note:** This is a rapidly changing space. Guidelines are primarily intended for designers at this time. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) introduces spatial capabilities, such as using depth to make dialogs stand out from the background. Currently, spatial dialogs are only available in full space. For home space, follow Material’s general [dialog guidance](/m3/pages/dialogs/guidelines#b33988d3-88e6-432c-acb1-4461a84171c9).

### Color & elevation

XR uses [color roles](/m3/pages/color-roles/tab-1#89f972b1-e372-494c-aabc-69aea34ed591) to communicate the elevation of UI elements. Dialogs can use two color options: **surface container high** or **surface container highest**.

**Note:** Color and elevation for spatial dialogs can be customized by makers and are not available in Jetpack Compose yet.

> **Figure:** Surface container high; Surface container highest *(Picture: 2 spatially elevated dialogs with surface-container-high and surface-container-highest color roles.)*

For effective visual hierarchy, a dialog should be the most prominent element.

Add a scrim behind a dialog to improve its visibility. Scrims prevent other content from being selected until the dialog action is complete.

> **Do:** Make sure a spatial dialog’s color is higher than all other UI elements, and use a scrim *(Picture: Dialog with surface-container-highest color and a scrim.)*

The dialog should have the highest elevation in the product.

For example, if a dialog is **surface container high**, don’t use **surface container highest** for any other elements.

> **Don't:** If a dialog’s color is **surface container high**, don’t use **surface container highest** for any other element *(Picture: Dialog with surface-container-high color and no scrim. An orbiter is at a higher elevation than the dialog.)*

### Usage

[Basic dialogs](/m3/pages/dialogs/guidelines#97ac3858-3932-4084-ae8e-73e42b7cb752) are recommended when designing for XR’s expanded window sizes. This keeps the required action in the person’s [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place). Limit use of [full-screen dialogs](/m3/pages/dialogs/guidelines#007536b9-76b1-474a-a152-2f340caaff6f) to compact window sizes, like mobile devices.

> **Do:** A basic dialog elevated above an app in home space *(Picture: Basic dialog in XR.)*

> **Don't:** Avoid using full-screen dialogs in XR. Required actions could appear beyond a person’s field of view. *(Picture: Full-screen dialog in XR.)*

### Spatial dialogs

In full space, dialogs can be elevated spatially via [overrides](https://developer.android.com/develop/xr/jetpack-xr-sdk/material-design#use-enablexrcomponentoverrides). This helps dialogs stand out from their background in XR.

> **Figure:** Side view of a basic dialog with spatial elevation in full space *(Picture: Side view of basic dialog showcasing spatial elevation.)*

### Behavior

#### Effect

The spatial dialog should scale uniformly. It also fades in when appearing, and fades out when disappearing.

The dialog's scrim only fades in and out.

> **Video:** Front view of a spatial dialog in motion in full space *(Picture: A direct view of a spatial dialog appearing and disappearing.)*

#### Movement

When activated, the spatial dialog rises from the app to the highest resting level on the Z-axis.

When the action is complete, it returns to a normal resting level.

The dialog's scrim stays at the app content level at all times.

To prevent motion sickness, use [standard easing](/m3/pages/motion-easing-and-duration/tokens-specs#601d5552-a6e6-4d74-9886-ff8f24b9ec35) and [long duration](/m3/pages/motion-easing-and-duration/tokens-specs#48bf653e-46f9-48f5-87e0-eaf8ea3fe716) motion tokens.

> **Video:** Side view of a spatial dialog in motion in full space *(Picture: A spatial dialog elevating on the Z-axis, as seen from a side angle.)*

### Placement

Consider factors like field of view, viewing distance, and possible interactions when deciding where to place dialogs in XR.

#### Elevation: highest resting level

Display spatial dialogs at the highest resting level. When setting the depth value of the highest resting level, make sure the elevated dialog is at a comfortable viewing distance from the person. [More on spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation)

> **Video:** A spatial dialog moves to the highest resting level in full space *(Picture: An animated side view of a dialog moving from the lowest to the highest resting level.)*

#### Center spatial dialogs in field of view

Spatial dialogs should be centered in a person’s [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place). If the dialog **can't** track head movements, position it in the center of the app’s content.

If the dialog **can** track head movements, configure it with a lazy follow behavior. This keeps the dialog anchored to the center of a person’s field of view until an action is taken.

> **Video:** A dialog in full space stays centered in a person’s field of view *(Picture: A dialog follows a person’s head movements, remaining centered in their field of view.)*

### Accessibility considerations

[XR accessibility](https://developer.android.com/design/ui/xr/guides/get-started#make-app) guidelines are still evolving. Spatial dialogs should follow applicable Material [dialog accessibility standards](/m3/pages/dialogs/accessibility).
