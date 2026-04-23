/* ============================================================
   一円の奇跡 - items.js
   アイテム（武器、防具、消耗品）データ定義
   ============================================================ */

const ITEMS = {
    // ==================== 武器 ====================
    // Nランク
    bare_hands: {
        id: 'bare_hands',
        name: '素手',
        description: '自分の拳。一円しか持っていない少年の最初の武器。',
        type: 'weapon',
        rarity: 'N',
        icon: '👊',
        price: 0,
        atk: 1,
        def: 0,
        hp: 0,
        mp: 0,
        crit: 0,
        saleable: false,
        color: '#95a5a6'
    },
    wooden_stick: {
        id: 'wooden_stick',
        name: '木の棒',
        description: '森で拾った棒。何もないよりマシ。',
        type: 'weapon',
        rarity: 'N',
        icon: '🪵',
        price: 10,
        atk: 3,
        color: '#95a5a6'
    },
    rusty_dagger: {
        id: 'rusty_dagger',
        name: 'サビた短剣',
        description: 'ゴブリンから奪った古ぼけた短剣。',
        type: 'weapon',
        rarity: 'N',
        icon: '🗡️',
        price: 30,
        atk: 6,
        color: '#95a5a6'
    },
    
    // Rランク
    bronze_sword: {
        id: 'bronze_sword',
        name: '青銅の剣',
        description: '基本的な戦士の剣。',
        type: 'weapon',
        rarity: 'R',
        icon: '⚔️',
        price: 100,
        atk: 12,
        color: '#3498db'
    },
    iron_sword: {
        id: 'iron_sword',
        name: '鋼の剣',
        description: '頑丈な鉄の剣。',
        type: 'weapon',
        rarity: 'R',
        icon: '⚔️',
        price: 300,
        atk: 22,
        color: '#3498db'
    },
    magic_staff: {
        id: 'magic_staff',
        name: '魔法の杖',
        description: '魔力を増幅する神秘の杖。',
        type: 'weapon',
        rarity: 'R',
        icon: '🪄',
        price: 400,
        atk: 18,
        mp: 20,
        color: '#3498db'
    },
    
    // SRランク
    silver_blade: {
        id: 'silver_blade',
        name: 'シルバーブレード',
        description: '銀で作られた美しい剣。魔物に特効。',
        type: 'weapon',
        rarity: 'SR',
        icon: '🗡️',
        price: 1200,
        atk: 42,
        crit: 5,
        color: '#9b59b6'
    },
    flame_sword: {
        id: 'flame_sword',
        name: '炎の剣',
        description: '燃え盛る炎を纏った神秘の剣。',
        type: 'weapon',
        rarity: 'SR',
        icon: '🔥',
        price: 2500,
        atk: 65,
        crit: 8,
        color: '#9b59b6'
    },
    ice_spear: {
        id: 'ice_spear',
        name: '氷の槍',
        description: '永遠の氷で作られた槍。',
        type: 'weapon',
        rarity: 'SR',
        icon: '❄️',
        price: 3000,
        atk: 72,
        mp: 30,
        color: '#9b59b6'
    },
    
    // SSRランク
    excalibur: {
        id: 'excalibur',
        name: 'エクスカリバー',
        description: '聖なる剣。真の勇者にのみ扱える。',
        type: 'weapon',
        rarity: 'SSR',
        icon: '⚔️',
        price: 15000,
        atk: 150,
        crit: 15,
        hp: 50,
        color: '#f39c12'
    },
    dragon_slayer: {
        id: 'dragon_slayer',
        name: 'ドラゴンスレイヤー',
        description: 'ドラゴンを倒すために作られた大剣。',
        type: 'weapon',
        rarity: 'SSR',
        icon: '🗡️',
        price: 20000,
        atk: 200,
        crit: 20,
        color: '#f39c12'
    },
    
    // URランク
    penny_god_sword: {
        id: 'penny_god_sword',
        name: '一円神剣',
        description: '一円の奇跡が具現化した伝説の剣。',
        type: 'weapon',
        rarity: 'UR',
        icon: '✨',
        price: 100000,
        atk: 500,
        crit: 30,
        hp: 200,
        mp: 100,
        color: '#ff006e'
    },
    
    // ==================== 防具 ====================
    // Nランク
    rag_cloth: {
        id: 'rag_cloth',
        name: 'ぼろ布',
        description: '一円少年のみすぼらしい服。',
        type: 'armor',
        rarity: 'N',
        icon: '👕',
        price: 0,
        def: 0,
        hp: 0,
        saleable: false,
        color: '#95a5a6'
    },
    leather_armor: {
        id: 'leather_armor',
        name: '革の鎧',
        description: '基本的な革製の防具。',
        type: 'armor',
        rarity: 'N',
        icon: '🛡️',
        price: 50,
        def: 5,
        hp: 20,
        color: '#95a5a6'
    },
    
    // Rランク
    chain_mail: {
        id: 'chain_mail',
        name: 'チェインメイル',
        description: '鎖を編み込んだ頑丈な鎧。',
        type: 'armor',
        rarity: 'R',
        icon: '🛡️',
        price: 300,
        def: 15,
        hp: 50,
        color: '#3498db'
    },
    wizard_robe: {
        id: 'wizard_robe',
        name: 'ウィザードローブ',
        description: '魔術師の紋章が刻まれたローブ。',
        type: 'armor',
        rarity: 'R',
        icon: '🧙',
        price: 450,
        def: 10,
        mp: 40,
        color: '#3498db'
    },
    
    // SRランク
    knight_plate: {
        id: 'knight_plate',
        name: '騎士の鎧',
        description: '騎士の誇りが宿る輝く鎧。',
        type: 'armor',
        rarity: 'SR',
        icon: '🛡️',
        price: 2000,
        def: 35,
        hp: 150,
        color: '#9b59b6'
    },
    dragon_scale_armor: {
        id: 'dragon_scale_armor',
        name: 'ドラゴンスケイル',
        description: 'ドラゴンの鱗で作られた鎧。',
        type: 'armor',
        rarity: 'SR',
        icon: '🐲',
        price: 3500,
        def: 55,
        hp: 200,
        color: '#9b59b6'
    },
    
    // SSRランク
    holy_armor: {
        id: 'holy_armor',
        name: '聖なる鎧',
        description: '神々しい光を放つ聖なる鎧。',
        type: 'armor',
        rarity: 'SSR',
        icon: '✨',
        price: 12000,
        def: 120,
        hp: 400,
        mp: 80,
        color: '#f39c12'
    },
    
    // URランク
    penny_god_armor: {
        id: 'penny_god_armor',
        name: '一円神鎧',
        description: '一円の奇跡が宿る伝説の鎧。',
        type: 'armor',
        rarity: 'UR',
        icon: '✨',
        price: 80000,
        def: 300,
        hp: 1000,
        mp: 200,
        color: '#ff006e'
    },
    
    // ==================== アクセサリ ====================
    lucky_coin: {
        id: 'lucky_coin',
        name: 'ラッキーコイン',
        description: '一円少年の守り神。ほんの少し運を上げる。',
        type: 'accessory',
        rarity: 'N',
        icon: '🪙',
        price: 0,
        crit: 2,
        saleable: false,
        color: '#95a5a6'
    },
    power_ring: {
        id: 'power_ring',
        name: 'パワーリング',
        description: '力を少し増幅する指輪。',
        type: 'accessory',
        rarity: 'R',
        icon: '💍',
        price: 500,
        atk: 8,
        color: '#3498db'
    },
    magic_amulet: {
        id: 'magic_amulet',
        name: 'マジックアミュレット',
        description: 'MP上限を上げるアミュレット。',
        type: 'accessory',
        rarity: 'R',
        icon: '📿',
        price: 600,
        mp: 30,
        color: '#3498db'
    },
    critical_ring: {
        id: 'critical_ring',
        name: 'クリティカルリング',
        description: '急所を狙う確率が上がる。',
        type: 'accessory',
        rarity: 'SR',
        icon: '💎',
        price: 2500,
        crit: 15,
        atk: 10,
        color: '#9b59b6'
    },
    guardian_pendant: {
        id: 'guardian_pendant',
        name: 'ガーディアンペンダント',
        description: 'HPと防御力を上げる守護のペンダント。',
        type: 'accessory',
        rarity: 'SR',
        icon: '🔱',
        price: 3000,
        def: 20,
        hp: 150,
        color: '#9b59b6'
    },
    god_ring: {
        id: 'god_ring',
        name: '神々の指輪',
        description: '全ステータスを強化する神話級の指輪。',
        type: 'accessory',
        rarity: 'SSR',
        icon: '💍',
        price: 18000,
        atk: 50,
        def: 50,
        hp: 300,
        mp: 80,
        crit: 20,
        color: '#f39c12'
    },
    
    // ==================== 消耗品 ====================
    potion_small: {
        id: 'potion_small',
        name: '小さな薬',
        description: 'HPを30回復する薬。',
        type: 'consumable',
        rarity: 'N',
        icon: '🧪',
        price: 20,
        effect: 'heal_hp',
        effectValue: 30,
        stackable: true,
        color: '#95a5a6'
    },
    potion_medium: {
        id: 'potion_medium',
        name: '普通の薬',
        description: 'HPを100回復する薬。',
        type: 'consumable',
        rarity: 'R',
        icon: '🧪',
        price: 80,
        effect: 'heal_hp',
        effectValue: 100,
        stackable: true,
        color: '#3498db'
    },
    potion_large: {
        id: 'potion_large',
        name: '大きな薬',
        description: 'HPを500回復する薬。',
        type: 'consumable',
        rarity: 'SR',
        icon: '🧪',
        price: 400,
        effect: 'heal_hp',
        effectValue: 500,
        stackable: true,
        color: '#9b59b6'
    },
    potion_full: {
        id: 'potion_full',
        name: '神の薬',
        description: 'HPを完全回復する伝説の薬。',
        type: 'consumable',
        rarity: 'SSR',
        icon: '✨',
        price: 2000,
        effect: 'heal_hp',
        effectValue: 99999,
        stackable: true,
        color: '#f39c12'
    },
    mana_potion: {
        id: 'mana_potion',
        name: 'マナの薬',
        description: 'MPを回復する薬。',
        type: 'consumable',
        rarity: 'R',
        icon: '💙',
        price: 100,
        effect: 'heal_mp',
        effectValue: 50,
        stackable: true,
        color: '#3498db'
    },
    
    // ==================== 素材 ====================
    herb: {
        id: 'herb',
        name: 'やくそう',
        description: '森で取れる薬草。売れる。',
        type: 'material',
        rarity: 'N',
        icon: '🌿',
        price: 8,
        stackable: true,
        color: '#95a5a6'
    },
    water_drop: {
        id: 'water_drop',
        name: 'みずのしずく',
        description: 'スライムから取れる水滴。',
        type: 'material',
        rarity: 'N',
        icon: '💧',
        price: 12,
        stackable: true,
        color: '#95a5a6'
    },
    fur: {
        id: 'fur',
        name: 'やわらかな毛皮',
        description: 'ウサギの柔らかな毛皮。',
        type: 'material',
        rarity: 'N',
        icon: '🧸',
        price: 15,
        stackable: true,
        color: '#95a5a6'
    },
    wolf_fang: {
        id: 'wolf_fang',
        name: 'オオカミの牙',
        description: 'オオカミの鋭い牙。',
        type: 'material',
        rarity: 'R',
        icon: '🦷',
        price: 50,
        stackable: true,
        color: '#3498db'
    },
    poison_sac: {
        id: 'poison_sac',
        name: 'どく袋',
        description: 'コウモリの毒袋。',
        type: 'material',
        rarity: 'R',
        icon: '🧪',
        price: 60,
        stackable: true,
        color: '#3498db'
    },
    silk_thread: {
        id: 'silk_thread',
        name: 'クモの糸',
        description: '蜘蛛が吐き出す強靭な糸。',
        type: 'material',
        rarity: 'R',
        icon: '🕸️',
        price: 100,
        stackable: true,
        color: '#3498db'
    },
    bone_shield: {
        id: 'bone_shield',
        name: '骨の盾',
        description: '骸骨兵士の持っていた盾。',
        type: 'material',
        rarity: 'R',
        icon: '🦴',
        price: 150,
        stackable: true,
        color: '#3498db'
    },
    dark_crystal: {
        id: 'dark_crystal',
        name: '闇の結晶',
        description: '闇の魔力が宿る結晶。',
        type: 'material',
        rarity: 'SR',
        icon: '💎',
        price: 300,
        stackable: true,
        color: '#9b59b6'
    },
    scorpion_tail: {
        id: 'scorpion_tail',
        name: 'サソリの尾',
        description: '猛毒を持つサソリの尾。',
        type: 'material',
        rarity: 'SR',
        icon: '🦂',
        price: 400,
        stackable: true,
        color: '#9b59b6'
    },
    ancient_amulet: {
        id: 'ancient_amulet',
        name: '古代のお守り',
        description: '何千年も昔に作られた神秘のお守り。',
        type: 'material',
        rarity: 'SR',
        icon: '📿',
        price: 700,
        stackable: true,
        color: '#9b59b6'
    },
    ice_crystal: {
        id: 'ice_crystal',
        name: '氷の結晶',
        description: '絶対零度で作られた結晶。',
        type: 'material',
        rarity: 'SR',
        icon: '❄️',
        price: 900,
        stackable: true,
        color: '#9b59b6'
    },
    yeti_fur: {
        id: 'yeti_fur',
        name: 'ユキオトコの毛皮',
        description: '非常に暖かいユキオトコの毛皮。',
        type: 'material',
        rarity: 'SR',
        icon: '🧣',
        price: 1200,
        stackable: true,
        color: '#9b59b6'
    },
    fire_essence: {
        id: 'fire_essence',
        name: '炎のエッセンス',
        description: '純粋な炎の魔力。',
        type: 'material',
        rarity: 'SSR',
        icon: '🔥',
        price: 2500,
        stackable: true,
        color: '#f39c12'
    },
    demon_horn: {
        id: 'demon_horn',
        name: '悪魔の角',
        description: '悪魔から取れる呪われし角。',
        type: 'material',
        rarity: 'SSR',
        icon: '👿',
        price: 3500,
        stackable: true,
        color: '#f39c12'
    },
    sky_feather: {
        id: 'sky_feather',
        name: '天空の羽根',
        description: 'ハーピーの美しい羽根。',
        type: 'material',
        rarity: 'SSR',
        icon: '🪶',
        price: 4500,
        stackable: true,
        color: '#f39c12'
    },
    cloud_essence: {
        id: 'cloud_essence',
        name: '雲のエッセンス',
        description: '雲の精霊から取れる空気のような物質。',
        type: 'material',
        rarity: 'SSR',
        icon: '☁️',
        price: 5500,
        stackable: true,
        color: '#f39c12'
    },
    void_shard: {
        id: 'void_shard',
        name: '虚無の欠片',
        description: '虚無から生まれし謎の結晶。',
        type: 'material',
        rarity: 'SSR',
        icon: '🔮',
        price: 8000,
        stackable: true,
        color: '#f39c12'
    },
    dragon_scale: {
        id: 'dragon_scale',
        name: 'ドラゴンの鱗',
        description: 'シャドウドラゴンの堅牢な鱗。',
        type: 'material',
        rarity: 'UR',
        icon: '🐲',
        price: 12000,
        stackable: true,
        color: '#ff006e'
    },
    
    // ボスドロップ
    king_crown: {
        id: 'king_crown',
        name: 'ゴブリンキングの王冠',
        description: 'ゴブリンキングが被っていた王冠。',
        type: 'material',
        rarity: 'SR',
        icon: '👑',
        price: 1500,
        stackable: true,
        color: '#9b59b6'
    },
    lich_staff: {
        id: 'lich_staff',
        name: 'リッチの杖',
        description: '不死の王が所有していた杖。',
        type: 'material',
        rarity: 'SSR',
        icon: '🔮',
        price: 3000,
        stackable: true,
        color: '#f39c12'
    },
    pharaoh_mask: {
        id: 'pharaoh_mask',
        name: 'ファラオの仮面',
        description: '古代の王が被っていた黄金の仮面。',
        type: 'material',
        rarity: 'SSR',
        icon: '🎭',
        price: 5000,
        stackable: true,
        color: '#f39c12'
    },
    frozen_crown: {
        id: 'frozen_crown',
        name: '氷の女王の冠',
        description: '凍てつく氷で作られた美しい冠。',
        type: 'material',
        rarity: 'SSR',
        icon: '👑',
        price: 7000,
        stackable: true,
        color: '#f39c12'
    },
    magma_heart: {
        id: 'magma_heart',
        name: 'マグマの心臓',
        description: '火山巨神の燃え盛る心臓。',
        type: 'material',
        rarity: 'UR',
        icon: '❤️‍🔥',
        price: 10000,
        stackable: true,
        color: '#ff006e'
    },
    sky_dragon_heart: {
        id: 'sky_dragon_heart',
        name: '天空龍の心臓',
        description: '天空を司る龍神の心臓。',
        type: 'material',
        rarity: 'UR',
        icon: '💙',
        price: 15000,
        stackable: true,
        color: '#ff006e'
    },
    void_crown: {
        id: 'void_crown',
        name: '虚無の王冠',
        description: '全ての終わりを意味する王冠。',
        type: 'material',
        rarity: 'UR',
        icon: '💀',
        price: 25000,
        stackable: true,
        color: '#ff006e'
    },
    
    // 特殊
    fairy_dust: {
        id: 'fairy_dust',
        name: '妖精の粉',
        description: '妖精から落ちる魔法の粉。幸運を呼ぶ。',
        type: 'material',
        rarity: 'UR',
        icon: '✨',
        price: 20000,
        stackable: true,
        color: '#ff006e'
    },
    divine_feather: {
        id: 'divine_feather',
        name: '神の羽根',
        description: '天の使者の神々しい羽根。',
        type: 'material',
        rarity: 'UR',
        icon: '🪶',
        price: 30000,
        stackable: true,
        color: '#ff006e'
    },
    gods_blessing: {
        id: 'gods_blessing',
        name: '神々の祝福',
        description: '一円少年が最後に得た、真の幸福の証。',
        type: 'special',
        rarity: 'UR',
        icon: '🌟',
        price: 1000000,
        stackable: false,
        saleable: false,
        color: '#ff006e'
    }
};

// アイテム取得
function getItem(id) {
    return ITEMS[id] ? {...ITEMS[id]} : null;
}

// タイプ別アイテム取得
function getItemsByType(type) {
    return Object.values(ITEMS).filter(i => i.type === type);
}

// レアリティ別アイテム取得
function getItemsByRarity(rarity) {
    return Object.values(ITEMS).filter(i => i.rarity === rarity);
}

// ガチャ用のアイテム取得
function getGachaItems(rarity) {
    return Object.values(ITEMS).filter(i => 
        i.rarity === rarity && 
        (i.type === 'weapon' || i.type === 'armor' || i.type === 'accessory')
    );
}

window.ITEMS = ITEMS;
window.getItem = getItem;
window.getItemsByType = getItemsByType;
window.getItemsByRarity = getItemsByRarity;
window.getGachaItems = getGachaItems;
