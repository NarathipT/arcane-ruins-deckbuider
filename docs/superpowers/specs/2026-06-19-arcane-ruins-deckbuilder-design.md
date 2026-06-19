# Arcane Ruins Deckbuilder Design

## Purpose

Build a browser-playable single-player deckbuilding roguelite prototype. The first playable version should prove the combat loop, deck growth, and rune combo system before adding larger roguelite features.

## Game Concept

The player is a Rune Mage exploring arcane ruins. Each encounter is a turn-based card battle against an enemy from the ruins. The player uses a deck of spell cards to attack, block, draw, apply status effects, and build rune chains. After winning an encounter, the player chooses one of three new cards to add to the deck. A short run ends after three regular encounters and one mini-boss.

## MVP Scope

The MVP includes:

- One hero: Rune Mage.
- Four rune types: Fire, Frost, Arcane, and Void.
- Twelve to sixteen player cards.
- Three regular enemy types.
- One mini-boss.
- A short run structure: three encounters, then mini-boss.
- Post-combat reward choice: pick one of three cards.
- Browser UI for combat, hand, draw/discard piles, enemy intent, HP, block, energy, and rune chain.

The MVP excludes:

- Multiplayer.
- Shops.
- Long map navigation.
- Large relic systems.
- Multiple heroes.
- Save/load.
- Complex card animations.

## Combat Loop

Combat follows an energy-and-intent structure:

1. Start turn: gain energy, draw cards, reset temporary block.
2. Enemy shows intent, such as attacking, blocking, or applying a curse.
3. Player spends energy to play cards from hand.
4. Played cards may deal damage, add block, draw cards, apply statuses, or modify the rune chain.
5. End turn: discard hand, enemy executes intent, check win/loss.
6. Repeat until either the enemy or player reaches zero HP.

## Rune Chain System

Many cards have a rune tag. When the player plays rune-tagged cards in sequence, the current rune chain updates. Certain patterns trigger bonus effects.

Initial rune examples:

- Fire: damage and burn.
- Frost: block and weaken.
- Arcane: card draw and energy smoothing.
- Void: high-risk power, curses, and bonus damage.

Initial chain examples:

- Fire + Fire: apply extra burn.
- Frost + Arcane: gain block and draw one card.
- Void + any spell: add bonus damage but risk a curse.
- Arcane + Arcane + Finisher: trigger a large spell bonus.

The first implementation should keep chain rules small and visible. The UI should show the current chain and any triggered combo bonus so the system teaches itself while playing.

## Hero

Rune Mage is the starter hero. The class should feel flexible and readable:

- Moderate HP.
- A starter deck with attacks, block, and one simple rune synergy.
- Early cards that teach Fire, Frost, and Arcane before introducing Void.
- Combos that reward sequencing without making every turn a puzzle.

## Card Types

The MVP card pool should use practical types rather than a large taxonomy:

- Attack: direct damage or damage plus rune effect.
- Guard: block, shield, or defensive rune effect.
- Skill: draw, energy, status, or utility.
- Finisher: stronger card that rewards a prepared rune chain.
- Curse: negative card created by enemies or risky Void effects.

Character, weapon, ability, and field cards can be introduced later as expansions once the core combat loop is fun.

## Enemies

Enemy behavior should be simple and legible:

- Stone Warden: predictable attack and block pattern.
- Ember Wisp: lower HP, applies burn pressure.
- Hollow Acolyte: applies minor curses and weak attacks.
- Mini-boss, Ruin Archivist: alternates between damage, shields, and curse pressure.

Each enemy should expose its next intent before the player acts.

## Interface

The first screen is the playable combat view, not a landing page. It should include:

- Player panel: HP, block, energy, deck/discard counts.
- Enemy panel: HP, block, status, next intent.
- Center battle area for current turn feedback.
- Hand area with playable cards.
- Rune chain tracker near the hand or center battle area.
- End turn button.
- Reward selection screen after victory.

The design should favor readable tactical information over decorative framing.

## Technical Direction

Use a browser app with local game state. The first version can run entirely client-side. Combat rules should live in pure logic modules that are independent from rendering so card effects and combat outcomes can be tested.

Suggested units:

- Game state model.
- Card definitions.
- Enemy definitions and intent logic.
- Combat reducer/actions.
- Rune chain evaluator.
- UI components for combat and rewards.

## Error Handling and Edge Cases

The prototype should handle:

- No cards left in draw pile: shuffle discard into draw.
- Not enough energy: card cannot be played.
- Dead enemy after a card resolves: stop further enemy action and show reward.
- Dead player after enemy action: show defeat state.
- Empty reward pool: show a simple continue/complete state instead of crashing.

## Testing

Focus tests on deterministic game logic:

- Drawing and reshuffling.
- Energy spending.
- Card play effects.
- Enemy intent execution.
- Rune chain pattern triggers.
- Victory, defeat, and reward selection.

Visual/browser testing can come after the first UI exists.
