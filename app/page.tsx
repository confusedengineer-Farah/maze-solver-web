"use client";

import { useState } from "react";
import {
  astar,
  CellType
} from "../utils/astar";


const ROWS = 20;
const COLS = 20;

// type CellType =
//   | "empty"
//   | "wall"
//   | "start"
//   | "goal"
//   | "visited"
//   | "path";

export default function Home() {

  const [mode, setMode] = useState<
    "wall" | "start" | "goal"
  >("wall");

  const [grid, setGrid] = useState<CellType[][]>(
    Array.from({ length: ROWS }, () =>
      Array.from({ length: COLS }, () => "empty")
    )
  );

  function handleCellClick(
    row: number,
    col: number
  ) {

    const newGrid = grid.map(r => [...r]);

    if (mode === "wall") {

      newGrid[row][col] =
        newGrid[row][col] === "wall"
          ? "empty"
          : "wall";
    }

    if (mode === "start") {

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {

          if (newGrid[r][c] === "start") {
            newGrid[r][c] = "empty";
          }
        }
      }

      newGrid[row][col] = "start";
    }

    if (mode === "goal") {

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {

          if (newGrid[r][c] === "goal") {
            newGrid[r][c] = "empty";
          }
        }
      }

      newGrid[row][col] = "goal";
    }

    setGrid(newGrid);
  }

  function getCellColor(cell: CellType) {

    switch (cell) {

      case "wall":
        return "bg-white";

      case "start":
        return "bg-green-500";

      case "goal":
        return "bg-red-500";

      case "visited":
        return "bg-blue-500";

      case "path":
        return "bg-yellow-400";

      default:
        return "bg-gray-800";
    }
  }

  function sleep(ms: number) {

    return new Promise(resolve =>
      setTimeout(resolve, ms)
    );
  }

  async function solveMaze() {

    let start = null;
    let goal = null;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {

        if (grid[r][c] === "start") {
          start = { row: r, col: c };
        }

        if (grid[r][c] === "goal") {
          goal = { row: r, col: c };
        }
      }
    }

    if (!start || !goal) {
      alert("Place start and goal!");
      return;
    }

    const result =
      astar(grid, start, goal);

    if (!result) {
      alert("No path found!");
      return;
    }

    const newGrid =
      grid.map(row => [...row]);

    // ANIMATE VISITED NODES

    for (const node of result.visitedOrder) {

      if (
        newGrid[node.row][node.col]
        === "empty"
      ) {

        newGrid[node.row][node.col]
          = "visited";

        setGrid(
          newGrid.map(row => [...row])
        );

        await sleep(20);
      }
    }

    // ANIMATE FINAL PATH

    for (const node of result.path) {

      if (
        newGrid[node.row][node.col]
        !== "start" &&
        newGrid[node.row][node.col]
        !== "goal"
      ) {

        newGrid[node.row][node.col]
          = "path";

        setGrid(
          newGrid.map(row => [...row])
        );

        await sleep(40);
      }
    }
  }

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center gap-6">

      <h1 className="text-white text-3xl font-bold">
        A* Maze Solver
      </h1>

      <div className="flex gap-4 flex-wrap justify-center">

        <button
          onClick={() => setMode("wall")}
          className="px-4 py-2 bg-white text-black rounded-lg"
        >
          Wall Mode
        </button>

        <button
          onClick={() => setMode("start")}
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Start Mode
        </button>

        <button
          onClick={() => setMode("goal")}
          className="px-4 py-2 bg-red-500 text-white rounded-lg"
        >
          Goal Mode
        </button>

        <button
          onClick={solveMaze}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Solve
        </button>

        <button
    onClick={() => {

      const emptyGrid =
        Array.from(
          { length: ROWS },
          () =>
            Array.from(
              { length: COLS },
              () => "empty" as CellType
            )
        );

      setGrid(emptyGrid);
    }}

    className="px-4 py-2 bg-purple-500 text-white rounded-lg"
  >
    Clear
  </button>

      </div>

      <div
        className="grid gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 30px)`
        }}
      >

        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => (

            <div
              key={`${rowIndex}-${colIndex}`}

              onClick={() =>
                handleCellClick(rowIndex, colIndex)
              }

              className={`
                w-[30px]
                h-[30px]
                border
                border-gray-700
                cursor-pointer
                transition-all
                ${getCellColor(cell)}
              `}
            />

          ))
        )}

      </div>

    </main>
  );
}