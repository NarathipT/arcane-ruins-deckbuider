# Arcane Ruins MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a browser-playable Arcane Ruins deckbuilding roguelite MVP with Rune Mage combat, enemy intents, rune chains, rewards, and deterministic logic tests.

**Architecture:** Use a Vite React TypeScript app. Keep combat rules in pure modules under `src/game` and let React render state plus dispatch actions. Test game logic first, then wire it into the UI.

**Tech Stack:** Vite, React, TypeScript, Vitest, npm scripts, plain CSS.

---

## File Structure

- `package.json`: project scripts and dependencies.
- `index.html`: Vite entry HTML.
- `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`: TypeScript, Vite, and Vitest config.
- `src/main.tsx`: React bootstrap.
- `src/App.tsx`: combat screen, reward screen, run progression.
- `src/styles.css`: tactical game UI styling.
- `src/game/types.ts`: shared card, combat, enemy, rune, reward types.
- `src/game/cards.ts`: Rune Mage card library and starter deck.
- `src/game/enemies.ts`: three enemies plus mini-boss and intent rotation.
- `src/game/runeChain.ts`: rune combo pattern evaluator.
- `src/game/state.ts`: initial combat state and deterministic shuffle.
- `src/game/combat.ts`: card play, enemy turns, draw/discard, victory/defeat.
- `src/game/rewards.ts`: reward generation and deck growth.
- `src/game/__tests__/*.test.ts`: focused Vitest coverage for logic.
- `README.md`: local commands and gameplay summary.

## Task 1: Scaffold The Web App

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`
- Create: `README.md`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "arcane-ruins-deckbuider",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "vite": "^7.0.0",
    "typescript": "^5.8.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "vitest": "^3.0.0",
    "jsdom": "^26.0.0"
  }
}
```

- [ ] **Step 2: Create Vite entry and config**

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Arcane Ruins Deckbuilder</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Create `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true
  }
});
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 3: Create temporary shell UI**

Create `src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Create `src/App.tsx`:

```tsx
export default function App() {
  return (
    <main className="app-shell">
      <section className="game-table">
        <h1>Arcane Ruins Deckbuilder</h1>
        <p>Rune Mage prototype scaffold is ready.</p>
      </section>
    </main>
  );
}
```

Create `src/styles.css`:

```css
:root {
  color: #f6efe1;
  background: #151916;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

.app-shell {
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #141917 0%, #20251d 45%, #2b1f25 100%);
}

.game-table {
  width: min(1180px, 100%);
  margin: 0 auto;
}
```

Create `README.md`:

```md
# Arcane Ruins Deckbuilder

Browser-playable single-player deckbuilding roguelite prototype.

## Commands

- `npm install`
- `npm run dev`
- `npm test`
- `npm run build`
```

- [ ] **Step 4: Install and verify scaffold**

Run:

```bash
npm install
npm run build
```

Expected: `package-lock.json` and `dist/` are created, and the build passes.

- [ ] **Step 5: Commit scaffold**

```bash
git add package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts src/main.tsx src/App.tsx src/styles.css README.md
git commit -m "feat: scaffold Arcane Ruins web app"
```

## Task 2: Define Cards And Core Types

**Files:**
- Create: `src/game/types.ts`
- Create: `src/game/cards.ts`
- Create: `src/game/__tests__/cards.test.ts`

- [ ] **Step 1: Write failing card tests**

```ts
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
```

Run: `npm test -- src/game/__tests__/cards.test.ts`

Expected: FAIL because `src/game/cards.ts` does not exist.

- [ ] **Step 2: Create `src/game/types.ts`**

```ts
export type Rune = "fire" | "frost" | "arcane" | "void";
export type CardType = "attack" | "guard" | "skill" | "finisher" | "curse";
export type StatusId = "burn" | "weak" | "ward" | "curse";

export type CardEffect =
  | { kind: "damage"; amount: number }
  | { kind: "block"; amount: number }
  | { kind: "draw"; amount: number }
  | { kind: "energy"; amount: number }
  | { kind: "status"; target: "player" | "enemy"; status: StatusId; amount: number }
  | { kind: "curse"; count: number };

export interface CardDefinition {
  id: string;
  name: string;
  type: CardType;
  cost: number;
  rune?: Rune;
  effects: CardEffect[];
  text: string;
  starterCopies?: number;
}

export interface StatusStack {
  id: StatusId;
  amount: number;
}

export interface CombatantState {
  hp: number;
  maxHp: number;
  block: number;
  statuses: StatusStack[];
}

export type EnemyIntent =
  | { kind: "attack"; amount: number; label: string }
  | { kind: "block"; amount: number; label: string }
  | { kind: "curse"; amount: number; label: string }
  | { kind: "attackAndCurse"; damage: number; curse: number; label: string };

export interface EnemyDefinition {
  id: string;
  name: string;
  maxHp: number;
  intents: EnemyIntent[];
}

export interface EnemyState extends CombatantState {
  id: string;
  name: string;
  intentIndex: number;
  intent: EnemyIntent;
}

export interface PlayerState extends CombatantState {
  energy: number;
  maxEnergy: number;
}

export interface RuneChainState {
  runes: Rune[];
  lastBonus?: string;
}

export interface CombatState {
  player: PlayerState;
  enemy: EnemyState;
  drawPile: CardDefinition[];
  hand: CardDefinition[];
  discardPile: CardDefinition[];
  exhaustPile: CardDefinition[];
  runeChain: RuneChainState;
  turn: number;
  phase: "combat" | "reward" | "victory" | "defeat";
  log: string[];
}
```

- [ ] **Step 3: Create `src/game/cards.ts` with 16 cards**

Use these exact card ids and starter copies:

```ts
import type { CardDefinition } from "./types";

export const CARD_LIBRARY: CardDefinition[] = [
  { id: "ember-bolt", name: "Ember Bolt", type: "attack", cost: 1, rune: "fire", effects: [{ kind: "damage", amount: 6 }], text: "Deal 6 damage. Fire rune.", starterCopies: 4 },
  { id: "frost-guard", name: "Frost Guard", type: "guard", cost: 1, rune: "frost", effects: [{ kind: "block", amount: 5 }], text: "Gain 5 block. Frost rune.", starterCopies: 4 },
  { id: "arcane-spark", name: "Arcane Spark", type: "skill", cost: 0, rune: "arcane", effects: [{ kind: "draw", amount: 1 }], text: "Draw 1 card. Arcane rune.", starterCopies: 2 },
  { id: "flare", name: "Flare", type: "attack", cost: 1, rune: "fire", effects: [{ kind: "damage", amount: 4 }, { kind: "status", target: "enemy", status: "burn", amount: 2 }], text: "Deal 4 damage and apply 2 burn." },
  { id: "ice-lance", name: "Ice Lance", type: "attack", cost: 1, rune: "frost", effects: [{ kind: "damage", amount: 5 }, { kind: "status", target: "enemy", status: "weak", amount: 1 }], text: "Deal 5 damage and apply 1 weak." },
  { id: "mana-thread", name: "Mana Thread", type: "skill", cost: 0, rune: "arcane", effects: [{ kind: "energy", amount: 1 }], text: "Gain 1 energy." },
  { id: "ward-script", name: "Ward Script", type: "guard", cost: 1, rune: "arcane", effects: [{ kind: "block", amount: 4 }, { kind: "draw", amount: 1 }], text: "Gain 4 block. Draw 1 card." },
  { id: "void-tap", name: "Void Tap", type: "skill", cost: 0, rune: "void", effects: [{ kind: "energy", amount: 2 }, { kind: "curse", count: 1 }], text: "Gain 2 energy. Add a curse to discard." },
  { id: "ash-wave", name: "Ash Wave", type: "attack", cost: 2, rune: "fire", effects: [{ kind: "damage", amount: 10 }, { kind: "status", target: "enemy", status: "burn", amount: 3 }], text: "Deal 10 damage and apply 3 burn." },
  { id: "glacier-shell", name: "Glacier Shell", type: "guard", cost: 2, rune: "frost", effects: [{ kind: "block", amount: 11 }, { kind: "status", target: "player", status: "ward", amount: 1 }], text: "Gain 11 block and 1 ward." },
  { id: "rune-sight", name: "Rune Sight", type: "skill", cost: 1, rune: "arcane", effects: [{ kind: "draw", amount: 2 }], text: "Draw 2 cards." },
  { id: "hollow-mark", name: "Hollow Mark", type: "attack", cost: 1, rune: "void", effects: [{ kind: "damage", amount: 8 }, { kind: "curse", count: 1 }], text: "Deal 8 damage. Add a curse to discard." },
  { id: "spell-weave", name: "Spell Weave", type: "skill", cost: 1, rune: "arcane", effects: [{ kind: "draw", amount: 1 }, { kind: "energy", amount: 1 }], text: "Draw 1 card and gain 1 energy." },
  { id: "burning-aegis", name: "Burning Aegis", type: "guard", cost: 1, rune: "fire", effects: [{ kind: "block", amount: 6 }, { kind: "status", target: "enemy", status: "burn", amount: 1 }], text: "Gain 6 block and apply 1 burn." },
  { id: "ruin-comet", name: "Ruin Comet", type: "finisher", cost: 2, rune: "arcane", effects: [{ kind: "damage", amount: 14 }], text: "Deal 14 damage. Finisher." },
  { id: "static-curse", name: "Static Curse", type: "curse", cost: 0, effects: [{ kind: "status", target: "player", status: "curse", amount: 1 }], text: "Unplayable burden from the ruins." }
];

export const CURSE_CARD = CARD_LIBRARY.find((card) => card.id === "static-curse")!;

export function createStarterDeck(): CardDefinition[] {
  return CARD_LIBRARY.flatMap((card) =>
    Array.from({ length: card.starterCopies ?? 0 }, () => card)
  );
}
```

- [ ] **Step 4: Verify and commit**

Run:

```bash
npm test -- src/game/__tests__/cards.test.ts
git add src/game/types.ts src/game/cards.ts src/game/__tests__/cards.test.ts
git commit -m "feat: define Rune Mage cards"
```

Expected: tests pass before commit.

## Task 3: Add Rune Chain Logic

**Files:**
- Create: `src/game/runeChain.ts`
- Create: `src/game/__tests__/runeChain.test.ts`

- [ ] **Step 1: Write tests for four combo patterns**

```ts
import { describe, expect, it } from "vitest";
import { advanceRuneChain } from "../runeChain";

describe("advanceRuneChain", () => {
  it("triggers Fire + Fire burn", () => {
    expect(advanceRuneChain({ runes: ["fire"] }, "fire", "attack").bonusEffects).toEqual([
      { kind: "status", target: "enemy", status: "burn", amount: 2 }
    ]);
  });

  it("triggers Frost + Arcane block and draw", () => {
    expect(advanceRuneChain({ runes: ["frost"] }, "arcane", "skill").bonusEffects).toEqual([
      { kind: "block", amount: 3 },
      { kind: "draw", amount: 1 }
    ]);
  });

  it("triggers Void + spell damage", () => {
    expect(advanceRuneChain({ runes: ["void"] }, "fire", "attack").bonusEffects).toEqual([
      { kind: "damage", amount: 3 }
    ]);
  });

  it("triggers Arcane finisher damage", () => {
    expect(advanceRuneChain({ runes: ["arcane", "arcane"] }, "arcane", "finisher").bonusEffects).toEqual([
      { kind: "damage", amount: 8 }
    ]);
  });
});
```

Run: `npm test -- src/game/__tests__/runeChain.test.ts`

Expected: FAIL because `runeChain.ts` does not exist.

- [ ] **Step 2: Implement `advanceRuneChain`**

```ts
import type { CardEffect, CardType, Rune, RuneChainState } from "./types";

export interface RuneChainResult {
  state: RuneChainState;
  bonusEffects: CardEffect[];
  message?: string;
}

export function advanceRuneChain(
  current: RuneChainState,
  rune: Rune | undefined,
  cardType: CardType
): RuneChainResult {
  if (!rune) return { state: { ...current, lastBonus: undefined }, bonusEffects: [] };

  const runes = [...current.runes, rune].slice(-3);
  const lastTwo = runes.slice(-2);
  const lastThree = runes.slice(-3);

  if (cardType === "finisher" && lastThree.every((item) => item === "arcane")) {
    return { state: { runes, lastBonus: "Arcane finisher deals 8 bonus damage." }, bonusEffects: [{ kind: "damage", amount: 8 }], message: "Arcane finisher deals 8 bonus damage." };
  }
  if (lastTwo[0] === "fire" && lastTwo[1] === "fire") {
    return { state: { runes, lastBonus: "Fire resonance applies 2 burn." }, bonusEffects: [{ kind: "status", target: "enemy", status: "burn", amount: 2 }], message: "Fire resonance applies 2 burn." };
  }
  if (lastTwo[0] === "frost" && lastTwo[1] === "arcane") {
    return { state: { runes, lastBonus: "Frost script gains 3 block and draws 1 card." }, bonusEffects: [{ kind: "block", amount: 3 }, { kind: "draw", amount: 1 }], message: "Frost script gains 3 block and draws 1 card." };
  }
  if (lastTwo[0] === "void" && cardType !== "curse") {
    return { state: { runes, lastBonus: "Void echo deals 3 bonus damage." }, bonusEffects: [{ kind: "damage", amount: 3 }], message: "Void echo deals 3 bonus damage." };
  }

  return { state: { runes, lastBonus: undefined }, bonusEffects: [] };
}
```

- [ ] **Step 3: Verify and commit**

Run:

```bash
npm test -- src/game/__tests__/runeChain.test.ts
git add src/game/runeChain.ts src/game/__tests__/runeChain.test.ts
git commit -m "feat: add rune chain evaluator"
```

Expected: tests pass before commit.

## Task 4: Add Enemies And Initial Combat State

**Files:**
- Create: `src/game/enemies.ts`
- Create: `src/game/state.ts`
- Create: `src/game/__tests__/state.test.ts`

- [ ] **Step 1: Write state setup tests**

```ts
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
```

Run: `npm test -- src/game/__tests__/state.test.ts`

Expected: FAIL because state modules do not exist.

- [ ] **Step 2: Implement enemies and state**

Create `src/game/enemies.ts`:

```ts
import type { EnemyDefinition, EnemyState } from "./types";

export const ENEMIES = {
  stoneWarden: { id: "stone-warden", name: "Stone Warden", maxHp: 42, intents: [{ kind: "attack", amount: 8, label: "Strike 8" }, { kind: "block", amount: 7, label: "Raise Guard 7" }, { kind: "attack", amount: 10, label: "Heavy Strike 10" }] },
  emberWisp: { id: "ember-wisp", name: "Ember Wisp", maxHp: 32, intents: [{ kind: "attack", amount: 6, label: "Scorch 6" }, { kind: "attackAndCurse", damage: 5, curse: 1, label: "Soot Hex 5 + Curse" }, { kind: "attack", amount: 8, label: "Flare 8" }] },
  hollowAcolyte: { id: "hollow-acolyte", name: "Hollow Acolyte", maxHp: 36, intents: [{ kind: "curse", amount: 1, label: "Whisper Curse" }, { kind: "attack", amount: 7, label: "Ritual Knife 7" }, { kind: "block", amount: 5, label: "Hollow Ward 5" }] },
  ruinArchivist: { id: "ruin-archivist", name: "Ruin Archivist", maxHp: 64, intents: [{ kind: "attack", amount: 10, label: "Index Lash 10" }, { kind: "block", amount: 12, label: "Seal Archive 12" }, { kind: "attackAndCurse", damage: 8, curse: 1, label: "Forbidden Page 8 + Curse" }] }
} satisfies Record<string, EnemyDefinition>;

export function createEnemyState(definition: EnemyDefinition): EnemyState {
  return { id: definition.id, name: definition.name, hp: definition.maxHp, maxHp: definition.maxHp, block: 0, statuses: [], intentIndex: 0, intent: definition.intents[0] };
}

export function nextEnemyIntent(enemy: EnemyState, definition: EnemyDefinition): EnemyState {
  const intentIndex = (enemy.intentIndex + 1) % definition.intents.length;
  return { ...enemy, intentIndex, intent: definition.intents[intentIndex] };
}
```

Create `src/game/state.ts`:

```ts
import { createStarterDeck } from "./cards";
import { createEnemyState } from "./enemies";
import type { CardDefinition, CombatState, EnemyDefinition } from "./types";

export function createInitialCombatState(enemy: EnemyDefinition, seed = 1, deck: CardDefinition[] = createStarterDeck()): CombatState {
  const shuffled = deterministicShuffle(deck, seed);
  return {
    player: { hp: 70, maxHp: 70, block: 0, statuses: [], energy: 3, maxEnergy: 3 },
    enemy: createEnemyState(enemy),
    drawPile: shuffled.slice(5),
    hand: shuffled.slice(0, 5),
    discardPile: [],
    exhaustPile: [],
    runeChain: { runes: [] },
    turn: 1,
    phase: "combat",
    log: ["The Rune Mage enters the ruins."]
  };
}

export function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const result = [...items];
  let random = seed || 1;
  for (let index = result.length - 1; index > 0; index -= 1) {
    random = (random * 1664525 + 1013904223) % 4294967296;
    const swapIndex = random % (index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}
```

- [ ] **Step 3: Verify and commit**

Run:

```bash
npm test -- src/game/__tests__/state.test.ts
git add src/game/enemies.ts src/game/state.ts src/game/__tests__/state.test.ts
git commit -m "feat: set up combat state"
```

Expected: tests pass before commit.

## Task 5: Implement Combat And Rewards

**Files:**
- Create: `src/game/combat.ts`
- Create: `src/game/rewards.ts`
- Create: `src/game/__tests__/combat.test.ts`
- Create: `src/game/__tests__/rewards.test.ts`
- Modify: `src/game/types.ts`

- [ ] **Step 1: Add tests**

`combat.test.ts` must prove:

```ts
expect(playCard(state, 0).player.energy).toBe(2);
expect(endTurn(state, ENEMIES.stoneWarden).turn).toBe(2);
expect(playCard(lethalState, 0).phase).toBe("reward");
```

`rewards.test.ts` must prove:

```ts
expect(createRewards(3)).toHaveLength(3);
expect(addRewardCard(deck, reward)).toHaveLength(deck.length + 1);
```

Run: `npm test -- src/game/__tests__/combat.test.ts src/game/__tests__/rewards.test.ts`

Expected: FAIL because modules do not exist.

- [ ] **Step 2: Implement combat module**

Create `src/game/combat.ts` with exported functions:

```ts
export function playCard(state: CombatState, handIndex: number): CombatState;
export function endTurn(state: CombatState, enemyDefinition: EnemyDefinition): CombatState;
export function applyEffects(state: CombatState, effects: CardEffect[]): CombatState;
```

Implementation requirements:

- Return unchanged state if phase is not `combat`.
- Reject missing cards with log `No card in that hand slot.`
- Reject insufficient energy with log `Not enough energy for ${card.name}.`
- Spend energy, remove card from hand, discard non-curse cards, exhaust curse cards.
- Apply card effects, then rune-chain bonus effects.
- Set phase to `reward` when enemy HP reaches 0.
- On end turn, discard the hand, apply enemy intent, set phase to `defeat` if player HP reaches 0.
- Start the next turn by resetting player block, restoring energy to max, resetting rune chain, rotating enemy intent, and drawing five cards.
- When draw pile is empty, move discard pile into draw pile and continue drawing.

- [ ] **Step 3: Implement rewards module**

Create `src/game/rewards.ts`:

```ts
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
```

- [ ] **Step 4: Verify and commit**

Run:

```bash
npm test
git add src/game/types.ts src/game/combat.ts src/game/rewards.ts src/game/__tests__/combat.test.ts src/game/__tests__/rewards.test.ts
git commit -m "feat: implement combat and rewards"
```

Expected: all tests pass before commit.

## Task 6: Build Playable UI

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Replace `src/App.tsx` with stateful combat UI**

Implementation requirements:

- Define encounter sequence: Stone Warden, Ember Wisp, Hollow Acolyte, Ruin Archivist.
- Store `deck`, `encounterIndex`, and `combat` in React state.
- Render combat view when `combat.phase === "combat"`.
- Render reward choice when `combat.phase === "reward"`.
- Render victory/defeat end screen when `combat.phase` is `victory` or `defeat`.
- Card buttons call `playCard(current, handIndex)`.
- End Turn calls `endTurn(current, ENCOUNTERS[encounterIndex])`.
- Reward choice adds card to deck and starts next encounter; after Ruin Archivist, set phase to `victory`.

- [ ] **Step 2: Replace CSS with game layout**

Implementation requirements:

- First viewport is the playable combat table, not a landing page.
- Use a three-column desktop battle layout and single-column mobile layout.
- Show player HP/block/energy, enemy HP/block/status/intent, draw/discard counts, rune chain, latest combat log, hand cards, and End Turn.
- Keep cards at stable dimensions so button disabled states do not shift layout.
- Use a mixed ruin palette with dark green, muted gold, parchment, and ember accents; avoid a one-note purple or dark blue theme.

- [ ] **Step 3: Verify and commit**

Run:

```bash
npm test
npm run build
git add src/App.tsx src/styles.css
git commit -m "feat: build playable combat UI"
```

Expected: tests and build pass before commit.

## Task 7: Browser Verification

**Files:**
- Modify only if manual verification exposes a concrete issue.

- [ ] **Step 1: Start app**

Run: `npm run dev`

Expected: Vite prints a local URL, usually `http://127.0.0.1:5173/`.

- [ ] **Step 2: Verify first screen**

Open the URL.

Expected: combat view shows Rune Mage, Stone Warden, enemy intent, HP, block, energy, rune chain, hand cards, and End Turn.

- [ ] **Step 3: Verify one turn**

Play an attack card and click End Turn.

Expected:

- Energy decreases when a card is played.
- Enemy HP decreases for attacks.
- Played card leaves the hand.
- Rune chain updates for rune cards.
- Enemy intent resolves after End Turn.
- A new hand is drawn and turn advances.

- [ ] **Step 4: Verify reward and run progression**

Defeat Stone Warden, pick a reward, and confirm the next encounter starts.

Expected: reward choice adds one card to the run deck and begins encounter 2.

- [ ] **Step 5: Final checks**

Run:

```bash
npm test
npm run build
```

Expected: both pass.

Commit any verification fixes:

```bash
git add <changed-files>
git commit -m "fix: polish playable MVP flow"
```

If no files changed, do not create an empty commit.

## Self-Review

Spec coverage:

- Browser-playable MVP: Tasks 1, 6, 7.
- Rune Mage hero and starter deck: Task 2.
- Four rune types and combo system: Tasks 2, 3, 6.
- Twelve to sixteen cards: Task 2 defines sixteen cards.
- Three enemies plus mini-boss: Task 4.
- Three encounters plus mini-boss: Task 6.
- Reward choice after combat: Tasks 5, 6, 7.
- UI for HP, block, energy, hand, piles, intent, rune chain: Task 6.
- Tests for deterministic game logic: Tasks 2 through 5.
- Edge cases: Task 5 covers energy gating, draw reshuffle, victory, and defeat; Task 7 verifies the player flow.

Placeholder scan:

- No TBD, TODO, or vague "implement later" steps remain.
- Concrete code is supplied for scaffold, types, cards, rune chain, enemies, state, and rewards.
- Combat and UI tasks include explicit exported functions and behavioral requirements because their code is large enough to be safer to implement directly against tests.

Type consistency:

- `CardDefinition`, `CombatState`, `EnemyDefinition`, `RuneChainState`, and related names are defined before they are used.
- `createStarterDeck`, `createInitialCombatState`, `playCard`, `endTurn`, `createRewards`, and `addRewardCard` are consistent across tests, implementation, and UI tasks.
