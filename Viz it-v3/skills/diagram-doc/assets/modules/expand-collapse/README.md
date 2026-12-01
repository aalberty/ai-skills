# expand-collapse

Use for reference-style documents made of many independent sections (meeting prep, runbooks, option comparisons) where the reader jumps around rather than reading top to bottom. Skip it for a linear walkthrough.

## Install
| File | Paste at |
|---|---|
| `style.css` | `/* MODULE:css */` |
| `toolbar.html` | `<!-- MODULE:toolbar -->` |
| `script.js` | `/* MODULE:js */` |

## Content pattern
```html
<details class="key" open id="short-name">
  <summary>Section title <span class="tag">optional tag</span></summary>
  <div class="body">
    ...paragraphs, tables, figures...
  </div>
</details>
```
- Add `class="key"` to the sections most readers need first. They get a teal left border, and the "Key sections" button opens only those. If no section has the class, the button removes itself.
- Open the key sections by default and leave the rest closed.
- Search opens sections that contain a match and restores the previous state when cleared.
- Printing opens every section, then puts them back.
