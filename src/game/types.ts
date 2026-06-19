export type Rune = "fire" | "frost" | "arcane" | "void";
export type CardType = "attack" | "guard" | "skill" | "finisher" | "curse";
export type StatusId = "burn" | "weak" | "ward" | "curse";

export type CardEffect =
  | { kind: "damage"; amount: number }
  | { kind: "block"; amount: number }
  | { kind: "draw"; amount: number }
  | { kind: "energy"; amount: number }
  | { kind: "status"; target: "player" | "enemy"; status: StatusId; amount: number }
  | { kind: "curse"; count: number };

export interface CardDefinition {
  id: string;
  name: string;
  type: CardType;
  cost: number;
  rune?: Rune;
  effects: CardEffect[];
  text: string;
  starterCopies?: number;
}

export interface StatusStack {
  id: StatusId;
  amount: number;
}

export interface CombatantState {
  hp: number;
  maxHp: number;
  block: number;
  statuses: StatusStack[];
}

export type EnemyIntent =
  | { kind: "attack"; amount: number; label: string }
  | { kind: "block"; amount: number; label: string }
  | { kind: "curse"; amount: number; label: string }
  | { kind: "status"; target: "player" | "enemy"; status: StatusId; amount: number; label: string }
  | { kind: "attackAndCurse"; damage: number; curse: number; label: string };

export interface EnemyDefinition {
  id: string;
  name: string;
  maxHp: number;
  intents: readonly [EnemyIntent, ...EnemyIntent[]];
}

export interface EnemyState extends CombatantState {
  id: string;
  name: string;
  intentIndex: number;
  intent: EnemyIntent;
}

export interface PlayerState extends CombatantState {
  energy: number;
  maxEnergy: number;
}

export interface RuneChainState {
  runes: Rune[];
  lastBonus?: string;
}

export interface CombatState {
  player: PlayerState;
  enemy: EnemyState;
  drawPile: CardDefinition[];
  hand: CardDefinition[];
  discardPile: CardDefinition[];
  exhaustPile: CardDefinition[];
  runeChain: RuneChainState;
  turn: number;
  phase: "combat" | "reward" | "victory" | "defeat";
  log: string[];
}

export interface RunState {
  deck: CardDefinition[];
  encounterIndex: number;
  completed: boolean;
}
