# Prompt — CyberGrid AI SaaS Starter

Build a production-grade AI SaaS landing page in **Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber** following a **Blue Glowing Cyberpunk** aesthetic.

## Visual & Theme Direction
- Background canvas: Deep void obsidian (`#020617`) with a subtle animated cyan perspective grid (`#00F0FF` at 12% opacity) and radial cobalt bloom (`#2563EB`).
- Primary glow: Electric cyan (`#00F0FF`) and neon azure (`#38BDF8`) used strictly on interactive edges, active states, and HUD corner accents.
- Typography: `Space Grotesk` for bold display headings, `Inter` for clean UI copy, and `JetBrains Mono` for telemetry badges and code snippets.

## Sections to Build
1. **Floating HUD Navbar:** Translucent glass bar (`rgba(7,17,38,0.72)`, `backdrop-blur-md`, `1px solid rgba(0,240,255,0.22)`), brand wordmark with glowing cyan node, 4 links, `⌘K` search pill, and neon-bordered primary CTA.
2. **Hero Section (Full Viewport):** Split or centered layout with an interactive React Three Fiber wireframe sphere / data core rotating smoothly on scroll, bold headline, concise subcopy, dual CTAs, and live telemetry strip.
3. **Interactive Feature Bento Grid:** 4 asymmetric glass cards with cursor-tracking cyan radial spotlight border hover effects.
4. **Live Architecture / Workflow Section:** Animated glowing beam connecting 3 nodes (Prompt -> Build -> Ship).
5. **Pricing Matrix:** 3 tiers with highlighted center card featuring a continuous rotating cyan border beam.
6. **Footer:** Minimal 4-column cyberpunk grid footer with glowing status indicator (`ALL SYSTEMS OPERATIONAL`).

## Quality Rules
- Respect `prefers-reduced-motion` and keep 60fps performance on mobile.
- Zero purple/pink generic AI gradients; keep the palette strictly Obsidian + Electric Cyan + Cobalt Blue.
