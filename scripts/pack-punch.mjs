// Rebuild using the two original files from the revision in public/punch/NOTICE.txt.
// Usage: node scripts/pack-punch.mjs path/to/downloads
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
function read(name, sha) {
  const data = readFileSync(join(process.argv[2], name));
  if (createHash("sha256").update(data).digest("hex") !== sha)
    throw Error("Unexpected file: " + name);
  return data;
}
const tensor = read(
  "model.safetensors",
  "f65d0f325faadc1e121c319e2faa41170d3fa07d8c89abd48ca5358d9a223de2",
);
const { model } = JSON.parse(
  read(
    "tokenizer.json",
    "e67e803f624fb4d67dea1c730d06e1067e1b14d830e2c2202569e3ef0f70bb50",
  ),
);
const words = Object.keys(model.vocab).sort(
  (a, b) => model.vocab[a] - model.vocab[b],
);
const offset = 8 + tensor.readUInt32LE();
const dim = 256;
// Signed int8 per token, with a float scale to retain the model's word weighting.
const rows = Buffer.alloc(words.length * (dim + 4));
for (const [i, word] of words.entries()) {
  if (model.vocab[word] !== i) throw Error("Non-contiguous vocabulary");
  const row = Array.from({ length: dim }, (_, j) =>
    tensor.readFloatLE(offset + 4 * (dim * i + j)),
  );
  const scale = Math.max(...row.map(Math.abs)) / 127 || 1;
  const start = i * (dim + 4);
  rows.writeFloatLE(scale, start);
  row.forEach((n, j) => rows.writeInt8(Math.round(n / scale), start + 4 + j));
}
const vocab = Buffer.from(JSON.stringify(words));
const size = Buffer.alloc(4);
size.writeUInt32LE(vocab.length);
mkdirSync("public/punch", { recursive: true });
writeFileSync("public/punch/potion-v1.bin", Buffer.concat([size, vocab, rows]));
