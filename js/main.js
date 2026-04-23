/* ============================================================
   一円の奇跡 - main.js
   ゲームエントリーポイント / イベントバインディング
   ============================================================ */

const Game = {
    initialized: false,
    saveInterval: null,
    lastFrame: 0,
    particleCanvas: null,
    
    // 初期化
    init() {
        if (this.initialized) return;
        this.initialized = true;
        
        // オーディオ初期化
        AudioSystem.init();
        
        // 設定読み込み
        const settings = Storage.loadSettings();
        AudioSystem.applySettings(settings);
        this.applySettings(settings);
        
        // パーティクル初期化
        this.particleCanvas = document.getElementById('particle-canvas');
        if (this.particleCanvas) {
            window.particleSystem = new ParticleSystem(this.particleCanvas);
            window.particleSystem.setEnabled(settings.particles);
        }
        
        // スプラッシュ画面からスタート
        this.startSplash();
        
        // イベントバインド
        this.bindEvents();
        
        // メインループ
        this.gameLoop();
        
        // オートセーブ
        this.saveInterval = setInterval(() => {
            if (Player.state) {
                Storage.save(Player.state);
            }
        }, 30000);
        
        // ページ離脱時にセーブ
        window.addEventListener('beforeunload', () => {
            if (Player.state) Storage.save(Player.state);
        });
        // ページ非表示時にもセーブ
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && Player.state) {
                Storage.save(Player.state);
                AudioSystem.stopBGM();
            } else if (!document.hidden && Player.state && Screens.current === 'main') {
                AudioSystem.startBGM('battle');
            }
        });
    },
    
    startSplash() {
        // ローディングバー
        const fill = document.querySelector('.splash-loading-fill');
        const percentEl = document.getElementById('loading-percent');
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 8 + 2;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => this.showTitle(), 500);
            }
            if (fill) fill.style.width = progress + '%';
            if (percentEl) percentEl.textContent = Math.floor(progress);
        }, 100);
    },
    
    showTitle() {
        Screens.show('title');
        
        // セーブデータ確認
        if (Storage.hasSave()) {
            const btn = document.getElementById('continue-game');
            if (btn) btn.disabled = false;
        }
    },
    
    bindEvents() {
        // ========== タイトル画面 ==========
        document.getElementById('start-new-game')?.addEventListener('click', () => {
            AudioSystem.resume();
            AudioSystem.playSE('button');
            if (Storage.hasSave()) {
                Modals.confirm(
                    '新しい冒険を開始',
                    '既存のセーブデータが上書きされます。<br>本当に始めますか？',
                    () => this.startNewGame()
                );
            } else {
                this.startNewGame();
            }
        });
        
        document.getElementById('continue-game')?.addEventListener('click', () => {
            AudioSystem.resume();
            AudioSystem.playSE('button');
            this.continueGame();
        });
        
        document.getElementById('open-settings')?.addEventListener('click', () => {
            AudioSystem.playSE('button');
            Screens.show('settings');
        });
        
        document.getElementById('open-credits')?.addEventListener('click', () => {
            AudioSystem.playSE('button');
            Screens.show('credits');
        });
        
        // ========== オープニング ==========
        document.getElementById('opening-skip')?.addEventListener('click', () => {
            this.skipOpening();
        });
        document.getElementById('opening-screen')?.addEventListener('click', (e) => {
            if (e.target.id === 'opening-skip') return;
            this.skipOpening();
        });
        
        // ========== メインゲーム画面 ==========
        // バトルエリアタップで攻撃
        const battleArea = document.getElementById('battle-area');
        if (battleArea) {
            battleArea.addEventListener('click', (e) => {
                const rect = battleArea.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                Combat.tapAttack(x, y);
                Animator.tapRipple(e.clientX, e.clientY, battleArea);
            });
        }
        
        // スキルボタン
        document.querySelectorAll('.skill-slot').forEach((btn, idx) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                Combat.useSkill(idx);
            });
        });
        
        // 下部ナビゲーション
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                AudioSystem.playSE('button');
                HUD.updateNav(tab);
                switch (tab) {
                    case 'battle':
                        Screens.show('main');
                        break;
                    case 'shop':
                        Screens.show('shop');
                        break;
                    case 'quest':
                        Screens.show('quest');
                        break;
                    case 'inventory':
                        Screens.show('inventory');
                        break;
                    case 'menu':
                        Screens.show('menu');
                        break;
                }
            });
        });
        
        // 戻るボタン
        document.querySelectorAll('.back-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                AudioSystem.playSE('button');
                const back = btn.dataset.back;
                if (back === 'main') {
                    Screens.show('main');
                    HUD.updateNav('battle');
                } else if (back === 'menu') {
                    Screens.show('menu');
                } else if (back === 'title') {
                    Screens.show('title');
                } else if (back === 'prev') {
                    Screens.back();
                } else {
                    Screens.show(back);
                }
            });
        });
        
        // ========== ショップ ==========
        document.querySelectorAll('.shop-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                AudioSystem.playSE('button');
                Shop.setTab(tab.dataset.shopTab);
            });
        });
        
        // ========== クエスト ==========
        document.querySelectorAll('.quest-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                AudioSystem.playSE('button');
                QuestSystem.setTab(tab.dataset.questTab);
            });
        });
        
        // ========== インベントリ ==========
        document.querySelectorAll('.inv-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                AudioSystem.playSE('button');
                Inventory.setFilter(tab.dataset.invTab);
            });
        });
        
        // ========== 図鑑 ==========
        document.querySelectorAll('.codex-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                AudioSystem.playSE('button');
                Screens.setCodexTab(tab.dataset.codexTab);
            });
        });
        
        // ========== メニュー ==========
        document.querySelectorAll('.menu-item').forEach(btn => {
            btn.addEventListener('click', () => {
                AudioSystem.playSE('button');
                const menu = btn.dataset.menu;
                switch (menu) {
                    case 'stage-select':
                        Screens.show('stage-select');
                        break;
                    case 'gacha':
                        Screens.show('gacha');
                        break;
                    case 'stats':
                        Screens.show('stats');
                        break;
                    case 'codex':
                        Screens.show('codex');
                        break;
                    case 'save':
                        Storage.save(Player.state);
                        UI.toast('セーブしました', 'success');
                        break;
                    case 'settings':
                        Screens.show('settings');
                        break;
                    case 'title':
                        Modals.confirm(
                            'タイトルに戻る',
                            '進行状況は自動保存されます。<br>タイトル画面に戻りますか？',
                            () => {
                                Storage.save(Player.state);
                                AudioSystem.stopBGM();
                                AudioSystem.startBGM('town');
                                Screens.show('title');
                            }
                        );
                        break;
                }
            });
        });
        
        // ========== ガチャ ==========
        document.getElementById('gacha-single')?.addEventListener('click', () => {
            Gacha.pull(1);
        });
        document.getElementById('gacha-ten')?.addEventListener('click', () => {
            Gacha.pull(10);
        });
        
        // ========== 設定 ==========
        this.bindSettings();
        
        // ========== PC用 ==========
        document.getElementById('force-play-btn')?.addEventListener('click', () => {
            document.body.classList.add('force-play');
        });
    },
    
    bindSettings() {
        const settings = Storage.loadSettings();
        
        ['bgm', 'se', 'damage', 'particles', 'shake', 'vibration'].forEach(key => {
            const el = document.getElementById(`setting-${key}`);
            if (el) {
                el.checked = settings[key];
                el.addEventListener('change', () => {
                    settings[key] = el.checked;
                    Storage.saveSettings(settings);
                    AudioSystem.applySettings(settings);
                    this.applySettings(settings);
                    AudioSystem.playSE('button');
                });
            }
        });
        
        ['bgmVolume', 'seVolume'].forEach(key => {
            const elId = 'setting-' + key.replace('Volume', '-volume');
            const el = document.getElementById(elId);
            if (el) {
                el.value = settings[key];
                el.addEventListener('input', Helpers.throttle(() => {
                    settings[key] = parseInt(el.value);
                    Storage.saveSettings(settings);
                    AudioSystem.applySettings(settings);
                }, 100));
            }
        });
        
        document.getElementById('setting-reset')?.addEventListener('click', () => {
            Modals.confirm(
                'データをリセット',
                '全てのセーブデータが削除されます。<br>本当に実行しますか？',
                () => {
                    Storage.clear();
                    AudioSystem.playSE('error');
                    UI.toast('データを削除しました', 'info');
                    setTimeout(() => location.reload(), 1500);
                }
            );
        });
    },
    
    applySettings(settings) {
        if (window.particleSystem) {
            window.particleSystem.setEnabled(settings.particles);
        }
        // 画面揺れ設定
        document.body.classList.toggle('no-shake', !settings.shake);
    },
    
    // 新規ゲーム開始
    startNewGame() {
        Storage.clear();
        Player.init();
        QuestSystem.init();
        
        // オープニング表示
        this.showOpening();
    },
    
    continueGame() {
        const saved = Storage.load();
        if (!saved) {
            UI.toast('セーブデータがありません', 'error');
            return;
        }
        Player.init(saved);
        QuestSystem.init();
        
        // ゲーム開始
        this.startGame();
    },
    
    showOpening() {
        Screens.show('opening');
        const text = STORY.opening.join('\n');
        const textEl = document.getElementById('opening-text');
        if (!textEl) {
            this.startGame();
            return;
        }
        textEl.innerHTML = '';
        
        let charIdx = 0;
        this.openingInterval = setInterval(() => {
            if (charIdx >= text.length) {
                clearInterval(this.openingInterval);
                setTimeout(() => this.startGame(), 3000);
                return;
            }
            const char = text[charIdx];
            if (char === '\n') {
                textEl.innerHTML += '<br>';
            } else {
                const span = document.createElement('span');
                span.className = 'typed-char';
                span.textContent = char;
                textEl.appendChild(span);
            }
            charIdx++;
        }, 60);
    },
    
    skipOpening() {
        if (this.openingInterval) {
            clearInterval(this.openingInterval);
            this.openingInterval = null;
            this.startGame();
        }
    },
    
    startGame() {
        // 初期ステージ設定
        const stageIdx = Player.state.currentStageIndex || 0;
        const stage = STAGES[stageIdx];
        Combat.startStage(stage);
        Screens.show('main');
        HUD.updateNav('battle');
        QuestSystem.updateBadge();
    },
    
    // ゲームループ
    gameLoop(now = 0) {
        const dt = now - this.lastFrame;
        this.lastFrame = now;
        
        // パーティクル更新
        if (window.particleSystem) {
            window.particleSystem.update(dt);
            window.particleSystem.render();
        }
        
        requestAnimationFrame((t) => this.gameLoop(t));
    }
};

// エラーハンドラ
window.addEventListener('error', (e) => {
    console.error('Game Error:', e.message, e.filename, e.lineno);
});

// DOM読み込み完了で開始
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        try {
            Game.init();
            console.log('Game initialized successfully!');
        } catch (e) {
            console.error('Init error:', e);
        }
    });
} else {
    try {
        Game.init();
        console.log('Game initialized successfully!');
    } catch (e) {
        console.error('Init error:', e);
    }
}

// オーディオ初回再生のためのユーザーインタラクション
document.addEventListener('touchstart', () => {
    AudioSystem.resume();
}, { once: true });
document.addEventListener('click', () => {
    AudioSystem.resume();
}, { once: true });

window.Game = Game;
