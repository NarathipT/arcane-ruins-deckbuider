import { describe, expect, it } from "vitest";
import { CARD_LIBRARY, createStarterDeck } from "../cards";
import { addRewardCard, createRewards } from "../rewards";

describe("rewards", () => {
  it("creates three non-starter non-curse card rewards", () => {
    const rewards = createRewards(3);

    expect(rewards).toHaveLength(3);
    expect(rewards.every((card) => card.type !== "curse")).toBe(true);
    expect(rewards.every((card) => card.starterCopies === undefined)).toBe(true);
  });

  it("appends reward cards without mutating the original deck", () => {
    const deck = createStarterDeck();
    const originalIds = deck.map((card) => card.id);
    const reward = CARD_LIBRARY.find((card) => card.id === "flare")!;

    const updated = addRewardCard(deck, reward);

    expect(updated).toEqual([...deck, reward]);
    expect(updated).not.toBe(deck);
    expect(deck.map((card) => card.id)).toEqual(originalIds);
  });
});
