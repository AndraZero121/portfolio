# DESIGN.md — Urakata (裏方) Design System

> Owner: Andra (AndraZero121). Backend-focused web developer.
> Repo: `AndraZero121/portfolio` (TanStack Start on Vite 8, React 19, Tailwind v4, Biome).

## 0. Agent contract (read first)

1. Read this file before writing or editing any UI. Treat it as the source of truth.
2. If a request conflicts with this file, say so and ask. Do not silently drift.
3. Never invent new colors, fonts, radii, shadows or easings. Use the tokens below.
4. Before finishing any UI task, run the checklist in section 12.
5. When unsure, choose less: fewer elements, fewer colors, less motion, more empty space.

## 1. Identity

**Name:** Urakata (裏方), "the person behind the scenes". Sub-label: *Sumi × Washi* (ink on paper).

**Concept:** A backend developer's portfolio. The work is invisible, so the design is quiet, precise and confident. Black ink on off-white paper (and the inverse in dark mode), one tiny red hanko stamp as the only accent, Japanese typography as structure, not decoration. Empty space (間, *ma*) is a feature.

**Three words:** quiet, exact, deliberate.

**Signature moments (one per view, at most):**
- Enso (円相) circle that draws itself.
- Hanko stamp 「零」 that presses in.
- Vertical kanji column 「裏方」 on desktop.

## 2. Stack and roles

Already in `package.json` (keep, do not add duplicates):

| Package | Role in this design |
|---|---|
| `react` 19, `vite` 8, `@tanstack/react-start`, `@tanstack/react-router` | App, routing, SSR |
| `tailwindcss` 4, `@tailwindcss/vite`, `@tailwindcss/typography`, `tw-animate-css` | Styling, tokens via `@theme`, prose |
| `motion` (`import { motion } from "motion/react"`) | **Primary animation**: reveals, hover, layout, enso, hanko |
| `gsap`, `@gsap/react` | **Only** for scroll-pinned or multi-step timelines (ScrollTrigger, SplitText). Never on the same element as Motion |
| `lenis` | Smooth scroll, one instance at root, off for `prefers-reduced-motion` |
| `lucide-react` | UI icons. Stroke 1.5, size 16/20 |
| `simple-icons` | Tech-stack logos, monochrome (`currentColor`) only |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Variants and `cn()` |
| `sonner` | Toasts, restyled to tokens |
| `vaul` | Mobile drawer / sheet |
| `@inlang/paraglide-js` | i18n (id / en / ja). All visible strings go through messages |
| `@biomejs/biome` | Lint and format. No Prettier/ESLint |
| `drizzle-orm`, `pg` | Data layer. No UI concern |

Recommended additions (small, each with a clear job):

| Package | Why |
|---|---|
| `@fontsource/shippori-mincho`, `@fontsource/zen-kaku-gothic-new`, `@fontsource-variable/jetbrains-mono` | Self-host fonts. Replaces the 8-family Google Fonts `@import` in `src/styles.css` (render-blocking, inconsistent) |
| `radix-ui` (or `@base-ui/react`) | Accessible headless primitives (Dialog, Tooltip, Tabs, Accordion) styled with tokens |
| `zod` (+ `react-hook-form` if a contact form exists) | Validated forms |
| `@tanstack/react-query` (only if client-side data fetching is needed) | Server state |

Do **not** add: `framer-motion` (it is `motion`), `react-icons`, `aos`, `animate.css`, `typed.js`, `particles.js`, Material UI, Chakra, Ant Design, a second icon pack, a second animation library for the same job.

## 3. Tokens

Light is the default. Dark is `.dark` on `<html>` (matches the existing `@custom-variant dark`).

```css
/* src/styles.css */
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@import "tw-animate-css";
@import "lenis/dist/lenis.css";
@import "@fontsource/shippori-mincho/500.css";
@import "@fontsource/shippori-mincho/700.css";
@import "@fontsource/zen-kaku-gothic-new/400.css";
@import "@fontsource/zen-kaku-gothic-new/500.css";
@import "@fontsource-variable/jetbrains-mono";

@custom-variant dark (&:is(.dark *));

:root {
  --paper: #f6f5f1;      /* washi */
  --ink: #0c0c0c;        /* sumi */
  --mute: #6b6a66;       /* secondary text, about 5:1 on paper */
  --hairline: rgba(12, 12, 12, 0.14);
  --hanko: #c4241a;      /* the only accent */
  --hanko-fg: #fff1e8;
  color-scheme: light;
}
.dark {
  --paper: #0a0a0b;
  --ink: #f1efe9;
  --mute: #8d8b85;
  --hairline: rgba(241, 239, 233, 0.16);
  --hanko: #e63a2e;
  --hanko-fg: #fff1e8;
  color-scheme: dark;
}

@theme inline {
  --color-paper: var(--paper);
  --color-ink: var(--ink);
  --color-mute: var(--mute);
  --color-hairline: var(--hairline);
  --color-hanko: var(--hanko);
  --color-hanko-fg: var(--hanko-fg);

  --font-display: "Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif;
  --font-sans: "Zen Kaku Gothic New", system-ui, sans-serif;
  --font-mono: "JetBrains Mono Variable", ui-monospace, monospace;

  --radius-sm: 4px;
  --ease-urakata: cubic-bezier(0.22, 1, 0.36, 1);
}

body { background: var(--paper); color: var(--ink); font-family: var(--font-sans); }
```

**Migration note:** the current `src/styles.css` still holds the TanStack starter palette (`--sea-ink`, `--lagoon`, `--palm`, `--sand`, `--foam`) and imports Poppins, Fredoka, Bricolage Grotesque, Fraunces, Instrument Serif and Manrope from Google Fonts. Delete all of it. Remap the shadcn-style tokens (`--background`, `--foreground`, `--border`, `--ring`, ...) to the tokens above: `--background: var(--paper)`, `--foreground: var(--ink)`, `--border: var(--hairline)`, `--ring: var(--hanko)`.

**Color rules**
- Base is only `paper` and `ink`. Secondary text is `mute`. Lines are `hairline`.
- `hanko` red covers at most about 2% of any screen. Allowed uses: the hanko stamp, hover/active state of primary actions, focus ring, the status dot, one underline emphasis per view. Nothing else.
- No gradients, no glow, no colored shadows, no extra hues, no gray ladders beyond `mute` and `hairline`.

## 4. Typography

| Role | Font | Notes |
|---|---|---|
| Display, headings, all Japanese display text | Shippori Mincho 700 | `leading-[1.1]`, `tracking-[-0.015em]`, `text-balance` |
| Body, UI | Zen Kaku Gothic New 400/500 | body `leading-[1.85]`, max width `34rem` to `40rem` |
| Meta labels, indexes, numbers, code | JetBrains Mono | uppercase, `tracking-[0.2em]`, `text-xs` |

- Fluid sizes with `clamp()`. H1 `clamp(2.5rem, 6.6vw, 5.2rem)`. Body `clamp(.95rem, 1.6vw, 1.05rem)`.
- Only these three families. No Inter, Poppins, Roboto, Space Grotesk.
- Japanese text is always in `<span lang="ja">`. Decorative Japanese is `aria-hidden`.
- Wide letter-spacing (`.16em` to `.4em`) is for Japanese labels only.

## 5. Layout, spacing, shape

- Container `max-w-[1200px]`, side padding `clamp(1.2rem, 4vw, 3.5rem)`.
- Section vertical padding `clamp(5rem, 12vw, 10rem)`. Generous, never cramped.
- Structure with **hairlines** (`border-hairline`, 1px), not cards with shadows.
- Radius: `0` by default (buttons, inputs, images, panels). `4px` max for small chips. `rounded-full` only for the theme toggle and status chip.
- Shadows: none. Elevation is a hairline border or an inversion (ink on paper).
- Alignment: body copy left-aligned. Center only the hero. Prefer asymmetric 12-column layouts with the section index in the margin.
- Section header pattern: mono index `01`, short hairline, English title, Japanese label (`作品`, `経歴`, `連絡`).
- Navigation: **no navbar background or pill.** Brand lockup top-left: logo, `Andra`, `/`, `アンドラ`. Theme toggle top-right.

## 6. Japanese elements

| Element | Rule |
|---|---|
| Enso (円相) | SVG stroke, `pathLength=1`, opacity ≤ .16, behind content, once per page |
| Hanko 「零」 | Red square, 4-5px radius, double inner border, rotated -6deg, one per view, never large |
| Seigaiha (青海波) | Hairline pattern, opacity ≤ .55, masked to the edges, never behind text |
| Vertical text (`writing-mode: vertical-rl`) | Desktop only (≥ 760px), `aria-hidden`, max two columns |
| Katakana name アンドラ | Brand lockup and signatures only |
| 日 / 月 | Theme toggle glyphs |
| Section kanji labels | One short label per section |

Forbidden: torii, sakura, Mt. Fuji, Hokusai wave clipart, rising-sun red circle, anime/chibi, kanji as random decoration, fake or machine-garbled Japanese. Keep every Japanese string in Paraglide messages or `src/content/ja.ts` and mark it for native review before launch.

## 7. Components

Build with `cva` + `cn()` from `#/lib/utils`. Import with the `#/` alias.

- **Button**: variants `solid` (ink bg, paper text), `outline` (1px ink), `ghost`. Radius 0. Hover = background `hanko`, text `hanko-fg`, trailing arrow moves 4px. Focus-visible = 2px `hanko` ring, 3px offset.
- **Link**: ink text, hairline underline, underline turns `hanko` on hover.
- **Status chip**: 7px `hanko` dot with slow pulse (2.2s), mute text. Pulse off for reduced motion.
- **Theme toggle**: pill with two glyph cells (日 / 月), active cell inverted. Persists to `localStorage` (guarded with try/catch), respects `prefers-color-scheme`, no flash: set the class from an inline script in the root route `head`.
- **Toast (sonner)**: paper bg, hairline border, radius 0, mono meta line.
- **Drawer (vaul)**: paper bg, hairline top border, handle is a 32px hairline.
- **Tech icons (simple-icons)**: `currentColor`, mute by default, ink on hover. Never brand colors.
- **Work list**: avoid card grids. Use ruled rows (index, title, stack in mono, year, arrow).

## 8. Motion (Motion first)

- Wrap the app in `<MotionConfig reducedMotion="user">`.
- One shared easing: `[0.22, 1, 0.36, 1]` (`--ease-urakata`). No bounce, no overshoot.
- Durations: micro `0.3s`, reveal `0.9s`, hero sequence up to `2.4s` for the enso draw.
- Animate only `transform`, `opacity`, `stroke-dashoffset`. Never layout properties.
- Reveal pattern: `opacity 0→1`, `y 14→0`; headline words slide up from a clipped mask, `0.08s` stagger.
- Trigger with `whileInView` + `viewport={{ once: true, margin: "-10%" }}`.
- Parallax: only the enso, max 28px, fine pointer only.
- Lenis: single root instance, `lerp: 0.1`. Off for reduced motion and while a modal/drawer is open.
- GSAP: only for ScrollTrigger pins or timelines of 4+ steps. Use `useGSAP` for cleanup.

```ts
// src/lib/motion.ts
export const EASE = [0.22, 1, 0.36, 1] as const

export const reveal = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

export const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})
```

## 9. Anti-slop rules (hard bans)

- Purple/blue/pink gradients, gradient text, glassmorphism, blurred color blobs, glowing borders.
- Emoji as icons or bullets. Icon-in-a-circle feature cards. Three identical cards in a row.
- `rounded-2xl` + `shadow-xl` on everything. Uniform radius everywhere.
- Hero copy like "Welcome to my portfolio", "Passionate developer", "Building the future", "Crafting digital experiences".
- Fake stats, fake testimonials, lorem ipsum, stock avatars, placeholder logos.
- Centered-everything layouts, full-width colored banners, wave/blob dividers.
- Animation on every element, looping decorative motion other than the enso, elastic easing, cursor trails, particle fields.
- Stock component-library look left unmodified (default shadcn card/badge styling).
- More than one accent color, or red used as a large fill.

**Specificity test:** every section must contain something only Andra could have: a real project name, a real stack, a real constraint solved, a real number. If it could be pasted onto any developer's site, rewrite it.

## 10. Voice and copy

- Plain, concrete, short sentences. Say what was built, for whom, with what, and what it achieved.
- Language per locale (`id`, `en`, `ja`) via Paraglide. Japanese is an accent, not a translation of everything.
- No filler adjectives ("cutting-edge", "seamless", "robust", "innovative") unless backed by a measurable claim.
- Headline example: "Quietly building the systems behind the web." / 見えないところで、Webを支える。

## 11. Accessibility and performance

- Text contrast ≥ 4.5:1 (tokens above pass). Visible `focus-visible` ring on every interactive element.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`. Keyboard-operable toggle with `aria-label`.
- Decorative SVG/kanji: `aria-hidden="true"`. Images have `alt` and explicit `width`/`height`.
- Fonts self-hosted, `font-display: swap`, only the weights listed in section 4.
- Pages render fully without JS motion: content visible by default, animation is progressive.
- Lighthouse targets: Performance ≥ 90, Accessibility ≥ 95.

## 12. Agent checklist (run before every commit)

- [ ] Only tokens from section 3. No raw hex in components.
- [ ] Only the three fonts. Japanese text has `lang="ja"`.
- [ ] Red appears only where section 3 allows.
- [ ] Radius ≤ 4px (except toggle/status chip). No shadows. No gradients.
- [ ] One signature moment per view at most.
- [ ] Motion uses the shared easing and `MotionConfig reducedMotion="user"`.
- [ ] No banned pattern from section 9. Specificity test passed.
- [ ] Light and dark both checked.
- [ ] `biome check` passes. Imports use `#/`.

## 13. File conventions

```
src/
  components/
    ui/          # button, chip, link, toggle (cva + tokens)
    motion/      # Reveal, SplitWords, Enso, Hanko
    sections/    # Hero, Work, About, Contact
  content/       # ja.ts, projects.ts (real data only)
  lib/
    utils.ts     # cn()
    motion.ts    # EASE, reveal, stagger
  routes/        # TanStack Router file routes
  styles.css     # tokens only, see section 3
```

Reference implementation: the Urakata hero (enso, seigaiha edge pattern, 裏方 vertical column, hanko 零, top-left brand lockup, 日/月 toggle).
