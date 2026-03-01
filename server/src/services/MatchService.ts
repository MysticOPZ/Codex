import type { MatchState, PlayerInputPacket, PlayerSnapshot } from "../types/match";

export class MatchService {
  private readonly maxSpeedPerTick: number;
  private readonly state: MatchState;

  public constructor(tickRateHz: number) {
    this.maxSpeedPerTick = 8 / tickRateHz;
    this.state = { round: 1, players: new Map<string, PlayerSnapshot>() };
  }

  public upsertPlayer(playerId: string): PlayerSnapshot {
    const existing = this.state.players.get(playerId);
    if (existing) {
      return existing;
    }

    const created: PlayerSnapshot = { id: playerId, x: 0, y: 0, health: 100 };
    this.state.players.set(playerId, created);
    return created;
  }

  public removePlayer(playerId: string): void {
    this.state.players.delete(playerId);
  }

  public applyInput(playerId: string, input: PlayerInputPacket): void {
    const player = this.upsertPlayer(playerId);
    const deltaX = Math.max(-this.maxSpeedPerTick, Math.min(this.maxSpeedPerTick, input.moveX * this.maxSpeedPerTick));
    const deltaY = Math.max(-this.maxSpeedPerTick, Math.min(this.maxSpeedPerTick, input.moveY * this.maxSpeedPerTick));
    player.x += deltaX;
    player.y += deltaY;
  }

  public snapshot(): { round: number; players: PlayerSnapshot[] } {
    return {
      round: this.state.round,
      players: [...this.state.players.values()]
    };
  }
}
