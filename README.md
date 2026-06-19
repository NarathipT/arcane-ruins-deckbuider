# Arcane Ruins Deckbuilder

Browser-playable single-player deckbuilding roguelite prototype. You play as a Rune Mage exploring arcane ruins, fighting enemies with cards, building rune chains, and adding reward cards after each battle.

## Requirements

- Node.js 20 or newer
- npm

## Run Locally

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://127.0.0.1:5173/
```

## How To Play

- Your goal is to clear four encounters: Stone Warden, Ember Wisp, Hollow Acolyte, and Ruin Archivist.
- Each turn starts with energy and a hand of cards.
- Click cards to spend energy and play them.
- Attack cards damage the enemy.
- Guard cards add block.
- Skill cards can draw cards, gain energy, or apply effects.
- The enemy intent panel shows what the enemy will do when you end your turn.
- Click `End Turn` after playing cards.
- After winning a battle, choose one of three reward cards to add to your deck.
- Clear the mini-boss encounter to win the run.

## Rune Chains

Cards may have rune tags: Fire, Frost, Arcane, or Void. Playing rune cards in sequence can trigger bonus effects.

- `Fire -> Fire`: apply extra burn.
- `Frost -> Arcane`: gain block and draw a card.
- `Void -> spell`: deal bonus damage.
- `Arcane -> Arcane -> Finisher`: deal bonus finisher damage.

## Scripts

- `npm install`
- `npm run dev`
- `npm test`
- `npm run build`

## Test And Build

Run the logic tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```
