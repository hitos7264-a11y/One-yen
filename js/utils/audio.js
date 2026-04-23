/* ============================================================
   一円の奇跡 - audio.js
   Web Audio APIによるサウンド生成
   ============================================================ */

const AudioSystem = {
    context: null,
    bgmNode: null,
    bgmGain: null,
    bgmOsc: null,
    settings: { bgm: true, se: true, bgmVolume: 0.3, seVolume: 0.5 },
    
    init() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.context = new AudioContext();
        } catch (e) {
            console.log('AudioContext not supported');
        }
    },
    
    resume() {
        if (this.context && this.context.state === 'suspended') {
            this.context.resume();
        }
    },
    
    applySettings(settings) {
        this.settings.bgm = settings.bgm;
        this.settings.se = settings.se;
        this.settings.bgmVolume = settings.bgmVolume / 100 * 0.4;
        this.settings.seVolume = settings.seVolume / 100 * 0.6;
        if (this.bgmGain) {
            this.bgmGain.gain.setValueAtTime(
                settings.bgm ? this.settings.bgmVolume : 0, 
                this.context.currentTime
            );
        }
    },
    
    // 効果音再生
    playSE(type) {
        if (!this.context || !this.settings.se) return;
        this.resume();
        
        const now = this.context.currentTime;
        
        switch (type) {
            case 'attack':
                this.playTone(800, 0.08, 'square', 0.2);
                break;
            case 'critical':
                this.playTone(1200, 0.15, 'sawtooth', 0.3);
                setTimeout(() => this.playTone(1600, 0.1, 'square', 0.25), 50);
                break;
            case 'hit':
                this.playNoise(0.1, 0.2);
                break;
            case 'coin':
                this.playTone(988, 0.05, 'sine', 0.15);
                setTimeout(() => this.playTone(1319, 0.1, 'sine', 0.15), 30);
                break;
            case 'levelup':
                this.playMelody([523, 659, 784, 1047], 0.12, 'triangle', 0.3);
                break;
            case 'button':
                this.playTone(600, 0.05, 'triangle', 0.15);
                break;
            case 'error':
                this.playTone(200, 0.15, 'sawtooth', 0.2);
                break;
            case 'gacha_low':
                this.playTone(400, 0.2, 'square', 0.2);
                break;
            case 'gacha_high':
                this.playMelody([523, 659, 784, 1047, 1319], 0.08, 'sine', 0.3);
                setTimeout(() => this.playTone(1568, 0.3, 'triangle', 0.35), 400);
                break;
            case 'equip':
                this.playTone(784, 0.08, 'triangle', 0.2);
                setTimeout(() => this.playTone(1047, 0.12, 'sine', 0.2), 60);
                break;
            case 'skill':
                this.playTone(440, 0.06, 'sine', 0.2);
                this.playTone(660, 0.1, 'triangle', 0.25);
                setTimeout(() => this.playTone(880, 0.15, 'sawtooth', 0.3), 80);
                break;
            case 'victory':
                this.playMelody([523, 659, 784, 1047, 1319, 1568], 0.15, 'triangle', 0.35);
                break;
            case 'gameover':
                this.playMelody([784, 659, 523, 392], 0.3, 'sine', 0.3);
                break;
            case 'boss':
                this.playNoise(0.5, 0.3);
                this.playTone(100, 0.5, 'sawtooth', 0.4);
                break;
            case 'heal':
                this.playTone(1047, 0.08, 'sine', 0.2);
                setTimeout(() => this.playTone(1319, 0.12, 'sine', 0.2), 60);
                setTimeout(() => this.playTone(1568, 0.2, 'sine', 0.25), 120);
                break;
        }
    },
    
    playTone(freq, duration, type, volume) {
        if (!this.context) return;
        const now = this.context.currentTime;
        const osc = this.context.createOscillator();
        const gain = this.context.createGain();
        
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(volume * this.settings.seVolume, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        
        osc.connect(gain);
        gain.connect(this.context.destination);
        osc.start(now);
        osc.stop(now + duration);
    },
    
    playNoise(duration, volume) {
        if (!this.context) return;
        const now = this.context.currentTime;
        const bufferSize = this.context.sampleRate * duration;
        const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const source = this.context.createBufferSource();
        const gain = this.context.createGain();
        const filter = this.context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2000, now);
        
        source.buffer = buffer;
        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.context.destination);
        
        gain.gain.setValueAtTime(volume * this.settings.seVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        
        source.start(now);
    },
    
    playMelody(notes, noteDuration, type, volume) {
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, noteDuration, type, volume), i * noteDuration * 1000);
        });
    },
    
    // BGM（シンプルなループ）
    startBGM(theme = 'town') {
        if (!this.context || !this.settings.bgm) return;
        this.stopBGM();
        this.resume();
        
        const melodies = {
            town: [523, 587, 659, 698, 784, 698, 659, 587],
            battle: [440, 523, 440, 523, 587, 523, 440, 392],
            boss: [220, 262, 220, 196, 220, 262, 330, 262],
            ending: [523, 659, 784, 1047, 784, 659, 523, 392]
        };
        
        const melody = melodies[theme] || melodies.town;
        let noteIdx = 0;
        
        this.bgmGain = this.context.createGain();
        this.bgmGain.gain.setValueAtTime(this.settings.bgmVolume, this.context.currentTime);
        this.bgmGain.connect(this.context.destination);
        
        const playNote = () => {
            if (!this.bgmGain) return;
            const now = this.context.currentTime;
            const osc = this.context.createOscillator();
            const noteGain = this.context.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(melody[noteIdx % melody.length], now);
            
            noteGain.gain.setValueAtTime(0, now);
            noteGain.gain.linearRampToValueAtTime(0.15, now + 0.05);
            noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
            
            osc.connect(noteGain);
            noteGain.connect(this.bgmGain);
            osc.start(now);
            osc.stop(now + 0.4);
            
            noteIdx++;
        };
        
        playNote();
        this.bgmInterval = setInterval(playNote, 450);
    },
    
    stopBGM() {
        if (this.bgmInterval) {
            clearInterval(this.bgmInterval);
            this.bgmInterval = null;
        }
        if (this.bgmGain) {
            try {
                this.bgmGain.disconnect();
            } catch (e) {}
            this.bgmGain = null;
        }
    },
    
    // バイブレーション
    vibrate(pattern) {
        if (navigator.vibrate) {
            navigator.vibrate(pattern);
        }
    }
};

window.AudioSystem = AudioSystem;
