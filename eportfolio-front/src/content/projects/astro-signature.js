export default {
  slug: "astro-signature",
  title: "Astro-Signature: Discover the Power Written in Your Stars",
  description:
    "An interactive, bilingual astrology quiz that calculates a real birth chart in the browser and reveals one of 16 leadership archetypes. AI helped along the way with character design, scene and video production, and working through the birth-chart maths, all directed and refined by hand.",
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

It is also a project where I learned how to direct AI tools across a full creative production.

[Visit the live site →](https://astro-signature.app/)

![Archetype: Earth + Fire](/projects/astro-signature/avatar-earth-fire.webp)

## How I used AI

AI was a tool I worked with throughout, and a stubborn one. Almost nothing came out right the first time, so a lot of the work was directing, rejecting and re-prompting until it matched what I had in my head.

- **Character design.** The 16 archetype characters were made with AI image tools. I wrote the creative direction, rejected a lot of drafts, and kept fighting the tools until the characters felt like one family in one art style.
- **Scenes and video.** The planets, the portal and the home illustration started as AI generations. I cleaned them up by hand (chroma keying, despilling, layering) so the code could animate them. A few short story clips came from AI video, and the warp travel is code-driven WebGL.
- **Birth-chart calculation.** I used AI as a study partner to work through the astronomy and astrology maths, including house systems and timezone and daylight-saving edge cases. The engine has automated tests to check the results, including seven timezone and DST cases.
- **Code.** I built the app with an AI coding agent, working from specs and a task list I kept in the repo, and reviewing what it produced.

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
