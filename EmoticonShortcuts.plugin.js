/**
 * @name EmoticonShortcuts
 * @version 1.0.0
 * @author Nicepower001
 * @description Replaces shortcuts like ;shrug with emoticons before sending messages.
 * @source local
 */

module.exports = class EmoticonShortcuts {
    constructor() {
        this.pluginName = "EmoticonShortcuts";
        this.api = new BdApi(this.pluginName);
        this.popup = null;
        this.selectedIndex = 0;
        this.matches = [];
        this.currentToken = "";
        this.boundHandlers = {};

        this.shortcuts = {
            ";smile": ":)",
            ";sad": ":(",
            ";grin": ":D",
            ";biggrin": "XD",
            ";wink": ";)",
            ";tongue": ":P",
            ";bleh": ":P",
            ";awk": ":/",
            ";meh": ":|",
            ";angry": ">:(",
            ";mad": ">:(",
            ";cry": "T_T",
            ";sob": "Q_Q",
            ";dead": "x_x",
            ";dizzy": "@_@",
            ";happy": "^_^",
            ";superhappy": "^o^",
            ";blush": "^-^",
            ";huh": "o_O",
            ";wtf": "O_o",
            ";hmmm": "-_-",
            ";sleepy": "(-_-) zzz",
            ";shock": "O_O",
            ";surprised": "(°o°)",
            ";worried": "(._.)",
            ";sweat": "(^_^;)",
            ";nervous": "(>_<)",
            ";embarrassed": "(*/ω＼*)",
            ";confused": "(•ิ_•ิ)?",
            ";disapprove": "ಠ_ಠ",
            ";stare": "ಠ‿ಠ",
            ";sus": "ಠಿ_ಠ",
            ";facepalm": "(－‸ლ)",
            ";shrug": "¯\\_(ツ)_/¯",
            ";idk": "¯\\_(ツ)_/¯",
            ";whatever": "¯\\_(ツ)_/¯",
            ";tableflip": "(╯°□°）╯︵ ┻━┻",
            ";flip": "(╯°□°）╯︵ ┻━┻",
            ";unflip": "┬─┬ ノ( ゜-゜ノ)",
            ";putback": "┬─┬ ノ( ゜-゜ノ)",
            ";rage": "ლ(ಠ益ಠ)ლ",
            ";fightme": "ᕦ(ò_óˇ)ᕤ",
            ";strong": "ᕙ(⇀‸↼‶)ᕗ",
            ";flex": "ᕦ(ò_óˇ)ᕤ",
            ";run": "ᕕ( ᐛ )ᕗ",
            ";wave": "(｡･ω･)ﾉﾞ",
            ";hello": "(￣▽￣)ノ",
            ";bye": "(T_T)/~~~",
            ";hi": "(￣▽￣)ノ",
            ";cheer": "\\(^o^)/",
            ";yay": "ヽ(✿ﾟ▽ﾟ)ノ",
            ";party": "ヽ(⌐■_■)ノ♪♬",
            ";dance": "♪┏(・o･)┛♪┗( ･o･)┓♪",
            ";music": "d(^o^)b",
            ";peace": "V(^_^)V",
            ";thumbsup": "(y)",
            ";thumbsdown": "(n)",
            ";ok": "(•̀ᴗ•́)و ̑̑",
            ";nope": "ヾ( ￣O￣)ツ",
            ";yes": "y",
            ";no": "n",
            ";look": "(☞ﾟヮﾟ)☞",
            ";point": "☜(ﾟヮﾟ☜)",
            ";pointup": "☝(ﾟヮﾟ☝)",
            ";pointdown": "☟(ﾟヮﾟ☟)",
            ";lenny": "( ͡° ͜ʖ ͡°)",
            ";gimme": "༼ つ ◕_◕ ༽つ",
            ";hug": "(づ｡◕‿‿◕｡)づ",
            ";kiss": "( ˘ ³˘)♥",
            ";heart": "<3",
            ";brokenheart": "</3",
            ";sparkle": "*:･ﾟ✧",
            ";star": "★",
            ";flower": "@}->--",
            ";coffee": "c[_]",
            ";tea": "( ^-^)_旦\"\"",
            ";beer": "( ^_^)／□☆□＼(^_^ )",
            ";snowman": "*<|:-)",
            ";wizard": "<]:^)",
            ";robot": "[::]",
            ";alien": "<(*_*)>",
            ";ghost": "‹‹(●´꒳`)››",
            ";cat": "=^.^=",
            ";bear": "ʕ•ᴥ•ʔ",
            ";dog": "U・ᴥ・U",
            ";rabbit": "(\"⌒∇⌒\")",
            ";mouse": "<:3 )~~~",
            ";fish": "<><",
            ";bird": "~(˘▾˘~)",
            ";kirby": "('o')",
            ";cute": "(•‿•)",
            ";smug": "¬‿¬",
            ";evil": "ψ(｀∇´)ψ",
            ";panic": "⊙﹏⊙",
            ";aaaa": "（>﹏<)",
            ";bruh": "-_-",
            ";moin": "ᕕ( ᐛ )ᕗ",
            ";uff": "(；⌣̀_⌣́)",
            ";pls": "(｡-人-｡)",
            ";pray": "(-人-)",
            ";sleep": "(∪｡∪)｡｡｡zzz",
            ";peek": "|･ω･)",
            ";hide": "|ω•`)",
            ";derp": "(☞ ͡° ͜ʖ ͡°)☞",
            ";magic": "ヽ(•‿•)ノ",
            ";salute": "(￣^￣)ゞ",
            ";dealwithit": "(⌐■_■)",
            ";owo": "owo",
            ";uwu": "uwu"
        };
    }

    start() {
        this.injectStyles();
        this.patchSendMessage();
        this.createPopup();
        this.bindEvents();
        BdApi.UI.showToast("[EmoticonShortcuts] Loaded", { type: "success" });
    }

    stop() {
        try {
            this.api.Patcher.unpatchAll();
        } catch (_) {}

        this.unbindEvents();
        this.removePopup();
        BdApi.DOM.removeStyle(this.pluginName);
        BdApi.UI.showToast("[EmoticonShortcuts] Stopped", { type: "info" });
    }

    patchSendMessage() {
        const Filters = BdApi.Webpack.Filters;
        const MessageActions = BdApi.Webpack.getModule(
            Filters.byKeys("sendMessage", "editMessage"),
            { searchExports: true }
        );

        if (!MessageActions || typeof MessageActions.sendMessage !== "function") {
            console.error(`[${this.pluginName}] Could not find sendMessage module.`);
            BdApi.UI.showToast("[EmoticonShortcuts] Couldn't hook sendMessage", { type: "error" });
            return;
        }

        this.api.Patcher.before(MessageActions, "sendMessage", (_, args) => {
            const payload = args.find(arg => arg && typeof arg === "object" && typeof arg.content === "string");
            if (!payload || typeof payload.content !== "string") return;
            payload.content = this.replaceShortcuts(payload.content);
        });
    }

    bindEvents() {
        this.boundHandlers.onInput = () => this.updateSuggestions();
        this.boundHandlers.onKeyDown = (e) => this.handleKeyDown(e);
        this.boundHandlers.onClick = () => setTimeout(() => this.updateSuggestions(), 0);
        this.boundHandlers.onSelection = () => this.updateSuggestions();
        this.boundHandlers.onFocusIn = () => setTimeout(() => this.updateSuggestions(), 0);
        this.boundHandlers.onResize = () => this.positionPopup();

        document.addEventListener("input", this.boundHandlers.onInput, true);
        document.addEventListener("keydown", this.boundHandlers.onKeyDown, true);
        document.addEventListener("click", this.boundHandlers.onClick, true);
        document.addEventListener("selectionchange", this.boundHandlers.onSelection, true);
        document.addEventListener("focusin", this.boundHandlers.onFocusIn, true);
        window.addEventListener("resize", this.boundHandlers.onResize, true);
    }

    unbindEvents() {
        if (!this.boundHandlers) return;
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
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 10px;
        box-shadow: 0 12px 34px rgba(0, 0, 0, 0.45);
        padding: 8px;
        opacity: 1;
      }

      .es-hidden {
        display: none !important;
      }

      .es-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        border-radius: 8px;
        cursor: pointer;
      }

      .es-item:hover,
      .es-item.es-selected {
        background: rgba(88, 101, 242, 0.22);
      }

      .es-key {
        min-width: 140px;
        color: var(--header-primary, #ffffff);
        font-weight: 700;
        font-size: 14px;
        font-family: Consolas, "Courier New", monospace;
      }

      .es-value {
        color: var(--text-normal, #dcddde);
        font-size: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .es-hint {
        padding: 6px 10px 8px;
        color: var(--text-muted, #a3a6aa);
        font-size: 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        margin-bottom: 6px;
      }

      .es-popup::-webkit-scrollbar {
        width: 8px;
      }

      .es-popup::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.18);
        border-radius: 999px;
      }
    `);
    }



    createPopup() {
        if (this.popup) return;

        this.popup = document.createElement("div");
        this.popup.className = "es-popup es-hidden";
        this.popup.addEventListener("mousedown", (e) => {
            const item = e.target.closest(".es-item");
            if (!item) return;
            e.preventDefault();
            const index = Number(item.dataset.index);
            this.selectedIndex = index;
            this.acceptSuggestion();
        });

        document.body.appendChild(this.popup);
    }

    removePopup() {
        if (this.popup && this.popup.parentNode) this.popup.parentNode.removeChild(this.popup);
        this.popup = null;
        this.matches = [];
        this.currentToken = "";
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
        this.currentToken = "";
    }

    positionPopup() {
        if (!this.popup || this.popup.classList.contains("es-hidden")) return;
        const editor = this.getCurrentEditor();
        if (!editor) return;

        const rect = editor.getBoundingClientRect();
        const width = Math.max(320, Math.min(520, rect.width));
        this.popup.style.width = `${width}px`;
        this.popup.style.left = `${Math.max(8, rect.left)}px`;

        const desiredTop = rect.top - this.popup.offsetHeight - 8;
        if (desiredTop > 8) this.popup.style.top = `${desiredTop}px`;
        else this.popup.style.top = `${rect.bottom + 8}px`;
    }

    updateSuggestions() {
        const editor = this.getCurrentEditor();
        if (!editor) {
            this.hidePopup();
            return;
        }

        const info = this.getTokenBeforeCaret(editor);
        if (!info || !info.token || !info.token.startsWith(";")) {
            this.hidePopup();
            return;
        }

        this.currentToken = info.token;
        const tokenLower = info.token.toLowerCase();

        const list = Object.entries(this.shortcuts)
            .filter(([key]) => key.toLowerCase().startsWith(tokenLower))
            .sort((a, b) => a[0].localeCompare(b[0]))
            .slice(0, 10);

        if (!list.length) {
            this.hidePopup();
            return;
        }

        this.matches = list;
        if (this.selectedIndex >= list.length) this.selectedIndex = 0;
        this.renderPopup();
        this.showPopup();
    }

    renderPopup() {
        if (!this.popup) return;

        const exactMatchTyped = this.isExactShortcutToken(this.currentToken);

        const hint = `<div class="es-hint">${
            exactMatchTyped
                ? "Enter = send • Tab = complete • ↑ ↓ = navigate"
                : "Tab / Enter = complete • ↑ ↓ = navigate"
        } • ${this.matches.length} result${this.matches.length === 1 ? "" : "s"}</div>`;

        const items = this.matches.map(([key, value], index) => {
            const selected = index === this.selectedIndex ? " es-selected" : "";
            return `<div class="es-item${selected}" data-index="${index}">
            <div class="es-key">${this.escapeHtml(key)}</div>
            <div class="es-value">${this.escapeHtml(value)}</div>
        </div>`;
        }).join("");

        this.popup.innerHTML = hint + items;
        this.positionPopup();
    }

    handleKeyDown(e) {
        if (!this.popup || this.popup.classList.contains("es-hidden") || !this.matches.length) return;

        const editor = this.getCurrentEditor();
        if (!editor) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                this.selectedIndex = (this.selectedIndex + 1) % this.matches.length;
                this.renderPopup();
                break;

            case "ArrowUp":
                e.preventDefault();
                this.selectedIndex = (this.selectedIndex - 1 + this.matches.length) % this.matches.length;
                this.renderPopup();
                break;

            case "Tab":
                e.preventDefault();
                e.stopPropagation();
                this.acceptSuggestion();
                break;

            case "Escape":
                this.hidePopup();
                break;

        }
    }


    isExactShortcutToken(token) {
        return !!token && Object.prototype.hasOwnProperty.call(this.shortcuts, token);
    }

    acceptSuggestion() {
        const editor = this.getCurrentEditor();
        if (!editor || !this.matches.length) return;

        const [targetKey] = this.matches[this.selectedIndex];
        this.replaceTokenBeforeCaret(editor, targetKey);

        this.hidePopup();

        setTimeout(() => this.updateSuggestions(), 0);
    }

    getCurrentEditor() {
        const active = document.activeElement;
        if (this.isEditor(active)) return active;
        if (active && typeof active.closest === "function") {
            const closest = active.closest('div[role="textbox"][contenteditable="true"]');
            if (closest) return closest;
        }

        const sel = window.getSelection();
        if (sel && sel.anchorNode) {
            const node = sel.anchorNode.nodeType === Node.ELEMENT_NODE ? sel.anchorNode : sel.anchorNode.parentElement;
            if (node) {
                const closest = node.closest?.('div[role="textbox"][contenteditable="true"]');
                if (closest) return closest;
            }
        }

        return null;
    }

    replaceTokenBeforeCaret(editor, replacementText) {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return false;

        const range = sel.getRangeAt(0);
        if (!editor.contains(range.endContainer)) return false;

        const pre = range.cloneRange();
        pre.selectNodeContents(editor);
        pre.setEnd(range.endContainer, range.endOffset);
        const textBefore = pre.toString();

        const match = textBefore.match(/(?:^|\s)(;[a-zA-Z0-9_+-]*)$/);
        if (!match) return false;

        const token = match[1];
        const tokenLength = token.length;

        const tokenRange = this.createRangeForLastCharacters(editor, tokenLength);
        if (!tokenRange) return false;

        tokenRange.deleteContents();

        const textNode = document.createTextNode(replacementText);
        tokenRange.insertNode(textNode);

        const newRange = document.createRange();
        newRange.setStartAfter(textNode);
        newRange.collapse(true);

        sel.removeAllRanges();
        sel.addRange(newRange);

        editor.dispatchEvent(new InputEvent("input", {
            bubbles: true,
            cancelable: true,
            data: replacementText,
            inputType: "insertText"
        }));

        return true;
    }

    createRangeForLastCharacters(editor, charCount) {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return null;

        const currentRange = sel.getRangeAt(0);
        if (!editor.contains(currentRange.endContainer)) return null;

        const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT, null);
        const textNodes = [];
        let node;

        while ((node = walker.nextNode())) {
            textNodes.push(node);
        }

        if (!textNodes.length) return null;

        const pre = currentRange.cloneRange();
        pre.selectNodeContents(editor);
        pre.setEnd(currentRange.endContainer, currentRange.endOffset);
        const totalBeforeCaret = pre.toString().length;

        const startIndex = totalBeforeCaret - charCount;
        if (startIndex < 0) return null;

        let accumulated = 0;
        let startNode = null;
        let startOffset = 0;
        let endNode = null;
        let endOffset = 0;

        for (const textNode of textNodes) {
            const len = textNode.textContent.length;

            if (!startNode && startIndex <= accumulated + len) {
                startNode = textNode;
                startOffset = Math.max(0, startIndex - accumulated);
            }

            if (totalBeforeCaret <= accumulated + len) {
                endNode = textNode;
                endOffset = Math.max(0, totalBeforeCaret - accumulated);
                break;
            }

            accumulated += len;
        }

        if (!startNode || !endNode) return null;

        const range = document.createRange();
        range.setStart(startNode, startOffset);
        range.setEnd(endNode, endOffset);
        return range;
    }

    isEditor(el) {
        return !!(el && el.matches && el.matches('div[role="textbox"][contenteditable="true"]'));
    }

    getTokenBeforeCaret(editor) {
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

        return { token: match[1], textBefore };
    }

    replaceShortcuts(content) {
        const entries = Object.entries(this.shortcuts)
            .sort((a, b) => b[0].length - a[0].length);

        for (const [trigger, replacement] of entries) {
            const escaped = this.escapeRegExp(trigger);
            const regex = new RegExp(`(^|\\s|[([{])${escaped}(?=$|\\s|[!?.,;:)}\\]])`, "g");
            content = content.replace(regex, (match, prefix) => `${prefix}${replacement}`);
        }

        return content;
    }

    escapeRegExp(str) {
        return str.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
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