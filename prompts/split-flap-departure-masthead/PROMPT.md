# Prompt — Split-Flap Departure Masthead

Build a full-viewport hero section styled as a matte railway departure board on #0B0E11. Layout: top hairline status bar with tabular route codes, then a left-aligned display headline built from individual split-flap tiles, each letter flipping via staggered 60ms rotateX transitions on load and cycling through three destination phrases every 4 seconds. Right column holds a mono-spaced timetable list with hairline row rules. Colors: off-white #F2F0E9 text, single signal-amber #E8A020 accent for active rows, no gradients. Typography: heavy grotesque for tiles, ui-monospace for codes. Responsive: tiles shrink with clamp() and timetable stacks below at 375px without overflow. Respect prefers-reduced-motion by rendering final text statically with zero flipping or cycling.

---

Original clean-room prompt by Neon High for free-design-vault, MIT
