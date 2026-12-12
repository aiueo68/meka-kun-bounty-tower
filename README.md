# Meka Kun Bounty Tower

A complete roguelike deckbuilder that runs from static files in a desktop
browser. Climb 12 floors of bounty slips on the meka.kun board: every node
is a bounty, every card is a skill you learn, every win pays out in U coins.

## Play

Open `game/index.html` in Chrome, or serve it:

```sh
node serve.ts        # http://localhost:8080
```

Keyboard + mouse: click cards to play them, click an enemy to target,
`1`–`9` play a card, `Space` ends the turn, `M` mutes.

## The game

- **Deck / hand / energy** — 10-card starter deck, draw 5 a turn, 3 energy.
- **Enemy intents** — every enemy telegraphs its next move above its head.
- **Statuses** — Deadline Anxiety (damage over time), Inspiration (+attack),
  Focus (Block persists), Weak.
- **24 skill cards** in three rarities, upgraded versions, draft 1-of-3
  after every bounty.
- **8 enemies + 2 elites + the Final Bounty boss**, each with its own
  intent pattern.
- **Branching map** — 12 floors of bounties, elites, shops, rests and
  mystery slips; seeded runs (`?seed=your-seed`).
- **8 relics**, shop card removal, rest heal/upgrade, random events,
  payout-slip settlement screen, WebAudio synth SFX, zero network requests.

## Layout

- `game/index.html`, `game/style.css` — page and polished bounty-slip UI
- `game/src/cards.js` — the 36-card pool and draft logic
- `game/src/enemies.js` — enemy roster, intents, encounter table
- `game/src/combat.js` — pure combat engine (turns, energy, statuses)
- `game/src/map.js` — 12-floor branching tower generation
- `game/src/relics.js` — relic definitions
- `game/src/render.js` — painted backdrop, cards, map, payout slip
- `game/src/audio.js` — WebAudio synthesized sound effects
- `game/src/main.js` — game state, screens, input, FX
- `main.ts` — hand-in program (copies game + screenshots, builds dossier)
- `vendor/makefun-game.ts` — kit library, unchanged

MIT licensed. An affectionate parody name; not affiliated with any platform.
