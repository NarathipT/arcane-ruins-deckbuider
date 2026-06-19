import type { CardDefinition } from "./types";

export const CARD_LIBRARY: CardDefinition[] = [
  {
    id: "ember-bolt",
    name: "Ember Bolt",
    type: "attack",
    cost: 1,
    rune: "fire",
    effects: [{ kind: "damage", amount: 6 }],
    text: "Deal 6 damage.",
    starterCopies: 4,
  },
  {
    id: "frost-guard",
    name: "Frost Guard",
    type: "guard",
    cost: 1,
    rune: "frost",
    effects: [{ kind: "block", amount: 5 }],
    text: "Gain 5 block.",
    starterCopies: 4,
  },
  {
    id: "arcane-spark",
    name: "Arcane Spark",
    type: "skill",
    cost: 0,
    rune: "arcane",
    effects: [{ kind: "draw", amount: 1 }],
    text: "Draw 1 card.",
    starterCopies: 2,
  },
  {
    id: "flare",
    name: "Flare",
    type: "attack",
    cost: 1,
    rune: "fire",
    effects: [
      { kind: "damage", amount: 4 },
      { kind: "status", target: "enemy", status: "burn", amount: 2 },
    ],
    text: "Deal 4 damage. Apply 2 burn.",
  },
  {
    id: "ice-lance",
    name: "Ice Lance",
    type: "attack",
    cost: 1,
    rune: "frost",
    effects: [
      { kind: "damage", amount: 5 },
      { kind: "status", target: "enemy", status: "weak", amount: 1 },
    ],
    text: "Deal 5 damage. Apply 1 weak.",
  },
  {
    id: "mana-thread",
    name: "Mana Thread",
    type: "skill",
    cost: 0,
    rune: "arcane",
    effects: [{ kind: "energy", amount: 1 }],
    text: "Gain 1 energy.",
  },
  {
    id: "ward-script",
    name: "Ward Script",
    type: "guard",
    cost: 1,
    rune: "arcane",
    effects: [
      { kind: "block", amount: 4 },
      { kind: "draw", amount: 1 },
    ],
    text: "Gain 4 block. Draw 1 card.",
  },
  {
    id: "void-tap",
    name: "Void Tap",
    type: "skill",
    cost: 0,
    rune: "void",
    effects: [
      { kind: "energy", amount: 2 },
      { kind: "curse", count: 1 },
    ],
    text: "Gain 2 energy. Add 1 curse.",
  },
  {
    id: "ash-wave",
    name: "Ash Wave",
    type: "attack",
    cost: 2,
    rune: "fire",
    effects: [
      { kind: "damage", amount: 10 },
      { kind: "status", target: "enemy", status: "burn", amount: 3 },
    ],
    text: "Deal 10 damage. Apply 3 burn.",
  },
  {
    id: "glacier-shell",
    name: "Glacier Shell",
    type: "guard",
    cost: 2,
    rune: "frost",
    effects: [
      { kind: "block", amount: 11 },
      { kind: "status", target: "player", status: "ward", amount: 1 },
    ],
    text: "Gain 11 block. Gain 1 ward.",
  },
  {
    id: "rune-sight",
    name: "Rune Sight",
    type: "skill",
    cost: 1,
    rune: "arcane",
    effects: [{ kind: "draw", amount: 2 }],
    text: "Draw 2 cards.",
  },
  {
    id: "hollow-mark",
    name: "Hollow Mark",
    type: "attack",
    cost: 1,
    rune: "void",
    effects: [
      { kind: "damage", amount: 8 },
      { kind: "curse", count: 1 },
    ],
    text: "Deal 8 damage. Add 1 curse.",
  },
  {
    id: "spell-weave",
    name: "Spell Weave",
    type: "skill",
    cost: 1,
    rune: "arcane",
    effects: [
      { kind: "draw", amount: 1 },
      { kind: "energy", amount: 1 },
    ],
    text: "Draw 1 card. Gain 1 energy.",
  },
  {
    id: "burning-aegis",
    name: "Burning Aegis",
    type: "guard",
    cost: 1,
    rune: "fire",
    effects: [
      { kind: "block", amount: 6 },
      { kind: "status", target: "enemy", status: "burn", amount: 1 },
    ],
    text: "Gain 6 block. Apply 1 burn.",
  },
  {
    id: "ruin-comet",
    name: "Ruin Comet",
    type: "finisher",
    cost: 2,
    rune: "arcane",
    effects: [{ kind: "damage", amount: 14 }],
    text: "Deal 14 damage.",
  },
  {
    id: "static-curse",
    name: "Static Curse",
    type: "curse",
    cost: 0,
    effects: [{ kind: "status", target: "player", status: "curse", amount: 1 }],
    text: "Gain 1 curse.",
  },
];

export const CURSE_CARD = CARD_LIBRARY.find((card) => card.id === "static-curse")!;

export function createStarterDeck(): CardDefinition[] {
  return CARD_LIBRARY.flatMap((card) =>
    Array.from({ length: card.starterCopies ?? 0 }, () => card)
  );
}
