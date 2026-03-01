export type FireMode = "semi" | "auto";

export interface WeaponStats {
  readonly fireMode: FireMode;
  readonly roundsPerMinute: number;
  readonly recoilPerShot: number;
  readonly penetrationPower: number;
}

export class Weapon {
  public constructor(public readonly id: string, public readonly stats: WeaponStats) {}

  public canFire(nowMs: number, lastShotMs: number): boolean {
    const msPerShot = 60000 / this.stats.roundsPerMinute;
    return nowMs - lastShotMs >= msPerShot;
  }
}
