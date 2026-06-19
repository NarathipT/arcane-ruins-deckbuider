import { describe, expect, it } from "vitest";
import { CARD_LIBRARY, CURSE_CARD } from "../cards";
import { ENEMIES } from "../enemies";
import { endTurn, playCard } from "../combat";
import type { CardDefinition, CombatState } from "../types";

function card(id: string): CardDefinition {
  const definition = CARD_LIBRARY.find((item) => item.id === id);

  if (!definition) {
    throw new Error(`Missing test card ${id}`);
  }

  return definition;
}

function combatState(overrides: Partial<CombatState> = {}): CombatState {
  const emberBolt = card("ember-bolt");

  return {
    player: {
      hp: 70,
      maxHp: 70,
      block: 0,
      statuses: [],
      energy: 3,
      maxEnergy: 3,
    },
    enemy: {
      id: "training-dummy",
      name: "Training Dummy",
      hp: 30,
      maxHp: 30,
      block: 0,
      statuses: [],
      intentIndex: 0,
      intent: { kind: "attack", amount: 6, label: "Strike 6" },
    },
    drawPile: [],
    hand: [emberBolt],
    discardPile: [],
    exhaustPile: [],
    runeChain: { runes: [] },
    turn: 1,
    phase: "combat",
    log: [],
    ...overrides,
  };
}

describe("combat", () => {
  it("playCard spends energy, applies damage, removes card from hand, and discards non-curse cards", () => {
    const emberBolt = card("ember-bolt");
    const state = combatState({ hand: [emberBolt] });

    const next = playCard(state, 0);

    expect(next.player.energy).toBe(2);
    expect(next.enemy.hp).toBe(24);
    expect(next.hand).toEqual([]);
    expect(next.discardPile).toEqual([emberBolt]);
  });

  it("playCard refuses cards when energy is insufficient and keeps the hand unchanged", () => {
    const ashWave = card("ash-wave");
    const state = combatState({
      player: { ...combatState().player, energy: 1 },
      hand: [ashWave],
    });

    const next = playCard(state, 0);

    expect(next.player.energy).toBe(1);
    expect(next.enemy.hp).toBe(30);
    expect(next.hand).toEqual([ashWave]);
    expect(next.discardPile).toEqual([]);
    expect(next.log).toContain("Not enough energy for Ash Wave.");
  });

  it("endTurn discards hand, applies enemy intent, advances turn, resets energy, and draws a new hand", () => {
    const hand = [card("ember-bolt"), card("frost-guard")];
    const drawPile = [
      card("arcane-spark"),
      card("flare"),
      card("ice-lance"),
      card("mana-thread"),
      card("ward-script"),
    ];
    const state = combatState({
      player: { ...combatState().player, energy: 0, block: 2 },
      hand,
      drawPile,
      enemy: {
        ...combatState().enemy,
        intent: ENEMIES.stoneWarden.intents[0],
      },
    });

    const next = endTurn(state, ENEMIES.stoneWarden);

    expect(next.discardPile).toEqual(hand);
    expect(next.hand).toEqual(drawPile);
    expect(next.drawPile).toEqual([]);
    expect(next.player.hp).toBe(64);
    expect(next.player.block).toBe(0);
    expect(next.player.energy).toBe(3);
    expect(next.turn).toBe(2);
    expect(next.enemy.intentIndex).toBe(1);
    expect(next.enemy.intent).toEqual(ENEMIES.stoneWarden.intents[1]);
    expect(next.runeChain).toEqual({ runes: [] });
  });

  it("lethal card play switches to reward and clamps enemy hp to 0", () => {
    const state = combatState({
      enemy: { ...combatState().enemy, hp: 6 },
      hand: [card("ember-bolt")],
    });

    const next = playCard(state, 0);

    expect(next.enemy.hp).toBe(0);
    expect(next.phase).toBe("reward");
  });

  it("player death after enemy action switches to defeat and clamps player hp to 0", () => {
    const state = combatState({
      player: { ...combatState().player, hp: 4 },
      enemy: {
        ...combatState().enemy,
        intent: ENEMIES.stoneWarden.intents[0],
      },
    });

    const next = endTurn(state, ENEMIES.stoneWarden);

    expect(next.player.hp).toBe(0);
    expect(next.phase).toBe("defeat");
  });

  it("draws through the discard pile when the draw pile is empty", () => {
    const hand = [card("ember-bolt")];
    const discardPile = [card("flare"), card("ice-lance"), card("mana-thread")];
    const drawPile = [card("arcane-spark"), card("frost-guard")];
    const state = combatState({
      hand,
      drawPile,
      discardPile,
      enemy: {
        ...combatState().enemy,
        intent: { kind: "block", amount: 0, label: "Wait" },
      },
    });

    const next = endTurn(state, ENEMIES.stoneWarden);
    const availableCards = [...drawPile, ...hand, ...discardPile];

    expect(next.hand).toEqual(availableCards.slice(0, 5));
    expect(next.drawPile).toEqual(availableCards.slice(5));
    expect(next.discardPile).toEqual([]);
  });

  it("keeps enemy block intent for the next player turn and uses it to absorb damage", () => {
    const emberBolt = card("ember-bolt");
    const state = combatState({
      hand: [],
      drawPile: [emberBolt],
      enemy: {
        ...combatState().enemy,
        intentIndex: 1,
        intent: ENEMIES.stoneWarden.intents[1],
      },
    });

    const nextTurn = endTurn(state, ENEMIES.stoneWarden);

    expect(nextTurn.enemy.block).toBe(7);
    expect(nextTurn.hand).toEqual([emberBolt]);

    const afterAttack = playCard(nextTurn, 0);

    expect(afterAttack.enemy.hp).toBe(30);
    expect(afterAttack.enemy.block).toBe(1);
  });

  it("applies Ember Wisp burn pressure to the player when its status intent resolves", () => {
    const state = combatState({
      enemy: {
        ...combatState().enemy,
        id: ENEMIES.emberWisp.id,
        name: ENEMIES.emberWisp.name,
        maxHp: ENEMIES.emberWisp.maxHp,
        hp: ENEMIES.emberWisp.maxHp,
        intentIndex: 1,
        intent: ENEMIES.emberWisp.intents[1],
      },
    });

    const next = endTurn(state, ENEMIES.emberWisp);

    expect(next.player.statuses).toContainEqual({ id: "burn", amount: 2 });
    expect(next.log).toContain("Ember Wisp applies Soot Hex: Burn 2.");
  });

  it("applies rune chain bonus effects while playing cards", () => {
    const state = combatState({
      hand: [card("flare"), card("burning-aegis")],
    });

    const afterFirst = playCard(state, 0);
    const afterSecond = playCard(afterFirst, 0);

    expect(afterSecond.enemy.statuses).toContainEqual({ id: "burn", amount: 5 });
    expect(afterSecond.runeChain.lastBonus).toBe("Fire resonance applies 2 burn.");
  });

  it("exhausts curse cards instead of discarding them", () => {
    const state = combatState({
      hand: [CURSE_CARD],
    });

    const next = playCard(state, 0);

    expect(next.discardPile).toEqual([]);
    expect(next.exhaustPile).toEqual([CURSE_CARD]);
    expect(next.player.statuses).toContainEqual({ id: "curse", amount: 1 });
  });
});
