/* ============================================================
   一円の奇跡 - shop.js
   ショップシステム
   ============================================================ */

const Shop = {
    currentTab: 'weapons',
    
    init() {},
    
    render() {
        document.getElementById('shop-money').textContent = Helpers.formatNumber(Player.state.money);
        this.renderTab();
    },
    
    setTab(tab) {
        this.currentTab = tab;
        document.querySelectorAll('.shop-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.shopTab === tab);
        });
        this.renderTab();
    },
    
    renderTab() {
        const content = document.getElementById('shop-content');
        if (!content) return;
        content.innerHTML = '';
        
        let items = [];
        switch (this.currentTab) {
            case 'weapons':
                items = getItemsByType('weapon').filter(i => i.price > 0);
                break;
            case 'armor':
                items = [...getItemsByType('armor'), ...getItemsByType('accessory')].filter(i => i.price > 0);
                break;
            case 'items':
                items = getItemsByType('consumable');
                break;
            case 'special':
                items = getItemsByType('material').filter(i => i.rarity === 'SSR' || i.rarity === 'UR');
                // 特殊アイテムは売らない
                items = [];
                // 特殊ショップ: ガチャチケット的なアイテム
                content.innerHTML = `
                    <div class="card">
                        <div style="font-weight:900;color:var(--color-primary);margin-bottom:8px;">✨ 特殊ショップ</div>
                        <div style="font-size:12px;color:var(--color-text-tertiary);line-height:1.7;">
                            特殊なアイテムはガチャで入手できます！<br>
                            メニュー画面から「運命のガチャ」を引いてみよう。
                        </div>
                    </div>
                    <div class="card">
                        <div style="font-weight:900;color:var(--color-primary);margin-bottom:8px;">💰 売却コーナー</div>
                        <div style="font-size:12px;color:var(--color-text-tertiary);margin-bottom:10px;">
                            持っているアイテムをお金に交換できます。
                        </div>
                        <button class="btn btn-secondary" id="open-sell-menu" style="width:100%">
                            <i class="fas fa-coins"></i> 売却メニューを開く
                        </button>
                    </div>
                `;
                document.getElementById('open-sell-menu')?.addEventListener('click', () => this.openSellMenu());
                return;
        }
        
        // レアリティ順にソート
        const rarityOrder = { 'N': 0, 'R': 1, 'SR': 2, 'SSR': 3, 'UR': 4 };
        items.sort((a, b) => {
            const ra = rarityOrder[a.rarity] ?? 99;
            const rb = rarityOrder[b.rarity] ?? 99;
            if (ra !== rb) return ra - rb;
            return a.price - b.price;
        });
        
        if (items.length === 0) {
            content.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon"><i class="fas fa-store"></i></div>
                    <div class="empty-state-text">商品がありません</div>
                </div>
            `;
            return;
        }
        
        items.forEach(item => {
            const owned = Player.state.inventory[item.id] || 0;
            const canAfford = Player.state.money >= item.price;
            const rarityColor = Helpers.getRarityColor(item.rarity);
            const isEquipment = ['weapon', 'armor', 'accessory'].includes(item.type);
            const alreadyOwnedEquipment = isEquipment && owned > 0;
            
            const card = document.createElement('div');
            card.className = 'item-card';
            card.style.borderColor = rarityColor + '80';
            
            const stats = this.getItemStatsHTML(item);
            
            card.innerHTML = `
                <div class="item-icon-box" style="background: ${rarityColor}40; border: 2px solid ${rarityColor}">
                    <span>${item.icon}</span>
                </div>
                <div class="item-info">
                    <div class="item-name" style="color: ${rarityColor}">${item.name}</div>
                    <div class="item-desc">${item.description}</div>
                    ${stats}
                    ${owned > 0 ? `<div style="font-size:10px;color:#2ecc71;margin-top:2px">所持: ${owned}</div>` : ''}
                </div>
                <div>
                    <button class="quest-claim-btn" style="white-space:nowrap;${!canAfford || alreadyOwnedEquipment ? 'opacity:0.4;pointer-events:none;background:#7f8c8d;color:white' : ''}">
                        <i class="fas fa-coins"></i> ¥${Helpers.formatNumber(item.price)}
                    </button>
                </div>
                <div class="item-rarity-badge" style="background: ${rarityColor}">${item.rarity}</div>
            `;
            
            const buyBtn = card.querySelector('button');
            buyBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.buy(item);
            });
            
            content.appendChild(card);
        });
    },
    
    buy(item) {
        if (Player.state.money < item.price) {
            UI.toast('お金が足りません', 'error');
            AudioSystem.playSE('error');
            return;
        }
        const isEquipment = ['weapon', 'armor', 'accessory'].includes(item.type);
        if (isEquipment && Player.state.inventory[item.id]) {
            UI.toast('既に所持しています', 'warning');
            return;
        }
        
        Player.spendMoney(item.price);
        Player.addItem(item.id);
        AudioSystem.playSE('coin');
        UI.toast(`${item.icon} ${item.name} を購入！`, 'success');
        this.render();
        HUD.update();
        
        // クエスト
        if (typeof QuestSystem !== 'undefined') {
            QuestSystem.onItemCollected(item);
        }
    },
    
    getItemStatsHTML(item) {
        const stats = [];
        if (item.atk) stats.push(`<span class="item-stat atk">ATK +${item.atk}</span>`);
        if (item.def) stats.push(`<span class="item-stat def">DEF +${item.def}</span>`);
        if (item.hp) stats.push(`<span class="item-stat hp">HP +${item.hp}</span>`);
        if (item.mp) stats.push(`<span class="item-stat mp">MP +${item.mp}</span>`);
        if (item.crit) stats.push(`<span class="item-stat crit">CRIT +${item.crit}%</span>`);
        if (item.effect === 'heal_hp') stats.push(`<span class="item-stat hp">HP回復 +${item.effectValue}</span>`);
        if (item.effect === 'heal_mp') stats.push(`<span class="item-stat mp">MP回復 +${item.effectValue}</span>`);
        if (stats.length === 0) return '';
        return `<div class="item-stats">${stats.join('')}</div>`;
    },
    
    openSellMenu() {
        const content = document.getElementById('shop-content');
        if (!content) return;
        content.innerHTML = `
            <button class="btn btn-ghost" id="back-to-special" style="margin-bottom:10px"><i class="fas fa-arrow-left"></i> 戻る</button>
        `;
        document.getElementById('back-to-special').addEventListener('click', () => this.renderTab());
        
        const sellables = [];
        for (const itemId in Player.state.inventory) {
            const item = getItem(itemId);
            if (item && item.saleable !== false && item.price > 0) {
                sellables.push({ item, count: Player.state.inventory[itemId] });
            }
        }
        
        if (sellables.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            empty.innerHTML = `
                <div class="empty-state-icon"><i class="fas fa-box-open"></i></div>
                <div class="empty-state-text">売れるアイテムがありません</div>
            `;
            content.appendChild(empty);
            return;
        }
        
        sellables.forEach(({ item, count }) => {
            const sellPrice = Math.floor(item.price * 0.5);
            const rarityColor = Helpers.getRarityColor(item.rarity);
            
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <div class="item-icon-box" style="background: ${rarityColor}40; border: 2px solid ${rarityColor}">
                    <span>${item.icon}</span>
                </div>
                <div class="item-info">
                    <div class="item-name" style="color: ${rarityColor}">${item.name} ${count > 1 ? `x${count}` : ''}</div>
                    <div class="item-desc">売価: ¥${Helpers.formatNumber(sellPrice)}</div>
                </div>
                <button class="quest-claim-btn" style="background:linear-gradient(135deg,#e74c3c,#c0392b);color:white;">
                    売る
                </button>
            `;
            
            card.querySelector('button').addEventListener('click', (e) => {
                e.stopPropagation();
                // 装備中は売れない
                if (['weapon', 'armor', 'accessory'].includes(item.type) && 
                    Player.state.equipment[item.type] === item.id) {
                    UI.toast('装備中のアイテムは売れません', 'warning');
                    return;
                }
                Player.state.inventory[item.id]--;
                if (Player.state.inventory[item.id] <= 0) delete Player.state.inventory[item.id];
                Player.addMoney(sellPrice);
                AudioSystem.playSE('coin');
                UI.toast(`${item.name}を売却！ +¥${sellPrice}`, 'success');
                HUD.update();
                this.openSellMenu();
                document.getElementById('shop-money').textContent = Helpers.formatNumber(Player.state.money);
            });
            
            content.appendChild(card);
        });
    }
};

window.Shop = Shop;
