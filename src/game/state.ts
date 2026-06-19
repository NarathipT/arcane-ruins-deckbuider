import { createStarterDeck } from "./cards";
import { createEnemyState } from "./enemies";
import type { CardDefinition, CombatState, EnemyDefinition } from "./types";

export function createInitialCombatState(
  enemy: EnemyDefinition,
  seed = 1,
  deck = createStarterDeck(),
): CombatState {
  const shuffled = deterministicShuffle(deck, seed);

  return {
    player: {
      hp: 70,
      maxHp: 70,
      block: 0,
      statuses: [],
      energy: 3,
      maxEnergy: 3,
    },
    enemy: createEnemyState(enemy),
    drawPile: shuffled.slice(5),
    hand: shuffled.slice(0, 5),
    discardPile: [],
    exhaustPile: [],
    runeChain: { runes: [] },
    turn: 1,
    phase: "combat",
    log: ["The Rune Mage enters the ruins."],
  };
}

export function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const shuffled = [...items];
  let random = seed >>> 0;

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    random = (random * 1664525 + 1013904223) % 4294967296;
    const swapIndex = random % (index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}
