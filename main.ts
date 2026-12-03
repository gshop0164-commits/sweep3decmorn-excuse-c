import { mkdirSync, writeFileSync } from "node:fs";

// Varian C — The One Percent Excuse
// Sudut: indikator bensin yang kedip-kedip. Laptop ini mengira dirinya
// mobil yang kehabisan bensin, padahal tidak ada pom bensin di tas pemiliknya.
const line =
  "Indikator bensin saya kedip-kedip di satu persen — sayangnya saya ini laptop, dan tidak ada pom bensin di dalam tas Anda.";

// Guard finisher: baris harus lolos gate bounty (1–200 karakter, satu baris).
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
