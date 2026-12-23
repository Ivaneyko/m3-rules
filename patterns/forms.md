# Forms: fields, labels, required fields, errors and submitting

Sources read: 2026-12-23 ([snapshot](../sources/SNAPSHOT.md)). Component values are in [inputs](../components/inputs.md); where errors go is in [feedback placement](feedback-placement.md#field-errors).

## Fields

- **A field's state** (empty, populated, error) is **visible at a glance**; labels and error messages are brief and actionable ([text fields](../sources/m3/components_text-fields.md)).
- **Filled fields by default**, outlined only when filled ones have too little contrast with the background; **one variant per form, never mixed on a page** ([text fields → usage](../sources/m3/components_text-fields.md#usage)).
- **The right control for each answer**: checkboxes for several options, radio buttons for one of five or fewer (listed vertically, one always selected), a select (a text field with a menu) for one where space matters, a date picker for a date ([inputs → choosing a selection control](../components/inputs.md#choosing-a-selection-control), [inputs → select](../components/inputs.md#select-text-field-with-a-menu), [inputs → date and time pickers](../components/inputs.md#date-and-time-pickers)).
- **No switches for values saved by a Submit button**: a switch takes effect at once, without Save ([switch → usage](../sources/m3/components_switch.md#usage)).
- **Help the user enter the right value**: a **prefix** (currency) or **suffix** (unit, maximum, email domain), and a **character or word counter** when there's a limit ([prefix & suffix text](../sources/m3/components_text-fields.md#prefix--suffix-text), [supporting text & counters](../sources/m3/components_text-fields.md#supporting-text--counters)).
- **Supporting text** ideally on one line (it may wrap), **always visible** ([supporting text & counters](../sources/m3/components_text-fields.md#supporting-text--counters)).
- **Read-only** fields are marked read-only in their supporting text ([read-only fields](../sources/m3/components_text-fields.md#read-only-fields)).
- **Connected fields** group **three or fewer** related fields (personal details in a sign-up form); never more ([inputs → text fields](../components/inputs.md#text-fields), [connected text fields](../sources/m3/components_text-fields.md#connected-text-fields)).

## Labels

- **Every field has a label** saying what's asked, **always visible** (it moves to the top of the field when focused or filled), aligned with the input, short, **never truncated, never on two lines** ([label text](../sources/m3/components_text-fields.md#label-text)).
- **Every radio button and switch has its own label**; tapping a radio button's label selects it ([inputs → radio button](../components/inputs.md#radio-button), [inputs → switch](../components/inputs.md#switch)).

## Required fields

**Every required field is clearly identified**, by one of these ([indicating required text fields](../sources/m3/components_text-fields.md#indicating-required-text-fields)):

- **A note** saying all fields are required (or all optional), for a form whose fields are all one kind (a sign-in).
- **"Required" or "Optional" as supporting text**; when most fields are required, mark the optional ones.
- **An asterisk** on each required field, with an explanation of the asterisk, ideally in the same colour.

**The accessible name includes the asterisk** when the label has one ([asterisks in required fields](../sources/m3/components_text-fields.md#asterisks-in-required-fields)).

## Errors

- **Inline at the field, in place of its supporting text, saying how to fix it**; checkboxes and radio buttons get a message next to them ([feedback placement → field errors](feedback-placement.md#field-errors)).
- **All errors at once**, so everything can be fixed before trying again ([dialogs → error messages](../sources/m3/components_dialogs.md#error-messages)).
- **A failure unrelated to the fields** (no network) goes in a basic dialog when submitting fails ([same](../sources/m3/components_dialogs.md#error-messages)).
- **Space the fields at least 20 apart** so an error or supporting text doesn't move what's around; a longer error may wrap when the spacing adjusts ([space for text between standard fields](../sources/m3/components_text-fields.md#space-for-text-between-standard-fields), [error text](../sources/m3/components_text-fields.md#error-text)).

## Submitting

- **The submit button is a filled button.** It's the final or unblocking step, and the screen's one high-emphasis button. Cancel or Back is an outlined or text button beside it, not stacked under it when there's room ([all buttons → choosing buttons](../sources/m3/components_all-buttons.md#choosing-buttons), [hierarchy](../sources/m3/components_all-buttons.md#hierarchy), [placement](../sources/m3/components_all-buttons.md#placement)).
- **In a dialog**: the confirming action may be disabled until a choice is made; **the dismissing action never is** ([dialogs → buttons](../sources/m3/components_dialogs.md#buttons)).
- **A form in a dialog**: on compact, a form with typing uses a full-screen dialog (a basic dialog from medium up). Its confirm label says what happens (Send, Create), **never Done, OK or Close**; closing with unsaved changes asks first ([dialogs → full-screen dialog](../sources/m3/components_dialogs.md#full-screen-dialog), [containment → dialogs](../components/containment.md#dialogs)).
- **While submitting**, a progress indicator can sit in the pressed button ([feedback placement → waits](feedback-placement.md#waits)).

## Layout

- **Full width only on compact**; from medium up, fields sit within flexible margins, containers, columns or panes, and **never across the full width** of expanded and larger windows ([text fields → usage](../sources/m3/components_text-fields.md#usage), [large screen layouts](../sources/m3/components_text-fields.md#large-screen-layouts)).
- **Contrast**: label and input text **4.5:1** against the background and container, icons **3:1** ([text fields → interaction & style](../sources/m3/components_text-fields.md#interaction--style)).

## Accessibility

- **Tab** reaches a leading icon button, then the field; disabled fields are skipped ([text fields → keyboard navigation](../sources/m3/components_text-fields.md#keyboard-navigation)).
- **Supporting text is the field's description** (`aria-describedby`); an error uses the **alert** role; the counter reads current and total ("148 of 200 characters entered") ([supporting text](../sources/m3/components_text-fields.md#supporting-text), [errors](../sources/m3/components_text-fields.md#errors), [counters](../sources/m3/components_text-fields.md#counters)).
- **Icon buttons are named by what they do** and change name with state (Show password, Hide password); a status icon by its status (Error) ([icons & buttons](../sources/m3/components_text-fields.md#icons--buttons)).
