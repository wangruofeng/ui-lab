// Project each card onto the stage before painting. A flat stacking context
// keeps the rotating gallery inside the scaled preview iframe.
function positionCarouselCard(el, pose, comp) {
  const depth = (comp.cameraDistance || comp.cameraZoom) + pose.z;
  if (depth <= 0 || pose.visible === false) {
    el.style.visibility = "hidden";
    return;
  }
  el.style.visibility = "visible";
  const perspective = comp.cameraZoom / depth;
  const cx = comp.width / 2;
  const cy = comp.height / 2;
  const x = cx + (pose.x - cx) * perspective;
  const y = cy + (pose.y - cy) * perspective;
  const rad = Math.PI / 180;
  const rx = pose.rotX * rad, ry = pose.rotY * rad, rz = pose.rotZ * rad;
  const sx = Math.sin(rx), sy = Math.sin(ry), sz = Math.sin(rz);
  const ax = Math.cos(rx), ay = Math.cos(ry), az = Math.cos(rz);
  const scale = pose.scale * perspective;
  // Project the two local image axes as well as the card center.
  function axis(dx, dy, dz) {
    return [
      scale * (dx + (pose.x - cx) * dz / depth),
      scale * (dy + (pose.y - cy) * dz / depth),
    ];
  }
  const [a, b] = axis(ay * az + sy * sx * sz, ax * sz, -sy * az + ay * sx * sz);
  const [c, d] = axis(-ay * sz + sy * sx * az, ax * az, sy * sz + ay * sx * az);
  el.style.transform = `matrix(${a},${b},${c},${d},${x},${y})`;
  el.style.zIndex = String(Math.round(-pose.z * 100));
}
