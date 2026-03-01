import "dotenv/config";

export interface ServerConfig {
  readonly port: number;
  readonly tickRateHz: number;
  readonly prepPhaseSeconds: number;
  readonly roundSeconds: number;
}

export const serverConfig: ServerConfig = {
  port: Number(process.env.PORT ?? 3000),
  tickRateHz: Number(process.env.TICK_RATE_HZ ?? 30),
  prepPhaseSeconds: Number(process.env.PREP_PHASE_SECONDS ?? 30),
  roundSeconds: Number(process.env.ROUND_SECONDS ?? 180)
};
