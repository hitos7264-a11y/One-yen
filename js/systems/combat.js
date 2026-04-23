/* ============================================================
   一円の奇跡 - combat.js
   戦闘システム（クリッカー＋RPG要素）
   ============================================================ */

const Combat = {
    currentEnemy: null,
    currentEnemyHp: 0,
    currentStage: null,
    enemiesDefeatedInStage: 0,
    combo: 0,
    comboTimer: null,
    lastTapTime: 0,
    isProcessing: false,
    
    init() {},
    
    // ステージ開始
    startStage(stage) {
        this.currentStage = stage;
        this.enemiesDefeatedInStage = 0;
        this.combo = 0;
        
        // エリア背景を設定
        const battleArea = document.getElementById('battle-area');
        if (battleArea) {
            Renderer.renderBackground(battleArea, stage.area);
        }
        
        // プレイヤー描画
        Player.healFull();
        this.renderPlayer();
        
        // UI更新
        HUD.update();
        HUD.updateStageInfo();
        
        // 最初の敵をスポーン
        this.spawnNextEnemy();
        
        // BGM
        if (stage.isBossStage) {
            AudioSystem.startBGM('boss');
        } else {
            AudioSystem.startBGM('battle');
        }
    },
    
    renderPlayer() {
        const container = document.getElementById('player-sprite');
        if (!container) return;
        const weapon = getItem(Player.state.equipment.weapon);
        let weaponType = null;
        if (weapon) {
            if (weapon.icon.includes('⚔') || weapon.icon.includes('🗡')) weaponType = 'sword';
            else if (weapon.icon.includes('🪄') || weapon.icon.includes('🔮')) weaponType = 'staff';
            else if (weapon.icon.includes('🏹')) weaponType = 'bow';
            else if (weapon.icon.includes('👊') || weapon.icon.includes('🪵')) weaponType = 'fist';
            else if (weapon.icon.includes('🔥') || weapon.icon.includes('❄')) weaponType = 'sword';
            else weaponType = 'sword';
        }
        Renderer.renderPlayer(container, { weaponType });
    },
    
    // 敵スポーン
    spawnNextEnemy() {
        // ステージの敵をすべて倒した？
        if (this.enemiesDefeatedInStage >= this.currentStage.enemyCount) {
            // ボスステージならボス出現
            if (this.currentStage.boss && !this.bossSpawned) {
                this.bossSpawned = true;
                this.spawnBoss();
                return;
            }
            // クリア
            this.onStageClear();
            return;
        }
        
        const enemyIdsInStage = this.currentStage.enemies;
        const enemyId = enemyIdsInStage[Math.floor(Math.random() * enemyIdsInStage.length)];
        this.setEnemy(getEnemy(enemyId));
    },
    
    spawnBoss() {
        const boss = getEnemy(this.currentStage.boss);
        if (!boss) {
            this.onStageClear();
            return;
        }
        
        // ボス警告演出
        this.showBossWarning(() => {
            this.setEnemy(boss, true);
            AudioSystem.startBGM('boss');
            AudioSystem.playSE('boss');
        });
    },
    
    showBossWarning(callback) {
        const warning = document.getElementById('boss-warning');
        if (!warning) { callback(); return; }
        
        // 拡張ボス登場演出（赤フラッシュ＋バイブレーション）
        const bossName = getEnemy(this.currentStage.boss)?.name;
        if (window.Effects) {
            Effects.bossAppear(bossName);
            Effects.shake('strong');
        } else {
            warning.classList.add('active');
        }
        AudioSystem.playSE('boss');
        AudioSystem.vibrate([200, 100, 200]);
        setTimeout(() => {
            warning.classList.remove('active');
            callback();
        }, 2200);
    },
    
    setEnemy(enemy, isBoss = false) {
        this.currentEnemy = enemy;
        this.currentEnemyHp = enemy.hp;
        this.currentEnemyMaxHp = enemy.hp;
        
        // 図鑑に登録
        Player.discoverEnemy(enemy.id);
        
        // DOM更新
        const container = document.getElementById('enemy-container');
        const spriteContainer = document.getElementById('enemy-sprite');
        const nameEl = document.getElementById('enemy-name');
        
        if (container) {
            container.classList.toggle('boss', isBoss || enemy.isBoss);
            container.style.display = 'block';
        }
        
        if (spriteContainer) {
            Renderer.renderEnemy(spriteContainer, enemy);
            spriteContainer.classList.remove('dying', 'hurting', 'appearing', 'boss-appearing');
            void spriteContainer.offsetWidth;
            spriteContainer.classList.add(isBoss || enemy.isBoss ? 'boss-appearing' : 'appearing');
        }
        
        if (nameEl) {
            nameEl.textContent = enemy.name;
        }
        
        this.updateEnemyHpBar();
        
        // クエスト進行チェック（遭遇）
        if (typeof QuestSystem !== 'undefined') {
            QuestSystem.onEnemyEncounter(enemy);
        }
    },
    
    updateEnemyHpBar() {
        const fill = document.getElementById('enemy-hp-fill');
        const text = document.getElementById('enemy-hp-text');
        if (fill) {
            const pct = Math.max(0, this.currentEnemyHp / this.currentEnemyMaxHp * 100);
            fill.style.width = pct + '%';
        }
        if (text) {
            text.textContent = `${Math.max(0, Math.ceil(this.currentEnemyHp))}/${this.currentEnemyMaxHp}`;
        }
    },
    
    // タップ攻撃
    tapAttack(x, y) {
        if (this.isProcessing || !this.currentEnemy || this.currentEnemyHp <= 0) return;
        
        const now = Date.now();
        const timeSinceLastTap = now - this.lastTapTime;
        this.lastTapTime = now;
        
        // コンボ
        if (timeSinceLastTap < 1500) {
            this.combo++;
            if (this.combo > Player.state.stats.maxCombo) {
                Player.state.stats.maxCombo = this.combo;
            }
        } else {
            this.combo = 1;
        }
        this.updateComboDisplay();
        
        // 次のコンボタイマーをセット
        if (this.comboTimer) clearTimeout(this.comboTimer);
        this.comboTimer = setTimeout(() => {
            this.combo = 0;
            this.updateComboDisplay();
        }, 1500);
        
        // ダメージ計算
        const baseAtk = Player.getTotalAtk();
        const comboBonus = Math.min(this.combo * 0.02, 1); // 最大2倍
        const critRate = Player.getCritRate();
        const isCrit = Math.random() * 100 < critRate;
        const critMult = isCrit ? 2 : 1;
        
        let damage = Math.max(1, Math.floor((baseAtk - this.currentEnemy.def * 0.5) * (1 + comboBonus) * critMult));
        damage += Math.floor(damage * (Math.random() * 0.2 - 0.1)); // ±10%ばらつき
        damage = Math.max(1, damage);
        
        this.dealDamage(damage, isCrit, x, y);
        
        if (isCrit) {
            Player.state.stats.totalCrits++;
        }
    },
    
    // スキル使用
    useSkill(skillIndex) {
        if (this.isProcessing || !this.currentEnemy || this.currentEnemyHp <= 0) return false;
        
        const skill = SKILLS[skillIndex];
        if (!skill) return false;
        if (!Player.state.unlockedSkills.includes(skill.id)) return false;
        
        // クールダウンチェック
        const cooldownEnd = Player.state.skillCooldowns[skill.id] || 0;
        if (Date.now() < cooldownEnd) return false;
        
        // MPチェック
        if (!Player.useMp(skill.mpCost)) {
            UI.toast('MPが足りない！', 'warning');
            AudioSystem.playSE('error');
            return false;
        }
        
        // クールダウン設定
        if (skill.cooldown > 0) {
            Player.state.skillCooldowns[skill.id] = Date.now() + skill.cooldown;
        }
        
        // ダメージ計算
        const baseAtk = Player.getTotalAtk();
        const damage = Math.floor(baseAtk * skill.damageMultiplier);
        
        AudioSystem.playSE('skill');
        
        // スキルエフェクト
        this.playSkillEffect(skill);
        
        setTimeout(() => {
            this.dealDamage(damage, false, null, null, true);
        }, 300);
        
        HUD.update();
        return true;
    },
    
    playSkillEffect(skill) {
        const enemyContainer = document.getElementById('enemy-container');
        if (!enemyContainer) return;
        const rect = enemyContainer.getBoundingClientRect();
        const battleArea = document.getElementById('battle-area');
        const battleRect = battleArea.getBoundingClientRect();
        const cx = rect.left + rect.width / 2 - battleRect.left;
        const cy = rect.top + rect.height / 2 - battleRect.top;
        
        // 高度なビジュアルエフェクト（画面フラッシュ、衝撃波、ヘイロー等）
        if (window.Effects) {
            Effects.castSkill(skill.id, enemyContainer);
            Effects.shake(skill.id === 'fire' || skill.id === 'holy' ? 'strong' : 'normal');
        }
        
        const particles = window.particleSystem;
        if (!particles) return;
        
        switch (skill.id) {
            case 'thunder':
                particles.lightning(cx, 0, cx, cy);
                setTimeout(() => particles.lightning(cx - 20, 0, cx, cy), 80);
                particles.explode(cx, cy, {count: 15, colors: ['#5dade2', '#ffffff', '#aee9ff'], speed: 6});
                break;
            case 'fire':
                for (let i = 0; i < 3; i++) {
                    setTimeout(() => {
                        particles.explode(cx, cy, {count: 20, colors: ['#ff4500', '#ff8c00', '#ffd700'], speed: 5, size: 6});
                    }, i * 100);
                }
                break;
            case 'ice':
                particles.explode(cx, cy, {count: 25, colors: ['#aee9ff', '#5dade2', '#ffffff'], speed: 4, size: 5});
                particles.sparkle(cx, cy, {count: 20, spread: 60, colors: ['#ffffff', '#aee9ff']});
                break;
            case 'holy':
                particles.sparkle(cx, cy, {count: 40, spread: 80, colors: ['#ffd700', '#ffffff', '#fffacd']});
                setTimeout(() => {
                    particles.explode(cx, cy, {count: 30, colors: ['#ffd700', '#ffffff'], speed: 8, size: 7});
                }, 200);
                break;
        }
    },
    
    dealDamage(damage, isCrit, x, y, isSkill = false) {
        if (!this.currentEnemy) return;
        
        this.currentEnemyHp -= damage;
        Player.state.stats.totalDamageDealt += damage;
        
        // プレイヤー攻撃モーション
        const playerSprite = document.getElementById('player-sprite');
        if (playerSprite && !isSkill) {
            playerSprite.classList.remove('attacking');
            void playerSprite.offsetWidth;
            playerSprite.classList.add('attacking');
            setTimeout(() => playerSprite.classList.remove('attacking'), 400);
        }
        
        // 敵ヒットアニメーション
        const enemySprite = document.getElementById('enemy-sprite');
        if (enemySprite) {
            enemySprite.classList.remove('hurting', 'hit-flash');
            void enemySprite.offsetWidth;
            enemySprite.classList.add('hurting', 'hit-flash');
            setTimeout(() => {
                enemySprite.classList.remove('hurting', 'hit-flash');
            }, 500);
        }
        
        // ダメージ数字表示
        const damageContainer = document.getElementById('damage-numbers');
        if (damageContainer) {
            Animator.damageNumber(damageContainer, Helpers.formatNumber(damage), { critical: isCrit });
        }
        
        // パーティクルエフェクト
        const enemyContainer = document.getElementById('enemy-container');
        if (enemyContainer && window.particleSystem) {
            const rect = enemyContainer.getBoundingClientRect();
            const battleArea = document.getElementById('battle-area');
            const battleRect = battleArea.getBoundingClientRect();
            const cx = rect.left + rect.width / 2 - battleRect.left;
            const cy = rect.top + rect.height / 2 - battleRect.top;
            
            if (isCrit) {
                window.particleSystem.explode(cx, cy, {count: 15, speed: 7});
                window.particleSystem.sparkle(cx, cy, {count: 10, spread: 60});
                Animator.criticalFlash();
                Animator.shakeScreen(document.getElementById('battle-area'), true);
                AudioSystem.playSE('critical');
                AudioSystem.vibrate(80);
            } else {
                window.particleSystem.hit(cx, cy);
                Animator.shakeScreen(document.getElementById('battle-area'), false);
                AudioSystem.playSE('attack');
                AudioSystem.vibrate(20);
            }
        }
        
        this.updateEnemyHpBar();
        HUD.update();
        
        // 敵撃破チェック
        if (this.currentEnemyHp <= 0) {
            this.onEnemyDefeated();
        } else {
            // 敵の反撃（低確率）
            if (Math.random() < 0.08 && !isSkill) {
                setTimeout(() => this.enemyAttack(), 400);
            }
        }
    },
    
    enemyAttack() {
        if (!this.currentEnemy || this.currentEnemyHp <= 0) return;
        
        const damage = this.currentEnemy.atk;
        const result = Player.takeDamage(damage);
        
        // プレイヤーダメージモーション
        const playerSprite = document.getElementById('player-sprite');
        if (playerSprite) {
            playerSprite.classList.add('hurting');
            setTimeout(() => playerSprite.classList.remove('hurting'), 500);
        }
        
        // ダメージ数字
        const playerContainer = document.getElementById('player-container');
        if (playerContainer && window.particleSystem) {
            const rect = playerContainer.getBoundingClientRect();
            const battleArea = document.getElementById('battle-area');
            const battleRect = battleArea.getBoundingClientRect();
            const cx = rect.left + rect.width / 2 - battleRect.left;
            const cy = rect.top + rect.height / 4 - battleRect.top;
            
            const dmgEl = document.createElement('div');
            dmgEl.className = 'damage-number';
            dmgEl.style.color = '#ff5050';
            dmgEl.style.left = cx + 'px';
            dmgEl.style.top = cy + 'px';
            dmgEl.textContent = '-' + Helpers.formatNumber(result.damage);
            document.getElementById('damage-numbers').appendChild(dmgEl);
            setTimeout(() => dmgEl.remove(), 1000);
        }
        
        Animator.shakeScreen(document.getElementById('battle-area'), false);
        AudioSystem.playSE('hit');
        AudioSystem.vibrate([30, 30, 60]);
        
        HUD.update();
        
        if (result.dead) {
            this.onPlayerDefeated();
        }
    },
    
    // 敵撃破
    onEnemyDefeated() {
        if (!this.currentEnemy) return;
        this.isProcessing = true;
        
        const enemy = this.currentEnemy;
        const isBoss = enemy.isBoss;
        
        // 撃破記録
        Player.recordKill(enemy.id, isBoss);
        this.enemiesDefeatedInStage++;
        
        // 敵死亡アニメーション
        const enemySprite = document.getElementById('enemy-sprite');
        if (enemySprite) {
            enemySprite.classList.remove('hurting', 'hit-flash');
            enemySprite.classList.add('dying');
        }
        
        // 経験値・金報酬
        const expGain = enemy.exp;
        const goldGain = enemy.gold;
        
        // エフェクト
        const enemyContainer = document.getElementById('enemy-container');
        if (enemyContainer && window.particleSystem) {
            const rect = enemyContainer.getBoundingClientRect();
            const battleArea = document.getElementById('battle-area');
            const battleRect = battleArea.getBoundingClientRect();
            const cx = rect.left + rect.width / 2 - battleRect.left;
            const cy = rect.top + rect.height / 2 - battleRect.top;
            
            window.particleSystem.explode(cx, cy, {
                count: isBoss ? 40 : 20,
                colors: ['#ffd700', '#ffffff', '#ff8c00'],
                speed: isBoss ? 10 : 6,
                size: 6
            });
            window.particleSystem.coinBurst(cx, cy, isBoss ? 15 : 6);
            
            // コインオーブ飛翔
            const coinEl = document.querySelector('.money-display');
            if (coinEl) {
                const coinRect = coinEl.getBoundingClientRect();
                const coinX = coinRect.left + coinRect.width / 2 - battleRect.left;
                const coinY = coinRect.top + coinRect.height / 2 - battleRect.top;
                for (let i = 0; i < Math.min(6, goldGain); i++) {
                    Animator.coinOrb(cx, cy, coinX, coinY, i * 80);
                }
            }
            
            // EXPオーブ
            const expEl = document.querySelector('.exp-bar-container');
            if (expEl) {
                const expRect = expEl.getBoundingClientRect();
                const expX = expRect.left + expRect.width / 2 - battleRect.left;
                const expY = expRect.top + expRect.height / 2 - battleRect.top;
                for (let i = 0; i < 4; i++) {
                    setTimeout(() => Animator.expOrb(cx + (Math.random() - 0.5) * 30, cy, expX, expY), i * 100);
                }
            }
        }
        
        AudioSystem.playSE(isBoss ? 'victory' : 'coin');
        if (isBoss) AudioSystem.vibrate([100, 50, 100, 50, 200]);
        
        // 拡張演出：画面揺れ＋コイン飛翔＋フラッシュ
        if (window.Effects) {
            const r = enemyContainer?.getBoundingClientRect();
            if (r) {
                const fx = r.left + r.width / 2;
                const fy = r.top + r.height / 2;
                Effects.coinBurst(fx, fy, isBoss ? 20 : 6);
                if (isBoss) {
                    Effects.flashScreen('#ffd700', 0.5, 500);
                    Effects.shake('strong');
                } else {
                    Effects.shake('normal');
                }
            }
        }
        
        setTimeout(() => {
            Player.addMoney(goldGain);
            const leveledUp = Player.addExp(expGain);
            
            // アイテムドロップ
            if (Math.random() < enemy.dropRate && enemy.dropItem) {
                Player.addItem(enemy.dropItem);
                const item = getItem(enemy.dropItem);
                if (item) {
                    UI.toast(`${item.icon} ${item.name} を入手！`, 'success');
                }
            }
            
            // クエスト進行
            if (typeof QuestSystem !== 'undefined') {
                QuestSystem.onEnemyKilled(enemy);
            }
            
            HUD.update();
            
            if (leveledUp) {
                UI.showLevelUp();
            }
            
            this.isProcessing = false;
            
            // 次の敵（or クリア）
            setTimeout(() => {
                if (enemySprite) enemySprite.classList.remove('dying');
                this.spawnNextEnemy();
            }, 600);
        }, 800);
    },
    
    // プレイヤー死亡
    onPlayerDefeated() {
        this.isProcessing = true;
        Player.state.stats.deaths++;
        AudioSystem.stopBGM();
        AudioSystem.playSE('gameover');
        AudioSystem.vibrate([300, 100, 300]);
        
        setTimeout(() => {
            UI.showGameOver();
        }, 500);
    },
    
    // ステージクリア
    onStageClear() {
        this.isProcessing = true;
        AudioSystem.stopBGM();
        AudioSystem.playSE('victory');
        AudioSystem.vibrate([100, 50, 100, 50, 200]);
        
        // 報酬計算
        const goldReward = this.currentStage.rewardGold;
        const expReward = this.currentStage.rewardExp;
        
        // 星評価（HPが多く残っていれば星3）
        const hpPct = Player.state.hp / Player.getMaxHp();
        let stars = 1;
        if (hpPct > 0.3) stars = 2;
        if (hpPct > 0.7) stars = 3;
        
        Player.clearStage(this.currentStage.id, stars);
        Player.addMoney(goldReward);
        const leveledUp = Player.addExp(expReward);
        
        // プレイヤー喜びモーション
        const playerSprite = document.getElementById('player-sprite');
        if (playerSprite) {
            playerSprite.classList.add('cheering');
        }
        
        // クエスト進行
        if (typeof QuestSystem !== 'undefined') {
            QuestSystem.onStageCleared(this.currentStage);
        }
        
        HUD.update();
        
        // クリア画面
        setTimeout(() => {
            UI.showStageClear({
                stars,
                gold: goldReward,
                exp: expReward,
                leveledUp
            });
        }, 800);
        
        this.bossSpawned = false;
    },
    
    updateComboDisplay() {
        const display = document.getElementById('combo-display');
        const numEl = document.getElementById('combo-number');
        if (!display || !numEl) return;
        
        if (this.combo >= 2) {
            display.classList.add('active');
            numEl.textContent = this.combo;
            numEl.classList.remove('pop');
            void numEl.offsetWidth;
            display.style.animation = 'none';
            void display.offsetWidth;
            display.style.animation = '';
        } else {
            display.classList.remove('active');
        }
    },
    
    // 次のステージへ
    nextStage() {
        const nextIdx = Player.state.currentStageIndex + 1;
        if (nextIdx >= STAGES.length) {
            // 全クリア！
            UI.showEnding();
            return;
        }
        Player.state.currentStageIndex = nextIdx;
        this.startStage(STAGES[nextIdx]);
    },
    
    // リトライ
    retry() {
        Player.healFull();
        HUD.update();
        this.bossSpawned = false;
        this.startStage(this.currentStage);
    },
    
    // 現在のステージを再開
    resume() {
        if (!this.currentStage) {
            this.startStage(STAGES[Player.state.currentStageIndex]);
        }
    }
};

window.Combat = Combat;
