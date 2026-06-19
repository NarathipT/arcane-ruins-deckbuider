import { describe, expect, it } from "vitest";
import { advanceRuneChain } from "../runeChain";

describe("advanceRuneChain", () => {
  it("triggers Fire + Fire burn", () => {
    expect(advanceRuneChain({ runes: ["fire"] }, "fire", "attack").bonusEffects).toEqual([
      { kind: "status", target: "enemy", status: "burn", amount: 2 },
    ]);
  });

  it("triggers Frost + Arcane block and draw", () => {
    expect(advanceRuneChain({ runes: ["frost"] }, "arcane", "skill").bonusEffects).toEqual([
      { kind: "block", amount: 3 },
      { kind: "draw", amount: 1 },
    ]);
  });

  it("triggers Void + spell damage", () => {
    expect(advanceRuneChain({ runes: ["void"] }, "fire", "attack").bonusEffects).toEqual([
      { kind: "damage", amount: 3 },
    ]);
  });

  it("triggers Arcane finisher damage", () => {
    expect(advanceRuneChain({ runes: ["arcane", "arcane"] }, "arcane", "finisher").bonusEffects).toEqual([
      { kind: "damage", amount: 8 },
    ]);
  });

  it("does not trigger Arcane finisher with only one arcane rune", () => {
    const result = advanceRuneChain({ runes: [] }, "arcane", "finisher");

    expect(result.bonusEffects).toEqual([]);
    expect(result.state).toEqual({ runes: ["arcane"], lastBonus: undefined });
  });

  it("does not trigger Arcane finisher with only two arcane runes", () => {
    const result = advanceRuneChain({ runes: ["arcane"] }, "arcane", "finisher");

    expect(result.bonusEffects).toEqual([]);
    expect(result.state).toEqual({ runes: ["arcane", "arcane"], lastBonus: undefined });
  });
});
