/* ============================================================
   一円の奇跡 - modals.js
   モーダル・ダイアログ制御
   ============================================================ */

const Modals = {
    confirm(title, message, onConfirm, onCancel = null) {
        const overlay = document.getElementById('modal-overlay');
        const content = document.getElementById('modal-content');
        if (!overlay || !content) return;
        
        content.innerHTML = `
            <div class="modal-title">${title}</div>
            <div class="modal-body">${message}</div>
            <div class="modal-buttons">
                <button class="btn btn-ghost" id="modal-cancel">キャンセル</button>
                <button class="btn btn-primary" id="modal-confirm">OK</button>
            </div>
        `;
        
        overlay.classList.add('active');
        
        const close = () => {
            overlay.classList.remove('active');
        };
        
        document.getElementById('modal-cancel').addEventListener('click', () => {
            AudioSystem.playSE('button');
            close();
            if (onCancel) onCancel();
        });
        document.getElementById('modal-confirm').addEventListener('click', () => {
            AudioSystem.playSE('button');
            close();
            if (onConfirm) onConfirm();
        });
    },
    
    alert(title, message, onClose = null) {
        const overlay = document.getElementById('modal-overlay');
        const content = document.getElementById('modal-content');
        if (!overlay || !content) return;
        
        content.innerHTML = `
            <div class="modal-title">${title}</div>
            <div class="modal-body">${message}</div>
            <div class="modal-buttons">
                <button class="btn btn-primary" id="modal-ok">OK</button>
            </div>
        `;
        
        overlay.classList.add('active');
        document.getElementById('modal-ok').addEventListener('click', () => {
            AudioSystem.playSE('button');
            overlay.classList.remove('active');
            if (onClose) onClose();
        });
    },
    
    close() {
        const overlay = document.getElementById('modal-overlay');
        if (overlay) overlay.classList.remove('active');
    }
};

window.Modals = Modals;
