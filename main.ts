// SPDX-License-Identifier: MIT
// ============================================================================
//  THE LETTER EXCHANGE — "Buy low. Spell high."
//  A word game about trading letters on a tiny stock market.
//
//  You start with 50 coins and a rack of 7 letters. Every letter A-Z has a
//  market price that drifts after every round. Buy letters while they are
//  cheap, then cash them in by spelling a word: a word pays the sum of its
//  letters' CURRENT prices, times a length bonus. One market event card
//  shakes things up every round (Vowel Rush! Crash! Bull Run! ...).
//  After 10 rounds, finish with 300+ coins to beat the Exchange.
//
//  Play in a terminal:   node main.ts            (type: help)
//  Watch a bot play:     node main.ts --demo
//  Fixed seed:           node main.ts --seed 42
//  Or open game/index.html in a browser for the click-and-play version.
//  Self-contained: no network, no dependencies, dictionary embedded below.
// ============================================================================

"use strict";

// ---- Embedded dictionary (2,169 common English words, 3-8 letters) --------
const WORDS = new Set(("able acid actor aged all almond also amber anchor and ant apple are area army art ash atom aunt auto away axis baby back bacon bagel bake bald ball banana band bank bare bark barley barn base bash basil basket bat bath battle bay beach beam bean bear beat beauty beaver bed bee beef been beer beetle before begin behind bell belt bend benefit bent berry beside best better beyond bible bid big bike bill bird birth bison bit bite black blade blame blank blanket blast blaze bleed bless blind block blood blow blue board boat body boil bold bolt bomb bond bone book boost boot border born borrow boss both bother bottle bottom bounce bound bowl box boy brain branch brave bread break breast breath brick bride bridge bridle brief bright bring broad broke brook broom brother brown brush bubble bucket budget buffalo bug build bulk bull bullet bunch burden burger burn burst bury bus bush business busy but butter button buyer cable cage cake calf call called calm came camel camera camp can canal cancer candle candy canvas cap capital captain car card care career carrot carry case cash cashew cast castle cat catch cattle cause cave cease cell cent center century cereal chain chair chalk champion chance change chapter charge chart chase cheap check cheese cherry chest chestnut chicken chief child chili chive choice choose chorus church cider cilantro cinnamon circle citizen city civil claim class clean clear clerk click client cliff climb clinic clock close cloth cloud club clue coach coast coat cocoa coconut code coffee coin cold collapse collar collect college color colt column comb combine comedy comfort company compare compete complete complex compose computer concept concert conduct conflict congress connect consent consider consist constant contact contain content contest context continue contract control convert cook cookie cool cope copper copy coral corn corner correct cost cotton couch could count county couple course court cover cow crab crack craft crash crayon crazy cream create credit creek crew cricket crime crisis critic crop cross crow crowd crown crucial cry culture cumin cup cure curious current curry curtain curve custom cut cycle daily damage dance danger dare dark data date daughter dawn day dead deal dear death debate debt decade decide declare deep deer defeat defend degree delay deliver demand demo dense deny depart depend depth deputy derive describe desert design desk despite detail detect develop device devil dew diagram dial diamond did die diet differ digest digital dill direct dirty disc discover discuss disease dish display distance ditch dive divide dock doctor dog doll domain donkey door dose double doubt dough down dozen draft drag dragon drain drama draw dream dress drift drill drink drive drop drum dry duck due dull dump dust duty each eager eagle early earn earth ease easel east easy eat ebony echo economic edge edit effort egg eight either elbow elder elect element elephant elm else email emerge emotion empire employ empty enable end enemy energy engine english enhance enjoy enough ensure enter entire entry equal equip error escape essay estate estimate ethic evaluate even evening event every evidence evil exact exam example exceed exchange excite excuse exercise exist exit expand expect expense expert explain export expose express extend extra eye fabric face fact factor fail fair faith fall false family famous fancy far farm fashion fast fate father fault favor fear feather feature february federal fee feed feel fellow female fence fennel festival few field fierce fifth fig fight figure file fill film final finance finch find fine finger finish fire firm first fiscal fish fit fitness fix flag flame flash flat flavor flee flesh flight float flood floor flour flow flute fly foal focus fog fold folk follow food foot for force foreign forest forget form formal format former forth fortune forward found fox frame free freedom freeze frequent fresh fridge friend frog from front frost fruit fuel full fun function fund funeral funny fur further future gain galaxy gallery game gap garage garden garlic gas gate gather gay gear gecko gender gene general gentle get gift ginger giraffe girl give glad glass global glory glove goal goat god gold golf good goose gorilla govern grab grace grade grain grand granite grant grape graph grasp grass grave gray great green greet grid grief grin grip grocery ground group grow growth guard guess guest guide guilty guitar gun habit had hair half hall ham hand handle hang happen happy harbor hard harm harmony has hat hate have hawk hay hazard hazel head health hear heart heat heaven heavy heel height hell hello helmet help hen hence her herb here hero hers herself hey hide high highway hill him himself hint hip hippo hire his history hit hobby hockey hold hole holiday holy home honest honey honor hope horn hornet horse hospital host hotel hour house how however huge human humor hunt hurry hurt husband ice idea ideal identify identity ignore ill illegal image imagine impact imply import impose impress improve inch incident include income increase indeed index indicate indoor industry infant inform initial injury inner input inquiry insect inside insight insist inspire install instance instead intend intense interest internal internet into invent invest invite involve iron island issue item its itself ivory ivy jacket jade jail jam japanese jeans jet jewel job join joint joke journal journey joy judge juice jump jungle junior jury just keep key kick kid kill kind king kiss kitchen kiwi knee knife knight knock know koala lab label labor lack ladder lady lake lamb lamp land lane language lap laptop large largely lark laser last late later laugh laundry law lawn lawsuit layer lazy lead leader leaf league lean learn least leather leave lecture left leg legal legend lemon lend length less lesson let letter level liberal library license life lift light like lime limit line linen link lion lip liquid list listen little live lizard load loan local locate lock log logic lonely long look loose lose loss lot loud love low lower luck luggage lunch lung machine mad magazine magic mail main major make male mall man manage mango manner many map marble mare margin marine mark marker market marriage married mars mask mass master match mate math matter mattress may maybe meal mean measure meat media medical meet melody melon member memory mental mention menu mere merely mess metal meter method middle might mild mile milk mill millet mind mine minimum minor mint minute miracle mirror miss mission mistake mix mode model modern modest mom moment money monitor monkey month mood moon moose moral more morning mortgage most moth mother motion motor mount mouse mouth move movie much mud muffin mug mule multiple murder muscle museum music must mutual myself native nature near nearby nearly neat neck need needle negative neighbor neither nerve nest net network never new news next nice night nine noble nobody nod noise none nor normal north nose not note nothing notice notion novel now nuclear number nurse nut oak oat oats observe obtain obvious occasion occupy occur ocean off offense offer office officer often oil old olympic omelet once one ongoing onion online only onto opal open operate opinion opponent oppose option orange order ordinary oregano organ organic origin other others otter our out outcome outer outlet outline output outside oven over overall overcome owe owl own owner pace pack package page pain paint pair pajamas palace pale pan pancake panda panel panic pant pants papaya paper paprika parade parent park parsley part partly partner party pass passage past pasta patch path patient pattern pause pay pea peace peach peak peanut pear pearl peer pen penalty pencil people pepper per perfect perform perhaps period permit person personal persuade pet phase phone photo phrase physical piano pick picture pie piece pier pig pile pillow pilot pin pink pioneer pipe pitch pizza place plain plan plane planet planning plant plastic plate platform play player please pleasure plenty plot plum plus pocket poem poet point pole police policy poll pond pony pool poor pop popcorn popular porch port pose position positive possess possible post pot potato pound pour poverty powder power pray predict prefer pregnant premise prepare presence present press pressure pretend pretty prevent price pride priest primary prime print prior prison private prize probably problem proceed process produce profile profit program progress project promise prompt proof proper property proposal propose prospect protect proud prove provide public publish pull pulse pump pupil purchase pure purpose pursue push put quality quarter queen question quick quiet quit quite quote rabbit race racial radio rail rain raise range rank rapid rare rat rate rather ratio raven raw razor reach react read ready real realm rear reason rebel recall receive recent recess recipe record recover red reduce refer reform refugee refuse region register regular regulate reject relate relation relative relax release relevant relief religion rely remain remark remember remind remote remove rent repair repeat replace reply report republic request require rescue research resemble resident resist resolve resort resource respect respond response rest restore restrict result retain retire return reveal revenue review reward rhino rhythm ribbon rice rich rid ride rifle right ring riot rise risk rival river road robin rock rocket role roll roof rookie room root rope rose rosemary roughly round route routine row rub rubber ruby rule run rural rush rye sacred sad saddle safe sage sail salad salary sale salt same sample sanction sand satin sauce sausage save say scale scan scarf scenario scene schedule scheme scholar school science scissors scope score scratch screen script sea search season seat second secret section security see seek segment seize select self sell seminar senior sense sentence separate sequence series serious serve session set setting settle seven several sex sexual shade shake shall shame shampoo shape share shark sharp she sheep sheet shelf shell shelter shield shift shine ship shirt shock shoe shoot shop shore short shorts shot should shoulder shout show shower shrimp shut shy sick side sigh sight sign signal silent silk silly silver similar simple simply sin since sing single sink sir sister sit site six size ski skill skin skirt sky slave sleep sleeve slice slide slight slim slip slope slow small smart smell smile smoke smooth snail snake snap snow soap soccer social society sock soda soft software soil solar sold soldier solid solution solve some son song soon sorghum sorry sort soul sound soup source south southern space spare speak special species specific speech speed spend sphere spice spider spill spin spirit split sponsor spoon sport spot spread spring square squeeze stable staff stage stair stallion stand star stare start state station status stay steady steak steal steel stem step stick still stir stock stomach stone stop store storm story stove straight strange strategy straw stream street strength stress stretch strict strike string strip stroke strong student studio study stuff stupid style subject submit succeed such sudden suffer sugar suggest suicide suit summer sun super supply support suppose supreme sure surface surgery surprise survey survive sushi suspect sustain swan swap swear sweater sweep sweet swim swing sword symbol symptom system table tablet taco tactic tail take tale talent talk tall tank tap tape target task taste tax taxi taxpayer tea teach team tear teen tell ten tend tennis tension tent term terrible terror test text than thank that the their theme then theory therapy there these they thick thief thing think third this those though thought thousand thread threat three throat through throw thus thyme ticket tie tiger tight time tin tiny tip tire title toad toast tobacco today toe together tomato tomorrow ton tone tongue tonight too tool tooth top topic toss total touch tough tour toward towel tower town toy trace track trade traffic tragedy trail train transfer travel treat treaty tree trend trial tribe trick trip troop trouble truck true truly trumpet trust truth try tube tumor tune tunnel turkey turmeric turn turtle twelve twenty twice twin two type typical uncle under undergo uniform union unique unit united universe unknown unless unlike unlikely until upon upper urban urge use used useful user usual utility vacation valley valuable value van vanilla variable variety various vary vast vehicle velvet venture venus verbal verdict verse version very vessel veteran via victim victory view village vinegar violate violence violent violin virus visible vision visit visual vital voice volume vote voter waffle wage wait wake walk wall wallet walnut wander want war warm warn was wash wasp waste watch water wave way weak wealth weapon wear weather weave web wedding week weird welcome welfare well west western wet whale what whatever wheat wheel when whenever where whereas whether which while whisper whistle white who whole whom whose why wide widely wife wild will win wind window wine wing winner winter wipe wire wisdom wise wish with withdraw within without witness wizard wolf woman wonder wood wooden wool word work worker world worried worry worth would wound wrap wren wrist write wrong yard yeah year yeast yell yellow yes yet yield you young your yours yourself youth zebra zinc zipper zone").split(" "));

// ---- Letter market data ----------------------------------------------------
const BASE_PRICE = { e:2,a:2,i:2,o:2,n:2,r:2,t:2,l:2,s:2,u:2, d:3,g:3,
  b:4,c:4,m:4,p:4, f:5,h:5,v:5,w:5,y:5, k:6, j:7,x:7, q:8,z:8 };
const BAG = "eeeeeeeeeeeeaaaaaaaaaiiiiiiiiioooooooonnnnnnrrrrrrttttttllllssssuuuu" +
            "ddddgggbbccmmppffhhvvwwyykjxqz"; // Scrabble-style letter frequencies
const LEN_MULT = { 3:1, 4:1.5, 5:2, 6:2.5, 7:3, 8:3.5 };
const START_COINS = 50, GOAL_COINS = 300, ROUNDS = 10, RACK_SIZE = 7, MAX_RACK = 9, MAX_BUYS = 2;
const VOWELS = "aeiou";

// ---- Deterministic RNG (mulberry32) ---------------------------------------
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- Game state -------------------------------------------------------------
function newGame(seed) {
  const rnd = mulberry32(seed);
  const prices = {}; for (const ch in BASE_PRICE) prices[ch] = BASE_PRICE[ch];
  const g = { rnd, prices, prevPrices: { ...prices }, coins: START_COINS, round: 1,
    rack: [], event: null, buys: 0, wordsPlayed: [], over: false, passed: 0 };
  while (g.rack.length < RACK_SIZE) g.rack.push(drawLetter(g));
  g.event = drawEvent(g);
  return g;
}
function drawLetter(g) { return BAG[Math.floor(g.rnd() * BAG.length)]; }

const EVENTS = [
  { id: "quiet",   name: "QUIET DAY",   text: "No market drama. Pure spelling skill." },
  { id: "vowel",   name: "VOWEL RUSH",  text: "Vowels (A E I O U) pay DOUBLE inside words this round." },
  { id: "big",     name: "BIG BOARD",   text: "Words of 6+ letters pay an extra x1.5 this round." },
  { id: "crash",   name: "CRASH!",      text: "Every letter is 1 coin cheaper this round (buying AND cashing in)." },
  { id: "bull",    name: "BULL RUN",    text: "Every letter is 1 coin pricier this round (buying AND cashing in)." },
  { id: "sample",  name: "FREE SAMPLE", text: "The Exchange hands you one free letter, on the house." },
];
function drawEvent(g) {
  if (g.round === 1) return EVENTS[0];
  const e = EVENTS[Math.floor(g.rnd() * EVENTS.length)];
  if (e.id === "sample") g.rack.push(drawLetter(g));
  return e;
}
function priceMod(g) { return g.event.id === "crash" ? -1 : g.event.id === "bull" ? 1 : 0; }
function effPrice(g, ch) { return Math.max(1, g.prices[ch] + priceMod(g)); }

function letterPay(g, ch) {
  let p = effPrice(g, ch);
  if (g.event.id === "vowel" && VOWELS.includes(ch)) p *= 2;
  return p;
}
function wordPay(g, word) {
  let sum = 0; for (const ch of word) sum += letterPay(g, ch);
  let mult = LEN_MULT[word.length] || 1;
  if (g.event.id === "big" && word.length >= 6) mult *= 1.5;
  return { sum, mult, total: Math.floor(sum * mult) };
}
function rackHas(rack, word) {
  const pool = {}; for (const ch of rack) pool[ch] = (pool[ch] || 0) + 1;
  for (const ch of word) { if (!pool[ch]) return false; pool[ch]--; }
  return true;
}
function bestWord(g, rackOverride) {
  const rack = rackOverride || g.rack;
  let best = null;
  for (const w of WORDS) {
    if (w.length > rack.length || !rackHas(rack, w)) continue;
    const pay = wordPay(g, w).total;
    if (!best || pay > best.pay || (pay === best.pay && w.length > best.word.length)) best = { word: w, pay };
  }
  return best;
}
function driftPrices(g) {
  g.prevPrices = { ...g.prices };
  for (const ch in g.prices) {
    const r = g.rnd();
    if (r < 0.30 && g.prices[ch] > 1) g.prices[ch]--;
    else if (r > 0.70 && g.prices[ch] < 12) g.prices[ch]++;
  }
}
function endRound(g) {
  driftPrices(g);
  g.round++; g.buys = 0;
  if (g.round > ROUNDS) { g.over = true; return; }
  while (g.rack.length < RACK_SIZE) g.rack.push(drawLetter(g));
  g.event = drawEvent(g);
}
function rankFor(coins) {
  if (coins >= 500) return "MARKET TYCOON";
  if (coins >= GOAL_COINS) return "FLOOR TRADER — you beat the Exchange!";
  if (coins >= 220) return "BROKER";
  if (coins >= 150) return "TRADER TRAINEE";
  return "PAPER-HANDS ROOKIE";
}

// ---- Presentation -----------------------------------------------------------
function marketLine(g) {
  const rows = [];
  const letters = Object.keys(g.prices).sort();
  for (let i = 0; i < letters.length; i += 9) {
    rows.push(letters.slice(i, i + 9).map(ch => {
      const p = effPrice(g, ch);
      const d = g.prices[ch] - g.prevPrices[ch];
      const arrow = d > 0 ? "^" : d < 0 ? "v" : "-";
      return `${ch.toUpperCase()}:${String(p).padStart(2)}${arrow}`;
    }).join("  "));
  }
  return rows.join("\n  ");
}
function header(g) {
  return [
    `================ ROUND ${g.round}/${ROUNDS} ================`,
    ` Coins: ${g.coins}   Goal: ${GOAL_COINS}   Rank pace: ${rankFor(g.coins)}`,
    ` EVENT: ${g.event.name} — ${g.event.text}`,
    ` MARKET (price + trend vs last round):`,
    `  ${marketLine(g)}`,
    ` YOUR RACK: [ ${g.rack.join(" ").toUpperCase()} ]  (${g.rack.length} letters, buys left: ${MAX_BUYS - g.buys})`,
  ].join("\n");
}
const HELP = [
  "HOW TO PLAY — type one of:",
  "  <word>    cash in a word (3-8 letters, must use your rack letters)",
  "  buy X     buy letter X at its market price (max 2 buys per round)",
  "  sell X    sell letter X back for half its price (rounded down, min 1)",
  "  pass      skip the round: no coins, but 2 free letters come your way",
  "  market    show the market board again      help   show this text",
  "  quit      leave the Exchange",
  "A word pays: (sum of its letters' prices) x length bonus",
  "  3 letters x1 | 4 x1.5 | 5 x2 | 6 x2.5 | 7 x3 | 8 x3.5",
].join("\n");
const BANNER = [
  "============================================================",
  "   THE LETTER EXCHANGE  —  Buy low. Spell high.",
  "============================================================",
  ` Turn ${START_COINS} coins into ${GOAL_COINS}+ in ${ROUNDS} rounds of trading letters.`,
  " Letters have prices. Prices move. Words are how you cash out.",
].join("\n");

function playWord(g, word, say) {
  word = word.toLowerCase();
  if (word.length < 3) return say(`  "${word}" is too short — words need at least 3 letters.`);
  if (!WORDS.has(word)) return say(`  "${word.toUpperCase()}" is not in the Exchange dictionary. Try another.`);
  if (!rackHas(g.rack, word)) return say(`  You don't hold the letters for "${word.toUpperCase()}". Check your rack.`);
  const { sum, mult, total } = wordPay(g, word);
  const detail = word.split("").map(ch => `${ch.toUpperCase()}=${letterPay(g, ch)}`).join(" + ");
  for (const ch of word) g.rack.splice(g.rack.indexOf(ch), 1);
  g.coins += total; g.wordsPlayed.push({ word, total, round: g.round });
  say(`  SOLD! ${word.toUpperCase()} = (${detail}) = ${sum} x ${mult} length bonus = +${total} coins.`);
  say(`  Coins now: ${g.coins}.`);
  endRound(g);
}
function summary(g, say) {
  say("============================================================");
  say(` GAME OVER — final coins: ${g.coins}  |  Rank: ${rankFor(g.coins)}`);
  if (g.wordsPlayed.length) {
    say(" Words you cashed in:");
    for (const w of g.wordsPlayed) say(`   round ${w.round}: ${w.word.toUpperCase()} (+${w.total})`);
  } else say(" You never cashed in a single word. The Exchange is merciless.");
  say(g.coins >= GOAL_COINS ? " You BEAT THE EXCHANGE. The floor applauds." :
      ` Short of the ${GOAL_COINS} goal by ${GOAL_COINS - g.coins}. Run it back!`);
  say("============================================================");
}

// ---- Bot (demo mode + non-interactive safety) -------------------------------
function botMove(g, say) {
  // Buy the single letter that most improves the best word, if it pays off.
  let bestBuy = null;
  for (const ch in g.prices) {
    const cost = effPrice(g, ch);
    if (g.coins < cost || g.rack.length >= MAX_RACK) break;
    const trial = bestWord(g, [...g.rack, ch]);
    const now = bestWord(g);
    const gain = (trial ? trial.pay : 0) - (now ? now.pay : 0);
    if (trial && gain > cost && (!bestBuy || gain - cost > bestBuy.net)) bestBuy = { ch, cost, net: gain - cost };
  }
  if (bestBuy && g.buys < MAX_BUYS) {
    g.coins -= bestBuy.cost; g.rack.push(bestBuy.ch); g.buys++;
    say(`> bot buys ${bestBuy.ch.toUpperCase()} for ${bestBuy.cost} coins (a hunch).`);
  }
  const bw = bestWord(g);
  if (bw) { say(`> bot plays ${bw.word.toUpperCase()}`); playWord(g, bw.word, say); }
  else { g.passed++; while (g.rack.length < MAX_RACK && g.passed) { g.rack.push(drawLetter(g)); g.rack.push(drawLetter(g)); g.rack = g.rack.slice(0, MAX_RACK); break; }
    say("> bot passes and pockets 2 free letters."); endRound(g); }
}

// ---- Main -------------------------------------------------------------------
function main() {
  const args = process.argv.slice(2);
  const demo = args.includes("--demo");
  const seedArg = args.indexOf("--seed");
  const seed = seedArg >= 0 ? parseInt(args[seedArg + 1], 10) || 0
    : Math.floor(Date.now() / 86400000); // daily seed by default
  const g = newGame(seed);
  const say = (s) => console.log(s);
  say(BANNER); say(""); say(HELP); say(""); say(header(g));

  if (demo) {
    say("\n--- DEMO: a bot trader plays a full game ---\n");
    while (!g.over) { say(header(g)); botMove(g, say); say(""); }
    summary(g, say); return;
  }
  const readline = require("node:readline");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: "exchange> " });
  rl.prompt();
  rl.on("line", (line) => {
    const [cmd, arg] = line.trim().toLowerCase().split(/\s+/);
    if (g.over) { rl.close(); return; }
    if (cmd === "quit" || cmd === "exit") { say("You leave the Exchange early."); g.over = true; summary(g, say); rl.close(); return; }
    else if (cmd === "help") say(HELP);
    else if (cmd === "market") say(header(g));
    else if (cmd === "buy" && arg && arg.length === 1 && BASE_PRICE[arg]) {
      const cost = effPrice(g, arg);
      if (g.buys >= MAX_BUYS) say(`  No buys left this round (max ${MAX_BUYS}). Play a word or pass.`);
      else if (g.rack.length >= MAX_RACK) say(`  Your rack is full (${MAX_RACK}).`);
      else if (g.coins < cost) say(`  Not enough coins: ${arg.toUpperCase()} costs ${cost}, you hold ${g.coins}.`);
      else { g.coins -= cost; g.rack.push(arg); g.buys++; say(`  Bought ${arg.toUpperCase()} for ${cost}. Coins: ${g.coins}. Rack: [ ${g.rack.join(" ").toUpperCase()} ]`); }
    }
    else if (cmd === "sell" && arg && arg.length === 1) {
      const i = g.rack.indexOf(arg);
      if (i < 0) say(`  You don't hold ${arg.toUpperCase()}.`);
      else { const gain = Math.max(1, Math.floor(effPrice(g, arg) / 2)); g.rack.splice(i, 1); g.coins += gain; say(`  Sold ${arg.toUpperCase()} for ${gain}. Coins: ${g.coins}.`); }
    }
    else if (cmd === "pass") {
      g.passed++; g.rack.push(drawLetter(g), drawLetter(g)); g.rack = g.rack.slice(0, MAX_RACK);
      say("  You sit this round out and pocket 2 free letters."); endRound(g);
      if (!g.over) say(header(g));
    }
    else if (cmd && /^[a-z]+$/.test(cmd) && !arg) {
      playWord(g, cmd, say);
      if (!g.over) say(header(g)); else { summary(g, say); rl.close(); return; }
    }
    else say("  Didn't catch that. Type 'help' for the commands.");
    if (g.over) { summary(g, say); rl.close(); return; }
    rl.prompt();
  });
  rl.on("close", () => { if (!g.over) { say("\n(Input closed — settling your account.)"); summary(g, say); } });
}
main();
