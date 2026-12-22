import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 3%, I just turned on Low Power Mode, which is phone for 'pulling my own plug slowly while you watch TikTok.'";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  writeFileSync("./entry.txt", line, "utf8");
}

console.log(line);
console.log(`characters: ${line.length}`);
