import { mkdirSync, writeFileSync } from "node:fs";

// Varian C — The One Percent Excuse
// Sudut: indikator bensin yang kedip-kedip. Laptop ini mengira dirinya
// mobil yang kehabisan bensin, padahal tidak ada pom bensin di tas pemiliknya.
const line =
  "Indikator bensin saya kedip-kedip di satu persen — sayangnya saya ini laptop, dan tidak ada pom bensin di dalam tas Anda.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
