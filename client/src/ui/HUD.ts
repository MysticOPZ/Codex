import type { PlayerState } from "../gameplay/Player";

export class HUD {
  public update(state: PlayerState): void {
    document.title = `TBW | Stamina ${Math.round(state.stamina)} | Speed ${state.speed.toFixed(1)}`;
  }
}
