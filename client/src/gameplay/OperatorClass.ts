import type { Gadget } from "./Gadget";
import type { Weapon } from "./Weapon";

export interface OperatorClass {
  readonly id: string;
  readonly role: "attack" | "defense";
  readonly primaryWeapon: Weapon;
  readonly secondaryWeapon: Weapon;
  readonly gadget: Gadget;
  readonly passiveAbility: string;
}
