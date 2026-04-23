/* ============================================================
   一円の奇跡 - hud.js
   ヘッドアップディスプレイ（ゲーム内UI）
   ============================================================ */

const HUD = {
    lastMoney: 0,
    lastHp: 0,
    lastMp: 0,
    lastExp: 0,
    lastLevel: 0,
    
    init() {
        this.update();
    },
    
    update() {
        if (!Player.state) return;
        
        // レベル
        const levelEl = document.getElementById('player-level-badge');
        if (levelEl) levelEl.textContent = 'Lv.' + Player.state.level;
        
        // プレイヤー名
        const nameEl = document.getElementById('player-name');
        if (nameEl) nameEl.textContent = Player.state.name;
        
        // お金（カウントアップアニメ）
        const moneyEl = document.getElementById('money-amount');
        if (moneyEl) {
            if (this.lastMoney !== Player.state.money) {
                Animator.countUp(moneyEl, this.lastMoney, Player.state.money, 500, v => Helpers.formatNumber(v));
                this.lastMoney = Player.state.money;
            }
        }
        
        // ショップ画面のお金
        const shopMoneyEl = document.getElementById('shop-money');
        if (shopMoneyEl) shopMoneyEl.textContent = Helpers.formatNumber(Player.state.money);
        
        // HP
        const maxHp = Player.getMaxHp();
        const hpFill = document.getElementById('hp-bar-fill');
        const hpText = document.getElementById('hp-bar-text');
        const hpBar = document.querySelector('.hp-bar');
        if (hpFill) {
            const pct = (Player.state.hp / maxHp) * 100;
            hpFill.style.width = pct + '%';
            if (hpBar) hpBar.classList.toggle('critical', pct < 25);
        }
        if (hpText) hpText.textContent = `${Math.ceil(Player.state.hp)} / ${maxHp}`;
        
        // MP
        const maxMp = Player.getMaxMp();
        const mpFill = document.getElementById('mp-bar-fill');
        const mpText = document.getElementById('mp-bar-text');
        if (mpFill) mpFill.style.width = (Player.state.mp / maxMp) * 100 + '%';
        if (mpText) mpText.textContent = `${Math.ceil(Player.state.mp)} / ${maxMp}`;
        
        // EXP
        const expToNext = Player.getExpToNext();
        const expFill = document.getElementById('exp-bar-fill');
        const expText = document.getElementById('exp-text');
        if (expFill) expFill.style.width = (Player.state.exp / expToNext) * 100 + '%';
        if (expText) expText.textContent = `${Helpers.formatNumber(Player.state.exp)} / ${Helpers.formatNumber(expToNext)}`;
        
        // スキルバー
        this.updateSkillBar();
    },
    
    updateSkillBar() {
        document.querySelectorAll('.skill-slot').forEach((el, idx) => {
            const skill = SKILLS[idx];
            if (!skill) return;
            const unlocked = Player.state.unlockedSkills.includes(skill.id);
            el.classList.toggle('locked', !unlocked);
            
            // クールダウン
            const cooldownEnd = Player.state.skillCooldowns[skill.id] || 0;
            const remaining = cooldownEnd - Date.now();
            const cooldownEl = el.querySelector('.skill-cooldown');
            if (remaining > 0) {
                el.classList.add('on-cooldown');
                if (cooldownEl) cooldownEl.textContent = Math.ceil(remaining / 1000);
            } else {
                el.classList.remove('on-cooldown');
                if (cooldownEl) cooldownEl.textContent = '';
            }
        });
    },
    
    updateStageInfo() {
        if (!Combat.currentStage) return;
        const stage = Combat.currentStage;
        document.getElementById('stage-area').textContent = stage.areaName;
        document.getElementById('stage-number').textContent = `ステージ ${stage.stageNumber}`;
        document.getElementById('enemies-defeated').textContent = Combat.enemiesDefeatedInStage;
        document.getElementById('enemies-required').textContent = stage.enemyCount + (stage.boss ? ' + Boss' : '');
    },
    
    updateNav(activeTab) {
        document.querySelectorAll('.nav-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.tab === activeTab);
        });
    }
};

// スキルクールダウン更新ループ
setInterval(() => {
    if (Player.state && Screens.current === 'main') {
        HUD.updateSkillBar();
    }
}, 500);

window.HUD = HUD;
