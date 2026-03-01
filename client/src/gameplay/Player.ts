import { gameClientConfig } from "../config/gameConfig";
import type { InputManager } from "../core/InputManager";

export interface PlayerState {
  stamina: number;
  speed: number;
}

export class Player {
  public readonly state: PlayerState = { stamina: 100, speed: 0 };

  public update(deltaTime: number, input: InputManager): void {
    const sprinting = input.isPressed("shift") && this.state.stamina > 0;
    const crouching = input.isPressed("control");

    if (sprinting) {
      this.state.stamina = Math.max(0, this.state.stamina - gameClientConfig.movement.staminaDrainPerSecond * deltaTime);
      this.state.speed = gameClientConfig.movement.sprintSpeed;
      return;
    }

    this.state.stamina = Math.min(100, this.state.stamina + 10 * deltaTime);
    this.state.speed = crouching ? gameClientConfig.movement.crouchSpeed : gameClientConfig.movement.walkSpeed;
  }
}
