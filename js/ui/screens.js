/* ============================================================
   一円の奇跡 - screens.js
   画面遷移管理
   ============================================================ */

const Screens = {
    current: 'splash',
    history: ['splash'],
    
    // 全画面
    all: [
        'splash-screen',
        'title-screen',
        'opening-screen',
        'main-screen',
        'shop-screen',
        'quest-screen',
        'inventory-screen',
        'menu-screen',
        'gacha-screen',
        'stage-select-screen',
        'codex-screen',
        'stats-screen',
        'settings-screen',
        'credits-screen'
    ],
    
    show(screenName) {
        // screenNameは 'title' や 'main' など（-screen付けない形式も受容）
        const id = screenName.endsWith('-screen') ? screenName : screenName + '-screen';
        const target = document.getElementById(id);
        if (!target) {
            console.warn(`Screen not found: ${id}`);
            return;
        }
        
        // 全ての画面を非アクティブに
        this.all.forEach(s => {
            const el = document.getElementById(s);
            if (el && el !== target) {
                el.classList.remove('active');
            }
        });
        
        // 表示
        target.classList.add('active');
        
        // 履歴管理
        const currentKey = id.replace('-screen', '');
        if (this.current !== currentKey) {
            this.history.push(this.current);
            if (this.history.length > 10) this.history.shift();
            this.current = currentKey;
        }
        
        // 画面固有の初期化処理
        this.onShow(currentKey);
    },
    
    onShow(screenName) {
        switch (screenName) {
            case 'main':
                HUD.update();
                Combat.resume();
                break;
            case 'shop':
                Shop.render();
                break;
            case 'quest':
                QuestSystem.render();
                break;
            case 'inventory':
                Inventory.render();
                break;
            case 'stage-select':
                this.renderStageSelect();
                break;
            case 'codex':
                this.renderCodex();
                break;
            case 'stats':
                this.renderStats();
                break;
            case 'gacha':
                // 何もしない
                break;
        }
    },
    
    back() {
        if (this.history.length > 0) {
            const prev = this.history.pop();
            const id = prev.endsWith('-screen') ? prev : prev + '-screen';
            const target = document.getElementById(id);
            if (target) {
                this.all.forEach(s => {
                    const el = document.getElementById(s);
                    if (el) el.classList.remove('active');
                });
                target.classList.add('active');
                this.current = prev;
                this.onShow(prev);
            }
        }
    },
    
    // ステージ選択画面
    renderStageSelect() {
        const container = document.getElementById('stage-map');
        if (!container) return;
        container.innerHTML = '';
        
        Object.keys(AREAS).forEach((areaId, areaIdx) => {
            const area = AREAS[areaId];
            const stages = getStagesByArea(areaId);
            
            // エリア解放判定
            let areaLocked = false;
            if (area.unlockRequirement) {
                const req = area.unlockRequirement;
                if (req.stagesCompleted && Player.state.stats.stagesCleared < req.stagesCompleted) {
                    areaLocked = true;
                }
            }
            
            const block = document.createElement('div');
            block.className = 'stage-area-block';
            if (areaLocked) block.classList.add('locked');
            
            const clearedInArea = stages.filter(s => Player.state.clearedStages[s.id]).length;
            
            block.innerHTML = `
                <div class="stage-area-header">
                    <div class="stage-area-name">${area.icon} ${area.name}</div>
                    <div class="stage-area-progress">${clearedInArea} / ${stages.length} クリア</div>
                </div>
                ${areaLocked ? `<div style="text-align:center;color:rgba(255,255,255,0.5);font-size:12px;padding:20px;"><i class="fas fa-lock"></i> ${area.unlockRequirement.stagesCompleted}ステージクリアで解放</div>` : `
                <div class="stage-list" id="stage-list-${areaId}"></div>
                `}
            `;
            container.appendChild(block);
            
            if (!areaLocked) {
                const stageList = block.querySelector(`#stage-list-${areaId}`);
                stages.forEach((stage, idx) => {
                    const cleared = Player.state.clearedStages[stage.id];
                    const isCurrent = Player.state.currentStageIndex === stage.globalNumber - 1;
                    
                    // ステージ解放判定（前のステージクリア済み）
                    let locked = false;
                    if (idx > 0) {
                        const prevStage = stages[idx - 1];
                        if (!Player.state.clearedStages[prevStage.id] && !isCurrent) {
                            locked = true;
                        }
                    }
                    
                    const node = document.createElement('div');
                    node.className = 'stage-node';
                    if (cleared) node.classList.add('cleared');
                    if (isCurrent) node.classList.add('current');
                    if (locked) node.classList.add('locked');
                    
                    const stars = cleared ? cleared.stars : 0;
                    
                    node.innerHTML = `
                        ${locked ? '<div class="stage-node-lock"><i class="fas fa-lock"></i></div>' : ''}
                        <div class="stage-node-number">${idx + 1}</div>
                        <div class="stage-node-stars">
                            ${[1, 2, 3].map(s => `<i class="fas fa-star" style="opacity:${stars >= s ? 1 : 0.3}"></i>`).join('')}
                        </div>
                        ${stage.isBossStage ? '<div style="position:absolute;top:-6px;left:-6px;font-size:10px;">👑</div>' : ''}
                    `;
                    
                    if (!locked) {
                        node.addEventListener('click', () => {
                            Player.state.currentStageIndex = stage.globalNumber - 1;
                            Combat.startStage(stage);
                            Screens.show('main');
                            HUD.updateNav('battle');
                            AudioSystem.playSE('button');
                        });
                    }
                    
                    stageList.appendChild(node);
                });
            }
        });
    },
    
    // 図鑑画面
    renderCodex() {
        this.codexTab = this.codexTab || 'enemies';
        const content = document.getElementById('codex-content');
        if (!content) return;
        content.innerHTML = '';
        
        if (this.codexTab === 'enemies') {
            Object.values(ENEMIES).forEach(enemy => {
                const discovered = Player.state.codex.enemies[enemy.id];
                const entry = document.createElement('div');
                entry.className = 'codex-entry ' + (discovered ? 'discovered' : 'undiscovered');
                entry.innerHTML = `
                    <div class="codex-entry-icon">
                        ${discovered ? this.getEnemyIcon(enemy) : '❓'}
                    </div>
                    <div class="codex-entry-name">${discovered ? enemy.name : ''}</div>
                `;
                if (discovered) {
                    entry.addEventListener('click', () => this.showCodexDetail(enemy, 'enemy'));
                }
                content.appendChild(entry);
            });
        } else if (this.codexTab === 'items') {
            Object.values(ITEMS).forEach(item => {
                const discovered = Player.state.codex.items[item.id];
                const entry = document.createElement('div');
                entry.className = 'codex-entry ' + (discovered ? 'discovered' : 'undiscovered');
                entry.innerHTML = `
                    <div class="codex-entry-icon">${discovered ? item.icon : '❓'}</div>
                    <div class="codex-entry-name">${discovered ? item.name : ''}</div>
                `;
                if (discovered) {
                    entry.addEventListener('click', () => this.showCodexDetail(item, 'item'));
                }
                content.appendChild(entry);
            });
        } else if (this.codexTab === 'skills') {
            SKILLS.forEach(skill => {
                const unlocked = Player.state.unlockedSkills.includes(skill.id);
                const entry = document.createElement('div');
                entry.className = 'codex-entry ' + (unlocked ? 'discovered' : 'undiscovered');
                entry.innerHTML = `
                    <div class="codex-entry-icon"><i class="fas ${skill.icon}"></i></div>
                    <div class="codex-entry-name">${unlocked ? skill.name : '?????'}</div>
                `;
                content.appendChild(entry);
            });
        }
    },
    
    getEnemyIcon(enemy) {
        const icons = {
            slime: '🟢', goblin: '👹', bat: '🦇', skeleton: '💀', dragon: '🐲'
        };
        return icons[enemy.spriteType] || '👾';
    },
    
    showCodexDetail(entry, type) {
        const modal = document.getElementById('modal-overlay');
        const content = document.getElementById('modal-content');
        if (!modal || !content) return;
        
        if (type === 'enemy') {
            content.innerHTML = `
                <div class="modal-title">${entry.name}</div>
                <div style="text-align:center;font-size:64px;margin:20px 0;">${this.getEnemyIcon(entry)}</div>
                <div class="modal-body">${entry.description}</div>
                <div style="background:rgba(0,0,0,0.3);border-radius:12px;padding:12px;margin-bottom:20px;">
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;">
                        <div>HP: <strong style="color:#e74c3c">${Helpers.formatNumber(entry.hp)}</strong></div>
                        <div>ATK: <strong style="color:#f39c12">${entry.atk}</strong></div>
                        <div>DEF: <strong style="color:#3498db">${entry.def}</strong></div>
                        <div>EXP: <strong style="color:#2ecc71">${entry.exp}</strong></div>
                    </div>
                </div>
                <div class="modal-buttons">
                    <button class="btn btn-primary" id="close-modal">閉じる</button>
                </div>
            `;
        } else {
            const color = Helpers.getRarityColor(entry.rarity);
            content.innerHTML = `
                <div class="modal-title" style="color:${color}">${entry.name}</div>
                <div style="text-align:center;font-size:64px;margin:20px 0;">${entry.icon}</div>
                <div class="modal-body">${entry.description}</div>
                <div style="text-align:center;margin-bottom:20px;">
                    <span style="background:${color};color:white;padding:4px 12px;border-radius:10px;font-weight:900;">${entry.rarity}</span>
                </div>
                <div class="modal-buttons">
                    <button class="btn btn-primary" id="close-modal">閉じる</button>
                </div>
            `;
        }
        
        modal.classList.add('active');
        document.getElementById('close-modal').addEventListener('click', () => {
            modal.classList.remove('active');
        });
    },
    
    setCodexTab(tab) {
        this.codexTab = tab;
        document.querySelectorAll('.codex-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.codexTab === tab);
        });
        this.renderCodex();
    },
    
    // 戦績画面
    renderStats() {
        const content = document.getElementById('stats-content');
        if (!content) return;
        const s = Player.state.stats;
        
        content.innerHTML = `
            <div class="stats-summary">
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-skull"></i></div>
                    <div class="stat-card-value">${Helpers.formatNumber(s.enemiesDefeated)}</div>
                    <div class="stat-card-label">討伐数</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-crown"></i></div>
                    <div class="stat-card-value">${Helpers.formatNumber(s.bossesDefeated)}</div>
                    <div class="stat-card-label">ボス撃破</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-bolt"></i></div>
                    <div class="stat-card-value">${Helpers.formatNumber(s.totalDamageDealt)}</div>
                    <div class="stat-card-label">与ダメ総計</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-heart-broken"></i></div>
                    <div class="stat-card-value">${Helpers.formatNumber(s.totalDamageTaken)}</div>
                    <div class="stat-card-label">被ダメ総計</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-star"></i></div>
                    <div class="stat-card-value">${Helpers.formatNumber(s.totalCrits)}</div>
                    <div class="stat-card-label">クリ回数</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-fire"></i></div>
                    <div class="stat-card-value">${Helpers.formatNumber(s.maxCombo)}</div>
                    <div class="stat-card-label">最大コンボ</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-coins"></i></div>
                    <div class="stat-card-value">${Helpers.formatShort(s.totalGoldEarned)}</div>
                    <div class="stat-card-label">稼いだ金額</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-flag-checkered"></i></div>
                    <div class="stat-card-value">${s.stagesCleared}</div>
                    <div class="stat-card-label">ステージクリア</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-dice"></i></div>
                    <div class="stat-card-value">${s.gachaPulls}</div>
                    <div class="stat-card-label">ガチャ回数</div>
                </div>
                <div class="stat-card">
                    <div class="stat-card-icon"><i class="fas fa-skull-crossbones"></i></div>
                    <div class="stat-card-value">${s.deaths}</div>
                    <div class="stat-card-label">敗北回数</div>
                </div>
            </div>
            <div style="padding:20px;background:var(--gradient-panel);border-radius:16px;margin-top:20px;text-align:center;">
                <div style="font-size:18px;color:var(--color-primary);font-weight:900;margin-bottom:12px;">
                    🏆 冒険の軌跡
                </div>
                <div style="color:var(--color-text-secondary);line-height:1.7;font-size:13px;">
                    一円少年ペニーが<br>
                    どれだけ冒険を続けてきたか、<br>
                    その証がここに刻まれている。
                </div>
            </div>
        `;
    }
};

window.Screens = Screens;
