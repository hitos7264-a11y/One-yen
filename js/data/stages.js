/* ============================================================
   一円の奇跡 - stages.js
   ステージとエリアデータ
   ============================================================ */

const AREAS = {
    town: {
        id: 'town',
        name: '始まりの町',
        description: '一円少年の物語が始まる場所。',
        icon: '🏘️',
        bgColor: '#87ceeb',
        unlockRequirement: null
    },
    forest: {
        id: 'forest',
        name: 'みどりの森',
        description: 'ゴブリンが住む深い森。',
        icon: '🌲',
        bgColor: '#4a7c2e',
        unlockRequirement: { stagesCompleted: 3 }
    },
    cave: {
        id: 'cave',
        name: 'くらやみ洞窟',
        description: '魔物がはびこる暗い洞窟。',
        icon: '🕳️',
        bgColor: '#1a1a2e',
        unlockRequirement: { stagesCompleted: 8 }
    },
    desert: {
        id: 'desert',
        name: '灼熱の砂漠',
        description: '過酷な砂漠地帯。',
        icon: '🏜️',
        bgColor: '#d4a36f',
        unlockRequirement: { stagesCompleted: 13 }
    },
    snow: {
        id: 'snow',
        name: '凍てつく雪原',
        description: '氷の女王が支配する雪原。',
        icon: '❄️',
        bgColor: '#e8f0f5',
        unlockRequirement: { stagesCompleted: 18 }
    },
    volcano: {
        id: 'volcano',
        name: '紅蓮の火山',
        description: '燃え盛る火山地帯。',
        icon: '🌋',
        bgColor: '#d44a2a',
        unlockRequirement: { stagesCompleted: 23 }
    },
    sky: {
        id: 'sky',
        name: '天空の神殿',
        description: '神聖な天空の領域。',
        icon: '☁️',
        bgColor: '#87ceeb',
        unlockRequirement: { stagesCompleted: 28 }
    },
    void: {
        id: 'void',
        name: '虚無の深淵',
        description: '全てが消える最後の地。',
        icon: '🌑',
        bgColor: '#2d0050',
        unlockRequirement: { stagesCompleted: 33 }
    },
    paradise: {
        id: 'paradise',
        name: '楽園',
        description: '全ての試練を乗り越えた者だけが辿り着ける地。',
        icon: '🌈',
        bgColor: '#ffc0cb',
        unlockRequirement: { stagesCompleted: 38 }
    }
};

// 各エリア5ステージずつ（計45ステージ）
const STAGES = [];

const STAGE_CONFIG = {
    town: { 
        enemies: ['slime_green', 'slime_blue', 'wild_rabbit'], 
        boss: null, // 町にはボスはいない
        enemyCount: [5, 6, 7, 8, 10]
    },
    forest: { 
        enemies: ['goblin_scout', 'goblin_warrior', 'forest_wolf', 'poison_bat'], 
        boss: 'boss_goblin_king',
        enemyCount: [8, 10, 12, 15, 20]
    },
    cave: { 
        enemies: ['cave_spider', 'skeleton_soldier', 'dark_imp'], 
        boss: 'boss_lich',
        enemyCount: [10, 12, 15, 18, 25]
    },
    desert: { 
        enemies: ['sand_scorpion', 'mummy_lord'], 
        boss: 'boss_sand_pharaoh',
        enemyCount: [12, 15, 18, 22, 30]
    },
    snow: { 
        enemies: ['ice_wolf', 'yeti'], 
        boss: 'boss_ice_queen',
        enemyCount: [15, 18, 22, 28, 35]
    },
    volcano: { 
        enemies: ['lava_slime', 'fire_demon'], 
        boss: 'boss_volcano_titan',
        enemyCount: [18, 22, 28, 35, 45]
    },
    sky: { 
        enemies: ['sky_harpy', 'cloud_giant'], 
        boss: 'boss_sky_dragon',
        enemyCount: [22, 28, 35, 45, 55]
    },
    void: { 
        enemies: ['void_wraith', 'shadow_dragon'], 
        boss: 'boss_void_emperor',
        enemyCount: [28, 35, 45, 55, 70]
    },
    paradise: { 
        enemies: ['paradise_fairy', 'paradise_guardian'], 
        boss: 'boss_god_of_poverty',
        enemyCount: [35, 45, 55, 70, 100]
    }
};

// ステージ自動生成
let stageIndex = 1;
Object.keys(AREAS).forEach((areaId, areaIdx) => {
    const config = STAGE_CONFIG[areaId];
    const area = AREAS[areaId];
    
    for (let i = 0; i < 5; i++) {
        const isLastStage = i === 4;
        const isBossStage = isLastStage && config.boss;
        
        STAGES.push({
            id: `stage_${areaId}_${i + 1}`,
            stageNumber: `${areaIdx + 1}-${i + 1}`,
            globalNumber: stageIndex++,
            area: areaId,
            areaName: area.name,
            name: isBossStage ? `${area.name} - ボス戦` : `${area.name} ${i + 1}`,
            description: isBossStage ? 'このエリアの主が立ちはだかる！' : `${area.name}を進む`,
            enemies: config.enemies,
            boss: isBossStage ? config.boss : null,
            enemyCount: config.enemyCount[i],
            rewardGold: (areaIdx * 50 + i * 20 + 10) * (isBossStage ? 5 : 1),
            rewardExp: (areaIdx * 30 + i * 15 + 10) * (isBossStage ? 3 : 1),
            isBossStage: isBossStage
        });
    }
});

// ステージ取得
function getStage(id) {
    return STAGES.find(s => s.id === id);
}

function getStageByNumber(globalNumber) {
    return STAGES.find(s => s.globalNumber === globalNumber);
}

function getStagesByArea(areaId) {
    return STAGES.filter(s => s.area === areaId);
}

function getArea(id) {
    return AREAS[id];
}

window.AREAS = AREAS;
window.STAGES = STAGES;
window.getStage = getStage;
window.getStageByNumber = getStageByNumber;
window.getStagesByArea = getStagesByArea;
window.getArea = getArea;
