/* ============================================================
   一円の奇跡 - inventory.js
   インベントリ管理
   ============================================================ */

const Inventory = {
    currentFilter: 'all',
    
    init() {},
    
    render() {
        this.updateEquipmentSlots();
        this.updatePreviewStats();
        this.renderInventoryGrid();
    },
    
    updateEquipmentSlots() {
        const weapon = getItem(Player.state.equipment.weapon);
        const armor = getItem(Player.state.equipment.armor);
        const accessory = getItem(Player.state.equipment.accessory);
        
        const weaponEl = document.getElementById('eq-weapon');
        const armorEl = document.getElementById('eq-armor');
        const accessoryEl = document.getElementById('eq-accessory');
        
        if (weaponEl) weaponEl.textContent = weapon ? weapon.name : 'なし';
        if (armorEl) armorEl.textContent = armor ? armor.name : 'なし';
        if (accessoryEl) accessoryEl.textContent = accessory ? accessory.name : 'なし';
    },
    
    updatePreviewStats() {
        document.getElementById('stat-atk').textContent = Player.getTotalAtk();
        document.getElementById('stat-def').textContent = Player.getTotalDef();
        document.getElementById('stat-maxhp').textContent = Player.getMaxHp();
        document.getElementById('stat-maxmp').textContent = Player.getMaxMp();
        document.getElementById('stat-crit').textContent = Player.getCritRate() + '%';
        
        // プレイヤー立ち絵
        const previewCharEl = document.getElementById('preview-character');
        if (previewCharEl) {
            const weapon = getItem(Player.state.equipment.weapon);
            let weaponType = 'sword';
            if (weapon && weapon.icon.includes('🪄')) weaponType = 'staff';
            if (weapon && weapon.icon.includes('👊')) weaponType = 'fist';
            Renderer.renderPlayer(previewCharEl, { weaponType });
        }
    },
    
    renderInventoryGrid() {
        const grid = document.getElementById('inventory-grid');
        if (!grid) return;
        grid.innerHTML = '';
        
        // アイテム一覧取得
        const items = [];
        for (const itemId in Player.state.inventory) {
            const count = Player.state.inventory[itemId];
            if (count > 0) {
                const item = getItem(itemId);
                if (item) items.push({ item, count });
            }
        }
        
        // フィルタリング
        let filtered = items;
        if (this.currentFilter !== 'all') {
            filtered = items.filter(x => x.item.type === this.currentFilter);
        }
        
        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1">
                    <div class="empty-state-icon"><i class="fas fa-box-open"></i></div>
                    <div class="empty-state-text">アイテムがありません</div>
                </div>
            `;
            return;
        }
        
        // ソート（レアリティ高い順、タイプ別）
        const rarityOrder = { 'UR': 0, 'SSR': 1, 'SR': 2, 'R': 3, 'N': 4 };
        filtered.sort((a, b) => {
            const ra = rarityOrder[a.item.rarity] ?? 99;
            const rb = rarityOrder[b.item.rarity] ?? 99;
            if (ra !== rb) return ra - rb;
            return a.item.name.localeCompare(b.item.name);
        });
        
        filtered.forEach(({ item, count }) => {
            const isEquipped = ['weapon', 'armor', 'accessory'].includes(item.type) 
                && Player.state.equipment[item.type] === item.id;
            
            const card = document.createElement('div');
            card.className = 'item-card owned';
            if (isEquipped) card.classList.add('equipped');
            
            const rarityColor = Helpers.getRarityColor(item.rarity);
            card.style.borderColor = rarityColor;
            
            const stats = this.getItemStatsHTML(item);
            const isEquippable = ['weapon', 'armor', 'accessory'].includes(item.type);
            const isConsumable = item.type === 'consumable';
            
            card.innerHTML = `
                <div class="item-icon-box" style="background: ${rarityColor}40; border: 2px solid ${rarityColor}">
                    <span>${item.icon}</span>
                </div>
                <div class="item-info">
                    <div class="item-name" style="color: ${rarityColor}">
                        ${item.name} ${count > 1 ? `<span style="color:#fff;font-size:11px">x${count}</span>` : ''}
                    </div>
                    <div class="item-desc">${item.description}</div>
                    ${stats}
                </div>
                <div class="item-rarity-badge" style="background: ${rarityColor}">${item.rarity}</div>
            `;
            
            card.addEventListener('click', () => {
                if (isEquipped) {
                    UI.toast('既に装備中です', 'info');
                } else if (isEquippable) {
                    Player.equip(item.id);
                    AudioSystem.playSE('equip');
                    this.render();
                    UI.toast(`${item.name}を装備しました`, 'success');
                } else if (isConsumable) {
                    this.useConsumable(item);
                }
            });
            
            grid.appendChild(card);
        });
    },
    
    useConsumable(item) {
        // 戦闘中のみ
        if (item.effect === 'heal_hp' && Player.state.hp >= Player.getMaxHp()) {
            UI.toast('HPは最大です', 'warning');
            return;
        }
        if (item.effect === 'heal_mp' && Player.state.mp >= Player.getMaxMp()) {
            UI.toast('MPは最大です', 'warning');
            return;
        }
        if (Player.useItem(item.id)) {
            AudioSystem.playSE('heal');
            UI.toast(`${item.name}を使用！`, 'success');
            this.render();
            HUD.update();
        }
    },
    
    getItemStatsHTML(item) {
        const stats = [];
        if (item.atk) stats.push(`<span class="item-stat atk">ATK +${item.atk}</span>`);
        if (item.def) stats.push(`<span class="item-stat def">DEF +${item.def}</span>`);
        if (item.hp) stats.push(`<span class="item-stat hp">HP +${item.hp}</span>`);
        if (item.mp) stats.push(`<span class="item-stat mp">MP +${item.mp}</span>`);
        if (item.crit) stats.push(`<span class="item-stat crit">CRIT +${item.crit}%</span>`);
        if (stats.length === 0) return '';
        return `<div class="item-stats">${stats.join('')}</div>`;
    },
    
    setFilter(filter) {
        this.currentFilter = filter;
        document.querySelectorAll('.inv-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.invTab === filter);
        });
        this.renderInventoryGrid();
    }
};

window.Inventory = Inventory;
