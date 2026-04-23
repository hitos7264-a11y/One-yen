/* ============================================================
   一円の奇跡 - player.js
   プレイヤー情報・ステータス管理
   ============================================================ */

const Player = {
    state: null,
    
    // プレイヤー初期化
    init(savedData = null) {
        if (savedData) {
            this.state = savedData;
        } else {
            this.state = this.createNew();
        }
    },
    
    createNew() {
        return {
            name: 'ペニー',
            level: 1,
            exp: 0,
            
            // ベースステータス
            baseHp: 100,
            baseMp: 20,
            baseAtk: 1,
            baseDef: 0,
            baseCrit: 5, // %
            
            // 現在値
            hp: 100,
            mp: 20,
            money: 1,
            totalMoneyEarned: 1,
            
            // 装備
            equipment: {
                weapon: 'bare_hands',
                armor: 'rag_cloth',
                accessory: 'lucky_coin'
            },
            
            // インベントリ {itemId: count}
            inventory: {
                bare_hands: 1,
                rag_cloth: 1,
                lucky_coin: 1
            },
            
            // ステージ進行
            currentStageIndex: 0, // STAGES配列のインデックス
            clearedStages: {}, // {stageId: {stars: 3}}
            
            // 戦闘統計
            stats: {
                enemiesDefeated: 0,
                bossesDefeated: 0,
                totalDamageDealt: 0,
                totalDamageTaken: 0,
                totalCrits: 0,
                totalGoldEarned: 1,
                totalExpEarned: 0,
                gachaPulls: 0,
                maxCombo: 0,
                stagesCleared: 0,
                deaths: 0,
                enemiesBydefined: {}, // 敵種別ごとのキル数
                itemsCollected: 0
            },
            
            // 図鑑
            codex: {
                enemies: {}, // {enemyId: true}
                items: {},
                skills: {}
            },
            
            // クエスト進行
            quests: {
                active: [], // クエストID配列
                completed: [], // クリア済みクエストID
                claimed: [] // 報酬受取済み
            },
            
            // スキル解放
            unlockedSkills: ['punch'],
            skillCooldowns: {}, // {skillId: 残りクールダウン時間}
            
            // プレイ時間（秒）
            playTime: 0,
            
            // 最終セーブ
            lastSave: Date.now()
        };
    },
    
    // 総攻撃力を計算
    getTotalAtk() {
        let total = this.state.baseAtk + (this.state.level - 1) * 2;
        const weapon = getItem(this.state.equipment.weapon);
        const armor = getItem(this.state.equipment.armor);
        const accessory = getItem(this.state.equipment.accessory);
        if (weapon && weapon.atk) total += weapon.atk;
        if (armor && armor.atk) total += armor.atk;
        if (accessory && accessory.atk) total += accessory.atk;
        return total;
    },
    
    getTotalDef() {
        let total = this.state.baseDef + Math.floor((this.state.level - 1) * 0.5);
        const weapon = getItem(this.state.equipment.weapon);
        const armor = getItem(this.state.equipment.armor);
        const accessory = getItem(this.state.equipment.accessory);
        if (weapon && weapon.def) total += weapon.def;
        if (armor && armor.def) total += armor.def;
        if (accessory && accessory.def) total += accessory.def;
        return total;
    },
    
    getMaxHp() {
        let total = this.state.baseHp + (this.state.level - 1) * 15;
        const weapon = getItem(this.state.equipment.weapon);
        const armor = getItem(this.state.equipment.armor);
        const accessory = getItem(this.state.equipment.accessory);
        if (weapon && weapon.hp) total += weapon.hp;
        if (armor && armor.hp) total += armor.hp;
        if (accessory && accessory.hp) total += accessory.hp;
        return total;
    },
    
    getMaxMp() {
        let total = this.state.baseMp + (this.state.level - 1) * 3;
        const weapon = getItem(this.state.equipment.weapon);
        const armor = getItem(this.state.equipment.armor);
        const accessory = getItem(this.state.equipment.accessory);
        if (weapon && weapon.mp) total += weapon.mp;
        if (armor && armor.mp) total += armor.mp;
        if (accessory && accessory.mp) total += accessory.mp;
        return total;
    },
    
    getCritRate() {
        let total = this.state.baseCrit;
        const weapon = getItem(this.state.equipment.weapon);
        const armor = getItem(this.state.equipment.armor);
        const accessory = getItem(this.state.equipment.accessory);
        if (weapon && weapon.crit) total += weapon.crit;
        if (armor && armor.crit) total += armor.crit;
        if (accessory && accessory.crit) total += accessory.crit;
        return Math.min(total, 80);
    },
    
    getExpToNext() {
        return Helpers.getExpForLevel(this.state.level);
    },
    
    // 経験値加算
    addExp(amount) {
        this.state.exp += amount;
        this.state.stats.totalExpEarned += amount;
        let leveledUp = false;
        while (this.state.exp >= this.getExpToNext()) {
            this.state.exp -= this.getExpToNext();
            this.state.level++;
            leveledUp = true;
            // HP/MP全回復
            this.state.hp = this.getMaxHp();
            this.state.mp = this.getMaxMp();
            // スキル解放チェック
            SKILLS.forEach(s => {
                if (s.unlockLevel <= this.state.level && !this.state.unlockedSkills.includes(s.id)) {
                    this.state.unlockedSkills.push(s.id);
                }
            });
        }
        return leveledUp;
    },
    
    // お金加算
    addMoney(amount) {
        this.state.money += amount;
        this.state.stats.totalGoldEarned += amount;
        this.state.totalMoneyEarned += amount;
    },
    
    // お金減算
    spendMoney(amount) {
        if (this.state.money < amount) return false;
        this.state.money -= amount;
        return true;
    },
    
    // アイテム追加
    addItem(itemId, count = 1) {
        const item = getItem(itemId);
        if (!item) return false;
        
        if (item.stackable) {
            this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + count;
        } else {
            // 非スタッカブル（装備等）は1個ずつ別で持つ
            this.state.inventory[itemId] = (this.state.inventory[itemId] || 0) + count;
        }
        
        // 図鑑登録
        this.state.codex.items[itemId] = true;
        this.state.stats.itemsCollected += count;
        return true;
    },
    
    // アイテム消費
    useItem(itemId) {
        const item = getItem(itemId);
        if (!item) return false;
        if (!this.state.inventory[itemId] || this.state.inventory[itemId] <= 0) return false;
        
        this.state.inventory[itemId]--;
        if (this.state.inventory[itemId] <= 0) {
            delete this.state.inventory[itemId];
        }
        
        // 効果適用
        if (item.effect === 'heal_hp') {
            this.state.hp = Math.min(this.getMaxHp(), this.state.hp + item.effectValue);
        } else if (item.effect === 'heal_mp') {
            this.state.mp = Math.min(this.getMaxMp(), this.state.mp + item.effectValue);
        }
        
        return true;
    },
    
    // 装備
    equip(itemId) {
        const item = getItem(itemId);
        if (!item) return false;
        if (!['weapon', 'armor', 'accessory'].includes(item.type)) return false;
        if (!this.state.inventory[itemId]) return false;
        
        this.state.equipment[item.type] = itemId;
        
        // HP/MPが最大値超えないよう調整
        this.state.hp = Math.min(this.state.hp, this.getMaxHp());
        this.state.mp = Math.min(this.state.mp, this.getMaxMp());
        return true;
    },
    
    // ダメージ処理
    takeDamage(amount) {
        const actual = Math.max(1, amount - this.getTotalDef());
        this.state.hp = Math.max(0, this.state.hp - actual);
        this.state.stats.totalDamageTaken += actual;
        return { damage: actual, dead: this.state.hp <= 0 };
    },
    
    // 回復
    heal(amount) {
        const before = this.state.hp;
        this.state.hp = Math.min(this.getMaxHp(), this.state.hp + amount);
        return this.state.hp - before;
    },
    
    healFull() {
        this.state.hp = this.getMaxHp();
        this.state.mp = this.getMaxMp();
    },
    
    // MP消費
    useMp(amount) {
        if (this.state.mp < amount) return false;
        this.state.mp -= amount;
        return true;
    },
    
    // 図鑑登録（敵）
    discoverEnemy(enemyId) {
        this.state.codex.enemies[enemyId] = true;
    },
    
    // 敵撃破記録
    recordKill(enemyId, isBoss = false) {
        this.state.stats.enemiesDefeated++;
        if (isBoss) this.state.stats.bossesDefeated++;
        this.state.stats.enemiesBydefined[enemyId] = (this.state.stats.enemiesBydefined[enemyId] || 0) + 1;
    },
    
    // ステージクリア記録
    clearStage(stageId, stars = 3) {
        const existing = this.state.clearedStages[stageId];
        if (!existing || existing.stars < stars) {
            this.state.clearedStages[stageId] = { stars: stars };
            if (!existing) this.state.stats.stagesCleared++;
        }
    },
    
    isStageCleared(stageId) {
        return !!this.state.clearedStages[stageId];
    }
};

window.Player = Player;
