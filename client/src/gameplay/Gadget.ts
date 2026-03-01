export interface Gadget {
  readonly id: string;
  readonly cooldownSeconds: number;
  activate(): void;
}
