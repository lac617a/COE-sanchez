# Handoff — current state and pending work

Last updated: 2026-12-05. Written for any coding agent (Codex, Claude, etc.) that picks up this project.
**Only trust what this file, the code and the data files say. If something is not written here or in
the repo, ask the user — do not guess.** Everything below was checked against the repo on the date above.

## 1. What this is

One static Astro site for **Clínica Odontológica Sánchez Quintero** (brand on the logo: "Odontología
Sánchez Quintero"), Bucaramanga, Colombia:

- Clinic landing: `/`, `/quienes-somos`, `/especialidades`, `/especialidades/[slug]`.
- Patient orthodontic guides (migrated from the old Next.js project in `../guia`): `/guias`, `/guias/[slug]`.
  Old guide URLs (`/cepillado`, `/urgencias`, …) redirect to `/guias/…` (`astro.config.mjs`).

Visual reference: https://coedental.pe/ — copy its layout and behaviour only, never its texts, photos,
figures or testimonials. `CLAUDE.md` (Spanish) has the full design notes; read it.

## 2. Where the facts live (single sources of truth)

| Fact                                                             | File                                                                    | Notes                                                                       |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Clinic name, address, phone, WhatsApp, hours, doctors, Instagram | `src/data/clinic.json`                                                  | Address is **Calle 33 # 28-18** (confirmed by the clinic's Instagram).      |
| Specialty pages                                                  | `src/data/services.ts`                                                  | 9 services. **Draft texts**: the clinic has not approved them.              |
| Photos used on the site                                          | `src/data/photos.ts` (`PHOTOS`, `SERVICE_PHOTOS`) + `src/assets/fotos/` |                                                                             |
| Clinic how-to video slots                                        | `src/data/videos.ts`                                                    | 4 ids, no files yet (see §4.D).                                             |
| Hygiene-kit real photos                                          | `src/data/hygiene-photos.ts`                                            | Empty map; tools show drawings until filled.                                |
| Guide content                                                    | `src/content/guias/*.mdx`                                               | Clinical rules: `../guia/CLAUDE.md` and `../guia/docs/content-research.md`. |
| Clinical parameters                                              | `src/data/clinical-params.json`                                         | Used through `<Param name="…" />` in MDX.                                   |

Never invent clinical data, prices, figures, doctor credentials or patient stories. If a value is
missing, leave a TODO and ask.

## 3. Repository state (read this before touching git)

- Branch `main`. Remotes: `origin` = github.com/profiya/COE-sanchez (private), `public` =
  github.com/lac617a/COE-sanchez (**public**: anything pushed there is visible to anyone).
- Last commit at the time of writing: `0af64b4` (real logo + gold accent).
- **Two agent sessions have been working in this folder at once.** Uncommitted work exists from both:
  - Session A (address fix): `src/data/clinic.json` (street 28-18), `package.json` version `0.0.2`,
    `CHANGELOG.md` (new), `CLAUDE.md` (address line).
  - Session B (video + kit-photo support): `src/data/videos.ts`, `src/data/hygiene-photos.ts`,
    `src/components/content/GuideVideo.astro`, `src/components/content/HygieneKit.astro`,
    `src/components/content/hygiene-kit-guide.tsx`, `src/content/guias/cepillado.mdx`,
    `src/content/guias/primeros-dias.mdx`, `src/data/services.ts` (`videos` field),
    `src/pages/especialidades/[slug].astro`, `src/pages/guias/[slug].astro`, `public/videos/`,
    `src/assets/kit/`, `src/assets/videos/`, and this `docs/` folder + `AGENTS.md`.
- Run `git status` and `git log` first. Do not revert or commit changes you did not make; ask the user.
- Session B's change still needs its semver bump + CHANGELOG entry when it is committed (see §5).

## 4. Pending work

### A. Prices (the clinic's top request)

The clinic **wants prices on the site**. The user confirmed on 2026-12-05 that the prices in the
Instagram "Precios" highlight are current:

| Treatment                               | Price (COP)                                                                                               |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Limpieza dental                         | $150.000                                                                                                  |
| Limpieza + 1 sesión de blanqueamiento   | $250.000                                                                                                  |
| Limpieza + 2 sesiones de blanqueamiento | $350.000                                                                                                  |
| Ortodoncia convencional                 | Cuota inicial $400.000 (payable in 2 instalments) · controles desde $80.000 · tratamientos desde 12 meses |
| Mini tubos                              | Cuota inicial $1.000.000 (2 instalments) · controles desde $140.000 · desde 12 meses                      |
| Autoligado y Zafiro                     | Cuota inicial $1.000.000 (2 instalments) · controles desde $140.000 · desde 12 meses                      |
| AlineaPro (alineadores)                 | Desde $2.000.000; primera valoración gratuita (confirmed by the user)                                    |

- The brace "cuota inicial" includes: limpieza, kit de higiene, radiografías iniciales, montaje superior e inferior.
- Financing: MeddiPay and Welli. AlineaPro's Instagram says the first valuation is free.
- **Open question for the clinic:** valuation price for treatments other than AlineaPro.
- **Rule conflict:** `CLAUDE.md` rule 3 still says "nada de precios". That rule came from the old guide
  project and was **not** verified. Research done on 2026-12-05 found no explicit ban on publishing
  prices in Ley 35 de 1989; what exists: Corte Constitucional C-355/1994 (moderate, informative
  advertising is allowed), art. 30 (fees must not be set to compete with colleagues) and SIC sanctions
  for misleading price information (Estatuto del Consumidor, Ley 1480 de 2011). The articles 51–53 full
  text was not read. When implementing prices, update rule 3 in `CLAUDE.md` accordingly and tell the user
  the clinic should confirm with its legal adviser.
- Recommended display (agreed with the user, not yet built): "desde" prices per treatment + a note
  "El valor final depende del diagnóstico en la valoración". No promotions, no "el más barato".
  Prices go on the clinic pages only, **never in `/guias`** (guides are educational).

### B. New specialties

Requested by Dra. Lorena (via the user): **Ortopedia maxilar**, **Ortodoncia pre y posquirúrgica**,
**Exodoncia de cordales**. Also offered by the clinic according to Instagram but missing on the site:
mini tubos, brackets de zafiro, limpieza, blanqueamiento, implantes, coronas.
Add them to `src/data/services.ts` following the existing shape (`slug`, `category`, `title`,
`summary`, `intro`, `description` 120–155 chars, `icon`, `steps`, `benefits`, `faqs`, `guides`,
optional `videos`). Texts are drafts for the clinic to review: describe what the treatment is in plain
Spanish (usted), no promises, no invented durations or success rates.

### C. Media downloaded from Instagram (not yet on the site)

Location: `media/instagram/` (git-ignored on purpose: ~17.6 MB and pending consent; it exists only on
the user's machine). Downloaded from @od.sanchezquintero and @alineaprodental with the user's
permission on 2026-12-05.

| File                                                                   | What it shows                                                            | Suggested use                                                                                          |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `fotos/dra-lorena-consulta.jpg` 720×620                                | Dra. Lorena treating a patient                                           | Quiénes somos / ortodoncia convencional (replaces the small `src/assets/fotos/dra-lorena-sanchez.jpg`) |
| `fotos/dr-jose-consulta.jpg` 720×610                                   | Dr. José treating a patient                                              | Quiénes somos / autoligado                                                                             |
| `fotos/dr-jose-alineadores.jpg` 720×330                                | Dr. José with a patient holding a mirror                                 | AlineaPro                                                                                              |
| `fotos/auxiliar-limpieza.jpg` 720×580                                  | Assistant doing a cleaning                                               | Limpieza (new page)                                                                                    |
| `fotos/silvi-auxiliar.jpg` 1086×1090                                   | Silvi, dental assistant / receptionist                                   | Team section                                                                                           |
| `fotos/dr-jose-consultorio.jpg` 640×1136                               | Dr. José sitting in the clinic                                           | Team / Quiénes somos                                                                                   |
| `fotos/consultorio-3.jpg`, `-10`, `-50`, `-60` 720×1280                | Entrance (shows "Calle 33 28-18"), reception, treatment room, hallway    | Quiénes somos, home presentation                                                                       |
| `fotos/planificacion-3d-verde.jpg`, `-amarillo.jpg` 1280×1280          | 3D digital smile design                                                  | Diseño de sonrisa digital, lentes 3D                                                                   |
| `fotos/brackets-autoligado.jpg` 1800×1440                              | Self-ligating brackets close-up                                          | Ortodoncia autoligado                                                                                  |
| `fotos/alineapro-bolsa-1.jpg`, `-2.jpg`                                | AlineaPro bag, pouch and box                                             | AlineaPro section/page                                                                                 |
| `videos/consultorio.mp4` 35 s, no audio                                | Walk-through of the clinic                                               | Quiénes somos                                                                                          |
| `videos/limpieza-blanqueamiento.mp4` 52 s, voice + burned-in subtitles | Cleaning + whitening procedure                                           | Limpieza / blanqueamiento pages                                                                        |
| `videos/blanqueamiento.mp4` 23 s, Dr. José narrates                    | Whitening step by step (end card with old logo and "descuentos" removed) | Blanqueamiento page                                                                                    |
| `videos/alineapro.mp4` 17 s, Dr. José talks                            | What AlineaPro aligners are (patient-result ending removed)              | AlineaPro page                                                                                         |
| `videos/sarro.mp4` 22 s, team member talks                             | What tartar is and why cleanings matter                                  | Limpieza page                                                                                          |

Each video has a `*-portada.jpg` cover. Videos are H.264/AAC 720×1280 with `+faststart`, ready for
`public/videos/`. Notes before publishing:

- **Consent:** written authorization is required from the patients visible in the cleaning/whitening
  videos and the story photos, from Silvi, and from the team member in `sarro.mp4`.
- Instagram labelled the price stories (source of the doctor photos) as "Contenido de IA" — most likely a
  Halloween costume was removed with AI. Ask the clinic to confirm the photos are genuine.
- `alineapro.mp4` says results come "en menos tiempo que la ortodoncia convencional" — a comparative
  claim; ask the clinic before publishing.
- The guide video slots in `src/data/videos.ts` are for **how-to** videos (brushing, interdental + floss,
  wax, aligners on/off). These Instagram videos are not how-tos; use them on landing/specialty pages
  (the `videos` field on a service renders `GuideVideo`), adding new ids to `VIDEOS`.

Not downloaded on purpose: before/after posts, reposted patient photos, promos, memes, AI-edited joke
photos, product-brand tips (Curaprox).

### D. Clinic's own how-to videos (still missing)

`src/data/videos.ts` ids `cepillado`, `interdental-hilo`, `cera`, `alineadores` have no file. They show
nothing in production and a dashed placeholder in `pnpm dev`. The clinic was asked to record them
(vertical, 15–40 s, no copyrighted music). To publish: put the MP4 in `public/videos/`, set `file` (and
`poster`/`captions`) in `VIDEOS`; keep `review: "pendiente"` until Dra. Lorena approves.
No legal source of free Spanish brace-brushing videos was found; do not take videos from YouTube or
from other clinics (e.g. Dolphin Aquarium re-uploads are licensed content).

## 5. Conventions (from the user's global instructions)

- Talk to the user in Spanish. Code, comments, new docs and commit messages in English. Anything the
  patient sees (UI, CHANGELOG) in Spanish, Colombian, **usted**.
- Commit, push, merge or publish **only when the user asks**, each separately. Conventional commit
  messages, **no `Co-Authored-By` or AI mentions**. No branch rules here: commit on `main`.
- Every app change bumps `package.json` (semver) and adds a Spanish `CHANGELOG.md` entry in the same commit.
- Ask before deleting files you did not create. Never write to production data.
- Test for real before saying it works, **always at 375 px width** too; tell the user what you tested
  and what you could not.

## 6. How to verify

```bash
pnpm install
pnpm build          # must end with "20 page(s) built" (more once new pages exist) and no warnings
pnpm check          # astro check: 0 errors (needs TypeScript 6, not 7)
pnpm exec prettier --check <files you changed>
pnpm dev            # http://localhost:4321 — or `astro dev --background` (see AGENTS.md)
```

Check `/`, `/quienes-somos`, `/especialidades/<slug>`, `/guias/cepillado` at 375 px and desktop, and
that `document.documentElement.scrollWidth` equals the viewport width (no horizontal scroll).

## 7. Gotchas that already cost time (verified)

- Node ≥ 22.23.4 is required by Astro 7.4 (installed via nvm: 22.23.5). pnpm 11.1.3.
- `astro check` fails with TypeScript 7; the project pins TypeScript 6.
- Astro 7: rehype plugins go in `markdown.processor: unified({ rehypePlugins })`
  (`@astrojs/markdown-remark`); `mdx({ rehypePlugins })` is silently ignored. `rehypeSections` wraps
  each `h2` of the guides in a `<section>`.
- MDX in Astro cannot pass a JSX element as a prop to a React component; that is why `<Card>` takes
  `scene="rinse"` instead of an `illustration` element.
- React components used inside `.astro` take `className`, not `class`. Lucide has no brand icons
  (Instagram icon is `src/components/icons/InstagramIcon.astro`).
- Sections that clip content use `overflow: clip`, not `hidden`: with `hidden`, focusing a button
  scrolls the section (the hero wheel jumped on mobile).
- `HeroCarousel` is a 4-slot wheel (slides repeat if fewer); `ServicesCarousel` clones slides for the
  infinite loop (clones are `aria-hidden` and untabbable but clickable).
- Images in `src/assets` go through `astro:assets`; `PhotoSlot` filters `widths` larger than the source.
- Base font size: 16 px on the landing, 18 px in guides (`data-area="guias"` on `<html>`).
- `ffmpeg`/`ffprobe` are installed (scoop) for video work.
- Never run `rm -rf "$VAR"/…`-style commands; the harness blocks them and they are dangerous.

## 8. Do not

- Do not invent prices, clinical data, testimonials, figures ("+30 años"), credentials or durations.
- Do not publish before/after images, promotions or comparisons with other clinics.
- Do not use stock photos or media from other clinics; do not copy coedental.pe content.
- Do not publish patient faces without written consent.
- Do not modify `../guia` (old Next.js project, kept as backup).
- Do not push to `public` without the user's explicit request (it is a public repository).
