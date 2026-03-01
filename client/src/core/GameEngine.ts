import { gameClientConfig } from "../config/gameConfig";
import { DestructionSystem } from "../gameplay/DestructionSystem";
import { Player } from "../gameplay/Player";
import { HUD } from "../ui/HUD";
import { InputManager } from "./InputManager";
import { SceneManager } from "./SceneManager";

export class GameEngine {
  private readonly sceneManager: SceneManager;
  private readonly inputManager = new InputManager();
  private readonly player = new Player();
  private readonly destructionSystem = new DestructionSystem();
  private readonly hud = new HUD();
  private previousTime = performance.now();

  public constructor(canvas: HTMLCanvasElement) {
    this.sceneManager = new SceneManager(canvas);
  }

  public start(): void {
    this.inputManager.start();
    requestAnimationFrame(this.tick);
  }

  private readonly tick = (currentTime: number): void => {
    const deltaMs = Math.min(1000 / gameClientConfig.maxFps, currentTime - this.previousTime);
    this.previousTime = currentTime;
    const deltaTime = deltaMs / 1000;

    this.player.update(deltaTime, this.inputManager);
    this.destructionSystem.update(deltaTime);
    this.hud.update(this.player.state);
    this.sceneManager.render();

    requestAnimationFrame(this.tick);
  };
}
