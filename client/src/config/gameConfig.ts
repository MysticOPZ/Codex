export interface MovementConfig {
  readonly walkSpeed: number;
  readonly sprintSpeed: number;
  readonly crouchSpeed: number;
  readonly staminaDrainPerSecond: number;
}

export interface GameClientConfig {
  readonly maxFps: number;
  readonly movement: MovementConfig;
  readonly serverUrl: string;
}

export const gameClientConfig: GameClientConfig = {
  maxFps: Number(import.meta.env.VITE_MAX_FPS ?? 144),
  movement: {
    walkSpeed: Number(import.meta.env.VITE_WALK_SPEED ?? 2.2),
    sprintSpeed: Number(import.meta.env.VITE_SPRINT_SPEED ?? 3.8),
    crouchSpeed: Number(import.meta.env.VITE_CROUCH_SPEED ?? 1.6),
    staminaDrainPerSecond: Number(import.meta.env.VITE_STAMINA_DRAIN ?? 14)
  },
  serverUrl: import.meta.env.VITE_SERVER_URL ?? "http://localhost:3000"
};
