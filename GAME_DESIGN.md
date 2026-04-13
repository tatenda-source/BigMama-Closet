# BigMama's Closet — Game Design Document

## 1. Pitch

**BigMama's Closet** is a mobile-first fashion simulation PWA where the player runs a rising fashion house. Style models, walk shows, climb the industry ladder from street casting to couture. Think *Whiteout Survival's* progression hooks and daily loops — reskinned for fashion drama.

Tagline: *"From thrift-bin to the Met Gala. Build the house."*

---

## 2. The Experience We Want

When a player opens the app, we want them to feel:

1. **Glamour.** The app should look like a lookbook, not a spreadsheet.
2. **Momentum.** Every action (tap, buy, equip, walk) should *respond* with motion, sound, number-tickers, sparkles.
3. **Tension.** Shows should have drama — a timing element, a reveal, a verdict.
4. **Progression.** Something unlocked, levelled, or earned every session.
5. **FOMO.** Daily trend, daily shop, daily quests, login streak. Come back tomorrow.

**If it feels static, we've failed.** The game has to move.

---

## 3. Core Loop

```
   ┌──────────────────────────────────────────────────┐
   │                                                  │
   │   STYLE outfit  →  PICK model  →  WALK show      │
   │        ▲                              │          │
   │        │                              ▼          │
   │   UPGRADE ◄── SHOP ◄── EARN coins/fabric/fame    │
   │        │                              │          │
   │        └──── unlocks bigger shows ◄───┘          │
   │                                                  │
   └──────────────────────────────────────────────────┘
```

**Session shape:**
- Open app → collect daily rewards (streak, quest progress) — 10 sec
- Walk 1-3 shows, each with a timing minigame — 2 min
- Browse daily shop, buy/upgrade — 1 min
- Try a rival challenge or progress on event — 2 min
- Close — total ~5 min per session, ideal for 2-3 sessions/day

---

## 4. Systems

### 4.1 Shows (the main loop)

Seven tiers, gated by Fame level:

| Show | Theme | Energy | Fame req | Vibe |
|---|---|---|---|---|
| Street Casting | Street | 8 | 0 | Sidewalk test shoot |
| Boutique Pop-Up | Casual | 12 | 1 | Small retail event |
| Summer Lookbook | Summer | 15 | 2 | Beach editorial |
| Fashion Week Runway | Glam | 20 | 4 | Big leagues |
| The Gala | Formal | 28 | 7 | Black tie |
| Couture Showcase | Glam | 40 | 11 | Elite |
| Hall of Legends | Formal | 60 | 15 | Endgame |

**Show flow (cinematic — to be implemented):**
1. Curtain rises, spotlights sweep, crowd hums
2. Model walks in, hits catwalk
3. **3 Pose prompts** — timing minigame, tap when ring aligns → Perfect / Good / Miss → score multiplier
4. Camera flash burst, final pose held
5. Score ticker animates 0 → final, crowd reacts (silent → clap → roar)
6. Medal drops with confetti
7. Rewards fly one-by-one to their counters in the top bar

### 4.2 Scoring

```
final = base × themeMatch × trendBonus × modelSynergy × poise × poseBonus
```

- **base** = sum of equipped items' scores (baseScore × qualityMult × (1 + 0.2 × level))
- **themeMatch** = 1 + 0.3 × (# items tagged with show theme)
- **trendBonus** = 1.4 if any equipped item has today's trend tag
- **modelSynergy** = 1 + 0.25 × (# overlap between model signature tags and equipped tags)
- **poise** = 1 + (model.effectivePoise / 200)
- **poseBonus** = 1 + cumulative bonus from pose minigame (up to +45%)

**Medal thresholds:** Bronze @ 1.0× target, Silver 1.3×, Gold 1.7×, **Legendary 2.2×**.

### 4.3 Economy

| Currency | Earn | Spend |
|---|---|---|
| 🪙 Coins | Shows, quests, login | Shop, upgrades, hire models |
| 🧵 Fabric | Shows, quests | Upgrade items/models |
| 💎 Gems | Login milestone, legendary wins, rare quests | Refill energy, premium pulls, event-exclusive |
| ⭐ Fame | Shows (medal-gated) | Unlocks shows, shops, model hires |

**Energy** regenerates 1 per 5 min, cap grows with level. Refill for 2💎. This is the retention dial — we tune it so a casual player has "enough for a session" but power users will spend.

### 4.4 Items

- 5 **slots**: top, bottom, shoes, accessory (outerwear planned for v2)
- 4 **rarities**: Common (1.0×), Rare (1.6×), Epic (2.5×), Legendary (4.0×)
- Items **level up** 0→5 with coins + fabric, +20% score each level
- Items carry **style tags** (casual / glam / street / formal / summer) used by theme-matching and model synergy

### 4.5 Models (the "heroes")

- 7 models total, 3 starters + 4 unlockable
- Each has **signature tags**, **poise** (score stat), **charisma** (fan bonus), **rarity** (common/rare/epic/legendary)
- **Level up** with coins + fabric to +60 poise over 10 levels
- **Set as active** per show — picking the right model for the theme matters

### 4.6 Collections *(planned)*

Grouped item sets (e.g., "Summer Sunset" = sun hat + crop top + strappy sandals). Equipping all pieces of a set gives **+X% final score**. Encourages shopping breadth, not just power-collecting one tier.

### 4.7 Rival Houses *(planned)*

Weekly ladder of 20 AI "houses" with themed score targets. Challenge them one-by-one; beating each advances your rank. Leaderboard resets weekly, top-rank rewards = exclusive items + gems.

### 4.8 Events *(planned)*

Rotating 7-day themed events (Paris Week, Neon Summer, Met Gala Night). Unique limited-time:
- Event-themed shows with bonus rewards
- Exclusive shop items (usually gem-cost)
- Event-only model recruit
- Event quest chain with grand prize

### 4.9 Daily Systems

- **Trend of the day** — one tag is "in," equipping it gives +40% score; also biases shop drop
- **Daily shop** — 8 randomized listings refresh at midnight
- **Daily quests** — 3 rotating, small rewards, two-minute completion
- **Login streak** — escalating coins, 💎 on day 7

---

## 5. Look & Feel (V1 — "Atelier Pastel")

- Palette: soft pink (#f5c6d6) + lavender (#e0c3fc) + cream (#fdf6f9) + deep accent (#e88eab)
- Typography: SF Pro Rounded / Nunito — friendly, warm
- Shape language: generous radii (14-24px), soft shadows
- Icons/characters: emoji-first (quick to ship, swap for real art later)
- **Motion is the aesthetic** — breathing avatars, sparkles, button squish, coin flights

**V2 "Editorial Mono"** kept in-app as a style reference for later direction decisions.

---

## 6. Tech

- **Pure PWA** — vanilla HTML/CSS/JS ES modules, no build step
- **LocalStorage** saves (separate key per version)
- **Service worker** for offline + installability
- **Web Audio API** for synthesized SFX (no external files)
- **CSS animations + JS** for motion — no heavy animation library

---

## 7. What's Built vs Planned

### ✅ Built (v0.1)
- Full progression: level, fame, XP, 4 currencies
- 7 shows with scoring engine + medal tiering
- 21 items × 4 rarities + upgrade system
- 7 models + recruit / active / level-up
- Daily trend, daily shop, daily quests, login streak
- Save up to 8 outfits
- Closet filtering, item score visibility
- Installable PWA, offline-capable, 2 visual styles

### 🔨 Next (v0.2 — "Make it move")
- [ ] **Runway cinematic** — full-screen show with timing minigame
- [ ] **Idle avatar animation** — breathing, blinking, sparkle orbit
- [ ] **Coin-fly animations** — rewards animate from event → counter
- [ ] **Score counter ticker** — numbers animate up on reveal
- [ ] **Web Audio SFX** — tap, ding, cash, fanfare
- [ ] **Toast motion** — slide-in, bounce
- [ ] **Confetti + medal drop** on legendary wins

### 🔮 Later (v0.3+)
- Rival houses / weekly ladder
- Collections / set bonuses
- Paris Week first seasonal event
- Photo mode (screenshot saved looks)
- Friend codes (async style battles)
- Real sprite art replacing emoji
- Gacha "mystery trunks"

---

## 8. Design Principles

1. **Every tap earns a reaction.** Sound, squish, particle, number-move. Silence = bug.
2. **Numbers tell a story.** Break down score multipliers visibly — players want to see *why* they won/lost.
3. **Progression every session.** Something new unlocks, upgrades, or fills each login.
4. **Daily reasons to return.** Trend + shop + quests + streak + energy regen.
5. **Scarcity + reveal.** Rarity drops feel rare. Legendary wins feel earned.
6. **Fashion is the fantasy.** UI should feel like a glossy app, not a stats screen.

---

## 9. Success Metrics (once deployed)

- Day-1 retention > 40%
- Avg sessions/day ≥ 2
- Avg session length 3-6 min
- % players reaching Fame 4 (Fashion Week Runway) within first week
- Gem spend rate (soft monetization signal)

---

*Doc version 0.1 — 2026-04-13*
