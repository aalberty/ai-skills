# Style guide

Read this before writing a document's content. It covers color, diagram conventions, document structure, component markup, and what search can find.

## Contents
1. Color: the three emphasis tiers
2. Diagram conventions
3. Document structure
4. Component markup
5. What search can find

## 1. Color: the three emphasis tiers

The palette is warm neutrals plus three emphasis tiers, defined as tokens in `base.html`. The reader of these documents has red-green color blindness, so the tiers are separated by lightness and stroke weight as well as by hue. Color alone must never carry meaning.

| Tier | Strong color | Soft tint | Stroke weight | Typical use |
|---|---|---|---|---|
| `hi` | deep vermilion | pale peach | heaviest (2.6) | the one thing to notice |
| `mid` | gold | pale yellow | medium (1.8) | caution, in between |
| `lo` | teal | pale teal | lightest (1.2) | baseline, normal path |

The tiers are named by emphasis, not meaning, because the same three colors serve good/medium/bad, large/medium/small, and error/warn/info. **Each document decides what its tiers mean and says so in a legend** (or in the caption, for a single small diagram). Default direction when nothing else suggests otherwise: `hi` is the strongest attention, `lo` the calm baseline.

Rules, and why:

- **Text inside shapes is ink.** Gold is too light to read as text, and ink on the soft tints has strong contrast. The exceptions are `t-hi` and `t-lo` for short bold labels directly on the tinted shape or the page, never `mid`.
- **Every tier needs a second cue besides color.** Stroke weight does this in diagrams (it is built into the classes), and a lead word does it in callouts. Add a word, glyph, or label wherever a tier carries meaning, so the reader never has to tell vermilion from gold.
- **Do not rely on the soft tints alone.** Pale fills sit close together in lightness for people with color blindness. The solid stroke, the label, and the legend carry the distinction.
- **`hi` is rare.** One `hi` element or group per diagram. If everything is vermilion, nothing is.
- **Neutrals first.** `--quiet`, `--muted`, `--line`, dashed strokes, and filled-versus-outlined shapes are free distinctions that do not cost a color. Reach for a tier only when the neutral options are not enough.
- **More than three categories: the caller chooses.** The skill ships three tiers and does not provide a categorical palette. When a diagram needs more, define the extra tokens in a `:root` block inside the document, as `light-dark()` pairs (solid plus soft), give each its own stroke weight or marker, and add each to the legend. Keep to as few as the content needs.

**Links and highlights are separate on purpose.** Links are ink-colored with a teal underline. Search highlights are a rose fill (`--find`), and the current match also gets an ink outline (inverted text in SVG). Neither uses a tier color, so a highlight is never mistaken for a status and a link is never mistaken for a highlight.

## 2. Diagram conventions

- **One diagram answers one question.** If it needs more than about 12 to 15 elements, or answers two questions, split it. (This range is a starting estimate from the first examples; adjust it with use.)
- **Fixed directions.** Time runs left to right, flows run top to bottom, and the initiating actor comes first.
- **Say what to look at.** Every `<figure>` has a `<figcaption>` that tells the reader what to notice, not a restatement of every box. The surrounding prose points out the one or two things that matter.
- **Describe the diagram for assistive tech.** Every `<svg>` has `role="img"` and an `aria-label` that states what the diagram shows, including the relationships.
- **Unique marker ids** per diagram, with a prefix (see `svg-recipes.md`, section 1).
- **Size labels before placing them** with the rules in `svg-recipes.md`, section 1. Hand-placed text is where clipping and overlap come from.
- **Wide diagrams scroll inside their own box.** The `.fig` wrapper handles this; put the SVG in it and set a `min-width` on the SVG only if 680px is wrong for the drawing.
- **No external resources.** No web fonts, CDN scripts, or remote images. The file must work offline as a single file.

## 3. Document structure

- **Title and subtitle.** The `h1` names the question the document answers ("Why one record gets two tickets"), not just the topic. The subtitle says what it covers and, where useful, what state it is in; a `.tag` can mark status ("fix proposed, not yet tested").
- **Short version first** for explanatory or investigative documents: two to four bullets that someone who reads nothing else could act on.
- **Sections in the order the reader needs them.** Number the `h2`s only when the content really is a sequence or the text refers to them by number.
- **Each section leads with the claim, then the figure, then the caption.** A diagram should never be the first thing in a section with no sentence saying why it is there.
- **Evidence and confidence.** For root-cause and investigation write-ups, close with a three-row table: what is proven (and from what), what is inferred, and what was not checked. It tells the reader how much weight to put on the conclusions.
- **Keep chrome plain.** No decorative eyebrows, all-caps labels, gradients, or per-section accent colors. Structure (headings, borders, numbering) should carry information; emphasis color belongs to the diagram tiers.
- **Do not copy an earlier document's content.** Reuse structure and conventions only.

## 4. Component markup

Figure with legend:
```html
<figure>
  <div class="fig">
    <svg viewBox="0 0 900 300" role="img" aria-label="...">...</svg>
  </div>
  <figcaption>What to look at in this figure.</figcaption>
</figure>
<ul class="legend">
  <li><i class="sw lo"></i>Normal path</li>
  <li><i class="sw mid"></i>Degraded</li>
  <li><i class="sw hi"></i>Needs attention</li>
  <li><i class="sw quiet"></i>Not part of the flow</li>
</ul>
```

Callout (the bold lead word is the non-color cue; tiers are `lo`, `mid`, `hi`, or none for neutral):
```html
<div class="note hi"><b>Problem.</b>One or two sentences.</div>
```

Status tag: `<span class="tag">draft</span>`. Inline code: `<code>name</code>`. Link: a plain `<a href>`.

Evidence table:
```html
<table>
  <tr><th>Proven</th><td>What the logs or tests showed.</td></tr>
  <tr><th>Inferred</th><td>What follows from code and timing but was not confirmed.</td></tr>
  <tr><th>Not checked</th><td>What was out of reach.</td></tr>
</table>
```

## 5. What search can find

The search box in the toolbar searches the document's corpus, defined as follows (the same rules are in a comment above the search code in `base.html`).

- **Searched:** every text node inside `<main id="doc">`: paragraphs, tables, code, figcaptions, and the text of SVG labels.
- **Not searched:** script and style, textarea, the toolbar (it sits outside `<main>`), existing highlights, and anything inside an element marked `data-nosearch`.
- **SVG labels** match per `<text>` element. They highlight with a halo, because an HTML `<mark>` cannot render inside SVG.
- **Words that are not on screen.** Put `data-search-extra="timeout latency error budget"` on a figure (or any element) to make it findable by terms its drawing does not spell out. A match outlines the whole element. Use this for synonyms and for concepts a diagram shows without naming. `aria-label` text is not searched by default.
- **Collapsed sections.** With the expand-collapse module (or any `<details>`), sections that contain a match open and the rest close; the previous state returns when the search is cleared. Content hidden in other ways (tabs, `display: none`) is not reached, except that split-pane detail cards are revealed when a match lands in one.
- **Known limit.** Matching is per text node, so a phrase split across inline elements (`<b>foo</b>bar`) will not match as one term. Keep important terms in one text run, or add them to `data-search-extra`.
- **Keyboard.** `/` focuses the box, Enter and Shift+Enter step through matches, Esc clears. A search needs at least two characters.

When writing a document, check that the terms a reader would plausibly search for appear in visible text somewhere, and add `data-search-extra` where they do not.
