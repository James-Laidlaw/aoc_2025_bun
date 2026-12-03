import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { parsePuzzle } from "./puzzle";

const [year, day, part, mode = "demo"] = process.argv.slice(2);
const puzzle = parsePuzzle(year, day);
if (!puzzle || (part !== "1" && part !== "2") || (mode !== "demo" && mode !== "full")) {
  console.error("Usage: bun run day <YY> <day 1-25> <1|2> [demo|full]");
  process.exit(1);
}

if (!existsSync(puzzle.source)) {
  console.error(`Missing ${puzzle.source}. Create it with bun run new ${puzzle.year} ${puzzle.day}.`);
  process.exit(1);
}

const result = spawnSync(process.execPath, [puzzle.source, part, mode], { stdio: "inherit" });
if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
