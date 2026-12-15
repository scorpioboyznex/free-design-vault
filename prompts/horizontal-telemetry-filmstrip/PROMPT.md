# Prompt — Horizontal Telemetry Filmstrip

Build a scroll-driven horizontal filmstrip section: a tall 300vh wrapper pins a full-viewport stage while vertical scroll translates a row of tall telemetry panels sideways via transform, each panel showing a big mono readout, a sparkline drawn with SVG polyline, and a timestamp. A progress hairline at the bottom fills proportionally, and panel numbers update in a fixed corner counter. Colors: graphite #101418 background, panels #171D23 with white/10 borders, one signal-green #3DDC84 accent. Typography: mono for all data, heavy sans for panel titles. Responsive: below 640px panels become 85vw wide with native horizontal snap scrolling instead of pinning. Reduced-motion: disable pinning and translation, present panels in a vertical stack.

---

Original clean-room prompt by Neon High for free-design-vault, MIT
