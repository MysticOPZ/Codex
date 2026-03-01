export type PanelState = "intact" | "damaged" | "destroyed";

export interface DestructiblePanel {
  readonly id: string;
  readonly maxHealth: number;
  health: number;
  state: PanelState;
}

export class DestructionSystem {
  private readonly panels = new Map<string, DestructiblePanel>();

  public register(panel: DestructiblePanel): void {
    this.panels.set(panel.id, panel);
  }

  public applyDamage(panelId: string, damage: number): PanelState | undefined {
    const panel = this.panels.get(panelId);
    if (!panel) {
      return undefined;
    }

    panel.health = Math.max(0, panel.health - damage);
    panel.state = panel.health === 0 ? "destroyed" : panel.health < panel.maxHealth * 0.5 ? "damaged" : "intact";
    return panel.state;
  }

  public update(deltaTime: number): void {
    void deltaTime;
  }
}
