import { ITEMS, MODELS, SHOWS, QUALITY, THEMES, QUEST_POOL } from './data.js';

const SLOTS = ['top', 'bottom', 'shoes', 'accessory'];
const ENERGY_REGEN_MS = 5 * 60 * 1000; // 1 energy per 5 min
const LEVEL_XP = lvl => 60 + lvl * 40; // xp needed to reach lvl+1

function rid() { return Math.random().toString(36).slice(2, 10); }
function todayStr() { return new Date().toISOString().slice(0, 10); }
function rollQuality(tier = 1) {
  // tier shifts weights toward rarer items at higher brand fame
  const weights = Object.entries(QUALITY).map(([k, q]) => {
    let w = q.weight;
    if (k === 'rare')      w += tier * 3;
    if (k === 'epic')      w += tier * 2;
    if (k === 'legendary') w += tier * 0.6;
    return [k, w];
  });
  const total = weights.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * total;
  for (const [k, w] of weights) { r -= w; if (r <= 0) return k; }
  return 'common';
}

function defaultState() {
  const starterItems = [
    { instanceId: rid(), itemId: 'top_tee',      quality: 'common', level: 0 },
    { instanceId: rid(), itemId: 'bot_jeans',    quality: 'common', level: 0 },
    { instanceId: rid(), itemId: 'shoe_sneaker', quality: 'common', level: 0 }
  ];
  return {
    created: Date.now(),
    profile: { name: 'Your Atelier', level: 1, xp: 0, fame: 0 },
    wallet: { coins: 250, gems: 2, fabric: 3 },
    energy: { current: 30, max: 30, lastTick: Date.now() },
    owned: starterItems,
    equipped: {
      top: starterItems[0].instanceId,
      bottom: starterItems[1].instanceId,
      shoes: starterItems[2].instanceId,
      accessory: null
    },
    models: [
      { id: 'mdl_zara', xp: 0, level: 1, hired: true },
      { id: 'mdl_mina', xp: 0, level: 1, hired: true },
      { id: 'mdl_rio',  xp: 0, level: 1, hired: true }
    ],
    activeModel: 'mdl_zara',
    outfits: [],
    shop: { date: null, listings: [] },
    trend: { date: null, tag: 'casual' },
    quests: { date: null, active: [] },
    stats: { shows: 0, bestScore: 0, goldWins: 0 },
    streak: { days: 0, lastLogin: null }
  };
}

export function createGame(version) {
  const KEY = `bmc_game_${version}`;
  let state = load();
  tickEnergy();
  refreshDailies();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch { return defaultState(); }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  function tickEnergy() {
    const now = Date.now();
    const elapsed = now - (state.energy.lastTick || now);
    const gained = Math.floor(elapsed / ENERGY_REGEN_MS);
    if (gained > 0) {
      state.energy.current = Math.min(state.energy.max, state.energy.current + gained);
      state.energy.lastTick = (state.energy.lastTick || now) + gained * ENERGY_REGEN_MS;
      save();
    }
  }
  function energyUntilNext() {
    if (state.energy.current >= state.energy.max) return null;
    const elapsed = Date.now() - state.energy.lastTick;
    return Math.max(0, ENERGY_REGEN_MS - elapsed);
  }

  function refreshDailies() {
    const today = todayStr();
    if (state.trend.date !== today) {
      const tags = Object.keys(THEMES);
      state.trend = { date: today, tag: tags[Math.floor(Math.random() * tags.length)] };
    }
    if (state.shop.date !== today) refreshShop();
    if (state.quests.date !== today) refreshQuests();
    // login streak
    if (state.streak.lastLogin !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      state.streak.days = state.streak.lastLogin === yesterday ? state.streak.days + 1 : 1;
      state.streak.lastLogin = today;
      // streak bonus
      state.wallet.coins += 20 + state.streak.days * 10;
      if (state.streak.days % 7 === 0) state.wallet.gems += 1;
    }
    save();
  }

  function refreshShop() {
    const tier = Math.max(0, Math.floor(state.profile.fame / 3));
    const pool = ITEMS.filter(i => (i.fameReq ?? 0) <= state.profile.fame);
    const listings = [];
    // pick 8 listings, weighted toward current trend
    for (let i = 0; i < 8; i++) {
      let candidate;
      if (Math.random() < 0.5 && state.trend.tag) {
        const trendy = pool.filter(x => x.tags.includes(state.trend.tag));
        candidate = (trendy.length ? trendy : pool)[Math.floor(Math.random() * (trendy.length || pool.length))];
      } else {
        candidate = pool[Math.floor(Math.random() * pool.length)];
      }
      const q = rollQuality(tier);
      const price = Math.round(candidate.basePrice * QUALITY[q].priceMult);
      listings.push({ listingId: rid(), itemId: candidate.id, quality: q, price });
    }
    state.shop = { date: todayStr(), listings };
  }

  function refreshQuests() {
    const shuffled = [...QUEST_POOL].sort(() => Math.random() - 0.5);
    state.quests = {
      date: todayStr(),
      active: shuffled.slice(0, 3).map(q => ({ ...q, progress: 0, claimed: false }))
    };
  }

  // ============ ITEM LOOKUPS ============
  const def = id => ITEMS.find(i => i.id === id);
  const modelDef = id => MODELS.find(m => m.id === id);
  const showDef = id => SHOWS.find(s => s.id === id);
  const instance = (iid) => state.owned.find(o => o.instanceId === iid);

  function itemScore(inst) {
    if (!inst) return 0;
    const d = def(inst.itemId);
    return d.baseScore * QUALITY[inst.quality].mult * (1 + 0.2 * inst.level);
  }
  function itemTags(inst) {
    if (!inst) return [];
    return def(inst.itemId).tags;
  }

  // ============ PROGRESS HELPERS ============
  function addCoins(n) { state.wallet.coins += n; }
  function addXP(n) {
    state.profile.xp += n;
    while (state.profile.xp >= LEVEL_XP(state.profile.level)) {
      state.profile.xp -= LEVEL_XP(state.profile.level);
      state.profile.level += 1;
      state.energy.max += 5;
      state.energy.current = state.energy.max;
    }
  }
  function addFame(n) { state.profile.fame += n; }

  function bumpQuest(kind, amount = 1) {
    state.quests.active.forEach(q => {
      if (q.kind === kind && !q.claimed) q.progress = Math.min(q.goal, q.progress + amount);
    });
  }

  // ============ SHOP ============
  function buy(listingId) {
    const l = state.shop.listings.find(x => x.listingId === listingId);
    if (!l) return { ok: false, msg: 'Gone.' };
    if (state.wallet.coins < l.price) return { ok: false, msg: 'Not enough coins.' };
    state.wallet.coins -= l.price;
    const inst = { instanceId: rid(), itemId: l.itemId, quality: l.quality, level: 0 };
    state.owned.push(inst);
    state.shop.listings = state.shop.listings.filter(x => x.listingId !== listingId);
    bumpQuest('purchase');
    save();
    return { ok: true, msg: `Acquired ${def(l.itemId).name} (${QUALITY[l.quality].label})` };
  }

  // ============ EQUIP / OUTFITS ============
  function equip(instanceId) {
    const inst = instance(instanceId);
    if (!inst) return;
    const d = def(inst.itemId);
    state.equipped[d.slot] = instanceId;
    bumpQuest('equip');
    save();
  }
  function unequip(slot) { state.equipped[slot] = null; save(); }

  function saveOutfit(name) {
    if (!name) return { ok: false, msg: 'Name required' };
    if (state.outfits.length >= 8) return { ok: false, msg: 'Max 8 outfits' };
    state.outfits.push({ id: rid(), name, look: { ...state.equipped } });
    bumpQuest('save');
    save();
    return { ok: true };
  }
  function loadOutfit(id) {
    const o = state.outfits.find(x => x.id === id);
    if (!o) return;
    // only load instances still owned
    const fresh = {};
    for (const s of SLOTS) {
      fresh[s] = o.look[s] && instance(o.look[s]) ? o.look[s] : null;
    }
    state.equipped = fresh;
    save();
  }
  function deleteOutfit(id) { state.outfits = state.outfits.filter(x => x.id !== id); save(); }

  // ============ UPGRADE ITEM ============
  function upgradeItem(instanceId) {
    const inst = instance(instanceId);
    if (!inst) return { ok: false, msg: 'Not found' };
    if (inst.level >= 5) return { ok: false, msg: 'Max level' };
    const cost = { coins: (inst.level + 1) * 80, fabric: inst.level + 1 };
    if (state.wallet.coins < cost.coins || state.wallet.fabric < cost.fabric)
      return { ok: false, msg: `Need ${cost.coins} coins & ${cost.fabric} fabric` };
    state.wallet.coins -= cost.coins;
    state.wallet.fabric -= cost.fabric;
    inst.level += 1;
    save();
    return { ok: true, msg: `Upgraded to Lv.${inst.level}` };
  }
  function upgradeCost(instanceId) {
    const inst = instance(instanceId);
    if (!inst || inst.level >= 5) return null;
    return { coins: (inst.level + 1) * 80, fabric: inst.level + 1 };
  }

  // ============ MODELS ============
  function hireModel(modelId) {
    const m = modelDef(modelId);
    if (!m) return { ok: false, msg: 'Unknown model' };
    if (state.models.find(x => x.id === modelId)) return { ok: false, msg: 'Already on roster' };
    if ((m.fameReq ?? 0) > state.profile.fame) return { ok: false, msg: `Needs Fame ${m.fameReq}` };
    if (state.wallet.coins < m.hireCost) return { ok: false, msg: 'Not enough coins' };
    state.wallet.coins -= m.hireCost;
    state.models.push({ id: modelId, xp: 0, level: 1, hired: true });
    save();
    return { ok: true, msg: `${m.name} joined your atelier!` };
  }
  function levelUpModel(modelId) {
    const m = state.models.find(x => x.id === modelId);
    if (!m) return { ok: false };
    if (m.level >= 10) return { ok: false, msg: 'Max level' };
    const cost = { coins: m.level * 150, fabric: m.level * 2 };
    if (state.wallet.coins < cost.coins || state.wallet.fabric < cost.fabric)
      return { ok: false, msg: `Need ${cost.coins} coins & ${cost.fabric} fabric` };
    state.wallet.coins -= cost.coins;
    state.wallet.fabric -= cost.fabric;
    m.level += 1;
    save();
    return { ok: true, msg: `Leveled up to Lv.${m.level}` };
  }
  function modelLvlCost(modelId) {
    const m = state.models.find(x => x.id === modelId);
    if (!m || m.level >= 10) return null;
    return { coins: m.level * 150, fabric: m.level * 2 };
  }
  function setActiveModel(id) {
    if (state.models.find(m => m.id === id)) { state.activeModel = id; save(); }
  }
  function getModelStats(id) {
    const rec = state.models.find(x => x.id === id);
    const base = modelDef(id);
    if (!rec || !base) return null;
    return {
      ...base,
      level: rec.level,
      xp: rec.xp,
      effectivePoise: base.poise + rec.level * 6,
      effectiveCharisma: base.charisma + rec.level * 4
    };
  }

  // ============ SHOW — THE MAIN LOOP ============
  function canWalk(showId) {
    const sh = showDef(showId);
    if (!sh) return { ok: false, msg: 'Unknown show' };
    if (state.profile.fame < sh.fameReq) return { ok: false, msg: `Needs Fame ${sh.fameReq}` };
    if (state.energy.current < sh.energyCost) return { ok: false, msg: 'Not enough energy' };
    if (SLOTS.slice(0, 3).some(s => !state.equipped[s])) return { ok: false, msg: 'Equip top/bottom/shoes' };
    if (!state.activeModel) return { ok: false, msg: 'Pick a model' };
    return { ok: true };
  }

  function previewShow(showId) {
    const sh = showDef(showId);
    const model = getModelStats(state.activeModel);
    const equipped = SLOTS.map(s => instance(state.equipped[s])).filter(Boolean);

    const itemBreakdown = equipped.map(inst => ({
      inst,
      name: def(inst.itemId).name,
      emoji: def(inst.itemId).emoji,
      score: itemScore(inst)
    }));
    const base = itemBreakdown.reduce((s, i) => s + i.score, 0);

    const equippedTags = equipped.flatMap(itemTags);
    const themeMatches = equipped.filter(i => itemTags(i).includes(sh.theme)).length;
    const themeBonus = 1 + themeMatches * 0.3;

    const hasTrend = equipped.some(i => itemTags(i).includes(state.trend.tag));
    const trendBonus = 1 + (hasTrend ? 0.4 : 0);

    const synergy = model
      ? model.signatureTags.filter(t => equippedTags.includes(t)).length
      : 0;
    const modelSynergy = 1 + synergy * 0.25;

    const poiseBonus = 1 + (model ? model.effectivePoise / 200 : 0);

    const final = Math.round(base * themeBonus * trendBonus * modelSynergy * poiseBonus);

    const bronzeT = sh.threshold;
    const silverT = Math.round(bronzeT * 1.3);
    const goldT = Math.round(bronzeT * 1.7);
    const legT = Math.round(bronzeT * 2.2);

    let medal = 'fail';
    if (final >= legT) medal = 'legendary';
    else if (final >= goldT) medal = 'gold';
    else if (final >= silverT) medal = 'silver';
    else if (final >= bronzeT) medal = 'bronze';

    return {
      items: itemBreakdown,
      base, themeMatches, themeBonus,
      hasTrend, trendBonus,
      synergy, modelSynergy,
      poiseBonus,
      final,
      thresholds: { bronze: bronzeT, silver: silverT, gold: goldT, legendary: legT },
      medal
    };
  }

  function walkShow(showId) {
    const gate = canWalk(showId);
    if (!gate.ok) return gate;
    const sh = showDef(showId);
    const preview = previewShow(showId);
    state.energy.current -= sh.energyCost;
    state.stats.shows += 1;
    bumpQuest('shows');

    const medalMult = { fail: 0.3, bronze: 1, silver: 1.4, gold: 1.9, legendary: 2.6 }[preview.medal];
    const rewards = {
      coins:  Math.round(sh.rewards.coins  * medalMult),
      fabric: Math.round(sh.rewards.fabric * medalMult),
      xp:     Math.round(sh.rewards.xp     * medalMult),
      fame:   preview.medal === 'fail' ? 0 : sh.rewards.fame * (preview.medal === 'legendary' ? 2 : 1),
      gems:   sh.rewards.gems ? (preview.medal === 'fail' ? 0 : sh.rewards.gems) : 0
    };

    addCoins(rewards.coins);
    state.wallet.fabric += rewards.fabric;
    if (rewards.gems) state.wallet.gems += rewards.gems;
    addXP(rewards.xp);
    addFame(rewards.fame);

    // model xp
    const m = state.models.find(x => x.id === state.activeModel);
    if (m) {
      m.xp += rewards.xp;
    }

    // stats + quests
    if (preview.final > state.stats.bestScore) state.stats.bestScore = preview.final;
    if (['gold', 'legendary'].includes(preview.medal)) state.stats.goldWins += 1;
    if (['silver', 'gold', 'legendary'].includes(preview.medal)) bumpQuest('silver');
    if (['gold', 'legendary'].includes(preview.medal)) bumpQuest('gold');
    if (preview.hasTrend) bumpQuest('trendshow');

    save();
    return { ok: true, preview, rewards };
  }

  // ============ QUESTS ============
  function claimQuest(id) {
    const q = state.quests.active.find(x => x.id === id);
    if (!q || q.claimed || q.progress < q.goal) return { ok: false };
    q.claimed = true;
    if (q.reward.coins) state.wallet.coins += q.reward.coins;
    if (q.reward.fabric) state.wallet.fabric += q.reward.fabric;
    if (q.reward.xp) addXP(q.reward.xp);
    if (q.reward.gems) state.wallet.gems += q.reward.gems;
    save();
    return { ok: true, reward: q.reward };
  }

  // ============ ENERGY ============
  function refillEnergy() {
    if (state.energy.current >= state.energy.max) return { ok: false, msg: 'Already full' };
    if (state.wallet.gems < 2) return { ok: false, msg: 'Need 2 gems' };
    state.wallet.gems -= 2;
    state.energy.current = state.energy.max;
    save();
    return { ok: true, msg: 'Energy refilled' };
  }

  function reset() { state = defaultState(); refreshDailies(); save(); }

  return {
    get state() { return state; },
    ITEMS, MODELS, SHOWS, QUALITY, THEMES,
    SLOTS,
    def, modelDef, showDef, instance,
    itemScore, itemTags,
    tickEnergy, energyUntilNext,
    refreshDailies,
    buy,
    equip, unequip, saveOutfit, loadOutfit, deleteOutfit,
    upgradeItem, upgradeCost,
    hireModel, levelUpModel, modelLvlCost, setActiveModel, getModelStats,
    canWalk, previewShow, walkShow,
    claimQuest,
    refillEnergy,
    reset,
    LEVEL_XP
  };
}
