# Bottom sheets

slug: bottom-sheets  |  updated: 2026-12-03T19:30:55.621Z

## Overview

- Use bottom sheets at compact and medium breakpoints
- Two variants: standard and modal
- Content should be secondary, and not the product’s main content
- Bottom sheets can be dismissed in order to interact with the main content

> **Figure:** Standard bottom sheet; Modal bottom sheet *(Picture: Side by side view of standard and modal bottom sheets.)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Shape: Bottom sheets have a 28dp top corner radius
- Layout: New max-width of 640dp and an optional drag handle with an accessible 48dp hit target

> **Figure:** M3 bottom sheet *(Picture: M3 bottom sheet on mobile.)*

## Specs

### Anatomy

Modal bottom sheets are above a scrim while standard bottom sheets don't have a scrim. Besides this, both variants of bottom sheets have the same specs.

> **Figure:** Container; Drag handle (optional); Scrim (modal only) *(Picture: Diagram of a bottom sheet’s container, drag handle, scrim.)*

### Tokens & specs

Browse the component elements, attributes, tokens, and their values. [Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Sheets - Bottom (`md.comp.sheet.bottom`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `docked.container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `docked.modal.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `docked.standard.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `docked.container.shape` | `md.sys.shape.corner.extra-large.top` = corners 28dp 28dp 0dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Enabled / Container | `docked.minimized.container.shape` | `md.sys.shape.corner.none` = 0dp |
| Enabled / Drag handle | `docked.drag-handle.color` | `md.sys.color.on-surface-variant` |
| Enabled / Drag handle | `docked.drag-handle.width` | 32dp |
| Enabled / Drag handle | `docked.drag-handle.height` | 4dp |
| Enabled / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Enabled / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Enabled / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |

*2 deprecated tokens left out.*

### Color

> **Figure:** Bottom sheet color roles used for both light and dark themes: Scrim*; On surface variant; Surface container low *On Android platforms, the scrim color and opacity is automatically handled by the system UI. *(Picture: 2 diagrams featuring bottom sheet elements in light and dark modes.)*

### Measurements

Bottom sheets span the full window width up to 640dp. When the window width exceeds 640dp, bottom sheets adjust to have a top margin of 56dp and side margins of 56dp.

> **Figure:** Bottom sheet padding and size measurements *(Picture: Bottom sheet on larger device with 56dp top and 56dp side margins.)*

| Attribute | Value |
| --- | --- |
| Drag handle alignment (horizontal) | Center |
| Drag handle padding top/bottom | 16dp |
| Top margin | 72dp |
| Top margin (window width > 640dp) | 56dp |
| Start/end margin (window width > 640dp) | 56dp |
| Width | Full width, up to max-width 640dp |
| Height | Variable |

## Guidelines

> **Figure:** Standard bottom sheets; Modal bottom sheets *(Picture: 2 variants of bottom sheets.)*

### Usage

Bottom sheets display supplementary content and actions on a mobile screen.

> **Figure:** Bottom sheet containing contacts and applications *(Picture: Photo sharing bottom sheet with contact list, app icons, and action buttons.)*

Bottom sheets are a versatile component that can contain a wide variety of information and layouts, including menu items (in list or grid layouts), actions, and supplemental content.

> **Figure:** Bottom sheet with menu items in a list *(Picture: Bottom sheet displaying 3 menu options.)*

### Anatomy

A container is the only required element of a bottom sheet. Bottom sheet layouts can vary widely to support the kinds of content they contain.

> **Figure:** Container; Drag handle (optional); Scrim (modal only) *(Picture: 3 elements of a bottom sheet.)*

#### Container

Bottom sheet containers hold all bottom sheet elements. Their size is determined by the space those elements occupy.

The container is the only required element of a bottom sheet. All other elements are optional.

> **Figure:** Bottom sheets are flexible containers that adapt to their content and available space *(Picture: Empty bottom sheet container.)*

#### List items (optional)

Lists are a continuous group of text or images. List items can include label text, icons, and text buttons, among other elements.

> **Figure:** Bottom sheet containing a list with icons *(Picture: A bottom sheet displaying a list of actions for a song.)*

#### Dividers (optional)

Dividers can be used to separate related content in bottom sheets.

> **Figure:** Bottom sheet with a divider separating kinds of actions *(Picture: Bottom sheet with image action buttons and contact list separated by an inset divider.)*

#### Media (optional)

**Thumbnail**

Bottom sheets can include thumbnails for an avatar or logo.

**Image**

Bottom sheets can include photos, illustrations, and other graphics, such as weather icons.

**Video**

Bottom sheets can include video.

> **Figure:** Bottom sheets can contain thumbnails, images, and video *(Picture: A bottom sheet displaying various media formats, including thumbnails and images.)*

### Standard bottom sheets

Standard bottom sheets co-exist with the screen’s main UI region and allow for simultaneously viewing and interacting with both regions, especially when the main UI region is frequently scrolled or panned.

Use a standard bottom sheet to display content that complements the screen’s primary content, such as an audio player in a music app.

> **Figure:** The music player in this standard bottom sheet allows people to control their music while browsing albums *(Picture: Bottom sheet with music player controls visible while browsing albums.)*

At full-screen height, standard bottom sheets contain a collapse icon in an app bar to return to their initial position.

Standard bottom sheets can contain supplementary content that continues below the screen, such as location information over a map.

> **Video:** A bottom sheet can have preset positions from full-screen height to preview *(Picture: A standard bottom sheet over a map covers the full screen. The collapsible icon on the sheet is used to scroll it down.)*

### Modal bottom sheets

Like dialogs, modal bottom sheets appear in front of app content, disabling all other app functionality when they appear, and remaining on screen until confirmed, dismissed, or a required action has been taken.

> **Figure:** A modal bottom sheet must be interacted with or dismissed. Its blocking behavior makes it suitable for a menu, such as in this files app, to help people focus on their available choices. *(Picture: A modal sheet with filter options to categorize files in the app.)*

Use a modal bottom sheet as an alternative to inline menus or simple dialogs on mobile, especially when offering a long list of action items, or when items require longer descriptions and icons.

Modal bottom sheets are used in mobile apps only.

> **Figure:** Modal bottom sheets can be used instead of menus to present additional actions *(Picture: A modal bottom sheet displayed as an alternative to a traditional menu, presenting a list of actions.)*

#### Visibility

To provide access to its top actions, the initial vertical position of modal bottom sheets is capped at 50% of the screen height.

Modal bottom sheets whose contents exceed 50% of the screen height can then be pulled across the full screen and scrolled internally to access their remaining items.

> **Figure:** The initial vertical position of modal bottom sheets can't exceed 50% of the screen height *(Picture: A modal bottom sheet covering half of the screen, so both images and actions are accessible.)*

Modal bottom sheets appear when triggered by an action, such as tapping a button or an overflow icon. They can be dismissed by:

- Tapping a menu item or action within the bottom sheet
- Tapping the scrim
- Swiping the sheet down
- Using a close affordance within the bottom sheet’s app bar, if available

Display a close affordance in a full-screen modal bottom sheet.

> **Figure:** Tapping the scrim dismisses a modal bottom sheet *(Picture: A modal bottom sheet disappearing by tapping the scrim.)*

> **Figure:** A modal bottom sheet can be dismissed by swiping the sheet down *(Picture: A modal bottom sheet disappearing by swiping the sheet down.)*

### Adaptive design

#### Compact breakpoints

At a compact breakpoint, like on mobile devices, bottom sheets extend across the width of a screen and are elevated above the primary content.

> **Figure:** Bottom sheets should extend to the width of the screen on mobile *(Picture: A bottom sheet extended to the width of a mobile screen.)*

#### Medium & expanded breakpoints

For larger screens at medium and expanded breakpoints, bottom sheets have a default max-width to prevent undesired layouts and awkward spacing. However, this can be overridden if needed. For more complex tasks and flows, consider using a non-transient surface such as a floating sheet.

> **Figure:** Bottom sheets on larger screens like tablet have a max width that can be overridden *(Picture: A bottom sheet extended to its max-width on a large screen device, not spanning the full screen.)*

At expanded breakpoints and larger, like on desktop, a bottom sheet can be swapped for a side sheet that shows similar content.

> **Figure:** Side sheets can contain the same content as bottom sheets and may be more suitable for desktop *(Picture: A side sheet on desktop.)*

### Behavior

Bottom sheets can offer an expansion option where the sheet is fully raised and toggled between a collapsed and expanded state. This provides a more predictable footprint of the sheet, and can be set by the system or toggled by the user.

> **Figure:** A bottom sheet for sharing can appear fully raised if needed *(Picture: Bottom sheet fully raised, showing photo actions, sharing options, and albums to add the photo to.)*

> **Figure:** Alternately, a bottom sheet for sharing can appear collapsed for a more focused set of actions *(Picture: Collapsed bottom sheet, showing a focused set of options.)*

#### Custom positioning

The drag handle can be dragged or selected to change the bottom sheet height.

Sheets should be able to cycle through preset heights and close completely without dragging. Selecting the drag handle should toggle through preset heights or close the sheet, while selecting the scrim should always close the bottom sheet.

If the bottom sheet has multiple preset heights but can’t use a drag handle, Material requires the inclusion of a single-pointer alternative to change height.

> **Figure:** Interacting with the drag handle can quickly move a bottom sheet through preset heights *(Picture: Bottom sheet with a visible drag handle that can be used to adjust its height.)*

> **Figure:** A bottom sheet can automatically resize to another height after interacting with the drag handle *(Picture: A bottom sheet automatically resized to fit 1 row of photos.)*

#### Scrolling

Bottom sheets can be horizontally scrolled, independent of the rest of the screen’s content.

> **Figure:** Bottom sheets should be scrollable when their content exceeds the initial viewable area *(Picture: Bottom sheet that can be scrolled horizontally.)*

#### Back

On Android, a gesture called [predictive back](https://developer.android.com/develop/ui/compose/system/predictive-back) allows a person to swipe left or right on the bottom sheet.

- Bottom sheet detaches from the left and right edges of the screen to signal it will close
- Previous screen is revealed in a preview

A list of compatible components is available in the [gestures article](/m3/pages/gestures).

> **Video:** Preview of the result of the gesture, **release** to commit, **fling** to commit, and **cancel** *(Picture: A bottom sheet is opened on a mobile photo app, then closed using a predictive back gesture.)*

## Accessibility

### Use cases

People should be able to:

- Resize bottom sheets without having to rely on touch gestures

### Interaction & style

#### Touch target area

The top 48dp portion of the bottom sheet is interactive when user-initiated resizing is available and the drag handle is present.

> **Figure:** To ensure touch target accessibility, the top portion of a bottom sheet can be reserved for resize interactions *(Picture: Touch target area of a bottom sheet.)*

#### Initial focus

The optional drag handle can be focused in the tab order and interacted with using non-touch inputs, such as keyboard or switch controls.

> **Figure:** Visible focus shown on the drag handle affordance *(Picture: Focus on the drag handle of a bottom sheet.)*

#### Dragging

Include a single-pointer alternative for any action that can be completed by dragging.

Drag handles should cycle the bottom sheet through available heights when selected. If a drag handle can’t be used, add a button to do this action.

> **Figure:** Interacting with the drag handle can quickly move a bottom sheet through preset heights *(Picture: Bottom sheet with focused drag handle at lower preset height.)*

> **Figure:** A bottom sheet can automatically resize to another height after interacting with the drag handle *(Picture: Bottom sheet with drag handle at higher preset height.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Focus lands on drag handle |
| **Space** or**Enter** | Toggles between available heights |

### Labeling

Label only the drag handle. The accessibility role for the drag handle is **button**.

> **Figure:** Label the drag handle *(Picture: Labeled drag handle with role of button.)*
