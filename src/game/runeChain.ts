import type { CardEffect, CardType, Rune, RuneChainState } from "./types";

export interface RuneChainResult {
  state: RuneChainState;
  bonusEffects: CardEffect[];
  message?: string;
}

export function advanceRuneChain(
  current: RuneChainState,
  rune: Rune | undefined,
  cardType: CardType,
): RuneChainResult {
  if (!rune) {
    return {
      state: { ...current, lastBonus: undefined },
      bonusEffects: [],
    };
  }

  const runes = [...current.runes, rune].slice(-3);
  const lastTwo = runes.slice(-2);
  const lastThree = runes.slice(-3);

  if (cardType === "finisher" && lastThree.length === 3 && lastThree.every((item) => item === "arcane")) {
    const message = "Arcane finisher deals 8 bonus damage.";
    return {
      state: { runes, lastBonus: message },
      bonusEffects: [{ kind: "damage", amount: 8 }],
      message,
    };
  }

  if (lastTwo[0] === "fire" && lastTwo[1] === "fire") {
    const message = "Fire resonance applies 2 burn.";
    return {
      state: { runes, lastBonus: message },
      bonusEffects: [{ kind: "status", target: "enemy", status: "burn", amount: 2 }],
      message,
    };
  }

  if (lastTwo[0] === "frost" && lastTwo[1] === "arcane") {
    const message = "Frost script gains 3 block and draws 1 card.";
    return {
      state: { runes, lastBonus: message },
      bonusEffects: [
        { kind: "block", amount: 3 },
        { kind: "draw", amount: 1 },
      ],
      message,
    };
  }

  if (lastTwo[0] === "void" && cardType !== "curse") {
    const message = "Void echo deals 3 bonus damage.";
    return {
      state: { runes, lastBonus: message },
      bonusEffects: [{ kind: "damage", amount: 3 }],
      message,
    };
  }

  return {
    state: { runes, lastBonus: undefined },
    bonusEffects: [],
  };
}
