import * as fs from "fs";

const line =
  "My alarm and I reached a settlement: it rings, I stay. The terms were generous.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
