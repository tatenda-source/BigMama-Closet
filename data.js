// ============ ITEMS ============
// baseScore is the "raw style power" before quality/level/bonuses.
export const ITEMS = [
  // TOPS
  { id: 'top_tee',     slot: 'top', name: 'White Tee',        emoji: '👕', baseScore: 8,  basePrice: 20,  tags: ['casual'] },
  { id: 'top_hoodie',  slot: 'top', name: 'Oversized Hoodie', emoji: '🧥', baseScore: 12, basePrice: 45,  tags: ['street','casual'] },
  { id: 'top_crop',    slot: 'top', name: 'Crop Top',         emoji: '🎽', baseScore: 14, basePrice: 55,  tags: ['summer','glam'] },
  { id: 'top_blouse',  slot: 'top', name: 'Silk Blouse',      emoji: '👚', baseScore: 18, basePrice: 80,  tags: ['glam','formal'], fameReq: 2 },
  { id: 'top_corset',  slot: 'top', name: 'Boned Corset',     emoji: '👙', baseScore: 24, basePrice: 150, tags: ['glam','formal'], fameReq: 4 },
  { id: 'top_blazer',  slot: 'top', name: 'Power Blazer',     emoji: '🥼', baseScore: 22, basePrice: 140, tags: ['formal','street'], fameReq: 3 },

  // BOTTOMS
  { id: 'bot_jeans',   slot: 'bottom', name: 'Denim Jeans',    emoji: '👖', baseScore: 10, basePrice: 25, tags: ['casual','street'] },
  { id: 'bot_skirt',   slot: 'bottom', name: 'Mini Skirt',     emoji: '👗', baseScore: 14, basePrice: 60, tags: ['glam','summer'] },
  { id: 'bot_trouser', slot: 'bottom', name: 'Wide Trousers',  emoji: '👔', baseScore: 16, basePrice: 75, tags: ['formal','street'], fameReq: 2 },
  { id: 'bot_gown',    slot: 'bottom', name: 'Ball Gown',      emoji: '👘', baseScore: 26, basePrice: 180, tags: ['glam','formal'], fameReq: 4 },
  { id: 'bot_cargo',   slot: 'bottom', name: 'Cargo Pants',    emoji: '🩳', baseScore: 13, basePrice: 55, tags: ['street','casual'], fameReq: 1 },

  // SHOES
  { id: 'shoe_sneaker',slot: 'shoes', name: 'Sneakers',       emoji: '👟', baseScore: 8,  basePrice: 20, tags: ['casual','street'] },
  { id: 'shoe_boot',   slot: 'shoes', name: 'Ankle Boots',    emoji: '🥾', baseScore: 14, basePrice: 70, tags: ['street','formal'], fameReq: 2 },
  { id: 'shoe_heel',   slot: 'shoes', name: 'Stiletto Heels', emoji: '👠', baseScore: 18, basePrice: 90, tags: ['glam','formal'], fameReq: 2 },
  { id: 'shoe_sandal', slot: 'shoes', name: 'Strappy Sandal', emoji: '🩴', baseScore: 10, basePrice: 40, tags: ['summer','glam'] },
  { id: 'shoe_platform',slot:'shoes', name: 'Platform Boot',  emoji: '👢', baseScore: 20, basePrice: 130, tags: ['street','glam'], fameReq: 3 },

  // ACCESSORIES
  { id: 'acc_bag',     slot: 'accessory', name: 'Tote Bag',    emoji: '👜', baseScore: 6,  basePrice: 30, tags: ['casual','glam'] },
  { id: 'acc_glasses', slot: 'accessory', name: 'Sunglasses',  emoji: '🕶️', baseScore: 8,  basePrice: 35, tags: ['summer','street'] },
  { id: 'acc_hat',     slot: 'accessory', name: 'Sun Hat',     emoji: '👒', baseScore: 9,  basePrice: 45, tags: ['summer','glam'] },
  { id: 'acc_pearls',  slot: 'accessory', name: 'Pearl Choker',emoji: '📿', baseScore: 12, basePrice: 85, tags: ['glam','formal'], fameReq: 3 },
  { id: 'acc_crown',   slot: 'accessory', name: 'Tiara',       emoji: '👑', baseScore: 20, basePrice: 200, tags: ['glam','formal'], fameReq: 5 }
];

// ============ MODELS ============
// Each model has signature tags, poise (base stat), charisma (fan multiplier), and rarity.
export const MODELS = [
  { id: 'mdl_zara', name: 'Zara',  emoji: '👩🏽', signatureTags: ['casual','street'], poise: 30, charisma: 30, rarity: 'common',  hireCost: 0 },
  { id: 'mdl_mina', name: 'Mina',  emoji: '👩🏻', signatureTags: ['glam','formal'],   poise: 30, charisma: 30, rarity: 'common',  hireCost: 0 },
  { id: 'mdl_rio',  name: 'Rio',   emoji: '👨🏿', signatureTags: ['street','summer'], poise: 30, charisma: 30, rarity: 'common',  hireCost: 0 },
  { id: 'mdl_luna', name: 'Luna',  emoji: '🧑🏼', signatureTags: ['glam','summer'],   poise: 45, charisma: 50, rarity: 'rare',    hireCost: 500,   fameReq: 3 },
  { id: 'mdl_kai',  name: 'Kai',   emoji: '👱🏾', signatureTags: ['street','formal'], poise: 50, charisma: 45, rarity: 'rare',    hireCost: 700,   fameReq: 4 },
  { id: 'mdl_eve',  name: 'Eve',   emoji: '👸🏽', signatureTags: ['formal','glam'],   poise: 70, charisma: 75, rarity: 'epic',    hireCost: 2200,  fameReq: 7 },
  { id: 'mdl_nova', name: 'Nova',  emoji: '🧝🏻', signatureTags: ['glam','formal','summer'], poise: 95, charisma: 110, rarity: 'legendary', hireCost: 8000, fameReq: 12 }
];

// ============ SHOWS ============
// threshold = score you must hit to earn Bronze. Silver=1.3x, Gold=1.7x, Legendary=2.2x.
export const SHOWS = [
  { id: 'sh_casting',  name: 'Street Casting',      emoji: '📸', theme: 'street',  threshold: 40,   energyCost: 8,  fameReq: 0,  rewards: { coins: 60,  fabric: 1, xp: 10, fame: 1 } },
  { id: 'sh_popup',    name: 'Boutique Pop-Up',     emoji: '🏬', theme: 'casual',  threshold: 75,   energyCost: 12, fameReq: 1,  rewards: { coins: 110, fabric: 2, xp: 18, fame: 2 } },
  { id: 'sh_summer',   name: 'Summer Lookbook',     emoji: '🌴', theme: 'summer',  threshold: 120,  energyCost: 15, fameReq: 2,  rewards: { coins: 180, fabric: 3, xp: 28, fame: 3 } },
  { id: 'sh_runway',   name: 'Fashion Week Runway', emoji: '💃', theme: 'glam',    threshold: 200,  energyCost: 20, fameReq: 4,  rewards: { coins: 320, fabric: 4, xp: 50, fame: 5 } },
  { id: 'sh_gala',     name: 'The Gala',            emoji: '🥂', theme: 'formal',  threshold: 340,  energyCost: 28, fameReq: 7,  rewards: { coins: 560, fabric: 6, xp: 80, fame: 8 } },
  { id: 'sh_couture',  name: 'Couture Showcase',    emoji: '🌟', theme: 'glam',    threshold: 560,  energyCost: 40, fameReq: 11, rewards: { coins: 960, fabric: 10, xp: 140, fame: 14, gems: 1 } },
  { id: 'sh_legends',  name: 'Hall of Legends',     emoji: '🏆', theme: 'formal',  threshold: 900,  energyCost: 60, fameReq: 15, rewards: { coins: 1600, fabric: 18, xp: 240, fame: 24, gems: 3 } }
];

// ============ QUALITY ============
export const QUALITY = {
  common:    { label: 'Common',    mult: 1.0, color: '#a8a0a8', priceMult: 1.0, weight: 55 },
  rare:      { label: 'Rare',      mult: 1.6, color: '#5aa9e6', priceMult: 2.0, weight: 30 },
  epic:      { label: 'Epic',      mult: 2.5, color: '#b76ae0', priceMult: 4.0, weight: 12 },
  legendary: { label: 'Legendary', mult: 4.0, color: '#e8a838', priceMult: 9.0, weight: 3  }
};

// ============ THEMES ============
export const THEMES = {
  casual: 'Casual',
  glam:   'Glam',
  street: 'Street',
  formal: 'Formal',
  summer: 'Summer'
};

// ============ QUEST TEMPLATES ============
export const QUEST_POOL = [
  { id: 'q_walk2',     text: 'Walk 2 shows',             goal: 2, kind: 'shows',    reward: { coins: 80, fabric: 1 } },
  { id: 'q_walk4',     text: 'Walk 4 shows',             goal: 4, kind: 'shows',    reward: { coins: 150, fabric: 2, xp: 20 } },
  { id: 'q_buy1',      text: 'Buy 1 item',               goal: 1, kind: 'purchase', reward: { coins: 60 } },
  { id: 'q_buy2',      text: 'Buy 2 items',              goal: 2, kind: 'purchase', reward: { coins: 120, fabric: 1 } },
  { id: 'q_silver',    text: 'Win Silver or higher',     goal: 1, kind: 'silver',   reward: { coins: 140, fabric: 2, xp: 25 } },
  { id: 'q_gold',      text: 'Win Gold or higher',       goal: 1, kind: 'gold',     reward: { coins: 250, fabric: 3, xp: 40, gems: 1 } },
  { id: 'q_equip',     text: 'Change your outfit 3 times', goal: 3, kind: 'equip',  reward: { coins: 50 } },
  { id: 'q_savelook',  text: 'Save a look',              goal: 1, kind: 'save',     reward: { coins: 70 } },
  { id: 'q_trend',     text: 'Wear today\'s trend in a show', goal: 1, kind: 'trendshow', reward: { coins: 150, fabric: 2 } }
];
