# Divider

slug: divider  |  updated: 2026-12-03T16:23:15.925Z

## Overview

- Make dividers visible but not bold
- Only use dividers if items can’t be grouped with open space
- Use dividers to group things, not separate individual items

> **Figure:** Dividers organize content in a list for easy scanning *(Picture: A mobile app with a list of 5 podcasts, each separated by a divider.)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color
- Configurations: Ability to have vertical dividers

> **Figure:** Dividers have new color mappings *(Picture: Inbox with 3 emails, separated by GM3 dividers.)*

## Specs

> **Figure:** Divider *(Picture: Diagram of divider set on horizontal line.)*

### Tokens & specs

Browse the component elements, attributes, tokens, and their values.

#### Tokens: Divider (`md.comp.divider`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `thickness` | 1dp |
| Enabled / Container | `color` | `md.sys.color.outline-variant` |

### Color

> **Figure:** Divider color role in light and dark themes: Outline variant *(Picture: 2 dividers, in light and dark themes.)*

### Measurements

> **Figure:** A divider can be any width *(Picture: Measurement diagram of a divider with 1dp thickness and flexible width.)*

| Attribute | Value |
| --- | --- |
| Divider full width | 100% |
| Divider inset leading margin | 16dp |
| Divider inset trailing margin | 0dp |
| Divider middle-inset leading margin | 16dp |
| Divider middle-inset trailing margin | 16dp |
| Space between divider & supporting text | 4dp |
| Divider top margin | 8dp |
| Divider bottom margin | 8dp |

## Guidelines

> **Figure:** Full-width dividers *(Picture: Inbox app using full-width dividers to separate messages.)*

### Usage

Dividers are one way to visually group components and create hierarchy. They can also be used to imply nested parent and child relationships.

The divider can be used in two ways:

1. Full width
2. Inset

> **Figure:** Full-width dividers *(Picture: Inbox app using full-width dividers to separate messages.)*

> **Figure:** Inset dividers *(Picture: Music app using inset dividers to separate songs in a playlist.)*

### Anatomy

A divider is a simple line.

> **Figure:** Divider *(Picture: Illustration of a divider.)*

### Full-width dividers

Use full-width dividers to separate larger sections of unrelated content. They can be used directly on a surface or inside other components like cards or lists.

Full-width dividers can also separate interactive areas from non-interactive areas.

They are used to group visual elements together, and indicate when elements are related to each other from an interaction perspective.

> **Figure:** Use full-width dividers to visually separate unrelated content *(Picture: Inbox messages visually separated by full-width dividers for improved readability.)*

> **Do:** Use full-width divider lines to separate interactive and non-interactive areas of a container such as a card *(Picture: Non-interactive information on a card and a clickable read more link separated by a full-width divider.)*

> **Caution:** Use full-width dividers sparingly. Too many divider lines will make an interface look cluttered. *(Picture: Full-width dividers used after every piece of content on a page.)*

### Inset dividers

Use inset dividers to separate related content within a section.

Inset dividers are equally indented from both sides of the screen by default.

> **Figure:** Inset dividers separate related content, such as emails in a list. They should be used with anchoring elements such as icons or avatars, and align with the leading edge of the screen. *(Picture: 2 different content sections separated by an inset divider.)*

> **Figure:** Inset dividers in a list of related items *(Picture: 3 types of related content separated by inset dividers on a mobile screen.)*

> **Figure:** Inset dividers can be placed in the middle of a layout to separate elements such as body text from selection chips *(Picture: Inset divider separating body text and selection chips.)*

#### Using dividers both ways on the same screen

If dividers are used both ways in a UI, they must reinforce the hierarchy of information within different sections.

1. To separate a different kind of content, use a full-width divider
2. To separate nested content items, use inset dividers

> **Do:** Use a combination of inset and full-width dividers to reflect the hierarchy of information *(Picture: Dividers used to show content hierarchy: full-width for sections, inset for related items.)*

List items with repetitive formats may not require an inset divider. Using only the margin between items is acceptable.

> **Do:** Content may not require a divider line *(Picture: List with repetitive item formats. Visual separation achieved through margins only.)*

### Vertical divider

A vertical divider can be used to arrange content on a larger screen, such as separating paragraph text from video or imagery media.

> **Figure:** Vertical divider in a large screen context *(Picture: Image and text side-by-side, separated by a vertical divider on a large screen.)*

## Accessibility

Dividers are decorative elements, which have no contrast minimums.

> **Figure:** Decorative elements have no contrast minimums *(Picture: Divider separating messages in an inbox that are already separated with type styles and spacing is annotated as decorative.)*
