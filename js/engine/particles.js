/* ============================================================
   一円の奇跡 - particles.js
   パーティクルシステム（Canvasベース）
   ============================================================ */

class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.enabled = true;
        this.resize();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        const rect = this.canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        this.ctx.scale(dpr, dpr);
        this.width = rect.width;
        this.height = rect.height;
    }
    
    // パーティクル追加
    add(particle) {
        if (!this.enabled) return;
        this.particles.push(particle);
    }
    
    // 爆発パーティクル
    explode(x, y, options = {}) {
        if (!this.enabled) return;
        const count = options.count || 12;
        const colors = options.colors || ['#ffd700', '#ffffff', '#ff8c00'];
        const speed = options.speed || 5;
        const life = options.life || 600;
        const size = options.size || 4;
        
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
            const vel = speed * (0.6 + Math.random() * 0.8);
            this.add({
                x, y,
                vx: Math.cos(angle) * vel,
                vy: Math.sin(angle) * vel,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: size * (0.5 + Math.random() * 0.8),
                life: life,
                maxLife: life,
                type: 'explode',
                gravity: 0.1
            });
        }
    }
    
    // スパークル（キラキラ）
    sparkle(x, y, options = {}) {
        if (!this.enabled) return;
        const count = options.count || 8;
        const colors = options.colors || ['#ffd700', '#ffffff', '#ffff00'];
        const spread = options.spread || 40;
        
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * spread;
            this.add({
                x: x + Math.cos(angle) * dist,
                y: y + Math.sin(angle) * dist,
                vx: (Math.random() - 0.5) * 0.5,
                vy: -Math.random() * 2 - 0.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 2 + Math.random() * 3,
                life: 600 + Math.random() * 400,
                maxLife: 1000,
                type: 'sparkle',
                gravity: 0
            });
        }
    }
    
    // 血しぶき風（ヒットエフェクト）
    hit(x, y) {
        if (!this.enabled) return;
        const count = 10;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
            const vel = 3 + Math.random() * 3;
            this.add({
                x, y,
                vx: Math.cos(angle) * vel,
                vy: Math.sin(angle) * vel - 1,
                color: '#ff5050',
                size: 3 + Math.random() * 2,
                life: 500,
                maxLife: 500,
                type: 'hit',
                gravity: 0.15
            });
        }
    }
    
    // コイン飛散
    coinBurst(x, y, count = 6) {
        if (!this.enabled) return;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count - Math.PI / 2 + (Math.random() - 0.5) * 0.6;
            const vel = 3 + Math.random() * 3;
            this.add({
                x, y,
                vx: Math.cos(angle) * vel,
                vy: Math.sin(angle) * vel - 2,
                color: '#ffd700',
                size: 6,
                life: 1200,
                maxLife: 1200,
                type: 'coin',
                gravity: 0.2,
                rotation: 0,
                rotationSpeed: (Math.random() - 0.5) * 0.4
            });
        }
    }
    
    // 魔法のエフェクト
    magic(x, y, color = '#ff00ff') {
        if (!this.enabled) return;
        const count = 20;
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const dist = 0;
            this.add({
                x: x + Math.cos(angle) * dist,
                y: y + Math.sin(angle) * dist,
                vx: Math.cos(angle) * 4,
                vy: Math.sin(angle) * 4,
                color: color,
                size: 4 + Math.random() * 3,
                life: 800,
                maxLife: 800,
                type: 'magic',
                gravity: 0
            });
        }
    }
    
    // 雷
    lightning(x, y, toX, toY) {
        if (!this.enabled) return;
        // ジグザグの雷
        const segments = 8;
        const points = [];
        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const px = x + (toX - x) * t + (Math.random() - 0.5) * 30 * (t * (1-t) * 4);
            const py = y + (toY - y) * t;
            points.push({x: px, y: py});
        }
        
        this.add({
            type: 'lightning',
            points: points,
            life: 200,
            maxLife: 200,
            color: '#6bb5ff'
        });
    }
    
    // 上昇パーティクル（ヒール系）
    rise(x, y, color = '#2ecc71') {
        if (!this.enabled) return;
        const count = 15;
        for (let i = 0; i < count; i++) {
            this.add({
                x: x + (Math.random() - 0.5) * 60,
                y: y + (Math.random() - 0.5) * 20,
                vx: (Math.random() - 0.5) * 1,
                vy: -Math.random() * 3 - 1,
                color: color,
                size: 3 + Math.random() * 3,
                life: 1000,
                maxLife: 1000,
                type: 'rise',
                gravity: -0.05
            });
        }
    }
    
    // ダスト（地面の砂埃）
    dust(x, y) {
        if (!this.enabled) return;
        const count = 6;
        for (let i = 0; i < count; i++) {
            const angle = (Math.random() - 0.5) * Math.PI;
            this.add({
                x, y,
                vx: Math.cos(angle) * (Math.random() * 2),
                vy: -Math.random() * 2 - 0.5,
                color: 'rgba(200, 180, 140, 0.6)',
                size: 4 + Math.random() * 3,
                life: 500,
                maxLife: 500,
                type: 'dust',
                gravity: 0.05
            });
        }
    }
    
    update(dt) {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= dt;
            
            if (p.life <= 0) {
                this.particles.splice(i, 1);
                continue;
            }
            
            if (p.type === 'lightning') continue;
            
            if (p.vx !== undefined) p.x += p.vx;
            if (p.vy !== undefined) p.y += p.vy;
            if (p.gravity) p.vy += p.gravity;
            if (p.rotationSpeed) p.rotation += p.rotationSpeed;
            
            // 減衰
            if (p.type === 'hit') p.vx *= 0.95;
        }
    }
    
    render() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        for (const p of this.particles) {
            const alpha = p.life / p.maxLife;
            
            if (p.type === 'lightning') {
                this.ctx.strokeStyle = p.color;
                this.ctx.lineWidth = 3;
                this.ctx.globalAlpha = alpha;
                this.ctx.shadowColor = p.color;
                this.ctx.shadowBlur = 15;
                this.ctx.beginPath();
                this.ctx.moveTo(p.points[0].x, p.points[0].y);
                for (let i = 1; i < p.points.length; i++) {
                    this.ctx.lineTo(p.points[i].x, p.points[i].y);
                }
                this.ctx.stroke();
                this.ctx.shadowBlur = 0;
                continue;
            }
            
            if (p.type === 'coin') {
                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.rotation || 0);
                this.ctx.globalAlpha = alpha;
                this.ctx.fillStyle = p.color;
                this.ctx.shadowColor = p.color;
                this.ctx.shadowBlur = 8;
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.shadowBlur = 0;
                this.ctx.restore();
                continue;
            }
            
            if (p.type === 'sparkle' || p.type === 'magic') {
                this.ctx.globalAlpha = alpha;
                this.ctx.fillStyle = p.color;
                this.ctx.shadowColor = p.color;
                this.ctx.shadowBlur = 10;
                // 星型
                this.drawStar(p.x, p.y, p.size, p.size * 0.4, 5);
                this.ctx.shadowBlur = 0;
                continue;
            }
            
            // デフォルト（円）
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = p.color;
            if (p.type === 'explode' || p.type === 'hit') {
                this.ctx.shadowColor = p.color;
                this.ctx.shadowBlur = 8;
            }
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        }
        
        this.ctx.globalAlpha = 1;
    }
    
    drawStar(cx, cy, outerR, innerR, points) {
        this.ctx.beginPath();
        for (let i = 0; i < points * 2; i++) {
            const angle = (Math.PI * i) / points - Math.PI / 2;
            const r = i % 2 === 0 ? outerR : innerR;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            if (i === 0) this.ctx.moveTo(x, y);
            else this.ctx.lineTo(x, y);
        }
        this.ctx.closePath();
        this.ctx.fill();
    }
    
    clear() {
        this.particles = [];
        this.ctx.clearRect(0, 0, this.width, this.height);
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) this.clear();
    }
}

window.ParticleSystem = ParticleSystem;
