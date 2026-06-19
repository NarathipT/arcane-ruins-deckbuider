import { CURSE_CARD } from "./cards";
import { nextEnemyIntent } from "./enemies";
import { advanceRuneChain } from "./runeChain";
import type { CardEffect, CombatantState, CombatState, EnemyDefinition, EnemyIntent, StatusId } from "./types";

const HAND_SIZE = 5;

export function playCard(state: CombatState, handIndex: number): CombatState {
  if (state.phase !== "combat") {
    return state;
  }

  const card = state.hand[handIndex];

  if (!card) {
    return appendLog(state, "No card in that hand slot.");
  }

  if (state.player.energy < card.cost) {
    return appendLog(state, `Not enough energy for ${card.name}.`);
  }

  const hand = state.hand.filter((_, index) => index !== handIndex);
  let next: CombatState = {
    ...state,
    player: {
      ...state.player,
      energy: state.player.energy - card.cost,
    },
    hand,
  };

  next = applyEffects(next, card.effects);

  const runeChain = advanceRuneChain(next.runeChain, card.rune, card.type);
  next = {
    ...next,
    runeChain: runeChain.state,
    log: runeChain.message ? [...next.log, runeChain.message] : next.log,
  };
  next = applyEffects(next, runeChain.bonusEffects);

  next =
    card.type === "curse"
      ? { ...next, exhaustPile: [...next.exhaustPile, card] }
      : { ...next, discardPile: [...next.discardPile, card] };

  if (next.enemy.hp <= 0) {
    return {
      ...next,
      enemy: {
        ...next.enemy,
        hp: 0,
      },
      phase: "reward",
    };
  }

  return next;
}

export function endTurn(state: CombatState, enemyDefinition: EnemyDefinition): CombatState {
  if (state.phase !== "combat") {
    return state;
  }

  let next: CombatState = {
    ...state,
    enemy: {
      ...state.enemy,
      block: 0,
    },
    hand: [],
    discardPile: [...state.hand, ...state.discardPile],
  };

  next = applyEnemyIntent(next, next.enemy.intent);

  if (next.player.hp <= 0) {
    return {
      ...next,
      player: {
        ...next.player,
        hp: 0,
      },
      phase: "defeat",
    };
  }

  const rotatedEnemy = nextEnemyIntent(next.enemy, enemyDefinition);
  next = {
    ...next,
    player: {
      ...next.player,
      block: 0,
      energy: next.player.maxEnergy,
    },
    enemy: {
      ...rotatedEnemy,
    },
    runeChain: { runes: [] },
    turn: next.turn + 1,
  };

  return drawCards(next, HAND_SIZE);
}

export function applyEffects(state: CombatState, effects: CardEffect[]): CombatState {
  return effects.reduce((current, effect) => {
    switch (effect.kind) {
      case "damage":
        return {
          ...current,
          enemy: applyDamage(current.enemy, effect.amount),
        };
      case "block":
        return {
          ...current,
          player: {
            ...current.player,
            block: current.player.block + effect.amount,
          },
        };
      case "draw":
        return drawCards(current, effect.amount);
      case "energy":
        return {
          ...current,
          player: {
            ...current.player,
            energy: current.player.energy + effect.amount,
          },
        };
      case "status":
        return applyStatusEffect(current, effect.target, effect.status, effect.amount);
      case "curse":
        return {
          ...current,
          discardPile: [
            ...current.discardPile,
            ...Array.from({ length: effect.count }, () => CURSE_CARD),
          ],
        };
      default:
        return current;
    }
  }, state);
}

function applyEnemyIntent(state: CombatState, intent: EnemyIntent): CombatState {
  switch (intent.kind) {
    case "attack":
      return {
        ...state,
        player: applyDamage(state.player, intent.amount),
      };
    case "block":
      return {
        ...state,
        enemy: {
          ...state.enemy,
          block: state.enemy.block + intent.amount,
        },
      };
    case "curse":
      return {
        ...state,
        discardPile: [
          ...state.discardPile,
          ...Array.from({ length: intent.amount }, () => CURSE_CARD),
        ],
      };
    case "status":
      return applyStatusEffect(
        appendLog(state, `${state.enemy.name} applies ${intent.label}.`),
        intent.target,
        intent.status,
        intent.amount,
      );
    case "attackAndCurse":
      return {
        ...state,
        player: applyDamage(state.player, intent.damage),
        discardPile: [
          ...state.discardPile,
          ...Array.from({ length: intent.curse }, () => CURSE_CARD),
        ],
      };
    default:
      return state;
  }
}

function drawCards(state: CombatState, count: number): CombatState {
  let drawPile = [...state.drawPile];
  let discardPile = [...state.discardPile];
  const hand = [...state.hand];

  for (let index = 0; index < count; index += 1) {
    if (drawPile.length === 0) {
      if (discardPile.length === 0) {
        break;
      }

      drawPile = discardPile;
      discardPile = [];
    }

    const [drawn, ...remaining] = drawPile;
    hand.push(drawn);
    drawPile = remaining;
  }

  return {
    ...state,
    drawPile,
    hand,
    discardPile,
  };
}

function applyDamage<T extends CombatantState>(target: T, amount: number): T {
  const blocked = Math.min(target.block, amount);
  const damage = amount - blocked;

  return {
    ...target,
    block: target.block - blocked,
    hp: Math.max(0, target.hp - damage),
  };
}

function applyStatusEffect(
  state: CombatState,
  target: "player" | "enemy",
  status: StatusId,
  amount: number,
): CombatState {
  return {
    ...state,
    [target]: {
      ...state[target],
      statuses: stackStatus(state[target].statuses, status, amount),
    },
  };
}

function stackStatus(statuses: CombatantState["statuses"], status: StatusId, amount: number): CombatantState["statuses"] {
  const existing = statuses.find((stack) => stack.id === status);

  if (!existing) {
    return [...statuses, { id: status, amount }];
  }

  return statuses.map((stack) => (stack.id === status ? { ...stack, amount: stack.amount + amount } : stack));
}

function appendLog(state: CombatState, message: string): CombatState {
  return {
    ...state,
    log: [...state.log, message],
  };
}
