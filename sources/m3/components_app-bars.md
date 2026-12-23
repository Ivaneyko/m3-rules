# App bars

slug: app-bars  |  updated: 2026-07-24T06:22:00.032Z

## Overview

- Focus on describing the current page and provide 1–2 essential actions
- Displays labels and page navigation controls at the top of the page. (Use a toolbar to display page actions)
- Four variants: Search app bar, small, medium flexible, large flexible
- On scroll, apply a fill color to separate from body content
- Can animate on and off screen with another bar of controls, like a row of chips

> **Figure:** Search app bar; Small; Medium flexible; Large flexible *(Picture: 4 configurations of app bars stacked vertically to show differences.)*

### Availability & resources

### M3 Expressive update

**May 2025**

The new **search app bar** supports icons inside and outside the search bar, and centered text. It opens the [search view](/m3/pages/search/overview) component when selected.

The new **medium flexible** and **large flexible** app bars come with significant improvements, and should replace **medium** and **large** app bars, which are no longer recommended. The **small** app bar is updated with the same flexible improvements.

[More on M3 Expressive](https://m3.material.io/blog/building-with-m3-expressive)

Variants and naming:

- Renamed component from **top app bar** to **app bar**
- Added **search app bar**
- **Medium** and **large** app bars are no longer recommended
- Added **medium flexible** and **large flexible** app bars with:
  - Reduced overall height
  - Larger title text
  - Subtitle
  - Left- and center-aligned text options
  - Text wrapping
  - More flexible elements for imagery and filled buttons
- Added features to **small** app bar:
  - Subtitle
  - Center-aligned text option
  - More flexible elements for imagery and filled buttons

> **Figure:** Search app bar; Small; Medium flexible; Large flexible *(Picture: 4 total app bar configurations.)*

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- On scroll: No drop shadow, instead a color fill creates separation from content
- Typography: Larger default text
- Layout: Smaller default height

> **Figure:** M2: Elevation and a drop shadow raise the top app bar when content is present underneath *(Picture: M2 top app bar with elevation to separate it from main content.)*

> **Figure:** M3: On scroll, a color fill overlay separates the app bar from the content beneath *(Picture: M3 app bar with subtle color difference from main content.)*

## Specs

### Variants

> **Figure:** Search app bar; Small; Medium flexible; Large flexible *(Picture: 4 variants of app bars.)*

#### Baseline variants

The baseline M3 **medium** and **large** app bars are no longer recommended in M3 Expressive, and should be replaced with **medium flexible** and **large flexible** app bars, which are similar visually, but have multi-line support, a shorter height, and can contain a wide variety of elements, like images. [Jump to baseline app bar specs](/m3/pages/app-bars/specs#faec9baf-140f-41dc-8b88-2792e90d9d5d)

> **Figure:** Baseline variants Medium; Large *(Picture: 2 baseline app bar variants, medium and large.)*

| Variant | M3 | M3 Expressive |
| --- | --- | --- |
| Search app bar | -- | Available |
| Small | Available | Available |
| Center-aligned | Available | Merged into **small**. Use centered-text configuration. |
| Medium (baseline) | Available | Not recommended. Use **medium flexible** |
| Medium flexible | -- | Available |
| Large (baseline) | Available | Not recommended. Use **large flexible** |
| Large flexible | -- | Available |

### Configurations

#### Text alignment

> **Figure:** Text labels, including supporting text, can be aligned to the leading edge or centered *(Picture: 4 variants of app bars with different left and center aligned text headlines.)*

| Category | Configuration | M3 | M3 Expressive |
| --- | --- | --- | --- |
| Text alignment | Leading edge (default) | Available | Available |
| Text alignment | Centered | -- | Available |

### Tokens & specs

Select a token set to view in the table's menu. App bar token sets are organized into a common token set, and size-specific tokens. [Learn about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: App bar - Common (`md.comp.app-bar`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Color | `container.color` | `md.sys.color.surface` |
| Color | `search.container.color` | `md.sys.color.surface-container` |
| Color | `search.label.color` | `md.sys.color.on-surface-variant` |
| Color | `on-scroll.container.color` | `md.sys.color.surface-container` |
| Color | `search.on-scroll.container.color` | `md.sys.color.surface-container-highest` |
| Color | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Color | `on-scroll.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Color | `title.color` | `md.sys.color.on-surface` |
| Color | `subtitle.color` | `md.sys.color.on-surface-variant` |
| Color | `leading-icon.color` | `md.sys.color.on-surface` |
| Color | `trailing-icon.color` | `md.sys.color.on-surface-variant` |
| Spacing | `leading-space` | `md.sys.measurement.space50` = 4dp |
| Spacing | `trailing-space` | `md.sys.measurement.space50` = 4dp |
| Spacing | `icon-button-space` | `md.sys.measurement.space0` = 0dp |
| Spacing | `search.leading-space` | `md.sys.measurement.space100` = 8dp |
| Spacing | `search.trailing-space` | `md.sys.measurement.space100` = 8dp |
| Shape | `container.shape` | `md.sys.shape.corner.none` = 0dp |
| Size | `avatar.size` | 32dp |
| Size | `icon.size` | 24dp |

#### Tokens: App bar - Size - Small (`md.comp.app-bar.small`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 64dp |
|  | `title.font` | `md.sys.typescale.title-large` = 22/28 400 |
|  | `subtitle.font` | `md.sys.typescale.label-medium` = 12/16 500 tracking 0.5 |
|  | `search.container.height` | 56dp |
|  | `search.container.shape` | `md.sys.shape.corner.full` = full |
|  | `search.label-text.font` | `md.sys.typescale.body-large` = 16/24 400 tracking 0.5 |

*1 deprecated token left out.*

#### Tokens: App bar - Size - Medium Flexible (`md.comp.app-bar.medium-flexible`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 112dp |
|  | `with-subtitle.container.height` | 136dp |
|  | `title.font` | `md.sys.typescale.headline-medium` = 28/36 400 |
|  | `subtitle.font` | `md.sys.typescale.label-large` = 14/20 500 tracking 0.1 |

#### Tokens: App bar - Size - Large Flexible (`md.comp.app-bar.large-flexible`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 120dp |
|  | `with-subtitle.container.height` | 152dp |
|  | `title.font` | `md.sys.typescale.display-small` = 36/44 400 |
|  | `subtitle.font` | `md.sys.typescale.title-medium` = 16/24 500 tracking 0.15 |

#### Search component tokens & specs

The default search component tokens are used in the search app bar.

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

> **Figure:** Container; Leading button; Trailing elements; Headline; Subtitle *(Picture: 5 elements of the component.)*

App bars can be customized to include:

- An image or logo
- A subtitle
- A filled icon button

Avoid customizing the size of the heading and subtitle, or adding too many actions.

> **Figure:** The app bar can have different layouts depending on which elements are shown *(Picture: 3 app bars: 1 with a newspaper logo, 1 with a subtitle, and 1 with a filled icon button.)*

#### Search

The search app bar can include trailing actions inside and outside the search bar. When the search bar is selected, it should open the search view component.

> **Figure:** Container; Leading icon button; Hinted search text; Trailing icon or avatar; Search container *(Picture: 5 elements of the search app bar.)*

> **Figure:** A leading element and a trailing element outside search; A leading element, a trailing element inside search, and a trailing element outside search; A leading element and two trailing elements outside search *(Picture: 3 layouts of icons in the search app bar.)*

#### Image

An image can be placed in the app bar. In small app bars, this can replace the label text.

> **Figure:** Images can be added to app bars and can replace label text on small app bars *(Picture: Graphic replacing text headline content.)*

#### Filled trailing icon button

The app bar's trailing icon buttons can be replaced with a single, primary, or tonal filled icon button in default or wide sizes.

> **Figure:** The trailing icons can be configured to be a single filled icon button *(Picture: App bars configured with filled trailing icons.)*

#### Subtitle

> **Figure:** The medium flexible and large flexible app bars hug the text contents, so they are taller when a subtitle is visible Small; Small with subtitle; Medium flexible; Medium flexible with subtitle; Large flexible; Large flexible with subtitle *(Picture: App bars configured with subtitles below their headlines.)*

### Color

All app bars share the same color roles. On scroll, the container changes color to **surface container**.

> **Figure:** App bar color roles used for light and dark themes: Surface; On surface; On surface variant; On surface; On surface variant; Surface container (on scroll) *(Picture: 4 color roles of the leading edge app bar in light and dark scheme.)*

> **Figure:** Search app bar color roles used for light and dark themes: Surface; On surface variant; On surface variant; On surface variant; Surface container; Surface container; Surface container highest *(Picture: 4 color roles of the center-aligned app bar in light and dark scheme.)*

#### Scroll states

> **Figure:** The app bar changes color when flat or on scroll. The search bar can also change color on scroll. Flat; On scroll *(Picture: Color roles for app bars when flat and on scroll.)*

### Measurements

#### Search app bar

> **Figure:** Search app bar padding and size measurements *(Picture: Search app bar size and padding measurements.)*

#### Small app bar

> **Figure:** Small app bar padding and size measurements *(Picture: Small app bar size and padding measurements.)*

#### Medium flexible app bar

> **Figure:** Medium flexible app bar padding and size measurements *(Picture: Medium flexible app bar padding and size measurements.)*

#### Large flexible app bar

> **Figure:** Large flexible app bar padding and size measurements

### Baseline app bars

The **medium** and **large** app bars are no longer recommended in M3 Expressive. Use the **medium flexible** and **large flexible** app bars in their place.

> **Figure:** Medium and large app bars have the same elements: Container; Leading button; Trailing icons; Headline *(Picture: 4 elements of medium and large app bars.)*

#### Tokens & specs

Select a token set to view in the table's menu. Baseline app bar token sets are organized into medium, large, and older baseline token sets. [Learn about design tokens](/m3/pages/design-tokens/overview)

#### Tokens: App bar - Size - Medium (baseline) (`md.comp.app-bar.medium`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 112dp |
|  | `title.font` | `md.sys.typescale.headline-small` = 24/32 400 |

*2 deprecated tokens left out.*

#### Tokens: App bar - Size - Large (baseline) (`md.comp.app-bar.large`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
|  | `container.height` | 152dp |
|  | `title.font` | `md.sys.typescale.headline-medium` = 28/36 400 |

*2 deprecated tokens left out.*

#### Tokens: [Deprecated] Top app bar - Small (`md.comp.top-app-bar.small`)

*19 deprecated tokens left out.*

#### Tokens: [Deprecated] Top app bar - Medium (`md.comp.top-app-bar.medium`)

*16 deprecated tokens left out.*

#### Tokens: [Deprecated] Top app bar -  Large (`md.comp.top-app-bar.large`)

*16 deprecated tokens left out.*

#### Tokens: [Deprecated] Top app bar - Small, Center-aligned (`md.comp.top-app-bar.small.centered`)

*21 deprecated tokens left out.*

#### Color

> **Figure:** Medium top app bar color roles used for light and dark schemes: Surface; On surface; On surface; On surface variant *(Picture: 4 color roles of the medium top app bar in light and dark scheme.)*

#### Measurements

##### Medium app bar

> **Figure:** Medium app bar padding and size measurements *(Picture: Diagram of medium app bar padding and size measurements.)*

##### Large app bar

> **Figure:** Large app bar padding and size measurements *(Picture: Diagram of large app bar padding and size measurements.)*

## Guidelines

> **Figure:** App bars show information about the page, key actions, and navigation actions like **Back** or **Menu** *(Picture: 4 app bars with headlines and action icons.)*

### Usage

Use an app bar to provide content and actions related to the current page, such as page navigation actions, headlines, images, and 1–2 essential actions.

The information and actions in the app bar should be contextual and specific to a page, but can also include global product controls, such as search or notifications.

> **Figure:** App bars provide content and actions related to the current page *(Picture: App bar with navigation icon buttons and a 2-line title.)*

App bars should only have one action, two if necessary.

The primary action should alter or exit the entire page, like **Send**, **Save**, or **Edit**.

If the product has many actions, place those in a toolbar. Avoid placing an overflow menu in the app bar when possible.

> **Figure:** App bars can display one high visibility action to boost its prominence *(Picture: App bar with content below.)*

To boost visibility of a primary action, change the style of the icon button to filled or tonal, and consider using a wide icon button.

Avoid using multiple filled or tonal buttons.

> **Do:** Use a filled or tonal button for important actions *(Picture: App bar with 1 filled button.)*

> **Don't:** Don’t put multiple filled or tonal buttons in the app bar *(Picture: App bar with 2 filled buttons, side by side.)*

The four variants of app bars are:

1. **Search app bar** Use on home pages when search is key to the product.
2. **Small** Use in dense layouts or when a page is scrolled.
3. **Medium flexible** Use to display a larger headline. It can collapse into a small app bar on scroll.
4. **Large flexible** Use to emphasize the headline of the page.

> **Figure:** Search app bar; Small; Medium flexible; Large flexible *(Picture: The 4 app bar variants.)*

#### Baseline app bars

There are two baseline app bars that are no longer recommended:

1. **Medium** Replace with medium flexible.
2. **Large** Replace with large flexible.

> **Figure:** Medium; Large *(Picture: 2 baseline app bars.)*

### Search app bar

Use a search app bar to provide an emphasized entry-point to open the search view.

> **Figure:** Search app bars have a search field instead of heading text *(Picture: A search bar within an app bar.)*

Search bars should always include the word **Search**. They can use various capitalization styles depending on the product.

1. **Search**
2. Searching a specific area Example: **Search inbox**
3. Search [Product] Example: **Search Photos**

> **Figure:** Use proper capitalization depending on what’s being searched *(Picture: 3 examples of search text in an app bar.)*

#### Buttons in search app bar

In addition to a trailing avatar, search app bars can have up to two trailing icons on mobile.

Trailing icons can be placed inside or outside the search bar.

> **Figure:** Put the most used actions on the left and least used on the right *(Picture: 2 icons placed in the search bar.)*

The leading element of a search app bar can be used for a product’s logo to brand the app’s overall experience.

This logo can be purely cosmetic, or can trigger an action like returning to the home screen or refreshing it.

Avoid using a logo to open an expanded navigation rail.

> **Figure:** The leading element can be a product logo *(Picture: A search app bar with a logo, search bar, and avatar.)*

Don’t use more than two trailing icon buttons with an avatar.

If more actions are needed, place them in a toolbar instead.

> **Don't:** Don’t use three icons and an avatar in a search app bar *(Picture: 3 icons placed in a search app bar.)*

#### Large screens

The search app bar dynamically adapts to available width. There should be up to four trailing icons on larger screens.

> **Figure:** Increased horizontal space on larger screens allows for up to four trailing icons. *(Picture: 4 actions placed in a search app bar on a large screen.)*

#### Alternate color options

By default, search containers in app bars use the **surface container** color to distinguish it from the app background. If the background is darker, use a lighter container color on the search bar, like **surface bright**.

When choosing alternate colors, make sure the search text and container have at least 3:1 contrast for readability.

> **Figure:** Search app bars can use different colors, like **surface bright**, for improved contrast with surrounding elements *(Picture: App bar with a light search container color.)*

### Anatomy

> **Figure:** Container; Headline; Trailing icons; Subtitle; Leading button *(Picture: Diagram of app bar layout.)*

#### Container

The app bar container holds all information and actions at the top of a screen, including navigation icons, headlines, and buttons.

Avoid changing the position or shape of the container.

> **Do:** Use straight corners for app bars *(Picture: App bar with square corners.)*

> **Don't:** Don’t use curved shapes. This implies that the container can expand upon interaction. *(Picture: App bar with curved corners.)*

Always use the default height of the app bar, and make it span the full width of the window.

> **Do:** Default heights were chosen to ensure readability of on-screen elements *(Picture: App bar at default height.)*

> **Don't:** Don't make an app bar shorter than its default height *(Picture: App bar with reduced height.)*

#### Adding logos

Image logos can be used in app bars to bolster brand identity or visual appeal.

The image should be high quality and pertinent, and shouldn’t disrupt the app bar's functionality.

> **Figure:** Image logos can replace all text in small app bars, and appear above the text in other app bars *(Picture: A logo added to an app bar.)*

#### Leading button

The leading button should be used for navigating the product.

It typically is one of the following:

- A menu icon, which opens a modal expanded navigation rail
- A back arrow, which returns to the previous screen

> **Figure:** Leading **Back** button *(Picture: Leading navigation icon aligned on left of app bar)*

#### Headline

The headline can describe:

- The current page
- The current section
- The product

Headline text should be brief enough to easily fit in the app bar.

In medium flexible and large flexible app bars, the headline can wrap to a second line.

Don’t truncate the headline text.

> **Do:** If headline text is long, use a medium flexible or large flexible app bar and wrap the headline to two lines maximum *(Picture: App bar headline text set in 2 lines.)*

> **Don't:** Don’t wrap text in a small app bar *(Picture: Small app bar headline text wrapped on 2 lines.)*

Headlines can be aligned to the leading edge or centered.

The headline’s typography size and style change depending on the app bar variant.

> **Figure:** Headline typography style for each app bar Search: Body large; Small: Title large; Medium flexible: Headline medium; Large flexible: Display small *(Picture: Search, small, medium and large flexible app bars with headline styles.)*

#### Subtitle

Subtitles can add additional context to a page.

These can be leading-aligned or center-aligned with the headline text.

> **Figure:** Subtitle typography style for each app bar: Small: Label medium; Medium flexible: Label large; Large flexible: Title medium *(Picture: Small to large flexible app bars with headline and subtitle styles.)*

#### Trailing icon buttons

Up to two icon buttons can be placed after the headline, aligned to the trailing edge of the app bar. Place most-used actions closest to the leading edge.

Avoid using these buttons to open a menu with more actions. If more actions are needed, place them in a toolbar instead.

If changing the icon button color style to filled or tonal, only use one icon button.

> **Figure:** Put the most used actions on the left and least used on the right *(Picture: 2 icons placed to right of headline, from most to least used.)*

Use filled icons when possible for the best visibility. Outlined icons can also be used, particularly for unselected toggle buttons.

> **Do:** Use filled icons for clear, visible actions *(Picture: App bar with 2 filled icons, “save” and “download.”)*

> **Caution:** Outlined icons can be used as needed, or when using toggle buttons *(Picture: App bar with 2 outlined icons, “save” and “download.”)*

### Adaptive design

Adaptive design allows an interface to respond or change based on context, such as the user, device, and usage. [More on adaptive design](/m3/pages/layout-overview/adaptive-design)

#### Resizing

The width of the app bar container responds to the view or device width.

It should always span 100% of the window width.

> **Video:** The app bar’s container responds to always fill the window width *(Picture: App bar resizing to wider view.)*

Resizing may cause actions at the trailing edge of the app bar to collapse into an overflow menu at smaller breakpoints.

These actions become visible again at larger sizes.

> **Video:** Actions at the trailing edge collapse into an overflow menu *(Picture: Trailing icons in app bar collapse into overflow when screen size shrinks.)*

The search container of the search app bar should fill 100% of the space between leading and trailing app bar elements until it reaches 312dp. Then, it should only grow further to fill 50% of that space.

> **Video:** The search field adapts to the amount of space between other elements in the app bar *(Picture: Search app bar resizing to wider view.)*

#### Presentation

The app bar automatically supports right-to-left (RTL) languages by aligning the layout of elements to the leading and trailing edges of the container.

This means that in RTL languages, the layout of the app bar is mirrored.

> **Figure:** The app bar’s layout is mirrored for right-to-left (RTL) languages *(Picture: App bar in RTL with Hebrew text.)*

### Behavior

#### Scrolling

App bars should initially be the same color as the background, then fill with a contrasting color on scroll to provide visual separation from the background.

The app bar can remain on a page at all times, or can hide and reappear when scrolling.

> **Video:** Upon scrolling, an app bar container fills with contrasting color to create a visual separation *(Picture: Scrolling app bar container fills with contrasting color.)*

To focus more on body content, consider setting the app bar container to be transparent on scroll. This allows the buttons to float above the content.

Make sure icon buttons have a container fill.

Consider using narrow-width icon buttons for actions, like **Back**, to reduce the amount of space they take up.

> **Video:** Upon scrolling, an app bar container remains transparent and actions inside become filled icon buttons *(Picture: Medium flexible app bar compresses to transform into transparent small app bar.)*

Selecting the search bar should open the search view component.

> **Video:** When selected, a search app bar opens a search view *(Picture: A search app bar opening the search view component when selected.)*

When scrolled, **medium flexible** and **large flexible** app bars can transform into **small** app bars. They should remain small until the page is scrolled back to the top. Don’t transform app bars into a **search app bar**.

> **Video:** The app bar can hide when scrolling up and reveal when scrolling down *(Picture: Scrolling top app bar compressing to scroll upwards or downward.)*

> **Video:** Medium and large flexible app bars can use the compress effect to transform into small app bars when scrolled *(Picture: Medium app bar compresses to transform into Compact top app bar.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Understand what page they’re currently visiting
- Take actions or navigate to a new page destination
- Maintain access to app bar actions when the content is scrolled

### Interaction & style

#### Touch

When tapping on an icon button, a touch ripple appears, indicating interaction feedback.

> **Video:** Touch: Tap *(Picture: An animation of the user tapping on an action item and the ripple effect being shown.)*

#### Cursor

When hovered, the hover state provides a visual cue to the user that the element is interactive.

When clicked (in both active and inactive states), a ripple appears to indicate feedback.

> **Video:** Cursor: Hover, Click *(Picture: A mouse hovering over a button in the app bar, then clicking.)*

#### Keyboard or switch

When navigating to an interactive element, a focus indicator appears to show that action can be taken.

When the element is selected, an action is then performed.

> **Video:** Interactive elements should have focus rings *(Picture: An example of how to navigate the app bar using a keyboard.)*

#### Initial focus

Focus should initially land on the leading button, since it’s the first interactive element of the app bar.

> **Figure:** Use **Tabs** to navigate through interactive items *(Picture: The tab button is used to navigate from the first button to the second button in the app bar.)*

> **Figure:** Use **Space** or **Enter** to activate actions *(Picture: The space or enter button activates the second action.)*

### Color

On search app bars, use the default color roles when possible.

- Search container: **surface container**
- Search label: **on surface variant**

On darker backgrounds, search bar containers can use the **surface bright** role to maintain strong visual contrast.

If mapping to other color roles, make sure the text and container have 3:1 contrast to ensure readability.

> **Do:** Make sure search bars and their labels have at least 3:1 contrast. Use the default colors when possible. *(Picture: A search app bar with default dark text on a light container background.)*

> **Don't:** Avoid using custom color roles for the search bar container and search label text. If custom roles are necessary, make sure they have contrast of at least 3:1. *(Picture: A search app bar with custom light text on a light container background.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| Tab | Move focus to the next interactive element |
| Space or Enter | Activate the focused element |

### Labeling elements

The accessibility label for a title should be the same as the content within the title. If needed, add additional context to the accessibility label to ensure users understand what page they’re on or what content is being shown.

Screen readers will read the UI text followed by the component’s role.

> **Figure:** An app bar’s accessibility label can incorporate its UI text as well as additional context *(Picture: The headline has accessibility role “Title”.)*

Label icon buttons according to their [accessibility guidelines](/m3/pages/icon-buttons/accessibility).

> **Figure:** An icon button should be clearly labeled on the action it takes, like **View on map** *(Picture: The app bar icon button has the accessibility role “Button”.)*

## XR (extended reality only, not 2D or web; tab hidden on the site)

**Note:** This is a rapidly changing space. Guidelines are primarily intended for designers at this time. Find what’s implemented in code in the [design kit](https://www.figma.com/community/file/1035203688168086460).

Extended reality (XR) interfaces have special design requirements, like showing apps in 3D space. Material has an XR-specific app bar with custom specs and guidance. See [XR developer documentation](https://developer.android.com/design/ui/xr/guides/foundations) for more details.

### Types & configurations

There is one app bar orbiter. It closely aligns with the small app bar. It can be configured to be center-aligned or left-aligned.

> **Figure:** Center-aligned app bar; Left-aligned app bar *(Picture: Center and left-aligned app bar orbiters.)*

### Anatomy

> **Figure:** Container; Headline; Trailing icons; Leading icon *(Picture: Diagrams of app bar orbiters identifying 4 internal elements.)*

### Color & elevation

XR uses color to communicate the elevation of UI elements and orbiters. With [spatial elevation](https://developer.android.com/design/ui/xr/guides/spatial-ui#spatial-elevation), the app bar displays above the spatial panel on the Z-axis. Elevated app bars can use any of these color options:

> **Figure:** Surface container; Surface container high; Surface container highest *(Picture: 3 versions of app bar elevation color strategy.)*

### Measurements

> **Figure:** Measurements and padding for app bar orbiters *(Picture: Diagrams with measurements and padding for app bar orbiters.)*

### Usage

An app bar can appear in an orbiter for a more immersive experience. Currently, this spatial capability is only available in full space. In home space, use a regular app bar on the same plane as the body content to mimic a 2D experience.

> **Video:** An app bar’s behavior and placement changes from a 2D to a 3D experience *(Picture: Animation showing an app bar changing from 2D to 3D.)*

### Behavior

#### Global context

When placed in global context, the orbiter is centered at the top of the app it controls.

It stays anchored to the app during layout or content changes.

This ensures navigation elements are always easy to find and use.

> **Video:** Global app bar orbiters should be centered and anchored to the top of the app *(Picture: An app bar orbiter placed in global context.)*

#### Local context

When placed in local context, the orbiter is centered at the top of the spatial panel it controls.

It repositions in response to layout or content changes.

> **Caution:** Local app bar orbiters should be centered and anchored to the top of the panel. However, this is less common, so make sure that it contains actions that only affect its anchored panel. *(Picture: An app bar orbiter placed in local context.)*

#### Additional app bars

In most cases, apps should only have one app bar orbiter, placed in global context.

> **Caution:** Limit the use of multiple app bars to rare cases when additional spatialization improves usability *(Picture: An app switches between 1 and 2 app bar orbiters.)*

### Placement

#### Offset and inset positioning

> **Do:** Include a 20dp margin. This visually separates the app bar orbiter from the spatial panel, and prevents content obstruction. *(Picture: App bar orbiter with offset positioning.)*

> **Don't:** Don’t overlap the app bar orbiter and spatial panel *(Picture: App bar orbiter with inset positioning.)*

#### Horizontal alignment

> **Do:** Always align the app bar orbiter within the bounds of nearby spatial panels *(Picture: An app bar orbiter placed within the bounds of its spatial panel.)*

> **Don't:** The app bar orbiter shouldn’t exceed the width of adjacent spatial panels *(Picture: An app bar orbiter that extends beyond the width of its spatial panel.)*

#### Spatial panel alignment

By default, app bar orbiters are center-aligned to the spatial panel. Their width and placement can be adjusted to accommodate specific user needs, such as improved ergonomics or right-to-left (RTL) languages.

> **Video:** App bar orbiters can align to the center, left, or right of the spatial panel *(Picture: App bar orbiter alignment options in relation to spatial panels: left, center, and right-aligned.)*

#### Width boundaries

An app bar orbiter’s width should adjust to stay in a person’s [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place).

This makes crucial navigation elements easy to find.

> **Do:** Adjust the width of the app bar orbiter to fit in a person’s field of view *(Picture: An app bar orbiter with a width that fits in a person’s field of view.)*

It’s not recommended to increase the width of an app bar orbiter beyond a person’s natural [field of view](https://developer.android.com/design/ui/xr/guides/spatial-ui#where-place).

This creates a visual imbalance and makes it difficult to find navigation elements.

> **Don't:** Avoid expanding the app bar orbiter beyond the adjacent panel’s width and a person’s field of view *(Picture: An app bar orbiter that exceeds the panel’s width and a person’s field of view.)*

#### Adaptable width

When placed in a local context, an app bar orbiter can expand to the width of its adjacent spatial panel.

Be sure the orbiter stays in a person’s field of view, and test for usability.

> **Caution:** Use caution before expanding the app bar’s width to match its spatial panel. The orbiter may not fit in a person’s primary field of view. *(Picture: 2 app bar orbiters with the same width as their adjacent spatial panels.)*

### Accessibility considerations

[XR accessibility](https://developer.android.com/design/ui/xr/guides/get-started#make-app) guidelines are still evolving. XR app bars should follow applicable Material [app bar accessibility standards](/m3/pages/app-bars/accessibility).
