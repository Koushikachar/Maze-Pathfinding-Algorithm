import { useEffect, useState } from "react";
import "./App.css";

function MazeGrid({ width = 15, height = 15 }) {
  let initialMaze = [
    ["wall", "wall", "wall", "wall"],
    ["start", "path", "path", "wall"],
    ["wall", "wall", "path", "wall"],
    ["wall", "wall", "path", "end"],
    ["wall", "wall", "wall", "wall"],
  ];
  const [maze, setMaze] = useState(initialMaze);
  const [timeoutId, setTimeoutId] = useState([]);

  useEffect(() => {
    generateMaze(width, height);
  }, []);

  function bfs(start) {
    let queue = [start];
    let visited = new Set(`${start[0]},${start[0]}`);

    function visitCell([x, y]) {
      setMaze((prevMaze) =>
        prevMaze.map((row, rowIndex) =>
          row.map((cell, cellIndex) => {
            if (rowIndex === y && cellIndex === x) {
              return cell == "end" ? "end" : "visited";
            }
            return cell;
          })
        )
      );

      if (maze[y][x] === "end") {
        return true;
      }
      return false;
    }

    function step() {
      if (queue.length === 0) {
        return;
      }
      const [x, y] = queue.shift();
      console.log("new step");
      const dirs = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ];

      for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (
          nx >= 0 &&
          nx < width &&
          ny >= 0 &&
          ny < height &&
          !visited.has(`${nx},${ny}`)
        ) {
          visited.add(`${nx},${ny}`);
          if (maze[ny][nx] === "path" || maze[ny][nx] === "end") {
            if (visitCell([nx, ny])) {
              return true;
            }
            queue.push([nx, ny]);
          }
        }
      }
      const timeoutIds = setTimeout(step, 100);
      setTimeoutId((previousTimeoutIds) => [...previousTimeoutIds, timeoutIds]);
    }
    step();
    return false;
  }

  function dfs(start) {
    let stack = [start];
    let visited = new Set(`${start[0]},${start[0]}`);

    function visitCell([x, y]) {
      setMaze((prevMaze) =>
        prevMaze.map((row, rowIndex) =>
          row.map((cell, cellIndex) => {
            if (rowIndex === y && cellIndex === x) {
              return cell == "end" ? "end" : "visited";
            }
            return cell;
          })
        )
      );
      if (maze[y][x] === "end") {
        return true;
      }
      return false;
    }

    function step() {
      if (stack.length === 0) {
        return;
      }
      const [x, y] = stack.pop();
      console.log("new step");
      const dirs = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ];
      for (const [dx, dy] of dirs) {
        const nx = x + dx;
        const ny = y + dy;
        if (
          nx >= 0 &&
          nx < width &&
          ny >= 0 &&
          ny < height &&
          !visited.has(`${nx},${ny}`)
        ) {
          visited.add(`${nx},${ny}`);
          if (maze[ny][nx] === "path" || maze[ny][nx] === "end") {
            if (visitCell([nx, ny])) {
              return true;
            }
            stack.push([nx, ny]);
          }
        }
      }
      const timeoutIds = setTimeout(step, 100);
      setTimeoutId((previousTimeoutIds) => [...previousTimeoutIds, timeoutIds]);
    }
    step();
    return false;
  }

  function generateMaze(height, width) {
    let matrix = [];
    for (let i = 0; i < height; i++) {
      let row = [];
      for (let j = 0; j < width; j++) {
        let cell = Math.random();
        row.push("wall");
      }
      matrix.push(row);
    }

    const dirs = [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ];

    function isCellValid(x, y) {
      return (
        y >= 0 && x >= 0 && x < width && y < height && matrix[y][x] === "wall"
      );
    }

    function carvePath(x, y) {
      matrix[y][x] = "path";

      const directions = dirs.sort(() => Math.random() - 0.5);

      for (let [dx, dy] of directions) {
        const nx = x + dx * 2;
        const ny = y + dy * 2;

        if (isCellValid(nx, ny)) {
          matrix[y + dy][x + dx] = "path";
          carvePath(nx, ny);
        }
      }
    }
    carvePath(1, 1);
    matrix[1][0] = "start";
    matrix[height - 2][width - 1] = "end";

    setMaze(matrix);
  }

  function refreshMaze() {
    timeoutId.forEach(clearTimeout);
    setTimeoutId([]);
    generateMaze(15, 15);
  }
  return (
    <div className="maze-grid">
      <div className="controls">
        <button className="maze-button" onClick={() => refreshMaze()}>
          Refresh Maze
        </button>
        <button className="maze-button" onClick={() => bfs([1, 0])}>
          BFS
        </button>
        <button className="maze-button" onClick={() => dfs([1, 0])}>
          DFS
        </button>
      </div>
      <div className="maze">
        {maze.map((row, rowIndex) => (
          <div className="row">
            {row.map((cell, cellIndex) => (
              <div className={`cell ${cell}`}></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MazeGrid;
