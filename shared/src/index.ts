export interface RoundRules {
  readonly prepPhaseSeconds: number;
  readonly attackPhaseSeconds: number;
  readonly teamSize: number;
}

export const defaultRoundRules: RoundRules = {
  prepPhaseSeconds: 30,
  attackPhaseSeconds: 180,
  teamSize: 5
};
