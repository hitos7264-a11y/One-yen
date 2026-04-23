/* ============================================================
   一円の奇跡 - enemies.js
   敵キャラクターデータ定義
   ============================================================ */

const ENEMIES = {
    // ==================== 始まりの町エリア ====================
    slime_green: {
        id: 'slime_green',
        name: 'みどりスライム',
        description: '森に住む最も弱い魔物。倒しやすい。',
        spriteType: 'slime',
        spriteColor: '#3eb878',
        hp: 20,
        atk: 2,
        def: 0,
        exp: 5,
        gold: 2,
        dropRate: 0.1,
        dropItem: 'herb',
        area: 'town',
        rarity: 'common'
    },
    slime_blue: {
        id: 'slime_blue',
        name: 'あおスライム',
        description: 'やや強いスライム。水気を含む。',
        spriteType: 'slime',
        spriteColor: '#3498db',
        hp: 35,
        atk: 4,
        def: 1,
        exp: 8,
        gold: 4,
        dropRate: 0.15,
        dropItem: 'water_drop',
        area: 'town',
        rarity: 'common'
    },
    wild_rabbit: {
        id: 'wild_rabbit',
        name: 'やせいウサギ',
        description: '素早いウサギ。油断すると反撃される。',
        spriteType: 'slime',
        spriteColor: '#f5deb3',
        hp: 28,
        atk: 5,
        def: 0,
        exp: 10,
        gold: 5,
        dropRate: 0.12,
        dropItem: 'fur',
        area: 'town',
        rarity: 'common'
    },
    
    // ==================== 森エリア ====================
    goblin_scout: {
        id: 'goblin_scout',
        name: 'ゴブリンの斥候',
        description: '森を偵察する小柄なゴブリン。',
        spriteType: 'goblin',
        spriteColor: '#6a8a3a',
        hp: 50,
        atk: 8,
        def: 2,
        exp: 18,
        gold: 10,
        dropRate: 0.2,
        dropItem: 'rusty_dagger',
        area: 'forest',
        rarity: 'common'
    },
    goblin_warrior: {
        id: 'goblin_warrior',
        name: 'ゴブリンの戦士',
        description: '粗末な武器を持つゴブリン戦士。',
        spriteType: 'goblin',
        spriteColor: '#5a7a2a',
        hp: 80,
        atk: 12,
        def: 4,
        exp: 30,
        gold: 18,
        dropRate: 0.25,
        dropItem: 'bronze_sword',
        area: 'forest',
        rarity: 'uncommon'
    },
    forest_wolf: {
        id: 'forest_wolf',
        name: 'もりのオオカミ',
        description: '森を縄張りとする獰猛な獣。',
        spriteType: 'goblin',
        spriteColor: '#4a4a4a',
        hp: 70,
        atk: 14,
        def: 3,
        exp: 28,
        gold: 15,
        dropRate: 0.18,
        dropItem: 'wolf_fang',
        area: 'forest',
        rarity: 'uncommon'
    },
    poison_bat: {
        id: 'poison_bat',
        name: 'どくコウモリ',
        description: '洞窟から飛び出した毒持ちのコウモリ。',
        spriteType: 'bat',
        spriteColor: '#4a2a5a',
        hp: 60,
        atk: 10,
        def: 1,
        exp: 22,
        gold: 12,
        dropRate: 0.15,
        dropItem: 'poison_sac',
        area: 'forest',
        rarity: 'uncommon'
    },
    
    // ==================== 洞窟エリア ====================
    cave_spider: {
        id: 'cave_spider',
        name: 'ほらあなグモ',
        description: '暗い洞窟に潜む巨大な蜘蛛。',
        spriteType: 'goblin',
        spriteColor: '#3a3a3a',
        hp: 120,
        atk: 18,
        def: 5,
        exp: 50,
        gold: 30,
        dropRate: 0.3,
        dropItem: 'silk_thread',
        area: 'cave',
        rarity: 'uncommon'
    },
    skeleton_soldier: {
        id: 'skeleton_soldier',
        name: 'スケルトン兵',
        description: '朽ちた剣を持つ骸骨兵士。',
        spriteType: 'skeleton',
        spriteColor: '#e8e0d0',
        hp: 150,
        atk: 22,
        def: 8,
        exp: 65,
        gold: 40,
        dropRate: 0.35,
        dropItem: 'bone_shield',
        area: 'cave',
        rarity: 'uncommon'
    },
    dark_imp: {
        id: 'dark_imp',
        name: 'くらやみインプ',
        description: '闇の魔力を持つ小悪魔。',
        spriteType: 'bat',
        spriteColor: '#2a0a3a',
        hp: 110,
        atk: 25,
        def: 4,
        exp: 60,
        gold: 35,
        dropRate: 0.25,
        dropItem: 'dark_crystal',
        area: 'cave',
        rarity: 'rare'
    },
    
    // ==================== 砂漠エリア ====================
    sand_scorpion: {
        id: 'sand_scorpion',
        name: 'すなサソリ',
        description: '砂漠に潜む毒針を持つ大きなサソリ。',
        spriteType: 'goblin',
        spriteColor: '#c4a36f',
        hp: 200,
        atk: 32,
        def: 12,
        exp: 100,
        gold: 60,
        dropRate: 0.3,
        dropItem: 'scorpion_tail',
        area: 'desert',
        rarity: 'uncommon'
    },
    mummy_lord: {
        id: 'mummy_lord',
        name: 'マミーロード',
        description: '古代の王の呪われし亡霊。',
        spriteType: 'skeleton',
        spriteColor: '#d4b896',
        hp: 280,
        atk: 38,
        def: 15,
        exp: 140,
        gold: 85,
        dropRate: 0.35,
        dropItem: 'ancient_amulet',
        area: 'desert',
        rarity: 'rare'
    },
    
    // ==================== 雪原エリア ====================
    ice_wolf: {
        id: 'ice_wolf',
        name: 'こおりオオカミ',
        description: '氷の息を吐く雪原の狩人。',
        spriteType: 'goblin',
        spriteColor: '#b5d8e8',
        hp: 350,
        atk: 45,
        def: 18,
        exp: 180,
        gold: 110,
        dropRate: 0.3,
        dropItem: 'ice_crystal',
        area: 'snow',
        rarity: 'rare'
    },
    yeti: {
        id: 'yeti',
        name: 'ユキオトコ',
        description: '雪山に住む巨大な雪の獣人。',
        spriteType: 'goblin',
        spriteColor: '#e8f0f5',
        hp: 450,
        atk: 55,
        def: 22,
        exp: 240,
        gold: 150,
        dropRate: 0.4,
        dropItem: 'yeti_fur',
        area: 'snow',
        rarity: 'rare'
    },
    
    // ==================== 火山エリア ====================
    lava_slime: {
        id: 'lava_slime',
        name: 'ようがんスライム',
        description: 'マグマで生まれた灼熱のスライム。',
        spriteType: 'slime',
        spriteColor: '#ff4500',
        hp: 500,
        atk: 65,
        def: 25,
        exp: 300,
        gold: 180,
        dropRate: 0.35,
        dropItem: 'fire_essence',
        area: 'volcano',
        rarity: 'rare'
    },
    fire_demon: {
        id: 'fire_demon',
        name: 'ひのあくま',
        description: '火山に住む炎の悪魔。',
        spriteType: 'bat',
        spriteColor: '#d44a2a',
        hp: 600,
        atk: 78,
        def: 28,
        exp: 380,
        gold: 230,
        dropRate: 0.4,
        dropItem: 'demon_horn',
        area: 'volcano',
        rarity: 'epic'
    },
    
    // ==================== 天空エリア ====================
    sky_harpy: {
        id: 'sky_harpy',
        name: 'スカイハーピー',
        description: '天空を舞う美しくも危険な鳥人。',
        spriteType: 'bat',
        spriteColor: '#87ceeb',
        hp: 750,
        atk: 90,
        def: 32,
        exp: 480,
        gold: 290,
        dropRate: 0.4,
        dropItem: 'sky_feather',
        area: 'sky',
        rarity: 'epic'
    },
    cloud_giant: {
        id: 'cloud_giant',
        name: 'くもの巨人',
        description: '雲から生まれた巨大な精霊。',
        spriteType: 'goblin',
        spriteColor: '#f0f5fa',
        hp: 900,
        atk: 105,
        def: 38,
        exp: 580,
        gold: 360,
        dropRate: 0.45,
        dropItem: 'cloud_essence',
        area: 'sky',
        rarity: 'epic'
    },
    
    // ==================== 虚無エリア ====================
    void_wraith: {
        id: 'void_wraith',
        name: 'きょむのぼうれい',
        description: '虚無から生まれし亡霊。',
        spriteType: 'bat',
        spriteColor: '#3a1050',
        hp: 1200,
        atk: 135,
        def: 45,
        exp: 780,
        gold: 480,
        dropRate: 0.5,
        dropItem: 'void_shard',
        area: 'void',
        rarity: 'epic'
    },
    shadow_dragon: {
        id: 'shadow_dragon',
        name: 'シャドウドラゴン',
        description: '闇のドラゴン。圧倒的な力を持つ。',
        spriteType: 'dragon',
        spriteColor: '#2a0040',
        hp: 1800,
        atk: 165,
        def: 55,
        exp: 1200,
        gold: 750,
        dropRate: 0.55,
        dropItem: 'dragon_scale',
        area: 'void',
        rarity: 'legendary'
    },
    
    // ==================== ボス敵 ====================
    boss_goblin_king: {
        id: 'boss_goblin_king',
        name: 'ゴブリンキング',
        description: 'ゴブリンたちを率いる王。',
        spriteType: 'goblin',
        spriteColor: '#8a4a1a',
        hp: 300,
        atk: 35,
        def: 12,
        exp: 250,
        gold: 200,
        dropRate: 1.0,
        dropItem: 'king_crown',
        area: 'forest',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '森の支配者'
    },
    boss_lich: {
        id: 'boss_lich',
        name: 'リッチキング',
        description: '死霊術を操る不死の王。',
        spriteType: 'skeleton',
        spriteColor: '#a5a095',
        hp: 700,
        atk: 60,
        def: 20,
        exp: 550,
        gold: 450,
        dropRate: 1.0,
        dropItem: 'lich_staff',
        area: 'cave',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '不死の王'
    },
    boss_sand_pharaoh: {
        id: 'boss_sand_pharaoh',
        name: 'サンドファラオ',
        description: '砂漠の古代王。呪いの力を持つ。',
        spriteType: 'skeleton',
        spriteColor: '#daa520',
        hp: 1200,
        atk: 85,
        def: 28,
        exp: 850,
        gold: 700,
        dropRate: 1.0,
        dropItem: 'pharaoh_mask',
        area: 'desert',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '古の王'
    },
    boss_ice_queen: {
        id: 'boss_ice_queen',
        name: 'フロストクイーン',
        description: '永遠の氷に閉ざされた女王。',
        spriteType: 'goblin',
        spriteColor: '#c5e8f5',
        hp: 1800,
        atk: 110,
        def: 35,
        exp: 1200,
        gold: 1000,
        dropRate: 1.0,
        dropItem: 'frozen_crown',
        area: 'snow',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '氷の女王'
    },
    boss_volcano_titan: {
        id: 'boss_volcano_titan',
        name: 'ヴォルケーノタイタン',
        description: '火山そのものが具現化した巨人。',
        spriteType: 'dragon',
        spriteColor: '#d44a2a',
        hp: 2800,
        atk: 150,
        def: 48,
        exp: 1800,
        gold: 1500,
        dropRate: 1.0,
        dropItem: 'magma_heart',
        area: 'volcano',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '炎の巨神'
    },
    boss_sky_dragon: {
        id: 'boss_sky_dragon',
        name: 'スカイドラゴン',
        description: '天空を支配する神聖なる龍。',
        spriteType: 'dragon',
        spriteColor: '#7fb5ef',
        hp: 4000,
        atk: 190,
        def: 58,
        exp: 2500,
        gold: 2200,
        dropRate: 1.0,
        dropItem: 'sky_dragon_heart',
        area: 'sky',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '天空の龍神'
    },
    boss_void_emperor: {
        id: 'boss_void_emperor',
        name: 'ヴォイドエンペラー',
        description: '虚無を司る最後の皇帝。全ての終わり。',
        spriteType: 'dragon',
        spriteColor: '#1a0030',
        hp: 8000,
        atk: 280,
        def: 80,
        exp: 5000,
        gold: 5000,
        dropRate: 1.0,
        dropItem: 'void_crown',
        area: 'void',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '虚無の皇帝'
    },
    
    // ==================== 楽園（クリア後エリア） ====================
    paradise_fairy: {
        id: 'paradise_fairy',
        name: 'パラダイスフェアリー',
        description: '楽園に住む美しき妖精。',
        spriteType: 'bat',
        spriteColor: '#ffc0cb',
        hp: 3000,
        atk: 200,
        def: 65,
        exp: 2000,
        gold: 1800,
        dropRate: 0.5,
        dropItem: 'fairy_dust',
        area: 'paradise',
        rarity: 'legendary'
    },
    paradise_guardian: {
        id: 'paradise_guardian',
        name: 'パラダイスガーディアン',
        description: '楽園を守護する天の使者。',
        spriteType: 'dragon',
        spriteColor: '#ffe4b5',
        hp: 5000,
        atk: 260,
        def: 85,
        exp: 3500,
        gold: 3000,
        dropRate: 0.6,
        dropItem: 'divine_feather',
        area: 'paradise',
        rarity: 'legendary'
    },
    boss_god_of_poverty: {
        id: 'boss_god_of_poverty',
        name: '貧乏神',
        description: '一円少年に試練を与え続けた真の敵。',
        spriteType: 'dragon',
        spriteColor: '#2a2a4a',
        hp: 15000,
        atk: 380,
        def: 100,
        exp: 10000,
        gold: 1,
        dropRate: 1.0,
        dropItem: 'gods_blessing',
        area: 'paradise',
        rarity: 'boss',
        isBoss: true,
        bossTitle: '最後の試練'
    }
};

// 敵をIDで取得
function getEnemy(id) {
    return ENEMIES[id] ? {...ENEMIES[id]} : null;
}

// エリアの敵リストを取得
function getEnemiesByArea(area) {
    return Object.values(ENEMIES).filter(e => e.area === area && !e.isBoss);
}

// エリアのボスを取得
function getBossByArea(area) {
    return Object.values(ENEMIES).find(e => e.area === area && e.isBoss);
}

// ランダムに敵を選ぶ（レアリティ考慮）
function getRandomEnemyFromArea(area) {
    const enemies = getEnemiesByArea(area);
    if (enemies.length === 0) return null;
    
    // 出現率の重み付け
    const weights = {
        common: 50,
        uncommon: 30,
        rare: 15,
        epic: 4,
        legendary: 1
    };
    
    const weighted = [];
    enemies.forEach(e => {
        const w = weights[e.rarity] || 10;
        for (let i = 0; i < w; i++) weighted.push(e);
    });
    
    return {...weighted[Math.floor(Math.random() * weighted.length)]};
}

window.ENEMIES = ENEMIES;
window.getEnemy = getEnemy;
window.getEnemiesByArea = getEnemiesByArea;
window.getBossByArea = getBossByArea;
window.getRandomEnemyFromArea = getRandomEnemyFromArea;
