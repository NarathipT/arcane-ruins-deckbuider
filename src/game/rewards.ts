import { CARD_LIBRARY } from "./cards";
import type { CardDefinition } from "./types";

export function createRewards(seed: number, count = 3): CardDefinition[] {
  const rewardPool = CARD_LIBRARY.filter((card) => card.type !== "curse" && card.starterCopies === undefined);
  const start = seed % rewardPool.length;

  return Array.from({ length: count }, (_, index) => rewardPool[(start + index) % rewardPool.length]);
}

export function addRewardCard(deck: CardDefinition[], reward: CardDefinition): CardDefinition[] {
  return [...deck, reward];
}
