import type { EnemyDefinition, EnemyState } from "./types";

export const ENEMIES = {
  stoneWarden: {
    id: "stone-warden",
    name: "Stone Warden",
    maxHp: 42,
    intents: [
      { kind: "attack", amount: 8, label: "Strike 8" },
      { kind: "block", amount: 7, label: "Raise Guard 7" },
      { kind: "attack", amount: 10, label: "Heavy Strike 10" },
    ],
  },
  emberWisp: {
    id: "ember-wisp",
    name: "Ember Wisp",
    maxHp: 32,
    intents: [
      { kind: "attack", amount: 6, label: "Scorch 6" },
      { kind: "status", target: "player", status: "burn", amount: 2, label: "Soot Hex: Burn 2" },
      { kind: "attack", amount: 8, label: "Flare 8" },
    ],
  },
  hollowAcolyte: {
    id: "hollow-acolyte",
    name: "Hollow Acolyte",
    maxHp: 36,
    intents: [
      { kind: "curse", amount: 1, label: "Whisper Curse" },
      { kind: "attack", amount: 7, label: "Ritual Knife 7" },
      { kind: "block", amount: 5, label: "Hollow Ward 5" },
    ],
  },
  ruinArchivist: {
    id: "ruin-archivist",
    name: "Ruin Archivist",
    maxHp: 64,
    intents: [
      { kind: "attack", amount: 10, label: "Index Lash 10" },
      { kind: "block", amount: 12, label: "Seal Archive 12" },
      { kind: "attackAndCurse", damage: 8, curse: 1, label: "Forbidden Page 8 + Curse" },
    ],
  },
} satisfies Record<string, EnemyDefinition>;

export function createEnemyState(definition: EnemyDefinition): EnemyState {
  return {
    id: definition.id,
    name: definition.name,
    hp: definition.maxHp,
    maxHp: definition.maxHp,
    block: 0,
    statuses: [],
    intentIndex: 0,
    intent: definition.intents[0],
  };
}

export function nextEnemyIntent(enemy: EnemyState, definition: EnemyDefinition): EnemyState {
  const intentIndex = (enemy.intentIndex + 1) % definition.intents.length;

  return {
    ...enemy,
    intentIndex,
    intent: definition.intents[intentIndex],
  };
}
