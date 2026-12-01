# SVG recipes

Skeletons for the diagram types in SKILL.md. Copy one, change the labels and positions, and keep the class vocabulary from `base.html` (`.box`, `.lo`, `.mid`, `.hi`, `.quiet`, `.ln`, `.ln-hi`, `.mk`, and so on). Never hard-code fills or strokes, because the classes are what make a diagram follow the theme.

The tiers used in these skeletons are illustrative. In a real diagram, `hi` goes on the one thing the reader should notice, and the legend says what each tier means.

## Contents
1. Sizing and spacing rules (read first)
2. Arrowheads
3. Swimlane
4. Timeline drawn to scale
5. Flowchart
6. Process flow with a loop-back
7. Component / architecture boxes
8. Types without a recipe yet

## 1. Sizing and spacing rules

Labels are placed by hand, so clipped or overlapping text is the most likely defect. Size things before placing them:

- **Text width.** At 12px, estimate 6.5px per character; at 11px, 6px. A box must be at least `characters x 6.5 + 20` wide for its longest line. "Request accepted" (16 characters) needs about 124px.
- **Padding.** Keep at least 10px between text and its box edge.
- **Long labels wrap, boxes do not grow.** Split a label onto a second line (16px line spacing, titles at 12px, detail lines at 11px) rather than widening a box until the layout breaks. Two lines is the limit; if it needs three, shorten the label and move the detail into the caption or prose.
- **Gaps for arrows.** Leave at least 30px between boxes that an arrow connects, and end the arrow on the box edge. For elbow connectors, put the bend halfway through the gap.
- **Line labels.** Place a label 6px above a horizontal line or 8px to the side of a vertical one, in `.m .sm`. A label must not sit on top of another line.
- **Centering.** Use `text-anchor="middle"` with `x` at the center of the box, and put the first baseline at about `box.y + box.height / 2 - 3` for one line or `- 10` for two.
- **Canvas.** Use `viewBox` widths of 900 to 980 for wide diagrams (the `.fig` wrapper scrolls sideways below 680px) and keep content at least 12px inside the edges. Compute the height from the lowest element plus 20px.
- **Unique ids.** Every `<marker id>` on a page must be unique. Prefix them per diagram (`sw-ah`, `fc-ah`), because two diagrams sharing `a1` break each other.
- **One accessible description.** Every `<svg>` gets `role="img"` and an `aria-label` that says what the diagram shows in a sentence or two, including the relationships, not just the title.

## 2. Arrowheads

Define one marker per tier you use. Paste into each diagram's `<defs>` with a unique prefix.

```svg
<defs>
  <marker id="p-ah"     viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk"     d="M0,0 L10,5 L0,10 z"/></marker>
  <marker id="p-ah-hi"  viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk-hi"  d="M0,0 L10,5 L0,10 z"/></marker>
  <marker id="p-ah-mid" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk-mid" d="M0,0 L10,5 L0,10 z"/></marker>
  <marker id="p-ah-lo"  viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk-lo"  d="M0,0 L10,5 L0,10 z"/></marker>
</defs>
```

Use with `marker-end="url(#p-ah)"` on a `.ln` line or polyline.

## 3. Swimlane

Answers "what happens, in what order, across different actors?" One lane per actor, time left to right. Each step sits in its actor's lane; elbow connectors carry the hand-offs. Lane height 90 gives room for a two-line box (44 tall) with space around it.

```svg
<svg viewBox="0 0 980 280" role="img" aria-label="Swimlane of a write request. The client sends a request, the service validates it, the store writes it (the slow step), the service responds, and the client receives the result.">
  <defs>
    <marker id="sw-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk" d="M0,0 L10,5 L0,10 z"/></marker>
  </defs>
  <!-- lane labels and dividers -->
  <text x="12" y="38" class="b">Client</text>   <text x="12" y="54" class="m sm">browser</text>
  <text x="12" y="128" class="b">Service</text> <text x="12" y="144" class="m sm">API</text>
  <text x="12" y="218" class="b">Store</text>   <text x="12" y="234" class="m sm">database</text>
  <line class="div" x1="12" y1="90"  x2="968" y2="90"/>
  <line class="div" x1="12" y1="180" x2="968" y2="180"/>

  <!-- steps: 120 wide, 40 apart; lane centers at y = 45, 135, 225 -->
  <rect class="box" x="200" y="23"  width="120" height="44" rx="6"/>
  <text x="260" y="42" text-anchor="middle">Send request</text><text x="260" y="58" text-anchor="middle" class="m sm">1</text>

  <rect class="box" x="360" y="113" width="120" height="44" rx="6"/>
  <text x="420" y="132" text-anchor="middle">Validate</text><text x="420" y="148" text-anchor="middle" class="m sm">2</text>

  <rect class="hi"  x="520" y="203" width="120" height="44" rx="6"/>
  <text x="580" y="222" text-anchor="middle" class="b">Write</text><text x="580" y="238" text-anchor="middle" class="sm t-hi">3 · slow step</text>

  <rect class="box" x="680" y="113" width="120" height="44" rx="6"/>
  <text x="740" y="132" text-anchor="middle">Respond</text><text x="740" y="148" text-anchor="middle" class="m sm">4</text>

  <rect class="box" x="840" y="23"  width="120" height="44" rx="6"/>
  <text x="900" y="42" text-anchor="middle">Receive</text><text x="900" y="58" text-anchor="middle" class="m sm">5</text>

  <!-- hand-offs: right edge, bend in the middle of the 40px gap, left edge of the next box -->
  <polyline class="ln" points="320,45 340,45 340,135 358,135" fill="none" marker-end="url(#sw-ah)"/>
  <polyline class="ln" points="480,135 500,135 500,225 518,225" fill="none" marker-end="url(#sw-ah)"/>
  <polyline class="ln" points="640,225 660,225 660,135 678,135" fill="none" marker-end="url(#sw-ah)"/>
  <polyline class="ln" points="800,135 820,135 820,45 838,45"  fill="none" marker-end="url(#sw-ah)"/>
</svg>
```

## 4. Timeline drawn to scale

Answers "how long does each step take, or what overlaps with what?" Pick a scale (here 60px per second, origin at x = 170), draw durations as bars whose width is `seconds x 60`, and events as dots at `170 + seconds x 60`. The bar that explains the bug gets `hi`. Always draw the axis, or the scale is a claim the reader cannot check.

```svg
<svg viewBox="0 0 900 170" role="img" aria-label="Timeline in seconds. A first export starts at 0 s and a second at 1 s, both inside the 5 second window in which no link record exists yet; the link record appears at 5 s.">
  <text x="12" y="74" class="b">Link record</text>
  <text x="12" y="90" class="m sm">missing until +5 s</text>

  <rect class="hi" x="170" y="59" width="300" height="22" rx="4"/>            <!-- 5 s x 60px = 300 -->
  <text x="246" y="74" class="sm t-hi">no record yet (5 s)</text>

  <circle class="dot"    cx="170" cy="70" r="6"/>
  <text x="170" y="44" class="sm">A: first export (+0 s)</text>
  <circle class="dot-hi" cx="230" cy="70" r="6"/>                             <!-- 1 s -> x = 230 -->
  <text x="230" y="104" class="sm t-hi">B: second export (+1 s)</text>
  <line class="ln" x1="470" y1="54" x2="470" y2="86"/>
  <text x="478" y="74" class="sm">link created (+5 s)</text>

  <!-- axis: one tick per second-pair, labelled -->
  <line class="ln" x1="170" y1="130" x2="830" y2="130"/>
  <g class="sm">
    <line class="ln" x1="170" y1="126" x2="170" y2="134"/><text x="170" y="150" text-anchor="middle">0 s</text>
    <line class="ln" x1="290" y1="126" x2="290" y2="134"/><text x="290" y="150" text-anchor="middle">2</text>
    <line class="ln" x1="410" y1="126" x2="410" y2="134"/><text x="410" y="150" text-anchor="middle">4</text>
    <line class="ln" x1="530" y1="126" x2="530" y2="134"/><text x="530" y="150" text-anchor="middle">6</text>
    <line class="ln" x1="650" y1="126" x2="650" y2="134"/><text x="650" y="150" text-anchor="middle">8</text>
    <line class="ln" x1="770" y1="126" x2="770" y2="134"/><text x="770" y="150" text-anchor="middle">10</text>
  </g>
</svg>
```

For several rows (one per case), repeat the row block 80px lower each time and share one axis at the bottom.

## 5. Flowchart

Answers "what decides the outcome?" Flow runs top to bottom. A decision is a diamond whose width is the label width + 60 and height about 80; the question inside is yes/no. Label every branch out of a diamond with the answer, in `.b`.

```svg
<svg viewBox="0 0 640 340" role="img" aria-label="Flowchart of a cache lookup. A request arrives; if the item is cached it is returned directly; if not, it is fetched from the origin, stored in the cache, and then returned.">
  <defs>
    <marker id="fc-ah"    viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk"    d="M0,0 L10,5 L0,10 z"/></marker>
    <marker id="fc-ah-lo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk-lo" d="M0,0 L10,5 L0,10 z"/></marker>
  </defs>
  <rect class="box" x="250" y="14" width="140" height="36" rx="6"/>
  <text x="320" y="36" text-anchor="middle">Request arrives</text>
  <line class="ln" x1="320" y1="50" x2="320" y2="90" marker-end="url(#fc-ah)"/>

  <polygon class="box" points="320,92 410,132 320,172 230,132"/>
  <text x="320" y="136" text-anchor="middle">Cached?</text>

  <line class="ln-lo" x1="410" y1="132" x2="468" y2="132" marker-end="url(#fc-ah-lo)"/>
  <text x="439" y="124" text-anchor="middle" class="b">yes</text>
  <rect class="lo" x="470" y="112" width="140" height="40" rx="6"/>
  <text x="540" y="136" text-anchor="middle">Return cached</text>

  <line class="ln" x1="320" y1="172" x2="320" y2="208" marker-end="url(#fc-ah)"/>
  <text x="328" y="196" class="b">no</text>
  <rect class="mid" x="250" y="210" width="140" height="40" rx="6"/>
  <text x="320" y="234" text-anchor="middle" class="b">Fetch from origin</text>

  <line class="ln" x1="320" y1="250" x2="320" y2="278" marker-end="url(#fc-ah)"/>
  <rect class="box" x="250" y="280" width="140" height="40" rx="6"/>
  <text x="320" y="297" text-anchor="middle">Store in cache,</text>
  <text x="320" y="312" text-anchor="middle">then return</text>
</svg>
```

Side-by-side flowcharts for two paths (for example, two code paths with different fixes) go in one SVG with a bold panel title each and a 40px gutter between panels.

## 6. Process flow with a loop-back

Answers "how does work move through stages, and where does it come back around?" Stages run left to right; the loop-back is drawn dashed below the row, from the last stage to the first, with its label above the line. Pair it with a numbered list under the figure for the per-stage detail.

```svg
<svg viewBox="0 0 900 210" role="img" aria-label="Four stages left to right: allocate, build, promote, validate. A dashed line from validate returns to allocate, labelled refresh baseline.">
  <defs>
    <marker id="pf-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk" d="M0,0 L10,5 L0,10 z"/></marker>
  </defs>
  <rect class="lo"  x="20"  y="40" width="170" height="64" rx="8"/><text x="105" y="68" text-anchor="middle" class="b">Allocate</text><text x="105" y="86" text-anchor="middle" class="m sm">from the pool</text>
  <rect class="box" x="250" y="40" width="170" height="64" rx="8"/><text x="335" y="68" text-anchor="middle" class="b">Build</text><text x="335" y="86" text-anchor="middle" class="m sm">in isolation</text>
  <rect class="box" x="480" y="40" width="170" height="64" rx="8"/><text x="565" y="68" text-anchor="middle" class="b">Promote</text><text x="565" y="86" text-anchor="middle" class="m sm">through source control</text>
  <rect class="box" x="710" y="40" width="170" height="64" rx="8"/><text x="795" y="68" text-anchor="middle" class="b">Validate</text><text x="795" y="86" text-anchor="middle" class="m sm">on the shared instance</text>

  <line class="ln" x1="190" y1="72" x2="248" y2="72" marker-end="url(#pf-ah)"/>
  <line class="ln" x1="420" y1="72" x2="478" y2="72" marker-end="url(#pf-ah)"/>
  <line class="ln" x1="650" y1="72" x2="708" y2="72" marker-end="url(#pf-ah)"/>

  <!-- loop-back: down from the last stage, left along the bottom, up into the first -->
  <path class="ln" style="stroke-dasharray:6 5" d="M795 106 V166 H105 V108" fill="none" marker-end="url(#pf-ah)"/>
  <text x="450" y="158" text-anchor="middle" class="m sm">refresh baseline for the next round</text>
</svg>
```

## 7. Component / architecture boxes

Answers "what are the pieces and how do they connect?" Group components in a `.quiet` container with a bold title in its top-left corner, one container per tier or boundary. Draw connections after the containers and before the components so boxes sit on top. Label each connection with what flows over it, not with the word "calls".

```svg
<svg viewBox="0 0 900 290" role="img" aria-label="Three groups left to right. Clients (web and mobile apps) call the API gateway in the Platform group over HTTPS. The gateway hands off to an auth service and a worker. The worker writes to a database and a queue in the Data group; the queue is highlighted as the point of interest.">
  <defs>
    <marker id="ar-ah"    viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk"    d="M0,0 L10,5 L0,10 z"/></marker>
    <marker id="ar-ah-hi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mk-hi" d="M0,0 L10,5 L0,10 z"/></marker>
  </defs>
  <!-- groups -->
  <rect class="quiet" x="20"  y="20" width="200" height="250" rx="8"/><text x="32"  y="42" class="b">Clients</text>
  <rect class="quiet" x="300" y="20" width="300" height="250" rx="8"/><text x="312" y="42" class="b">Platform</text>
  <rect class="quiet" x="680" y="20" width="200" height="250" rx="8"/><text x="692" y="42" class="b">Data</text>

  <!-- connections (before components) -->
  <line class="ln" x1="200" y1="85" x2="328" y2="85" marker-end="url(#ar-ah)"/>
  <text x="264" y="78" text-anchor="middle" class="m sm">HTTPS</text>
  <polyline class="ln" points="200,175 250,175 250,105 328,105" fill="none" marker-end="url(#ar-ah)"/>
  <line class="ln" x1="385" y1="120" x2="385" y2="158" marker-end="url(#ar-ah)"/>
  <line class="ln" x1="515" y1="120" x2="515" y2="158" marker-end="url(#ar-ah)"/>
  <polyline class="ln" points="570,175 640,175 640,95 698,95" fill="none" marker-end="url(#ar-ah)"/>
  <polyline class="ln-hi" points="570,195 640,195 640,215 698,215" fill="none" marker-end="url(#ar-ah-hi)"/>
  <text x="700" y="258" class="sm t-hi">enqueue, no retry</text>

  <!-- components -->
  <rect class="box" x="40"  y="65"  width="160" height="50" rx="6"/><text x="120" y="94"  text-anchor="middle">Web app</text>
  <rect class="box" x="40"  y="150" width="160" height="50" rx="6"/><text x="120" y="179" text-anchor="middle">Mobile app</text>
  <rect class="box" x="330" y="70"  width="240" height="50" rx="6"/><text x="450" y="99"  text-anchor="middle">API gateway</text>
  <rect class="box" x="330" y="160" width="110" height="50" rx="6"/><text x="385" y="189" text-anchor="middle">Auth</text>
  <rect class="box" x="460" y="160" width="110" height="50" rx="6"/><text x="515" y="189" text-anchor="middle">Worker</text>
  <rect class="box" x="700" y="70"  width="160" height="50" rx="6"/><text x="780" y="99"  text-anchor="middle">Database</text>
  <rect class="hi"  x="700" y="190" width="160" height="50" rx="6"/><text x="780" y="219" text-anchor="middle" class="b">Queue</text>
</svg>
```

Keep to three columns. If there are more tiers, split into two diagrams (for example, "request path" and "background processing").

## 8. Types without a recipe yet

These types have no worked example. Build them from the rules in section 1, and once one is finished and approved, add its SVG here as a new recipe.

- **State machine:** one rounded box per state, a labelled arrow per transition (label = the event, with the guard in brackets if any), a filled `dot` for the start. Lay states out in a grid that follows the usual lifecycle left to right, put the loops (retry, reopen) below the main path as in section 6, and avoid crossing lines by reordering states before adding bends.
- **Layered stack:** full-width stacked rectangles, one per layer, with the layer name on the left and what it contains on the right. Neutral `.box` for most layers, one tier for the layer the point is about. Arrows between layers only for exceptions (a layer that skips another).
- **Entity map:** use the split-pane module (`assets/modules/split-pane/`) once there are about eight or more entities that each need an explanation. With fewer, draw the boxes as in section 7 and put the explanations in the prose.
