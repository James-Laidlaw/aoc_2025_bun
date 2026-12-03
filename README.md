# Advent of Code

Run these commands from the repository root with Bun installed. Use the last two
digits of the year, such as `25` for 2025 or `26` for 2026.

```sh
bun install
bun run new 26 1
bun run day 26 1 1 demo
bun run day 26 1 2 full
bun run day 25 5 1 demo
bun run check
```

`bun run new 26 1` creates `src/26/day01.ts`, `inputs/26/day01demo.txt`, and
`inputs/26/day01.txt`. Add your sample and full puzzle inputs to the respective
files, then implement `parseInput`, `solve1`, and `solve2` in the generated source.
The generator accepts `1` or `01` and preserves existing files. Input files are
ignored by Git.

The run command takes year, day, part, and an optional input mode. Omitting the
mode selects demo input. The 2025 Day 1 and Day 2 scripts retain their original
behavior and run both parts when invoked.

To run or debug a source file directly, use `bun run src/26/day01.ts 1 demo` or
`bun --inspect-wait src/26/day01.ts 1 demo`. For VS Code, use **Debug Bun Script**
with the day file open and the Bun extension installed. The launch config
defaults to part 1 with demo input.
