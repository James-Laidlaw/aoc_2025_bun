import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parsePuzzle } from "./puzzle";

const puzzle = parsePuzzle(process.argv[2], process.argv[3]);
if (!puzzle) {
  console.error("Usage: bun run new <YY> <day 1-25>");
  process.exit(1);
}

const { year, day, source } = puzzle;
const template = readFileSync("src/template/day.ts", "utf8");
const input = `inputs/${year}/day${day}`;
const files = {
  [source]: template.replace("__YEAR__", year).replace("__DAY__", day),
  [`${input}.txt`]: "",
  [`${input}demo.txt`]: "",
};

mkdirSync(`src/${year}`, { recursive: true });
mkdirSync(`inputs/${year}`, { recursive: true });

for (const [path, contents] of Object.entries(files)) {
  try {
    writeFileSync(path, contents, { flag: "wx" });
    console.log("Created:", path);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    console.log("Already exists:", path);
  }
}
