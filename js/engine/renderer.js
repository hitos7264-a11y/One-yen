/* ============================================================
   一円の奇跡 - renderer.js
   キャラクターSVGレンダラー
   ============================================================ */

const Renderer = {
    // プレイヤーSVG生成
    renderPlayer(container, options = {}) {
        if (!container) return;
        const shirtColor = options.shirtColor || '#5b9bd5';
        const shirtDark = options.shirtDark || '#3d7ab8';
        const pantsColor = options.pantsColor || '#3d3d5f';
        const skinColor = options.skinColor || '#f0d0a0';
        const hairColor = options.hairColor || '#3a2210';
        const weaponType = options.weaponType || null;
        
        container.innerHTML = `
            <svg class="char-svg" viewBox="0 0 90 130" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${skinColor}"/>
                        <stop offset="100%" stop-color="${Renderer.darken(skinColor, 0.15)}"/>
                    </linearGradient>
                    <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${shirtColor}"/>
                        <stop offset="100%" stop-color="${shirtDark}"/>
                    </linearGradient>
                    <linearGradient id="pantsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${pantsColor}"/>
                        <stop offset="100%" stop-color="${Renderer.darken(pantsColor, 0.3)}"/>
                    </linearGradient>
                </defs>
                
                <!-- 脚 -->
                <rect x="30" y="95" width="12" height="28" rx="4" fill="url(#pantsGrad)"/>
                <rect x="48" y="95" width="12" height="28" rx="4" fill="url(#pantsGrad)"/>
                
                <!-- 靴 -->
                <ellipse cx="36" cy="125" rx="10" ry="5" fill="#4a2d10"/>
                <ellipse cx="54" cy="125" rx="10" ry="5" fill="#4a2d10"/>
                
                <!-- 後ろ腕 -->
                <rect x="16" y="50" width="9" height="35" rx="4" fill="url(#shirtGrad)"/>
                <circle cx="20" cy="86" r="6" fill="url(#skinGrad)"/>
                
                <!-- 胴体 -->
                <rect x="26" y="48" width="38" height="50" rx="8" fill="url(#shirtGrad)"/>
                
                <!-- シャツの装飾（ボタン） -->
                <circle cx="45" cy="60" r="1.5" fill="${Renderer.darken(shirtColor, 0.5)}"/>
                <circle cx="45" cy="72" r="1.5" fill="${Renderer.darken(shirtColor, 0.5)}"/>
                <circle cx="45" cy="84" r="1.5" fill="${Renderer.darken(shirtColor, 0.5)}"/>
                
                <!-- 顔 -->
                <ellipse cx="45" cy="28" rx="18" ry="22" fill="url(#skinGrad)"/>
                
                <!-- 髪 -->
                <path d="M 27 22 Q 27 8 45 6 Q 63 8 63 22 L 62 28 Q 55 20 45 22 Q 35 20 28 28 Z" fill="${hairColor}"/>
                <path d="M 35 10 Q 45 4 52 12" stroke="${Renderer.darken(hairColor, 0.3)}" stroke-width="1" fill="none"/>
                
                <!-- 目 -->
                <ellipse cx="38" cy="30" rx="2.5" ry="3.5" fill="#1a1a2e"/>
                <ellipse cx="52" cy="30" rx="2.5" ry="3.5" fill="#1a1a2e"/>
                <circle cx="39" cy="29" r="1" fill="white"/>
                <circle cx="53" cy="29" r="1" fill="white"/>
                
                <!-- 頬 -->
                <circle cx="33" cy="36" r="2.5" fill="rgba(255, 150, 150, 0.5)"/>
                <circle cx="57" cy="36" r="2.5" fill="rgba(255, 150, 150, 0.5)"/>
                
                <!-- 口 -->
                <path d="M 42 40 Q 45 42 48 40" stroke="#4a2a10" stroke-width="1.5" fill="none" stroke-linecap="round"/>
                
                <!-- 前腕 -->
                <rect x="65" y="50" width="9" height="35" rx="4" fill="url(#shirtGrad)"/>
                <circle cx="70" cy="86" r="6" fill="url(#skinGrad)"/>
                
                ${weaponType ? Renderer.renderWeapon(weaponType) : ''}
            </svg>
        `;
    },
    
    renderWeapon(type) {
        switch (type) {
            case 'sword':
                return `
                    <g transform="translate(70, 50) rotate(15)">
                        <rect x="-1" y="-30" width="2" height="30" fill="#c0c0c0"/>
                        <polygon points="-3,-30 3,-30 0,-45" fill="#f0f0f0" stroke="#8a8a8a" stroke-width="0.5"/>
                        <rect x="-5" y="0" width="10" height="2" fill="#b8860b"/>
                        <rect x="-1" y="2" width="2" height="8" fill="#5a4028"/>
                    </g>
                `;
            case 'staff':
                return `
                    <g transform="translate(70, 50) rotate(15)">
                        <rect x="-1" y="-35" width="2" height="40" fill="#5a4028"/>
                        <circle cx="0" cy="-40" r="5" fill="#ff6b9d" filter="url(#glow)"/>
                    </g>
                `;
            case 'axe':
                return `
                    <g transform="translate(70, 50) rotate(15)">
                        <rect x="-1" y="-30" width="2" height="30" fill="#5a4028"/>
                        <polygon points="-8,-35 -2,-35 -2,-20 -8,-25" fill="#c0c0c0" stroke="#6a6a6a" stroke-width="0.5"/>
                        <polygon points="2,-35 8,-35 8,-25 2,-20" fill="#c0c0c0" stroke="#6a6a6a" stroke-width="0.5"/>
                    </g>
                `;
            case 'bow':
                return `
                    <g transform="translate(70, 50) rotate(15)">
                        <path d="M 0,-30 Q -8,-15 0,0 Q 8,-15 0,-30" stroke="#5a4028" stroke-width="2" fill="none"/>
                        <line x1="0" y1="-30" x2="0" y2="0" stroke="#f0f0f0" stroke-width="0.5"/>
                    </g>
                `;
            case 'fist':
                return `<g><circle cx="74" cy="88" r="8" fill="#d8b888" opacity="0.8"/></g>`;
            default:
                return '';
        }
    },
    
    // 敵SVG生成
    renderEnemy(container, enemy) {
        if (!container || !enemy) return;
        const color = enemy.spriteColor || '#95a5a6';
        const type = enemy.spriteType || 'slime';
        
        switch (type) {
            case 'slime':
                Renderer.renderSlime(container, color, enemy.isBoss);
                break;
            case 'goblin':
                Renderer.renderGoblin(container, color, enemy.isBoss);
                break;
            case 'bat':
                Renderer.renderBat(container, color, enemy.isBoss);
                break;
            case 'skeleton':
                Renderer.renderSkeleton(container, color, enemy.isBoss);
                break;
            case 'dragon':
                Renderer.renderDragon(container, color, enemy.isBoss);
                break;
            default:
                Renderer.renderSlime(container, color, enemy.isBoss);
        }
    },
    
    renderSlime(container, color, isBoss) {
        const darker = Renderer.darken(color, 0.4);
        const lighter = Renderer.lighten(color, 0.3);
        container.innerHTML = `
            <svg class="char-svg" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="slimeGrad" cx="35%" cy="30%">
                        <stop offset="0%" stop-color="${lighter}"/>
                        <stop offset="60%" stop-color="${color}"/>
                        <stop offset="100%" stop-color="${darker}"/>
                    </radialGradient>
                </defs>
                ${isBoss ? `
                <!-- 王冠 -->
                <polygon points="35,35 40,15 50,30 55,10 65,30 70,15 75,35" fill="#ffd700" stroke="#b8860b" stroke-width="1.5"/>
                <circle cx="42" cy="20" r="2" fill="#e74c3c"/>
                <circle cx="55" cy="15" r="2.5" fill="#e74c3c"/>
                <circle cx="68" cy="20" r="2" fill="#e74c3c"/>
                ` : ''}
                
                <!-- 体 -->
                <path d="M 20 120 Q 10 80 20 60 Q 30 35 55 35 Q 80 35 90 60 Q 100 80 90 120 Z" fill="url(#slimeGrad)" stroke="${darker}" stroke-width="1"/>
                
                <!-- ハイライト -->
                <ellipse cx="38" cy="55" rx="12" ry="8" fill="rgba(255,255,255,0.5)"/>
                <ellipse cx="35" cy="52" rx="6" ry="4" fill="rgba(255,255,255,0.8)"/>
                
                <!-- 目 -->
                <ellipse cx="42" cy="75" rx="5" ry="7" fill="#1a1a2e"/>
                <ellipse cx="68" cy="75" rx="5" ry="7" fill="#1a1a2e"/>
                <circle cx="43" cy="73" r="2" fill="white"/>
                <circle cx="69" cy="73" r="2" fill="white"/>
                
                <!-- 口 -->
                <path d="M 48 92 Q 55 97 62 92" stroke="#1a1a2e" stroke-width="2" fill="none" stroke-linecap="round"/>
            </svg>
        `;
    },
    
    renderGoblin(container, color, isBoss) {
        const darker = Renderer.darken(color, 0.3);
        const lighter = Renderer.lighten(color, 0.15);
        container.innerHTML = `
            <svg class="char-svg" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="goblinBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${lighter}"/>
                        <stop offset="100%" stop-color="${darker}"/>
                    </linearGradient>
                </defs>
                
                <!-- 脚 -->
                <rect x="38" y="95" width="12" height="25" rx="4" fill="${darker}"/>
                <rect x="60" y="95" width="12" height="25" rx="4" fill="${darker}"/>
                <ellipse cx="44" cy="123" rx="10" ry="4" fill="#2a1810"/>
                <ellipse cx="66" cy="123" rx="10" ry="4" fill="#2a1810"/>
                
                <!-- 体 -->
                <ellipse cx="55" cy="80" rx="22" ry="20" fill="url(#goblinBodyGrad)"/>
                <rect x="33" y="70" width="44" height="30" rx="10" fill="url(#goblinBodyGrad)"/>
                
                <!-- 腕 -->
                <rect x="22" y="65" width="12" height="30" rx="6" fill="url(#goblinBodyGrad)"/>
                <rect x="76" y="65" width="12" height="30" rx="6" fill="url(#goblinBodyGrad)"/>
                <circle cx="28" cy="96" r="7" fill="${color}"/>
                <circle cx="82" cy="96" r="7" fill="${color}"/>
                
                <!-- 頭 -->
                <ellipse cx="55" cy="45" rx="22" ry="25" fill="url(#goblinBodyGrad)"/>
                
                <!-- 耳 -->
                <polygon points="30,35 25,20 40,35" fill="${darker}"/>
                <polygon points="80,35 85,20 70,35" fill="${darker}"/>
                
                ${isBoss ? `
                <!-- ボス冠 -->
                <polygon points="40,25 45,10 55,22 65,10 70,25" fill="#ffd700" stroke="#b8860b" stroke-width="1"/>
                ` : ''}
                
                <!-- 目 -->
                <ellipse cx="46" cy="45" rx="4" ry="5" fill="#ffcc00" filter="url(#glow)"/>
                <ellipse cx="64" cy="45" rx="4" ry="5" fill="#ffcc00"/>
                <circle cx="46" cy="45" r="2" fill="#000"/>
                <circle cx="64" cy="45" r="2" fill="#000"/>
                
                <!-- 鼻 -->
                <ellipse cx="55" cy="52" rx="3" ry="4" fill="${darker}"/>
                
                <!-- 口と牙 -->
                <path d="M 45 60 Q 55 66 65 60" stroke="#000" stroke-width="2" fill="none" stroke-linecap="round"/>
                <polygon points="48,60 50,66 52,60" fill="white"/>
                <polygon points="58,60 60,66 62,60" fill="white"/>
            </svg>
        `;
    },
    
    renderBat(container, color, isBoss) {
        const darker = Renderer.darken(color, 0.4);
        const lighter = Renderer.lighten(color, 0.1);
        container.innerHTML = `
            <svg class="char-svg" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="batGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${lighter}"/>
                        <stop offset="100%" stop-color="${darker}"/>
                    </linearGradient>
                </defs>
                
                <!-- 翼（左） -->
                <path d="M 55 55 Q 25 40 10 55 L 15 70 L 25 65 L 20 80 L 30 72 L 28 85 L 40 75 L 55 70 Z" 
                      fill="${darker}" stroke="${Renderer.darken(color, 0.6)}" stroke-width="1"/>
                
                <!-- 翼（右） -->
                <path d="M 55 55 Q 85 40 100 55 L 95 70 L 85 65 L 90 80 L 80 72 L 82 85 L 70 75 L 55 70 Z" 
                      fill="${darker}" stroke="${Renderer.darken(color, 0.6)}" stroke-width="1"/>
                
                <!-- 体 -->
                <ellipse cx="55" cy="70" rx="14" ry="18" fill="url(#batGrad)"/>
                
                <!-- 頭 -->
                <ellipse cx="55" cy="50" rx="16" ry="14" fill="url(#batGrad)"/>
                
                <!-- 耳 -->
                <polygon points="42,42 38,25 48,38" fill="${darker}"/>
                <polygon points="68,42 72,25 62,38" fill="${darker}"/>
                
                <!-- 目 -->
                <ellipse cx="48" cy="50" rx="3.5" ry="4" fill="#ff0000" filter="url(#glow)"/>
                <ellipse cx="62" cy="50" rx="3.5" ry="4" fill="#ff0000"/>
                <circle cx="48" cy="50" r="1.5" fill="#ffffff"/>
                <circle cx="62" cy="50" r="1.5" fill="#ffffff"/>
                
                <!-- 鼻 -->
                <ellipse cx="55" cy="58" rx="2" ry="1.5" fill="#1a0a0a"/>
                
                <!-- 牙 -->
                <polygon points="51,60 52,65 53,60" fill="white"/>
                <polygon points="57,60 58,65 59,60" fill="white"/>
                
                ${isBoss ? `
                <!-- ボスの角 -->
                <path d="M 40 38 Q 30 20 35 10" stroke="${darker}" stroke-width="2" fill="none"/>
                <path d="M 70 38 Q 80 20 75 10" stroke="${darker}" stroke-width="2" fill="none"/>
                ` : ''}
                
                <!-- 定義 -->
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="1.5" result="glow"/>
                        <feMerge>
                            <feMergeNode in="glow"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
            </svg>
        `;
    },
    
    renderSkeleton(container, color, isBoss) {
        const darker = Renderer.darken(color, 0.2);
        container.innerHTML = `
            <svg class="char-svg" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="boneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${color}"/>
                        <stop offset="100%" stop-color="${darker}"/>
                    </linearGradient>
                </defs>
                
                <!-- 脚 -->
                <rect x="40" y="95" width="8" height="25" fill="url(#boneGrad)" stroke="#8a8a7a" stroke-width="0.5"/>
                <rect x="62" y="95" width="8" height="25" fill="url(#boneGrad)" stroke="#8a8a7a" stroke-width="0.5"/>
                <rect x="36" y="118" width="16" height="5" rx="2" fill="${darker}"/>
                <rect x="58" y="118" width="16" height="5" rx="2" fill="${darker}"/>
                
                <!-- 腕 -->
                <rect x="22" y="55" width="8" height="40" fill="url(#boneGrad)" stroke="#8a8a7a" stroke-width="0.5"/>
                <rect x="80" y="55" width="8" height="40" fill="url(#boneGrad)" stroke="#8a8a7a" stroke-width="0.5"/>
                
                <!-- 胸骨 -->
                <rect x="42" y="55" width="26" height="42" fill="url(#boneGrad)" rx="4"/>
                
                <!-- 肋骨 -->
                <line x1="44" y1="62" x2="66" y2="62" stroke="#8a8a7a" stroke-width="1.5"/>
                <line x1="44" y1="70" x2="66" y2="70" stroke="#8a8a7a" stroke-width="1.5"/>
                <line x1="44" y1="78" x2="66" y2="78" stroke="#8a8a7a" stroke-width="1.5"/>
                <line x1="44" y1="86" x2="66" y2="86" stroke="#8a8a7a" stroke-width="1.5"/>
                
                <!-- 頭蓋骨 -->
                <ellipse cx="55" cy="35" rx="20" ry="22" fill="url(#boneGrad)"/>
                <path d="M 40 40 Q 55 58 70 40" stroke="${darker}" stroke-width="0.5" fill="none"/>
                
                ${isBoss ? `
                <!-- ボス装飾 -->
                <polygon points="42,18 47,6 52,15 58,6 63,15 68,6 73,18" fill="#8a4a2a" stroke="#5a2010" stroke-width="1"/>
                <circle cx="55" cy="12" r="2" fill="#e74c3c"/>
                ` : ''}
                
                <!-- 目（赤く光る） -->
                <circle cx="47" cy="35" r="4.5" fill="#000"/>
                <circle cx="63" cy="35" r="4.5" fill="#000"/>
                <circle cx="47" cy="35" r="2.5" fill="#ff0000" filter="url(#glow2)"/>
                <circle cx="63" cy="35" r="2.5" fill="#ff0000"/>
                
                <!-- 鼻 -->
                <polygon points="53,42 57,42 55,48" fill="#000"/>
                
                <!-- 口 -->
                <line x1="45" y1="52" x2="65" y2="52" stroke="#000" stroke-width="2"/>
                <line x1="48" y1="52" x2="48" y2="56" stroke="#000" stroke-width="1"/>
                <line x1="52" y1="52" x2="52" y2="56" stroke="#000" stroke-width="1"/>
                <line x1="58" y1="52" x2="58" y2="56" stroke="#000" stroke-width="1"/>
                <line x1="62" y1="52" x2="62" y2="56" stroke="#000" stroke-width="1"/>
                
                <defs>
                    <filter id="glow2">
                        <feGaussianBlur stdDeviation="1" result="glow"/>
                        <feMerge>
                            <feMergeNode in="glow"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
            </svg>
        `;
    },
    
    renderDragon(container, color, isBoss) {
        const darker = Renderer.darken(color, 0.4);
        const lighter = Renderer.lighten(color, 0.2);
        container.innerHTML = `
            <svg class="char-svg" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="dragonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stop-color="${lighter}"/>
                        <stop offset="100%" stop-color="${darker}"/>
                    </linearGradient>
                    <radialGradient id="dragonEyeGrad">
                        <stop offset="0%" stop-color="#ffffaa"/>
                        <stop offset="70%" stop-color="#ffcc00"/>
                        <stop offset="100%" stop-color="#ff6600"/>
                    </radialGradient>
                </defs>
                
                <!-- 翼（左） -->
                <path d="M 35 55 Q 8 30 5 60 L 15 75 L 10 85 L 25 75 L 20 90 L 35 78 Z" 
                      fill="${darker}" stroke="${Renderer.darken(color, 0.6)}" stroke-width="1"/>
                
                <!-- 翼（右） -->
                <path d="M 75 55 Q 102 30 105 60 L 95 75 L 100 85 L 85 75 L 90 90 L 75 78 Z" 
                      fill="${darker}" stroke="${Renderer.darken(color, 0.6)}" stroke-width="1"/>
                
                <!-- 尾 -->
                <path d="M 50 110 Q 35 120 25 115 Q 30 108 40 105" fill="url(#dragonGrad)" stroke="${darker}" stroke-width="1"/>
                
                <!-- 体 -->
                <ellipse cx="55" cy="80" rx="24" ry="25" fill="url(#dragonGrad)"/>
                
                <!-- 鱗模様 -->
                <path d="M 40 72 Q 45 76 50 72 Q 55 76 60 72 Q 65 76 70 72" stroke="${darker}" stroke-width="0.8" fill="none"/>
                <path d="M 38 82 Q 43 86 48 82 Q 53 86 58 82 Q 63 86 68 82 Q 73 86 72 82" stroke="${darker}" stroke-width="0.8" fill="none"/>
                <path d="M 40 92 Q 45 96 50 92 Q 55 96 60 92 Q 65 96 70 92" stroke="${darker}" stroke-width="0.8" fill="none"/>
                
                <!-- 頭 -->
                <ellipse cx="55" cy="45" rx="22" ry="20" fill="url(#dragonGrad)"/>
                
                <!-- 角 -->
                <polygon points="40,35 35,15 48,30" fill="#f5deb3" stroke="#8b7355" stroke-width="0.5"/>
                <polygon points="70,35 75,15 62,30" fill="#f5deb3" stroke="#8b7355" stroke-width="0.5"/>
                
                ${isBoss ? `
                <!-- 追加の角 -->
                <polygon points="30,40 22,25 38,36" fill="#f5deb3" stroke="#8b7355" stroke-width="0.5"/>
                <polygon points="80,40 88,25 72,36" fill="#f5deb3" stroke="#8b7355" stroke-width="0.5"/>
                <!-- 頭の冠 -->
                <polygon points="45,18 50,8 55,16 60,8 65,18" fill="#8a0000" stroke="#5a0000"/>
                ` : ''}
                
                <!-- 目 -->
                <ellipse cx="47" cy="45" rx="4" ry="5" fill="url(#dragonEyeGrad)" filter="url(#dglow)"/>
                <ellipse cx="63" cy="45" rx="4" ry="5" fill="url(#dragonEyeGrad)"/>
                <ellipse cx="47" cy="45" rx="1" ry="3" fill="#000"/>
                <ellipse cx="63" cy="45" rx="1" ry="3" fill="#000"/>
                
                <!-- 鼻孔 -->
                <ellipse cx="52" cy="56" rx="1.5" ry="2" fill="#1a0000"/>
                <ellipse cx="58" cy="56" rx="1.5" ry="2" fill="#1a0000"/>
                
                <!-- 口 -->
                <path d="M 42 62 Q 55 72 68 62" stroke="#1a0000" stroke-width="2" fill="#1a0000"/>
                <polygon points="45,64 48,70 51,64" fill="white"/>
                <polygon points="53,66 56,72 59,66" fill="white"/>
                <polygon points="61,64 64,70 67,64" fill="white"/>
                
                <defs>
                    <filter id="dglow">
                        <feGaussianBlur stdDeviation="1.5" result="glow"/>
                        <feMerge>
                            <feMergeNode in="glow"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
            </svg>
        `;
    },
    
    // 背景装飾レンダリング
    renderBackground(container, area) {
        if (!container) return;
        const layers = {
            far: container.querySelector('.battle-bg-far'),
            mid: container.querySelector('.battle-bg-mid'),
            near: container.querySelector('.battle-bg-near')
        };
        
        Object.values(layers).forEach(l => { if (l) l.innerHTML = ''; });
        container.dataset.area = area;
        
        switch (area) {
            case 'town':
                Renderer.renderTownBg(layers);
                break;
            case 'forest':
                Renderer.renderForestBg(layers);
                break;
            case 'cave':
                Renderer.renderCaveBg(layers);
                break;
            case 'desert':
                Renderer.renderDesertBg(layers);
                break;
            case 'snow':
                Renderer.renderSnowBg(layers);
                break;
            case 'volcano':
                Renderer.renderVolcanoBg(layers);
                break;
            case 'sky':
                Renderer.renderSkyBg(layers);
                break;
            case 'void':
                Renderer.renderVoidBg(layers);
                break;
            case 'paradise':
                Renderer.renderParadiseBg(layers);
                break;
        }
    },
    
    renderTownBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,200 50,100 100,130 150,80 200,110 250,70 300,120 350,90 400,130 400,200" fill="#5a7a9a" opacity="0.6"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <rect x="20" y="100" width="40" height="70" fill="#8b6f47"/>
                    <polygon points="15,100 40,75 65,100" fill="#c0392b"/>
                    <rect x="30" y="130" width="8" height="12" fill="#4a2d10"/>
                    <rect x="100" y="90" width="50" height="80" fill="#a58b66"/>
                    <polygon points="95,90 125,65 155,90" fill="#c0392b"/>
                    <rect x="120" y="130" width="8" height="12" fill="#4a2d10"/>
                    <rect x="200" y="110" width="45" height="60" fill="#8b6f47"/>
                    <polygon points="195,110 222,85 250,110" fill="#c0392b"/>
                    <rect x="290" y="95" width="55" height="75" fill="#a58b66"/>
                    <polygon points="285,95 317,70 350,95" fill="#c0392b"/>
                </svg>
            `;
        }
    },
    
    renderForestBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,200 60,80 120,120 180,60 240,100 300,50 360,110 400,80 400,200" fill="#2a4a1a" opacity="0.7"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    ${[20, 80, 150, 220, 290, 360].map(x => `
                        <rect x="${x-4}" y="100" width="8" height="70" fill="#5a4028"/>
                        <ellipse cx="${x}" cy="80" rx="30" ry="35" fill="#3a6a2a"/>
                        <ellipse cx="${x-15}" cy="90" rx="18" ry="22" fill="#4a7a3a"/>
                        <ellipse cx="${x+15}" cy="90" rx="18" ry="22" fill="#2a5a1a"/>
                    `).join('')}
                </svg>
            `;
        }
    },
    
    renderCaveBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,0 400,0 400,150 350,80 280,100 220,60 150,90 80,70 0,100" fill="#2a1a1a" opacity="0.8"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,0 80,80 40,100 0,80" fill="#3a2a2a"/>
                    <polygon points="400,0 320,80 360,100 400,80" fill="#3a2a2a"/>
                    <polygon points="100,200 80,140 120,160" fill="#3a2a2a"/>
                    <polygon points="280,200 260,140 300,160" fill="#3a2a2a"/>
                </svg>
            `;
        }
    },
    
    renderDesertBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,200 50,120 150,140 250,110 350,130 400,100 400,200" fill="#b88a50" opacity="0.8"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="100,200 110,150 140,155 150,200" fill="#a8854a"/>
                    <polygon points="105,150 105,80 110,80 115,150" fill="#8b6f3a"/>
                    <rect x="95" y="78" width="30" height="5" fill="#5a4028" rx="2"/>
                    <rect x="82" y="82" width="55" height="8" rx="3" fill="#c0392b"/>
                </svg>
            `;
        }
    },
    
    renderSnowBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,200 60,60 140,90 220,40 300,70 400,50 400,200" fill="#b5cde0" opacity="0.9"/>
                    <polygon points="60,60 90,80 140,90" fill="#ffffff" opacity="0.8"/>
                    <polygon points="220,40 250,55 300,70" fill="#ffffff" opacity="0.8"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    ${[30, 120, 230, 340].map(x => `
                        <polygon points="${x},200 ${x+20},130 ${x+40},200" fill="#e8f0f5"/>
                        <polygon points="${x+5},200 ${x+20},150 ${x+35},200" fill="#d5e5f0"/>
                        <rect x="${x+18}" y="180" width="4" height="20" fill="#5a4028"/>
                    `).join('')}
                </svg>
            `;
        }
    },
    
    renderVolcanoBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,200 80,60 200,100 320,50 400,90 400,200" fill="#5a1010" opacity="0.8"/>
                    <polygon points="80,60 110,80 130,70 150,90 200,100 80,60" fill="#d44a2a" opacity="0.6"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="100,200 80,150 110,130 130,160 120,200" fill="#3a1010"/>
                    <polygon points="250,200 230,140 260,125 290,155 280,200" fill="#3a1010"/>
                </svg>
            `;
        }
    },
    
    renderSkyBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <ellipse cx="80" cy="120" rx="50" ry="20" fill="#ffffff" opacity="0.7"/>
                    <ellipse cx="220" cy="100" rx="60" ry="25" fill="#ffffff" opacity="0.8"/>
                    <ellipse cx="340" cy="130" rx="45" ry="18" fill="#ffffff" opacity="0.7"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <!-- 浮遊する岩 -->
                    <polygon points="80,100 120,80 140,105 130,140 90,135" fill="#9aafc7"/>
                    <polygon points="280,90 320,75 335,110 310,130 270,120" fill="#9aafc7"/>
                </svg>
            `;
        }
    },
    
    renderVoidBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <defs>
                        <radialGradient id="voidRad">
                            <stop offset="0%" stop-color="#5a0080" stop-opacity="0.6"/>
                            <stop offset="100%" stop-color="#000" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <ellipse cx="200" cy="100" rx="200" ry="100" fill="url(#voidRad)"/>
                    <circle cx="80" cy="60" r="2" fill="#ff00ff"/>
                    <circle cx="180" cy="40" r="1.5" fill="#9b59b6"/>
                    <circle cx="280" cy="70" r="2" fill="#ff00ff"/>
                    <circle cx="340" cy="50" r="1" fill="#9b59b6"/>
                </svg>
            `;
        }
    },
    
    renderParadiseBg(layers) {
        if (layers.far) {
            layers.far.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    <polygon points="0,200 60,100 140,120 220,90 300,110 400,80 400,200" fill="#a8e06a" opacity="0.7"/>
                </svg>
            `;
        }
        if (layers.mid) {
            layers.mid.innerHTML = `
                <svg viewBox="0 0 400 200" preserveAspectRatio="none" style="width:100%;height:100%">
                    ${[50, 150, 250, 350].map((x, i) => `
                        <ellipse cx="${x}" cy="${120 + i * 5}" rx="25" ry="10" fill="#ffc0cb" opacity="0.8"/>
                        <ellipse cx="${x - 10}" cy="${110 + i * 5}" rx="18" ry="8" fill="#ffd4e0"/>
                    `).join('')}
                </svg>
            `;
        }
    },
    
    // カラー操作
    darken(color, amount) {
        const rgb = Renderer.hexToRgb(color);
        if (!rgb) return color;
        return Renderer.rgbToHex(
            Math.max(0, Math.floor(rgb.r * (1 - amount))),
            Math.max(0, Math.floor(rgb.g * (1 - amount))),
            Math.max(0, Math.floor(rgb.b * (1 - amount)))
        );
    },
    
    lighten(color, amount) {
        const rgb = Renderer.hexToRgb(color);
        if (!rgb) return color;
        return Renderer.rgbToHex(
            Math.min(255, Math.floor(rgb.r + (255 - rgb.r) * amount)),
            Math.min(255, Math.floor(rgb.g + (255 - rgb.g) * amount)),
            Math.min(255, Math.floor(rgb.b + (255 - rgb.b) * amount))
        );
    },
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },
    
    rgbToHex(r, g, b) {
        return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    }
};

window.Renderer = Renderer;
