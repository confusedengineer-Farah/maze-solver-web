export type CellType =
  | "empty"
  | "wall"
  | "start"
  | "goal"
  | "visited"
  | "path";

type Position = {
  row: number;
  col: number;
};

function heuristic(a: Position, b: Position) {

  return (
    Math.abs(a.row - b.row) +
    Math.abs(a.col - b.col)
  );
}

function getNeighbors(
  node: Position,
  grid: CellType[][]
) {

  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
  ];

  const neighbors: Position[] = [];

  for (const [dr, dc] of directions) {

    const newRow = node.row + dr;
    const newCol = node.col + dc;

    if (
      newRow >= 0 &&
      newRow < grid.length &&
      newCol >= 0 &&
      newCol < grid[0].length &&
      grid[newRow][newCol] !== "wall"
    ) {

      neighbors.push({
        row: newRow,
        col: newCol
      });
    }
  }

  return neighbors;
}

export function astar(
  grid: CellType[][],
  start: Position,
  goal: Position
) {

  const openList = [
    {
      ...start,
      f: 0
    }
  ];

  const cameFrom = new Map();

  const gScore = new Map();

  gScore.set(
    `${start.row}-${start.col}`,
    0
  );

  const visitedOrder: Position[] = [];

  while (openList.length > 0) {

    openList.sort((a, b) => a.f - b.f);

    const current = openList.shift()!;

    visitedOrder.push(current);

    if (
      current.row === goal.row &&
      current.col === goal.col
    ) {

      const path: Position[] = [];

      let tempKey =
        `${goal.row}-${goal.col}`;

      while (cameFrom.has(tempKey)) {

        const pos = tempKey
          .split("-")
          .map(Number);

        path.push({
          row: pos[0],
          col: pos[1]
        });

        tempKey = cameFrom.get(tempKey);
      }

      path.reverse();

      return {
        visitedOrder,
        path
      };
    }

    const neighbors =
      getNeighbors(current, grid);

    for (const neighbor of neighbors) {

      const currentKey =
        `${current.row}-${current.col}`;

      const neighborKey =
        `${neighbor.row}-${neighbor.col}`;

      const tentativeG =
        gScore.get(currentKey) + 1;

      if (
        !gScore.has(neighborKey) ||
        tentativeG <
        gScore.get(neighborKey)
      ) {

        cameFrom.set(
          neighborKey,
          currentKey
        );

        gScore.set(
          neighborKey,
          tentativeG
        );

        const f =
          tentativeG +
          heuristic(neighbor, goal);

        openList.push({
          ...neighbor,
          f
        });
      }
    }
  }

  return null;
}