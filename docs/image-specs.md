# Image generation specs — forge-website

Every visual asset the site needs, specified for generation. Each entry has a
placeholder already wired into the site — replacing one is a file swap, nothing
else. Palette and mood are shared across all assets so the set reads as one
forge.

## Shared art direction (apply to every image)

- **Mood:** industrial forge at night — deep charcoal darkness, molten amber
  light, ember sparks, thin blueprint precision lines. Premium, not noisy.
- **Palette:** background `#0b0a08`–`#141210` (warm near-black); primary light
  `#ff7a1a` (molten ember); secondary `#f5a623` (amber), `#e2531d` (flame),
  `#ffc964` (spark highlight). No blues, no greens, no purples.
- **Texture:** fine grain/forge soot acceptable; avoid photorealistic people,
  avoid cartoonish robots, avoid clipart.
- **Negative space:** keep compositions breathable — these sit inside quiet
  dark layouts.

---

## 1. `control-layer` — concept illustration (REQUIRED)

- **Replaces:** `public/images/control-layer.svg` (placeholder currently live
  in the "missing layer" section, right column)
- **Final format:** PNG or WebP, **1120×1120 px** (rendered at 560, so 2x for
  retina). Square. Name the file `control-layer.png` (or `.webp`) and update
  the `<img src>` in `src/pages/index.astro` — one line.
- **Subject:** a dark repository core — imagine a crucible or a molten ingot
  shaped subtly like a hexagonal git-commit node — glowing amber at the center
  of the frame. Around it, thin dashed orbit rings (blueprint style, low
  opacity). On the rings, small interchangeable satellites: abstract tokens
  representing AI agents, LLM models, IDEs — simple geometric glyphs (a
  spark, a cube, a chip, a terminal cursor block), NOT brand logos.
- **Key idea the image must communicate:** the center is permanent and hot;
  the orbiting parts are small, many, and replaceable.
- **Detail:** ember particles drifting upward from the core; faint blueprint
  grid fading toward edges; vignette so edges melt into `#0b0a08` (the image
  blends into the page background).
- **Text in image:** none.

## 2. `og-card` — social sharing card (REQUIRED)

- **Replaces:** `public/images/og-card.svg` (referenced from
  `src/layouts/Base.astro` `<meta property="og:image">`)
- **Final format:** PNG, exactly **1200×630 px** (the Open Graph standard).
  Name it `og-card.png` and update the meta path in `Base.astro`.
- **Subject:** the same forge atmosphere as the illustration, wide format.
  Large bold headline set in a geometric grotesque (Space Grotesk or
  similar): line one "AI agents write the code." in warm off-white
  (`#f5f0e8`); line two "Forge keeps the project engineered." in an
  amber-to-flame gradient (`#ffc964 → #ff7a1a → #e2531d`).
- **Detail:** ember sparks rising along the bottom edge; thin blueprint grid
  fading out toward the top; small flame logomark in a corner optional.
- **Text in image:** the headline above, exactly as written. Nothing else —
  no URL, no "npm install".

## 3. `hero-texture` — hero background atmosphere (OPTIONAL upgrade)

- **Not wired yet.** The hero currently carries itself on canvas ember
  particles + gradients, which already works. This texture is an optional
  depth upgrade layered underneath.
- **Final format:** WebP or JPG (photographic texture compresses poorly as
  PNG), **2560×1440 px** minimum. Drop it at `public/images/hero-texture.webp`.
- **Subject:** an extreme wide dark abstract — blacksmith forge depth-of-field
  bokeh: out-of-focus ember sparks and molten glow concentrated in the bottom
  third, upper two thirds almost pure warm black (`#0b0a08`). Very low
  contrast, very dark overall — it sits behind white headline text.
- **To wire it in** (one CSS edit in `src/styles/home.css`, `.hero` rule —
  add the image as the topmost background layer):
  ```css
  background:
    linear-gradient(rgba(11, 10, 8, 0.55), rgba(11, 10, 8, 0.75)),
    url("/images/hero-texture.webp") center / cover no-repeat,
    radial-gradient(ellipse 90% 55% at 50% 110%, rgba(226, 83, 29, 0.16), transparent 60%),
    var(--color-bg);
  ```

## 4. `favicon` — already solved in code

The favicon is an inline hand-drawn SVG flame (`public/favicon.svg`) matching
the nav logomark — no generation needed. Regenerate only if the brand mark
itself is redesigned.

---

## Generation notes

- If the generator supports negative prompts: no text except where specified,
  no people, no photorealistic hands/hammers/anvils clichés (the forge is a
  metaphor here, not a blacksmith documentary), no blue/purple neon cyberpunk.
- Consistency trick: generate the control-layer illustration first, then use
  it as a style reference/seed for the og-card so both share the same ember
  physics and palette.
