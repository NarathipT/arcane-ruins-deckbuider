import { describe, expect, it } from "vitest";
import { CARD_LIBRARY, createStarterDeck } from "../cards";

describe("card definitions", () => {
  it("defines 16 unique Rune Mage cards", () => {
    const ids = new Set(CARD_LIBRARY.map((card) => card.id));
    expect(CARD_LIBRARY).toHaveLength(16);
    expect(ids.size).toBe(16);
  });

  it("creates a starter deck with attacks, guards, and rune synergy", () => {
    const deck = createStarterDeck();
    expect(deck).toHaveLength(10);
    expect(deck.filter((card) => card.type === "attack").length).toBeGreaterThanOrEqual(4);
    expect(deck.filter((card) => card.type === "guard").length).toBeGreaterThanOrEqual(3);
    expect(deck.filter((card) => card.rune !== undefined).length).toBeGreaterThanOrEqual(4);
  });
});
