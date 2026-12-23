# Badges

slug: badges  |  updated: 2026-07-17T06:58:33.953Z

## Overview

- Can contain labels or numbers
- Two variants: small and large
- Anchor badges inside the icon bounding box, at the upper trailing edge of the icon
- Limit content to four characters, including a **+**
- Keep the default color mapping

> **Figure:** Small badge on a navigation item; Large badge on a navigation item; Large badge with max characters on a navigation item *(Picture: 3 icons with badges. 1 is a small dot. 2 is a larger circle with a 1 digit number. 3 is an oval with a 4 digit number.)*

### Availability & resources

### Differences from M2

- Color: New color mappings and compatibility with dynamic color

> **Figure:** Badges have new color mappings *(Picture: Navigation bar showing 4 icons with different badge variants in a bright red color.)*

## Specs

> **Figure:** Navigation bar Small badge; Large badge container; Large badge label; Large badge maximum character count container; Large badge maximum character count label *(Picture: 5 aspects of badge anatomy on a navigation bar.)*

> **Figure:** Navigation rail Small badge; Large badge container; Large badge label; Large badge maximum character count container; Large badge maximum character count label *(Picture: 5 aspects of badge anatomy on a navigation rail.)*

### Tokens & specs

Browse the component elements, attributes, tokens, and their values.

#### Tokens: Badges (`md.comp.badge`)

| State / part | Token | Value (web, light, default contrast) |
| --- | --- | --- |
| Enabled / Container | `color` | `md.sys.color.error` |
| Enabled / Container | `shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `size` | 6dp |
| Enabled / Container | `large.color` | `md.sys.color.error` |
| Enabled / Container | `large.shape` | `md.sys.shape.corner.full` = full |
| Enabled / Container | `large.size` | 16dp |
| Enabled / Label text | `large.label-text.color` | `md.sys.color.on-error` |
| Enabled / Label text | `large.label-text.font` | `md.sys.typescale.label-small.font` |
| Enabled / Label text | `large.label-text.line-height` | `md.sys.typescale.label-small.line-height` = 16pt |
| Enabled / Label text | `large.label-text.size` | `md.sys.typescale.label-small.size` = 11pt |
| Enabled / Label text | `large.label-text.tracking` | `md.sys.typescale.label-small.tracking` = 0.5pt |
| Enabled / Label text | `large.label-text.weight` | `md.sys.typescale.label-small.weight` = 500 |
| Enabled / Label text | `large.label-text.type` | `md.comp.badge.large.label-text.font` = 11/16 500 tracking 0.5 |

### Color

> **Figure:** Badge color roles used for light and dark schemes in navigation bar: Error; Error; On error; On error; Error *(Picture: 5 applications of badge color on light and dark theme navigation bars.)*

> **Figure:** Badge color roles used for light and dark schemes in navigation rail: Error; On error; Error; On error; Error *(Picture: 5 applications of badge color on light and dark theme navigation rails.)*

### Measurements

> **Figure:** Badge padding and size measurements *(Picture: Annotation of badge sizes, padding, and measurements from the corner of the icon to the badge opposite corner.)*

| Attribute | Value |
| --- | --- |
| Small badge shape | 3dp corner radius |
| Small badge size (HxW) | 6dp |
| Large badge shape | 8dp corner radius |
| Large badge one digit size (HxW) | 16dp |
| Large badge max character count size (HxW) | 16x34dp |
| Small badge: distance from top trailing icon corner to bottom leading badge corner (HxW) | 6x6dp |
| Large badge: distance from top trailing icon corner to bottom leading badge corner (HxW) | 14x12dp |
| Large badge padding between badge and text container | 4dp |

### Configuration

Different badges are shown on navigation destinations in various states.

> **Figure:** Diagram of 3 badge variations shown on navigation destinations in various states.

1. Inactive with label - small badge
2. Inactive with label - large badge
3. Inactive with label - large badge max character count
4. Inactive - small badge
5. Inactive - large badge
6. Inactive - large badge max character count
7. Active with label - small badge
8. Active with label - large badge
9. Active with label - large badge max character count
10. Active nav bar no label - small badge
11. Active nav bar no label - large badge
12. Active nav bar no label - large badge max character count
13. Active nav rail no label - small badge
14. Active nav rail no label - large badge
15. Active nav rail no label - large badge max character count

## Guidelines

> **Figure:** Large badges and a small badge in a navigation bar *(Picture: Diagram of 4 badges in different configurations on a navigation bar's destination icons.)*

### Usage

Badges are used to indicate a notification, item count, or other information relating to a navigation destination. They are placed on the ending edge of icons, typically within other components.

There are two variants:

1. Small badge
2. Large badge

> **Figure:** Navigation bar with four badges *(Picture: Diagram of 4 badges in different configurations on a navigation bar's destination icons.)*

A **small badge** is a simple circle, used to indicate an unread notification.

A **large badge** contains label text communicating item count information.

> **Figure:** Small badge *(Picture: A small badge is a circle with no characters.)*

> **Figure:** Large badge *(Picture: A large badge holds 4 characters and expands its container's width but not height.)*

#### With other components

Badges are most commonly used within other components, such as navigation bar, navigation rail, app bars, and tabs.

> **Figure:** In navigation bars, hide the badge once the destination has been selected *(Picture: Navigation bar with 3 icon buttons. 2 icons buttons have badges and 1 doesn't.)*

### Anatomy

> **Figure:** Small badge; Large badge container; Large badge label *(Picture: Small and large badges on 2 icon buttons.)*

### Container

There are two container options for the badge:

- Small badge with no text
- Large badge with text

> **Figure:** A small badge uses only shape to indicate a status change or new notification *(Picture: A small badge on a navigation item.)*

> **Figure:** A large badge displays a number within a container to indicate a quantifiable status change related to a destination *(Picture: Number 10 displayed within large badge on a navigation item.)*

Badge containers are anchored inside the icon bounding box. As the number count increases for large badges, their width expands, but keeps the same placement.

Badges use a color intended to stand out against labels, icons, and navigation elements. Use the default color mapping to avoid color conflict issues.

> **Do:** Change the position of the badge for right-to-left languages *(Picture: Small and large badges on the left side of 2 navigation items in a right-to-left language.)*

> **Don't:** Badges have fixed positions. Don’t change the position of the badge arbitrarily or place the badge over the icon. *(Picture: Small and large badges at random positions on 3 icon buttons on a navigation rail.)*

> **Do:** Use the default badge color *(Picture: Small and large badges in default red color on 3 navigation items.)*

> **Don't:** Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1. *(Picture: Small and large badges in custom colors on 3 navigation items.)*

#### Label text

Label large badges with counts or a status. The maximum number of characters within large badge label text is four, including a + to indicate more.

> **Figure:** Large badges with one to four characters *(Picture: 4 icons with increasing number badges. The badges represent quantities, using a "+" symbol for quantities over 999.)*

Use the recommended maximum character count to ensure labels don’t extend beyond the badge container.

> **Do:** Truncate badge labels as needed *(Picture: 4-digit numbers condensed to a 3-digit badge with "+" to fit the badge container's width.)*

> **Don't:** Don’t let the badge get cut off or collide with another element *(Picture: 4-digit and 5-digit number badges on navigation items exceed the badge container's width and get cut off at the edge.)*

### Placement

> **Do:** Use a large badge to show count information when visual collisions aren’t an issue, such as in a navigation rail *(Picture: Large badge to the right of a navigation rail item.)*

> **Caution:** Use a small badge when spaces are tightly constrained, such as app bars. Small badges won’t run into the edge of the screen. *(Picture: Small badge on an icon button in an app bar.)*

> **Do:** When an icon with a badge is followed by text or another element, place a large badge at the trailing edge *(Picture: Large badge placed at the end of a tab.)*

> **Don't:** Avoid using a large badge when it might overlap with a trailing element. Either place it at the trailing edge or use a small badge instead. *(Picture: Large badge overlapping the icon and text in a tab.)*

## Accessibility

### Use cases

People should be able to use assistive technology to:

- Understand the dynamic information conveyed in badges, such as counts or labels
- Address badge announcements by selecting corresponding navigation destinations

### Interaction & style

Badges are most commonly used within other components, such as navigation bar, navigation rail, app bars, and tabs.

When a badge is used to indicate an unread notification, the badge gets hidden once it's selected.

> **Video:** An animation of a badge disappearing once it's tapped.

### Visual indicators

Badges use a color intended to stand out against labels, icons, and navigation elements. Use the default color mapping to avoid color conflict issues.

> **Do:** Badges must use default color with at least 3:1 contrast *(Picture: Diagram of large and small badges showing that they need to pass 3 to 1 contrast.)*

> **Don't:** Avoid using custom color roles for the badge container and label text. If custom roles are necessary, make sure they have contrast of at least 3:1. *(Picture: Diagram of large and small badges not passing 3 to 1 contrast.)*

### Labeling elements

The accessibility label for a badge item will be read after its navigation destination. Any numerical badges will have their number read, while non-counting badges will simply announce **New notification**.

> **Figure:** Numerical badges will have their number read *(Picture: Navigation bar highlighting numerical badge.)*

> **Figure:** Non-counting badges will simply announce **New notification** *(Picture: Navigation bar highlighting non-counting badge.)*
