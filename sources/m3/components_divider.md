# Divider

slug: divider  |  updated: 2026-12-03T16:23:15.925Z

<!-- section: Overview -->

- Make dividers visible but not bold
- Only use dividers if items can’t be grouped with open space
- Use dividers to group things, not separate individual items

_footer: Dividers organize content in a list for easy scanning_
_altText: A mobile app with a list of 5 podcasts, each separated by a divider._

## Availability & resources

## Differences from M2

-
Color: New color mappings and compatibility with dynamic color

-
Configurations: Ability to have vertical dividers

_footer: Dividers have new color mappings_
_altText: Inbox with 3 emails, separated by GM3 dividers._

<!-- section: Specs -->

_footer: - Divider_
_altText: Diagram of divider set on horizontal line._

## Tokens & specs

Browse the component elements, attributes, tokens, and their values.

## Color

Color values are implemented through design tokens. For design, this means working with color values that correspond with tokens. For implementation, a color value will be a token that references a value. [Learn more about design tokens](/m3/pages/design-tokens/overview/825906c9-6eed-47d1-8812-450910c1356e)

_footer: Divider color role in light and dark themes:  - Outline variant_
_altText: 2 dividers, in light and dark themes._

## Measurements

_footer: A divider can be any width_
_altText: Measurement diagram of a divider with 1dp thickness and flexible width._

Attribute
 |
Value
 |

Divider full width
 |
100%
 |

Divider inset leading margin
 |
16dp
 |

Divider inset trailing margin
 |
0dp
 |

Divider middle-inset leading margin
 |
16dp
 |

Divider middle-inset trailing margin
 |
16dp
 |

Space between divider & supporting text
 |
4dp
 |

Divider top margin
 |
8dp
 |

Divider bottom margin
 |
8dp
 |

<!-- section: Guidelines -->

_footer: Full-width dividers_
_altText: Inbox app using full-width dividers to separate messages._

## Usage

Dividers are one way to visually group components and create hierarchy. They can also be used to imply nested parent and child relationships.

The divider can be used in two ways: 

-
Full width

-
Inset

_footer: Full-width dividers_
_altText: Inbox app using full-width dividers to separate messages._

_footer: Inset dividers_
_altText: Music app using inset dividers to separate songs in a playlist._

## Anatomy

A divider is a simple line.

_footer: - Divider_
_altText: Illustration of a divider._

## Full-width dividers

Use full-width dividers to separate larger sections of unrelated content. They can be used directly on a surface or inside other components like cards or lists.

Full-width dividers can also separate interactive areas from non-interactive areas. 

They are used to group visual elements together, and indicate when elements are related to each other from an interaction perspective.

_footer: Use full-width dividers to visually separate unrelated content_
_altText: Inbox messages visually separated by full-width dividers for improved readability._

_footer: Use full-width divider lines to separate interactive and non-interactive areas of a container such as a card_
_altText: Non-interactive information on a card and a clickable read more link separated by a full-width divider._

_footer: Use full-width dividers sparingly. Too many divider lines will make an interface look cluttered._
_altText: Full-width dividers used after every piece of content on a page._

## Inset dividers

Use inset dividers to separate related content within a section.

Inset dividers are equally indented from both sides of the screen by default.

_footer: Inset dividers separate related content, such as emails in a list. They should be used with anchoring elements such as icons or avatars, and align with the leading edge of the screen._
_altText: 2 different content sections separated by an inset divider._

_footer: Inset dividers in a list of related items_
_altText: 3 types of related content separated by inset dividers on a mobile screen._

_footer: Inset dividers can be placed in the middle of a layout to separate elements such as body text from selection chips_
_altText: Inset divider separating body text and selection chips._

### Using dividers both ways on the same screen

If dividers are used both ways in a UI, they must reinforce the hierarchy of information within different sections.

-
To separate a different kind of content, use a full-width divider

-
To separate nested content items, use inset dividers

_footer: Use a combination of inset and full-width dividers to reflect the hierarchy of information_
_altText: Dividers used to show content hierarchy: full-width for sections, inset for related items._

List items with repetitive formats may not require an inset divider. Using only the margin between items is acceptable.

_footer: Content may not require a divider line_
_altText: List with repetitive item formats. Visual separation achieved through margins only._

## Vertical divider

A vertical divider can be used to arrange content on a larger screen, such as separating paragraph text from video or imagery media.

_footer: Vertical divider in a large screen context_
_altText: Image and text side-by-side, separated by a vertical divider on a large screen._

<!-- section: Accessibility -->

Dividers are decorative elements, which have no contrast minimums.

_footer: Decorative elements have no contrast minimums_
_altText: Divider separating messages in an inbox that are already separated with type styles and spacing is annotated as decorative._
