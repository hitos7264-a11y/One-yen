/* ============================================================
   一円の奇跡 - gacha.js
   ガチャシステム
   ============================================================ */

const Gacha = {
    rates: {
        'SSR': 1,
        'SR': 9,
        'R': 30,
        'N': 60
    },
    singlePrice: 100,
    tenPrice: 900,
    
    init() {},
    
    pull(count = 1) {
        const price = count === 10 ? this.tenPrice : this.singlePrice * count;
        
        if (Player.state.money < price) {
            UI.toast('お金が足りません', 'error');
            AudioSystem.playSE('error');
            return;
        }
        
        Player.spendMoney(price);
        Player.state.stats.gachaPulls += count;
        
        const results = [];
        for (let i = 0; i < count; i++) {
            results.push(this.pullOne(count === 10 && i === 9)); // 10連最後はSR以上確定
        }
        
        // クエスト
        if (typeof QuestSystem !== 'undefined') {
            for (let i = 0; i < count; i++) QuestSystem.onGachaPulled();
        }
        
        this.playAnimation(results);
    },
    
    pullOne(guaranteedSR = false) {
        let rarity;
        if (guaranteedSR) {
            // SR以上確定
            const roll = Math.random() * 10;
            if (roll < 1) rarity = 'SSR';
            else rarity = 'SR';
        } else {
            const roll = Math.random() * 100;
            if (roll < 1) rarity = 'SSR';
            else if (roll < 10) rarity = 'SR';
            else if (roll < 40) rarity = 'R';
            else rarity = 'N';
        }
        
        // そのレアリティのアイテムからランダム選択
        const items = getGachaItems(rarity);
        if (items.length === 0) {
            // フォールバック
            return { item: getItem('potion_small'), rarity: 'N' };
        }
        const item = items[Math.floor(Math.random() * items.length)];
        
        // プレイヤーに追加
        Player.addItem(item.id);
        
        return { item, rarity };
    },
    
    playAnimation(results) {
        const overlay = document.getElementById('gacha-animation-overlay');
        const content = document.getElementById('gacha-animation-content');
        if (!overlay || !content) return;
        
        overlay.classList.add('active');
        
        // スピン演出
        content.innerHTML = `
            <div class="gacha-ball-spin"></div>
            <div style="color:white;font-size:14px;font-weight:700;letter-spacing:2px;">
                運命の輪が回る...
            </div>
        `;
        
        AudioSystem.playSE('gacha_low');
        
        setTimeout(() => {
            this.revealResults(results, 0);
        }, 1500);
    },
    
    revealResults(results, index) {
        const content = document.getElementById('gacha-animation-content');
        const overlay = document.getElementById('gacha-animation-overlay');
        if (!content) return;
        
        if (index >= results.length) {
            // すべて公開完了 → まとめて表示
            this.showSummary(results);
            return;
        }
        
        const result = results[index];
        const item = result.item;
        const rarity = result.rarity;
        const color = Helpers.getRarityColor(rarity);
        
        content.innerHTML = `
            <div class="gacha-reveal">
                <div class="gacha-result-rarity" style="color: ${color};">
                    ${'★'.repeat({N:1, R:2, SR:3, SSR:4, UR:5}[rarity])} ${rarity}
                </div>
                <div class="gacha-result-icon bg-rarity-${rarity.toLowerCase()}">
                    ${item.icon}
                </div>
                <div class="gacha-result-name" style="color: ${color};">
                    ${item.name}
                </div>
                <div style="color:white;font-size:11px;opacity:0.7;">
                    ${index + 1} / ${results.length}
                </div>
                <div class="gacha-tap-continue">タップして次へ</div>
            </div>
        `;
        
        if (rarity === 'SSR' || rarity === 'UR') {
            AudioSystem.playSE('gacha_high');
            AudioSystem.vibrate([100, 50, 100, 50, 200]);
            // SSR以上はパーティクル
            if (window.particleSystem) {
                const rect = document.querySelector('.gacha-result-icon').getBoundingClientRect();
                const battleArea = document.getElementById('battle-area');
                const battleRect = battleArea.getBoundingClientRect();
                // 演出用に一時的にparticle canvasをoverlayにも適用したいが簡素化
            }
        } else if (rarity === 'SR') {
            AudioSystem.playSE('gacha_high');
            AudioSystem.vibrate(100);
        } else {
            AudioSystem.playSE('equip');
        }
        
        // クリックで次へ
        const handler = () => {
            overlay.removeEventListener('click', handler);
            this.revealResults(results, index + 1);
        };
        setTimeout(() => overlay.addEventListener('click', handler), 600);
    },
    
    showSummary(results) {
        const content = document.getElementById('gacha-animation-content');
        const overlay = document.getElementById('gacha-animation-overlay');
        
        const sortedByRarity = [...results].sort((a, b) => {
            const order = { 'UR': 0, 'SSR': 1, 'SR': 2, 'R': 3, 'N': 4 };
            return order[a.rarity] - order[b.rarity];
        });
        
        content.innerHTML = `
            <div style="color: var(--color-primary); font-size: 22px; font-weight: 900; margin-bottom: 20px; text-shadow: 0 0 20px rgba(255,215,0,0.8);">
                結果発表！
            </div>
            <div style="display: grid; grid-template-columns: repeat(${results.length === 1 ? 1 : 5}, 1fr); gap: 6px; max-width: 300px; margin: 0 auto 20px;">
                ${sortedByRarity.map(r => {
                    const color = Helpers.getRarityColor(r.rarity);
                    return `
                        <div style="aspect-ratio:1;border-radius:8px;background:${color}40;border:2px solid ${color};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;">
                            <div style="font-size:24px;">${r.item.icon}</div>
                            <div style="font-size:8px;color:${color};font-weight:900;">${r.rarity}</div>
                        </div>
                    `;
                }).join('')}
            </div>
            <button class="stage-clear-btn" id="gacha-close-btn">閉じる</button>
        `;
        
        document.getElementById('gacha-close-btn').addEventListener('click', () => {
            overlay.classList.remove('active');
            content.innerHTML = '';
            HUD.update();
        });
    }
};

window.Gacha = Gacha;
