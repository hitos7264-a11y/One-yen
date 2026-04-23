/* ============================================================
   一円の奇跡 - effects.js
   UIエフェクト（トースト、レベルアップ演出等）
   ============================================================ */

const UI = {
    // トースト通知
    toast(message, type = 'info', duration = 2500) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-times-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        toast.innerHTML = `
            <div class="toast-icon"><i class="fas ${icons[type]}"></i></div>
            <div class="toast-message">${message}</div>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('leaving');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },
    
    // レベルアップ演出
    showLevelUp() {
        const overlay = document.getElementById('levelup-overlay');
        const levelEl = document.getElementById('levelup-level-num');
        const statsEl = document.getElementById('levelup-stats');
        
        if (!overlay || !levelEl) return;
        
        levelEl.textContent = Player.state.level;
        
        // ステータスアップ表示
        if (statsEl) {
            statsEl.innerHTML = `
                <div class="levelup-stat-row">
                    <span><i class="fas fa-heart" style="color:#e74c3c"></i> 最大HP</span>
                    <span class="levelup-stat-up">+15</span>
                </div>
                <div class="levelup-stat-row">
                    <span><i class="fas fa-star" style="color:#3498db"></i> 最大MP</span>
                    <span class="levelup-stat-up">+3</span>
                </div>
                <div class="levelup-stat-row">
                    <span><i class="fas fa-fist-raised" style="color:#ff6b5c"></i> 攻撃力</span>
                    <span class="levelup-stat-up">+2</span>
                </div>
                <div class="levelup-stat-row">
                    <span><i class="fas fa-shield" style="color:#5dade2"></i> 防御力</span>
                    <span class="levelup-stat-up">+0.5</span>
                </div>
            `;
        }
        
        overlay.classList.add('active');
        AudioSystem.playSE('levelup');
        AudioSystem.vibrate([100, 50, 100, 50, 200]);
        
        // 新しいスキル解放通知
        const newSkill = SKILLS.find(s => 
            s.unlockLevel === Player.state.level && 
            Player.state.unlockedSkills.includes(s.id)
        );
        if (newSkill) {
            setTimeout(() => {
                UI.toast(`新スキル「${newSkill.name}」解放！`, 'success', 3500);
            }, 500);
        }
        
        // タップで閉じる
        const close = () => {
            overlay.classList.remove('active');
            overlay.removeEventListener('click', close);
        };
        setTimeout(() => overlay.addEventListener('click', close), 1200);
    },
    
    // ステージクリア演出
    showStageClear(data) {
        const overlay = document.getElementById('stage-clear-overlay');
        const rewardsEl = document.getElementById('stage-clear-rewards');
        
        if (!overlay) return;
        
        // 星
        const stars = overlay.querySelectorAll('.clear-star');
        stars.forEach((star, idx) => {
            star.classList.remove('earned');
            if (idx < data.stars) {
                setTimeout(() => star.classList.add('earned'), 300 + idx * 300);
            }
        });
        
        if (rewardsEl) {
            rewardsEl.innerHTML = `
                <div class="reward-row">
                    <span>クリアランク</span>
                    <span class="reward-value">${'★'.repeat(data.stars)}${'☆'.repeat(3-data.stars)}</span>
                </div>
                <div class="reward-row">
                    <span><i class="fas fa-coins" style="color:#ffd700"></i> 獲得ゴールド</span>
                    <span class="reward-value">+¥${Helpers.formatNumber(data.gold)}</span>
                </div>
                <div class="reward-row">
                    <span><i class="fas fa-star" style="color:#2ecc71"></i> 獲得EXP</span>
                    <span class="reward-value">+${Helpers.formatNumber(data.exp)}</span>
                </div>
            `;
        }
        
        overlay.classList.add('active');
        
        const nextBtn = document.getElementById('stage-clear-btn');
        if (nextBtn) {
            const clickHandler = () => {
                nextBtn.removeEventListener('click', clickHandler);
                overlay.classList.remove('active');
                // 次のステージへ
                Combat.nextStage();
                if (data.leveledUp) UI.showLevelUp();
            };
            nextBtn.addEventListener('click', clickHandler);
        }
    },
    
    // ゲームオーバー
    showGameOver() {
        const overlay = document.getElementById('gameover-overlay');
        if (!overlay) return;
        overlay.classList.add('active');
        
        const retryBtn = document.getElementById('gameover-retry');
        const returnBtn = document.getElementById('gameover-return');
        
        if (retryBtn) {
            retryBtn.onclick = () => {
                overlay.classList.remove('active');
                Combat.retry();
            };
        }
        if (returnBtn) {
            returnBtn.onclick = () => {
                overlay.classList.remove('active');
                Player.healFull();
                HUD.update();
                Screens.show('title');
                AudioSystem.stopBGM();
                AudioSystem.startBGM('town');
            };
        }
    },
    
    // エンディング表示
    showEnding() {
        Modals.alert(
            '🌟 エンディング 🌟',
            `おめでとうございます！<br><br>ペニーは全ての試練を乗り越え、<br>真の幸福を手に入れました。<br><br>たった一円から始まった冒険は、<br>最高の宝物となりました。<br><br>プレイしてくれて、<br>本当にありがとう！`,
            () => {
                Screens.show('credits');
            }
        );
        AudioSystem.startBGM('ending');
    }
};

window.UI = UI;
