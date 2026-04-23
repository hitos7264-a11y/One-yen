/* ============================================================
   一円の奇跡 - quests.js
   クエスト・実績データ
   ============================================================ */

const QUESTS = {
    main: [
        {
            id: 'main_01',
            name: '冒険の始まり',
            description: 'スライムを5体倒そう',
            type: 'main',
            objective: { type: 'kill', target: 'any', count: 5 },
            rewards: { gold: 50, exp: 30 }
        },
        {
            id: 'main_02',
            name: '森へ向かおう',
            description: '始まりの町のステージを3つクリア',
            type: 'main',
            objective: { type: 'clear_stage', area: 'town', count: 3 },
            rewards: { gold: 100, exp: 50, items: [{id: 'potion_small', count: 3}] }
        },
        {
            id: 'main_03',
            name: '森の支配者',
            description: 'ゴブリンキングを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_goblin_king', count: 1 },
            rewards: { gold: 500, exp: 200, items: [{id: 'bronze_sword', count: 1}] }
        },
        {
            id: 'main_04',
            name: '深淵へ',
            description: '暗闇洞窟を探索しよう',
            type: 'main',
            objective: { type: 'clear_stage', area: 'cave', count: 5 },
            rewards: { gold: 1000, exp: 500, items: [{id: 'iron_sword', count: 1}] }
        },
        {
            id: 'main_05',
            name: '不死の王',
            description: 'リッチキングを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_lich', count: 1 },
            rewards: { gold: 2000, exp: 1000 }
        },
        {
            id: 'main_06',
            name: '古代の王',
            description: 'サンドファラオを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_sand_pharaoh', count: 1 },
            rewards: { gold: 5000, exp: 2500 }
        },
        {
            id: 'main_07',
            name: '氷の女王',
            description: 'フロストクイーンを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_ice_queen', count: 1 },
            rewards: { gold: 10000, exp: 5000 }
        },
        {
            id: 'main_08',
            name: '炎の巨神',
            description: 'ヴォルケーノタイタンを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_volcano_titan', count: 1 },
            rewards: { gold: 20000, exp: 10000 }
        },
        {
            id: 'main_09',
            name: '天空の龍神',
            description: 'スカイドラゴンを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_sky_dragon', count: 1 },
            rewards: { gold: 40000, exp: 20000 }
        },
        {
            id: 'main_10',
            name: '虚無の皇帝',
            description: 'ヴォイドエンペラーを倒そう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_void_emperor', count: 1 },
            rewards: { gold: 100000, exp: 50000 }
        },
        {
            id: 'main_11',
            name: '最後の試練',
            description: '貧乏神を倒し、真の幸福を手に入れよう',
            type: 'main',
            objective: { type: 'kill_boss', target: 'boss_god_of_poverty', count: 1 },
            rewards: { gold: 999999, exp: 999999 }
        }
    ],
    side: [
        {
            id: 'side_01',
            name: 'スライム図鑑',
            description: 'スライム系の敵を20体倒す',
            type: 'side',
            objective: { type: 'kill_type', target: 'slime', count: 20 },
            rewards: { gold: 200, exp: 100 }
        },
        {
            id: 'side_02',
            name: '装備コレクター',
            description: 'Rランク以上の装備を3つ集める',
            type: 'side',
            objective: { type: 'collect_rarity', target: 'R+', count: 3 },
            rewards: { gold: 500, exp: 200 }
        },
        {
            id: 'side_03',
            name: '一攫千金',
            description: '所持金を1000円以上にする',
            type: 'side',
            objective: { type: 'money', count: 1000 },
            rewards: { gold: 300, exp: 150, items: [{id: 'lucky_coin', count: 1}] }
        },
        {
            id: 'side_04',
            name: 'レベルアップ！',
            description: 'レベル10に到達',
            type: 'side',
            objective: { type: 'level', count: 10 },
            rewards: { gold: 1000, exp: 500 }
        },
        {
            id: 'side_05',
            name: '熟練の戦士',
            description: 'レベル25に到達',
            type: 'side',
            objective: { type: 'level', count: 25 },
            rewards: { gold: 5000, exp: 2000 }
        },
        {
            id: 'side_06',
            name: '大富豪の道',
            description: '累計10万円を稼ぐ',
            type: 'side',
            objective: { type: 'total_gold', count: 100000 },
            rewards: { gold: 10000, exp: 5000 }
        },
        {
            id: 'side_07',
            name: 'クリティカルマスター',
            description: 'クリティカルヒットを100回出す',
            type: 'side',
            objective: { type: 'crit', count: 100 },
            rewards: { gold: 3000, exp: 1500, items: [{id: 'critical_ring', count: 1}] }
        },
        {
            id: 'side_08',
            name: '連続攻撃',
            description: '最大50コンボを達成',
            type: 'side',
            objective: { type: 'combo', count: 50 },
            rewards: { gold: 2000, exp: 1000 }
        }
    ],
    daily: [
        {
            id: 'daily_01',
            name: '今日も冒険',
            description: '敵を20体倒す',
            type: 'daily',
            objective: { type: 'kill', target: 'any', count: 20 },
            rewards: { gold: 500, exp: 200 }
        },
        {
            id: 'daily_02',
            name: 'ステージクリア',
            description: 'ステージを3つクリア',
            type: 'daily',
            objective: { type: 'clear_stage', area: 'any', count: 3 },
            rewards: { gold: 800, exp: 400 }
        },
        {
            id: 'daily_03',
            name: 'ガチャを引く',
            description: 'ガチャを1回引く',
            type: 'daily',
            objective: { type: 'gacha', count: 1 },
            rewards: { gold: 300, exp: 100 }
        }
    ],
    achievements: [
        {
            id: 'ach_first_kill',
            name: 'はじめての勝利',
            description: '敵を初めて倒す',
            type: 'achievement',
            objective: { type: 'kill', target: 'any', count: 1 },
            rewards: { gold: 10, exp: 5 }
        },
        {
            id: 'ach_100_kills',
            name: '100体の魔物',
            description: '累計100体の敵を倒す',
            type: 'achievement',
            objective: { type: 'kill', target: 'any', count: 100 },
            rewards: { gold: 2000, exp: 500 }
        },
        {
            id: 'ach_1000_kills',
            name: '千の戦士',
            description: '累計1000体の敵を倒す',
            type: 'achievement',
            objective: { type: 'kill', target: 'any', count: 1000 },
            rewards: { gold: 20000, exp: 5000 }
        },
        {
            id: 'ach_millionaire',
            name: '億万長者',
            description: '所持金100万円に到達',
            type: 'achievement',
            objective: { type: 'money', count: 1000000 },
            rewards: { gold: 100000, exp: 50000 }
        },
        {
            id: 'ach_ssr_collector',
            name: 'SSRコレクター',
            description: 'SSR装備を3つ集める',
            type: 'achievement',
            objective: { type: 'collect_rarity', target: 'SSR', count: 3 },
            rewards: { gold: 50000, exp: 20000 }
        },
        {
            id: 'ach_max_level',
            name: '究極の戦士',
            description: 'レベル50に到達',
            type: 'achievement',
            objective: { type: 'level', count: 50 },
            rewards: { gold: 100000, exp: 99999 }
        },
        {
            id: 'ach_all_clear',
            name: '世界救済',
            description: '全ステージクリア',
            type: 'achievement',
            objective: { type: 'clear_all_stages', count: 45 },
            rewards: { gold: 500000, exp: 200000 }
        }
    ]
};

function getAllQuests() {
    return [
        ...QUESTS.main,
        ...QUESTS.side,
        ...QUESTS.daily,
        ...QUESTS.achievements
    ];
}

function getQuestsByType(type) {
    return QUESTS[type] || [];
}

function getQuest(id) {
    const all = getAllQuests();
    return all.find(q => q.id === id);
}

window.QUESTS = QUESTS;
window.getAllQuests = getAllQuests;
window.getQuestsByType = getQuestsByType;
window.getQuest = getQuest;
