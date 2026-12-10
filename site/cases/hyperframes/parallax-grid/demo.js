import { nativeScene } from "../catalog/native-player.js";

await nativeScene(document.querySelector("iframe"), { scene: "./scene.html", reverse: true });
