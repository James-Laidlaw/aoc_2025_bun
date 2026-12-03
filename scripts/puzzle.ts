export function parsePuzzle(year: string | undefined, day: string | undefined) {
  if (!year || !/^\d{2}$/.test(year)) return;
  if (!day || !/^(0?[1-9]|1[0-9]|2[0-5])$/.test(day)) return;

  const id = day.padStart(2, "0");
  return { year, day: id, source: `src/${year}/day${id}.ts` };
}
