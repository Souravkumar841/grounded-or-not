const segmenter = new Intl.Segmenter("en", { granularity: "sentence" });

function sentences(text) {
  return text.split(/\r?\n/).flatMap(line =>
    Array.from(segmenter.segment(line), ({ segment }) =>
      segment.trim().replace(/^(?:[-*•]|\d+[.)])\s+/u, "")
    ).filter(Boolean)
  );
}

function normalize(sentence) {
  return sentence.normalize("NFC").toLowerCase()
    .replace(/’/gu, "'").replace(/\s+/gu, " ")
    .replace(/[.!?]+$/u, "").trim();
}

export function checkGrounding(reference, answer) {
  const evidenceByText = new Map();
  for (const sentence of sentences(reference)) {
    const key = normalize(sentence);
    if (key && !evidenceByText.has(key)) evidenceByText.set(key, sentence);
  }

  return sentences(answer).filter(normalize).map(claim => {
    const evidence = evidenceByText.get(normalize(claim)) ?? null;
    return { claim, verdict: evidence ? "supported" : "unsupported", evidence };
  });
}
