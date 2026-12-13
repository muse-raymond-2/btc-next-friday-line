// Bitcoin Next Friday: One Number, One Reason — one-line entry.
const { mkdirSync, writeFileSync } = require("node:fs");

const line =
  "BTC $48,740 on Fri Dec 18: Fear & Greed 7 and heavy Dec 25 put buying mean downside is hedged; a close above $46,492 forces short-covering through $48,288 to $48,900.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
