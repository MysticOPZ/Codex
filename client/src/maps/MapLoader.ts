export interface MapDefinition {
  readonly id: string;
  readonly floors: number;
  readonly breachPoints: number;
}

export class MapLoader {
  public async load(mapId: string): Promise<MapDefinition> {
    return {
      id: mapId,
      floors: 2,
      breachPoints: 4
    };
  }
}
