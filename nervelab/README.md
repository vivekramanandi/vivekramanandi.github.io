# NerveLab

An interactive introduction to nerve conduction studies for physiotherapy students. Start with Nova’s narrated animation, explore the 3D axon, then practise on eight simulated cases. Measurements use simplified teaching ranges and should never guide patient care.

## Publishing

Keep this folder at `nervelab/` inside the portfolio's published root. Its entry point is `nervelab/index.html`. The app uses relative links, so it also works in a different subdirectory. GitHub Pages can serve these files directly from the root of the main branch. The existing portfolio's Netlify configuration also serves this directory directly.

## Local preview

From the portfolio root, use a static server with HTTP byte-range support for video seeking. For example, run `npx --yes http-server . -a 127.0.0.1 -p 8000` and open [NerveLab](http://127.0.0.1:8000/nervelab/). There are no package installation or build steps.

## Verification

- Play Nova, jump to Depolarization, and check that the captions and voice follow the scene.
- Open Conduction and switch between 3D model and Video. Immersive VR requires a WebXR headset browser and a secure context.
- In Simulator, select Elbow and stimulate at 30 mA. Check for two traces. The first case should yield 55 m/s.
- Refresh after completing a case to check that the best score persists when browser storage is available.

## Maintenance

- `simulator.js` contains case data, the arm diagram, traces, questions and scoring.
- `lessons.js` contains the 3D viewer, video navigation and audio controls.
- `audio/` and `video/` contain the spoken descriptions and captioned lessons. Narration was generated with Piper using the US English Lessac medium voice.
- `vendor/three.min.js` contains Three.js r160 and its MIT license notice.

Scores and audio preferences use local browser storage. The app has no account system, patient data entry or external API requirement.
