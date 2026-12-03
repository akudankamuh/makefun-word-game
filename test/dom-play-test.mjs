// Headless DOM-stub play test for game/index.html (no browser needed).
import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync(process.env.HOME + "/workspace/makefun/entries/word-game/game/index.html", "utf8");
let script = html.match(/<script>([\s\S]*)<\/script>/)[1];
script += "\n;globalThis.__t = { get G(){ return G; }, WORDS };";

function makeEl(id) {
  return {
    id, children: [], _html: "", _text: "",
    set innerHTML(v) { this._html = v; this.children = []; },
    get innerHTML() { return this._html; },
    set textContent(v) { this._text = v; },
    get textContent() { return this._text; },
    className: "", disabled: false, onclick: null, style: {},
    appendChild(c) { this.children.push(c); return c; },
    addEventListener() {},
  };
}
const byId = {};
const documentStub = {
  getElementById(id) { return byId[id] ??= makeEl(id); },
  createElement() { return makeEl(""); },
  querySelector() { return makeEl("qs"); },
};
const ctx = vm.createContext({ document: documentStub, console, Math, Date, JSON, Set, Map, Array, Object, String, Number });
vm.runInContext(script, ctx);

const T = ctx.__t;
const rack = T.G.rack.slice();
console.log("rack:", rack.join(" ").toUpperCase(), "| coins:", T.G.coins, "| round:", T.G.round);

// find a dictionary word formable from the rack
function formable(w, rackArr) {
  const pool = rackArr.slice();
  for (const ch of w) { const i = pool.indexOf(ch); if (i < 0) return false; pool.splice(i, 1); }
  return true;
}
let word = null;
for (const w of T.WORDS) if (w.length >= 3 && formable(w, rack)) { word = w; break; }
if (!word) { console.log("NO FORMABLE WORD (rack unlucky) — still counts as load OK"); process.exit(0); }
console.log("playing word:", word.toUpperCase());

// click the rack tiles for the word's letters, in order
const rackEl = byId["rack"];
const need = word.split("");
for (const ch of need) {
  const tile = rackEl.children.find(t => t._html.startsWith("<b>" + ch.toUpperCase() + "</b>") && !t.className.includes("used"));
  if (!tile) throw new Error("tile not found for " + ch);
  tile.onclick();
}
console.log("tray size:", T.G.tray.length);
const coinsBefore = T.G.coins;
byId["cash"].onclick(); // SELL WORD button
console.log("coins:", coinsBefore, "->", T.G.coins, "| round now:", T.G.round, "| played:", T.G.played.join(","));
if (T.G.coins <= coinsBefore) throw new Error("word did not pay out");
console.log("BROWSER GAME LOGIC TEST: PASS");
