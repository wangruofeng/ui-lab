import { labelCanvas } from "../canvas-input.js";

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const size = 20;
const columns = canvas.width / size, rows = canvas.height / size;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let board = new Uint8Array(columns * rows), next = new Uint8Array(board.length);
let timer;
labelCanvas(canvas, "点击画布或按空格、回车，从随机细胞开始演化。再次操作可重新播种。", "Click or press Space or Enter to start with random cells. Repeat to reseed the grid.");

function evolve() {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      let neighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx || dy) neighbors += board[((y + dy + rows) % rows) * columns + (x + dx + columns) % columns];
        }
      }
      const i = y * columns + x;
      next[i] = Number(neighbors === 3 || (neighbors === 2 && board[i] === 1));
    }
  }
  [board, next] = [next, board];
  for (let i = 0; i < board.length; i++) {
    const x = (i % columns) * size, y = Math.floor(i / columns) * size;
    ctx.fillStyle = board[i] ? "black" : "white";
    ctx.fillRect(x, y, size, size);
    ctx.strokeRect(x, y, size, size);
  }
}

function restart() {
  for (let i = 0; i < board.length; i++) board[i] = Number(Math.random() < 0.5);
  evolve();
  schedule();
}

function schedule() {
  clearInterval(timer);
  timer = setInterval(evolve, reduced.matches ? 500 : 100);
}

ctx.fillRect(0, 0, canvas.width, canvas.height);
canvas.addEventListener("click", restart);
canvas.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.code !== "Space") return;
  event.preventDefault();
  if (!event.repeat) restart();
});
reduced.addEventListener("change", () => { if (timer !== undefined) schedule(); });
