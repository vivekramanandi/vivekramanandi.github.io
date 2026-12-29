# SampleLab with Research Dost

Static teaching site. Serve this directory over HTTPS with MP4 byte ranges enabled. No application server, account, or API key is required. All paths are relative to this directory.

## Learning

The library starts at #learn. Lessons 0–3 cover foundations, 4–20 cover the 17 designs, and 21–24 cover simple allocation, permuted blocks, stratified blocks and the integer generator. Each number is directly accessible, for example #learn/14.

Each MP4 under films/ combines an animated 3D presenter, illustrated clinical calculations, visible captions and a synthetic male teaching voice. The presenter uses a portrait-textured 3D mesh. Kokoro synthesizes the male teaching voice. Phoneme timings and audio amplitude drive lip shapes. The animation includes blink, brow, head and hand movements with timed calculation highlights. The media uses H.264 and AAC, with separate English WebVTT files. films/index.js stores durations and chapter labels. walkthrough.js contains the written step-by-step examples. The original short clips at their old URLs are retained for compatibility and are not the current lesson player sources.

The navigation and quiz use the same neural voice as the full lessons. host/ contains the guide clips. The audio was synthesized using Piper en_US-bryce-medium, whose model card identifies the training dataset as public domain. The presenter’s voice is synthetic and does not replicate a real person’s voice from the supplied images.

## Practice and assessment

The #calculator/0 through #calculator/16 and #practice/0 through #practice/16 routes cover the same designs. Use #randomization/0 through #randomization/2 for the allocation exercises. The integer generator is included in the randomization lab. No allocation concealment or clinical audit trail is provided.

The #quiz page includes 12 foundation questions and 42 clinical questions. Use #quiz/0 through #quiz/20 for individual case pairs. Clinical audio files in media/ use a zero-based case number followed by a segment number. Foundation audio files have the prefix f. No quiz results are uploaded.

## Evidence and safety

The Vancouver bibliography in references.js is shared by the lessons, planning tools and #sources page. The site-wide disclaimer is in index.html. Only use simulated or aggregate teaching data. Clinical research requires appropriate statistical, ethical and professional review.

The ANOVA calculator uses jStat 1.9.6. See the bundled third-party licenses. The site does not require WebGL to play the 3D presenter videos.
