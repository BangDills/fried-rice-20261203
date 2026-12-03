import fs from "node:fs";
import path from "node:path";

type Recipe = { note: string; text: string };

const recipes: Recipe[] = [
  {
    note: "classic wok hei, day-old rice",
    text: `CLASSIC WOK HEI. 300 g cold day-old jasmine rice, clumps broken. Sauce: 15 ml light soy, 10 ml oyster sauce, 5 ml Shaoxing wine, 3 g sugar, 1 g white pepper. Protein: 120 g chicken thigh, 1 cm dice. Vegetables: 80 g frozen peas, 60 g carrot, 5 mm dice. Egg: 2 large, beaten with 1 g salt. Aromatics: 15 g garlic, 10 g ginger, 3 spring onions, minced. | 1. Wok high heat 2 min until smoking; add 15 ml peanut oil. 2. Egg 30 s, remove. 3. 15 ml oil, chicken 2 min golden. 4. Garlic, ginger, onion whites 20 s. 5. Carrot, peas 1 min. 6. Rice in, press flat 60 s, toss 2 min. 7. Sauce around rim 45 s. 8. Egg, onion greens 15 s. | VARIATIONS: (A) XO: replace oyster with 15 g XO sauce, add 3 dried chillies at step 4. (B) Black pepper beef: 120 g minced beef, 10 ml dark soy, 2 g cracked pepper. | TIPS: 1. Chill rice uncovered 12 h so grains stay separate. 2. Smoke the wok and leave rice flat 60 s for wok hei. 3. Add sauce late and never cover, so rice stays dry, never soggy.`,
  },
  {
    note: "garlic-butter prawn",
    text: `GARLIC-BUTTER PRAWN. 300 g chilled cooked rice, grains separated. Sauce: 20 g butter, 15 ml light soy, 10 ml lemon juice, 5 g honey, 2 g salt. Protein: 150 g raw prawns, peeled, patted dry. Vegetables: 100 g broccoli florets, 50 g red capsicum, 1 cm dice. Egg: 2 large, beaten with 1 g salt. Aromatics: 20 g garlic, 5 g chilli flakes, 10 g parsley, chopped. | 1. High heat 2 min, 15 ml oil. 2. Prawns 90 s per side, remove. 3. 10 g butter, egg 30 s, remove. 4. Remaining butter, garlic 20 s. 5. Broccoli, capsicum 90 s. 6. Rice 2 min, tossing. 7. Sauce 45 s. 8. Prawns, egg, parsley 20 s. | VARIATIONS: (A) Scallop: 150 g scallops, sear 60 s per side, add 5 g lemon zest. (B) Chilli crab: 150 g crab meat, 10 g sambal, 1 egg extra. | TIPS: 1. Dry prawns and cold rice keep grains separate. 2. Sear prawns hard in a smoking wok for smoky edges. 3. Don't add lemon juice early; acid steams rice soggy.`,
  },
  {
    note: "char siu, Cantonese BBQ pork",
    text: `CHAR SIU FRIED RICE. 300 g cold cooked rice, clumps broken. Sauce: 15 ml light soy, 10 ml hoisin, 10 ml Shaoxing wine, 5 g sugar, 2 g five-spice. Protein: 150 g char siu, 1 cm dice. Vegetables: 80 g frozen peas, 60 g bok choy stems, sliced. Egg: 2 large, beaten with 1 g salt. Aromatics: 15 g garlic, 10 g ginger, 2 spring onions, sliced. | 1. Wok high heat 2 min, 15 ml oil. 2. Egg 30 s, remove. 3. Char siu 90 s until edges crisp, remove. 4. Garlic, ginger, onion whites 20 s. 5. Bok choy, peas 1 min. 6. Rice 2 min, pressing and tossing. 7. Sauce 45 s. 8. Meat, egg, greens 20 s. | VARIATIONS: (A) Lap cheong: swap char siu for 120 g sliced sausage, 5 ml less soy. (B) Pineapple: add 80 g pineapple cubes at step 5, 10 ml fish sauce. | TIPS: 1. Use rice chilled 12 h, break clumps by hand to keep grains separate. 2. Char siu and wok both very hot give smoke without burning. 3. Cook in two batches if pan crowds; steam makes rice soggy.`,
  },
  {
    note: "kimchi and pork belly",
    text: `KIMCHI PORK FRIED RICE. 300 g cold short-grain rice, clumps broken. Sauce: 15 ml light soy, 10 ml gochujang, 5 ml sesame oil, 3 g sugar, 1 g pepper. Protein: 120 g pork belly, 5 mm slices. Vegetables: 150 g aged kimchi, chopped, 60 g frozen peas. Egg: 2 large, beaten with 1 g salt. Aromatics: 15 g garlic, 10 g ginger, 2 spring onions, sliced. | 1. High heat 2 min, 10 ml oil. 2. Pork 3 min until fat renders and edges brown. 3. Kimchi 2 min until deepened. 4. Garlic, ginger 20 s. 5. Rice 2 min, toss. 6. Sauce 45 s. 7. Peas 1 min. 8. Push aside, fry eggs 90 s, top with onion. | VARIATIONS: (A) Tofu: 150 g firm tofu instead of pork, 10 ml extra soy. (B) Cheese: add 60 g mozzarella at end, cover 60 s. | TIPS: 1. Cold dry rice keeps grains separate; fresh rice clumps. 2. Let kimchi hit the hot wok untouched 60 s for smoky caramel. 3. Drain kimchi juice before frying; excess liquid makes rice soggy.`,
  },
  {
    note: "miso-butter mushroom and tofu",
    text: `MISO-BUTTER MUSHROOM RICE. 300 g cold cooked rice, grains separated. Sauce: 20 g white miso, 15 g butter, 10 ml mirin, 5 ml light soy, 5 ml rice vinegar, 3 g sugar. Protein: 150 g shiitake, sliced, 100 g firm tofu, 2 cm dice. Vegetables: 100 g edamame, 60 g leek, sliced. Egg: 2 large, beaten with 1 g salt. Aromatics: 15 g garlic, 10 g ginger, 10 g spring onion, 5 g sesame seeds. | 1. High heat 2 min, 10 ml oil. 2. Tofu 3 min golden, remove. 3. Mushrooms 3 min until dry and browned. 4. Leek, garlic, ginger 30 s. 5. Rice 2 min, toss. 6. Miso butter 1 min. 7. Edamame, egg 45 s. 8. Tofu, sesame, spring onion 20 s. | VARIATIONS: (A) Chicken: 150 g minced chicken instead of tofu, 5 ml extra soy. (B) Kimchi: 100 g kimchi, 10 g gochujang, skip miso. | TIPS: 1. Cold dry rice keeps grains separate. 2. Brown mushrooms dry first for a smoky sear. 3. Don't crowd the pan; steam is what makes rice soggy.`,
  },
  {
    note: "smoky chipotle chicken and charred corn",
    text: `SMOKY CHIPOTLE CHICKEN RICE. 300 g cold cooked rice, clumps broken. Sauce: 15 g chipotle in adobo, 15 ml light soy, 10 ml lime juice, 5 g honey, 2 g salt, 5 g smoked paprika. Protein: 150 g chicken thigh, 2 cm dice. Vegetables: 120 g charred corn kernels, 60 g red onion, diced. Egg: 2 large, beaten with 1 g salt. Aromatics: 15 g garlic, 5 g cumin, 10 g coriander, 10 g chives, 5 g lime zest. | 1. High heat 2 min, 15 ml oil. 2. Chicken 3 min, browned, remove. 3. Onion, corn 2 min until spotted. 4. Garlic, cumin 20 s. 5. Rice 2 min, toss. 6. Sauce 45 s. 7. Egg pushed in 45 s. 8. Chicken, coriander, chives 20 s. | VARIATIONS: (A) Prawn: 150 g prawns, 2 min, skip chicken. (B) Black bean: 100 g black beans, 10 g chipotle, skip honey. | TIPS: 1. Cold rice and a screaming hot wok keep grains separate. 2. Char corn and chicken hard for smoke. 3. Add sauce at the end so rice never steams soggy.`,
  },
  {
    note: "Thai basil beef, pad krapow style",
    text: `THAI BASIL BEEF RICE. 300 g cold jasmine rice, clumps broken. Sauce: 15 ml fish sauce, 10 ml oyster sauce, 5 ml dark soy, 5 g palm sugar, 2 g white pepper. Protein: 150 g minced beef. Vegetables: 80 g green beans, 5 mm slices, 50 g red chilli, sliced. Egg: 2 large, beaten with 1 g salt. Aromatics: 20 g garlic, 10 g ginger, 30 g Thai basil leaves. | 1. Wok high heat 2 min, 15 ml oil. 2. Beef 2 min, spread and sear. 3. Garlic, ginger, chilli 30 s. 4. Beans 1 min. 5. Rice 2 min, toss. 6. Sauce 45 s. 7. Basil 15 s. 8. Fry eggs separately 90 s, serve on top. | VARIATIONS: (A) Crispy pork: 150 g pork belly, 3 min rendering. (B) Vegan: 150 g crumbled tofu, 10 ml extra soy, skip fish sauce. | TIPS: 1. Cold rice keeps grains separate and fries crisp. 2. Heat wok to smoking; sear beef flat 60 s before stirring for smoke. 3. Add basil last and off any liquid so rice never goes soggy.`,
  },
];

const AMOUNT = /\b\d+(?:\.\d+)?\s?(?:g|ml)\b/g;
const VAGUE = /\b(?:some|as needed|delicious|tasty)\b/gi;

function sectionBodies(text: string): string[] {
  const labels = ["Sauce", "Protein", "Vegetables", "Egg", "Aromatics"];
  return labels.map((label, i) => {
    const start = text.indexOf(`${label}:`);
    if (start < 0) return "";
    const next = labels
      .slice(i + 1)
      .map((l) => text.indexOf(`${l}:`, start + 1))
      .filter((n) => n > start + 1);
    return text.slice(start + label.length + 1, next.length ? Math.min(...next) : text.length);
  });
}

function score({ text }: Recipe): number {
  let s = 0;
  const counts = sectionBodies(text).map((body) => (body.match(AMOUNT) || []).length);

  if (counts[0] >= 3) s += 12;
  for (const n of counts.slice(1)) if (n >= 1) s += 8;
  s += Math.min(15, counts.reduce((a, b) => a + b, 0) * 0.4);

  if (/high heat|medium-high|smoking/i.test(text)) s += 10;
  const times = (text.match(/\b\d+\s?(?:s|min)\b/g) || []).length;
  s += Math.min(14, times);

  const variations = text.slice(text.indexOf("VARIATIONS:"));
  if ((variations.match(/\([A-Z]\)/g) || []).length >= 2) s += 10;

  const tips = text.slice(text.indexOf("TIPS:"));
  const tipBits = [/separate/i.test(tips), /smok/i.test(tips), /sogg/i.test(tips)];
  s += tipBits.filter(Boolean).length * 6;
  if ((tips.match(/\b[123]\./g) || []).length >= 3) s += 4;

  const len = text.length;
  if (len >= 880 && len <= 985) s += 6;
  if (len > 1000) s -= 25 + (len - 1000) * 2;
  s -= (text.match(VAGUE) || []).length * 8;
  return Math.round(s * 10) / 10;
}

const ranked = recipes
  .map((r) => ({ ...r, score: score(r), length: r.text.length }))
  .sort((a, b) => b.score - a.score || a.length - b.length || a.note.localeCompare(b.note));

const winner = ranked[0];
if (!winner || winner.length < 1 || winner.length > 1000 || /[\r\n]/.test(winner.text)) {
  throw new Error("no valid candidate: need 1..1000 chars, single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), `${winner.text}\n`, "utf8");

for (const r of ranked) console.log(`${r.score.toFixed(1)}\t${r.length}\t${r.note}`);
console.log(`\nCHOSEN (${winner.length} chars, score ${winner.score.toFixed(1)})\n${winner.text}`);
