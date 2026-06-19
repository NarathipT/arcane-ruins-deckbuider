import { useMemo, useState } from "react";
import { createStarterDeck } from "./game/cards";
import { endTurn, playCard } from "./game/combat";
import { ENEMIES } from "./game/enemies";
import { addRewardCard, createRewards } from "./game/rewards";
import { createInitialCombatState } from "./game/state";
import type { CardDefinition, CombatState, EnemyDefinition, Rune, StatusStack } from "./game/types";

const ENCOUNTERS: EnemyDefinition[] = [
  ENEMIES.stoneWarden,
  ENEMIES.emberWisp,
  ENEMIES.hollowAcolyte,
  ENEMIES.ruinArchivist,
];

const RUNE_LABELS: Record<Rune, string> = {
  fire: "Fire",
  frost: "Frost",
  arcane: "Arcane",
  void: "Void",
};

function formatRune(rune?: Rune): string {
  return rune ? RUNE_LABELS[rune] : "None";
}

export default function App() {
  const [deck, setDeck] = useState<CardDefinition[]>(() => createStarterDeck());
  const [encounterIndex, setEncounterIndex] = useState(0);
  const [combat, setCombat] = useState<CombatState>(() =>
    createInitialCombatState(ENCOUNTERS[0], 11),
  );

  const encounter = ENCOUNTERS[encounterIndex];
  const rewards = useMemo(
    () => createRewards(encounterIndex + combat.turn + deck.length),
    [combat.turn, deck.length, encounterIndex],
  );

  function handlePlayCard(handIndex: number) {
    setCombat((current) => playCard(current, handIndex));
  }

  function handleEndTurn() {
    setCombat((current) => endTurn(current, ENCOUNTERS[encounterIndex]));
  }

  function handleReward(reward: CardDefinition) {
    const nextDeck = addRewardCard(deck, reward);
    setDeck(nextDeck);

    if (encounterIndex >= ENCOUNTERS.length - 1) {
      setCombat((current) => ({
        ...current,
        phase: "victory",
        log: [...current.log, "The Ruin Archivist falls. The ruins grow still."],
      }));
      return;
    }

    const nextEncounterIndex = encounterIndex + 1;
    setEncounterIndex(nextEncounterIndex);
    setCombat(createInitialCombatState(ENCOUNTERS[nextEncounterIndex], 11 + nextEncounterIndex, nextDeck));
  }

  return (
    <main className="app-shell">
      {combat.phase === "combat" ? (
        <CombatScreen
          combat={combat}
          deckSize={deck.length}
          encounter={encounter}
          encounterIndex={encounterIndex}
          onEndTurn={handleEndTurn}
          onPlayCard={handlePlayCard}
        />
      ) : null}
      {combat.phase === "reward" ? (
        <RewardScreen
          combat={combat}
          encounterIndex={encounterIndex}
          rewards={rewards}
          onChooseReward={handleReward}
        />
      ) : null}
      {combat.phase === "victory" || combat.phase === "defeat" ? (
        <RunEndScreen combat={combat} deckSize={deck.length} />
      ) : null}
    </main>
  );
}

interface CombatScreenProps {
  combat: CombatState;
  deckSize: number;
  encounter: EnemyDefinition;
  encounterIndex: number;
  onEndTurn: () => void;
  onPlayCard: (handIndex: number) => void;
}

function CombatScreen({
  combat,
  deckSize,
  encounter,
  encounterIndex,
  onEndTurn,
  onPlayCard,
}: CombatScreenProps) {
  const latestLog = combat.log.at(-1) ?? "The ruins wait.";

  return (
    <section className="game-table" aria-label="Playable combat table">
      <header className="table-header">
        <div>
          <p className="eyebrow">Encounter {encounterIndex + 1} of {ENCOUNTERS.length}</p>
          <h1>Arcane Ruins</h1>
        </div>
        <div className="turn-chip">Turn {combat.turn}</div>
      </header>

      <div className="battle-grid">
        <Panel title="Rune Mage">
          <Stats
            items={[
              ["HP", `${combat.player.hp}/${combat.player.maxHp}`],
              ["Block", combat.player.block],
              ["Energy", `${combat.player.energy}/${combat.player.maxEnergy}`],
            ]}
          />
          <StatusList statuses={combat.player.statuses} empty="No player statuses" />
          <div className="pile-grid">
            <Pile label="Deck" value={deckSize} />
            <Pile label="Draw" value={combat.drawPile.length} />
            <Pile label="Discard" value={combat.discardPile.length} />
          </div>
        </Panel>

        <Panel title="Combat Log" className="center-panel">
          <div className="rune-chain" aria-label="Rune chain">
            {combat.runeChain.runes.length > 0
              ? combat.runeChain.runes.map((rune, index) => (
                  <span className={`rune rune-${rune}`} key={`${rune}-${index}`}>
                    {formatRune(rune)}
                  </span>
                ))
              : <span className="empty-runes">No active rune chain</span>}
          </div>
          {combat.runeChain.lastBonus ? (
            <p className="bonus-text">{combat.runeChain.lastBonus}</p>
          ) : null}
          <p className="latest-log">{latestLog}</p>
          <button className="end-turn-button" type="button" onClick={onEndTurn}>
            End Turn
          </button>
        </Panel>

        <Panel title={encounter.name}>
          <Stats
            items={[
              ["HP", `${combat.enemy.hp}/${combat.enemy.maxHp}`],
              ["Block", combat.enemy.block],
              ["Intent", combat.enemy.intent.label],
            ]}
          />
          <StatusList statuses={combat.enemy.statuses} empty="No enemy statuses" />
          <div className={`intent-badge intent-${combat.enemy.intent.kind}`}>
            {combat.enemy.intent.label}
          </div>
        </Panel>
      </div>

      <section className="hand-row" aria-label="Hand cards">
        {combat.hand.map((card, index) => (
          <CardButton
            card={card}
            disabled={combat.player.energy < card.cost}
            key={`${card.id}-${index}`}
            onClick={() => onPlayCard(index)}
          />
        ))}
      </section>
    </section>
  );
}

interface RewardScreenProps {
  combat: CombatState;
  encounterIndex: number;
  rewards: CardDefinition[];
  onChooseReward: (reward: CardDefinition) => void;
}

function RewardScreen({ combat, encounterIndex, rewards, onChooseReward }: RewardScreenProps) {
  const isFinalEncounter = encounterIndex >= ENCOUNTERS.length - 1;

  return (
    <section className="game-table reward-screen" aria-label="Reward choice">
      <header className="table-header">
        <div>
          <p className="eyebrow">{combat.enemy.name} defeated</p>
          <h1>{isFinalEncounter ? "Claim the final seal" : "Choose a card"}</h1>
        </div>
        <div className="turn-chip">{isFinalEncounter ? "Victory awaits" : "Reward"}</div>
      </header>
      <div className="reward-grid">
        {rewards.map((reward) => (
          <CardButton
            card={reward}
            key={reward.id}
            onClick={() => onChooseReward(reward)}
            variant="reward"
          />
        ))}
      </div>
      <p className="latest-log">{combat.log.at(-1) ?? "A relic hums beneath the dust."}</p>
    </section>
  );
}

interface RunEndScreenProps {
  combat: CombatState;
  deckSize: number;
}

function RunEndScreen({ combat, deckSize }: RunEndScreenProps) {
  const won = combat.phase === "victory";

  return (
    <section className="game-table end-screen" aria-label={won ? "Victory" : "Defeat"}>
      <Panel title={won ? "The ruins are sealed" : "The ruins endure"} className="end-panel">
        <p className="end-copy">
          {won
            ? "The Rune Mage binds the last archive and leaves with a stronger spellbook."
            : "The expedition ends in dust, but the rune chain waits for another attempt."}
        </p>
        <Stats
          items={[
            ["Result", won ? "Victory" : "Defeat"],
            ["Player HP", `${combat.player.hp}/${combat.player.maxHp}`],
            ["Deck", `${deckSize} cards`],
          ]}
        />
        <p className="latest-log">{combat.log.at(-1) ?? "The table falls silent."}</p>
      </Panel>
    </section>
  );
}

interface PanelProps {
  children: React.ReactNode;
  className?: string;
  title: string;
}

function Panel({ children, className = "", title }: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

interface StatsProps {
  items: [string, React.ReactNode][];
}

function Stats({ items }: StatsProps) {
  return (
    <dl className="stats-grid">
      {items.map(([label, value]) => (
        <div className="stat" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface StatusListProps {
  empty: string;
  statuses: StatusStack[];
}

function StatusList({ empty, statuses }: StatusListProps) {
  return (
    <div className="status-list" aria-label="Statuses">
      {statuses.length > 0
        ? statuses.map((status) => (
            <span className={`status status-${status.id}`} key={status.id}>
              {status.id} {status.amount}
            </span>
          ))
        : <span className="status-empty">{empty}</span>}
    </div>
  );
}

interface PileProps {
  label: string;
  value: number;
}

function Pile({ label, value }: PileProps) {
  return (
    <div className="pile">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

interface CardButtonProps {
  card: CardDefinition;
  disabled?: boolean;
  onClick: () => void;
  variant?: "hand" | "reward";
}

function CardButton({ card, disabled = false, onClick, variant = "hand" }: CardButtonProps) {
  return (
    <button
      className={`card-button card-${card.type} ${variant === "reward" ? "reward-card" : ""}`}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <span className="card-topline">
        <span className="card-cost">{card.cost}</span>
        <span className="card-rune">{formatRune(card.rune)}</span>
      </span>
      <span className="card-name">{card.name}</span>
      <span className="card-type">{card.type}</span>
      <span className="card-text">{card.text}</span>
    </button>
  );
}
