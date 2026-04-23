/* ============================================================
   一円の奇跡 - storage.js
   LocalStorageを使ったセーブ/ロード
   ============================================================ */

const STORAGE_KEY = 'penny_hero_save_v1';
const SETTINGS_KEY = 'penny_hero_settings_v1';

const Storage = {
    // セーブデータ保存
    save(data) {
        try {
            const json = JSON.stringify(data);
            localStorage.setItem(STORAGE_KEY, json);
            return true;
        } catch (e) {
            console.error('セーブ失敗:', e);
            return false;
        }
    },
    
    // セーブデータ読込
    load() {
        try {
            const json = localStorage.getItem(STORAGE_KEY);
            if (!json) return null;
            return JSON.parse(json);
        } catch (e) {
            console.error('ロード失敗:', e);
            return null;
        }
    },
    
    // セーブデータ存在確認
    hasSave() {
        return localStorage.getItem(STORAGE_KEY) !== null;
    },
    
    // セーブデータ削除
    clear() {
        localStorage.removeItem(STORAGE_KEY);
    },
    
    // 設定保存
    saveSettings(settings) {
        try {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        } catch (e) {}
    },
    
    // 設定読込
    loadSettings() {
        try {
            const json = localStorage.getItem(SETTINGS_KEY);
            if (!json) return Storage.getDefaultSettings();
            return { ...Storage.getDefaultSettings(), ...JSON.parse(json) };
        } catch (e) {
            return Storage.getDefaultSettings();
        }
    },
    
    getDefaultSettings() {
        return {
            bgm: true,
            se: true,
            bgmVolume: 50,
            seVolume: 70,
            damage: true,
            particles: true,
            shake: true,
            vibration: true
        };
    }
};

window.Storage = Storage;
