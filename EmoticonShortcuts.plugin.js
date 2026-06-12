/**
 * @name EmoticonShortcuts
 * @version 2.4.0
 * @author Nicepower001
 * @description Adds shortcuts... Intended for Emoticons.
 * @source local
 */

module.exports = class EmoticonShortcuts {
    constructor() {
        this.pluginName = "EmoticonShortcuts";
        this.api = new BdApi(this.pluginName);
        this.popup = null;
        this.badge = null;
        this.selectedIndex = 0;
        this.matches = [];
        this.currentTokenInfo = null;
        this.boundHandlers = {};
        this.pendingCompletions = [];

        const rawShortcuts = {
            ";aaaa": "（>﹏<)",
            ";alien": "<(*_*)>",
            ";angry": ">:(",
            ";awk": ":/",
            ";bear": "ʕ•ᴥ•ʔ",
            ";beer": "( ^_^)／□☆□＼(^_^ )",
            ";biggrin": "XD",
            ";bird": "~(˘▾˘~)",
            ";bleh": ":P",
            ";blush": "^-^",
            ";brokenheart": "</3",
            ";bruh": "-_-",
            ";bye": "(T_T)/~~~",
            ";cat": "=^.^=",
            ";cheer": "\\(^o^)/",
            ";coffee": "c[_]",
            ";confused": "(•ิ_•ิ)?",
            ";cry": "T_T",
            ";cute": "(•‿•)",
            ";dance": "♪┏(・o･)┛♪┗( ･o･)┓♪",
            ";dead": "x_x",
            ";dealwithit": "(⌐■_■)",
            ";derp": "(☞ ͡° ͜ʖ ͡°)☞",
            ";disapprove": "ಠ_ಠ",
            ";dizzy": "@_@",
            ";dog": "U・ᴥ・U",
            ";embarrassed": "(*/ω＼*)",
            ";evil": "ψ(｀∇´)ψ",
            ";facepalm": "(－‸ლ)",
            ";fightme": "ᕦ(ò_óˇ)ᕤ",
            ";fish": "<><",
            ";flip": "(╯°□°）╯︵ ┻━┻",
            ";flower": "@}->--",
            ";flex": "ᕦ(ò_óˇ)ᕤ",
            ";ghost": "‹‹(●´꒳`)››",
            ";gimme": "༼ つ ◕_◕ ༽つ",
            ";grin": ":D",
            ";happy": "^_^",
            ";heart": "<3",
            ";hello": "(￣▽￣)ノ",
            ";hi": "(￣▽￣)ノ",
            ";hide": "|ω•`)",
            ";hmmm": "-_-",
            ";huh": "o_O",
            ";hug": "(づ｡◕‿‿◕｡)づ",
            ";idk": "¯\\_(ツ)_/¯",
            ";kirby": "('o')",
            ";kiss": "( ˘ ³˘)♥",
            ";lenny": "( ͡° ͜ʖ ͡°)",
            ";look": "(☞ﾟヮﾟ)☞",
            ";mad": ">:(",
            ";magic": "ヽ(•‿•)ノ",
            ";meh": ":|",
            ";moin": "ᕕ( ᐛ )ᕗ",
            ";mouse": "<:3 )~~~",
            ";music": "d(^o^)b",
            ";nervous": "(>_<)",
            ";no": "n",
            ";nope": "ヾ( ￣O￣)ツ",
            ";ok": "(•̀ᴗ•́)و ̑̑",
            ";owo": "owo",
            ";panic": "⊙﹏⊙",
            ";party": "ヽ(⌐■_■)ノ♪♬",
            ";peace": "V(^_^)V",
            ";peek": "|･ω･)",
            ";pls": "(｡-人-｡)",
            ";point": "☜(ﾟヮﾟ☜)",
            ";pointdown": "☟(ﾟヮﾟ☟)",
            ";pointup": "☝(ﾟヮﾟ☝)",
            ";pray": "(-人-)",
            ";putback": "┬─┬ ノ( ゜-゜ノ)",
            ";rabbit": "(\"⌒∇⌒\")",
            ";rage": "ლ(ಠ益ಠ)ლ",
            ";robot": "[::]",
            ";run": "ᕕ( ᐛ )ᕗ",
            ";sad": ":(",
            ";salute": "(￣^￣)ゞ",
            ";shrug": "¯\\_(ツ)_/¯",
            ";sleep": "(∪｡∪)｡｡｡zzz",
            ";sleepy": "(-_-) zzz",
            ";smile": ":)",
            ";smug": "¬‿¬",
            ";snowman": "*<|:-)",
            ";sob": "Q_Q",
            ";sparkle": "*:･ﾟ✧",
            ";star": "★",
            ";stare": "ಠ‿ಠ",
            ";strong": "ᕙ(⇀‸↼‶)ᕗ",
            ";superhappy": "^o^",
            ";surprised": "(°o°)",
            ";sus": "ಠಿ_ಠ",
            ";sweat": "(^_^;)",
            ";tableflip": "(╯°□°）╯︵ ┻━┻",
            ";tea": "( ^-^)_旦\"\"",
            ";thumbsdown": "(n)",
            ";thumbsup": "(y)",
            ";tongue": ":P",
            ";uff": "(；⌣̀_⌣́)",
            ";unflip": "┬─┬ ノ( ゜-゜ノ)",
            ";uwu": "uwu",
            ";wave": "(｡･ω･)ﾉﾞ",
            ";whatever": "¯\\_(ツ)_/¯",
            ";wink": ";)",
            ";wizard": "<]:^)",
            ";worried": "(._.)",
            ";wtf": "O_o",
            ";yay": "ヽ(✿ﾟ▽ﾟ)ノ",
            ";yes": "y"
        };

        this.shortcuts = Object.fromEntries(Object.entries(rawShortcuts).sort((a, b) => a[0].localeCompare(b[0])));
    }

    start() {
        this.injectStyles();
        this.patchSendMessage();
        this.createPopup();
        this.createBadge();
        this.bindEvents();
        BdApi.UI.showToast("[EmoticonShortcuts] Loaded", {type: "success"});
    }

    stop() {
        try { this.api.Patcher.unpatchAll(); } catch (_) {}
        this.unbindEvents();
        this.removePopup();
        this.removeBadge();
        BdApi.DOM.removeStyle(this.pluginName);
        BdApi.UI.showToast("[EmoticonShortcuts] Stopped", {type: "info"});
    }

    patchSendMessage() {
        const Filters = BdApi.Webpack.Filters;
        const MessageActions = BdApi.Webpack.getModule(Filters.byKeys("sendMessage", "editMessage"), {searchExports: true});

        if (!MessageActions || typeof MessageActions.sendMessage !== "function") {
            console.error(`[${this.pluginName}] Could not find sendMessage module.`);
            BdApi.UI.showToast("[EmoticonShortcuts] Couldn't hook sendMessage", {type: "error"});
            return;
        }

        this.api.Patcher.before(MessageActions, "sendMessage", (_, args) => {
            const payload = args.find(arg => arg && typeof arg === "object" && typeof arg.content === "string");
            if (!payload) return;

            payload.content = this.applyPendingCompletions(payload.content);
            payload.content = this.replaceShortcuts(payload.content);
            this.clearPendingCompletions();
        });
    }

    bindEvents() {
        this.boundHandlers.onInput = () => this.updateSuggestions();
        this.boundHandlers.onKeyDown = (e) => this.handleKeyDown(e);
        this.boundHandlers.onClick = () => setTimeout(() => this.updateSuggestions(), 0);
        this.boundHandlers.onSelection = () => this.updateSuggestions();
        this.boundHandlers.onFocusIn = () => setTimeout(() => this.updateSuggestions(), 0);
        this.boundHandlers.onResize = () => { this.positionPopup(); this.positionBadge(); };

        document.addEventListener("input", this.boundHandlers.onInput, true);
        document.addEventListener("keydown", this.boundHandlers.onKeyDown, true);
        document.addEventListener("click", this.boundHandlers.onClick, true);
        document.addEventListener("selectionchange", this.boundHandlers.onSelection, true);
        document.addEventListener("focusin", this.boundHandlers.onFocusIn, true);
        window.addEventListener("resize", this.boundHandlers.onResize, true);
    }

    unbindEvents() {
        document.removeEventListener("input", this.boundHandlers.onInput, true);
        document.removeEventListener("keydown", this.boundHandlers.onKeyDown, true);
        document.removeEventListener("click", this.boundHandlers.onClick, true);
        document.removeEventListener("selectionchange", this.boundHandlers.onSelection, true);
        document.removeEventListener("focusin", this.boundHandlers.onFocusIn, true);
        window.removeEventListener("resize", this.boundHandlers.onResize, true);
    }

    injectStyles() {
        BdApi.DOM.addStyle(this.pluginName, `
            .es-popup {
                position: fixed;
                z-index: 999999;
                min-width: 380px;
                max-width: 620px;
                max-height: 420px;
                overflow-y: auto;
                background: var(--background-floating, #111214);
                border: 1px solid rgba(255,255,255,0.14);
                border-radius: 10px;
                box-shadow: 0 12px 34px rgba(0,0,0,0.45);
                padding: 8px;
            }
            .es-badge {
                position: fixed;
                z-index: 999998;
                background: rgba(88, 101, 242, 0.20);
                border: 1px solid rgba(88, 101, 242, 0.55);
                color: var(--header-primary, #fff);
                border-radius: 8px;
                padding: 10px 12px;
                font-size: 13px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.32);
                backdrop-filter: blur(6px);
                max-width: 620px;
            }
            .es-badge b { color: #fff; }
            .es-queue-list { margin-top: 6px; display: flex; flex-wrap: wrap; gap: 6px; }
            .es-queue-pill {
                background: rgba(255,255,255,0.08);
                border: 1px solid rgba(255,255,255,0.10);
                border-radius: 999px;
                padding: 4px 8px;
                color: var(--text-normal, #dcddde);
                font-size: 12px;
            }
            .es-hidden { display: none !important; }
            .es-item {
                display: flex; align-items: center; gap: 12px;
                padding: 10px 12px; border-radius: 8px; cursor: pointer;
            }
            .es-item:hover, .es-item.es-selected { background: rgba(88,101,242,0.22); }
            .es-key {
                min-width: 140px; color: var(--header-primary, #fff);
                font-weight: 700; font-size: 14px; font-family: Consolas, "Courier New", monospace;
            }
            .es-value {
                color: var(--text-normal, #dcddde);
                font-size: 15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .es-hint {
                padding: 6px 10px 8px; color: var(--text-muted, #a3a6aa); font-size: 12px;
                border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 6px;
            }
        `);
    }

    createPopup() {
        this.popup = document.createElement("div");
        this.popup.className = "es-popup es-hidden";
        this.popup.addEventListener("mousedown", (e) => {
            const item = e.target.closest(".es-item");
            if (!item) return;
            e.preventDefault();
            this.selectedIndex = Number(item.dataset.index) || 0;
            this.acceptSuggestion();
        });
        document.body.appendChild(this.popup);
    }

    removePopup() {
        if (this.popup && this.popup.parentNode) this.popup.parentNode.removeChild(this.popup);
        this.popup = null;
        this.matches = [];
        this.currentTokenInfo = null;
    }

    createBadge() {
        this.badge = document.createElement("div");
        this.badge.className = "es-badge es-hidden";
        document.body.appendChild(this.badge);
    }

    removeBadge() {
        if (this.badge && this.badge.parentNode) this.badge.parentNode.removeChild(this.badge);
        this.badge = null;
    }

    showPopup() {
        if (!this.popup) return;
        this.popup.classList.remove("es-hidden");
        this.positionPopup();
    }

    hidePopup() {
        if (!this.popup) return;
        this.popup.classList.add("es-hidden");
        this.matches = [];
        this.currentTokenInfo = null;
    }

    showBadge() {
        if (!this.badge) return;
        if (!this.pendingCompletions.length) {
            this.hideBadge();
            return;
        }

        const editor = this.getCurrentEditor();
        const slotCount = editor ? this.getShortcutSlots(this.getEditorText(editor)).length : this.pendingCompletions.length;
        const latest = this.pendingCompletions[this.pendingCompletions.length - 1];
        const pills = this.pendingCompletions.map(item => `<span class="es-queue-pill">#${item.slotIndex + 1}: ${this.escapeHtml(item.full)} → ${this.escapeHtml(item.value)}</span>`).join("");

        this.badge.innerHTML = `
            <div><b>Slots used:</b> ${this.pendingCompletions.length}/${slotCount}</div>
            <div style="margin-top:4px;opacity:.9;">Last selected: slot #${latest.slotIndex + 1} → ${this.escapeHtml(latest.full)} → ${this.escapeHtml(latest.value)}</div>
            <div style="margin-top:4px;opacity:.75;">Move the caret to another ; token to assign a different emoticon.</div>
            <div class="es-queue-list">${pills}</div>
        `;

        this.badge.classList.remove("es-hidden");
        this.positionBadge();
    }

    hideBadge() {
        if (!this.badge) return;
        this.badge.classList.add("es-hidden");
    }

    positionPopup() {
        if (!this.popup || this.popup.classList.contains("es-hidden")) return;
        const editor = this.getCurrentEditor();
        if (!editor) return;
        const rect = editor.getBoundingClientRect();
        const width = Math.max(380, Math.min(620, rect.width));
        this.popup.style.width = `${width}px`;
        this.popup.style.left = `${Math.max(8, rect.left)}px`;
        const desiredTop = rect.top - this.popup.offsetHeight - 8;
        this.popup.style.top = `${desiredTop > 8 ? desiredTop : rect.bottom + 8}px`;
    }

    positionBadge() {
        if (!this.badge || this.badge.classList.contains("es-hidden")) return;
        const editor = this.getCurrentEditor();
        if (!editor) return;
        const rect = editor.getBoundingClientRect();
        const width = Math.max(380, Math.min(620, rect.width));
        this.badge.style.width = `${width}px`;
        this.badge.style.left = `${Math.max(8, rect.left)}px`;
        const height = this.badge.offsetHeight || 70;
        this.badge.style.top = `${rect.top - height - 8 > 8 ? rect.top - height - 8 : rect.bottom + 4}px`;
    }

    updateSuggestions() {
        const editor = this.getCurrentEditor();
        if (!editor) {
            this.hidePopup();
            this.hideBadge();
            return;
        }

        if (this.pendingCompletions.length) this.showBadge();
        else this.hideBadge();

        const info = this.getTokenInfoBeforeCaret(editor);
        if (!info || !info.token || !info.token.startsWith(";")) {
            this.hidePopup();
            return;
        }

        this.currentTokenInfo = info;
        const tokenLower = info.token.toLowerCase();
        const list = Object.entries(this.shortcuts)
            .filter(([key]) => key.toLowerCase().startsWith(tokenLower))
            .slice(0, 10);

        if (!list.length) {
            this.hidePopup();
            return;
        }

        this.matches = list;
        this.selectedIndex = Math.min(this.selectedIndex, list.length - 1);
        this.renderPopup(info);
        this.showPopup();
    }

    renderPopup(info) {
        if (!this.popup) return;
        const slotLabel = info && Number.isInteger(info.slotIndex) ? `slot #${info.slotIndex + 1}` : `current token`;
        const hint = `<div class="es-hint">Tab = assign to ${slotLabel} • Enter = send normally • ↑ ↓ = navigate • ${this.matches.length} result${this.matches.length === 1 ? "" : "s"}</div>`;
        const items = this.matches.map(([key, value], index) => {
            const selected = index === this.selectedIndex ? " es-selected" : "";
            return `<div class="es-item${selected}" data-index="${index}"><div class="es-key">${this.escapeHtml(key)}</div><div class="es-value">${this.escapeHtml(value)}</div></div>`;
        }).join("");
        this.popup.innerHTML = hint + items;
        this.positionPopup();
    }

    handleKeyDown(e) {
        if (e.key === "Escape") {
            this.hidePopup();
            this.clearPendingCompletions();
            this.hideBadge();
            return;
        }

        if (!this.popup || this.popup.classList.contains("es-hidden") || !this.matches.length) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                this.selectedIndex = (this.selectedIndex + 1) % this.matches.length;
                this.renderPopup(this.currentTokenInfo);
                break;
            case "ArrowUp":
                e.preventDefault();
                this.selectedIndex = (this.selectedIndex - 1 + this.matches.length) % this.matches.length;
                this.renderPopup(this.currentTokenInfo);
                break;
            case "Tab":
                e.preventDefault();
                e.stopPropagation();
                this.acceptSuggestion();
                break;
        }
    }

    acceptSuggestion() {
        if (!this.matches.length || !this.currentTokenInfo) return;

        const [full, value] = this.matches[this.selectedIndex];
        const partial = this.currentTokenInfo.token || full;
        const slotIndex = this.currentTokenInfo.slotIndex;
        if (!Number.isInteger(slotIndex) || slotIndex < 0) return;

        const newItem = {slotIndex, partial, full, value};
        const existingIndex = this.pendingCompletions.findIndex(item => item.slotIndex === slotIndex);
        if (existingIndex >= 0) this.pendingCompletions[existingIndex] = newItem;
        else this.pendingCompletions.push(newItem);

        this.pendingCompletions.sort((a, b) => a.slotIndex - b.slotIndex);
        this.hidePopup();
        this.showBadge();
    }

    clearPendingCompletions() {
        this.pendingCompletions = [];
        this.hideBadge();
    }

    applyPendingCompletions(content) {
        if (!this.pendingCompletions.length) return content;
        let output = content;
        for (const item of this.pendingCompletions) {
            output = this.replaceSlotMatch(output, item.slotIndex, item.partial, item.full);
        }
        return output;
    }

    replaceSlotMatch(content, slotIndex, expectedPartial, replacement) {
        const slots = this.getShortcutSlots(content);
        const target = slots[slotIndex];
        if (!target) return content;
        if (!target.token.toLowerCase().startsWith(String(expectedPartial).toLowerCase())) return content;
        return content.slice(0, target.start) + replacement + content.slice(target.end);
    }

    getShortcutSlots(text) {
        const slots = [];
        const regex = /(^|\s|[([{])(\;[a-zA-Z0-9_+-]*|;[a-zA-Z0-9_+-]*)(?=$|\s|[!?.,;:)}\]])/g;
        let match;
        while ((match = regex.exec(text)) !== null) {
            const prefix = match[1] || "";
            const token = match[2];
            const start = match.index + prefix.length;
            const end = start + token.length;
            slots.push({token, start, end});
        }
        return slots;
    }

    getEditorText(editor) {
        return editor.innerText || editor.textContent || "";
    }

    getCurrentEditor() {
        const active = document.activeElement;
        if (this.isEditor(active)) return active;
        if (active && typeof active.closest === "function") {
            const found = active.closest('div[role="textbox"][contenteditable="true"]');
            if (found) return found;
        }
        const sel = window.getSelection();
        if (sel && sel.anchorNode) {
            const node = sel.anchorNode.nodeType === Node.ELEMENT_NODE ? sel.anchorNode : sel.anchorNode.parentElement;
            const found = node && node.closest ? node.closest('div[role="textbox"][contenteditable="true"]') : null;
            if (found) return found;
        }
        return null;
    }

    isEditor(el) {
        return !!(el && el.matches && el.matches('div[role="textbox"][contenteditable="true"]'));
    }

    getTokenInfoBeforeCaret(editor) {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return null;
        const range = sel.getRangeAt(0);
        if (!editor.contains(range.endContainer)) return null;

        const pre = range.cloneRange();
        pre.selectNodeContents(editor);
        pre.setEnd(range.endContainer, range.endOffset);
        const textBefore = pre.toString();
        const match = textBefore.match(/(?:^|\s)(;[a-zA-Z0-9_+-]*)$/);
        if (!match) return null;

        const token = match[1];
        const slotsBeforeCaret = this.getShortcutSlots(textBefore);
        const slotIndex = slotsBeforeCaret.length - 1;
        return {token, textBefore, slotIndex};
    }

    replaceShortcuts(content) {
        const entries = Object.entries(this.shortcuts).sort((a, b) => b[0].length - a[0].length);
        for (const [trigger, replacement] of entries) {
            const escaped = this.escapeRegExp(trigger);
            const regex = new RegExp(`(^|\\s|[([{])${escaped}(?=$|\\s|[!?.,;:)}\\]])`, "g");
            content = content.replace(regex, (m, prefix) => `${prefix}${replacement}`);
        }
        return content;
    }

    escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
};
