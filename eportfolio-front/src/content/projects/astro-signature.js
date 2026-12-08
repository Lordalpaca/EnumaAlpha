export default {
  slug: "astro-signature",
  title: "Astro-Signature: Discover the Power Written in Your Stars",
  description:
    "An interactive, bilingual astrology quiz that calculates a real birth chart in the browser and reveals one of 16 leadership archetypes. AI was used at every stage: character design, visual and video production, and birth-chart calculation help.",
  thumbnail: "/projects/astro-signature/thumbnail.jpg",
  tags: [
    "React",
    "Vite",
    "Tailwind",
    "WebGL",
    "Cloudflare",
    "AI Character Design",
    "AI Video",
    "Astrology Engine",
  ],
  category: "ai",
  featured: true,
  date: "2026",
  content: `
## Overview

**Astro-Signature** is a quiz built with an astrologer friend to promote her platform and her talk at NEXTOPIA. A visitor enters their birth date, time and city, travels through a portal, and lands on a planet where their **leadership archetype** is revealed as a character, with a shareable 9:16 poster card made for Instagram Stories.

It is also a showcase of how far one developer can push a full creative production with AI in the loop.

[Visit the live site →](https://astro-signature.app/)

![Archetype: Earth + Fire](/projects/astro-signature/avatar-earth-fire.webp)

## AI in every stage of production

I deliberately used AI across the whole pipeline, not just for code:

- **Character design.** The 16 archetype characters (every pairing of Fire, Earth, Air and Water as dominant and secondary element) were designed with AI image generation, then directed and curated by me for one consistent art style.
- **World and scene production.** The planets the visitor lands on, the portal scene, and the home illustration were generated, then chroma-keyed, despilled and layered by hand so the code can animate them (rotating rainbow behind a transparent portal, parallax, twinkling sparkles).
- **AI video.** Short clips for story beats were produced with AI video tools, used only where code could not do the job. The warp travel is code-driven WebGL.
- **Birth-chart calculation.** AI helped me work out and verify the astronomy and astrology maths: planet positions, Whole Sign houses, tropical zodiac, timezone and daylight-saving edge cases. The engine is covered by automated tests, including seven timezone and DST cases.
- **Development.** The app itself was built with an AI coding agent under my direction, with specs, requirements and a task list kept in the repo.

## The 16 archetypes

Dominant element plus secondary element gives 4 x 4 = 16 outcomes. Each one has its own character, name, hook, strengths, blind spots, team dynamic, and two "best allies" and two "growth edges".

![Archetype: Fire + Fire](/projects/astro-signature/avatar-fire-fire.webp)

![Archetype: Water + Air](/projects/astro-signature/avatar-water-air.webp)

## Destinations

Each result lands on its own planet, generated to match the archetype's mood.

![Saturn-like planet with lavender rings](/projects/astro-signature/planet-saturn-lavender-rings.webp)

![Salt-flat planet under starlight](/projects/astro-signature/planet-salar-starlight.webp)

## How it works

- Birth date, time and city (searched through a geocoding API) are entered once.
- **All calculation runs in the browser.** Birth data never leaves the visitor's device.
- A scoring engine weights Sun, Moon, Rising and the personal planets into a 20-point element score, which selects the archetype.
- Unknown birth time is handled with a clear note that Rising and Midheaven may be inaccurate.
- The result screen has a screenshot-ready poster card, the free reading, allies and growth edges, and a link to the astrologer's deeper chart reading.
- Fully bilingual (English and Thai) with a toggle on every screen, and responsive from phone to desktop.

## What I Did

- Led concept, art direction, and AI-assisted character and scene production
- Built the full front end, scroll-driven story flow and animated homepage
- Implemented and tested the birth-chart and scoring engine
- Designed the shareable poster card and Open Graph preview
- Deployed to Cloudflare under a custom domain

## Technical Skills

- React, Vite, Tailwind, WebGL and CSS animation
- AI-assisted art direction (characters, scenes, video) with a consistent style
- Astronomy and astrology calculation, timezone and DST handling, unit tests
- Bilingual (EN/TH) UI and font handling
- Privacy by design: client-side only calculation
  `,
};
