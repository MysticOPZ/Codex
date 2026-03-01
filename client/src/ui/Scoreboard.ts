export interface ScoreboardEntry {
  readonly playerId: string;
  readonly kills: number;
  readonly deaths: number;
}

export class Scoreboard {
  private readonly entries: ScoreboardEntry[] = [];

  public setEntries(entries: ScoreboardEntry[]): void {
    this.entries.length = 0;
    this.entries.push(...entries);
  }

  public getEntries(): readonly ScoreboardEntry[] {
    return this.entries;
  }
}
