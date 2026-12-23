# Tabs

slug: tabs  |  updated: 2026-12-02T21:09:34.091Z

## Overview

- Use tabs to group content into helpful categories
- Two variants: primary and secondary
- Tabs can horizontally scroll, so a UI can have as many tabs as needed
- Place tabs next to each other as peers

> **Figure:** Primary tabs; Secondary tabs *(Picture: A bar of primary tabs with destinations labeled Flights, Trips, and Explore. And a bar of secondary tabs with destinations labeled Overview and Specifications.)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Layout: Icons and labels are now vertically centered within the container

> **Figure:** Tab icons and labels are positioned in the vertical center of the container *(Picture: Bar of primary tabs with destinations labeled Flights, Trips, and Explore)*

## Specs

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values.

#### Tokens: Tabs - Primary navigation (`md.comp.primary-navigation-tab`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.none` = 0dp |
| Enabled / Container | `container.height` | 48dp |
| Enabled / Container | `with-icon-and-label-text.container.height` | 64dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Label text | `with-label-text.label-text.font` | `md.sys.typescale.title-small.font` |
| Enabled / Label text | `with-label-text.label-text.line-height` | `md.sys.typescale.title-small.line-height` = 20pt |
| Enabled / Label text | `with-label-text.label-text.size` | `md.sys.typescale.title-small.size` = 14pt |
| Enabled / Label text | `with-label-text.label-text.weight` | `md.sys.typescale.title-small.weight` = 500 |
| Enabled / Label text | `with-label-text.label-text.tracking` | `md.sys.typescale.title-small.tracking` = 0.1pt |
| Enabled / Label text | `with-label-text.label-text.type` | `md.comp.primary-navigation-tab.with-label-text.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `with-label-text.active.label-text.color` | `md.sys.color.primary` |
| Enabled / Label text | `with-label-text.inactive.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `with-icon.icon.size` | 24dp |
| Enabled / Icon | `with-icon.active.icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `with-icon.inactive.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Active indicator | `active-indicator.color` | `md.sys.color.primary` |
| Enabled / Active indicator | `active-indicator.height` | 3dp |
| Enabled / Active indicator | `active-indicator.shape` | corners 3dp 3dp 0dp 0dp (top-left, top-right, bottom-right, bottom-left) |
| Hovered / Label text | `with-label-text.active.hover.label-text.color` | `md.sys.color.primary` |
| Hovered / Label text | `with-label-text.inactive.hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `active.hover.state-layer.color` | `md.sys.color.primary` |
| Hovered / State layer | `active.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / State layer | `inactive.hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `inactive.hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `with-icon.active.hover.icon.color` | `md.sys.color.primary` |
| Hovered / Icon | `with-icon.inactive.hover.icon.color` | `md.sys.color.on-surface` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Focused / Label text | `with-label-text.active.focus.label-text.color` | `md.sys.color.primary` |
| Focused / Label text | `with-label-text.inactive.focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / State layer | `active.focus.state-layer.color` | `md.sys.color.primary` |
| Focused / State layer | `active.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / State layer | `inactive.focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `inactive.focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `with-icon.active.focus.icon.color` | `md.sys.color.primary` |
| Focused / Icon | `with-icon.inactive.focus.icon.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Label text | `with-label-text.active.pressed.label-text.color` | `md.sys.color.primary` |
| Pressed (ripple) / Label text | `with-label-text.inactive.pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `active.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `active.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / State layer | `inactive.pressed.state-layer.color` | `md.sys.color.primary` |
| Pressed (ripple) / State layer | `inactive.pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `with-icon.active.pressed.icon.color` | `md.sys.color.primary` |
| Pressed (ripple) / Icon | `with-icon.inactive.pressed.icon.color` | `md.sys.color.on-surface` |

*2 deprecated tokens left out.*

#### Tokens: Tabs - Secondary navigation (`md.comp.secondary-navigation-tab`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.none` = 0dp |
| Enabled / Container | `container.height` | 48dp |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Label text | `label-text.font` | `md.sys.typescale.title-small.font` |
| Enabled / Label text | `label-text.line-height` | `md.sys.typescale.title-small.line-height` = 20pt |
| Enabled / Label text | `label-text.size` | `md.sys.typescale.title-small.size` = 14pt |
| Enabled / Label text | `label-text.weight` | `md.sys.typescale.title-small.weight` = 500 |
| Enabled / Label text | `label-text.tracking` | `md.sys.typescale.title-small.tracking` = 0.1pt |
| Enabled / Label text | `label-text.type` | `md.comp.secondary-navigation-tab.label-text.font` = 14/20 500 tracking 0.1 |
| Enabled / Label text | `active.label-text.color` | `md.sys.color.on-surface` |
| Enabled / Label text | `inactive.label-text.color` | `md.sys.color.on-surface-variant` |
| Enabled / Icon | `with-icon.icon.size` | 24dp |
| Enabled / Icon | `with-icon.active.icon.color` | `md.sys.color.on-surface` |
| Enabled / Icon | `with-icon.inactive.icon.color` | `md.sys.color.on-surface-variant` |
| Enabled / Active indicator | `active-indicator.color` | `md.sys.color.primary` |
| Enabled / Active indicator | `active-indicator.height` | 2dp |
| Hovered / Label text | `hover.label-text.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Icon | `with-icon.hover.icon.color` | `md.sys.color.on-surface` |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.inner-offset` = -3dp |
| Focused / Label text | `focus.label-text.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Icon | `with-icon.focus.icon.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Label text | `pressed.label-text.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Icon | `with-icon.pressed.icon.color` | `md.sys.color.on-surface` |

*2 deprecated tokens left out.*

### Primary tabs

> **Figure:** Container; Badge (optional); Icon (optional); Label; Divider; Active indicator *(Picture: 6 elements of primary tabs.)*

#### Primary tabs color

> **Figure:** Primary tab color roles used for light and dark themes: Surface; Primary; Primary; On surface variant; On surface variant; Outline variant; Primary *(Picture: 7 color roles applied to primary tabs.)*

#### Primary tabs states

> **Figure:** Enabled (active destination); Hover (active destination); Focused (active destination); Pressed (active destination); Enabled (inactive destination); Hover (inactive destination); Focused (inactive destination); Pressed (inactive destination) *(Picture: Diagram of all primary tab states in both light and dark mode.)*

### Secondary tabs

> **Figure:** Container; Badge (optional); Label; Divider; Active indicator *(Picture: 5 elements of secondary tabs.)*

#### Secondary tabs color

> **Figure:** Secondary tab color roles used for light and dark themes: Surface; On surface; On surface variant; Outline variant; Primary *(Picture: 5 color roles applied to secondary tabs in light and dark themes.)*

#### Secondary tabs states

> **Figure:** Enabled (active destination); Hover (active destination); Focused (active destination); Pressed (active destination); Enabled (inactive destination); Hover (inactive destination); Focused (inactive destination); Pressed (inactive destination) *(Picture: Diagram of all secondary tab states in both light and dark mode.)*

### Measurements

> **Figure:** Tabs are divided into equal sections, with labels and icons positioned vertically centered. The divider is included in the height, placed inside the container. *(Picture: Diagram of measurements for 4 and 2 tabs per container, including icon and label placement.)*

> **Figure:** Primary tab active indicators are inset 2dp on each side, have a fully rounded corner radius, and a minimum length of 24dp *(Picture: Diagram of Primary tab active indicator measurements.)*

| Attribute | Value |
| --- | --- |
| Container height (label text only) | 47dp |
| Container height (icon and label text) | 63dp |
| Icon size | 24dp |
| Divider height | 1dp |
| Primary active indicator height | 3dp |
| Secondary active indicator height | 2dp |
| Active indicator shape | 3, 3, 0, 0 |
| Active indicator minimum length | 24dp |
| Padding between inline icon and text | 8dp |
| Padding between inline text and badge | 4dp |
| Overlap of badge on stacked icon | 6dp |

## Guidelines

### Usage

Tabs organize groups of related content that are at the same level of hierarchy.

> **Figure:** Tab labels can include icons and text. Text labels should be short. *(Picture: Mobile screen with 3 tabs: video, photos and audio. Each tab has an an icon and text.)*

There are two variants of tabs:

1. Primary tabs
2. Secondary tabs

Primary tabs are placed at the top of the content pane under app bars. They display the main content destinations.

Secondary tabs are used within a content area to further separate related content and establish hierarchy.

> **Figure:** Primary tabs; Secondary tabs *(Picture: 3 primary tabs above 3 secondary tabs.)*

#### Related content

Use tabs to group related content, not *sequential* content.

> **Do:** Utilize tabs to categorize related groups of content into clearly defined sets *(Picture: Scrolling up and down through content, then swiping left through tabs.)*

> **Don't:** Don’t use tabs to move through sequential content that needs to be read in a particular order. Instead, create hierarchy within the content using techniques like typography style and open space. *(Picture: Mobile screen with scrollable tabs of sequential content: Chapter 1, Chapter 2, Chapter 3 and Chapter 4.)*

### Anatomy

> **Figure:** Container; Icon (optional); Badge (optional); Label; Divider; Active indicator *(Picture: 6 components of tabs.)*

#### Container

The container holds multiple tabs. Its contents can be fixed or scrollable.

It should always extend the full width of the window, with each tab equal in size.

The container is defined by a divider on the bottom edge to separate it from the content below. Content may scroll under the container.

> **Figure:** The container should span the full width of the window *(Picture: Mobile screen with fixed tabs with a dotted border to illustrate the container area.)*

#### Icon (optional)

Icons communicate the kind of content within a tab. Icons should be simple and recognizable.

> **Figure:** Tabs can use a combination of labels and icons *(Picture: Media screen with primary tabs with icons and labels.)*

Icons alone aren’t as effective as text labels at communicating complex content.

Use caution when representing tab content with icons alone, as an icon’s meaning may not be clear.

> **Do:** Use icons that are globally recognized when using icons alone *(Picture: Mobile screen with tabs represented by icons for “wishlist” and “location”.)*

> **Don't:** Don’t use tabs with both icons and text labels on only some tabs, but not others *(Picture: Mobile screen with 1 tab labeled “Wishlist” and a second tab labeled “Orders” with an icon.)*

#### Label

Text labels should clearly and succinctly describe the content within the tab.

Tab labels appear in a single row. Labels can use a second line if needed, with truncated text. Alternatively, scrollable tabs can allow room for longer titles.

> **Figure:** Tab labels should be short and succinct. There should be a clear relationship to the title above. *(Picture: A mobile app with the header “Fungi types” and primary tabs listing types of fungus.)*

When using scrollable tabs, the first visible tab should be offset by 52dp from the left side of the device for both web and mobile. The width of each tab is defined by the length of its text label.

Avoid using inconsistent padding on each tab.

> **Do:** Offset the first scrollable tab 52dp from the leading edge so it's clear that more content is available *(Picture: Screen with scrollable tabs offset from the leading edge by 52dp.)*

> **Don't:** Don’t truncate labels unless required, as truncated text can impede comprehension *(Picture: Screen with scrollable tabs, with labels truncated with ellipsis.)*

#### Badge (optional)

Badges can be used on primary or secondary tabs to show notifications or updates related to a specific tab. Limit badge content to four characters, including a "+".

Once the user views the relevant content in the tab, the badge value should update or the badge should disappear entirely.

Small and large badges can both be used with tabs. Read the [badge guidance](/m3/pages/badges/overview) for more details.

> **Figure:** Badges are used to highlight notifications related to tab specific content *(Picture: Media app with 3 tabs labeled “Video”, “Photos”, and “Audio”. “Photos” is badged with “999+”.)*

#### Active indicator

To differentiate an active tab from an inactive tab, apply an underline and color change to the active tab’s text and icon.

> **Video:** An underline and color change differentiate an active tab from the inactive ones *(Picture: Screen showing the changing selection of a active tab.)*

### Choosing the tab variant

Primary tabs should be used when just one set of tabs is needed.

Secondary tabs are necessary when a screen requires more than one level of tabs. These tabs use a simpler style of indicator, but their function is identical to primary tabs.

> **Figure:** Tabs can be joined with components like app bars, embedded in a specific UI region, or nested into components like cards and sheets. Tabs control the UI region displayed below them. *(Picture: Mobile screen with primary tabs near the top of the screen.)*

### Placement

Tabs are displayed in a single row, with each tab connected to the content it represents. As a set, all tabs are unified by a shared topic.

Secondary tabs should always be placed below primary tabs.

> **Figure:** Secondary tabs are found within other content to assist users with greater detail *(Picture: Mobile screen with secondary tabs below the primary tabs.)*

### Adaptive design

#### Compact

For fixed tabs, the maximum width for each tab should be determined by the width of the widest tab. The group of tabs should use a fluid margin and align to the center or leading edge of the body region.

Avoid using more than four tabs at once. At five or more tabs, the container becomes cramped.

> **Figure:** Tabs can grow in width in relation to the number of items contained within *(Picture: 4 fixed tabs spaced to match one another.)*

### Behavior

#### States

By default, tabs inherit enabled states with one active state.

The inactive and active states of a tab can inherit a hover, focus, and pressed state.

> **Figure:** Enabled, hovered, focused, and pressed states for an active tab *(Picture: 4 states of an active tab.)*

#### Fixed tabs

Fixed tabs display all tabs in a set simultaneously. They are best for switching between related content quickly, such as between transportation methods in a map. To navigate between fixed tabs, tap an individual tab, or swipe left or right in the content area.

> **Video:** Fixed tabs allow users to see all possible kinds of content available *(Picture: Mobile screen with fixed tabs, text only.)*

#### Tap a tab

Tapping a tab selects it.

> **Video:** Tapping on a tab directly *(Picture: Tapping a tab selects it.)*

#### Swipe within the content area

To navigate between tabs, users can swipe left or right within the content area.

> **Video:** Users can swipe between fixed tabs to see related content quickly *(Picture: Swiping left or right on the content area moves the focus between fixed tabs.)*

Use caution when placing other swipeable content (such as interactive maps or list items) in the content area.

> **Do:** Use different gesture directions when using tabs *(Picture: Scrolling up and down through content, then swiping left through tabs.)*

> **Don't:** Avoid placing swipeable items in the content area of a UI that has tabs, as the user may mistakenly swipe the wrong component *(Picture: When scrolling up through content, tabs scroll behind the top app bar then reappear when scrolling back down.)*

#### Scrollable tabs

When a set of tabs can't fit on screen, use scrollable tabs. Scrollable tabs can use longer text labels and a larger number of tabs. They are best used for browsing on touch interfaces.

> **Video:** Padding should remain the same when using scrolllable tabs and long labels *(Picture: Scrolling left and right on scrollable tabs.)*

#### Scrolling content

When a screen scrolls up and down through content, tabs can either be fixed to the top of the screen, or scroll off the screen. If they scroll off the screen, they will return when the user scrolls upward.

> **Video:** Tabs can be used to create elevation *(Picture: A music app with fixed tabs at top of the screen, and cards scroll beneath the tabs.)*

> **Do:** Tabs can scroll offscreen on scroll, and reappear when the page is scrolled up *(Picture: When scrolling up through content, tabs scroll off screen, then reappear when scrolling back down.)*

> **Don't:** Don’t scroll tabs behind app bars. When tabs are attached to a component, they should appear and move as a single unit. *(Picture: Tabs hidden behind an app bar while scrolling.)*

## Accessibility

### Use cases

People should be able to use assistive tech to:

- Undertake actions or invoke navigation to a new destination
- Select an action or destination from an off-screen tab
- Maintain access to primary actions when the content is in a scrolled state

### Interaction & style

#### Touch

- When a user taps on an icon button, a touch ripple appears, indicating interaction feedback
- The selected indicator becomes active and shifts into position once the touch has been engaged

> **Video:** Touch: Tap *(Picture: The ripple effect resulting from tapping on an action item.)*

#### Scrollable

- When a set of tabs cannot fit on screen, scrollable tabs are used. They are best used for browsing on touch interfaces.
- To navigate between scrollable tabs, users swipe the set left or right. Users can also use arrow/tab to navigate through.
- It's **not recommended** to loop a tab set where it scrolls infinitely. This can trap users who are navigating linearly with a screen reader.
- To select an individual tab, users tap or press space/enter.
- Horizontal scrolling tabs meet accessibility requirements because they need to increase in width to respond to label text without affecting the layout, and horizontal scrolling is necessary to view those labels.

> **Video:** Scrollable tabs *(Picture: Swiping right and left scrolls through tabs when scrolling is enabled.)*

#### Cursor

- When hovered, the hover state appears, providing a visual cue that the icon button is interactive. When clicked (in both active and inactive states), a ripple appears and the indicator shifts into position, showing the user feedback.

> **Video:** Cursor: Hover, Click *(Picture: Hover state appears when hovering over tabs, clicking on them changes the state to active.)*

#### Keyboard & switch

- When tabbed, a focus indicator appears, providing a visual cue to the user that the destination is now selected
- When the user engages with the selected tab via **Space** or **Enter** in active states, the user is taken to a new destination
- Within the tab menu, the user is able to arrow/tab through the menu items, **Space** or **Enter** to select an item, or tab to exit the active state

> **Video:** Keyboard/Switch: **Tab**, **Space** or **Enter**, **Arrow** *(Picture: Tabbing through navigation items. The focus indicator appears when an item is selected.)*

#### Avoid applying density by default

Don't apply density to tabs by default — this lowers their targets below our best practice of 48x48 CSS pixels. Instead, give people a way to choose a higher density, like selecting a denser layout or changing the theme.

To ensure that this density setting can be easily reverted when it's active, keep all the targets to change it at minimum 48x48 CSS pixels each.

### Initial focus

On arrow/tab in a tab menu, the active indicator appears on the first interactive element, providing feedback to the user that it is selected. The user is then able to tab to additional interactive elements until all available items are complete within the tab menu.

> **Do:** Use Arrow/Tab to navigate through items *(Picture: Arrow or Tab being used to navigate through a tab menu.)*

> **Don't:** Don't use Space/Enter for navigating tabs. Space/Enter is only used for completing actions. *(Picture: Space or Enter being used to navigate through a tab menu.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Arrow | Focus lands on the next available navigation destination |
| **Space** or **Enter** | Activates the focused navigation destination |
| Arrow | Allows navigation through menu items |

### Labeling elements

When the visible UI text is ambiguous, or there is no visible UI text, accessibility labels need to be more descriptive. For example, an icon button that visually represents a video camera requires additional information in its accessibility label to clarify the icon’s intent.

> **Figure:** While the icon visually represents a video camera, the accessibility label for this tab clarifies its function: **Video format media content** *(Picture: Small device screen with the tab highlighted and the label and role illustrated.)*
