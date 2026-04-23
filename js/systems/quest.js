/* ============================================================
   一円の奇跡 - quest.js
   クエストシステム
   ============================================================ */

const QuestSystem = {
    currentTab: 'main',
    progress: {}, // {questId: current_count}
    
    init() {
        // 保存された進行を読み込む
        if (Player.state.questProgress) {
            this.progress = Player.state.questProgress;
        } else {
            Player.state.questProgress = {};
            this.progress = Player.state.questProgress;
        }
    },
    
    // 敵撃破
    onEnemyKilled(enemy) {
        const allQuests = getAllQuests();
        allQuests.forEach(q => {
            if (Player.state.quests.claimed.includes(q.id)) return;
            const obj = q.objective;
            
            if (obj.type === 'kill' && obj.target === 'any') {
                this.addProgress(q.id, 1);
            } else if (obj.type === 'kill_type') {
                if (enemy.spriteType === obj.target) {
                    this.addProgress(q.id, 1);
                }
            } else if (obj.type === 'kill_boss' && enemy.id === obj.target) {
                this.addProgress(q.id, 1);
            }
        });
        
        // クリティカル・コンボ
        this.checkPassiveProgress();
    },
    
    onEnemyEncounter(enemy) {
        // 何か必要なら
    },
    
    onStageCleared(stage) {
        const allQuests = getAllQuests();
        allQuests.forEach(q => {
            if (Player.state.quests.claimed.includes(q.id)) return;
            const obj = q.objective;
            
            if (obj.type === 'clear_stage') {
                if (obj.area === 'any' || obj.area === stage.area) {
                    this.addProgress(q.id, 1);
                }
            } else if (obj.type === 'clear_all_stages') {
                this.addProgress(q.id, 1);
            }
        });
    },
    
    onItemCollected(item) {
        const allQuests = getAllQuests();
        allQuests.forEach(q => {
            if (Player.state.quests.claimed.includes(q.id)) return;
            const obj = q.objective;
            
            if (obj.type === 'collect_rarity') {
                const check = obj.target;
                let matches = false;
                if (check === 'R+') {
                    matches = ['R', 'SR', 'SSR', 'UR'].includes(item.rarity);
                } else {
                    matches = item.rarity === check;
                }
                if (matches) {
                    this.addProgress(q.id, 1);
                }
            }
        });
    },
    
    onGachaPulled() {
        const allQuests = getAllQuests();
        allQuests.forEach(q => {
            if (Player.state.quests.claimed.includes(q.id)) return;
            if (q.objective.type === 'gacha') {
                this.addProgress(q.id, 1);
            }
        });
    },
    
    // 所持金・レベル等のパッシブチェック
    checkPassiveProgress() {
        const allQuests = getAllQuests();
        allQuests.forEach(q => {
            if (Player.state.quests.claimed.includes(q.id)) return;
            const obj = q.objective;
            
            if (obj.type === 'money') {
                this.setProgress(q.id, Player.state.money);
            } else if (obj.type === 'level') {
                this.setProgress(q.id, Player.state.level);
            } else if (obj.type === 'total_gold') {
                this.setProgress(q.id, Player.state.stats.totalGoldEarned);
            } else if (obj.type === 'crit') {
                this.setProgress(q.id, Player.state.stats.totalCrits);
            } else if (obj.type === 'combo') {
                this.setProgress(q.id, Player.state.stats.maxCombo);
            }
        });
    },
    
    addProgress(questId, amount) {
        this.progress[questId] = (this.progress[questId] || 0) + amount;
        this.checkCompletion(questId);
    },
    
    setProgress(questId, value) {
        const cur = this.progress[questId] || 0;
        this.progress[questId] = Math.max(cur, value);
        this.checkCompletion(questId);
    },
    
    checkCompletion(questId) {
        const quest = getQuest(questId);
        if (!quest) return;
        const progress = this.progress[questId] || 0;
        if (progress >= quest.objective.count) {
            if (!Player.state.quests.completed.includes(questId)) {
                Player.state.quests.completed.push(questId);
                UI.toast(`クエスト達成！ ${quest.name}`, 'success');
                AudioSystem.playSE('coin');
                this.updateBadge();
            }
        }
    },
    
    claimReward(questId) {
        const quest = getQuest(questId);
        if (!quest) return false;
        if (!Player.state.quests.completed.includes(questId)) return false;
        if (Player.state.quests.claimed.includes(questId)) return false;
        
        // 報酬
        const rewards = quest.rewards;
        if (rewards.gold) Player.addMoney(rewards.gold);
        if (rewards.exp) {
            const leveledUp = Player.addExp(rewards.exp);
            if (leveledUp) setTimeout(() => UI.showLevelUp(), 500);
        }
        if (rewards.items) {
            rewards.items.forEach(i => {
                Player.addItem(i.id, i.count);
            });
        }
        
        Player.state.quests.claimed.push(questId);
        AudioSystem.playSE('levelup');
        
        let msg = `${quest.name} クリア！`;
        if (rewards.gold) msg += ` ¥${rewards.gold}`;
        if (rewards.exp) msg += ` EXP${rewards.exp}`;
        UI.toast(msg, 'success');
        
        HUD.update();
        this.updateBadge();
        this.render();
        return true;
    },
    
    setTab(tab) {
        this.currentTab = tab;
        document.querySelectorAll('.quest-tab').forEach(t => {
            t.classList.toggle('active', t.dataset.questTab === tab);
        });
        this.render();
    },
    
    render() {
        const content = document.getElementById('quest-content');
        if (!content) return;
        content.innerHTML = '';
        
        const quests = getQuestsByType(this.currentTab);
        
        // 達成状況順（達成済み→受取可能→未達成→報酬受取済み）
        const sorted = [...quests].sort((a, b) => {
            const aClaimable = Player.state.quests.completed.includes(a.id) && !Player.state.quests.claimed.includes(a.id);
            const bClaimable = Player.state.quests.completed.includes(b.id) && !Player.state.quests.claimed.includes(b.id);
            if (aClaimable !== bClaimable) return bClaimable - aClaimable;
            const aClaimed = Player.state.quests.claimed.includes(a.id);
            const bClaimed = Player.state.quests.claimed.includes(b.id);
            if (aClaimed !== bClaimed) return aClaimed - bClaimed;
            return 0;
        });
        
        if (sorted.length === 0) {
            content.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon"><i class="fas fa-scroll"></i></div>
                    <div class="empty-state-text">クエストがありません</div>
                </div>
            `;
            return;
        }
        
        // パッシブ進行チェック
        this.checkPassiveProgress();
        
        sorted.forEach(quest => {
            const progress = Math.min(this.progress[quest.id] || 0, quest.objective.count);
            const pct = Math.min(100, (progress / quest.objective.count) * 100);
            const isCompleted = Player.state.quests.completed.includes(quest.id);
            const isClaimed = Player.state.quests.claimed.includes(quest.id);
            const isClaimable = isCompleted && !isClaimed;
            
            const card = document.createElement('div');
            card.className = 'quest-card';
            if (isClaimed) card.classList.add('completed');
            if (isClaimable) card.classList.add('claimable');
            
            const rewardsHtml = [];
            if (quest.rewards.gold) rewardsHtml.push(`<span class="quest-reward-chip"><i class="fas fa-coins"></i> ${Helpers.formatNumber(quest.rewards.gold)}</span>`);
            if (quest.rewards.exp) rewardsHtml.push(`<span class="quest-reward-chip"><i class="fas fa-star"></i> ${Helpers.formatNumber(quest.rewards.exp)} EXP</span>`);
            if (quest.rewards.items) {
                quest.rewards.items.forEach(i => {
                    const item = getItem(i.id);
                    if (item) rewardsHtml.push(`<span class="quest-reward-chip">${item.icon} ${item.name} x${i.count}</span>`);
                });
            }
            
            card.innerHTML = `
                <div class="quest-card-header">
                    <div class="quest-icon"><i class="fas ${this.getQuestIcon(quest.type)}"></i></div>
                    <div class="quest-title">${quest.name}</div>
                </div>
                <div class="quest-desc">${quest.description}</div>
                <div class="quest-progress-container">
                    <div class="quest-progress-label">
                        <span>${isClaimed ? '受取済み ✓' : isClaimable ? '達成！報酬受け取り可能' : `進行中`}</span>
                        <span>${Helpers.formatNumber(progress)} / ${Helpers.formatNumber(quest.objective.count)}</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-bar-fill" style="width:${pct}%"></div>
                    </div>
                </div>
                <div class="quest-rewards">
                    ${rewardsHtml.join('')}
                    ${isClaimable ? '<button class="quest-claim-btn">受け取る</button>' : 
                      isClaimed ? '<span style="margin-left:auto;font-size:12px;color:#2ecc71;font-weight:900;">✓</span>' : ''}
                </div>
            `;
            
            if (isClaimable) {
                const btn = card.querySelector('.quest-claim-btn');
                btn.addEventListener('click', () => this.claimReward(quest.id));
            }
            
            content.appendChild(card);
        });
        
        // クエストカウント更新
        const total = quests.length;
        const done = quests.filter(q => Player.state.quests.claimed.includes(q.id)).length;
        const countEl = document.getElementById('quest-count');
        if (countEl) countEl.textContent = `${done} / ${total}`;
    },
    
    getQuestIcon(type) {
        return {
            main: 'fa-star',
            side: 'fa-map-marker-alt',
            daily: 'fa-calendar-day',
            achievement: 'fa-trophy'
        }[type] || 'fa-scroll';
    },
    
    updateBadge() {
        const badge = document.getElementById('quest-badge');
        if (!badge) return;
        const claimableCount = Player.state.quests.completed.filter(
            q => !Player.state.quests.claimed.includes(q)
        ).length;
        if (claimableCount > 0) {
            badge.textContent = claimableCount;
            badge.classList.add('active');
        } else {
            badge.classList.remove('active');
        }
    }
};

window.QuestSystem = QuestSystem;
