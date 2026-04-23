/* ============================================================
   一円の奇跡 - helpers.js
   汎用ヘルパー関数
   ============================================================ */

const Helpers = {
    // ランダム整数
    randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // ランダム浮動小数
    randFloat(min, max) {
        return Math.random() * (max - min) + min;
    },
    
    // 確率判定（0-1）
    chance(prob) {
        return Math.random() < prob;
    },
    
    // 配列からランダムに選択
    pick(arr) {
        if (!arr || arr.length === 0) return null;
        return arr[Math.floor(Math.random() * arr.length)];
    },
    
    // 数値を桁区切りでフォーマット
    formatNumber(num) {
        if (num === null || num === undefined) return '0';
        return Math.floor(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },
    
    // 短縮表記（1.2K, 3.5M）
    formatShort(num) {
        if (num < 1000) return Math.floor(num).toString();
        if (num < 1000000) return (num / 1000).toFixed(1) + 'K';
        if (num < 1000000000) return (num / 1000000).toFixed(1) + 'M';
        return (num / 1000000000).toFixed(1) + 'B';
    },
    
    // クランプ
    clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    },
    
    // 線形補間
    lerp(a, b, t) {
        return a + (b - a) * t;
    },
    
    // ディレイPromise
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    
    // ユニークID生成
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // 配列のシャッフル
    shuffle(arr) {
        const result = [...arr];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    },
    
    // デバウンス
    debounce(fn, delay) {
        let timer;
        return function(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    },
    
    // スロットル
    throttle(fn, delay) {
        let lastCall = 0;
        return function(...args) {
            const now = Date.now();
            if (now - lastCall >= delay) {
                lastCall = now;
                fn.apply(this, args);
            }
        };
    },
    
    // 重み付き抽選
    weightedRandom(items) {
        // items: [{item: x, weight: 10}, ...]
        const totalWeight = items.reduce((sum, i) => sum + i.weight, 0);
        let random = Math.random() * totalWeight;
        for (const i of items) {
            random -= i.weight;
            if (random <= 0) return i.item;
        }
        return items[items.length - 1].item;
    },
    
    // 角度をラジアンに
    toRad(deg) {
        return deg * Math.PI / 180;
    },
    
    // 2点間距離
    distance(x1, y1, x2, y2) {
        return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    },
    
    // 2点間角度
    angle(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    },
    
    // レアリティの色
    getRarityColor(rarity) {
        const colors = {
            'N': '#95a5a6',
            'R': '#3498db',
            'SR': '#9b59b6',
            'SSR': '#f39c12',
            'UR': '#ff006e',
            'common': '#95a5a6',
            'uncommon': '#3498db',
            'rare': '#9b59b6',
            'epic': '#f39c12',
            'legendary': '#ff006e',
            'boss': '#e74c3c'
        };
        return colors[rarity] || '#ffffff';
    },
    
    // レアリティのテキスト
    getRarityLabel(rarity) {
        const labels = {
            'N': 'N',
            'R': 'R',
            'SR': 'SR',
            'SSR': 'SSR',
            'UR': 'UR'
        };
        return labels[rarity] || rarity;
    },
    
    // 次レベルに必要な経験値
    getExpForLevel(level) {
        // 1レベル100exp、それ以降は増加
        return Math.floor(100 * Math.pow(1.35, level - 1));
    }
};

window.Helpers = Helpers;
