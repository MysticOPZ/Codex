import { GameEngine } from "./core/GameEngine";

const canvas = document.getElementById("game-canvas");
if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("Expected #game-canvas to be an HTMLCanvasElement");
}

const engine = new GameEngine(canvas);
engine.start();
