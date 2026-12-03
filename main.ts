import { mkdirSync, writeFileSync } from "node:fs";

const first =
  "Sorry I'm late — a goose stole my laptop at the park, ";
const second =
  "and by the time I negotiated its return I'd accidentally joined its morning meeting instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", first + second, "utf-8");
