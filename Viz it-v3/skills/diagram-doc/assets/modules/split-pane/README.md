# split-pane

Use for entity maps and other diagrams where each box needs its own explanation: roughly 8 or more related things, such as record types, services, or components. The diagram sits on the left, and clicking a box shows that box's detail on the right. Skip it when the diagram stands on its own.

## Install
| File | Paste at |
|---|---|
| `style.css` | `/* MODULE:css */` |
| `markup.html` | `<!-- CONTENT -->` (replace the placeholder nodes and details) |
| `script.js` | `/* MODULE:js */` |

Also add `class="wide"` to `<body>` so the two panes get more room than the 960px article width.

## Content pattern
- Each clickable box is `<g class="node" data-node="id" tabindex="0" role="button" aria-label="Name">`. **The shape must be the first child of the group**, because the selected outline is applied to it. Give the shape a tier class (`lo`, `mid`, `hi`) or `box`.
- Each node has a matching `<section data-detail="id">` in the right pane. Ids must match exactly.
- The first node is selected on load.
- Connector lines go outside the node groups, drawn first so boxes sit on top.

## Search
Text in every detail card is searchable even while hidden. Stepping to a match inside a hidden card selects that card's node first, so the reader always sees the match. Node labels are SVG text and highlight with a halo like any other diagram.

## Colors
Nodes use the same three tiers as everywhere else, and the same rules apply: the tier meaning goes in a legend, and a second cue (stroke weight, a word) backs up the color. If the map has more categories than three tiers can carry, the caller chooses the extra colors. Define them as `light-dark()` pairs (solid plus soft tint) in a `:root` block in the document, give each its own stroke weight or marker, and add them to the legend. Prefer neutrals and line styles first.
