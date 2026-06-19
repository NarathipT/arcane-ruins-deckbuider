import { describe, expect, it } from "vitest";
import { ENEMIES } from "../enemies";
import { createInitialCombatState, deterministicShuffle } from "../state";
import type { CardDefinition, EnemyDefinition } from "../types";

const enemyWithoutIntents: EnemyDefinition = {
  id: "empty-intent",
  name: "Empty Intent",
  maxHp: 1,
  // @ts-expect-error Enemy definitions must always provide at least one intent.
  intents: [],
};

void enemyWithoutIntents;

function testCard(id: string): CardDefinition {
  return {
    id,
    name: id,
    type: "skill",
    cost: 0,
    effects: [],
    text: id,
  };
}

describe("state setup", () => {
  it("creates combat with a five-card hand", () => {
    const state = createInitialCombatState(ENEMIES.stoneWarden, 7);
    expect(state.player.hp).toBe(70);
    expect(state.enemy.name).toBe("Stone Warden");
    expect(state.hand).toHaveLength(5);
    expect(state.drawPile).toHaveLength(5);
    expect(state.phase).toBe("combat");
  });

  it("shuffles without mutating the input", () => {
    const input = ["a", "b", "c", "d", "e"];
    const original = [...input];

    deterministicShuffle(input, 5);

    expect(input).toEqual(original);
  });

  it("shuffles deterministically to a different permutation", () => {
    const input = ["a", "b", "c", "d", "e"];
    const shuffled = deterministicShuffle(input, 5);

    expect(shuffled).toEqual(deterministicShuffle(input, 5));
    expect([...shuffled].sort()).toEqual([...input].sort());
    expect(shuffled).not.toEqual(input);
  });

  it("splits a supplied deck without mutating it", () => {
    const deck = Array.from({ length: 8 }, (_, index) => testCard(`card-${index + 1}`));
    const originalIds = deck.map((card) => card.id);
    const expected = deterministicShuffle(deck, 3);

    const state = createInitialCombatState(ENEMIES.emberWisp, 3, deck);

    expect(deck.map((card) => card.id)).toEqual(originalIds);
    expect(state.hand).toEqual(expected.slice(0, 5));
    expect(state.drawPile).toEqual(expected.slice(5));
    expect(state.hand).toHaveLength(5);
    expect(state.drawPile).toHaveLength(3);
  });
});
