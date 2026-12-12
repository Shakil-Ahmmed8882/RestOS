# Fixy chat mascot (locked, background-free)

Locked 2026-12-10 (chat-icon rows). The LOCKED part is the mascot glyph only: shape, face, accessory, proportions.
NOT locked: the background disc, colour field, badge, shadow, size. Those change per project and per use.

Files (24x24 viewBox, transparent background, no disc, no badge):
- `fixy-<name>-on-color.svg`: white body + ink eyes. Put it on any brand colour/gradient disc (mint-to-blue, blue, warm, ink...).
- `fixy-<name>-on-light.svg`: blue body + white eyes, for white/light surfaces with no disc.
Names: clean (round-4 #01), antenna (#02), blush (#03), happy (#04), waving (#09), peeking (#12; must sit in a circular disc, it is clipped to it).

Rules so it never loses quality:
- Keep the glyph at 62-74% of its disc diameter, centred. Never stretch non-uniformly.
- Do not change the face, proportions, or accessory. Colours of disc/badge/shadow are free; the glyph colours are the two modes above.
- Below 32 px use clean / antenna / happy (blush and peeking lose detail).
- Count badge, ring, glow and page context are added by the screen, never baked into the icon.
- No wrench.
Source: `source/_icons4.mjs` (`glyphSvg(n, mode)`), regenerate with `node source/export-fixy.mjs`.
