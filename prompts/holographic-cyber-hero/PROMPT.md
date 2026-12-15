# Prompt — Holographic Cyber Orb Hero

Generate a full-viewport (`min-h-screen`) Hero Section component in **React + TypeScript + Tailwind CSS + React Three Fiber**.

## Visual Blueprint
- **Background:** `#020617` void with a subtle CSS perspective grid fading at the horizon and a soft radial blue glow (`#00F0FF` / `#2563EB`).
- **3D Centerpiece:** A translucent wireframe + Fresnel-glow cyan sphere floating behind the headline, subtly distorting with Perlin noise and tracking pointer movement smoothly (`lerp`).
- **HUD Framing:** Minimalist 12px cyan corner brackets at the four corners of the hero container, with live monospace coordinate telemetry (`SYS.ONLINE // 60FPS`).
- **Foreground Copy:** High-contrast headline (`clamp(2.75rem, 6vw, 5.25rem)`) with subtle cyan text-shadow, concise 2-line subtitle, primary glowing cyan CTA button, and secondary ghost button.
- **Fallback:** Clean CSS radial orb fallback if WebGL is unavailable or `prefers-reduced-motion` is active.
