/* ============================================================
   一円の奇跡 - skills.js
   スキルデータ
   ============================================================ */

const SKILLS = [
    {
        id: 'punch',
        name: 'パンチ',
        description: '基本的な攻撃。通常の攻撃。',
        icon: 'fa-fist-raised',
        type: 'normal',
        mpCost: 0,
        cooldown: 0,
        damageMultiplier: 1.0,
        unlockLevel: 1,
        element: 'physical',
        effectColor: '#ffffff'
    },
    {
        id: 'thunder',
        name: '電撃',
        description: '雷の力で敵を打つ。1.8倍ダメージ。',
        icon: 'fa-bolt',
        type: 'magic',
        mpCost: 5,
        cooldown: 3000,
        damageMultiplier: 1.8,
        unlockLevel: 5,
        element: 'lightning',
        effectColor: '#3498db'
    },
    {
        id: 'fire',
        name: '炎',
        description: '炎で敵を焼き尽くす。2.5倍ダメージ。',
        icon: 'fa-fire',
        type: 'magic',
        mpCost: 10,
        cooldown: 5000,
        damageMultiplier: 2.5,
        unlockLevel: 10,
        element: 'fire',
        effectColor: '#e74c3c'
    },
    {
        id: 'ice',
        name: '氷結',
        description: '氷で敵を凍らせる。3倍ダメージ。',
        icon: 'fa-snowflake',
        type: 'magic',
        mpCost: 15,
        cooldown: 7000,
        damageMultiplier: 3.0,
        unlockLevel: 15,
        element: 'ice',
        effectColor: '#5dade2'
    },
    {
        id: 'holy',
        name: '聖光',
        description: '聖なる光。5倍ダメージ。',
        icon: 'fa-sun',
        type: 'magic',
        mpCost: 25,
        cooldown: 10000,
        damageMultiplier: 5.0,
        unlockLevel: 25,
        element: 'holy',
        effectColor: '#f1c40f'
    }
];

function getSkill(id) {
    return SKILLS.find(s => s.id === id);
}

function getSkillByIndex(idx) {
    return SKILLS[idx];
}

window.SKILLS = SKILLS;
window.getSkill = getSkill;
window.getSkillByIndex = getSkillByIndex;
