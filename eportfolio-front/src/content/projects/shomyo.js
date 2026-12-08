export default {
  slug: "shomyo",
  title: "SHOMYO: Hand-Conducted Temple Orchestra",
  description:
    "A browser instrument you conduct with your hands. Pinch and lift to mix a temple orchestra of chanting monks, horns, mouth organ, drums and singing bowls, all synthesised live in the browser with no samples. Open source and playable now.",
  thumbnail: "/projects/shomyo/thumbnail.jpg",
  tags: [
    "Web Audio",
    "AudioWorklet",
    "MediaPipe",
    "Canvas",
    "Interactive Music",
    "Zero Dependencies",
  ],
  category: "games",
  date: "2026",
  content: `
## Why I made it

I am obsessed with **gagaku**, the court music of Japan.

I first heard it in the teaser for the game Silent Hill f and played that track on repeat for days. Later I visited a Japanese temple that was playing the same kind of music, and I was surprised to learn it was a real genre, centuries old, with its own instruments and tuning. That moment pulled me in even deeper. I want to compose a piece of my own one day.

SHOMYO is my first step toward that. It lets me play with the instruments I fell in love with (the sho mouth organ, the hichiriki, the taiko) alongside temple chanting, tuned to a gagaku-style pitch, and conduct them with my own hands.

That same temple visit gave me one more surprise. On the shrine wall I spotted a golden crest of three triangles, and my brain instantly screamed "Zelda!" I later learned it comes from the crest of the Hōjō, a samurai clan, known as the mitsu-uroko, or three scales. Anyway, this page is about SHOMYO.

![The golden crest I spotted at Enoshima Shrine, Nakatsunomiya, Japan](/projects/shomyo/enoshima-crest.jpg)

## Overview

**SHOMYO** turns your webcam into a conductor's baton. One hand **mixes** the orchestra by pinching a pillar and lifting for volume. The other hand **plays** the notes: melody, chords, horn pitch, monk vowels, drum hits and bowls. A chop is a great drum, and two hands chopping is a full tutti.

[Play it live →](https://lordalpaca.github.io/shomyo/)

[Source on GitHub →](https://github.com/Lordalpaca/shomyo)

## Everything is synthesised

There are no audio files. Every voice is generated in the browser:

- **Chanting monks** use a physical model of the human vocal tract (Pink Trombone, MIT licence) running in an AudioWorklet. Four detuned voices sing om ma ni pad me hum, and the playing hand moves pitch and vowel.
- **Dungchen horns, sho, hichiriki, taiko, kakko and singing bowls** are built from oscillators, filters and noise, tuned to a gagaku-style pitch.
- A canvas mandala reacts to the live audio spectrum.
- Hand tracking runs in the browser with MediaPipe. Without a camera it falls back to mouse and keyboard.
- A built-in recorder captures canvas and audio into a video.

## What I Did

- Concept, interaction design and the two-hand role system
- All audio synthesis and the vocal-tract integration
- Reactive visuals and the recording pipeline
- Checked licences before bundling third-party code (a GPL alternative was rejected to keep the project permissive)

## Technical Skills

- Web Audio API and AudioWorklet DSP
- Real-time computer vision input (MediaPipe)
- Canvas rendering driven by audio analysis
- Single-file, dependency-light web delivery
  `,
};
