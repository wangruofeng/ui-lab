import { ctx, label, fill, disk, loop, activate } from "../drawing.js";

label("点击重投九个球", "Click to drop nine new balls");
let balls;
function draw() {
  fill("#333");
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 200, 720, 200);
  ctx.lineWidth = 2;
  balls.forEach((ball, i) => {
    const radius = ball.mass * 8;
    if (ball.y > 200) ball.speed /= 1 + .1 * Math.abs(ball.speed) / ball.mass;
    ball.speed += .1;
    ball.y += ball.speed;
    if (ball.y > 400 - radius) {
      ball.y = 400 - radius;
      ball.speed *= -.9;
    }
    disk(40 + i * 80, ball.y, radius, "hsl(" + i * 40 + " 100% 50%)", "black");
  });
}
function reset() {
  balls = Array.from({ length: 9 }, () => ({ mass: .5 + 2.5 * Math.random(), speed: 0, y: 0 }));
  draw();
}
reset();
const play = loop(draw);
activate(() => {
  reset();
  play(true);
});
