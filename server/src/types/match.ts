export interface PlayerInputPacket {
  readonly sequence: number;
  readonly moveX: number;
  readonly moveY: number;
  readonly sprinting: boolean;
  readonly firing: boolean;
}

export interface PlayerSnapshot {
  readonly id: string;
  x: number;
  y: number;
  health: number;
}

export interface MatchState {
  readonly round: number;
  readonly players: Map<string, PlayerSnapshot>;
}
