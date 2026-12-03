import { readInput } from "../utils/readInput";

function main() {
  const [part, mode] = process.argv.slice(2);
  if (part !== "1" && part !== "2") {
    console.error("Specify part 1 or 2, followed by demo or full.");
    process.exitCode = 1;
    return;
  }

  const fullMode = mode === "full";
  const input = parseInput(readInput("__YEAR__", "__DAY__", fullMode));
  const solve = part === "1" ? solve1 : solve2;

  console.log(`Running part ${part} with ${fullMode ? "full" : "demo"} input`);
  const startTime = performance.now();
  solve(input);
  console.log(`Execution took ${performance.now() - startTime} milliseconds`);
}

type ParsedInput = string;

function parseInput(input: string): ParsedInput {
  return input;
}

function solve1(input: ParsedInput): void {
  console.log("todo");
}

function solve2(input: ParsedInput): void {
  console.log("todo");
}

main();
