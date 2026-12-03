import { readInput } from "../utils/readInput";

function main() {
  const [part, mode] = process.argv.slice(2);
  if (part !== "1" && part !== "2") {
    console.error("Specify part 1 or 2, followed by demo or full.");
    process.exitCode = 1;
    return;
  }

  const fullMode = mode === "full";
  const input = parseInput(readInput("26", "03", fullMode));
  const solve = part === "1" ? solve1 : solve2;

  console.log(`Running part ${part} with ${fullMode ? "full" : "demo"} input`);
  const startTime = performance.now();
  solve(input);
  console.log(`Execution took ${performance.now() - startTime} milliseconds`);
}

type ParsedInput = boolean[][];

function parseInput(input: string): ParsedInput {
  const rows = input.split("\n");
  const parsed = rows.map((row) => row.split("").map((char) => char == "#"));
  return parsed;
}

function solve1(input: ParsedInput): void {
  const res = findAllSquares(input);
  console.log("total squares: ", res);
}

type point2d = {
  x: number;
  y: number;
};

function findAllSquares(
  grid: ParsedInput,
  topLeftCorner?: point2d,
  topRightCorner?: point2d,
): number {
  let sum = 0;
  if (topLeftCorner == undefined) {
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x]) {
          sum += findAllSquares(grid, { x, y });
        }
      }
    }
    return sum;
  }

  if (topRightCorner == undefined) {
    const relevantRow = grid[topLeftCorner.y];
    for (let x = topLeftCorner.x + 1; x < relevantRow.length; x++) {
      if (relevantRow[x]) {
        sum += findAllSquares(grid, topLeftCorner, { x, y: topLeftCorner.y });
      }
    }
    return sum;
  }

  const sideLen = topRightCorner.x - topLeftCorner.x;
  const bottomY = topLeftCorner.y - sideLen;

  if (
    grid[bottomY] &&
    grid[bottomY][topLeftCorner.x] &&
    grid[bottomY][topRightCorner.x]
  ) {
    // console.log("found a square with sides: ", topLeftCorner, topRightCorner, {y: bottomY, x: topLeftCorner.x}, {y: bottomY, x: topRightCorner.x});
    return 1;
  }

  return 0;
}

function solve2(input: ParsedInput): void {
  const res = findAllAngledSquares(input);
  console.log("total squares: ", res);
}

function findAllAngledSquares(
  grid: ParsedInput,
  leftMostUpperMostCorner?: point2d,
  upperMostRightMostCorner?: point2d,
): number {
  let sum = 0;
  if (leftMostUpperMostCorner == undefined) {
    for (let y = 0; y < grid.length; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        if (grid[y][x]) {
          // console.log(
          //   "checking all squares with ",
          //   x,
          //   y,
          //   " as leftMostUpperMostCorner",
          // );
          sum += findAllAngledSquares(grid, { x, y });
        }
      }
    }
    return sum;
  }

  if (upperMostRightMostCorner == undefined) {
    const minY = leftMostUpperMostCorner.y;
    const minX = leftMostUpperMostCorner.x + 1;
    // console.log("checking everything beyond", minX, minY);
    for (let y = minY; y < grid.length; y++) {
      for (let x = minX; x < grid[y].length; x++) {
        // console.log("checked", x, y);
        if (grid[y][x]) {
          // console.log(
          //   "checking all squares with ",
          //   leftMostUpperMostCorner.x,
          //   leftMostUpperMostCorner.y,
          //   " as leftMostUpperMostCorner, and ",
          //   x,
          //   y,
          //   " as upperMostRightMostCorner",
          // );
          sum += findAllAngledSquares(grid, leftMostUpperMostCorner, { x, y });
        }
      }
    }
    return sum;
  }

  const oneTwoXDelta = upperMostRightMostCorner.x - leftMostUpperMostCorner.x;
  const oneTwoYDelta = upperMostRightMostCorner.y - leftMostUpperMostCorner.y;

  const rightMostBottomMostCorner = {
    x: upperMostRightMostCorner.x - oneTwoYDelta,
    y: upperMostRightMostCorner.y + oneTwoXDelta,
  };
  const bottomMostLeftMostCorner = {
    x: rightMostBottomMostCorner.x - oneTwoXDelta,
    y: rightMostBottomMostCorner.y - oneTwoYDelta,
  };
  // console.log(
  //   "if upperLeftMost is ",
  //   leftMostUpperMostCorner.x,
  //   leftMostUpperMostCorner.y,
  //   ", and upperMostRightMostCorner is ",
  //   upperMostRightMostCorner.x,
  //   upperMostRightMostCorner.y,
  //   ", then rightMostBottomMostCorner must be ",
  //       rightMostBottomMostCorner.x,
  //   rightMostBottomMostCorner.y,
  //     ", and bottomMostLeftMostCorner must be ",
  //   bottomMostLeftMostCorner.x,
  //   bottomMostLeftMostCorner.y,
  // );
  if (
    isGridPointPopulated(grid, rightMostBottomMostCorner) &&
    isGridPointPopulated(grid, bottomMostLeftMostCorner)
  ) {
    // console.log("found a square with sides: ", topLeftCorner, topRightCorner, {y: bottomY, x: topLeftCorner.x}, {y: bottomY, x: topRightCorner.x});
    return 1;
  }

  return 0;
}

function isGridPointPopulated(grid: ParsedInput, point: point2d) {
  return grid[point.y] && grid[point.y][point.x];
}

main();
