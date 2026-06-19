import { describe, expect, it } from "vitest";
import { ENEMIES } from "../enemies";
import { createInitialCombatState, deterministicShuffle } from "../state";

describe("state setup", () => {
  it("creates combat with a five-card hand", () => {
    const state = createInitialCombatState(ENEMIES.stoneWarden, 7);
    expect(state.player.hp).toBe(70);
    expect(state.enemy.name).toBe("Stone Warden");
    expect(state.hand).toHaveLength(5);
    expect(state.drawPile).toHaveLength(5);
    expect(state.phase).toBe("combat");
  });

  it("shuffles deterministically", () => {
    expect(deterministicShuffle(["a", "b", "c"], 5)).toEqual(deterministicShuffle(["a", "b", "c"], 5));
  });
});
