---
name: viz-it
description: Build a self-contained single-file HTML document with inline SVG diagrams, search, and a light/dark theme that explains a software architecture or systems concept. Use this skill whenever the user wants a diagram, visual explanation, walkthrough, architecture overview, flow, sequence, data-model map, or root-cause write-up of anything technical (services, integrations, pipelines, protocols, platform internals, how a system behaves), even if they never say "HTML" or "diagram". Also use it to update or extend a document previously made this way. Do not use it for short answers, simple definitions, slide decks, PDFs, or Word documents.
---

# viz-it

Produces one HTML file that explains a technical topic with diagrams the reader can search and read in light or dark. The file has no dependencies, so it opens offline and can be emailed or dropped in a wiki.

The look, the theme toggle, search, and the SVG class vocabulary are prebuilt in `assets/base.html`. Spend effort on choosing the right diagram and getting its content right, not on rebuilding chrome.

## Workflow

1. **Decide whether a diagram earns its place** (see "When not to diagram"). If the answer is a short explanation, give it in the reply and stop.
2. **Pick the diagram type** from the table below, and the layout (see "Layouts").
3. **Read the references you need:** `references/style-guide.md` always (color rules, document structure, search), and `references/svg-recipes.md` for the type you chose (sizing rules and a worked skeleton).
4. **Assemble the file** (see "Assembly").
5. **Write the content,** following the document structure in the style guide.
6. **Deliver** by writing the file to `/mnt/user-data/outputs/<descriptive-name>.html` and sharing it the way this environment shares files.
7. **Reply with one line on the diagram choice** (see "Reporting the choice").

## Choosing the diagram type

Choose by the question the reader is asking, not by what is easiest to draw.

| The reader is asking... | Use | Recipe |
|---|---|---|
| What happens, in what order, across different actors? | Swimlane (one lane per actor, time left to right) | §3 |
| How long does each step take, or what overlaps with what? | Timeline drawn to scale, with an axis | §4 |
| What decides the outcome? | Flowchart with decision diamonds | §5 |
| How does work move through stages, and where does it loop back? | Process flow with a loop-back arrow | §6 |
| What are the pieces and how do they connect? | Component / architecture boxes | §7 |
| How do these record types or entities relate? | Entity map; use the split-pane module at about 8+ entities | §8 |
| What states can this be in, and what moves it between them? | State machine | §8 |
| What sits on top of what? | Layered stack | §8 |

**When two types fit, pick one and build it. Do not ask the user which they prefer.** A wrong pick is cheap to redo. Break ties like this:

- Choose the type whose axis matches what the reader is confused about. A bug about ordering and timing wants a swimlane with a time axis, even though the same logic could be a flowchart.
- Swimlane beats flowchart when more than one actor is involved. Flowchart beats swimlane when the logic branches and the actor does not change.
- Architecture boxes show structure; a swimlane of the same system shows behavior. For "how does X work" behavior usually wins; for "what is X made of" structure does.

Several diagram types in one document is normal (an overview, then a closer look at the part that matters). Each diagram still answers one question.

## When not to diagram

- Fewer than about three moving parts, or a definition.
- A purely linear list of steps. Use a numbered list (or pair a small process flow with one, as the sandboxes-style example does).
- Facts that are really a grid, such as comparisons or field mappings. Use a table.
- The person wants the answer in the conversation, not a document.

## Layouts

Pick the layout from how the document will be read.

| Layout | When | Modules to add |
|---|---|---|
| **Linear article** (default) | A walkthrough read top to bottom: a figure per section, with captions | none |
| **Collapsible reference** | Many independent sections the reader jumps between (meeting prep, runbooks, options) | `expand-collapse` |
| **Split-pane explorer** | An entity map where each box needs its own explanation | `split-pane` (and `class="wide"` on `<body>`) |

Each module's folder has a `README.md` with the content pattern it expects. Add a module only when the layout calls for it; do not add modules speculatively.

## Assembly

Assemble by copying, not by regenerating chrome.

1. Copy `assets/base.html` to a working file.
2. Replace `{{TITLE}}` (appears in `<title>` and the `h1`) and `{{SUBTITLE}}`.
3. For each module, paste its files at the matching marker in the base:
   - `style.css` at `/* MODULE:css */`
   - `toolbar.html` at `<!-- MODULE:toolbar -->` (if the module has one)
   - `script.js` at `/* MODULE:js */`
   - `markup.html` (split-pane) replaces `<!-- CONTENT -->`
4. Put the document content at `<!-- CONTENT -->`.
5. Delete any marker comment left unused.

Do not edit the tokens, the theme script, or the search script in the base to suit one document. If something in the base is wrong or missing, say so to the user: it is a change to the skill, not to the document. Colors a diagram needs beyond the three tiers are defined in a `:root` block inside the document (see the style guide).

## The rules that matter most

These are in the style guide with their reasons. In short:

- **Three emphasis tiers (`hi`, `mid`, `lo`), meaning set per document in a legend.** `hi` is used rarely, once per diagram. The reader is colorblind, so every tier needs a second cue (stroke weight, a word), and text inside shapes is always ink.
- **One diagram, one question,** roughly 12 to 15 elements at most; split otherwise.
- **Every figure has a caption that says what to look at, and every SVG has an `aria-label`.**
- **Size labels before placing them,** using the width rules in `svg-recipes.md`. Clipped or overlapping labels are the usual defect in hand-placed SVG.
- **Unique marker ids** per diagram.
- **Make sure the terms a reader would search for appear in visible text,** or add `data-search-extra`.
- **No external resources** of any kind.

## Reporting the choice

After building, tell the user in the reply, in one or two sentences, which diagram type you chose, why, and the main alternative, so they can redirect you without a round trip. For example: "Used a swimlane since this is about ordering across three actors; say the word if you'd rather see it as a flowchart." Keep the reason out of the document itself, where it would be meta-commentary. Do not ask the user to choose before building.

## Updating an existing document

When the user asks to change a document made with this skill, edit that file in place and keep its structure, tokens, and modules. Re-read the style guide before adding diagrams so new ones match. If the file predates this skill and uses different class names, follow its existing conventions rather than mixing the two.

## Files

- `assets/base.html`: the template (tokens, theme toggle, search, components, SVG classes, print styles)
- `assets/modules/expand-collapse/`: collapsible sections with expand/collapse controls
- `assets/modules/split-pane/`: diagram on the left, per-node detail on the right
- `references/style-guide.md`: color rules, diagram conventions, document structure, component markup, search corpus
- `references/svg-recipes.md`: sizing rules and worked skeletons for each diagram type
