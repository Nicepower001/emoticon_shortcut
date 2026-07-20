/**
 * @name EmoticonShortcuts
 * @version 2.5.0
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
        this.maxVisibleResults = 10;
        this.currentTokenInfo = null;
        this.boundHandlers = {};
        this.pendingCompletions = [];
        this.suppressNextClickUpdate = false;

        const rawShortcuts = {
            ";ss": "ß",
            ";Oe": "Ö",
            ";oE": "Ö",
            ";OE": "Ö",
            ";oe": "ö",
            ";Ae": "Ä",
            ";aE": "Ä",
            ";AE": "Ä",
            ";ae": "ä",
            ";uE": "Ü",
            ";UE": "Ü",
            ";Ue": "Ü",
            ";ue": "ü",
            ";aaaa": "（>﹏<)",
            ";afk": "┐(￣ヮ￣)┌",
            ";alien": "<(*_*)>",
            ";alien1": "(V) (°,,,,°) (V)",
            ";angry": ">:(",
            ";angry1": "(＃`Д´)",
            ";annoyed": "(¬_¬\")",
            ";awk": ":/",
            ";awkward": "(•ิ_•ิ)?",
            ";bear": "ʕ•ᴥ•ʔ",
            ";bearhug": "ʕっ•ᴥ•ʔっ",
            ";beer": "( ^_^)／□☆□＼(^_^ )",
            ";beer1": "( ^_^)／",
            ";bigger": ">",
            ";biggrin": "XD",
            ";bigsmile": "ヽ(・∀・)ﾉ",
            ";bird": "~(˘▾˘~)",
            ";bird1": "('(00)')",
            ";blank": "・_・",
            ";bleh": ":P",
            ";bleh1": "べー",
            ";blush": "^-^",
            ";blush1": "(⁄ ⁄•⁄ω⁄•⁄ ⁄)",
            ";boogie": "♫ ┌(・。・)┘♪",
            ";boom": "Σ(っ °Д °;)っ",
            ";boss": "(▀̿Ĺ̯▀̿ ̿)",
            ";bow": "m(_ _)m",
            ";brb": "ε=ε=ε=(っ*´□`)っ",
            ";broken": "⊙﹏⊙",
            ";brokenheart": "</3",
            ";bruh": "-_-",
            ";bunny": "／(≧ x ≦)＼",
            ";bye": "(T_T)/",
            ";bye1": "(・_・)ノ",
            ";cake": "(*´・ω・)っ由",
            ";cat": "=^.^=",
            ";cat1": "(=^･ω･^=)",
            ";cheer": "\\(^o^)/",
            ";checkmate": "(♚‿♚)",
            ";cheers": "(*^-^)o∀*∀o(^-^*)",
            ";clap": "(*ﾟ▽ﾟﾉﾉﾞ☆",
            ";classy": "(⌒‿⌒)",
            ";coffee": "c[_]",
            ";cold": "(:⌓°⠕;)",
            ";comfort": "(ﾉ_；)ヾ(´ ∀ ` )",
            ";confused": "(•ิ_•ิ)?",
            ";confused1": "(・_・ヾ",
            ";content": "(˶◕‿◕˶✿)",
            ";cool": "(⌐■_■)",
            ";cozy": "(っ˘ω˘ς )",
            ";crazy": "ミ●﹏☉ミ",
            ";cringe": "(-_-\")",
            ";cry": "T_T",
            ";cry1": "(T_T)",
            ";cute": "(•‿•)",
            ";cute1": "(｡♥‿♥｡)",
            ";dance": "♪┏(・o･)┛♪┗( ･o･)┓♪",
            ";dance1": "┌(ㆆ㉨ㆆ)ʃ",
            ";dance2": "♪┏(・o･)┛♪┗ ( ･o･) ┓♪",
            ";dead": "x_x",
            ";dealwithit": "(⌐■_■)",
            ";depressed": "(︶︹︺)",
            ";derp": "(☞ ͡° ͜ʖ ͡°)☞",
            ";derp1": "(￣▽￣;)",
            ";disapprove": "ಠ_ಠ",
            ";dizzy": "@_@",
            ";dizzy1": "(◎_◎;)",
            ";dog": "U・ᴥ・U",
            ";dog1": "∪･ω･∪",
            ";done": "(•̀ᴗ•́)و",
            ";doubleflip": "┻━┻ ︵ヽ(`Д´)ﾉ︵ ┻━┻",
            ";drool": "(￣￢￣)",
            ";embarrassed": "(*/ω＼*)",
            ";evil": "ψ(｀∇´)ψ",
            ";excited": "o(≧▽≦)o",
            ";explode": "⊂===(っ≧ω≦)っ",
            ";eyeroll": "(⇀‸↼‶)",
            ";ez": "(￣▽￣)ノ",
            ";f": "Press F",
            ";facepalm": "(－‸ლ)",
            ";fast": "C= C= C= C=┌(;・ω・)┘",
            ";fear": "＼(º □ º l|l)/",
            ";fight": "ლ(ಠ益ಠლ)",
            ";fightme": "ᕦ(ò_óˇ)ᕤ",
            ";fish": "<><",
            ";fish1": "<\"(((<3",
            ";fistbump": "(*^-^)人(^-^*)",
            ";fix": "ヽ(￣ω￣(。。 )ゝ",
            ";flex": "ᕦ(ò_óˇ)ᕤ",
            ";flex1": "ᕙ(⇀‸↼‶)ᕗ",
            ";flip": "(╯°□°）╯︵ ┻━┻",
            ";flipall": "ノ┬─┬ノ ︵ ( \\o°o)\\",
            ";flower": "@}->--",
            ";flower1": "(✿◠‿◠)",
            ";gang": "ヽ༼ຈل͜ຈ༽ﾉ",
            ";gasp": "Σ(O_O)",
            ";gg": "ヽ(⌐■_■)ノ♪♬",
            ";ghost": "‹‹(●´꒳`)››",
            ";ghost1": "‹‹\\(´ω` )/››",
            ";gift": "(´・ω・)っ由",
            ";giggle": "(≧◡≦)",
            ";gimme": "༼ つ ◕_◕ ༽つ",
            ";grin": ":D",
            ";grin1": "(⌒▽⌒)",
            ";grumpy": "(＃＞＜)",
            ";gun": "︻デ═一",
            ";happy": "^_^",
            ";happy1": "(＾▽＾)",
            ";headpat": "( ´･･)ﾉ(._.`)",
            ";heart": "<3",
            ";hehe": "(〃＾▽＾〃)",
            ";hello": "(￣▽￣)ノ",
            ";hello1": "( ´ ▽ ` )ﾉ",
            ";hi": "(￣▽￣)ノ",
            ";hide": "|ω•`)",
            ";hide1": "|･ω･)",
            ";highfive": "ヽ( ^-^)人(^-^ )ノ",
            ";hmm": "(￣～￣;)",
            ";hmmm": "-_-",
            ";hot": "(；一_一)",
            ";hug": "(づ｡◕‿‿◕｡)づ",
            ";huh": "o_O",
            ";hungry": "(っ˘ڡ˘ς)",
            ";hype": "ヽ(✿ﾟ▽ﾟ)ノ",
            ";idk": "¯\\_(ツ)_/¯",
            ";idk1": "┐('～`;)┌",
            ";jellyfish": "～(つˆДˆ)つ｡☆",
            ";joy": "(* ^ ω ^)",
            ";judge": "(¬‿¬ )",
            ";kick": "ヽ( ･∀･)ﾉ┌┛",
            ";king": "ヽ༼ຈل͜ຈ༽ﾉ",
            ";kirby": "('o')",
            ";kiss": "( ˘ ³˘)♥",
            ";kitty": "(=①ω①=)",
            ";koala": "ʕ·ᴥ·ʔ",
            ";legend": "ᕙ(⌐■_■)ᕗ",
            ";lenny": "( ͡° ͜ʖ ͡°)",
            ";listen": "╭( ･ㅂ･)و",
            ";look": "(☞ﾟヮﾟ)☞",
            ";look1": "ಠ‿ಠ",
            ";lul": "(≧▽≦)",
            ";lurk": "┬┴┬┴┤･ω･)ﾉ",
            ";mad": ">:(",
            ";mad1": "ヽ( `д´*)ノ",
            ";magic": "ヽ(•‿•)ノ",
            ";magic1": "(∩｀-´)⊃━☆ﾟ.*･｡ﾟ",
            ";math": "Σ(￣。￣ﾉ)",
            ";meh": ":|",
            ";meh1": "¯\\_(ツ)_/¯",
            ";meow": "(^・ω・^ )",
            ";mindblown": "╰(°益°)╯",
            ";moin": "ᕕ( ᐛ )ᕗ",
            ";monocle": "(╭ರ_•́)",
            ";mouse": "<:3 )~~~",
            ";mouse1": "('◉⌓◉')",
            ";music": "d(^o^)b",
            ";music1": "ヾ(⌐■_■)ノ♪",
            ";nerd": "[•_•] [•_•]>⌐■-■ [⌐■_■]",
            ";nervous": "(>_<)",
            ";ninja": "—=≡Σ((( つ•̀ω•́)つ",
            ";no": "n",
            ";no1": "ヽ( `д´*)ノ",
            ";nom": "ŧ‹\"ŧ‹\"(๑´ㅂ`๑)ŧ‹\"ŧ‹\"",
            ";nope": "ヾ( ￣O￣)ツ",
            ";octopus": "Ｃ:。ミ",
            ";ok": "(•̀ᴗ•́)و ̑̑",
            ";ok1": "(⌒‿⌒)",
            ";oops": "＼(〇_ｏ)／",
            ";owo": "owo",
            ";pain": "(×_×)",
            ";palm": "ლ(ಠ_ಠ ლ)",
            ";panda": "ʕ￫ᴥ￩ʔ",
            ";panic": "⊙﹏⊙",
            ";panic1": "ヽ(°〇°)ﾉ",
            ";party": "ヽ(⌐■_■)ノ♪♬",
            ";party1": "٩(◕‿◕｡)۶",
            ";pat": "(*´・ω)/(；ω；*)",
            ";peace": "V(^_^)V",
            ";peace1": "V(⌒o⌒)",
            ";peek": "|･ω･)",
            ";peek1": "|ω･)ﾉ",
            ";phew": "＼(＾▽＾)／",
            ";pig": "( ´(00)`)",
            ";please": "人(_ _*)",
            ";pls": "(｡-人-｡)",
            ";plotting": "(•̀ᴗ•́)و",
            ";point": "☜(ﾟヮﾟ☜)",
            ";point1": "(☞ﾟヮﾟ)☞",
            ";pointback": "☜(ﾟヮﾟ☜)",
            ";pointdown": "☟(ﾟヮﾟ☟)",
            ";pointup": "☝(ﾟヮﾟ☝)",
            ";pray": "(-人-)",
            ";pro": "ヽ(⌐■_■)ノ",
            ";punch": "(ง •̀_•́)ง",
            ";putback": "┬─┬ ノ( ゜-゜ノ)",
            ";rabbit": "(\"⌒∇⌒\")",
            ";rage": "ლ(ಠ益ಠ)ლ",
            ";rage1": "٩(╬ʘ益ʘ╬)۶",
            ";read": "( ￣▽￣)旦 且(´ω｀*)",
            ";relief": "ヽ(´▽`)/",
            ";rip": "✞",
            ";robot": "[::]",
            ";robot1": "[::|:::]",
            ";rocket": "═━┈┈━═",
            ";roll": "◔_◔",
            ";run": "ᕕ( ᐛ )ᕗ",
            ";run1": "ε=ε=ε=┌(;*´Д`)ﾉ",
            ";sad": ":(",
            ";sad1": "(╥_╥)",
            ";salute": "(￣^￣)ゞ",
            ";salt": "(；￣Д￣)",
            ";scared": "(ノωヽ)",
            ";shock": "Σ(°△°|||)︴",
            ";shrug": "¯\\_(ツ)_/¯",
            ";shy": "(//ω//)",
            ";sick": "(×﹏×)",
            ";sideeye": "(￢_￢)",
            ";skeptical": "(¬､¬)",
            ";skull": "[± _ ±]",
            ";sleep": "(∪｡∪)｡｡｡zzz",
            ";sleepy": "(-_-) zzz",
            ";sleepy1": "(∪｡∪)｡｡｡zzz",
            ";smaller": "<",
            ";smile": ":)",
            ";smile1": "(•‿•)",
            ";smirk": "(¬‿¬ )",
            ";smug": "¬‿¬",
            ";snail": "@'_'-'",
            ";snake": "~(˘▾˘~)",
            ";snowman": "*<|:-)",
            ";sob": "Q_Q",
            ";sob1": "(;_;)",
            ";sparkle": "*:･ﾟ✧",
            ";sparkle1": "☆*:.｡.o(≧▽≦)o.｡.:*☆",
            ";spell": "(/¯◡ ‿ ◡)/¯ ~ ┻━┻",
            ";spider": "/╲/\\( •̀ ω •́ )/\\╱\\\\",
            ";star": "★",
            ";star1": "★~(◠▽◕✿)",
            ";stare": "ಠ‿ಠ",
            ";stare1": "ಠಿ_ಠ",
            ";strong": "ᕙ(⇀‸↼‶)ᕗ",
            ";sunglasses": "(▀̿Ĺ̯▀̿ ̿)",
            ";superhappy": "^o^",
            ";surprised": "(°o°)",
            ";surprised1": "w(°ｏ°)w",
            ";sus": "ಠಿ_ಠ",
            ";sus1": "(¬‿¬)",
            ";sweat": "(^_^;)",
            ";sweat1": "(；´Д`A",
            ";sword": "o()xxxx[{::::::::::::::::::>",
            ";table": "┬─┬",
            ";tableflip": "(╯°□°）╯︵ ┻━┻",
            ";tableflip1": "(╯°□°)╯︵ ┻━┻",
            ";tea": "( ^-^)_旦\"\"",
            ";tears": "(ಥ﹏ಥ)",
            ";thanks": "\\(^-^)/",
            ";think": "(￢_￢)",
            ";thumbsdown": "(n)",
            ";thumbsup": "(y)",
            ";tiny": "˙ᵕ˙",
            ";tired": "(－_－) zzZ",
            ";tongue": ":P",
            ";tongue1": ":-P",
            ";troll": "༼ຈل͜ຈ༽",
            ";uff": "(；⌣̀_⌣́)",
            ";unflip": "┬─┬ ノ( ゜-゜ノ)",
            ";uwu": "uwu",
            ";victory": "ヽ(•‿•)ノ",
            ";wave": "(｡･ω･)ﾉﾞ",
            ";wave1": "(^０^)ノ",
            ";what": "ヽ(ﾟ〇ﾟ)ﾉ",
            ";whatever": "¯\\_(ツ)_/¯",
            ";whatever1": "┐(￣ヘ￣)┌",
            ";whistle": "(っ˘з(˘⌣˘ )",
            ";wink": ";)",
            ";wink1": "(^_~)",
            ";wink2": "(^_-)-☆",
            ";wizard": "<]:^)",
            ";wizard1": "('-')⊃━☆ﾟ.*･｡ﾟ",
            ";woozy": "@_@",
            ";woot": "ヾ(*'▽'*)",
            ";working": "ᕦ(ò_óˇ)ᕤ",
            ";worried": "(._.)",
            ";write": "φ(．．)",
            ";wtf": "O_o",
            ";wtf1": "щ(゜ロ゜щ)",
            ";yawn": "(￣o￣) zzZZzzZZ",
            ";yay": "ヽ(✿ﾟ▽ﾟ)ノ",
            ";yay1": "ヾ(＠⌒ー⌒＠)ノ",
            ";yes": "y",
            ";yes1": "(￣▽￣)b",
            ";zzz": "(-_-) zzz"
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
        this.boundHandlers.onClick = () => {
            if (this.suppressNextClickUpdate) {
                this.suppressNextClickUpdate = false;
                return;
            }
            setTimeout(() => this.updateSuggestions(), 0);
        };
        this.boundHandlers.onSelection = () => this.updateSuggestions();
        this.boundHandlers.onFocusIn = () => setTimeout(() => this.updateSuggestions(), 0);
        this.boundHandlers.onResize = () => { this.positionPopup(); this.positionBadge(); };
        this.boundHandlers.onPopupWheel = (e) => this.handlePopupWheel(e);

        document.addEventListener("input", this.boundHandlers.onInput, true);
        document.addEventListener("keydown", this.boundHandlers.onKeyDown, true);
        document.addEventListener("click", this.boundHandlers.onClick, true);
        document.addEventListener("selectionchange", this.boundHandlers.onSelection, true);
        document.addEventListener("focusin", this.boundHandlers.onFocusIn, true);
        window.addEventListener("resize", this.boundHandlers.onResize, true);
        if (this.popup) this.popup.addEventListener("wheel", this.boundHandlers.onPopupWheel, {passive: false});
    }

    unbindEvents() {
        document.removeEventListener("input", this.boundHandlers.onInput, true);
        document.removeEventListener("keydown", this.boundHandlers.onKeyDown, true);
        document.removeEventListener("click", this.boundHandlers.onClick, true);
        document.removeEventListener("selectionchange", this.boundHandlers.onSelection, true);
        document.removeEventListener("focusin", this.boundHandlers.onFocusIn, true);
        window.removeEventListener("resize", this.boundHandlers.onResize, true);
        if (this.popup && this.boundHandlers.onPopupWheel) this.popup.removeEventListener("wheel", this.boundHandlers.onPopupWheel, {passive: false});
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
            	height: 30px;
                padding: 10px 10px 8px; color: var(--text-muted, #a3a6aa); font-size: 12px;
                border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 6px;
                position: sticky; top: -10px; background: var(--background-floating, #111214);
            }
        `);
    }

    createPopup() {
        this.popup = document.createElement("div");
        this.popup.className = "es-popup es-hidden";
        this.popup.addEventListener("mousedown", (e) => {
            const item = e.target.closest(".es-item");
            if (!item) return;
            this.suppressNextClickUpdate = true;
            e.preventDefault();
            e.stopPropagation();
            this.selectedIndex = Number(item.dataset.index) || 0;
            this.acceptSuggestion();
        });
        this.popup.addEventListener("mousemove", (e) => {
            const item = e.target.closest(".es-item");
            if (!item) return;
            const nextIndex = Number(item.dataset.index);
            if (Number.isNaN(nextIndex) || nextIndex === this.selectedIndex) return;
            this.selectedIndex = nextIndex;
            this.updateSelectedItem(false);
        });
        document.body.appendChild(this.popup);
    }

    handlePopupWheel(e) {
        if (!this.popup || this.popup.classList.contains("es-hidden")) return;
        if (this.popup.scrollHeight <= this.popup.clientHeight) return;
        e.preventDefault();
        e.stopPropagation();
        this.popup.scrollTop += e.deltaY;
    }

    updatePopupMaxHeight() {
        if (!this.popup) return;
        const firstItem = this.popup.querySelector(".es-item");
        if (!firstItem) return;
        const hint = this.popup.querySelector(".es-hint");
        const popupStyle = getComputedStyle(this.popup);
        const hintStyle = hint ? getComputedStyle(hint) : null;
        const paddingTop = parseFloat(popupStyle.paddingTop) || 0;
        const paddingBottom = parseFloat(popupStyle.paddingBottom) || 0;
        const borderTop = parseFloat(popupStyle.borderTopWidth) || 0;
        const borderBottom = parseFloat(popupStyle.borderBottomWidth) || 0;
        const hintHeight = hint ? hint.offsetHeight + (parseFloat(hintStyle.marginBottom) || 0) : 0;
        const itemHeight = firstItem.offsetHeight;
        const visibleCount = Math.min(this.maxVisibleResults, this.matches.length);
        const maxHeight = Math.ceil(paddingTop + paddingBottom + borderTop + borderBottom + hintHeight + (itemHeight * visibleCount));
        this.popup.style.maxHeight = `${maxHeight}px`;
    }

    updateSelectedItem(ensureVisible = true) {
        if (!this.popup) return;
        const items = this.popup.querySelectorAll(".es-item");
        items.forEach((item, index) => item.classList.toggle("es-selected", index === this.selectedIndex));
        if (!ensureVisible) return;
        const selected = this.popup.querySelector(`.es-item[data-index="${this.selectedIndex}"]`);
        if (selected) selected.scrollIntoView({block: "nearest"});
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
        this.updatePopupMaxHeight();
        this.positionPopup();
    }

    hidePopup() {
        if (!this.popup) return;
        this.popup.classList.add("es-hidden");
        this.popup.scrollTop = 0;
        this.matches = [];
        this.selectedIndex = 0;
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
            .filter(([key]) => key.toLowerCase().startsWith(tokenLower));

        if (!list.length) {
            this.hidePopup();
            return;
        }

        this.matches = list;
        this.selectedIndex = Math.min(Math.max(this.selectedIndex, 0), list.length - 1);
        this.renderPopup(info);
        this.showPopup();
    }

    renderPopup(info) {
        if (!this.popup) return;
        const slotLabel = info && Number.isInteger(info.slotIndex) ? `slot #${info.slotIndex + 1}` : `current token`;
        const visibleCount = Math.min(this.maxVisibleResults, this.matches.length);
        const hint = `<div class="es-hint">Tab or Left Mouseclick = assign to ${slotLabel} •  ↑ ↓ or Mouse wheel = navigate • Matches: ${this.matches.length}</div>`;
        const items = this.matches.map(([key, value], index) => {
            const selected = index === this.selectedIndex ? " es-selected" : "";
            return `<div class="es-item${selected}" data-index="${index}"><div class="es-key">${this.escapeHtml(key)}</div><div class="es-value">${this.escapeHtml(value)}</div></div>`;
        }).join("");
        this.popup.innerHTML = hint + items;
        this.popup.classList.remove("es-hidden");
        this.updatePopupMaxHeight();
        this.updateSelectedItem(false);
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
                this.updateSelectedItem();
                break;
            case "ArrowUp":
                e.preventDefault();
                this.selectedIndex = (this.selectedIndex - 1 + this.matches.length) % this.matches.length;
                this.updateSelectedItem();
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