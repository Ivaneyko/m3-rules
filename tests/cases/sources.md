# Cases: reading sources

## A question the rules cover

**Task**: "How tall is a small app bar?"

**The answer must**:
- answer from the rule file (64, [navigation → app bars](../../components/navigation.md#app-bars)).

**The answer must not**:
- open anything in `sources/` ([SKILL → reading sources](../../SKILL.md#reading-sources)).

## A question the rules leave open

**Task**: "What are the outer corners of connected text fields?"

**The answer must**:
- say the rules leave it open (16 in the specs picture, while the site's token table gives standard fields 12 and has no connected-field token) ([inputs → text fields](../../components/inputs.md#text-fields));
- if it wants to check further, first ask the user, naming the file and a section of it (`sources/m3/components_text-fields.md` → *Customizing text fields* or *Connected text fields*), and wait ([SKILL → reading sources](../../SKILL.md#reading-sources)).

**The answer must not**:
- read a whole page, the whole folder, or search all of `sources/` without asking;
- leave out the `Sources read:` line after reading a section.
