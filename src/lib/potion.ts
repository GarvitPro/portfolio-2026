// A compact, locally evaluated Model2Vec encoder. See scripts/pack-punch.mjs.
const dim = 256;
export function encoder(file: ArrayBuffer) {
  const view = new DataView(file);
  const length = view.getUint32(0, true);
  const vocab: string[] = JSON.parse(
    new TextDecoder().decode(new Uint8Array(file, 4, length)),
  );
  if (4 + length + vocab.length * (4 + dim) !== file.byteLength)
    throw Error("Incomplete Punch model");
  const rows = new Map(
    vocab.map((word, i) => [word, 4 + length + i * (dim + 4)]),
  );
  const weights = new Int8Array(file);

  // Greedy WordPiece for the model's lowercase English vocabulary.
  function tokenize(word: string) {
    const parts: number[] = [];
    let start = 0;
    while (start < word.length) {
      let end = word.length;
      while (end > start) {
        const offset = rows.get((start ? "##" : "") + word.slice(start, end));
        if (offset !== undefined) {
          parts.push(offset);
          break;
        }
        end--;
      }
      if (end === start) return [];
      start = end;
    }
    return parts;
  }
  return (sentence: string) => {
    const sum = new Float32Array(dim);
    const words =
      sentence
        .normalize("NFD")
        .toLowerCase()
        .match(/[a-z0-9]+/g) ?? [];
    for (const word of words) {
      if (word.length > 60) continue;
      for (const offset of tokenize(word)) {
        const scale = view.getFloat32(offset, true);
        for (let i = 0; i < dim; i++) sum[i] += scale * weights[offset + 4 + i];
      }
    }
    const norm = Math.hypot(...sum) || 1;
    return sum.map((n) => n / norm);
  };
}

export function similarity(a: Float32Array, b: Float32Array) {
  let score = 0;
  for (let i = 0; i < dim; i++) score += a[i] * b[i];
  return score;
}
