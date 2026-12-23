# Cards

slug: cards  |  updated: 2026-07-24T06:14:05.288Z

## Overview

- Use cards to contain related elements
- Three variants: elevated, filled, outlined
- Contents can include anything from images to headlines, supporting text, buttons, and lists
- Can also contain other components
- Cards have flexible layouts and dimensions based on their contents

> **Figure:** Elevated card; Filled card; Outlined card *(Picture: 3 variants of cards)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Elevation: Lower elevation and no shadow by default
- Variants: Three official card variants – elevated, filled, and outlined

> **Figure:** Cards have updated colors, elevation, and variants *(Picture: M3-style card)*

## Specs

### Tokens & specs

Select a component variant below to see its elements, attributes, tokens, and their values.

#### Tokens: Card - Elevated (`md.comp.elevated-card`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-low` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level1` = 1dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Icon | `icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `icon.size` | 24dp |
| Disabled / Container | `disabled.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Disabled / Container | `disabled.container.opacity` | 0.38 |
| Disabled / Container | `disabled.container.color` | `md.sys.color.surface` |
| Hovered / Container | `hover.container.elevation` | `md.sys.elevation.level2` = 3dp |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `focus.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level4` = 8dp |
| Dragged / State layer | `dragged.state-layer.color` | `md.sys.color.on-surface` |
| Dragged / State layer | `dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |

*1 deprecated token left out.*

#### Tokens: Card - Filled (`md.comp.filled-card`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface-container-highest` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled / Container | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Icon | `icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `icon.size` | 24dp |
| Disabled / Container | `disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled / Container | `disabled.container.opacity` | 0.38 |
| Disabled / Container | `disabled.container.color` | `md.sys.color.on-surface` |
| Hovered / Container | `hover.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Container | `focus.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Dragged / State layer | `dragged.state-layer.color` | `md.sys.color.on-surface` |
| Dragged / State layer | `dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |

*1 deprecated token left out.*

#### Tokens: Card - Outlined (`md.comp.outlined-card`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `container.color` | `md.sys.color.surface` |
| Enabled / Container | `container.elevation` | `md.sys.elevation.level0` = 0dp |
| Enabled / Container | `container.shape` | `md.sys.shape.corner.medium` = 12dp |
| Enabled / Outline | `container.shadow-color` | `md.sys.color.shadow` |
| Enabled / Outline | `outline.width` | 1dp |
| Enabled / Outline | `outline.color` | `md.sys.color.outline-variant` |
| Enabled / Icon | `icon.color` | `md.sys.color.primary` |
| Enabled / Icon | `icon.size` | 24dp |
| Disabled / Container | `disabled.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Disabled / Outline | `disabled.outline.color` | `md.sys.color.outline` |
| Disabled / Outline | `disabled.outline.opacity` | 0.12 |
| Hovered / Container | `hover.container.elevation` | `md.sys.elevation.level1` = 1dp |
| Hovered / State layer | `hover.state-layer.color` | `md.sys.color.on-surface` |
| Hovered / State layer | `hover.state-layer.opacity` | `md.sys.state.hover.state-layer-opacity` = 0.08 |
| Hovered / Outline | `hover.outline.color` | `md.sys.color.outline-variant` |
| Focused / Focus indicator | `focus.indicator.thickness` | `md.sys.state.focus-indicator.thickness` = 3dp |
| Focused / Focus indicator | `focus.indicator.outline.offset` | `md.sys.state.focus-indicator.outer-offset` = 2dp |
| Focused / Focus indicator | `focus.indicator.color` | `md.sys.color.secondary` |
| Focused / Container | `focus.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Focused / State layer | `focus.state-layer.color` | `md.sys.color.on-surface` |
| Focused / State layer | `focus.state-layer.opacity` | `md.sys.state.focus.state-layer-opacity` = 0.1 |
| Focused / Outline | `focus.outline.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / Container | `pressed.container.elevation` | `md.sys.elevation.level0` = 0dp |
| Pressed (ripple) / State layer | `pressed.state-layer.color` | `md.sys.color.on-surface` |
| Pressed (ripple) / State layer | `pressed.state-layer.opacity` | `md.sys.state.pressed.state-layer-opacity` = 0.1 |
| Pressed (ripple) / Outline | `pressed.outline.color` | `md.sys.color.outline-variant` |
| Dragged / Container | `dragged.container.elevation` | `md.sys.elevation.level3` = 6dp |
| Dragged / State layer | `dragged.state-layer.color` | `md.sys.color.on-surface` |
| Dragged / State layer | `dragged.state-layer.opacity` | `md.sys.state.dragged.state-layer-opacity` = 0.16 |
| Dragged / Outline | `dragged.outline.color` | `md.sys.color.outline-variant` |

*1 deprecated token left out.*

### Elevated card

> **Figure:** Container *(Picture: Diagram indicating elevated card container.)*

#### Elevated card color

> **Figure:** Elevated card color roles used for light and dark themes: Surface container low *(Picture: Color diagram indicating elevated card surface color.)*

#### Elevated card states

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states)

> **Figure:** Elevated card states: Hovered; Focused; Pressed; Dragged; Disabled *(Picture: Diagram of 5 elevated card states.)*

### Filled card

> **Figure:** Container *(Picture: Diagram indicating filled card container.)*

#### Filled card color

> **Figure:** Filled card color roles used for light and dark themes: Surface container highest *(Picture: Color diagram indicating filled card surface color.)*

#### Filled card states

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states)

> **Figure:** Filled card states: Hovered; Focused; Pressed; Dragged; Disabled *(Picture: Diagram of 5 filled card states.)*

### Outlined card

> **Figure:** Container; Outline *(Picture: Diagram indicating outlined card container and outline.)*

#### Outlined card color

> **Figure:** Outlined card color roles used for light and dark themes: Surface; Outline variant *(Picture: Outlined card color roles in light and dark themes.)*

#### Outlined card states

States are visual representations used to communicate the status of a component or interactive element. [Learn more about interaction states](/m3/pages/interaction-states)

> **Figure:** Outlined card states: Hovered; Focused; Pressed; Dragged; Disabled *(Picture: Diagram of 5 outlined card states.)*

### Measurements

> **Figure:** Card padding and size measurements *(Picture: Diagram with card layout measurements.)*

| Attribute | Value |
| --- | --- |
| Shape | 12dp corner radius |
| Left/right padding | 16dp |
| Padding between cards | 8dp max |
| Label text alignment | Start-aligned |

## Guidelines

> **Figure:** 3 variants of cards: elevated, filled, and outlined.

### Usage

Use a card to display content and actions on a single topic.

Cards should be easy to scan for relevant and actionable information.

Elements like text and images should be placed on cards in a way that clearly indicates hierarchy.

> **Figure:** Cards can display content and actions on a single topic *(Picture: Example card containing an image, title, text, and button.)*

Cards can serve as entry points into deeper levels of detail or navigation, such as a music album or details on an upcoming vacation.

> **Figure:** Card text and image show a clear hierarchy *(Picture: Example world tour card.)*

> **Figure:** Use cards to display related information on a single subject *(Picture: Card displaying connected details about a world tour.)*

Cards can be displayed together in a grid, vertical list, or carousel.

> **Do:** Cards can be shown together *(Picture: 4 cards together in a grid layout.)*

> **Don't:** Don't force content into cards when spacing, headlines, or dividers would create a simpler visual hierarchy *(Picture: 5 albums in a vertical list of cards.)*

There are three card variants:

- Elevated
- Filled
- Outlined

Each provides the same legibility and functionality, so the variant you use depends on style alone.

> **Figure:** Elevated card; Filled card; Outlined card *(Picture: 3 variants of cards.)*

> **Figure:** Elevated cards have a drop shadow, providing more separation from the background than filled cards, but less than outlined cards *(Picture: Example elevated card.)*

> **Figure:** Filled cards provide subtle separation from the background. This has less emphasis than elevated or outlined cards. *(Picture: Example filled card.)*

> **Figure:** Outlined cards have a visual boundary around the container. This can provide greater emphasis than the other variants. *(Picture: Example outlined card.)*

### Anatomy

The card container is the only required element in a card. Card layouts can vary to support the kinds of content they contain. Below is a common configuration of elements.

> **Figure:** Container; Image; Button; Supporting text; Subhead; Headline *(Picture: Diagram labeling the 6 parts of card anatomy.)*

#### Container

Card containers hold all card elements. Their size is determined by the space those elements occupy. Card elevation is expressed by the container.

The card container is the only required element of a card. All other elements are optional.

> **Figure:** Card size is determined by the elements it contains *(Picture: 3 card containers with various elements: 1 with all elements except a button. 1 with a container, headline, supporting text, button. 1 with a container, headline, supporting text, 2 buttons.)*

#### Content blocks

Card contents are grouped into blocks. Content can have different levels of visual emphasis depending on importance.

Card layouts vary to support the kinds of content they contain.

> **Figure:** Cards can contain a headline, subhead, supporting text, media, and actions *(Picture: Diagram of card content blocks.)*

#### Dividers

[Dividers](/m3/pages/divider/specs) can separate regions in cards or indicate areas of a card that can expand.

> **Figure:** 1. Use full-width dividers for content that can be expanded *(Picture: A divider running the entire width of the card.)*

> **Figure:** 1. Use inset dividers, which don’t run the full width of a card, to separate related content *(Picture: An inset divider indented from the edge of card.)*

#### Media

**Thumbnail**

Cards can include thumbnails for an avatar or logo.

**Image**

Cards can include photos, illustrations, and other graphics, such as weather icons.

**Video**

Cards can include video.

> **Figure:** Cards can contain thumbnails, images, and video *(Picture: A mobile chat app with: 5 cards with images, 1 card with a thumbnail avatar, and 1 card with a video.)*

#### Text

**Headline**

Headline text often communicates the subject of the card, such as the name of a photo album or article.

**Subhead**

Subheads are smaller text elements, such as an article byline or a tagged location.

**Supporting text**

Supporting text includes body content, such as an article summary or a restaurant description.

> **Figure:** Headline, subhead, and supporting text in a card *(Picture: card container with several elementsA tablet email app with an email summary card with multiple text elements.)*

##### Layering text, icons, and images

It isn’t recommended to place text or icons on images. If it’s necessary, ensure the background image provides sufficient contrast for the text to meet accessibility standards.

Add a translucent scrim or bounding shape beneath the text or icon to help ensure proper contrast.

> **Caution:** Ensure that text on images meets accessible contrast standards *(Picture: Layered text contrasts with the background image.)*

> **Caution:** When placing text or icons on images, consider using a bounding shape to ensure proper contrast *(Picture: Icon within a bounding shape, placed on an image.)*

#### Actions

##### **Primary action area**

Cards can be one large touch target triggering an expanded detail screen.

> **Figure:** Cards can include a primary action area that expands into a full-screen view *(Picture: The action area of a card contains rich media and supporting text.)*

**Buttons**

Cards can include buttons for actions such as **Learn more** or **Add to cart**.

**Icon buttons**

Cards can include icon buttons for actions such as **Save**, **Heart**, or **Leave a 4-star review**.

**Selection controls**

Cards can also include chips, sliders, checkboxes, and other selection controls.

**Linked text**

There can be a link in the supporting text on a card.

> **Figure:** Cards can include multiple action areas containing buttons, links, and other controls *(Picture: Supplemental text and actions at the top and bottom of the card.)*

> **Figure:** Cards can contain icon buttons like stars to rate content *(Picture: Album card with an option to give a star rating.)*

> **Figure:** Cards can contain choice chips in the action area *(Picture: Card to purchase tickets with choice chips for 3 event times.)*

> **Figure:** Cards can contain a slider control in the action area *(Picture: Card with slider to control a song’s volume.)*

**Overflow menu**

Overflow menus contain related actions. They are typically placed in the upper-right or lower-right corner of a card.

> **Figure:** Overflow menus are usually located in the upper-right or lower-right corner of a card *(Picture: 2 cards: 1 with an overflow menu in the upper-right corner, the other with it in the lower right.)*

### Cards in a collection

Multiple cards can be grouped together into collections displayed in a grid, list, or carousel.

By default, cards in a collection are coplanar. They share the same resting elevation unless they're picked up or dragged.

> **Figure:** Multiple cards can be grouped into collections with a shared resting elevation *(Picture: 9 cards in a grid layout.)*

##### Filtering and sorting

Card collections can be filtered in a variety of ways, including by date or alphabetical order. If a collection can be filtered, the filter must apply to each card in the collection.

Filter or sorting options should be placed outside of the card collection.

> **Figure:** Card collections can be filtered in a variety of ways, including by date: 1. A sort-by-date option is placed outside of the card collection *(Picture: A sort-by-date option placed above a card collection.)*

Organize card collections so that they'e easy to use. Their layout affects how they are perceived.

> **Figure:** Place cards in a collection in a straightforward, easy-to-use manner *(Picture: A template for an 8-card collection layout.)*

#### Grid

Cards can be displayed together in a grid.

> **Video:** Cards displayed in a grid *(Picture: A set of 4 cards in a grid.)*

The default grid can be customized in code to show cards in staggered or mosaic grids.

> **Figure:** Custom mosaic grid *(Picture: 5 menu item cards in a mosaic grid.)*

> **Figure:** Custom staggered grid *(Picture: 4 menu item cards in a staggered grid.)*

#### Vertical list

Cards can be displayed together in a vertical list.

> **Video:** Cards can be shown in a vertical list *(Picture: 3 cards in vertical list.)*

#### Carousel

Cards can be displayed together in a horizontal row or carousel.

> **Video:** Cards displayed together in a horizontal row or carousel *(Picture: 3 event reservation cards in a horizontal row.)*

### Adaptive design

As cards scale to adapt to different [breakpoints](/m3/pages/breakpoints), their position and alignment can also change.

Cards and their elements can align left, right, or center as the layout scales.

> **Figure:** Card position and alignment changes as the screen size changes *(Picture: 2 cards on a mobile screen row expand to 4 cards on a tablet screen row.)*

#### Ergonomics

Adjust the layout of cards to meet the ergonomic needs of large screens.

For example, a horizontally-oriented card in a compact breakpoint may become a larger, vertically-oriented card in an expanded breakpoint, with more space for images and text on the larger screen.

> **Figure:** Adjust the card layout so content remains the main focus on large screens *(Picture: Card sizes change from mobile to tablet, with larger images in the tablet layout.)*

#### Visual presentation

To adjust the presentation of content-focused components, begin with spacing.

Allow components like lists, cards, and images to optimize space while filling the region of a screen that suits a device breakpoint’s ergonomic needs.

> **Figure:** Spacing adjusts for components such as cards, lists, and images *(Picture: 2 cards with optimized space: 1 narrow rectangle, 1 wide square.)*

> **Figure:** Example of the same card with two different orientations and element positioning *(Picture: 2 examples of the same card: 1 vertical with an image at the top, 1 horizontal with an image on the left.)*

#### Column-based layouts

In mobile layouts, components such as lists or cards are stretched to fit the full width of the screen without compromising visual quality or user experience. When designing for large screens with an expanded breakpoint, use multiple columns to display content.

Avoid extending UI elements across the screen when possible. On larger screens, rearrange groups of related cards into horizontal rows or carousels, to allow for better content organization.

> **Figure:** When designing for large screens, use multiple columns to display content *(Picture: 3 related cards in a carousel.)*

#### Small screens

On smaller screens with the compact breakpoint, consider swapping cards for lists, which can display images and text in a more compact form.

Make sure that controls, actions, and other component-specific elements are maintained.

> **Video:** Certain devices or user contexts require different components to meet platform expectations *(Picture: Cards on a large screen adapt to a list on a small mobile screen.)*

### Behavior

#### Expanding

Cards can use a [container transform](/m3/pages/motion-transitions/transition-patterns#b67cba74-6240-4663-a423-d537b6d21187) transition pattern to reveal additional content. Reserve this pattern for hero moments that are meant to be expressive.

> **Video:** A card expands to fill the full screen using a parent-child transition *(Picture: An album card expands to fill the screen and shows additional related content.)*

> **Do:** Expand a card to reveal information *(Picture: A card expands, showing all content at once.)*

> **Don't:** Don’t scroll within a card to reveal information *(Picture: A card expands, internally scrolling to only show some information.)*

#### Navigation

Cards can use a [forward and backward](/m3/pages/motion-transitions/transition-patterns#df9c7d76-1454-47f3-ad1c-268a31f58bad) transition pattern to navigate between screens at consecutive levels of hierarchy. This pattern has a simpler motion style compared to container transform, which makes it suitable for common navigation transitions.

> **Video:** Cards can use a forward and backward transition pattern to navigate between screens *(Picture: Card interaction transitioning to full screen.)*

#### Gestures

##### Swipe

A swipe gesture can be performed on a single card at a time, anywhere on that card.

It can be used to:

- Dismiss a card
- Change the state of a card, such as flagging or archiving it

> **Do:** A card should only have one swipe action assigned to it *(Picture: A card with 1 assigned swipe: to heart the entire card.)*

> **Don't:** Cards shouldn’t contain content that can be swiped, such as an image carousel or pagination. Also, swipe gestures shouldn’t cause portions of cards to detach upon swiping. *(Picture: A card with an image carousel and a swipe motion to heart only the bottom text on the card.)*

##### Pick up & move

The pick-up-and-move gesture allows users to move and reorder cards in a collection.

> **Do:** When moving a card, increase its elevation *(Picture: A card is elevated above all other cards when moved.)*

> **Don't:** Don’t let cards bump other elements out of the way. When a card is picked up, it appears in front of all elements, except app bars and navigation. *(Picture: A moved card bumps other cards around, and isn’t elevated above them.)*

##### Scrolling

Card content that’s taller than the maximum card height is truncated and doesn’t scroll, but can be displayed by expanding the height of a card.

A card can expand beyond the maximum height of the screen, in which case the card scrolls within the screen.

> **Do:** On a mobile device, cards can expand to reveal more content, scrolling within the screen. Content within cards doesn’t scroll. *(Picture: Scrolling a page with an expanded card.)*

> **Don't:** On a mobile device, cards can't internally scroll, as it could cause two scroll bars to be displayed *(Picture: Expanded card on mobile with internal scrolling.)*

##### Scrolling on desktop

On a desktop device, card content can expand and scroll within a card.

> **Video:** On a desktop, content can expand and scroll within a card *(Picture: Expanded card on desktop with internal scrolling.)*

## Accessibility

### Use cases

People should be able to do the following using assistive technology:

- Navigate to a card and the elements within a card
- Get appropriate feedback based on input type documented under [Interaction & style](/m3/pages/cards/accessibility#ce764d54-6b59-42db-807f-b3cb370eecdb)

### Interaction & style

A card can be a non-actionable container that holds actions like buttons and links, or it can be directly actionable without any buttons or links. This is to avoid stacking actionable elements. An action shouldn’t be placed on an actionable surface.

> **Figure:** Non-actionable card with buttons; Directly actionable card with no buttons *(Picture: 2 possible card interaction behaviors.)*

#### Touch

When a user taps on a directly actionable card, a touch ripple appears across the card, indicating feedback.

Non-actionable cards don’t ripple.

> **Video:** Touch: Tap *(Picture: Ripple effect created when tapping on a card.)*

#### Dragging and dismissing

To meet Material's accessibility standards, any dragging and swiping interactions need a single-pointer alternative, like selecting the same actions from a menu.

For example, tapping a card, or pressing and holding, should open a menu to change its position in a list. That menu could also contain an action to delete the card.

> **Video:** Use containers like bottom sheets or menus to show single-pointer options *(Picture: A list of cards has its order reshuffled using a single-pointer option.)*

It isn’t recommended to place menus on top of the card on the draggable state. If doing so is necessary, ensure that the interaction can be completed.

> **Caution:** Ensure that the menu doesn't cover the card *(Picture: A menu over a card that doesn't totally obscure the card.)*

#### Cursor

When a directly actionable card is hovered, the hover state provides a visual cue to the person that the element is interactive. Non-actionable cards don’t have a hover state.

When a directly actionable card is clicked, a ripple appears, providing feedback.

> **Video:** Cursor: Hover, Click *(Picture: Hover state and touch ripple effect of a card.)*

#### Keyboard

A focus indicator appears around actionable elements when tabbing through cards. This provides a visual cue to a person that the destination is now focused and an action can be taken.

A person can **Tab** to navigate between actionable elements of the cards. If the cards are non-actionable, **Tab** navigates directly to the actionable buttons or links within the cards.

When engaging with a focused actionable card or element using the **Space** or **Enter** key, an action is performed or a secondary action is available, such as a menu.

Within the menu, a person is able to **Arrow** through the menu items, **Space** or **Enter** to select an item, or **Tab** to exit.

> **Video:** Keyboard: Tab, Arrows *(Picture: Navigating cards with a keyboard.)*

### Focus

All interactive elements of cards need a tab stop so they can be focused. Directly actionable cards are tab stops.

For non-actionable cards, the card itself is not a tab stop. However, every actionable element in the card is a tab stop so they’re all visited before focus navigates to the next card.

> **Figure:** Use **T****ab** to navigate through all buttons in a card *(Picture: The focus areas of a card with interactive elements.)*

> **Figure:** Card layouts can change on different devices *(Picture: Cards forming a list on mobile and cards forming a gallery on tablet.)*

### Keyboard navigation

| Keys | Actions |
| --- | --- |
| **Tab** | Move to the next actionable element **Directly actionable cards:** Move to next card container **Non-actionable cards with actionable elements:** Move to next actionable element |
| **Space** or **Enter** | Confirm action |

### Labeling elements

The informative contents of a card are verbalized when navigating to them using a screen reader. If an image in a card is purely decorative, hide it from screen readers. All actionable elements must receive both screen reader and keyboard focus.

Directly actionable cards can have the **button** or **link** role, depending on how they’re used.

Non-actionable cards are purely containers, so they don’t need a role.

> **Figure:** Non-actionable card elements are navigable, focused in order, and verbalized when in focus. In this example, the order is: Heading; Image; Body text; Primary button; Secondary button *(Picture: Card elements annotated in the order that a screen reader tabs through them.)*
