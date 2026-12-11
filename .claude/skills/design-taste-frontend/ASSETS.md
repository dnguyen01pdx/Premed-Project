# The kit's `assets/` folder is not in this repo

tasteskill ships a 38 MB asset library (icons, photographs, scenes, shader
effects, the static-page starter and its CSS). None of it is used here: MD
Atlas builds its own components in Next.js and Tailwind, and the Med Mapped
palette and type are fixed by AGENTS.md, so the kit's dealt palettes and
`system.css` do not apply.

Left out to keep the repo small and Vercel's clone fast. What stays is what
is actually used: `SKILL.md`, `references/` (the rules), `scripts/`
(copy-lint, consistency, perf) and `library/`. The hero dealer and layout
check live in `assets/layout/`, so re-add the folder from the upstream repo
(`LeonxInx/taste-skill`, `skills/taste-skill/assets`) if you need to deal a
new hero or re-run `assets/layout/check.mjs`.
