# Carousel

slug: carousel  |  updated: 2026-11-23T18:36:53.462Z

## Overview

- Contain visual items like images or video, along with optional label text
- Six layouts: Multi-browse, uncontained, uncontained multi-aspect ratio, hero, center-aligned hero and full-screen
- Layouts can be start-aligned or center-aligned
- Item visuals have a parallax effect when scrolled
- Items change size as they move through the carousel

> **Video:** Carousels can show items of various sizes *(Picture: A carousel being scrolled horizontally. Each carousel item changes shape as it scrolls.)*

### Availability & resources

### Updates

**November 2025**

New carousel layout:

- Uncontained multi-aspect ratio

**2023**

Additional layouts and configurations:

- Uncontained
- Full-screen
- Centered carousels
- Hero carousel layout
- Multi-browse layout

> **Figure:** New carousel layout: uncontained multi-aspect ratio *(Picture: Items of different widths in an uncontained multi-aspect ratio layout.)*

### Differences from M2

This component is new in Material 3.

- **Shape**: Dynamic carousel items change shape when scrolled
- **Motion**: Carousel items move at a different speed than their content, creating a parallax effect
- **Interaction**: When scrolled, carousel items snap into place to maintain the same layout. Hero carousels swipe through one item at a time. Multi-browse carousels scroll through many items at once.

> **Figure:** Hero carousels scroll through one large item at a time *(Picture: Carousel in a contained layout with a large item and a small item.)*

### Research

The Material Research Team conducted two studies (quantitative and qualitative) with over 200 participants to understand their perspectives of five different carousel designs. The studies measured their understanding of how to interact with each carousel, their expectations of the number of items in each design, and how they expected carousels to be used.

**Summary of findings:**

- Participants thought carousels were a good way to explore many different kinds of content
- A previewed or squished item strongly indicated that there was more content to swipe through
- Participants expected around 10 items in a carousel that scrolled multiple items at once
- While some contexts were considered better for some carousel designs, all designs were considered similarly usable

## Specs

> **Figure:** Container; Large carousel item; Medium carousel item; Small carousel item *(Picture: 4 elements of a carousel.)*

### Tokens & specs

Browse the component elements, attributes, tokens, and their values.

#### Tokens: Carousel item (`md.comp.carousel-item`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Outline | `with-outline.outline.color` | `md.sys.color.outline` |
| Enabled / Outline | `with-outline.outline.width` | 1dp |
| Enabled / Container | `container.color` | `md.sys.color.surface` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.extra-large` = 28dp |
| Hover / Container | `hover.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Hover / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hover / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hover / Outline | `with-outline.hover.outline.color` | `md.sys.color.outline` |
| Focus / Outline | `with-outline.focus.outline.color` | `md.sys.color.on-surface` |
| Focus / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focus / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focus / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focus / Container | `focus.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focus / State layer | `focus.state-layer.color` | `md.sys.color.on-surface` |
| Focus / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Outline | `with-outline.pressed.outline.color` | `md.sys.color.outline` |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Disabled / Container | `disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled / Container | `disabled.container.opacity` | 0.38 |
| Disabled / Container | `disabled.container.color` | `md.sys.color.surface` |
| Disabled / Outline | `with-outline.disabled.outline.opacity` | 0.12 |
| Disabled / Outline | `with-outline.disabled.outline.color` | `md.sys.color.outline` |

*1 deprecated token left out.*

### Color

> **Figure:** Carousel color roles used for light and dark schemes: Container; Surface *(Picture: 2 color roles of a carousel.)*

### States

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states/overview)

> **Figure:** Enabled; Hovered; Focused; Pressed; Disabled *(Picture: 5 states of a carousel in light and dark schemes.)*

### Carousel item dynamic widths

All kinds of carousel items dynamically adapt to the width of the container.

Large items have a customizable maximum width that's used to optimally fit carousel items into the available space.

Small carousel items have a minimum width of 40dp and a maximum width of 56dp.

Items change size as they move through the carousel layout.

> **Figure:** Small carousel items have a minimum and maximum width *(Picture: Measurements for a small carousel item.)*

### Multi-browse

The multi-browse layout shows at least one large, medium, and small carousel item.

> **Figure:** Container; Large carousel item; Medium carousel item; Small carousel item *(Picture: 4 elements of a multi-browse carousel layout.)*

#### Measurements

> **Figure:** Multi-browse carousels have padding on both sides of the container *(Picture: Measurements of a multi-browse carousel layout.)*

| Attribute | Value |
| --- | --- |
| Alignment | Vertically centered |
| Leading/trailing padding | 16dp |
| Top/bottom padding | 8dp |
| Padding between elements | 8dp |
| Large item width | Dynamic, or user-set |
| Medium item width | Dynamic |
| Small item width | 40–56dp, dynamic |
| Item corner radius | 28dp |

### Uncontained

The uncontained layout shows items that scroll to the edge of the container.

> **Figure:** Container; Large carousel item *(Picture: 4 elements of an uncontained carousel layout.)*

#### Measurements

> **Figure:** Uncontained carousel items bleed over the padding on each side when scrolling *(Picture: Measurements of an uncontained carousel layout.)*

| Attribute | Value |
| --- | --- |
| Alignment | Vertically centered |
| Leading padding | 16dp |
| Top/bottom padding | 8dp |
| Padding between elements | 8dp |
| Item corner radius | 28dp |

### Uncontained mutli-aspect ratio

The uncontained multi-aspect ratio layout shows carousel items of various widths.

> **Figure:** Container; Carousel item (16:9); Carousel item (9:16); Carousel item (1:1); Carousel item (3:4) *(Picture: 4 elements of an uncontained carousel layout)*

#### Measurements

> **Figure:** Uncontained multi-aspect ratio carousels only have leading padding, with 8dp of padding between items.

| Attribute | Value |
| --- | --- |
| Alignment | Vertically centered |
| Leading padding | 16dp |
| Top/bottom padding | 8dp |
| Padding between elements | 8dp |
| Item corner radius | 28dp |

### Hero

The hero layout shows at least one large item and one small item.

> **Figure:** Container; Large carousel item; Small carousel item *(Picture: 3 elements of a hero carousel layout.)*

#### Measurements

> **Figure:** Hero carousels have padding on both sides of the container *(Picture: Measurements of a hero carousel layout.)*

| Attribute | Value |
| --- | --- |
| Alignment | Vertically centered |
| Leading/Trailing padding | 16dp |
| Top/bottom padding | 8dp |
| Padding between elements | 8dp |
| Large item width | Dynamic |
| Small item width | 40-56dp, dynamic |
| Item corner radius | 28dp |

### Center-aligned hero

The center-aligned hero layout shows at least one large item and two small items.

> **Figure:** Container; Large carousel item; Small carousel item *(Picture: 3 elements of a center-aligned hero carousel layout.)*

#### Measurements

> **Figure:** Center-aligned hero carousels have padding on both sides of the container *(Picture: Measurements of a center-aligned hero carousel layout.)*

| Attribute | Value |
| --- | --- |
| Alignment | Vertically centered |
| Leading/Trailing padding | 16dp |
| Top/bottom padding | 8dp |
| Padding between elements | 8dp |
| Large item width | Dynamic |
| Small item width | 40-56dp, dynamic |
| Item corner radius | 28dp |

### Full-screen

The full-screen layout shows one edge-to-edge large item.

> **Figure:** Container; Large carousel item *(Picture: 2 elements of a full-screen carousel layout.)*

#### Measurements

> **Figure:** Full-screen carousels fill the window edge-to-edge *(Picture: Measurements of a full-screen carousel layout.)*

| Attribute | Value |
| --- | --- |
| Alignment | Centered |
| Leading/Trailing padding | 0dp |
| Top/bottom padding | 0dp |
| Padding between elements | 16dp |

## Guidelines

> **Figure:** Carousel items adapt dynamically based on breakpoint *(Picture: Carousel items adapting dynamically to device size by shrinking and reducing in number.)*

### Usage

Carousels display a scrollable list of items. Carousel items emphasize visuals, but can also contain brief text that adapts to the item size.

There are four carousel layouts:

- Multi-browse
- Uncontained
- Hero
- Full-screen

All of these layouts can be centered, though center-aligned hero is the most common centered carousel.

Carousels can scroll in two ways:

- **Default**: Standard scrolling. Recommended for uncontained layouts.
- **Snap-scrolling**: Scrolled items snap to the carousel's layout. Recommended for multi-browse, hero, and full-screen layouts

> **Figure:** A carousel can contain different sized items *(Picture: Contained carousel with a large, medium, and small item. Text is hidden on the small item.)*

Choose the best carousel layout for your product. Some layouts are more visual-focused, while others are more customizable.

| Layout | Best used for |
| --- | --- |
| [Multi-browse](/m3/pages/carousel/guidelines#d95cefa4-53df-45e2-bbb2-3aeeecbe9639) | Browsing many visual items at once (like photos), dynamic designs |
| [Uncontained](/m3/pages/carousel/guidelines#96c5c157-fe5b-4ee3-a9b4-72bf8efab7e9) | Highly-customized or text-heavy carousels, stacked imaged and text, traditional carousel behavior |
| [Hero](/m3/pages/carousel/guidelines#5991f961-79aa-4955-b86e-3e15432108e6) | Spotlighting very large visual items (like a movie or featured app) |
| [Center-aligned hero](/m3/pages/carousel/guidelines#a9f8dcde-e5c5-464f-b488-d9ded9ae4a4a) | Centered, large visual items |
| [Full-screen](/m3/pages/carousel/guidelines#ae0f1566-a956-4c4b-b153-d50ee20c32e7) | Vertically-scrolling video or image feeds, immersive experiences |

Carousel items must be fully visible on-screen (except for the uncontained layout). When scrolled, items automatically change size and snap into place to maintain the same layout.

> **Do:** Set the large carousel item size to ensure the images and text are easy to read and recognize *(Picture: Multi-browse carousel with all images and text easily legible.)*

> **Don't:** Avoid setting carousel items so small that the image isn't recognizable *(Picture: Multi-browse carousel with a very thin small item, making the image unrecognizable.)*

#### Accessibility requirements on scrolling pages

On vertically-scrolling pages, carousels require an accessible way to view all the items without horizontally scrolling. (This requirement doesn't apply to full-screen carousels.)

Material recommends adding a **Show all** button below the carousel, which opens a dedicated vertically-scrolling page of all carousel items.

If the carousel has a header, you can use an arrow icon button instead.

View the [accessibility tab](/m3/pages/carousel/accessibility) for more details and alternate solutions.

> **Video:** Make sure users can scroll vertically through all carousel items *(Picture: Carousel on mobile has a "show all" button that opens a page with all carousel items.)*

#### Multi-browse

The multi-browse layout is best for browsing many items at once, like photos or event feeds. Snap-scrolling is recommended to ensure items are recognizable and consistently sized.

On larger screens, more large and medium items are visible in this layout.

Avoid using this layout if the carousel items need lots of text or have complicated imagery.

> **Video:** A multi-browse layout has different sized items within the carousel *(Picture: Swiping a multi-browse carousel with snap-scrolling. Items adjust size to fit the layout.)*

At compact breakpoints, only show up to three carousel items if they have text.

If you need to show more than three items, make sure the images and content are easy to understand and recognize.

> **Caution:** At compact breakpoints, only show more than three items if the items are easy to understand and recognize *(Picture: Carousel on a phone. 2 large, 1 medium, and 1 small item are fully visible but thin. The items don't have text.)*

#### Uncontained

The uncontained layout is most similar to a traditional carousel, where items are a single size and flow past the edge of the screen.

Both default scrolling and snap-scrolling work well with this layout.

Since items don't change size, this layout can be customized to show more text or other UI above or below each item without the text being masked or cropped.

> **Video:** Carousel items are all the same size in an uncontained layout *(Picture: Swiping an uncontained carousel with default scrolling. Items scroll to the edge and can stop anywhere.)*

#### Uncontained multi-aspect ratio

The uncontained multi-aspect ratio carousel has the same layout as the uncontained carousel but contains items of various sizes.

Item widths can range anywhere between 9:16 for min width size to 16:9 for max width.

Only use this carousel layout if the items have various widths.

> **Video:** Carousel items are of various sizes in an uncontained multi-aspect ratio layout *(Picture: Swiping an uncontained carousel with default scrolling. Items scroll to the edge and can stop anywhere.)*

#### Hero

The hero layout is best for spotlighting content that needs more attention, like movie, shows, or other media thumbnails. It highlights one large image to focus on, while providing a sneak peek of what’s next.

On larger screens, more large items are visible.

Use snap-scrolling so users can easily cycle through items one at a time.

> **Video:** A hero carousel at a compact breakpoint should show one large item and one small item *(Picture: Swiping a hero carousel with snap-scrolling. Items adjust size to fit the layout.)*

#### Center-aligned hero

When the hero layout is center-aligned, it adds an additional previewed item on the leading edge, making the large carousel item centered.

> **Video:** A centered hero carousel has two small carousel items, with a large item centered *(Picture: Swiping a center-aligned hero carousel with snap-scrolling. Items adjust size to fit the layout.)*

#### Full-screen

The full-screen layout is best used for immersive experiences like video articles, featured headlines, or items that are visually rich. It can contain text and other UI elements on top of the image.

This layout works best with content that is taller than it is wide, and scrolls vertically. It only works in portrait orientation in compact and medium breakpoints. Don't use this layout in landscape orientation.

Use snap-scrolling for full-screen layouts. Don't use default scrolling.

> **Video:** Full-screen carousels fill the entire content area of the screen *(Picture: Vertically swiping a full-screen carousel with snap-scrolling. Items fit edge-to-edge.)*

### Anatomy

> **Figure:** Multi-browse carousel (left) and hero carousel (right): Container; Large carousel item; Medium carousel item; Small carousel item *(Picture: 4 elements of a carousel.)*

#### Container

The carousel container holds all carousel items. The number of carousel items visible in the container can change based on the carousel layout and breakpoint.

> **Figure:** The carousel container is a rectangle. It can be used in many ways and stretched to any size. *(Picture: An empty rectangle representing a carousel container.)*

#### Carousel items

Carousel items hold content. A carousel item has no fixed width; it changes width depending on the breakpoint or its position in the carousel's layout. There are three dynamic widths an item can be: **large**, **medium**, and **small**.

> **Figure:** Large carousel item; Medium carousel item; Small carousel item *(Picture: 3 sizes of carousel items.)*

Large items have a max width that can be adjusted. This changes how all other large, medium, and small carousel items fit on screen. Large items must remain big enough to be easy to understand and recognize.

Medium items adjust width dynamically to the carousel size and available space.

Small items have a width range of 40–56dp.

> **Figure:** Large item; Small item *(Picture: 2 sizes of carousel items for hero layouts.)*

When the large item's max width is narrow enough, more items can be shown on screen at once. At compact breakpoints, this is only recommended for carousels with simple imagery.

> **Figure:** Large item; Medium item; Small item *(Picture: 3 sizes of carousel items for multi-browse layouts. 2 large items are visible.)*

#### Item text (optional)

Carousel items are primarily visual. Item text is optional and should be brief.

If your carousel items require a lot of text, consider using the **uncontained layout**, which can show more information, or use a series of cards instead.

> **Caution:** Avoid exceeding two lines of text in carousel items at compact breakpoints unless the background is simple, like a single color *(Picture: Contained carousel items with 5 lines of content: a title, a description, and a label.)*

Content within a carousel item can adapt dynamically based on the container and breakpoint.

Text should always be understandable at each size. Consider adapting the text to use brief labels on smaller carousel items.

> **Figure:** Large carousel item with the full title and label text; Medium carousel item hiding the title text; Small carousel item abbreviating the label text *(Picture: A carousel item at 3 different sizes to show how text changes at each size.)*

### Adaptive design

As the carousel container size increases, so do the number of carousel items visible at a time.

At compact breakpoints, carousels can comfortably show up to three carousel items at once.

At larger breakpoints, more carousel items are added and scale in size.

Full-screen carousels only ever show one item at once.

> **Figure:** Carousels can show more items at once on larger screens *(Picture: 8 carousel items visible at once on a tablet in landscape orientation.)*

### Behavior

#### Scrolling

Carousel items have a parallax effect when they're scrolled.

The **default** scrolling behavior doesn't snap items to a layout grid. They can stop anywhere in the container. Only use this for the uncontained layout.

The **snap-scrolling** behavior aligns carousel items to the layout grid after they're scrolled. Items snap to the grid when released. Use this for multi-browse, hero, and full-screen layouts.

> **Video:** Carousel items with snap-scrolling maintain the same layout when released *(Picture: Multi-browse carousel with snap-scrolling. Items slot into the layout once scrolled.)*

In full-screen layouts, make sure the carousel items snap to the edges of the carousel container. Avoid letting them scroll freely or stop halfway.

Full-screen layouts must use snap-scrolling.

> **Don't:** Avoid scrolling freely on full-screen carousels *(Picture: Full-screen carousel with items stopping halfway off screen once scrolled.)*

## Accessibility

### Use cases

Users should be able to do the following with assistive technology:

- Navigate to the carousel container
- Navigate between different carousel items
- Activate a carousel item
- Skip over the carousel items

### Requirements on scrolling pages

On vertically-scrolling pages, carousels require an accessible way to view all the items without horizontally scrolling. (This requirement doesn't apply to full-screen carousels.)

Material recommends adding a **Show all** button below the carousel, which opens a dedicated vertically-scrolling page of all carousel items.

> **Video:** Carousels without headers should use a **Show all** button to view all carousel items *(Picture: Carousel on mobile has a "show all" button that opens a page with all carousel items.)*

> **Figure:** The **Show all** button should have a padding of 4dp *(Picture: Measurements of a "show all" button added below a carousel.)*

If the carousel has a header, you can use an arrow icon button instead. Place the arrow icon directly next to the header or in the same row.

Make sure the header is also displayed on the page of all carousel items.

> **Video:** Carousels with headers should use an arrow to view all carousel items *(Picture: Carousels in a list on mobile with headers have an arrow icon that opens a page with all carousel items.)*

> **Figure:** Headers should align with the leading edge, and the arrow icon should have a size of 48dp *(Picture: Measurements of an arrow icon button added next to a carousel header.)*

Avoid customizing the accessibility solution when possible. However, if your product needs an alternative solution, consider adding a **Show all** button in nearby navigation, or add alternative control buttons close to the carousel.

Avoid adding UI elements, like arrows or other icons, within or beside the carousel.

> **Don't:** Avoid adding buttons into the carousel container or beside it. Place any buttons above or below the carousel. *(Picture: Arrow icons on the left and right of the carousel, reducing container width.)*

> **Don't:** Don't cover the carousel with buttons or other UI *(Picture: Arrow icons floating on top of the carousel edge, concealing items.)*

### Interaction & style

#### Touch

Tapping on a carousel item changes the shape slightly, and creates a touch ripple for interaction feedback.

> **Video:** Touch: Tap *(Picture: Carousel providing a ripple feedback when being tapped.)*

#### Cursor

The hover state provides a visual cue that the carousel item is interactive.

When the carousel item is clicked (in both active and inactive states), a ripple appears for interaction feedback.

> **Video:** Cursor: Hover, click *(Picture: Carousel changing state when hovered.)*

#### Initial focus

When navigating to a carousel using assistive technology, use **Tab** to place initial focus on the first carousel item. Then, use **Tab** or the arrow keys to navigate the carousel items.

Use the up and down arrow keys to leave the carousel and focus on the next element on the page, like the **Show all** button.

> **Do:** Set initial focus on the first carousel item, and use arrows to navigate items *(Picture: Diagram of how to navigate a carousel using assistive technology.)*

> **Don't:** Avoid focusing on the carousel container *(Picture: Diagram of how not to navigate a carousel using assistive technology.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** or **Arrows** | Moves to the previous or next carousel item |
| **Space** or **Enter** | Activates the focused carousel item |

### Labeling elements

The carousel container has the **container** role.

> **Figure:** The carousel container is labelled appropriately and has the **container** role *(Picture: Accessibility labels of a carousel.)*

Each carousel may have a different number of items, so the label reads out the total amount of items and the current item in focus.

> **Figure:** The carousel item label indicates the current item in focus and the total number of items *(Picture: Accessibility labels of a carousel item.)*

### Reduced motion

When reduced motion settings are turned on, the parallax effect should be removed and carousel items should no longer expand as they come into view. All items are the same size.

Make sure carousels with reduced motion reach the edges of the window to avoid clipping visuals.

> **Video:** Default carousel for multi-scroll; Carousel with reduced motion settings turned on *(Picture: Comparison of a multi-browse carousel with the reduced motion setting off and on.)*

For hero carousels with reduced motion, the small carousel item is only partially shown on screen.

> **Video:** Default carousel for single-scroll; Carousel with reduced motion settings turned on *(Picture: Comparison of a hero carousel with the reduced motion setting off and on.)*
