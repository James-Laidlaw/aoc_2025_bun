import { readFileSync } from "node:fs";

export function readInput(year: string, day: number | string, fullMode = false): string {
  const id = String(day).padStart(2, "0");
  const modifier = fullMode ? "" : "demo";
  const input = new URL(`../../inputs/${year}/day${id}${modifier}.txt`, import.meta.url);
  return readFileSync(input, "utf8").replace(/\r\n/g, "\n").trimEnd();
}
