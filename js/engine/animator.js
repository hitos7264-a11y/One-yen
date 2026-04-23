/* ============================================================
   一円の奇跡 - animator.js
   DOM要素のアニメーション制御
   ============================================================ */

const Animator = {
    // アニメーションクラスを付けて一定時間後外す
    play(element, className, duration = 500) {
        if (!element) return Promise.resolve();
        return new Promise(resolve => {
            element.classList.add(className);
            setTimeout(() => {
                element.classList.remove(className);
                resolve();
            }, duration);
        });
    },
    
    // 画面揺れ
    shakeScreen(element, hard = false) {
        if (!element) return;
        const cls = hard ? 'screen-shake-hard' : 'screen-shake';
        element.classList.remove(cls);
        void element.offsetWidth; // リフロー
        element.classList.add(cls);
        setTimeout(() => element.classList.remove(cls), hard ? 600 : 400);
    },
    
    // 数値カウントアップ
    countUp(element, from, to, duration = 800, formatter = (v) => Math.floor(v)) {
        if (!element) return;
        const startTime = performance.now();
        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // イージング
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = from + (to - from) * eased;
            element.textContent = formatter(current);
            if (progress < 1) requestAnimationFrame(step);
            else element.textContent = formatter(to);
        };
        requestAnimationFrame(step);
    },
    
    // 要素のフラッシュ
    flash(element, color = 'rgba(255, 255, 255, 0.8)', duration = 200) {
        if (!element) return;
        const original = element.style.filter;
        element.style.filter = 'brightness(2)';
        setTimeout(() => {
            element.style.filter = original;
        }, duration);
    },
    
    // ポップアップテキスト
    popupText(text, x, y, options = {}) {
        const container = document.getElementById('popup-text-container');
        if (!container) return;
        
        const el = document.createElement('div');
        el.className = 'popup-text';
        el.textContent = text;
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        if (options.color) el.style.color = options.color;
        if (options.fontSize) el.style.fontSize = options.fontSize;
        container.appendChild(el);
        
        setTimeout(() => el.remove(), 1500);
    },
    
    // ダメージ数字表示
    damageNumber(container, text, options = {}) {
        if (!container) return;
        const el = document.createElement('div');
        el.className = 'damage-number';
        if (options.critical) el.classList.add('critical');
        if (options.heal) el.classList.add('heal');
        if (options.miss) el.classList.add('miss');
        el.textContent = text;
        
        // コンテナの中央付近にランダム配置
        const rect = container.getBoundingClientRect();
        const x = rect.width * 0.3 + Math.random() * rect.width * 0.4;
        const y = rect.height * 0.2 + Math.random() * rect.height * 0.2;
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        
        container.appendChild(el);
        setTimeout(() => el.remove(), options.critical ? 1200 : 1000);
    },
    
    // EXPオーブ発射
    expOrb(fromX, fromY, toX, toY) {
        const container = document.querySelector('.battle-area');
        if (!container) return;
        
        const orb = document.createElement('div');
        orb.className = 'exp-orb';
        orb.style.left = fromX + 'px';
        orb.style.top = fromY + 'px';
        
        const mx = (toX - fromX) * 0.5;
        const my = (toY - fromY) * 0.5 - 40;
        const tx = toX - fromX;
        const ty = toY - fromY;
        
        orb.style.setProperty('--mx', mx + 'px');
        orb.style.setProperty('--my', my + 'px');
        orb.style.setProperty('--tx', tx + 'px');
        orb.style.setProperty('--ty', ty + 'px');
        
        container.appendChild(orb);
        setTimeout(() => orb.remove(), 1300);
    },
    
    // コインオーブ発射
    coinOrb(fromX, fromY, toX, toY, delay = 0) {
        setTimeout(() => {
            const container = document.querySelector('.battle-area');
            if (!container) return;
            
            const orb = document.createElement('div');
            orb.className = 'coin-orb';
            orb.style.left = fromX + 'px';
            orb.style.top = fromY + 'px';
            
            const mx = (toX - fromX) * 0.5 + (Math.random() - 0.5) * 40;
            const my = (toY - fromY) * 0.5 - 60;
            const tx = toX - fromX;
            const ty = toY - fromY;
            
            orb.style.setProperty('--mx', mx + 'px');
            orb.style.setProperty('--my', my + 'px');
            orb.style.setProperty('--tx', tx + 'px');
            orb.style.setProperty('--ty', ty + 'px');
            
            container.appendChild(orb);
            setTimeout(() => orb.remove(), 1600);
        }, delay);
    },
    
    // タップリップルエフェクト
    tapRipple(x, y, parent) {
        if (!parent) parent = document.body;
        const ripple = document.createElement('div');
        ripple.className = 'tap-ripple';
        const rect = parent.getBoundingClientRect();
        ripple.style.left = (x - rect.left - 30) + 'px';
        ripple.style.top = (y - rect.top - 30) + 'px';
        parent.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
    },
    
    // ヒットエフェクト
    hitEffect(x, y, parent) {
        if (!parent) return;
        const effect = document.createElement('div');
        effect.className = 'hit-effect';
        effect.style.left = (x - 60) + 'px';
        effect.style.top = (y - 60) + 'px';
        effect.innerHTML = '<div class="hit-effect-star"></div><div class="hit-effect-burst"></div>';
        parent.appendChild(effect);
        setTimeout(() => effect.remove(), 500);
    },
    
    // クリティカルフラッシュ
    criticalFlash() {
        const flash = document.getElementById('critical-flash');
        if (!flash) return;
        flash.classList.remove('active');
        void flash.offsetWidth;
        flash.classList.add('active');
        setTimeout(() => flash.classList.remove('active'), 400);
    }
};

window.Animator = Animator;
