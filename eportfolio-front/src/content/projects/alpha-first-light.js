export default {
  slug: "alpha-first-light",
  title: "ALPHA: Outrun the Sunrise",
  description:
    "A one-button browser game. Grab stars, swing between them and outrun the dawn while procedurally synthesised music builds with your combo. The path you swing becomes a constellation you get to name. Play it right here.",
  thumbnail: "/projects/alpha-first-light/thumbnail.jpg",
  tags: [
    "JavaScript",
    "Canvas",
    "Web Audio",
    "Game Design",
    "Procedural Music",
    "Zero Dependencies",
  ],
  category: "games",
  date: "2026",
  content: `
## Overview

**ALPHA** is named after the brightest star in a constellation. Tonight that star is you, and the sun is coming.

The whole game is one input: **hold** to grab the nearest star and swing around it, **let go** while you are heading up to fling yourself to the next. Chain good releases for a combo, and the music grows with you. When the sun catches you, the stars you used are drawn as a constellation and given a name.

<a href="/play/alpha/index.html" target="_blank" rel="noopener noreferrer" class="cosmic-button">Play ALPHA in a new tab</a>

## Design notes

- **Understandable in seconds.** The title screen says the controls in two sentences and the game starts on the first hold.
- **One clear loop.** Grab, swing, release, repeat, with a distance score in light-years and a combo meter.
- **Music is gameplay feedback.** The soundtrack is synthesised live and layers up as your combo grows, so playing well sounds better.
- **Story inside the mechanics.** The path you flew becomes your constellation, with a generated name, so every run ends with something to share.
- **Works on phone and desktop.** One touch or one mouse button, no menus to learn.

## What I Did

- Game design, tuning and the constellation-naming idea
- Physics of the swing and the star field
- Procedural music and sound effects with Web Audio
- Built with an AI coding agent under my direction as a quick experiment in AI-assisted game making

## Technical Skills

- Canvas 2D game loop and simple physics
- Web Audio procedural music
- Mobile-friendly single-input controls
- Rapid prototyping and iteration with AI assistance
  `,
};
