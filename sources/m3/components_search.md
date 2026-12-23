# Search

slug: search  |  updated: 2026-12-14T10:24:23.906Z

## Overview

- Use search for navigating a product with queries
- A search bar can include a leading search icon, hinted search text, and optional trailing icons
- Search can display suggested keywords or phrases as a person types
- A search bar displays search suggestions or results in a list
- Use a search app bar to provide an emphasized, global entry-point

> **Video:** When inputting text, search suggestions or results appear below the search bar *(Picture: Mobile UI shows a person typing into an email search bar. It expands to show a list of results.)*

### Availability & resources

### M3 Expressive update

Search has a new visual style, motion, and more flexibility for trailing icons. [More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

**February 2025**

Naming

- Search bar and search view are now collectively named **search**

Configurations

- Styles: Search can be contained (recommended) or divided
- Gaps can separate results into groups

Motion

- The search bar grows wider when focused

Supported platforms:

- [Jetpack Compose](https://developer.android.com/reference/kotlin/androidx/compose/material3/package-summary#SearchBar(androidx.compose.material3.SearchBarState,kotlin.Function0,androidx.compose.ui.Modifier,androidx.compose.ui.graphics.Shape,androidx.compose.material3.SearchBarColors,androidx.compose.ui.unit.Dp,androidx.compose.ui.unit.Dp))

> **Video:** The **contained** search style features a persistent, filled search container *(Picture: A recipe search with “Search recipes” hinted text, “Mexican dishes” is entered, then results appear in a list.)*

### Differences from M2 to M3 baseline

- Color: New color mappings and compatibility with dynamic color
- Elevation: Lower elevation and no shadow by default
- Name: Search was formerly known as open search bar
- Variants: Two official variants of search components: search bar and search view

> **Figure:** M2 open search bars were square and elevated *(Picture: M2 open search bar.)*

> **Figure:** M3 search bars are rounded, use tonal surface, and support dynamic color *(Picture: M3 search bar.)*

## Specs

### Variants

> **Video:** When a person executes a **search**, results appear in a list below the search bar *(Picture: Typing “Ping” into a search bar reveals a list of email results.)*

| **Variant** | **M3** | **M3 Expressive** |
| --- | --- | --- |
| Search | Available | Available |

### Configurations

#### Style

Search comes in two styles:

- Contained: Has an expressive look and feel. It uses a filled container to separate a search bar from a list of suggestions or results
- Divided (baseline): Doesn’t have the latest visual style, motion, or flexibility

> **Figure:** The contained style has a persistent, filled container, expressive motion, and rounded shape *(Picture: An email inbox search bar in a contained style.)*

> **Figure:** The divided (baseline) style uses a divider to separate the search bar from suggestions and results *(Picture: An email inbox search bar in a divided style.)*

#### Layout

Search suggestions and results appear in customizable lists, with two layout options: full-screen and docked. [More on search layouts](/m3/pages/search/guidelines#4f6c921c-795f-4e06-9b12-27ae7d502adb)

> **Figure:** Full-screen layout in the contained style *(Picture: Full-screen search results with a search bar in the contained style.)*

> **Figure:** Docked layout in the contained style *(Picture: Docked search results with a search bar in the contained style.)*

> **Figure:** Full-screen layout in the divided style *(Picture: Full-screen search results with a search bar in the divided style.)*

> **Figure:** Docked layout in the divided style *(Picture: Docked search results with a search bar in the divided style.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Style | Contained | -- | Available |
|  | Divided | Available | Not recommended. Use contained. |
| Layout | Docked, full-screen | Available | Available |

### Tokens & specs

Use the table's menu to select a token set. The **search bar** set only contains tokens for the unfocused search bar. The **search view** set contains all other tokens when interacting with search, including all styles and layouts. [Learn more about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: Search - View (`md.comp.search-view`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color | `container.color` | `md.sys.color.surface-container-high` |
| Color | `contained.background.color` | `md.sys.color.surface-container-low` |
| Color | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Color | `header.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color | `header.input-text.color` | `md.sys.color.on-surface` |
| Color | `header.leading-icon.color` | `md.sys.color.on-surface` |
| Color | `header.trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Color | `divider.color` | `md.sys.color.outline` |
| Layout and Text / Contained (expressive) | `contained.leading-margin` | `md.sys.measurement.space150` = 12dp |
| Layout and Text / Common tokens | `full-screen.container.shape` | `md.sys.shape.corner.none` = 0dp |
| Layout and Text / Contained (expressive) | `contained.trailing-margin` | `md.sys.measurement.space150` = 12dp |
| Layout and Text / Common tokens | `header.supporting-text.type` | `md.comp.search-view.header.supporting-text.font` = 16/24 400 tracking 0.5 |
| Layout and Text / Contained (expressive) | `contained.docked.bar-results.gap` | `md.sys.measurement.space25` = 2dp |
| Layout and Text / Common tokens | `header.supporting-text.font` | `md.sys.typescale.body-large.font` |
| Layout and Text / Contained (expressive) | `contained.docked.results.shape` | `md.sys.shape.corner.medium` = 12dp |
| Layout and Text / Common tokens | `header.supporting-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Layout and Text / Contained (expressive) | `contained.docked.bar.shape` | `md.sys.shape.corner.full` = full |
| Layout and Text / Common tokens | `header.supporting-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Layout and Text / Contained (expressive) | `contained.full-screen.bar.container.height` | 56dp |
| Layout and Text / Common tokens | `header.supporting-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Layout and Text / Contained (expressive) | `contained.icon-label.gap` | `md.sys.measurement.space50` = 4dp |
| Layout and Text / Common tokens | `header.supporting-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Layout and Text / Common tokens | `header.input-text.type` | `md.comp.search-view.header.input-text.font` = 16/24 400 tracking 0.5 |
| Layout and Text / Common tokens | `header.input-text.font` | `md.sys.typescale.body-large.font` |
| Layout and Text / Common tokens | `header.input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Layout and Text / Common tokens | `header.input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Layout and Text / Common tokens | `header.input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Layout and Text / Common tokens | `header.input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Layout and Text / Divided (baseline) | `docked.container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Layout and Text / Divided (baseline) | `full-screen.header.container.height` | 72dp |
| Layout and Text / Divided (baseline) | `docked.header.container.height` | 56dp |
| Layout and Text / Divided (baseline) | `leading-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Divided (baseline) | `trailing-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Divided (baseline) | `leading-icon.leading-icon-label-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Divided (baseline) | `trailing-icon.label-trailing-icon-space` | `md.sys.measurement.space200` = 16dp |

*1 deprecated token left out.*

#### Tokens: Search - Bar (`md.comp.search-bar`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color / Hovered | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Color / Enabled | `container.color` | `md.sys.color.surface-container-high` |
| Color / Hovered | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Color / Enabled | `container.elevation` | `md.sys.elevation.level3` = 6dp |
| Color / Hovered | `hover.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `leading-icon.color` | `md.sys.color.on-surface` |
| Color / Enabled | `trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Enabled | `input-text.color` | `md.sys.color.on-surface` |
| Color / Pressed | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Color / Pressed | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Color / Pressed | `pressed.supporting-text.color` | `md.sys.color.on-surface-variant` |
| Color / Focused | `focus.indicator.color` | `md.sys.color.secondary` |
| Color / Focused | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Color / Focused | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Layout and Text / Contained (expressive) | `contained.leading-margin` | `md.sys.measurement.space300` = 24dp |
| Layout and Text / Contained (expressive) | `contained.trailing-margin` | `md.sys.measurement.space300` = 24dp |
| Layout and Text / Common tokens | `container.height` | 56dp |
| Layout and Text / Contained (expressive) | `contained.motion.spring` | `md.sys.motion.spring.fast.spatial` |
| Layout and Text / Common tokens | `container.shape` | `md.sys.shape.corner.full` = full |
| Layout and Text / Contained (expressive) | `contained.leading-space` | `md.sys.measurement.space50` = 4dp |
| Layout and Text / Contained (expressive) | `contained.trailing-space` | `md.sys.measurement.space50` = 4dp |
| Layout and Text / Common tokens | `avatar.size` | 30dp |
| Layout and Text / Contained (expressive) | `contained.no-actions.leading-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Common tokens | `avatar.shape` | `md.sys.shape.corner.full` = full |
| Layout and Text / Contained (expressive) | `contained.no-actions.trailing-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Common tokens | `icon.size` | 24dp |
| Layout and Text / Common tokens | `supporting-text.type` | `md.comp.search-bar.supporting-text.font` = 16/24 400 tracking 0.5 |
| Layout and Text / Contained (expressive) | `contained.icon-label.gap` | `md.sys.measurement.space50` = 4dp |
| Layout and Text / Common tokens | `supporting-text.font` | `md.sys.typescale.body-large.font` |
| Layout and Text / Contained (expressive) | `contained.avatar.target-size` | 48dp |
| Layout and Text / Common tokens | `supporting-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Layout and Text / Contained (expressive) | `contained.trailing-actions.gap` | `md.sys.measurement.space0` = 0dp |
| Layout and Text / Common tokens | `supporting-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Layout and Text / Contained (expressive) | `contained.trailing-actions.leading-space` | `md.sys.measurement.space50` = 4dp |
| Layout and Text / Common tokens | `supporting-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Layout and Text / Contained (expressive) | `contained.trailing-actions.trailing-space` | `md.sys.measurement.space50` = 4dp |
| Layout and Text / Common tokens | `supporting-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Layout and Text / Common tokens | `input-text.type` | `md.comp.search-bar.input-text.font` = 16/24 400 tracking 0.5 |
| Layout and Text / Common tokens | `input-text.font` | `md.sys.typescale.body-large.font` |
| Layout and Text / Common tokens | `input-text.line-height` | `md.sys.typescale.body-large.line-height` = 24pt |
| Layout and Text / Common tokens | `input-text.size` | `md.sys.typescale.body-large.size` = 16pt |
| Layout and Text / Common tokens | `input-text.weight` | `md.sys.typescale.body-large.weight` = 400 |
| Layout and Text / Common tokens | `input-text.tracking` | `md.sys.typescale.body-large.tracking` = 0.5pt |
| Layout and Text / Baseline | `leading-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Baseline | `trailing-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Baseline | `leading-icon.leading-icon-label-space` | `md.sys.measurement.space200` = 16dp |
| Layout and Text / Baseline | `trailing-icon.label-trailing-icon-space` | `md.sys.measurement.space200` = 16dp |

*1 deprecated token left out.*

### Anatomy

Search includes a search bar and a container for suggestions and results. The container is empty by default. Use the list component to add content. In the divided (baseline) style, a divider separates the search bar and results.

> **Figure:** Search bar container; Leading icon; Supporting text; Trailing icon and avatar (optional); Input text; Container for search suggestions or results *(Picture: 6 elements of search.)*

#### Examples

1. With avatar
2. With one trailing icon button
3. With two trailing icon buttons
4. With trailing icon button and avatar

> **Figure:** 4 search bars with different trailing elements.

### Color

#### Full-screen layout

> **Figure:** Full-screen search color roles used in light and dark themes: Surface container low; On surface variant; On surface variant; Surface container high; On surface variant; On surface *(Picture: 6 full-screen search color roles in light and dark themes.)*

#### Docked layout

> **Figure:** Docked search color roles used in light and dark themes: Surface container high; On surface variant; On surface variant; Surface container high; On surface variant; On surface *(Picture: 6 docked search color roles in light and dark themes.)*

### States

States are visual representations used to communicate the status of a component or an interactive element. In [focused search](/m3/pages/search/guidelines#a9b2df31-8561-4326-82cd-41ed6532b765), individual elements maintain their own interaction states. [Learn more about interaction states](/m3/pages/interaction-states/overview)

#### Search bar

> **Figure:** Enabled; Hovered; Focused; Pressed (ripple) *(Picture: 4 search bar states in light and dark mode.)*

#### Search suggestions & results

Search includes a container for suggestions and results. The container is empty by default. Use the list component to add content.

> **Figure:** Enabled; Hovered; Focused; Pressed (ripple) *(Picture: 4 search result states in light and dark mode.)*

### Measurements

#### Search bar

> **Figure:** Unfocused search bar with leading and trailing icon measurements *(Picture: Search bar with leading and trailing icon size and padding measurements.)*

> **Figure:** Unfocused search bar with avatar measurements *(Picture: Search bar with trailing avatar size and padding measurements.)*

In M3 Expressive, the search bar expands when focused. The margins change from 24dp to 12dp.

> **Figure:** Unfocused search bar margin measurements *(Picture: Unfocused search bar margins of 24dp.)*

> **Figure:** Focused search bar margin measurements *(Picture: Focused search bar margins of 12dp.)*

| Element | Attribute | Value |
| --- | --- | --- |
| Container | Width | Min: 360dp, max: 720dp |
| Container | Height | 56dp |
| Container | Label alignment | Start-aligned |
| Container | Leading padding | Unfocused: 24dp, focused: 12dp |
| Container | Trailing padding | Unfocused: 24dp, focused: 12dp |
| Container | Leading icon and label padding (from tap target) | 4dp |
| Container | Label and trailing icon padding (from tap target) | 4dp |
| Avatar | Size | 30dp |

#### Focused search

##### Contained style

> **Figure:** Full-screen search padding and size measurements for contained style *(Picture: Full-screen layout size and padding measurements in contained style.)*

> **Figure:** Docked search padding and size measurements for contained style *(Picture: Docked layout size and padding measurements in contained style.)*

| Element | Attribute | Value |
| --- | --- | --- |
| Full-screen container | Width | Full width |
| Full-screen container | Height | Full height |
| Docked container | Width | Min: 360dp, max: 720dp |
| Docked container | Height | Min: 240dp, max: 2/3 of screen height |
| Search bar container | Height | 56dp |
| Search bar container | Label alignment | Start-aligned |
| Search bar container | Leading padding | 16dp |
| Search bar container | Trailing padding | 16dp |
| Search bar container | Leading icon and label padding (from tap target) | 4dp |
| Search bar container | Leading icon and label padding (from tap target) | 4dp |

##### Divided style

> **Figure:** Full-screen search padding and size measurements for divided style *(Picture: Full-screen layout size and padding measurements in divided style.)*

> **Figure:** Docked search padding and size measurements for divided style *(Picture: Docked layout size and padding measurements in divided style.)*

## Guidelines

> **Video:** When focused, a search bar can show a list of search suggestions. As text is entered, search results appear. *(Picture: A mobile UI search with hinted text “Search recipes”, “Mexican dishes” is entered, and a list of recipe results appear.)*

### Usage

Search helps people find information quickly.

Use search for products with many items to manage, such as files or messages.

> **Figure:** Search helps people find information in large inboxes like messages or emails *(Picture: Mobile UI shows a search bar at the top of a message inbox.)*

#### Different ways to search

The search entry point is dependent on a product’s needs, and should be easy to find:

- Search bar: Use to search contents in a specific view, like **Search your messages**
- Search app bar: Use this app bar variant when search is the primary, global function
- Search icon button: Use when search is a secondary action or not the main focus

> **Figure:** Add a **search bar** below a title to search specific content *(Picture: A mobile app with a search bar below the page title.)*

> **Figure:** For global search, use a persistent **search app bar**, integrated into an app bar *(Picture: A mobile app with a search app bar.)*

> **Figure:** Use a **search** **icon button** when search is a secondary action *(Picture: A mobile app with a magnifying glass icon on the leading side of the app bar.)*

#### Focused search

When a search entry point is selected, it opens focused search.

- Search suggestions can appear before text is entered
- Search results can show as someone is typing or after a search is executed
- Individual elements maintain their own interaction states when search is focused

[More on search states](/m3/pages/search/specs#65c58b10-4569-43d6-9c11-64a5b02f3099)

> **Figure:** When focused, a search bar expands to show search suggestions or results in a list *(Picture: Focused search with a list of suggestions on a mobile screen.)*

If search is the primary action, focused search can be a standalone destination reached from a navigation bar.

> **Figure:** Focused search can be a standalone destination, reached by selecting an item in a navigation bar *(Picture: Focused search on a mobile screen with a list of suggested contacts.)*

#### Search suggestions & results

Search suggestions and results both appear in a list component by default.

To help people find information quickly, consider adding variety and context, such as:

- Leading icons related to suggestions
- Category labels, like **Recent**, **Contacts**, or **Suggestions**
- Avatars or other high-priority items
- Filter chips to narrow down results

> **Figure:** Include high-priority items like avatars in search suggestions or results *(Picture: Search with suggestions organized in a column, ending with a row of 5 contact avatars with names.)*

#### Gaps

Use gaps to separate a list of suggestions or results into groups.

[More on using gaps in lists](/m3/pages/lists/guidelines#9e96fd72-5bf3-49df-9baf-e025dcca344d)

> **Figure:** To separate list items into distinct groups, use a gap *(Picture: A gap separates the location and calendar list items from people and pets avatars.)*

### Placement

A search bar is typically placed at the top of a screen to remain prominent and accessible. Its location depends on whether search is the primary focus of a product or a secondary action.

> **Figure:** A search bar can be the primary focus of a page *(Picture: Mobile UI with a search bar directly below a Settings headline.)*

> **Figure:** Search bars should usually be placed at the top of the content *(Picture: Mobile UI with a search bar centered at the top of the screen, above a row of Favorites avatars.)*

> **Figure:** Search can be a secondary action *(Picture: A photos app with a search icon.)*

#### Focused search layouts

When focused, search suggestions and results appear in a list below the search bar.

There are two layout options:

- **Docked** opens a list below the search bar, with a scrim covering main content
- **Full-screen** expands to fill the screen

[More on adaptive design](/m3/pages/search/guidelines#eb45ccc4-d1b5-4ea1-bee5-ea1c3d1c5436)

> **Figure:** Docked layout on a tablet *(Picture: Tablet UI shows a list of search results docked below the search bar.)*

> **Figure:** Full-screen layout on mobile *(Picture: Mobile UI shows a list of search results filling the screen.)*

### Anatomy

> **Figure:** Search bar container; Leading icon; Supporting text; Avatar or trailing icon (optional); Input text; Container for search suggestions or results *(Picture: 6 elements of search.)*

#### Search bar container

In the contained style, the search bar container remains the same shape in both the unfocused and focused states. Avoid changing the container behavior.

The container’s margins should be:

- Unfocused: 24dp
- Focused: 12dp

In the divided (baseline) style, a divider separates the search bar and results.

> **Figure:** Search bar containers have persistent, rounded corners *(Picture: Side-by-side comparison of a search container in unfocused and focused states.)*

##### Container color

Search bars use the **surface container high** color role. This role applies when the screen background is white or a tonal **surface** color, ensuring the container has clear contrast.

> **Figure:** Search bars use **surface container high** to provide clear contrast *(Picture: 2 mobile UIs show search bars on white and tonal backgrounds.)*

Avoid using a **surface container high** color on a **surface container** background. This can cause the search bar to blend in, making it difficult for people to find.

To ensure proper contrast, use surface container roles that are more than one step apart.

> **Caution:** Using a **surface container high** color on a **surface container** background reduces contrast and may affect accessibility *(Picture: A “surface container high” search bar on a “surface container” background.)*

#### Icons & icon buttons

##### Leading icons

The leading side of a search bar should include either:

- A navigational icon button, such as a menu or arrow
- A non-functional search icon

> **Figure:** A search bar can contain a non-functional search icon *(Picture: A search bar on a tablet screen contains a non-functional search icon and a trailing avatar.)*

##### Trailing icons

A search bar should have one or two trailing icons or icon buttons.

Trailing actions can include:

- Additional modes of searching like voice search
- A separate high-level action such as current location or profile
- An overflow menu
- A decorative search icon

> **Figure:** Use a maximum of two trailing icons *(Picture: A search bar with 2 trailing icon buttons: a microphone and an overflow menu.)*

> **Figure:** Combine an avatar with up to one other trailing icon button *(Picture: A search bar with a trailing microphone icon and avatar.)*

> **Figure:** Focused search can show an optional **clear** icon to remove input text *(Picture: Focused search with a trailing x icon to clear input text.)*

#### Text

##### Hinted search text

Provide a short description of the information people can search, like **Search replies** or **Search your messages**.

##### Input text

When a person starts typing, the hinted text is replaced with the input text.

> **Video:** Hinted search text is replaced when a search query is entered *(Picture: A search bar labeled “Search replies”. “Peanut is entered and “Quick results” appear.)*

### Adaptive design

The search bar position and alignment should scale with the layout, and stay close to the searchable content.

In most cases, a search bar should:

- Stay in its pane and scale in width accordingly
- Internal elements anchor to the left and right as the parent container scales

[More on applying layout](/m3/pages/layout-overview/)

> **Video:** Keep the search bar close to the content a person can search *(Picture: A search bar keeps its layout region and scales with different window sizes and layouts.)*

#### Focused search

When focused, search can switch between showing suggestions or results in a:

- **Docked layout**: Best for medium and expanded windows
- **Full-screen layout**: Default for compact breakpoints

[More on search layouts](/m3/pages/search/specs#fc12e839-f356-4f48-9bd5-0ed210565bfe)

> **Figure:** A docked layout on a large screen; A full-screen layout, the default for compact screens *(Picture: Search suggestions in docked and full screen layouts.)*

Search suggestions or results should swap from full-screen in compact windows to docked in larger breakpoints.

> **Video:** Search suggestions and results should adapt to fit different breakpoints *(Picture: Animation shows search suggestions adapting from full-screen on mobile to a docked layout as the window size increases.)*

### Behavior

#### Focused search

When a search bar is selected, search becomes focused and can:

- Show historical suggestions before typing
- Show suggestions or results as someone is typing
- Wait to show suggestions or results until a search is queried

The **back** icon releases focus, dismisses any suggestions or results, and returns the search bar to its original state.

> **Video:** When focused, a list of search suggestions can appear *(Picture: When a search bar is tapped, it becomes focused, and suggestions appear in a list.)*

> **Video:** Focus is released when the back icon is selected *(Picture: A person searches a photo app. The back icon returns the search bar to its original state.)*

#### Scroll

Depending on needs, a search bar can:

- Scroll away with content, then reappear when a person begins scrolling up
- Remain fixed at the top of the screen

> **Video:** A search bar can scroll up with content, then reappear when a person scrolls down *(Picture: Scrolling up hides the search bar. It reappears when scrolling down.)*

#### Search results

To execute a search, a person can:

- Type a query and press **Enter**
- Select a suggestion or result without querying a search

Search results appear in a list below the bar, and scroll beneath the bar.

For accessibility, focused search needs a clear status indicator that it’s searching content, like a search icon or **Results** label. [More on search accessibility](/m3/pages/search/accessibility/)

> **Figure:** Show search results in a compact, organized list, with an indicator like **Quick results** *(Picture: “Peanut” is the entered search query and the first suggestion in the list.)*

When search results are queried, the input text should remain visible, but not in focus.

> **Video:** Search suggestions and results display in a list, and the input text remains visible *(Picture: “Pla” is entered into the search bar, “Plants” is suggested and selected.)*

#### Predictive back

On Android, [predictive back](https://github.com/material-components/material-components-android/blob/master/docs/foundations/PredictiveBack.md) allows a person to swipe left or right on search.

- Search detaches from the screen edge to signal the full-screen layout will minimize
- The previous screen is revealed in a preview

[More predictive back design guidance](https://developer.android.com/guide/navigation/custom-back/predictive-back-gesture)

> **Video:** The search surface and content scale back in the direction of the gesture *(Picture: Swiping left on search causes the Android screen to scale left.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Navigate to and focus on a search bar
- View the hinted search text or persistent label
- Input text and complete a search
- Interact with a list of search suggestions and results
- Clear the input text

### Interaction & style

#### Autosuggest

When search suggestions and results appear, the screen reader must announce the change. This lets people know list items are available for selection.

> **Figure:** Autocomplete results should be announced by the screen reader *(Picture: Hinted search text and autocomplete results on a mobile screen.)*

### Initial focus

Initial focus lands on the first interactive element. This is often a leading icon button or text field. A leading icon button usually activates search directly or opens a navigation component.

> **Figure:** Initial focus can land on a leading icon *(Picture: Search bar with a focused leading icon.)*

> **Figure:** If there’s no leading icon, focus lands on the text field *(Picture: Search bar with no leading icon. The text field is focused.)*

### Keyboard navigation

| **Keys** | **Actions** |
| --- | --- |
| **Tab** or **Shift** + **Tab** | Navigate between interactive elements |
| **Space** or **Enter** | Activate the search text field for input |
| **Arrows** | Navigate between search result items |

### Labeling elements

The hinted search text should be used as the accessibility label describing the search bar.

The role for the input field should be:

- Android: **Text field**
- iOS: **Search field**

> **Figure:** The accessibility label should match the hinted search text *(Picture: Search bar with “Label: Search messages” and “Role: Text field”.)*

Leading and trailing icon buttons should be labeled according to their [accessibility guidance](/m3/pages/icon-buttons/accessibility).

> **Figure:** Use icon labels for icon buttons *(Picture: A search bar with accessibility labels for its leading icon button and trailing avatar.)*

Search suggestions and results use the list component. Screen readers automatically announce the results as a list.

For accessibility labels, follow the [list accessibility guidelines](/m3/pages/lists/accessibility).

> **Figure:** Search suggestions and results are created using lists *(Picture: A search bar on mobile, showing search results in a list.)*
