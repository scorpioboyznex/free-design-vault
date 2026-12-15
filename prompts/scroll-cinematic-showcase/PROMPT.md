# Prompt — Scroll-Driven 3D Product Film

Build a pinned 3-chapter scroll storytelling section using **React, Tailwind CSS, GSAP ScrollTrigger, and React Three Fiber**.

## Mechanics
- Pin a full-screen 3D canvas stage on the right (60% width on desktop, stacked on mobile) while 3 narrative cards scroll smoothly on the left.
- As the user scrolls from Chapter 1 -> Chapter 2 -> Chapter 3, smoothly interpolate the 3D camera orbit, object rotation, and electric-blue rim light intensity.
- Include a vertical neon-cyan progress rail with chapter markers (`01`, `02`, `03`) in `JetBrains Mono`.
- Provide a clean procedural 3D placeholder mesh (sleek beveled hardware chassis) with clear comments showing where to swap in a custom `.glb` model via `useGLTF`.
