## Read first

1. `docs/HANDOFF.md` — current state, pending work (prices, new specialties, Instagram media),
   conventions and known gotchas. Written in English for any agent.
2. `CLAUDE.md` — project overview, design rules and content rules (in Spanish). Note: its rule 3
   ("nada de precios") is under revision; see `docs/HANDOFF.md` §4.A.
3. For guide content (`src/content/guias`): `../guia/CLAUDE.md` and `../guia/docs/content-research.md`.

Ground rules (details in the files above):

- Never invent clinical data, prices, figures, credentials or testimonials. If data is missing, ask.
- Talk to the user in Spanish; code, comments and commit messages in English; patient-facing text in
  Colombian Spanish with "usted".
- Commit/push only when the user asks. No `Co-Authored-By` lines. Bump the version and add a Spanish
  `CHANGELOG.md` entry in the same commit.
- Other agent sessions may be editing this folder: check `git status` and never revert or commit
  changes that are not yours.
- Verify with `pnpm build`, `pnpm check` and a real check at 375 px before saying something works.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
