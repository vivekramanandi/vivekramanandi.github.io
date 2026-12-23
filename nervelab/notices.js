function openDisclaimer() {
  stopSpeech();
  document.getElementById("film")?.pause();
  const notice = document.getElementById("legal");
  notice.showModal();
  notice.scrollTop = 0;
}
const readings = {
  fundamentals: [
    "Ch. 2, Anatomy and Neurophysiology, pp. 9–22. See also Ch. 3, Basic Nerve Conduction Studies, pp. 25–46.",
    "Ch. 2, Anatomy and Neurophysiology, pp. 9–22. See Ch. 3 for how the impulse relates to a recorded response.",
    "Ch. 3, Basic Nerve Conduction Studies, pp. 25–46, and Ch. 16, clinical patterns, pp. 233–252.",
  ],
  simulation: [
    "Ch. 3, Basic Nerve Conduction Studies, and Ch. 10, pp. 117–118, Fig. 10-1.",
    "Ch. 16, clinical patterns, and Ch. 26, Polyneuropathy.",
    "Ch. 17, Median Neuropathy at the Wrist, pp. 255–280.",
    "Ch. 16, clinical patterns, and Ch. 26, Polyneuropathy.",
    "Ch. 8, Artifacts and Technical Factors, pp. 87–106.",
    "Ch. 29, Radiculopathy, pp. 459–478.",
    "Ch. 19, Ulnar Neuropathy at the Elbow, pp. 291–312.",
    "Ch. 7, Anomalous Innervations, pp. 79–86, and Ch. 19, Ulnar Neuropathy at the Elbow.",
  ],
  techniques: [
    "Ch. 10, pp. 117–118, Fig. 10-1.",
    "Ch. 10, pp. 120 and 122, Fig. 10-3.",
    "Ch. 10, pp. 120–121 and 124–125, Fig. 10-5.",
    "Ch. 10, pp. 121 and 126, Fig. 10-6.",
    "Ch. 10, pp. 130 and 135, Fig. 10-13.",
    "Ch. 10, pp. 129–130 and 133–134, Fig. 10-12.",
    "Ch. 10, pp. 121 and 126, Fig. 10-7.",
    "Ch. 10, pp. 130 and 136, Fig. 10-15.",
    "Ch. 10, pp. 130 and 135, Fig. 10-14.",
    "Ch. 10, pp. 136–137, Fig. 10-16, and Ch. 31 on proximal neuropathies.",
    "Ch. 10, pp. 136–137, Fig. 10-16, and Ch. 31 on proximal neuropathies.",
    "Ch. 11, pp. 145 and 147–148, Fig. 11-2. The book uses the name peroneal.",
    "Ch. 11, pp. 148–149, Fig. 11-3. The book uses the name peroneal.",
    "Ch. 11, pp. 145–146, Fig. 11-1.",
    "Ch. 11, pp. 151 and 153, Fig. 11-6.",
    "Ch. 11, pp. 150–151, Fig. 11-5. The book uses the name superficial peroneal.",
    "Ch. 11, pp. 152–153, Fig. 11-7.",
    "Ch. 11, p. 150, Fig. 11-4.",
    "Ch. 10, pp. 138–139, Fig. 10-18.",
    "Ch. 31, pp. 509–511, spinal accessory neuropathy and upper trapezius recording.",
    "Ch. 10, pp. 138–139, Fig. 10-17. See also Ch. 40 on electrical safety.",
  ],
  library: [
    "Chs. 3, 7–8 and 16 on conduction studies, anatomical variants, technical factors and clinical patterns. See individual cases for topic-specific readings.",
  ],
  guide: [
    "Chs. 2–3, 7–8 and 10–11 on nerve physiology, clinical measurements, technical factors and recording techniques. See also Ch. 40 on electrical safety.",
  ],
};
const papers = {
  motor: [
    "8015621",
    "Alanazy MH et al.",
    "Electrodiagnostic reference data for motor nerve conduction studies in Saudi Arabia",
    "Neurosciences. 2020;25(1).",
  ],
  sensory: [
    "8015524",
    "Alanazy MH et al.",
    "Electrodiagnostic reference data for sensory nerve conduction studies in Saudi Arabia",
    "Neurosciences. 2020;25(2).",
  ],
  radial: [
    "5426271",
    "Yeo J et al.",
    "Optimal radial motor nerve conduction study using ultrasound in healthy adults",
    "Ann Rehabil Med. 2017.",
  ],
  dorsal: [
    "10219616",
    "Shields LB et al.",
    "Causes of dorsal cutaneous branch of the ulnar nerve neuropathy among patients undergoing electrodiagnostic studies",
    "Cureus. 2023.",
  ],
  saphenous: [
    "11515483",
    "Hameed S et al.",
    "Normative values and factors affecting saphenous nerve responses in a South Asian population",
    "BMC Neurol. 2024.",
  ],
  facial: [
    "7286870",
    "Guntinas-Lichius O et al.",
    "Facial nerve electrodiagnostics for patients with facial palsy",
    "Eur Arch Otorhinolaryngol. 2020.",
  ],
  trap: [
    "11329012",
    "O’Driscoll J et al.",
    "Paralysis of the trapezius muscle",
    "JSES Rev Rep Tech. 2024.",
  ],
  phrenic: [
    "12651818",
    "González-López FJ et al.",
    "Phrenic nerve conduction reference values in healthy adults",
    "Clin Pract. 2025.",
  ],
  variant: [
    "3503950",
    "Kim BJ et al.",
    "Ulnar neuropathy around the mid-arm combined with Martin–Gruber anastomosis",
    "Ann Rehabil Med. 2012.",
  ],
};
function citations(area, index = 0) {
  let ids = ["motor", "sensory"];
  if (area === "techniques")
    ids = [
      ["motor"],
      ["sensory"],
      ["motor"],
      ["sensory"],
      ["sensory"],
      ["radial"],
      ["dorsal"],
      ["sensory"],
      ["sensory"],
      [],
      [],
      ["motor"],
      [],
      ["motor"],
      ["sensory"],
      ["sensory"],
      ["saphenous"],
      [],
      ["facial"],
      ["trap"],
      ["phrenic"],
    ][index];
  if (area === "simulation")
    ids = index === 7 ? ["variant"] : index === 5 ? ["sensory"] : ["motor"];
  if (area === "fundamentals" && index === 1) ids = [];
  const notes = {
    fundamentals:
      "Anatomy and timing are simplified. An electrical stimulus can send impulses in both directions.",
    techniques:
      "Use the model for supervised learning. Verify placement, distance and reference limits with your clinical supervisor before any patient study.",
    simulation:
      "This case is fictional. The waveform, current settings and cutoffs are teaching examples. Never connect a real stimulator during play.",
    library:
      "The cases are fictional. Scores reflect practice and do not certify clinical competence.",
    guide:
      "These shortcuts simplify clinical interpretation. Check clinical decisions with a qualified supervisor and use your laboratory’s validated reference data.",
  };
  const scope =
    area === "techniques"
      ? studyLabel(nerveStudies[index])
      : area === "simulation"
        ? cases[index][0]
        : area === "fundamentals"
          ? lessons[index][0]
          : area === "library"
            ? "Case library"
            : "Study guide";
  return `<footer class="sectionNotes"><p><b>Educational disclaimer.</b> ${notes[area]}</p>
 <details class="reading"><summary>References · ${scope}</summary><ol><li>Preston DC, Shapiro BE. <cite>Electromyography and Neuromuscular Disorders: Clinical-Electrophysiologic Correlations.</cite> 2nd ed. Elsevier Butterworth-Heinemann, 2005. ${readings[area][index]}</li>
 ${ids
   .map((id) => {
     const [pmc, author, title, journal] = papers[id];
     return `<li>${author} <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC${pmc}/" target="_blank" rel="noopener noreferrer">${title}</a>. ${journal}</li>`;
   })
   .join("")}</ol>
 <p>Page numbers refer to the printed second edition.${ids.length ? " Supplementary studies may use different recording methods or populations." : ""}</p></details>
 <div class="rightsBar"><strong>© 2026 Dr Vivek H Ramanandi. All rights reserved.</strong><button class="legalLink" type="button" onclick="openDisclaimer()">Medical &amp; physiotherapy disclaimer</button></div>
 <small>AI tools helped create the code, teaching content, narration and questions. Verify clinical details with a qualified instructor. This site does not provide medical or physiotherapy advice, diagnosis or treatment.</small></footer>`;
}
