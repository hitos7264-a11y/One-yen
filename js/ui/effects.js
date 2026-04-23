/* ============================================================
   一円の奇跡 - effects.js
   高度なビジュアルエフェクト集
   （スキル演出、画面遷移、ダメージ表示強化等）
   ============================================================ */

const Effects = {
    // ============================================================
    // スキル発動エフェクト
    // ============================================================
    castSkill(skillId, targetEl) {
        const rect = targetEl ? targetEl.getBoundingClientRect() : null;
        const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

        switch (skillId) {
            case 'punch':      this.effectPunch(cx, cy);    break;
            case 'thunder':    this.effectThunder(cx, cy);  break;
            case 'fire':       this.effectFire(cx, cy);     break;
            case 'ice':        this.effectIce(cx, cy);      break;
            case 'holy':       this.effectHoly(cx, cy);     break;
            default:           this.effectGeneric(cx, cy);  break;
        }
    },

    // 📣 パンチエフェクト
    effectPunch(x, y) {
        this.spawnShockwave(x, y, '#ffcc33', 160);
        if (window.Particles) {
            Particles.emit('hit', x, y, 14);
        }
        AudioSystem?.vibrate?.(30);
    },

    // ⚡ 電撃エフェクト
    effectThunder(x, y) {
        const bolt = document.createElement('div');
        bolt.className = 'fx-thunder-bolt';
        bolt.style.left = x + 'px';
        bolt.style.top = '0px';
        bolt.style.height = y + 'px';
        document.body.appendChild(bolt);
        setTimeout(() => bolt.remove(), 600);

        this.flashScreen('#a0d8ff', 0.35, 180);
        if (window.Particles) {
            Particles.emit('lightning', x, y, 20);
        }
        AudioSystem?.vibrate?.([20, 40, 20]);
    },

    // 🔥 炎エフェクト
    effectFire(x, y) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.spawnShockwave(
                    x + (Math.random() - 0.5) * 60,
                    y + (Math.random() - 0.5) * 60,
                    '#ff5522',
                    120
                );
            }, i * 50);
        }
        if (window.Particles) {
            Particles.emit('explosion', x, y, 28);
        }
        this.flashScreen('#ff6b3c', 0.3, 250);
        AudioSystem?.vibrate?.([50, 30, 50, 30, 80]);
    },

    // ❄️ 氷結エフェクト
    effectIce(x, y) {
        const crystal = document.createElement('div');
        crystal.className = 'fx-ice-crystal';
        crystal.style.left = x + 'px';
        crystal.style.top = y + 'px';
        crystal.innerHTML = `
            <svg viewBox="0 0 100 100" width="120" height="120">
                <polygon points="50,5 60,40 95,50 60,60 50,95 40,60 5,50 40,40"
                         fill="rgba(150,220,255,0.8)" stroke="#ffffff" stroke-width="2"/>
            </svg>
        `;
        document.body.appendChild(crystal);
        setTimeout(() => crystal.remove(), 900);

        this.flashScreen('#b8e8ff', 0.4, 300);
        if (window.Particles) {
            Particles.emit('sparkle', x, y, 20);
        }
        AudioSystem?.vibrate?.(80);
    },

    // ✨ 聖光エフェクト
    effectHoly(x, y) {
        const halo = document.createElement('div');
        halo.className = 'fx-holy-halo';
        halo.style.left = x + 'px';
        halo.style.top = y + 'px';
        document.body.appendChild(halo);
        setTimeout(() => halo.remove(), 1100);

        this.flashScreen('#fff8c9', 0.5, 400);
        if (window.Particles) {
            Particles.emit('magic', x, y, 30);
            Particles.emit('sparkle', x, y, 15);
        }
        AudioSystem?.vibrate?.([100, 60, 100]);
    },

    // 汎用スキルエフェクト
    effectGeneric(x, y) {
        this.spawnShockwave(x, y, '#ffffff', 140);
        if (window.Particles) {
            Particles.emit('magic', x, y, 16);
        }
    },

    // ============================================================
    // 共通パーツ
    // ============================================================

    // 衝撃波（リング）
    spawnShockwave(x, y, color = '#ffffff', size = 120) {
        const wave = document.createElement('div');
        wave.className = 'fx-shockwave';
        wave.style.left = x + 'px';
        wave.style.top = y + 'px';
        wave.style.borderColor = color;
        wave.style.setProperty('--fx-size', size + 'px');
        document.body.appendChild(wave);
        setTimeout(() => wave.remove(), 600);
    },

    // 画面フラッシュ
    flashScreen(color = '#ffffff', opacity = 0.4, duration = 200) {
        let flash = document.getElementById('fx-screen-flash');
        if (!flash) {
            flash = document.createElement('div');
            flash.id = 'fx-screen-flash';
            document.body.appendChild(flash);
        }
        flash.style.background = color;
        flash.style.opacity = opacity;
        flash.style.pointerEvents = 'none';
        clearTimeout(flash._timer);
        flash._timer = setTimeout(() => {
            flash.style.transition = `opacity ${duration}ms ease-out`;
            flash.style.opacity = 0;
        }, 20);
    },

    // ============================================================
    // 画面遷移トランジション
    // ============================================================
    screenTransition(callback, variant = 'fade') {
        const cover = document.createElement('div');
        cover.className = `fx-transition fx-transition-${variant}`;
        document.body.appendChild(cover);

        // フェードイン完了後にコールバック実行
        requestAnimationFrame(() => {
            cover.classList.add('active');
            setTimeout(() => {
                if (typeof callback === 'function') callback();
                // フェードアウト
                setTimeout(() => {
                    cover.classList.add('out');
                    setTimeout(() => cover.remove(), 400);
                }, 50);
            }, 350);
        });
    },

    // ============================================================
    // ダメージ数字（強化版）
    // ============================================================
    showDamage(x, y, amount, options = {}) {
        const container = document.getElementById('damage-numbers');
        if (!container) return;

        const num = document.createElement('div');
        num.className = 'damage-popup';
        if (options.critical) num.classList.add('damage-critical');
        if (options.heal)     num.classList.add('damage-heal');
        if (options.miss)     num.classList.add('damage-miss');

        // ランダムずらし
        const offsetX = (Math.random() - 0.5) * 40;
        num.style.left = (x + offsetX) + 'px';
        num.style.top = y + 'px';

        if (options.miss) {
            num.textContent = 'MISS';
        } else if (options.heal) {
            num.textContent = '+' + amount;
        } else if (options.critical) {
            num.innerHTML = `<span class="dmg-crit-label">CRITICAL!</span><span class="dmg-value">${amount}</span>`;
        } else {
            num.textContent = amount;
        }

        container.appendChild(num);
        setTimeout(() => num.remove(), 1200);
    },

    // ============================================================
    // コインの飛翔演出
    // ============================================================
    coinBurst(fromX, fromY, count = 8) {
        const target = document.getElementById('money-amount');
        const targetRect = target?.getBoundingClientRect();
        const tx = targetRect ? targetRect.left + targetRect.width / 2 : window.innerWidth / 2;
        const ty = targetRect ? targetRect.top + targetRect.height / 2 : 50;

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const coin = document.createElement('div');
                coin.className = 'fx-flying-coin';
                coin.textContent = '¥';
                coin.style.left = fromX + 'px';
                coin.style.top = fromY + 'px';
                document.body.appendChild(coin);

                const dx = tx - fromX + (Math.random() - 0.5) * 60;
                const dy = ty - fromY + (Math.random() - 0.5) * 40;

                requestAnimationFrame(() => {
                    coin.style.transform = `translate(${dx}px, ${dy}px) scale(0.6)`;
                    coin.style.opacity = '0.2';
                });
                setTimeout(() => coin.remove(), 700);
            }, i * 60);
        }
    },

    // ============================================================
    // 画面揺れ
    // ============================================================
    shake(intensity = 'normal') {
        const container = document.getElementById('game-container');
        if (!container) return;
        const cls = intensity === 'strong' ? 'shake-strong' : 'shake-normal';
        container.classList.remove(cls);
        void container.offsetWidth; // reflow
        container.classList.add(cls);
        setTimeout(() => container.classList.remove(cls), 500);
    },

    // ============================================================
    // ボス登場演出
    // ============================================================
    bossAppear(name) {
        const warn = document.getElementById('boss-warning');
        if (!warn) return;
        const sub = warn.querySelector('.boss-warning-sub');
        if (sub && name) sub.textContent = `${name} 現る！`;
        warn.classList.add('active');
        this.flashScreen('#ff0033', 0.35, 400);
        AudioSystem?.vibrate?.([150, 80, 150, 80, 300]);
        setTimeout(() => warn.classList.remove('active'), 2200);
    }
};

window.Effects = Effects;
