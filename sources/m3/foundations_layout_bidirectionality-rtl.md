# Bidirectionality &amp; RTL

> Design products that adapt to languages that read right-to-left (RTL)

slug: bidirectionality-rtl  |  updated: 2026-08-05T08:56:06.988Z

## Tab 1

[Over 2 billion people](https://www.w3.org/International/questions/qa-scripts.en.html) read and write in right-to-left (RTL) languages like Arabic, Hebrew, Farsi, and Urdu. Layouts should support both left-to-right (LTR) and RTL languages through mirroring and other best practices to ensure content is easy for global audiences to understand and navigate. Consider the holistic experience including [global writing](/m3/pages/global-writing/overview), localizing voice and [design principles for culturally appropriate icons](/m3/pages/icons/designing-icons#5f0e344b-17f8-4b91-b0e4-45671b9900f4).

Material's components are built to support RTL, such as naming elements and tokens as "leading" and "trailing." However, extra configuration may be needed to achieve specific RTL situations.

### Mirroring

When a layout is changed from LTR to RTL (or vice-versa), or flipped horizontally, it’s often called mirroring. UI elements and text that typically appear on the left in LTR aligns to the right. Reading flow starts from the top right corner, instead of the top left.

Not all elements mirror with RTL languages. For example, graphs and charts maintain a LTR directionality for Persian and Urdu.

> **Figure:** A mirrored layout in an RTL language reverses the alignment and ordering of elements *(Picture: Layout in LTR and mirrored for RTL language.)*

### Text rendering

Correct text rendering is foundational for a great user experience, and it’s critical for readability and usability. Text rendering has two parts:

1. Alignment: How the edges of the text box are placed alongside other elements
2. Directionality: How text and other elements flow within a text box, like left-to-right or right-to-left

In RTL languages, text is usually right-aligned, and elements flow from right-to-left.

Common issues with RTL language rendering are text entry, cursor position, punctuation, phone numbers, and URLs.

Improperly rendering text in RTL languages can create cognitive overload and negatively impact user sentiment and trust.

> **Don't:** Don't reverse the order of the email username and domain (@google.com). The domain should always be to the right of the username. Usernames can still be written RTL, with the cursor moving to the left. Note: This example isn’t translated to illustrate a common issue with text rendering. *(Picture: Text field incorrectly displaying the word order of an email address and cursor placement.)*

> **Don't:** Don’t apply LTR directionality to RTL content, because it may scramble word order. To ensure readability across all languages, the content should have both RTL alignment and directionality. Note: This example isn’t translated to illustrate a common issue with text rendering. *(Picture: Dialog window incorrectly displaying word order decreasing readability.)*

### Icons & symbols

In RTL languages, directional UI icons, like back and forward, should be mirrored. However, in Hebrew, timelines and media controls on a page should retain left-to-right directionality.

The meaning of icons and symbols can vary significantly across cultures. For additional guidance, refer to [design principles for icons](/m3/pages/icons/designing-icons#5f0e344b-17f8-4b91-b0e4-45671b9900f4).

> **Figure:** Back and foward icons are mirrored in RTL *(Picture: Back and forward icons in LTR and RTL.)*

> **Figure:** Send buttons are mirrored in RTL. Help icons are mirrored in some RTL languages, like Urdu and Persian. *(Picture: Send and question mark icons in LTR and RTL.)*

### Time

Linear representations of time are often mirrored in RTL language experiences.

Linear progress indicators should move from right to left for most RTL languages, except Hebrew where it should remain LTR.

Circular representations of time remain the same.

> **Figure:** RTL linear progress indicator starts to fill progress from the right; Circular progress indicators move clockwise *(Picture: RTL linear progress indicator filling from right to left and circular progress indicator filling clockwise.)*

#### Media players

Media controls for video or audio players are always LTR.

> **Figure:** In Urdu, controls and progress for media and a podcast title are shown in LTR, while all other content is RTL *(Picture: Media player with control and progress in LTR and all other content is RTL.)*

#### Clocks

For RTL languages, the directionality of time remains LTR, and clocks still turn clockwise. However, the AM/PM symbols for 12h clocks should be placed to the left. The 24-hour clock is often used in countries where the primary language isn’t English.

Clock icons, circular refresh icons, and progress indicators with arrows pointing clockwise shouldn’t be mirrored.

> **Figure:** 24-hour clocks in RTL move clockwise, but mirror elements such as buttons *(Picture: 24-hour clock in RTL.)*

> **Figure:** 12-hour clocks in RTL move clockwise, but mirror UI elements such as AM/PM and buttons *(Picture: 12-hour clock in RTL.)*

### Canonical layout examples

#### List-detail

The [list-detail layout](/m3/pages/canonical-examples/list-detail):

- Is a single-pane at compact breakpoints, switching between list and detail views
- Divides the window into two side-by-side panes on large screens
- Is mirrored in RTL

> **Figure:** List-detail mirrored for RTL, where text and other elements are aligned to the right and flow from right to left *(Picture: RTL list layout on mobile.)*

#### Feed

Use a [feed layout](/m3/pages/canonical-examples/feed) to arrange content elements like cards in a configurable grid for quick, convenient viewing of a large amount of content. The feed layout is mirrored in RTL.

> **Figure:** Feed layout mirrored for RTL, where the order of text, grid, and other elements align to the right and flow from right to left *(Picture: RTL feed layout.)*

#### Supporting pane

Use the [supporting pane layout](/m3/pages/canonical-examples/supporting-pane) to organize content into primary and secondary display areas. The supporting pane layout is mirrored in RTL.

> **Figure:** Supporting pane to the left of the primary content. Text and other elements within the pane are aligned to the right and flow from right to left. *(Picture: RTL supporting pane in an RTL language.)*

### Component examples

#### Badges

Change the position and alignment of [badges](/m3/pages/badges/overview) for RTL languages.

> **Figure:** Small badge appears on the top left of the icon *(Picture: Small badge on the top left of a folder icon.)*

> **Figure:** Large badge appears on the top left of the icon *(Picture: Large badge on the top left of an image icon.)*

#### Toolbars

[Toolbars](/m3/pages/toolbars/overview) provide actions related to the current page. For RTL languages, mirror the order of the tools.

> **Figure:** Mirrored floating toolbar, where the FAB appears on the left *(Picture: RTL floating toolbar.)*

#### App bars

[App bars](/m3/pages/app-bars/overview) are placed at the top of the screen to help people navigate through a product:

- Mirror an app bar’s layout in RTL
- Flip appropriate icons, such as arrows

> **Figure:** RTL center-aligned, small app bars; RTL medium, flexible app bar; RTL large, flexible app bar *(Picture: 4 app bars in RTL.)*

#### Navigation rail

The [navigation rail](/m3/pages/navigation-rail/overview) is placed on the leading edge of the screen, on the left side for LTR, and on the right for RTL.

> **Figure:** Based on the language, a navigation rail is set on a screen’s leading edge: Right side for RTL languages; Left side for LTR languages *(Picture: Nav rail on the right side for an RTL language, and left side for LTR.)*

#### Expanded navigation rail

Expanded navigation rails that open from the side are always placed on the leading edge of the screen, on the left for LTR languages, and on the right for RTL.

> **Figure:** RTL expanded navigation rails open from the leading edge and should include mirrored icons *(Picture: RTL expanded navigation rail, including mirrored icons.)*

#### Text fields

Icons in [text fields](/m3/pages/text-fields/guidelines#5c8a5f07-b1a5-455f-bf76-7ff0d724f6b0) are optional. Leading and trailing icons change their position based on LTR or RTL contexts.

> **Figure:** Icons, symbols, and label text for RTL: Icon signifier; Valid or error icon; Clear icon; Voice input icon; Dropdown icon; Image *(Picture: Text fields in RTL with leading and trailing icons.)*

#### Chips

The leading icon of input chips can be an icon, logo, or circular image.

The trailing icon is always aligned to the end side of the container. It’s placed on the right for LTR and on the left for RTL.

> **Figure:** Filter chips shown in an RTL layout. Note: This example is not translated to help illustrate mirroring. *(Picture: Filter chips with checkmark icons in RTL layout.)*

### Swipe gestures

Gestures are the ways people interact with UI elements using touch or body motion.

People can navigate horizontally between peer views like tabs and to complete actions.

RTL swiping and gestures should mirror their counterparts in LTR. If a product includes a delete icon revealed when swiped from the right for LTR languages, the same should be possible on the left for RTL languages.

> **Figure:** Swiping reveals additional action in RTL list layout *(Picture: RTL list layout with swipe gesture revealing additional actions.)*

On Android, [predictive back](https://github.com/material-components/material-components-android/blob/master/docs/foundations/PredictiveBack.md) allows people to swipe left or right on the screen to go back or dismiss modal components.

RTL predictive back features should mirror those found in a LTR context.

> **Video:** The predictive back gesture should adjust for RTL languages *(Picture: Back swipe for RTL languages. The back swipe on a bottom sheet takes person back to previous screen of a photo feed.)*
