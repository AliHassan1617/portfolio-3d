# Ali Hassan — 3D Portfolio

An Astro portfolio test project inspired by the supplied 3D reference, using its character scene with Ali Hassan's real content, projects, résumé, and case studies.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

The local development server defaults to `http://localhost:4321`.

## Architecture

- Astro renders the pages, metadata, sitemap, case studies, and static content.
- Three.js decrypts and loads the animated GLB character at runtime with Draco compression and HDR lighting.
- The head bone follows the pointer while the hero is active; scroll transitions rotate and reposition the character for About.
- Lenis provides smooth scrolling when reduced motion is not requested.
- Editable facts, links, experience, skills, and project data live in `src/data/portfolio.ts`.
- Mobile and reduced-motion modes use Ali Hassan's portrait as a lightweight fallback.

See `THIRD_PARTY_ASSETS.md` for the test project's character-source record.
