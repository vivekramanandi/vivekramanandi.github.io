# NerveLab

An interactive introduction to nerve conduction studies for physiotherapy students. Start with Nova’s narrated animation, explore the 3D axon, complete the nerve technique lessons, then practise on eight simulated cases. Measurements use simplified teaching ranges and should never guide patient care.

## Techniques

The second tab offers 21 studies in three groups.

- Upper limb includes median, ulnar and radial studies, dorsal ulnar and forearm cutaneous studies, musculocutaneous and axillary recordings.
- Lower limb covers fibular motor studies from the foot and shin, tibial and femoral motor studies, and sural, superficial fibular and saphenous sensory recordings.
- Special studies introduce facial, spinal accessory and phrenic recordings.

Choose Nova video for a four-step demonstration. Select any step to seek to it. The 3D placement view uses the same marker sequence and voice track. Rotate the model by dragging or using the arrow keys. Select any marker to read its description. In a WebXR-capable headset over HTTPS, select VR and use the controller trigger to cycle through markers. Exit with the headset controls.

The illustrated positions are simplified and not to scale. The site lists the sources used and identifies illustrative montages. Validate the material against the teaching laboratory's protocols before clinical instruction.

## Publishing

Keep this folder at `nervelab/` inside the portfolio's published root. Its entry point is `nervelab/index.html`. The app uses relative links, so it also works in a different subdirectory. GitHub Pages can serve these files directly from the root of the main branch. The existing portfolio's Netlify configuration also serves this directory directly.

## Local preview

From the portfolio root, use a static server with HTTP byte-range support for video seeking. For example, run `npx --yes http-server . -a 127.0.0.1 -p 8000` and open [NerveLab](http://127.0.0.1:8000/nervelab/). There are no package installation or build steps.

## Verification

- Play Nova, jump to Depolarization, and check that the captions and voice follow the scene.
- Open Conduction and switch between 3D model and Video. Immersive VR requires a WebXR headset browser and a secure context.
- In Techniques, choose a study, play a narration, select Stimulate, and match each site to the 3D placement. Complete a placement check, then reload to verify progress.
- In Simulator, select Elbow and stimulate at 30 mA. Check for two traces. The first case should yield 55 m/s.
- Refresh after completing a case to check that the best score persists when browser storage is available.

## Maintenance

- `simulator.js` contains case data, the arm diagram, traces, questions and scoring.
- `lessons.js` contains the 3D viewer, video navigation and audio controls.
- `studies.js` contains the study records, marker coordinates and segment times. Array order matches the numbered MP4 files under `techniques/`. Keep them in sync when editing.
- `techniques.js` manages chapter playback, selection and placement checks. `placement.js` provides the Three.js limb models and WebXR sessions.
- `audio/` and `video/` contain the spoken descriptions and captioned lessons. Narration was generated with Piper using the US English Lessac medium voice.
- `vendor/three.min.js` contains Three.js r160 and its MIT license notice.

Scores and audio preferences use local browser storage. The app has no account system, patient data entry or external API requirement.

## Attribution and teaching sources

© 2026 Dr Vivek H Ramanandi. All rights reserved for original protectable content. Third-party software and materials retain their own licences. AI tools assisted with development and educational content. This simulation is for supervised education only and cannot certify competence.

The disclosure banner and medical disclaimer follow Pulse Lab’s format. The section-specific reading lists in `notices.js` use printed page numbers from Preston DC and Shapiro BE, *Electromyography and Neuromuscular Disorders: Clinical-Electrophysiologic Correlations*, second edition, Elsevier Butterworth-Heinemann, 2005. The technique notes distinguish examples from other published protocols. Keep the book and its private file links out of the public distribution.
