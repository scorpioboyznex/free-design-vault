<div align="center">

<img src="assets/banner.jpg" alt="free-design-vault — Scorpio Boyz Nex" width="100%">

# free-design-vault

**Stop paying $399 for design prompts.**

Curated **free** website themes, original design prompts, backgrounds, inspiration and tools —
every entry with a **clear license**, attribution rule, and verification date.

![License](https://img.shields.io/badge/license-MIT-22d3ee)
![Entries](https://img.shields.io/badge/entries-64-22d3ee)
![Price](https://img.shields.io/badge/price-%240-22d3ee)
![CI](https://github.com/scorpioboyznex/free-design-vault/actions/workflows/ci.yml/badge.svg)

**Live showcase with video previews:** https://free-design-vault-site.vercel.app

```bash
git clone https://github.com/scorpioboyznex/free-design-vault.git
```

</div>

## Why this exists

Design prompt libraries went paywall: MotionSites lifetime **$399** (only 3 prompts free),
Jiro **$209**, VividSites **$99** — prices noted 15 Dec 2026, check their sites for current pricing.
This vault is the free counter-move: **$0**, licenses stated up front, no guessing.

## What's inside

| Category | Entries | What you get |
|---|---:|---|
| [themes/](themes/) | 11 | Free website themes & starters, MIT first |
| [prompts/](prompts/) | 13 | Original clean-room design prompts (more landing) |
| [backgrounds/](backgrounds/) | 15 | Backgrounds, patterns, illustrations — linked to official sources |
| [inspiration/](inspiration/) | 6 | Galleries to study (view-only, no asset reuse) |
| [tools/](tools/) | 19 | Icons, fonts, optimizers — free design tooling |

Machine-readable index: [`entries.json`](entries.json). Every entry carries name, official
source link, license, attribution rule, and verification date.

## Curation rules (hard)

1. **License unclear = not included.** No exceptions.
2. **Prompts are original, clean-room.** Nothing copied from MotionSites, Jiro, VividSites,
   or any paywall.
3. **External assets are linked, never rehosted** — except CC0 and our own
   AI-generated originals in `assets/ultra/`, each with a `source.json`
   provenance file and an honest AI/CC0 label.
4. **No invented numbers.** Claims carry a source and a date.
5. Inspiration galleries are **look-and-learn only** — no reuse rights to their assets.

## Adapted & neon-blue edition

11 components from MIT-licensed [Magic UI](https://magicui.design) and
[Motion Primitives](https://motion-primitives.com) are merged into this vault,
recolored to Scorpio Boyz Nex neon blue, renamed `Neon*`, and made drop-in
(no `@/lib/utils` dependency). Each adapted folder carries the upstream
`LICENSE-asal` and a credit README stating exactly what changed.
Non-MIT sources (React Bits, Animate.css) are catalog links only — never copied.


## Ultra assets (new)

Ultra-realistic stills, marked honestly. Test asset #1 is live; the batch
follows only after the pipeline (still → 5s photo-to-video at lowest
resolution → local upscale) is proven end to end.

| Preview | Asset | License |
|---|---|---|
| <img src="assets/ultra/neon-vault-interior/poster.jpg" width="320"> | [Neon Vault Interior](assets/ultra/neon-vault-interior/) — futuristic bank vault, neon blue deposit boxes, 1280×800 | AI-generated original (Nano Banana 3, our prompt), marked AI |

Index: [`assets/ultra/MANIFEST.json`](assets/ultra/MANIFEST.json).

## Sister tools

- [MetaClean](https://github.com/scorpioboyznex/metaclean) — free metadata remover for photos & videos, 100% in your browser.
- [freellmwatch](https://github.com/scorpioboyznex/freellmwatch) — check every free LLM provider's quota, locally.

## Contributing

Found a free resource with a clear license? Open a PR adding it to `entries.json`
(name, official URL, license, attribution, verification date) and the category table.
CI validates structure and checks every link.

## License

MIT © 2026 Scorpio Boyz Nex — *Silent. Loyal. Next.*
Original prompts and code in this repo are MIT. External entries keep their own licenses.
