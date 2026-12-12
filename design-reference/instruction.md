# Design reference — instruction

Every row below is a design the owner picked from rendered variations. The PNG is the pixel truth, the spec says
where it goes and where content comes from, and the source holds the exact HTML/CSS that produced the PNG.
Project tokens and taste rules: `brand.md`.

<!-- table -->
| # | Section | Variant | Reference | Spec | Source |
|---|---|---|---|---|---|
| 01 | chat-final-icon | 1 — Solid pink · happy | `reference/chat-final-icon-1.png` | `sections/01-chat-final-icon.md` | `source/chat-final-icon-variants.mjs` |
| 02 | chat-final-popup | 1 — Pinned context chip above input · icon 08 | `reference/chat-final-popup-1.png` | `sections/02-chat-final-popup.md` | `source/chat-final-popup-variants.mjs` |
| 03 | chat-final-page | 1 — Soft accent glow in the thread corner | `reference/chat-final-page-1.png` | `sections/03-chat-final-page.md` | `source/chat-final-page-variants.mjs` |
<!-- /table -->

## Copy-paste prompt (give this to the implementing agent, one session, unattended)

```
Implement the locked designs listed in ./instruction.md, in table order, one commit per row.
For each row read ./brand.md, the row's spec file, its reference PNG and its source file. The PNG is the
pixel truth; the source has the exact values; the spec says which files to touch and where real content comes
from. Never invent copy, numbers, links or icons: use the project's own data. Do not build anything that is not
in a spec. After each row run typecheck + lint (and a screenshot compare if a browser is allowed here), fix your
own errors, commit, then continue without asking. When done, write ./REPORT.md: per row, files changed,
checks run, what was not verified, open questions. Then stop.
```
