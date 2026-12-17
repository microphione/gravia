var e = {
	format: 1,
	items: [
		{
			id: "rat-tail",
			name: "Rat tail",
			stackLimit: 10,
			kind: "other",
			weight: 100,
			value: 2
		},
		{
			id: "cheese",
			name: "Cheese",
			stackLimit: 10,
			kind: "food",
			weight: 300,
			heal: 10,
			fedMs: 12e5,
			value: 5
		},
		{
			id: "bread",
			name: "Bread",
			stackLimit: 10,
			kind: "food",
			weight: 300,
			heal: 20,
			fedMs: 18e5,
			value: 6
		},
		{
			id: "rat-corpse",
			name: "Rat corpse",
			stackLimit: 1,
			kind: "other",
			weight: 500,
			value: 1,
			slots: 25
		},
		{
			id: "gold-coin",
			name: "Zloty",
			stackLimit: 100,
			kind: "other",
			weight: 10,
			value: 1
		},
		{
			id: "backpack",
			name: "Backpack",
			stackLimit: 1,
			kind: "other",
			weight: 1e3,
			value: 20,
			slot: "backpack",
			slots: 20
		},
		{
			id: "parcel",
			name: "Parcel",
			stackLimit: 1,
			kind: "other",
			weight: 400,
			value: 10,
			raises: 1,
			slots: 8
		},
		{
			id: "leather-cap",
			name: "Leather cap",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 12,
			slot: "helmet",
			armour: 1,
			visibility: 30
		},
		{
			id: "hood",
			name: "Hood",
			stackLimit: 1,
			kind: "other",
			weight: 250,
			value: 8,
			slot: "helmet",
			armour: 1,
			visibility: 30
		},
		{
			id: "wooden-amulet",
			name: "Wooden amulet",
			stackLimit: 1,
			kind: "other",
			weight: 50,
			value: 10,
			slot: "amulet",
			armour: 0
		},
		{
			id: "padded-vest",
			name: "Padded vest",
			stackLimit: 1,
			kind: "other",
			weight: 1500,
			value: 25,
			slot: "armour",
			armour: 1,
			visibility: 60
		},
		{
			id: "linen-trousers",
			name: "Linen trousers",
			stackLimit: 1,
			kind: "other",
			weight: 600,
			value: 10,
			slot: "legs",
			armour: 1,
			visibility: 70
		},
		{
			id: "leather-boots",
			name: "Leather boots",
			stackLimit: 1,
			kind: "other",
			weight: 500,
			value: 10,
			slot: "boots",
			armour: 0,
			visibility: 25
		},
		{
			id: "work-gloves",
			name: "Work gloves",
			stackLimit: 1,
			kind: "other",
			weight: 200,
			value: 8,
			slot: "gloves",
			armour: 0
		},
		{
			id: "copper-ring",
			name: "Copper ring",
			stackLimit: 1,
			kind: "other",
			weight: 20,
			value: 15,
			slot: "ring",
			armour: 0
		},
		{
			id: "plank-shield",
			name: "Plank shield",
			stackLimit: 1,
			kind: "other",
			weight: 2500,
			value: 20,
			slot: "shield",
			armour: 1,
			visibility: 70
		},
		{
			id: "grey-fang",
			name: "Grey fang",
			stackLimit: 10,
			kind: "other",
			weight: 100,
			value: 40
		},
		{
			id: "ward-charm",
			name: "Warding charm",
			stackLimit: 1,
			kind: "other",
			weight: 50,
			value: 12,
			slot: "amulet",
			armour: 0,
			keepsBackpack: !0
		},
		{
			id: "house-list",
			name: "House list",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0,
			houseBound: !0
		},
		{
			id: "house-lost-note",
			name: "Notice: house lost, rent unpaid",
			stackLimit: 1,
			kind: "other",
			weight: 0,
			value: 0
		},
		{
			id: "healing-herb",
			name: "Healing herb",
			stackLimit: 20,
			kind: "other",
			weight: 50,
			value: 4
		},
		{
			id: "small-health-potion",
			name: "Small health potion",
			stackLimit: 10,
			kind: "potion-health",
			weight: 200,
			heal: 25,
			value: 15
		},
		{
			id: "small-mana-potion",
			name: "Small mana potion",
			stackLimit: 10,
			kind: "potion-mana",
			weight: 200,
			mana: 20,
			value: 15
		},
		{
			id: "health-potion",
			name: "Health potion",
			stackLimit: 10,
			kind: "potion-health",
			weight: 250,
			heal: 60,
			value: 45,
			recipe: [{
				item: "healing-herb",
				count: 3
			}]
		},
		{
			id: "taming-bell",
			name: "Taming bell",
			stackLimit: 10,
			kind: "tool",
			tool: "taming",
			weight: 100,
			value: 20
		},
		{
			id: "iron-ore",
			name: "Iron ore",
			stackLimit: 20,
			kind: "other",
			weight: 400,
			value: 6
		},
		{
			id: "log",
			name: "Log",
			stackLimit: 20,
			kind: "other",
			weight: 500,
			value: 3
		},
		{
			id: "rat-hide",
			name: "Rat hide",
			stackLimit: 20,
			kind: "other",
			weight: 150,
			value: 3
		},
		{
			id: "iron-shield",
			name: "Iron shield",
			stackLimit: 1,
			kind: "other",
			weight: 4e3,
			value: 50,
			slot: "shield",
			armour: 3,
			visibility: 90,
			recipe: [{
				item: "iron-ore",
				count: 3
			}, {
				item: "log",
				count: 2
			}],
			station: "forge"
		},
		{
			id: "hide-jerkin",
			name: "Hide jerkin",
			stackLimit: 1,
			kind: "other",
			weight: 1200,
			value: 30,
			slot: "armour",
			armour: 2,
			visibility: 20,
			recipe: [{
				item: "rat-hide",
				count: 4
			}],
			station: "loom"
		},
		{
			id: "leather-cap-1",
			name: "Leather cap +1",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 30,
			slot: "helmet",
			armour: 2,
			visibility: 30,
			base: "leather-cap",
			grade: 1
		},
		{
			id: "leather-cap-2",
			name: "Leather cap +2",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 75,
			slot: "helmet",
			armour: 3,
			visibility: 30,
			base: "leather-cap",
			grade: 2
		},
		{
			id: "leather-cap-3",
			name: "Leather cap +3",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 188,
			slot: "helmet",
			armour: 4,
			visibility: 30,
			base: "leather-cap",
			grade: 3
		},
		{
			id: "padded-vest-1",
			name: "Padded vest +1",
			stackLimit: 1,
			kind: "other",
			weight: 1500,
			value: 63,
			slot: "armour",
			armour: 2,
			visibility: 60,
			base: "padded-vest",
			grade: 1
		},
		{
			id: "padded-vest-2",
			name: "Padded vest +2",
			stackLimit: 1,
			kind: "other",
			weight: 1500,
			value: 158,
			slot: "armour",
			armour: 3,
			visibility: 60,
			base: "padded-vest",
			grade: 2
		},
		{
			id: "padded-vest-3",
			name: "Padded vest +3",
			stackLimit: 1,
			kind: "other",
			weight: 1500,
			value: 395,
			slot: "armour",
			armour: 4,
			visibility: 60,
			base: "padded-vest",
			grade: 3
		},
		{
			id: "linen-trousers-1",
			name: "Linen trousers +1",
			stackLimit: 1,
			kind: "other",
			weight: 600,
			value: 25,
			slot: "legs",
			armour: 2,
			visibility: 70,
			base: "linen-trousers",
			grade: 1
		},
		{
			id: "linen-trousers-2",
			name: "Linen trousers +2",
			stackLimit: 1,
			kind: "other",
			weight: 600,
			value: 63,
			slot: "legs",
			armour: 3,
			visibility: 70,
			base: "linen-trousers",
			grade: 2
		},
		{
			id: "linen-trousers-3",
			name: "Linen trousers +3",
			stackLimit: 1,
			kind: "other",
			weight: 600,
			value: 158,
			slot: "legs",
			armour: 4,
			visibility: 70,
			base: "linen-trousers",
			grade: 3
		},
		{
			id: "plank-shield-1",
			name: "Plank shield +1",
			stackLimit: 1,
			kind: "other",
			weight: 2500,
			value: 50,
			slot: "shield",
			armour: 2,
			visibility: 70,
			base: "plank-shield",
			grade: 1
		},
		{
			id: "plank-shield-2",
			name: "Plank shield +2",
			stackLimit: 1,
			kind: "other",
			weight: 2500,
			value: 125,
			slot: "shield",
			armour: 3,
			visibility: 70,
			base: "plank-shield",
			grade: 2
		},
		{
			id: "plank-shield-3",
			name: "Plank shield +3",
			stackLimit: 1,
			kind: "other",
			weight: 2500,
			value: 313,
			slot: "shield",
			armour: 4,
			visibility: 70,
			base: "plank-shield",
			grade: 3
		},
		{
			id: "boar-tusk",
			name: "Boar tusk",
			stackLimit: 10,
			kind: "other",
			weight: 200,
			value: 3
		},
		{
			id: "boar-hide",
			name: "Boar hide",
			stackLimit: 20,
			kind: "other",
			weight: 250,
			value: 4
		},
		{
			id: "wolf-pelt",
			name: "Wolf pelt",
			stackLimit: 20,
			kind: "other",
			weight: 350,
			value: 8
		},
		{
			id: "wolf-fang",
			name: "Wolf fang",
			stackLimit: 10,
			kind: "other",
			weight: 100,
			value: 6
		},
		{
			id: "warden-shard",
			name: "Warden's shard",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 0
		},
		{
			id: "boar-corpse",
			name: "Boar corpse",
			stackLimit: 1,
			kind: "other",
			weight: 2e3,
			value: 1,
			slots: 25
		},
		{
			id: "wolf-corpse",
			name: "Wolf corpse",
			stackLimit: 1,
			kind: "other",
			weight: 1500,
			value: 1,
			slots: 25
		},
		{
			id: "burrow-tail",
			name: "Burrow tail",
			stackLimit: 10,
			kind: "other",
			weight: 100,
			value: 3
		},
		{
			id: "spider-silk",
			name: "Spider silk",
			stackLimit: 10,
			kind: "other",
			weight: 50,
			value: 6
		},
		{
			id: "goblin-ear",
			name: "Goblin ear",
			stackLimit: 10,
			kind: "other",
			weight: 100,
			value: 8
		},
		{
			id: "bone-dust",
			name: "Bone dust",
			stackLimit: 10,
			kind: "other",
			weight: 150,
			value: 10
		},
		{
			id: "bear-claw",
			name: "Bear claw",
			stackLimit: 10,
			kind: "other",
			weight: 200,
			value: 15
		},
		{
			id: "bear-hide",
			name: "Bear hide",
			stackLimit: 20,
			kind: "other",
			weight: 500,
			value: 14
		},
		{
			id: "warg-fang",
			name: "Warg fang",
			stackLimit: 10,
			kind: "other",
			weight: 150,
			value: 25
		},
		{
			id: "troll-tooth",
			name: "Troll tooth",
			stackLimit: 10,
			kind: "other",
			weight: 250,
			value: 40
		},
		{
			id: "horn-fragment",
			name: "Horn fragment",
			stackLimit: 10,
			kind: "other",
			weight: 300,
			value: 60
		},
		{
			id: "hare-pelt",
			name: "Hare pelt",
			stackLimit: 20,
			kind: "other",
			weight: 100,
			value: 3
		},
		{
			id: "adder-skin",
			name: "Adder skin",
			stackLimit: 20,
			kind: "other",
			weight: 60,
			value: 5
		},
		{
			id: "fox-pelt",
			name: "Fox pelt",
			stackLimit: 20,
			kind: "other",
			weight: 200,
			value: 4
		},
		{
			id: "venison",
			name: "Venison",
			stackLimit: 10,
			kind: "food",
			weight: 400,
			heal: 30,
			fedMs: 18e5,
			poisonMs: 2e4,
			value: 12
		},
		{
			id: "old-ledger",
			name: "Old ledger",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 0
		},
		{
			id: "cairn-seal",
			name: "Cairn seal",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 0
		},
		{
			id: "chart-scrap",
			name: "Chart scrap",
			stackLimit: 10,
			kind: "other",
			weight: 20,
			value: 0
		},
		{
			id: "abbey-psalter",
			name: "Abbey psalter",
			stackLimit: 1,
			kind: "other",
			weight: 400,
			value: 0
		},
		{
			id: "torch",
			name: "Torch",
			stackLimit: 1,
			kind: "other",
			weight: 500,
			value: 5,
			slot: "shield",
			armour: 0,
			visibility: 100,
			light: !0
		},
		{
			id: "old-pitchfork",
			name: "Old rusty pitchfork",
			stackLimit: 1,
			kind: "weapon",
			weight: 2500,
			value: 3,
			attack: {
				min: 3,
				max: 5
			},
			skill: "polearm"
		},
		{
			id: "oak-club",
			name: "Oak club",
			stackLimit: 1,
			kind: "weapon",
			weight: 1800,
			value: 90,
			attack: {
				min: 3,
				max: 6
			},
			skill: "blunt"
		},
		{
			id: "flint-dagger",
			name: "Flint dagger",
			stackLimit: 1,
			kind: "weapon",
			weight: 600,
			value: 100,
			attack: {
				min: 4,
				max: 5
			},
			skill: "blade"
		},
		{
			id: "ash-pitchfork",
			name: "Ash pitchfork",
			stackLimit: 1,
			kind: "weapon",
			weight: 2200,
			value: 180,
			attack: {
				min: 4,
				max: 6
			},
			skill: "polearm"
		},
		{
			id: "iron-cleaver",
			name: "Iron cleaver",
			stackLimit: 1,
			kind: "weapon",
			weight: 1400,
			value: 200,
			attack: {
				min: 4,
				max: 6
			},
			skill: "blade"
		},
		{
			id: "studded-mace",
			name: "Studded mace",
			stackLimit: 1,
			kind: "weapon",
			weight: 3e3,
			value: 400,
			attack: {
				min: 4,
				max: 7
			},
			skill: "blunt"
		},
		{
			id: "steel-dirk",
			name: "Steel dirk",
			stackLimit: 1,
			kind: "weapon",
			weight: 800,
			value: 450,
			attack: {
				min: 5,
				max: 6
			},
			skill: "blade"
		},
		{
			id: "cairn-keepers-fork",
			name: "Cairn-keeper's fork",
			stackLimit: 1,
			kind: "weapon",
			weight: 2e3,
			value: 800,
			attack: {
				min: 5,
				max: 7
			},
			skill: "polearm"
		},
		{
			id: "hornsteel-blade",
			name: "Hornsteel blade",
			stackLimit: 1,
			kind: "weapon",
			weight: 1600,
			value: 800,
			attack: {
				min: 5,
				max: 7
			},
			skill: "blade"
		},
		{
			id: "night-stiletto",
			name: "Night stiletto",
			stackLimit: 1,
			kind: "weapon",
			weight: 700,
			value: 800,
			attack: {
				min: 6,
				max: 6
			},
			skill: "blade"
		},
		{
			id: "sling",
			name: "Sling",
			stackLimit: 1,
			kind: "weapon",
			weight: 300,
			value: 40,
			shot: {
				range: 5,
				min: 2,
				max: 5,
				intervalMs: 2400,
				skill: "distance",
				ammo: "pebble"
			}
		},
		{
			id: "pebble",
			name: "Pebble",
			stackLimit: 50,
			kind: "other",
			weight: 30,
			value: 1,
			ammoBreakPercent: 25
		},
		{
			id: "hazel-wand",
			name: "Hazel wand",
			stackLimit: 1,
			kind: "weapon",
			weight: 400,
			value: 60,
			shot: {
				range: 4,
				min: 4,
				max: 8,
				intervalMs: 2800,
				skill: "magic",
				mana: 5
			}
		},
		{
			id: "mending-charm",
			name: "Mending charm",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 60,
			shot: {
				range: 0,
				min: 11,
				max: 11,
				intervalMs: 2e3,
				skill: "healing",
				mana: 10,
				target: "self"
			}
		},
		{
			id: "apple",
			name: "Apple",
			stackLimit: 10,
			kind: "food",
			weight: 150,
			heal: 5,
			fedMs: 6e5,
			value: 3
		},
		{
			id: "mums-meal",
			name: "Mum's meal",
			stackLimit: 1,
			kind: "food",
			weight: 400,
			heal: 30,
			fullMs: 354e4,
			value: 0
		},
		{
			id: "chest",
			name: "Chest",
			stackLimit: 1,
			kind: "other",
			weight: 12e3,
			value: 0,
			thing: 46,
			slots: 25
		},
		{
			id: "bed",
			name: "Bed",
			stackLimit: 1,
			kind: "other",
			weight: 2e4,
			value: 0
		},
		{
			id: "stash",
			name: "Chest",
			stackLimit: 1,
			kind: "other",
			weight: 12e3,
			value: 0,
			thing: 59
		},
		{
			id: "barrel",
			name: "Barrel",
			stackLimit: 1,
			kind: "other",
			weight: 1e4,
			value: 0,
			thing: 119
		},
		{
			id: "crate",
			name: "Crate",
			stackLimit: 1,
			kind: "other",
			weight: 8e3,
			value: 0,
			thing: 120
		},
		{
			id: "stool",
			name: "Stool",
			stackLimit: 1,
			kind: "other",
			weight: 3e3,
			value: 0,
			thing: 122
		},
		{
			id: "chair",
			name: "Chair",
			stackLimit: 1,
			kind: "other",
			weight: 4e3,
			value: 0,
			thing: 286
		},
		{
			id: "masons-maul",
			name: "Mason's maul",
			stackLimit: 1,
			kind: "weapon",
			weight: 3200,
			value: 600,
			attack: {
				min: 5,
				max: 7
			},
			skill: "blunt"
		},
		{
			id: "foremans-tally",
			name: "Foreman's tally",
			stackLimit: 1,
			kind: "other",
			weight: 400,
			value: 0
		},
		{
			id: "iron-key",
			name: "Iron key",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0,
			opens: "iron-lock"
		},
		{
			id: "shaft-key",
			name: "Shaft key",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0,
			opens: "shaft-lock"
		},
		{
			id: "bearwards-hook-pike",
			name: "Bearward's hook-pike",
			stackLimit: 1,
			kind: "weapon",
			weight: 2400,
			value: 1200,
			attack: {
				min: 6,
				max: 8
			},
			skill: "polearm"
		},
		{
			id: "hall-key",
			name: "Hall key",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0,
			opens: "hall-lock"
		},
		{
			id: "hold-key",
			name: "Hold key",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0,
			opens: "hold-lock"
		},
		{
			id: "bearwards-horn",
			name: "Bearward's horn",
			stackLimit: 1,
			kind: "other",
			weight: 600,
			value: 0
		},
		{
			id: "linen-shirt",
			name: "Linen shirt",
			stackLimit: 1,
			kind: "other",
			weight: 500,
			value: 8,
			slot: "armour",
			armour: 0,
			visibility: 65
		},
		{
			id: "chipped-knife",
			name: "Chipped kitchen knife",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 0
		},
		{
			id: "kitchen-knife",
			name: "Kitchen knife",
			stackLimit: 1,
			kind: "other",
			weight: 300,
			value: 0
		},
		{
			id: "dads-loaf",
			name: "Dad's loaf",
			stackLimit: 1,
			kind: "other",
			weight: 400,
			value: 0
		},
		{
			id: "captains-warhammer",
			name: "Captain's warhammer",
			stackLimit: 1,
			kind: "weapon",
			skill: "blunt",
			attack: {
				min: 6,
				max: 8
			},
			weight: 3e3,
			value: 1200
		},
		{
			id: "crypt-key",
			name: "Crypt key",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0,
			opens: "crypt-lock"
		},
		{
			id: "captains-signet",
			name: "Captain's signet",
			stackLimit: 1,
			kind: "other",
			weight: 100,
			value: 0
		}
	]
}, t = [
	"maps/test.json",
	"tiles.json",
	"monsters.json",
	"npcs.json",
	"quests.json"
], n = [
	"format",
	"rev",
	"savedAt",
	"by",
	"note",
	"files"
], r = /^[0-9a-f]{64}$/, i = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
function a(e) {
	return {
		ok: !1,
		reason: e
	};
}
function o(e) {
	let o;
	try {
		o = JSON.parse(e);
	} catch {
		return a("not valid JSON");
	}
	if (typeof o != "object" || !o || Array.isArray(o)) return a("not a JSON object");
	let s = o;
	for (let e of Object.keys(s)) if (!n.includes(e)) return a(`unknown key "${e}"`);
	if (s.format !== 3) return a("format must be 3");
	let c = s.rev;
	if (typeof c != "number" || !Number.isInteger(c) || c < 1) return a("rev must be a positive whole number");
	let l = s.savedAt;
	if (typeof l != "string" || !i.test(l) || Number.isNaN(Date.parse(l))) return a("savedAt must be an ISO 8601 UTC time");
	let u = s.by;
	if (u !== "mapmaker" && u !== "script") return a("by must be \"mapmaker\" or \"script\"");
	if ("note" in s && typeof s.note != "string") return a("note must be a string");
	let d = s.files;
	if (typeof d != "object" || !d || Array.isArray(d)) return a("files must be an object");
	let f = d;
	for (let e of Object.keys(f)) if (!t.includes(e)) return a(`unknown file "${e}"`);
	let p = {};
	for (let e of t) {
		let t = f[e];
		if (t === void 0) return a(`missing file "${e}"`);
		if (typeof t != "string" || !r.test(t)) return a(`bad hash for "${e}"`);
		p[e] = t;
	}
	let m = {
		format: 3,
		rev: c,
		savedAt: l,
		by: u,
		files: p
	};
	return typeof s.note == "string" && (m.note = s.note), {
		ok: !0,
		manifest: m
	};
}
async function s(e, t = globalThis.crypto.subtle) {
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return Array.from(new Uint8Array(n), (e) => e.toString(16).padStart(2, "0")).join("");
}
// ../../packages/shared/src/constants.ts
var c = 2e3, l = [
	"helmet",
	"amulet",
	"armour",
	"legs",
	"boots",
	"gloves",
	"ring",
	"ring",
	"shield",
	"backpack"
], u = [
	"invited",
	"coOwners",
	"blocked"
];
// ../../packages/shared/src/convert.ts
function d(e, t) {
	return Math.floor((2 * e + t) / (2 * t));
}
function f(e, t) {
	return d(e * t, 1e3);
}
// ../../packages/shared/src/nest.ts
var p = "chest", m = 1e3;
l.indexOf("backpack"), Math.floor(c / 1e3);
var h = [0];
for (let e = 1; e <= 100; e += 1) {
	let t = e - 1;
	h.push(10 * t * t * t + 40 * t * t);
}
// ../../packages/shared/src/trades.ts
var g = [
	"mining",
	"woodcutting",
	"skinning",
	"smithing",
	"tailoring"
], _ = 3e4, v = 36e5, y = [
	{
		dx: 0,
		dy: 0
	},
	{
		dx: 1,
		dy: 0
	},
	{
		dx: 1,
		dy: -1
	},
	{
		dx: 0,
		dy: -1
	},
	{
		dx: -1,
		dy: -1
	},
	{
		dx: -1,
		dy: 0
	},
	{
		dx: -1,
		dy: 1
	},
	{
		dx: 0,
		dy: 1
	},
	{
		dx: 1,
		dy: 1
	},
	{
		dx: 2,
		dy: 0
	},
	{
		dx: 2,
		dy: -1
	},
	{
		dx: 2,
		dy: -2
	},
	{
		dx: 1,
		dy: -2
	},
	{
		dx: 0,
		dy: -2
	},
	{
		dx: -1,
		dy: -2
	},
	{
		dx: -2,
		dy: -2
	},
	{
		dx: -2,
		dy: -1
	},
	{
		dx: -2,
		dy: 0
	},
	{
		dx: -2,
		dy: 1
	},
	{
		dx: -2,
		dy: 2
	},
	{
		dx: -1,
		dy: 2
	},
	{
		dx: 0,
		dy: 2
	},
	{
		dx: 1,
		dy: 2
	},
	{
		dx: 2,
		dy: 2
	},
	{
		dx: 2,
		dy: 1
	}
];
function b(e) {
	return e <= 1 ? 1 : e <= 9 ? 9 : 25;
}
function x(e, t) {
	return y.slice(0, b(t)).map((t) => ({
		x: e.x + t.dx,
		y: e.y + t.dy
	}));
}
var S = [
	"id",
	"name",
	"level",
	"minLevel",
	"homes",
	"pinned"
], C = ["x", "y"];
function w(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function T(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function E(e, t, n) {
	let r = [];
	return e.forEach((e, i) => {
		let a = `${t}[${i}]`;
		if (!w(e) || !T(e.x) || !T(e.y)) n.push(`${a} must be a tile with whole numbers x and y.`);
		else {
			for (let t of Object.keys(e)) C.includes(t) || n.push(`${a}: the key "${t}" is not part of the format.`);
			r.push({
				x: e.x,
				y: e.y,
				index: i
			});
		}
	}), r;
}
function D(e, t, n) {
	if (!Array.isArray(e)) return ["markers.spots must be a list."];
	let r = [];
	e.length > 200 && r.push("markers.spots has more than 200 spots.");
	let i = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t) ? t : []) w(e) && T(e.x) && T(e.y) && T(e.level) && i.add(`${e.level},${e.x},${e.y}`);
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.slice(0, 200).forEach((e, t) => {
		let s = `markers.spots[${t}]`;
		if (!w(e)) {
			r.push(`${s} must be an object.`);
			return;
		}
		for (let t of Object.keys(e)) S.includes(t) || r.push(`${s}: the key "${t}" is not part of the format.`);
		let c = e.id;
		if (typeof c != "string" || !/^[a-z0-9-]+$/.test(c)) r.push(`${s}: "id" must be a lower-case slug (a to z, 0 to 9 and -).`);
		else {
			let e = a.get(c);
			e === void 0 ? a.set(c, t) : r.push(`${s}: the id "${c}" is already used by markers.spots[${e}].`);
		}
		let l = e.name;
		(typeof l != "string" || l.length < 1 || l.length > 40) && r.push(`${s}: "name" must be 1 to 40 characters.`);
		let u = e.level, d = T(u) && u >= 0 && u < n;
		d || r.push(`${s}: "level" must be a whole number of a level of the map (0 to ${n - 1}).`);
		let f = e.minLevel;
		(!T(f) || f < 1 || f > 100) && r.push(`${s}: "minLevel" must be a whole number from 1 to 100.`);
		let p = e.homes, m = /* @__PURE__ */ new Set();
		if (!Array.isArray(p)) r.push(`${s}: "homes" must be a list of tiles.`);
		else if (p.length === 0) r.push(`${s} has no home; a spot needs 1 to 200.`);
		else {
			p.length > 200 && r.push(`${s} has more than 200 homes.`);
			for (let { x: e, y: n, index: a } of E(p.slice(0, 200), `${s}.homes`, r)) {
				let c = `${s}.homes[${a}]: (${e}, ${n})`, l = `${u},${e},${n}`;
				if (m.has(`${e},${n}`)) {
					r.push(`${c} is listed twice in this spot.`);
					continue;
				}
				if (m.add(`${e},${n}`), !d) continue;
				i.has(l) || r.push(`${c} is not the tile of a spawn on level ${u}.`);
				let f = o.get(l);
				f === void 0 ? o.set(l, t) : r.push(`${c} is already a home of markers.spots[${f}].`);
			}
		}
		let h = e.pinned;
		if (h !== void 0) {
			if (!Array.isArray(h)) r.push(`${s}: "pinned" must be a list of tiles.`);
			else {
				let e = /* @__PURE__ */ new Set();
				for (let { x: t, y: n, index: i } of E(h, `${s}.pinned`, r)) e.has(`${t},${n}`) ? r.push(`${s}.pinned[${i}]: (${t}, ${n}) is listed twice.`) : m.has(`${t},${n}`) || r.push(`${s}.pinned[${i}]: (${t}, ${n}) is not one of the homes of this spot.`), e.add(`${t},${n}`);
			}
		}
	}), r;
}
// ../../packages/shared/src/zone.ts
var O = ["kind", "area"], k = [
	"x0",
	"y0",
	"x1",
	"y1"
];
function A(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function j(e, t, n) {
	if (!Array.isArray(e)) return ["markers.zones must be a list."];
	let r = [];
	return e.forEach((e, i) => {
		let a = `markers.zones[${i}]`;
		if (!A(e)) {
			r.push(`${a} must be an object.`);
			return;
		}
		for (let t of Object.keys(e)) O.includes(t) || r.push(`${a}: the key "${t}" is not part of the format.`);
		e.kind !== "protection" && r.push(`${a}: "kind" must be "protection".`);
		let o = e.area;
		if (!A(o)) {
			r.push(`${a}: "area" must be an object with x0, y0, x1 and y1.`);
			return;
		}
		for (let e of Object.keys(o)) k.includes(e) || r.push(`${a}.area: the key "${e}" is not part of the format.`);
		let s = !0;
		for (let e of k) typeof o[e] == "number" && Number.isInteger(o[e]) || (r.push(`${a}.area: "${e}" must be a whole number.`), s = !1);
		if (!s) return;
		let { x0: c, y0: l, x1: u, y1: d } = o;
		(c > u || l > d) && r.push(`${a}.area: x0 and y0 must not be greater than x1 and y1.`), Number.isFinite(t) && Number.isFinite(n) && (c < 0 || l < 0 || u >= t || d >= n) && r.push(`${a}.area: the rectangle must lie inside the map (${t} by ${n} tiles).`);
	}), r;
}
var ee = ["forge", "loom"], M = [
	"north",
	"south",
	"west",
	"east"
], te = [
	"north",
	"east",
	"south",
	"west"
];
function N(e, t, n, r) {
	return e.level === r && t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1;
}
var P = "none", ne = 2, re = 16, ie = [
	"x",
	"y",
	"level",
	"movable",
	"openable",
	"shutterable",
	"lit",
	"loot",
	"quest",
	"lock"
], ae = [
	"id",
	"kind",
	"x",
	"y",
	"level",
	"facing",
	"push"
];
function oe(e, t, n, r) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r)) return 1;
	let i = e.levels[t];
	return i === void 0 || n < 0 || r < 0 || n >= e.widthTiles || r >= e.heightTiles ? 1 : i[r * e.widthTiles + n] ?? 1;
}
function F(e, t, n, r, i) {
	if (r < 0 || i < 0 || r >= e.widthChunks * 16 || i >= e.heightChunks * 16) return 0;
	let a = e.levels[t]?.layers[n];
	if (a === void 0) return 0;
	let o = Math.floor(r / 16), s = Math.floor(i / 16), c = a[s * e.widthChunks + o];
	if (c == null) return 0;
	let l = c[(i - s * 16) * 16 + (r - o * 16)];
	return l === void 0 ? 0 : l;
}
function se(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
	for (let e of t.tiles) e.walkCost !== void 0 && g.set(e.id, e.walkCost), e.swing !== void 0 && h.set(e.id, M.indexOf(e.swing) + 1), e.herb !== void 0 && p.set(e.id, { item: e.herb }), e.node !== void 0 && p.set(e.id, {
		item: e.node.item,
		trade: e.node.trade,
		regrowMs: e.node.regrowMs
	}), e.workplace !== void 0 && m.set(e.id, e.workplace === !0 ? "alchemy" : e.workplace), n.set(e.id, e.blocks), e.movable === !0 && i.add(e.id), e.container === !0 && a.add(e.id), e.container === !0 && e.quest === !0 && o.add(e.id), e.bed === !0 && s.add(e.id), e.depot === !0 && c.add(e.id), e.gate === !0 && l.add(e.id), e.stall === !0 && u.add(e.id), e.mailbox === !0 && d.add(e.id), e.passable === !0 && f.add(e.id), e.opens !== void 0 && r.set(e.id, e.opens);
	let _ = e.widthChunks * 16, v = e.heightChunks * 16, y = [], b = [], x = [], S = [], C = [];
	for (let t = 0; t < e.levels.length; t += 1) {
		let i = new Uint8Array(_ * v), w = new Uint8Array(_ * v), T = new Uint8Array(_ * v).fill(100);
		for (let y = 0; y < v; y += 1) for (let v = 0; v < _; v += 1) {
			let b = F(e, t, 0, v, y), x = n.get(b);
			T[y * _ + v] = g.get(b) ?? 100;
			let E = F(e, t, 1, v, y), D = n.get(E), O = r.get(E), k = 0;
			if (x === void 0 || x) k = 1;
			else if (O === "door") k = 2, w[y * _ + v] = h.get(E) ?? 0;
			else if (O === "window") k = 3;
			else if (D === !0) {
				let e = p.get(E);
				e !== void 0 && S.push(e.trade === void 0 || e.regrowMs === void 0 ? {
					x: v,
					y,
					level: t,
					item: e.item
				} : {
					x: v,
					y,
					level: t,
					item: e.item,
					trade: e.trade,
					regrowMs: e.regrowMs
				});
				let n = m.get(E);
				n !== void 0 && C.push({
					x: v,
					y,
					level: t,
					station: n
				}), k = a.has(E) ? o.has(E) ? 10 : 4 : s.has(E) ? 5 : e === void 0 ? n === void 0 ? c.has(E) ? 8 : l.has(E) ? 9 : u.has(E) ? 11 : d.has(E) ? 12 : f.has(E) ? 13 : 1 : 7 : 6;
			}
			i[y * _ + v] = k;
		}
		y.push(i), b.push(w), x.push(T);
	}
	let w = (t) => {
		if (!Number.isInteger(t.level) || t.level < 0 || t.level >= e.levels.length || !Number.isInteger(t.x) || !Number.isInteger(t.y) || t.x < 0 || t.y < 0 || t.x >= _ || t.y >= v) return !1;
		let r = n.get(F(e, t.level, 0, t.x, t.y)), a = F(e, t.level, 1, t.x, t.y);
		return r === !1 && (n.get(a) !== !0 || i.has(a));
	}, T = e.markers.stairs.filter((e) => w(e.to)), E = e.markers.portals.filter((t) => t.toMap === e.name && w(t.to)), D = (t, n, r) => Number.isInteger(t) && Number.isInteger(n) && Number.isInteger(r) && r >= 0 && r < e.levels.length && t >= 0 && n >= 0 && t < _ && n < v, O = (e.markers.gates ?? []).filter((t) => D(t.x, t.y, t.level) && l.has(F(e, t.level, 1, t.x, t.y)) && t.to.length > 0 && t.to.every(w) && (t.rooms === void 0 || t.rooms.length === t.to.length && t.rooms.every((e) => D(e.x0, e.y0, e.level) && D(e.x1, e.y1, e.level) && e.x0 <= e.x1 && e.y0 <= e.y1) && t.rooms.every((e, n) => {
		let r = t.to[n];
		return r.level === e.level && r.x >= e.x0 && r.x <= e.x1 && r.y >= e.y0 && r.y <= e.y1;
	}))), k = e.markers.houses, A = (e.markers.arrivals ?? []).filter(w), j = h.size === 0 ? {
		widthTiles: _,
		heightTiles: v,
		levels: y,
		stairs: T
	} : {
		widthTiles: _,
		heightTiles: v,
		levels: y,
		stairs: T,
		leaves: b
	}, ee = g.size === 0 ? j : {
		...j,
		costs: x
	}, te = E.length === 0 ? ee : {
		...ee,
		portals: E
	}, N = S.length === 0 ? te : {
		...te,
		herbs: S
	}, P = C.length === 0 ? N : {
		...N,
		workplaces: C
	}, ne = O.length === 0 ? P : {
		...P,
		gates: O
	}, re = A.length === 0 ? ne : {
		...ne,
		arrivals: A
	}, ie = k === void 0 ? re : {
		...re,
		houses: k
	}, ae = e.markers.dungeons, oe = ae === void 0 || ae.length === 0 ? ie : {
		...ie,
		dungeons: ae
	}, se = e.markers.towns;
	return se === void 0 || se.length === 0 ? oe : {
		...oe,
		towns: se
	};
}
function ce(e, t, n) {
	return (e ?? []).find((e) => t >= e.area.x0 && t <= e.area.x1 && n >= e.area.y0 && n <= e.area.y1)?.id ?? "none";
}
function le(e, t, n, r) {
	let i = (e) => e.level === t && e.x === n && e.y === r;
	return (e.stairs ?? []).find(i) ?? (e.portals ?? []).find(i);
}
function I(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function L(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function R(e) {
	return typeof e == "string" && e.length > 0;
}
function ue(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
var de = 100, fe = 1e3;
function z(e) {
	return e.length > de;
}
function pe(e, t, n, r) {
	let { x0: i, y0: a, x1: o, y1: s } = r, c = (r, i) => t.get(F(e, n, 0, r, i))?.blocks === !1, l = (r, i) => c(r, i) && t.get(F(e, n, 1, r, i))?.blocks !== !0, u = 0;
	for (let r = a; r <= s; r += 1) for (let d = i; d <= o; d += 1) if ((d === i || d === o || r === a || r === s) && t.get(F(e, n, 1, d, r))?.opens === "door" && c(d, r) && (u += 1, d === i ? l(d - 1, r) : d === o ? l(d + 1, r) : l(d, r + (r === a ? -1 : 1)))) return null;
	return u === 0 ? "door" : "outside";
}
function B(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function me(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (!I(e)) return t.push("The tile types file is not an object."), n;
	B(e, ["format", "tiles"], "The tile types file", t), e.format !== 1 && t.push("The tile types file must have format 1.");
	let r = e.tiles;
	if (!Array.isArray(r)) return t.push("The tile types file must have a \"tiles\" list."), n;
	let i = /* @__PURE__ */ new Set();
	return r.forEach((e, r) => {
		if (z(t)) return;
		if (!I(e)) {
			t.push(`Tile type entry ${r} is not an object.`);
			return;
		}
		let a = e.id, o = L(a) ? `tile type ${a}` : `tile type entry ${r}`;
		B(e, /* @__PURE__ */ "id.name.image.layer.blocks.opens.openImage.swing.container.bed.herb.pickedImage.workplace.node.depot.gate.stall.mailbox.walkCost.movable.item.joined.turnsTo.quest.shutImage.torch.outImage.passable.raises.sittable.flat".split("."), o, t);
		let s = !0;
		!L(a) || a < 1 ? (t.push(`${o}: the id must be a whole number of 1 or more.`), s = !1) : i.has(a) ? (t.push(`${o}: the id is used more than once.`), s = !1) : i.add(a);
		let c = e.layer;
		c !== 0 && c !== 1 && c !== 3 && (t.push(`${o}: the layer must be 0, 1 or 3.`), s = !1);
		let l = e.blocks;
		typeof l == "boolean" ? c === 3 && l && (t.push(`${o}: a layer 3 tile type cannot block.`), s = !1) : (t.push(`${o}: "blocks" must be true or false.`), s = !1), R(e.name) || (t.push(`${o}: the name must be a non-empty string.`), s = !1), R(e.image) || (t.push(`${o}: the image must be a non-empty string.`), s = !1);
		let u = e.opens;
		u === void 0 ? e.openImage !== void 0 && (t.push(`${o}: "openImage" is only allowed with "opens".`), s = !1) : u !== "door" && u !== "window" ? (t.push(`${o}: "opens" must be "door" or "window".`), s = !1) : (c !== 1 && (t.push(`${o}: a tile type that opens must be on layer 1.`), s = !1), l !== !0 && (t.push(`${o}: a tile type that opens must block.`), s = !1), R(e.openImage) || (t.push(`${o}: a tile type that opens needs an "openImage" that is a non-empty string.`), s = !1));
		let d = e.swing;
		d !== void 0 && (M.some((e) => e === d) ? u !== "door" && (t.push(`${o}: "swing" is only allowed on a door (a type with "opens": "door").`), s = !1) : (t.push(`${o}: "swing" must be "north", "south", "west" or "east".`), s = !1));
		let f = e.container;
		f !== void 0 && (f === !0 ? c === 1 ? l === !0 ? u !== void 0 && (t.push(`${o}: a container tile type cannot open.`), s = !1) : (t.push(`${o}: a container tile type must block.`), s = !1) : (t.push(`${o}: a container tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "container" must be true when present.`), s = !1));
		let p = e.bed;
		p !== void 0 && (p === !0 ? c === 1 ? l === !0 ? u === void 0 ? f !== void 0 && (t.push(`${o}: a bed tile type cannot be a container.`), s = !1) : (t.push(`${o}: a bed tile type cannot open.`), s = !1) : (t.push(`${o}: a bed tile type must block.`), s = !1) : (t.push(`${o}: a bed tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "bed" must be true when present.`), s = !1));
		let m = e.depot;
		m !== void 0 && (m === !0 ? c === 1 ? l === !0 ? [
			u,
			f,
			p,
			e.herb,
			e.node,
			e.workplace
		].some((e) => e !== void 0) && (t.push(`${o}: a depot tile type cannot be a door, window, container, bed, herb, node or workplace.`), s = !1) : (t.push(`${o}: a depot tile type must block.`), s = !1) : (t.push(`${o}: a depot tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "depot" must be true when present.`), s = !1));
		let h = e.gate;
		h !== void 0 && (h === !0 ? c === 1 ? l === !0 ? [
			u,
			f,
			p,
			e.herb,
			e.node,
			e.workplace,
			e.depot
		].some((e) => e !== void 0) && (t.push(`${o}: a gate tile type cannot be a door, window, container, bed, herb, node, workplace or depot.`), s = !1) : (t.push(`${o}: a gate tile type must block.`), s = !1) : (t.push(`${o}: a gate tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "gate" must be true when present.`), s = !1));
		let _ = e.stall;
		_ !== void 0 && (_ === !0 ? c === 1 ? l === !0 ? [
			u,
			f,
			p,
			e.herb,
			e.node,
			e.workplace,
			e.depot,
			h
		].some((e) => e !== void 0) && (t.push(`${o}: a stall tile type cannot be a door, window, container, bed, herb, node, workplace, depot or gate.`), s = !1) : (t.push(`${o}: a stall tile type must block.`), s = !1) : (t.push(`${o}: a stall tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "stall" must be true when present.`), s = !1));
		let v = e.mailbox;
		v !== void 0 && (v === !0 ? c === 1 ? l === !0 ? [
			u,
			f,
			p,
			e.herb,
			e.node,
			e.workplace,
			e.depot,
			h,
			_,
			e.quest
		].some((e) => e !== void 0) && (t.push(`${o}: a letter box tile type cannot be a door, window, container, bed, herb, node, workplace, depot, gate, stall or quest chest.`), s = !1) : (t.push(`${o}: a letter box tile type must block.`), s = !1) : (t.push(`${o}: a letter box tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "mailbox" must be true when present.`), s = !1));
		let y = e.walkCost;
		y !== void 0 && (!L(y) || y < 50 || y > 250 ? (t.push(`${o}: "walkCost" must be a whole number from 50 to 250.`), s = !1) : c === 0 ? l !== !1 && (t.push(`${o}: a tile type with "walkCost" must not block.`), s = !1) : (t.push(`${o}: a tile type with "walkCost" must be on layer 0.`), s = !1));
		let b = e.herb, x = e.workplace, S = e.node;
		S !== void 0 && (I(S) ? (B(S, [
			"trade",
			"item",
			"regrowMs"
		], `${o} node`, t), g.some((e) => e === S.trade) || (t.push(`${o}: the node "trade" must be one of ${g.join(", ")}.`), s = !1), R(S.item) || (t.push(`${o}: the node "item" must be the id of an item, a non-empty string.`), s = !1), (!L(S.regrowMs) || S.regrowMs < 1) && (t.push(`${o}: the node "regrowMs" must be a whole number of milliseconds, 1 or more.`), s = !1)) : (t.push(`${o}: "node" must be an object with "trade", "item" and "regrowMs".`), s = !1)), S !== void 0 && !R(e.pickedImage) && (t.push(`${o}: a node tile type needs a "pickedImage" that is a non-empty string.`), s = !1), b === void 0 ? e.pickedImage !== void 0 && S === void 0 && (t.push(`${o}: "pickedImage" is only allowed with "herb" or "node".`), s = !1) : (R(b) || (t.push(`${o}: "herb" must be the id of an item, a non-empty string.`), s = !1), R(e.pickedImage) || (t.push(`${o}: a herb tile type needs a "pickedImage" that is a non-empty string.`), s = !1)), x !== void 0 && x !== !0 && !ee.some((e) => e === x) && (t.push(`${o}: "workplace" must be true when present, or "forge" or "loom".`), s = !1), (b !== void 0 || x !== void 0 || S !== void 0) && (c === 1 ? l !== !0 && (t.push(`${o}: a herb or workplace tile type must block.`), s = !1) : (t.push(`${o}: a herb or workplace tile type must be on layer 1.`), s = !1), [
			u,
			f,
			p,
			b,
			S,
			x
		].filter((e) => e !== void 0).length > 1 && (t.push(`${o}: a tile type can be only one of a door or window, container, bed, herb, node and workplace.`), s = !1));
		let C = e.quest;
		C !== void 0 && (C === !0 ? f !== !0 && (t.push(`${o}: "quest" is only for a container tile type.`), s = !1) : (t.push(`${o}: "quest" must be true when present.`), s = !1));
		let w = e.movable;
		w !== void 0 && (w === !0 ? c === 1 ? [
			u,
			h,
			m,
			b,
			S,
			C
		].some((e) => e !== void 0) ? (t.push(`${o}: a door, window, gate, depot, herb, node or quest chest cannot be movable.`), s = !1) : _ === void 0 ? v !== void 0 && (t.push(`${o}: a letter box cannot be movable.`), s = !1) : (t.push(`${o}: a stall stand cannot be movable.`), s = !1) : (t.push(`${o}: a movable tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "movable" must be true when present.`), s = !1));
		let T = e.joined;
		T !== void 0 && (M.some((e) => e === T) ? c !== 1 && (t.push(`${o}: a joined tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "joined" must be "north", "south", "west" or "east".`), s = !1));
		let E = e.turnsTo;
		E !== void 0 && (!L(E) || E < 1) && (t.push(`${o}: "turnsTo" must be the id of a tile type, a whole number of 1 or more.`), s = !1);
		let D = e.item;
		D !== void 0 && (R(D) ? w === !0 ? T !== void 0 && (t.push(`${o}: a joined tile type is never lifted, so it has no "item".`), s = !1) : (t.push(`${o}: "item" is only for a movable tile type.`), s = !1) : (t.push(`${o}: "item" must be the id of an item, a non-empty string.`), s = !1));
		let O = e.shutImage;
		O !== void 0 && (R(O) ? u !== "window" && (t.push(`${o}: "shutImage" is only allowed on a window (a type with "opens": "window").`), s = !1) : (t.push(`${o}: "shutImage" must be a non-empty string.`), s = !1));
		let k = e.torch, A = e.outImage;
		k === void 0 ? A !== void 0 && (t.push(`${o}: "outImage" is only allowed with "torch".`), s = !1) : (k !== "standing" && k !== "south" && k !== "east" ? (t.push(`${o}: "torch" must be "standing", "south" or "east".`), s = !1) : ((c !== 1 || l !== !0) && (t.push(`${o}: a torch tile type must be on layer 1 and block.`), s = !1), [
			u,
			f,
			p,
			b,
			S,
			x,
			m,
			h,
			_,
			v,
			C,
			w,
			D,
			T
		].some((e) => e !== void 0) && (t.push(`${o}: a torch tile type cannot also be a door, window, container, bed, herb, node, workplace, depot, gate, stall, quest chest or movable thing.`), s = !1)), R(A) || (t.push(`${o}: a torch tile type needs an "outImage" that is a non-empty string.`), s = !1));
		let j = e.passable;
		j !== void 0 && (j === !0 ? w !== !0 && T === void 0 ? (t.push(`${o}: "passable" is only for a movable or joined tile type.`), s = !1) : [
			f,
			u,
			p,
			_,
			v,
			C,
			k
		].some((e) => e !== void 0) && (t.push(`${o}: a container, door, window, bed, stall, letter box, quest chest or torch cannot be passable.`), s = !1) : (t.push(`${o}: "passable" must be true when present.`), s = !1));
		let N = e.sittable;
		N !== void 0 && (te.some((e) => e === N) ? j !== !0 && (t.push(`${o}: "sittable" is only for a passable tile type.`), s = !1) : (t.push(`${o}: "sittable" must be "south", "west", "north" or "east".`), s = !1));
		let P = e.raises;
		P !== void 0 && (P !== 1 && P !== 2 && P !== 3 ? (t.push(`${o}: "raises" must be 1, 2 or 3.`), s = !1) : c !== 1 && (t.push(`${o}: a tile type that raises must be on layer 1.`), s = !1));
		let ne = e.flat;
		ne !== void 0 && (ne === !0 ? c !== 1 || l !== !1 ? (t.push(`${o}: a flat tile type must be on layer 1 and not block.`), s = !1) : (w !== void 0 || P !== void 0 || T !== void 0) && (t.push(`${o}: a flat tile type cannot be movable, raise or be joined.`), s = !1) : (t.push(`${o}: "flat" must be true when present.`), s = !1)), s && L(a) && n.set(a, e);
	}), _e(r, t), n;
}
var he = [
	"layer",
	"blocks",
	"movable",
	"container",
	"item",
	"passable",
	"raises"
], ge = /* @__PURE__ */ new Map([
	["east", "south"],
	["south", "east"],
	["west", "north"],
	["north", "west"]
]);
function _e(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let t of e) if (I(t) && L(t.id) && !n.has(t.id)) {
		n.set(t.id, t);
		let e = t.turnsTo;
		L(e) && e >= 1 && r.set(t.id, e);
	}
	let i = /* @__PURE__ */ new Map();
	for (let [e, a] of [...r]) n.has(a) ? i.set(a, [...i.get(a) ?? [], e]) : (t.push(`tile type ${e}: "turnsTo" names tile type ${a}, which does not exist.`), r.delete(e));
	for (let [e, n] of i) n.length > 1 && t.push(`tile type ${e}: it is the next facing of tile type ${n[0]} and of tile type ${n[1]}.`);
	let a = /* @__PURE__ */ new Set();
	for (let e of r.keys()) {
		if (a.has(e) || z(t)) continue;
		let i = [e], o = r.get(e);
		for (let t = 0; t <= r.size && o !== e && r.has(o); t += 1) i.push(o), o = r.get(o);
		if (o !== e) {
			r.has(o) || t.push(`tile type ${e}: its "turnsTo" chain does not come back to it; it ends at tile type ${o}, which has no "turnsTo".`);
			continue;
		}
		if (i.forEach((e) => a.add(e)), i.length !== 2 && i.length !== 4) {
			t.push(`tile type ${e}: its "turnsTo" cycle has ${i.length} tile type${i.length === 1 ? "" : "s"}; a piece has 2 or 4 facings.`);
			continue;
		}
		let s = n.get(e);
		for (let r of i.slice(1)) for (let i of he) n.get(r)[i] !== s[i] && t.push(`tile type ${r} turns with tile type ${e} and must have the same ${i}.`);
		for (let e of i) {
			let i = r.get(e), a = n.get(e).joined, o = n.get(i).joined;
			if (a === void 0 != (o === void 0)) {
				t.push(`tile type ${e} and tile type ${i} turn into each other, so both or neither must be "joined".`);
				break;
			}
			if (typeof a == "string" && ge.get(a) !== o) {
				t.push(`tile type ${e}: "joined" must swap between "east" and "south" (the half that stays) or between "west" and "north" (the half that moves) when it turns to tile type ${i}, which has "joined" "${String(o)}".`);
				break;
			}
		}
	}
}
function ve(e, t, n, r) {
	let i = new Set([...t].filter(([, e]) => e[r] === !0).map(([e]) => e)), a = [];
	if (i.size === 0) return a;
	for (let t = 0; t < n; t += 1) (e.levels[t]?.layers[1])?.forEach((n, r) => {
		n?.forEach((n, o) => {
			i.has(n) && a.push({
				x: r % e.widthChunks * 16 + o % 16,
				y: Math.floor(r / e.widthChunks) * 16 + Math.floor(o / 16),
				level: t
			});
		});
	});
	return a.sort((e, t) => e.level - t.level || e.y - t.y || e.x - t.x);
}
function ye(e, t, n) {
	if (!Array.isArray(e)) return ["markers.towns must be a list."];
	let r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = [];
	return e.forEach((e, s) => {
		let c = `Town ${s}`;
		if (!I(e)) {
			r.push(`${c} must be an object.`);
			return;
		}
		B(e, [
			"id",
			"name",
			"area"
		], c, r);
		let l = e.id;
		ue(l) ? l === "none" ? r.push(`${c}: the id "${P}" is reserved for the ground that is in no town.`) : i.has(l) ? r.push(`${c} has the same id as an earlier town.`) : i.add(l) : r.push(`${c}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
		let u = e.name, d = typeof u == "string" ? Array.from(u).length : 0;
		typeof u != "string" || d < ne || d > re || u !== u.trim() ? r.push(`${c}: name must be ${ne} to ${re} characters with no space at either end.`) : a.has(u.toLowerCase()) ? r.push(`${c} has the same name as an earlier town.`) : a.add(u.toLowerCase());
		let f = e.area;
		if (!I(f) || ![
			"x0",
			"y0",
			"x1",
			"y1"
		].every((e) => L(f[e]))) {
			r.push(`${c}: area must have whole numbers x0, y0, x1 and y1.`);
			return;
		}
		B(f, [
			"x0",
			"y0",
			"x1",
			"y1"
		], `${c} area`, r);
		let { x0: p, y0: m, x1: h, y1: g } = f;
		if (p > h || m > g) r.push(`${c}: area must have x0 <= x1 and y0 <= y1.`);
		else if (p < 0 || m < 0 || h >= t || g >= n) r.push(`${c}: area is outside the map.`);
		else {
			let e = o.find((e) => p <= e.x1 && e.x0 <= h && m <= e.y1 && e.y0 <= g);
			e !== void 0 && r.push(`${c} area overlaps the area of town ${e.index}.`), o.push({
				index: s,
				x0: p,
				y0: m,
				x1: h,
				y1: g
			});
		}
	}), r;
}
function be(e, t, n, r, i) {
	for (let a = 0; a < r; a += 1) for (let r = n.y0; r <= n.y1; r += 1) for (let o = n.x0; o <= n.x1; o += 1) if (t.get(F(e, a, 1, o, r))?.[i] === !0) return {
		x: o,
		y: r,
		level: a
	};
}
function V(e, t, n, r = []) {
	return I(e) && B(e, [
		"x",
		"y",
		"level",
		...r
	], t, n), !I(e) || !L(e.x) || !L(e.y) || !L(e.level) ? (n.push(`${t} must have whole numbers x, y and level.`), !1) : !0;
}
function H(e, t, n, r, i, a) {
	let o = !0;
	return (e.level < 0 || e.level >= i) && (a.push(`${t}: level ${e.level} does not exist.`), o = !1), (e.x < 0 || e.y < 0 || e.x >= n || e.y >= r) && (a.push(`${t}: tile (${e.x}, ${e.y}) is outside the map.`), o = !1), o;
}
function xe(e, t, n, r, i, a) {
	let o = [];
	return we(e, t, o, n, r, i, a), z(o) && (o.length = de, o.push(`There are more than ${de} problems; the rest are not listed.`)), o;
}
function Se(e) {
	let t = I(e.markers) ? e.markers : {}, n = t.start, r = t.portals, i = t.stairs, a = t.gates, o = t.spawns, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		I(e) && L(e.x) && L(e.y) && L(e.level) && s.set(`${e.level},${e.x},${e.y}`, t);
	};
	c(n, "the start tile");
	for (let e of Array.isArray(r) ? r : []) c(e, "a portal tile");
	for (let e of Array.isArray(i) ? i : []) c(e, "a stairs tile");
	for (let e of Array.isArray(i) ? i : []) c(I(e) ? e.to : void 0, "a stairs landing");
	for (let t of Array.isArray(r) ? r : []) c(I(t) && t.toMap === e.name ? t.to : void 0, "a portal landing");
	for (let e of Array.isArray(a) ? a : []) for (let t of I(e) && Array.isArray(e.to) ? e.to : []) c(t, "a gate landing");
	let l = t.zones !== void 0 && j(t.zones, Infinity, Infinity).length === 0 ? t.zones : [], u = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t.npcs) ? t.npcs : []) I(e) && L(e.x) && L(e.y) && L(e.level) && u.add(`${e.level},${e.x},${e.y}`);
	let d = /* @__PURE__ */ new Map();
	return (Array.isArray(o) ? o : []).forEach((e, t) => {
		if (I(e) && L(e.x) && L(e.y) && L(e.level)) {
			let n = `${e.level},${e.x},${e.y}`;
			d.has(n) || d.set(n, t);
		}
	}), {
		taken: s,
		zones: l,
		npcTilesOf: u,
		spawnTiles: d
	};
}
function Ce(e, t, n, r, i, a, o, s, c) {
	let l = e, u = s >= 0 && c >= 0 && s < r && c < i, d = n && u ? t.get(F(l, o, 0, s, c)) : void 0, f = n && u ? t.get(F(l, o, 1, s, c)) : void 0, p = u && (!n || d !== void 0 && !d.blocks && !(f !== void 0 && f.blocks)), m = `${o},${s},${c}`, h = a.taken.has(m) || a.spawnTiles.has(m) || a.npcTilesOf.has(m), g = a.zones.some((e) => s >= e.area.x0 && s <= e.area.x1 && c >= e.area.y0 && c <= e.area.y1);
	return !p || h || g;
}
function we(e, t, n, r, i, a, o) {
	let s = me(t, n);
	if (!I(e)) {
		n.push("The map is not an object.");
		return;
	}
	B(e, [
		"format",
		"name",
		"widthChunks",
		"heightChunks",
		"levels",
		"groundLevel",
		"markers"
	], "The map", n), e.format !== 1 && n.push("The map must have format 1."), ue(e.name) || n.push("The map name must be made of the characters a to z, 0 to 9 and \"-\" only.");
	let c = e.widthChunks, l = e.heightChunks, u = !0;
	for (let [e, t] of [["widthChunks", c], ["heightChunks", l]]) (!L(t) || t < 1 || t > 64) && (n.push(`${e} must be a whole number from 1 to 64.`), u = !1);
	let d = e.levels, f = !0;
	Array.isArray(d) && d.length !== 0 || (n.push("The map must have a list of levels with at least one level."), f = !1);
	let p = e.groundLevel;
	!L(p) || p < 0 || Array.isArray(d) && p >= d.length ? n.push("groundLevel must be the whole-number index of a level in \"levels\".") : Array.isArray(d) && (p > 8 && n.push(`The map has ${p} levels below the ground level; at most 8 are allowed.`), d.length - 1 - p > 8 && n.push(`The map has ${d.length - 1 - p} levels above the ground level; at most 8 are allowed.`));
	let m = n.length;
	if (u && Array.isArray(d)) {
		let e = c * l;
		d.forEach((t, r) => {
			if (z(n)) return;
			I(t) && B(t, ["layers"], `level ${r}`, n);
			let i = I(t) ? t.layers : void 0;
			if (!I(i)) n.push(`level ${r}: there is no "layers" object.`), f = !1;
			else {
				B(i, [
					"0",
					"1",
					"3"
				], `level ${r}, layers`, n);
				for (let t of [
					0,
					1,
					3
				]) {
					let a = `level ${r}, layer ${t}`, o = i[String(t)];
					Array.isArray(o) ? (o.length !== e && n.push(`${a}: ${o.length} chunks, expected ${e}.`), o.forEach((e, r) => {
						if (e === null || z(n)) return;
						if (!Array.isArray(e)) {
							n.push(`${a}, chunk ${r}: it must be a list of tile ids or null.`);
							return;
						}
						if (e.length !== 256) {
							n.push(`${a}, chunk ${r}: ${e.length} tile ids, expected 256.`);
							return;
						}
						let i = !1;
						for (let o = 0; o < e.length && !z(n); o += 1) {
							let c = e[o];
							if (c === 0) continue;
							if (i = !0, !L(c) || c < 0) {
								n.push(`${a}, chunk ${r}, tile ${o}: the id must be a whole number of 0 or more.`);
								continue;
							}
							let l = s.get(c);
							l === void 0 ? n.push(`${a}, chunk ${r}, tile ${o}: tile type ${c} is not known.`) : l.layer !== t && n.push(`${a}, chunk ${r}, tile ${o}: tile type ${c} is on layer ${t} but belongs to layer ${l.layer}.`);
						}
						i || n.push(`${a}, chunk ${r}: all 256 ids are 0; an empty chunk must be written as null.`);
					})) : (n.push(`${a}: the chunk list is missing.`), f = !1);
				}
			}
		});
	}
	let h = u && f && n.length === m, g = u ? c * 16 : 0, x = u ? l * 16 : 0, S = Array.isArray(d) ? d.length : 0, C = e.markers;
	if (!I(C)) {
		n.push("The map must have a \"markers\" object.");
		return;
	}
	B(C, [
		"start",
		"respawn",
		"stairs",
		"portals",
		"gates",
		"dungeons",
		"houses",
		"zones",
		"towns",
		"spawns",
		"spots",
		"arrivals",
		"npcs",
		"things"
	], "markers", n);
	let w = C.start;
	if (V(w, "The start marker", n) && u && H(w, "The start marker", g, x, S, n) && h) {
		let t = `The start marker at (${w.x}, ${w.y}) on level ${w.level}`, r = e, i = s.get(F(r, w.level, 0, w.x, w.y)), a = s.get(F(r, w.level, 1, w.x, w.y));
		i === void 0 ? n.push(`${t} has no floor tile.`) : i.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : a !== void 0 && a.blocks && n.push(`${t} is on a solid tile.`);
	}
	let T = C.stairs;
	if (!Array.isArray(T)) n.push("markers.stairs must be a list.");
	else {
		let t = /* @__PURE__ */ new Map();
		T.forEach((e, n) => {
			if (I(e) && L(e.x) && L(e.y) && L(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let t of Array.isArray(C.portals) ? C.portals : []) I(t) && t.toMap === e.name && L(t.x) && L(t.y) && L(t.level) && r.add(`${t.level},${t.x},${t.y}`);
		T.forEach((i, a) => {
			if (z(n)) return;
			let o = `Stairs ${a}`;
			if (!V(i, o, n, ["to", "facing"]) || !u) return;
			let c = i.facing;
			c !== void 0 && !te.some((e) => e === c) && n.push(`${o} has a facing that is not north, east, south or west.`);
			let l = t.get(`${i.level},${i.x},${i.y}`);
			if (l !== void 0 && l !== a && n.push(`${o} is on the same tile as stairs ${l}.`), H(i, o, g, x, S, n) && h) {
				let t = `${o} at (${i.x}, ${i.y}) on level ${i.level}`, r = e, a = s.get(F(r, i.level, 0, i.x, i.y)), c = s.get(F(r, i.level, 1, i.x, i.y));
				a === void 0 ? n.push(`${t} has no floor tile.`) : a.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : c !== void 0 && c.blocks && n.push(`${t} is on a solid tile.`);
			}
			let d = i.to;
			if (V(d, `${o} target`, n)) {
				if (H(d, `${o} target`, g, x, S, n) && h) {
					let t = `${o} target at (${d.x}, ${d.y}) on level ${d.level}`, r = s.get(F(e, d.level, 0, d.x, d.y)), i = s.get(F(e, d.level, 1, d.x, d.y));
					r === void 0 ? n.push(`${t} has no floor tile.`) : r.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : i !== void 0 && i.blocks && n.push(`${t} is on a solid tile.`);
				}
				Math.abs(d.level - i.level) !== 1 && n.push(`${o} target: level ${d.level} is not one level above or below level ${i.level}.`), t.has(`${d.level},${d.x},${d.y}`) && n.push(`${o} target: tile (${d.x}, ${d.y}) on level ${d.level} is itself a stairs tile.`), r.has(`${d.level},${d.x},${d.y}`) && n.push(`${o} target: tile (${d.x}, ${d.y}) on level ${d.level} is a portal tile.`);
			}
		});
	}
	let E = C.respawn;
	if (E !== void 0 && V(E, "The respawn marker", n) && u && H(E, "The respawn marker", g, x, S, n) && h) {
		let t = `The respawn marker at (${E.x}, ${E.y}) on level ${E.level}`, r = e, i = s.get(F(r, E.level, 0, E.x, E.y)), a = s.get(F(r, E.level, 1, E.x, E.y)), o = Array.isArray(T) && T.some((e) => I(e) && e.x === E.x && e.y === E.y && e.level === E.level);
		i === void 0 ? n.push(`${t} has no floor tile.`) : i.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : a !== void 0 && a.blocks ? n.push(`${t} is on a solid tile.`) : o && n.push(`${t} is on a stairs tile.`);
	}
	let O = C.arrivals;
	if (O !== void 0 && !Array.isArray(O)) n.push("markers.arrivals must be a list.");
	else if (O !== void 0) {
		let t = /* @__PURE__ */ new Set();
		O.forEach((r, i) => {
			if (z(n)) return;
			let a = `Arrival ${i}`;
			if (!I(r)) {
				n.push(`${a} must be an object.`);
				return;
			}
			B(r, [
				"id",
				"x",
				"y",
				"level"
			], a, n);
			let o = r.id;
			ue(o) ? t.has(o) ? n.push(`${a} has the same id as an earlier arrival.`) : t.add(o) : n.push(`${a}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
			let c = r.x, l = r.y, d = r.level;
			if (!L(c) || !L(l) || !L(d)) {
				n.push(`${a} must have whole numbers x, y and level.`);
				return;
			}
			if (!u || !H({
				x: c,
				y: l,
				level: d
			}, a, g, x, S, n) || !h) return;
			let f = `${a} at (${c}, ${l}) on level ${d}`, p = e, m = s.get(F(p, d, 0, c, l)), _ = s.get(F(p, d, 1, c, l)), v = (e) => Array.isArray(e) && e.some((e) => I(e) && e.x === c && e.y === l && e.level === d);
			m === void 0 ? n.push(`${f} has no floor tile.`) : m.blocks ? n.push(`${f} is on a floor that cannot be walked on.`) : _ !== void 0 && _.blocks ? n.push(`${f} is on a solid tile.`) : v(T) ? n.push(`${f} is on a stairs tile.`) : v(C.portals) && n.push(`${f} is on a portal tile.`);
		});
	}
	let k = C.houses;
	if (k !== void 0 && !Array.isArray(k)) n.push("markers.houses must be a list.");
	else if (k !== void 0) {
		k.length > fe && n.push(`markers.houses must hold at most ${fe} houses.`);
		let t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = [];
		k.forEach((a, o) => {
			if (z(n)) return;
			let c = `House ${o}`;
			if (!I(a)) {
				n.push(`${c} must be an object.`);
				return;
			}
			B(a, [
				"id",
				"price",
				"sign",
				"area",
				"island"
			], c, n), a.island !== void 0 && !ue(a.island) && n.push(`${c}: island must be made of the characters a to z, 0 to 9 and "-" only.`), ue(a.id) ? t.has(a.id) ? n.push(`${c} has the same id as an earlier house.`) : t.add(a.id) : n.push(`${c}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
			let l = a.price;
			(!L(l) || l < 1 || l > 1e6) && n.push(`${c}: price must be a whole number from 1 to 1000000.`);
			let d = a.area, f;
			if (!I(d) || ![
				"x0",
				"y0",
				"x1",
				"y1"
			].every((e) => L(d[e]))) n.push(`${c}: area must have whole numbers x0, y0, x1 and y1.`);
			else {
				B(d, [
					"x0",
					"y0",
					"x1",
					"y1"
				], `${c} area`, n);
				let e = d.x0, t = d.y0, r = d.x1, i = d.y1;
				e > r || t > i ? n.push(`${c}: area must have x0 <= x1 and y0 <= y1.`) : u && (e < 0 || t < 0 || r >= g || i >= x) ? n.push(`${c}: area is outside the map.`) : f = {
					x0: e,
					y0: t,
					x1: r,
					y1: i
				};
			}
			let p = a.sign;
			if (V(p, `${c} sign`, n)) {
				let t = `${p.level},${p.y},${p.x}`;
				if (r.has(t) && n.push(`${c} has the same sign point as an earlier house.`), r.add(t), f !== void 0) {
					let { x0: e, y0: t, x1: r, y1: a } = f, s = i.find((n) => e <= n.x1 && n.x0 <= r && t <= n.y1 && n.y0 <= a);
					s !== void 0 && n.push(`${c} area overlaps the area of house ${s.index}.`), i.push({
						index: o,
						...f
					});
				}
				if (f !== void 0 && u && h) {
					let t = be(e, s, f, S, "depot");
					t !== void 0 && n.push(`${c} area holds a depot chest at (${t.x}, ${t.y}) on level ${t.level}.`);
					let r = be(e, s, f, S, "stall");
					r !== void 0 && n.push(`${c} area holds a stall stand at (${r.x}, ${r.y}) on level ${r.level}.`);
					let i = be(e, s, f, S, "mailbox");
					i !== void 0 && n.push(`${c} area holds a letter box at (${i.x}, ${i.y}) on level ${i.level}.`);
				}
				if (u && H(p, `${c} sign`, g, x, S, n) && h) {
					let t = F(e, p.level, 1, p.x, p.y), r = s.get(t);
					t === 0 || (r === void 0 || !r.blocks ? n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} must be on a solid tile or an empty one.`) : r.opens !== void 0 || r.container === !0 || r.bed === !0 ? n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} cannot be on a door, window, chest or bed.`) : r.depot === !0 ? n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} cannot be on a depot chest.`) : (r.herb !== void 0 || r.node !== void 0 || r.workplace !== void 0) && n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} cannot be on a herb or a workplace.`));
					let i = f === void 0 ? null : pe(e, s, p.level, f);
					i === "door" ? n.push(`${c} has no door on the outer ring of its area on its ground level.`) : i === "outside" && n.push(`${c} has no door on the outer ring of its area with free ground outside it.`);
				}
			}
		});
	}
	if (C.zones !== void 0) for (let e of j(C.zones, u ? g : Infinity, u ? x : Infinity)) {
		if (z(n)) break;
		n.push(e);
	}
	if (C.towns !== void 0) {
		let t = ye(C.towns, u ? g : Infinity, u ? x : Infinity);
		for (let e of t) {
			if (z(n)) break;
			n.push(e);
		}
		if (t.length === 0 && C.towns.length > 0 && u) {
			let t = C.towns;
			if (I(w) && L(w.x) && L(w.y) && ce(t, w.x, w.y) === "none" && n.push("The start marker is in no town."), Array.isArray(k) && k.forEach((e, r) => {
				let i = I(e) ? e.area : void 0;
				if (I(i) && [
					"x0",
					"y0",
					"x1",
					"y1"
				].every((e) => L(i[e]))) {
					let e = (e, n) => ce(t, e, n), a = /* @__PURE__ */ new Set([
						e(i.x0, i.y0),
						e(i.x1, i.y0),
						e(i.x0, i.y1),
						e(i.x1, i.y1)
					]);
					(a.size !== 1 || a.has("none")) && n.push(`House ${r} is not inside one town.`);
				}
			}), h) for (let [r, i] of [
				["depot", "depot chest"],
				["stall", "stall stand"],
				["mailbox", "letter box"]
			]) for (let a of ve(e, s, S, r)) ce(t, a.x, a.y) === "none" && !z(n) && n.push(`The ${i} at (${a.x}, ${a.y}) on level ${a.level} is in no town.`);
		}
	}
	if (C.spots !== void 0) for (let e of D(C.spots, C.spawns, S)) {
		if (z(n)) break;
		n.push(e);
	}
	let A = C.portals;
	if (!Array.isArray(A)) n.push("markers.portals must be a list.");
	else {
		let t = /* @__PURE__ */ new Map();
		A.forEach((e, n) => {
			if (I(e) && L(e.x) && L(e.y) && L(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let e of Array.isArray(T) ? T : []) I(e) && L(e.x) && L(e.y) && L(e.level) && r.add(`${e.level},${e.x},${e.y}`);
		let i = (t, r) => {
			let i = e, a = `${r} at (${t.x}, ${t.y}) on level ${t.level}`, o = s.get(F(i, t.level, 0, t.x, t.y)), c = s.get(F(i, t.level, 1, t.x, t.y));
			o === void 0 ? n.push(`${a} has no floor tile.`) : o.blocks ? n.push(`${a} is on a floor that cannot be walked on.`) : c !== void 0 && c.blocks && n.push(`${a} is on a solid tile.`);
		};
		A.forEach((a, o) => {
			if (z(n)) return;
			let s = `Portal ${o}`;
			if (!V(a, s, n, ["toMap", "to"])) return;
			let c = u && H(a, s, g, x, S, n), l = a;
			ue(l.toMap) || n.push(`${s}: toMap must be made of the characters a to z, 0 to 9 and "-" only.`);
			let d = l.to, f = V(d, `${s} target`, n);
			if (f && (d.x < 0 || d.y < 0 || d.level < 0) && n.push(`${s} target: x, y and level cannot be negative.`), l.toMap !== e.name) return;
			let p = `${a.level},${a.x},${a.y}`, m = t.get(p);
			if (m !== void 0 && m !== o && n.push(`${s} is on the same tile as portal ${m}.`), r.has(p) && n.push(`${s} is on a stairs tile.`), c && h && i(a, s), f) {
				u && H(d, `${s} target`, g, x, S, n) && h && i(d, `${s} target`);
				let e = `${d.level},${d.x},${d.y}`;
				r.has(e) && n.push(`${s} target: tile (${d.x}, ${d.y}) on level ${d.level} is a stairs tile.`), t.has(e) && n.push(`${s} target: tile (${d.x}, ${d.y}) on level ${d.level} is a portal tile.`);
			}
		});
	}
	let ee = C.gates;
	if (ee !== void 0 && !Array.isArray(ee)) n.push("markers.gates must be a list.");
	else if (ee !== void 0) {
		let t = /* @__PURE__ */ new Set();
		for (let e of [...Array.isArray(T) ? T : [], ...Array.isArray(A) ? A : []]) I(e) && L(e.x) && L(e.y) && L(e.level) && t.add(`${e.level},${e.x},${e.y}`);
		let r = [];
		ee.forEach((i, a) => {
			if (z(n)) return;
			let o = `Gate ${a}`;
			if (!V(i, o, n, ["to", "rooms"])) return;
			let c = i;
			u && H(i, o, g, x, S, n) && h && s.get(F(e, i.level, 1, i.x, i.y))?.gate !== !0 && n.push(`${o} at (${i.x}, ${i.y}) on level ${i.level} has no gate tile under it.`);
			let l = c.to, d = 0;
			!Array.isArray(l) || l.length === 0 ? n.push(`${o}: "to" must be a non-empty list of places.`) : (d = l.length, l.forEach((r, i) => {
				let a = `${o} target ${i}`;
				if (V(r, a, n)) {
					if (u && H(r, a, g, x, S, n) && h) {
						let t = `${a} at (${r.x}, ${r.y}) on level ${r.level}`, i = s.get(F(e, r.level, 0, r.x, r.y)), o = s.get(F(e, r.level, 1, r.x, r.y));
						i === void 0 ? n.push(`${t} has no floor tile.`) : i.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : o !== void 0 && o.blocks && n.push(`${t} is on a solid tile.`);
					}
					t.has(`${r.level},${r.x},${r.y}`) && n.push(`${a}: tile (${r.x}, ${r.y}) on level ${r.level} is a stairs or portal tile.`);
				}
			}));
			let f = c.rooms;
			if (f === void 0) return;
			if (!Array.isArray(f)) {
				n.push(`${o}: "rooms" must be a list of rectangles.`);
				return;
			}
			d > 0 && f.length !== d && n.push(`${o}: "to" has ${d} places but "rooms" has ${f.length}.`);
			let p = -1, m = -1;
			f.forEach((e, t) => {
				let i = `${o} room ${t}`;
				if (!I(e)) {
					n.push(`${i} must be an object.`);
					return;
				}
				B(e, [
					"x0",
					"y0",
					"x1",
					"y1",
					"level"
				], i, n);
				let { x0: s, y0: c, x1: d, y1: f, level: h } = e;
				if (!L(s) || !L(c) || !L(d) || !L(f) || !L(h)) {
					n.push(`${i} must have whole numbers x0, y0, x1, y1 and level.`);
					return;
				}
				if (s > d || c > f) {
					n.push(`${i} must have x0 not above x1 and y0 not above y1.`);
					return;
				}
				if (u && (h < 0 || h >= S || s < 0 || c < 0 || d >= g || f >= x)) {
					n.push(`${i} is outside the map.`);
					return;
				}
				let _ = Array.isArray(l) ? l[t] : void 0;
				I(_) && L(_.x) && L(_.y) && L(_.level) && (_.level !== h || _.x < s || _.x > d || _.y < c || _.y > f) && n.push(`${o} target ${t} is outside its room.`), p === -1 ? (p = d - s, m = f - c) : (d - s !== p || f - c !== m) && n.push(`${i} is not the same size as the first room of the gate.`);
				let v = r.find((e) => e.level === h && s <= e.x1 && e.x0 <= d && c <= e.y1 && e.y0 <= f);
				v !== void 0 && n.push(`${i} overlaps gate ${v.gate} room ${v.room}.`), r.push({
					gate: a,
					room: t,
					level: h,
					x0: s,
					y0: c,
					x1: d,
					y1: f
				});
			});
		});
	}
	let M = C.spawns;
	if (M !== void 0 && !Array.isArray(M)) n.push("markers.spawns must be a list.");
	else if (M !== void 0) {
		let { taken: t, zones: i, npcTilesOf: a, spawnTiles: c } = Se(e);
		M.forEach((l, d) => {
			if (z(n)) return;
			let f = `Spawn ${d}`;
			if (!I(l)) {
				n.push(`${f} must be an object.`);
				return;
			}
			B(l, [
				"kind",
				"x",
				"y",
				"level",
				"facing",
				"count",
				"baseMs"
			], f, n);
			let p = l.kind;
			R(p) ? r !== void 0 && !r.includes(p) && n.push(`${f}: the kind "${p}" is not a known monster.`) : n.push(`${f}: kind must be a non-empty string.`);
			let m = l.count, C = m === void 0 || L(m) && m >= 1 && m <= 25;
			C || n.push(`${f}: count must be a whole number from 1 to 25.`);
			let w = l.baseMs;
			w !== void 0 && !(L(w) && w >= 3e4 && w <= 36e5) && n.push(`${f}: baseMs must be a whole number from ${_} to ${v}.`), R(p) && o !== void 0 && !o.includes(p) && (C && m !== void 0 && m > 1 && n.push(`${f}: the kind "${p}" has no home timer, so count must be 1 or absent.`), w !== void 0 && n.push(`${f}: the kind "${p}" has no home timer, so baseMs may not be written.`));
			let T = l.facing;
			T !== void 0 && !(L(T) && T >= 0 && T <= 3) && n.push(`${f} has a facing that is not 0 (down), 1 (left), 2 (right) or 3 (up).`);
			let E = l.x, D = l.y, O = l.level;
			if (!L(E) || !L(D) || !L(O)) {
				n.push(`${f} must have whole numbers x, y and level.`);
				return;
			}
			let k = `${O},${E},${D}`, A = c.get(k);
			if (A !== void 0 && A !== d && n.push(`${f} is on the same tile as spawn ${A}.`), !u || !H({
				x: E,
				y: D,
				level: O
			}, f, g, x, S, n)) return;
			let j = `${f} at (${E}, ${D}) on level ${O}`;
			if (h) {
				let t = e, r = s.get(F(t, O, 0, E, D)), i = s.get(F(t, O, 1, E, D));
				r === void 0 ? n.push(`${j} has no floor tile.`) : r.blocks ? n.push(`${j} is on a floor that cannot be walked on.`) : i !== void 0 && i.blocks && n.push(`${j} is on a solid tile.`);
			}
			let ee = t.get(k);
			ee !== void 0 && n.push(`${j} is on ${ee}.`);
			let M = i.findIndex((e) => E >= e.area.x0 && E <= e.area.x1 && D >= e.area.y0 && D <= e.area.y1);
			if (M >= 0 && n.push(`${j} is inside protection zone ${M}, where a monster may not step.`), C && m !== void 0 && m > 1) {
				let r = 1;
				for (let n of y.slice(1, b(m))) {
					let o = E + n.dx, l = D + n.dy;
					Ce(e, s, h, g, x, {
						taken: t,
						zones: i,
						npcTilesOf: a,
						spawnTiles: c
					}, O, o, l) || (r += 1);
				}
				r < m && n.push(`${j}: count ${m} needs ${m} free squares and has ${r}.`);
			}
		});
	}
	let N = C.npcs;
	if (N !== void 0 && !Array.isArray(N)) n.push("markers.npcs must be a list.");
	else if (N !== void 0) {
		let t = /* @__PURE__ */ new Map(), r = (e, n) => {
			I(e) && L(e.x) && L(e.y) && L(e.level) && t.set(`${e.level},${e.x},${e.y}`, n);
		};
		r(w, "the start tile");
		for (let e of Array.isArray(A) ? A : []) r(e, "a portal tile");
		for (let e of Array.isArray(T) ? T : []) r(e, "a stairs tile");
		for (let e of Array.isArray(M) ? M : []) r(e, "the tile of a spawn");
		for (let e of Array.isArray(O) ? O : []) r(e, "an arrival tile");
		let a = 0;
		for (let e of Array.isArray(M) ? M : []) {
			let t = I(e) ? e.count : void 0;
			a += L(t) && t >= 1 && t <= 25 ? t : 1;
		}
		a > 481 && N.some((e) => I(e) && L(e.id) && e.id >= 500) && n.push(`The map has ${a} monsters and an NPC with an id of 500 or more: with more than 481 monsters the monster ids reach 500 and meet the NPC ids.`);
		let o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
		N.forEach((e, t) => {
			if (I(e) && L(e.x) && L(e.y) && L(e.level)) {
				let n = `${e.level},${e.x},${e.y}`;
				o.has(n) || o.set(n, t);
			}
			I(e) && L(e.id) && !c.has(e.id) && c.set(e.id, t);
		}), N.forEach((r, a) => {
			if (z(n)) return;
			let l = `NPC ${a}`;
			if (!I(r)) {
				n.push(`${l} must be an object.`);
				return;
			}
			B(r, ae, l, n);
			let d = r.id;
			!L(d) || !(d >= 4 && d <= 18 || d >= 500 && d <= 999) ? n.push(`${l}: id must be a whole number from 4 to 18 or from 500 to 999 (1 to 3 are stand-ins, and monsters are numbered from 19 by spawn order).`) : c.get(d) !== a && n.push(`${l} has the same id as NPC ${c.get(d)}.`);
			let f = r.kind;
			R(f) ? i !== void 0 && f !== "trainer" && !i.includes(f) && n.push(`${l}: the kind "${f}" is not a known NPC.`) : n.push(`${l}: kind must be a non-empty string.`);
			let p = r.facing;
			p !== void 0 && !(L(p) && p >= 0 && p <= 3) && n.push(`${l} has a facing that is not 0 (down), 1 (left), 2 (right) or 3 (up).`);
			let m = r.x, _ = r.y, v = r.level;
			if (!L(m) || !L(_) || !L(v)) {
				n.push(`${l} must have whole numbers x, y and level.`);
				return;
			}
			let y = r.push;
			if (y !== void 0) {
				if (f === "trainer") n.push(`${l}: the trainer cannot be pushed, so it has no push.`);
				else if (!I(y)) n.push(`${l}: push must be an object.`);
				else {
					B(y, [
						"x0",
						"y0",
						"x1",
						"y1"
					], `${l} push`, n);
					let { x0: e, y0: t, x1: r, y1: i } = y;
					!L(e) || !L(t) || !L(r) || !L(i) ? n.push(`${l}: push needs whole numbers x0, y0, x1 and y1.`) : e > r || t > i ? n.push(`${l}: push must have x0 <= x1 and y0 <= y1.`) : u && (e < 0 || t < 0 || r >= g || i >= x) ? n.push(`${l}: push is not inside the map.`) : (m < e || m > r || _ < t || _ > i) && n.push(`${l}: push must contain the NPC's own tile.`);
				}
			}
			let b = `${v},${m},${_}`, C = o.get(b);
			if (C !== void 0 && C !== a && n.push(`${l} is on the same tile as NPC ${C}.`), !u || !H({
				x: m,
				y: _,
				level: v
			}, l, g, x, S, n)) return;
			let w = `${l} at (${m}, ${_}) on level ${v}`;
			if (h) {
				let t = e, r = s.get(F(t, v, 0, m, _)), i = s.get(F(t, v, 1, m, _));
				r === void 0 ? n.push(`${w} has no floor tile.`) : r.blocks ? n.push(`${w} is on a floor that cannot be walked on.`) : i !== void 0 && i.blocks && n.push(`${w} is on a solid tile.`);
			}
			let T = t.get(b);
			T !== void 0 && n.push(`${w} is on ${T}.`);
		});
	}
	let P = C.dungeons === void 0 ? [] : ke(C.dungeons, e, s, {
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: x,
		levelCount: S
	}, n), ne = C.things;
	if (ne !== void 0 && !Array.isArray(ne)) {
		n.push("markers.things must be a list.");
		return;
	}
	let re = /* @__PURE__ */ new Set();
	for (let e of [...Array.isArray(T) ? T : [], ...Array.isArray(A) ? A : []]) I(e) && L(e.x) && L(e.y) && L(e.level) && re.add(`${e.level},${e.x},${e.y}`);
	let ie = [];
	if ((Array.isArray(k) ? k : []).forEach((e, t) => {
		let n = I(e) ? e.area : void 0;
		I(n) && L(n.x0) && L(n.y0) && L(n.x1) && L(n.y1) && ie.push({
			index: t,
			x0: n.x0,
			y0: n.y0,
			x1: n.x1,
			y1: n.y1
		});
	}), Ee(ne ?? [], {
		map: e,
		known: s,
		items: a,
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: x,
		levelCount: S,
		jumps: re,
		areas: ie
	}, n), P.length > 0 && n.length === 0) {
		let r = se(e, t);
		for (let e of P) Ae(r, e) || n.push(e.problem);
	}
}
var Te = {
	north: [
		0,
		-1,
		"south"
	],
	south: [
		0,
		1,
		"north"
	],
	west: [
		-1,
		0,
		"east"
	],
	east: [
		1,
		0,
		"west"
	]
};
function Ee(e, t, n) {
	let { map: r, known: i } = t, a = (e, t, n) => `${e},${t},${n}`, o = /* @__PURE__ */ new Map(), s;
	e.forEach((e, c) => {
		if (z(n)) return;
		let l = `Thing marker ${c}`;
		if (!V(e, l, n, ie.filter((e) => e !== "x" && e !== "y" && e !== "level"))) return;
		if (s !== void 0) {
			let t = e.level - s.point.level || e.y - s.point.y || e.x - s.point.x;
			t === 0 ? n.push(`${l} is on the same tile as thing marker ${s.index}.`) : t < 0 && n.push(`${l} is out of order: thing markers are sorted by level, y, then x.`);
		}
		s = {
			point: e,
			index: c
		};
		let u = e, d = u.movable, f = u.openable, p = u.shutterable, m = u.lit, h = u.loot, g = u.quest, _ = u.lock;
		if (d !== void 0 && typeof d != "boolean" && n.push(`${l}: "movable" must be true or false.`), f !== void 0 && f !== !1 && n.push(`${l}: "openable" must be false when present.`), p !== void 0 && p !== !1 && n.push(`${l}: "shutterable" must be false when present.`), m !== void 0 && m !== !1 && n.push(`${l}: "lit" must be false when present.`), d === void 0 && f === void 0 && p === void 0 && m === void 0 && h === void 0 && _ === void 0 && n.push(`${l} changes nothing: it needs "movable", "openable", "shutterable", "loot" or "lit".`), g !== void 0 && !ue(g) && n.push(`${l}: "quest" must be made of the characters a to z, 0 to 9 and "-" only.`), _ !== void 0 && !ue(_) && n.push(`${l}: "lock" must be made of the characters a to z, 0 to 9 and "-" only.`), h !== void 0 && De(h, l, t.items, n), !t.sizeOk || !H(e, l, t.widthTiles, t.heightTiles, t.levelCount, n) || !t.structureOk) return;
		let v = `${l} at (${e.x}, ${e.y}) on level ${e.level}`, y = i.get(F(r, e.level, 1, e.x, e.y));
		if (y === void 0) {
			n.push(`${v} has no layer 1 tile under it.`);
			return;
		}
		let b = a(e.level, e.x, e.y);
		o.has(b) || o.set(b, {
			index: c,
			point: e,
			record: u,
			type: y
		});
		let x = y.movable === !0;
		if (d === !0 && (y.opens !== void 0 || y.gate === !0 || y.depot === !0 || y.herb !== void 0 || y.node !== void 0 || y.quest === !0) ? n.push(`${v} cannot be movable: a door, window, gate, depot, herb, node or quest chest never moves.`) : d === !0 && y.stall === !0 ? n.push(`${v} cannot be movable: a stall stand never moves.`) : d === !0 && y.mailbox === !0 ? n.push(`${v} cannot be movable: a letter box never moves.`) : d === !0 && y.torch !== void 0 ? n.push(`${v} cannot be movable: a torch never moves.`) : d === !0 && t.jumps.has(b) ? n.push(`${v} is on a stairs or portal tile and cannot be movable.`) : typeof d == "boolean" && d === x && n.push(`${v}: "movable" is the tile type's own value and changes nothing.`), f === !1 && y.opens === void 0 && n.push(`${v}: "openable" is only for a window or a door.`), _ !== void 0 && y.opens !== "door" && n.push(`${v}: "lock" is only for a door.`), p === !1 && (y.opens !== "window" || y.shutImage === void 0) && n.push(`${v}: "shutterable" is only for a window whose tile type has a "shutImage".`), m === !1 && y.torch === void 0 && n.push(`${v}: "lit" is only for a torch.`), g !== void 0 && (y.quest !== !0 || h === void 0) && n.push(`${v}: "quest" is only for a quest chest.`), h !== void 0) {
			if (y.container !== !0) n.push(`${v}: "loot" is only for a container.`);
			else {
				(typeof d == "boolean" ? d : x) && n.push(`${v}: a container with "loot" is never movable.`);
				let r = t.areas.find((t) => e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1);
				r !== void 0 && n.push(`${v}: a container with "loot" cannot stand inside the area of house ${r.index}.`);
			}
		}
	});
	let c = (e, t) => {
		let n = e?.movable;
		return typeof n == "boolean" ? n : t.movable === !0;
	};
	for (let { index: e, point: t, record: s, type: l } of o.values()) {
		if (l.joined === void 0 || z(n)) continue;
		let [u, d, f] = Te[l.joined], p = i.get(F(r, t.level, 1, t.x + u, t.y + d));
		if (p?.joined !== f) continue;
		let m = o.get(a(t.level, t.x + u, t.y + d));
		m !== void 0 && m.index < e || c(s, l) !== c(m?.record, p) && n.push(`Thing marker ${e} at (${t.x}, ${t.y}) on level ${t.level}: both halves of a joined thing must have the same "movable" (the other half is at (${t.x + u}, ${t.y + d})).`);
	}
	let l = new Set([...i.values()].filter((e) => e.quest === !0).map((e) => e.id));
	t.structureOk && l.size !== 0 && r.levels.forEach((e, t) => {
		e.layers[1].forEach((e, i) => {
			for (let s = 0; e !== null && s < e.length && !z(n); s += 1) {
				if (!l.has(e[s] ?? 0)) continue;
				let c = i % r.widthChunks * 16 + s % 16, u = Math.floor(i / r.widthChunks) * 16 + Math.floor(s / 16);
				o.get(a(t, c, u))?.record.loot === void 0 && n.push(`The quest chest at (${c}, ${u}) on level ${t} needs a thing marker with "loot".`);
			}
		});
	});
}
function De(e, t, n, r) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 25) {
		r.push(`${t}: "loot" must be a list of 1 to 25 stacks.`);
		return;
	}
	let i = n?.find((e) => e.id === p)?.slots;
	i !== void 0 && e.length > i && r.push(`${t}: "loot" has ${e.length} stacks but a chest holds only ${i}.`), e.forEach((e, i) => {
		let a = `${t} loot stack ${i}`;
		if (!I(e)) {
			r.push(`${a} must be an object with "item" and "count".`);
			return;
		}
		B(e, ["item", "count"], a, r);
		let o = e.item, s = n?.find((e) => e.id === o);
		R(o) ? n !== void 0 && s === void 0 && r.push(`${a}: the item "${o}" is not known.`) : r.push(`${a}: "item" must be the id of an item, a non-empty string.`);
		let c = s?.stackLimit ?? 999, l = e.count;
		(!L(l) || l < 1 || l > c) && r.push(`${a}: "count" must be a whole number from 1 to ${c}.`);
	});
}
function Oe(e) {
	return I(e) && L(e.x) && L(e.y) && L(e.level) ? {
		x: e.x,
		y: e.y,
		level: e.level
	} : void 0;
}
function ke(e, t, n, r, i) {
	if (!Array.isArray(e)) return i.push("markers.dungeons must be a list."), [];
	let { sizeOk: a, structureOk: o, widthTiles: s, heightTiles: c, levelCount: l } = r, u = t, d = t.markers, f = (e) => Array.isArray(e) ? e : [], p = f(d.gates), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = [], v = (e) => `${e.level},${e.x},${e.y}`, y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
	for (let [e, t] of [[f(d.stairs), y], [f(d.portals), b]]) for (let n of e) {
		let e = Oe(n);
		e !== void 0 && t.add(v(e));
	}
	let S = new Set(b);
	for (let e of f(d.things)) {
		let t = Oe(e);
		t !== void 0 && I(e) && e.openable === !1 && S.add(v(t));
	}
	let C = (e) => h.find((t) => N(t.box, e.x, e.y, e.level)), w = (e, t) => {
		let r = `${t} at (${e.x}, ${e.y}) on level ${e.level}`, a = n.get(F(u, e.level, 0, e.x, e.y)), o = n.get(F(u, e.level, 1, e.x, e.y));
		a === void 0 ? i.push(`${r} has no floor tile.`) : a.blocks ? i.push(`${r} is on a floor that cannot be walked on.`) : o !== void 0 && o.blocks ? i.push(`${r} is on a solid tile.`) : (y.has(v(e)) || b.has(v(e))) && i.push(`${r} is on a stairs or portal tile.`);
	}, T = (e, t) => a && H(e, t, s, c, l, i), E = e;
	E.forEach((e, t) => {
		let n = [];
		if (g.push(n), z(i)) return;
		let r = `Dungeon ${t}`;
		if (!I(e)) {
			i.push(`${r} must be an object.`);
			return;
		}
		B(e, [
			"id",
			"name",
			"level",
			"sections",
			"main",
			"exit",
			"exitTo"
		], r, i);
		let u = e.id;
		ue(u) ? m.has(u) ? i.push(`${r} has the same id as dungeon ${m.get(u)}.`) : m.set(u, t) : i.push(`${r}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
		let d = e.name;
		(typeof d != "string" || d.length < 2 || d.length > 32) && i.push(`${r}: name must be 2 to 32 characters.`);
		let v = e.level;
		(!L(v) || v < 1 || v > 100) && i.push(`${r}: level must be a whole number from 1 to 100.`);
		let y = e.sections;
		if (!Array.isArray(y) || y.length === 0) {
			i.push(`${r}: sections must be a list with at least one section.`);
			return;
		}
		y.forEach((e, u) => {
			let d = {};
			n.push(d);
			let m = `${r} section ${u}`;
			if (!I(e)) {
				i.push(`${m} must be an object.`);
				return;
			}
			B(e, [
				"box",
				"start",
				"gateIn",
				"note"
			], m, i);
			let g = e.note;
			g !== void 0 && (typeof g != "string" || g.length < 1 || g.length > 60) && i.push(`${m}: note must be 1 to 60 characters.`);
			let _ = `${m} box`, v = e.box;
			if (I(v) && B(v, [
				"x0",
				"y0",
				"x1",
				"y1",
				"level"
			], _, i), !I(v) || !L(v.x0) || !L(v.y0) || !L(v.x1) || !L(v.y1) || !L(v.level)) i.push(`${_} must have whole numbers x0, y0, x1, y1 and level.`);
			else if (v.x0 > v.x1 || v.y0 > v.y1) i.push(`${_} must have x0 not above x1 and y0 not above y1.`);
			else if (a && (v.level < 0 || v.level >= l || v.x0 < 0 || v.y0 < 0 || v.x1 >= s || v.y1 >= c)) i.push(`${_} is outside the map.`);
			else {
				let e = {
					x0: v.x0,
					y0: v.y0,
					x1: v.x1,
					y1: v.y1,
					level: v.level
				}, n = h.find((t) => t.box.level === e.level && e.x0 <= t.box.x1 && t.box.x0 <= e.x1 && e.y0 <= t.box.y1 && t.box.y0 <= e.y1);
				n !== void 0 && i.push(`${_} overlaps section ${n.section} of dungeon ${n.dungeon}.`), h.push({
					dungeon: t,
					section: u,
					box: e
				}), d.box = e;
			}
			let y = `${m} start`, b = e.start;
			if (V(b, y, i)) {
				let e = T(b, y);
				d.box !== void 0 && !N(d.box, b.x, b.y, b.level) ? i.push(`${y} must be inside its box.`) : e && d.box !== void 0 && (d.start = b), e && o && w(b, y);
			}
			let x = e.gateIn;
			if (x !== void 0 && V(x, `${m} gateIn`, i)) {
				let e = `${m} gateIn at (${x.x}, ${x.y}) on level ${x.level}`, t = p.find((e) => I(e) && e.x === x.x && e.y === x.y && e.level === x.level);
				if (!I(t)) i.push(`${e} is not the tile of a gate.`);
				else {
					d.gateIn = x;
					let n = f(t.to);
					d.start !== void 0 && !(n.length === 1 && Oe(n[0]) !== void 0 && je(Oe(n[0]), d.start)) && i.push(`${e} must lead to the start of the section and nowhere else.`);
				}
			}
		});
		let b = n.flatMap((e) => e.box === void 0 ? [] : [e.box]);
		for (let e = 1; e < n.length; e += 1) {
			let t = n[e - 1]?.start, i = n[e]?.start;
			t !== void 0 && i !== void 0 && _.push({
				problem: `${r} section ${e} start at (${i.x}, ${i.y}) on level ${i.level} cannot be reached on foot from the start of section ${e - 1}.`,
				closed: S,
				from: t,
				to: i,
				boxes: b
			});
		}
	}), E.forEach((e, t) => {
		let r = g[t] ?? [];
		if (!I(e) || z(i)) return;
		let a = `Dungeon ${t}`, s = r[r.length - 1]?.box, c = e.main;
		V(c, `${a} main`, i) && T(c, `${a} main`) && s !== void 0 && (N(s, c.x, c.y, c.level) ? o && n.get(F(u, c.level, 1, c.x, c.y))?.quest !== !0 && i.push(`${a} main at (${c.x}, ${c.y}) on level ${c.level} is not a quest chest.`) : i.push(`${a} main must be inside the box of the last section.`));
		let l = e.exit;
		l !== void 0 && V(l, `${a} exit`, i) && T(l, `${a} exit`) && s !== void 0 && (N(s, l.x, l.y, l.level) ? o && w(l, `${a} exit`) : i.push(`${a} exit must be inside the box of the last section.`));
		let d = e.exitTo;
		if (V(d, `${a} exitTo`, i) && T(d, `${a} exitTo`)) {
			o && w(d, `${a} exitTo`);
			let e = C(d);
			e !== void 0 && i.push(`${a} exitTo at (${d.x}, ${d.y}) on level ${d.level} is inside the box of section ${e.section} of dungeon ${e.dungeon}.`);
		}
	});
	let D = (e) => `inside the box of section ${e.section} of dungeon ${e.dungeon}`;
	f(d.spawns).forEach((e, t) => {
		let n = Oe(e), r = I(e) ? e.count : void 0;
		if (!(n === void 0 || C(n) !== void 0 || !L(r) || r < 2 || r > 25)) for (let e of x(n, r)) {
			let r = C({
				x: e.x,
				y: e.y,
				level: n.level
			});
			if (r !== void 0) {
				i.push(`Spawn ${t} at (${n.x}, ${n.y}) on level ${n.level} has its home outside the dungeon boxes but its squares reach into the box of section ${r.section} of dungeon ${r.dungeon}.`);
				return;
			}
		}
	}), f(d.things).forEach((e, t) => {
		let r = Oe(e), a = r === void 0 ? void 0 : C(r);
		if (r === void 0 || a === void 0 || !I(e) || e.loot === void 0 || !o) return;
		let s = n.get(F(u, r.level, 1, r.x, r.y));
		s !== void 0 && s.quest !== !0 && i.push(`Thing marker ${t} at (${r.x}, ${r.y}) on level ${r.level} has loot but is not a quest chest, and it stands ${D(a)}.`);
	});
	let O = (e, t, n) => {
		let r = Oe(e), a = r === void 0 ? void 0 : C(r);
		if (r === void 0 || a === void 0) return;
		let o = g[a.dungeon]?.[a.section]?.gateIn;
		n !== void 0 && o !== void 0 && je(n, o) || i.push(`${t} at (${r.x}, ${r.y}) on level ${r.level} is ${D(a)}: only the gate in of that section may lead there.`);
	};
	return f(d.stairs).forEach((e, t) => O(I(e) ? e.to : void 0, `Stairs ${t} target`)), f(d.portals).forEach((e, n) => {
		I(e) && e.toMap === t.name && O(e.to, `Portal ${n} target`);
	}), p.forEach((e, t) => {
		let n = Oe(e);
		f(I(e) ? e.to : void 0).forEach((e, r) => O(e, `Gate ${t} target ${r}`, n));
	}), _;
}
function Ae(e, t) {
	let n = (e) => t.boxes.some((t) => N(t, e.x, e.y, e.level)), r = (t) => (t.level * e.heightTiles + t.y) * e.widthTiles + t.x, i = /* @__PURE__ */ new Set([r(t.from)]), a = [t.from];
	for (let o = 0; o < a.length; o += 1) {
		let s = a[o];
		if (je(s, t.to)) return !0;
		for (let [o, c] of [
			[0, -1],
			[1, 0],
			[0, 1],
			[-1, 0]
		]) {
			let l = s.x + o, u = s.y + c;
			if (t.closed.has(`${s.level},${l},${u}`)) continue;
			let d = (e.gates ?? []).find((e) => e.level === s.level && e.x === l && e.y === u), f = oe(e, s.level, l, u), p = le(e, s.level, l, u), m = d === void 0 ? f === 0 || f === 2 || f === 13 ? p?.to ?? {
				x: l,
				y: u,
				level: s.level
			} : void 0 : d.to[0];
			m !== void 0 && n(m) && !i.has(r(m)) && (i.add(r(m)), a.push(m));
		}
	}
	return !1;
}
function je(e, t) {
	return e.x === t.x && e.y === t.y && e.level === t.level;
}
l.indexOf("amulet");
// ../../packages/shared/src/boss.ts
function Me(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ne(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Pe(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Fe(e, t, n, r, i, a) {
	let o = e[t];
	(!Ne(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function Ie(e, t, n) {
	if (!Me(e)) {
		n.push(`${t}: must be an object.`);
		return;
	}
	Pe(e, [
		"rangeTiles",
		"recoveryMs",
		"attacks"
	], t, n), Fe(e, "rangeTiles", 1, 30, t, n), Fe(e, "recoveryMs", 0, 6e5, t, n);
	let r = e.attacks;
	if (!Array.isArray(r) || r.length !== 1) {
		n.push(`${t}: "attacks" must be a list of exactly one attack.`);
		return;
	}
	let i = `${t} attack 0`, a = r[0];
	if (!Me(a)) {
		n.push(`${i}: must be an object.`);
		return;
	}
	Pe(a, [
		"id",
		"shape",
		"length",
		"width",
		"delayMs",
		"damage"
	], i, n);
	let o = a.id;
	typeof o == "string" && /^[a-z0-9-]+$/.test(o) || n.push(`${i}: the id must be a non-empty string of lower case letters, digits and hyphens.`), a.shape !== "line" && n.push(`${i}: "shape" must be "line".`), Fe(a, "length", 1, 30, i, n);
	let s = a.width;
	(!Ne(s) || s < 1 || s > 15 || s % 2 == 0) && n.push(`${i}: "width" must be an odd whole number from 1 to 15.`), Fe(a, "delayMs", 200, 6e4, i, n), Fe(a, "damage", 1, 1e5, i, n);
}
// ../../packages/shared/src/step-time.ts
var Le = 1e3;
// ../../packages/shared/src/monsters.ts
function Re(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ze(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Be(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function U(e, t, n, r, i, a) {
	let o = e[t];
	(!ze(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function Ve(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = `${n} loot line ${i}`;
		if (!Re(e)) {
			r.push(`${a} is not an object.`);
			return;
		}
		Be(e, [
			"item",
			"chance",
			"count",
			"countMax"
		], a, r);
		let o = e.item;
		if (typeof o != "string" || o === "" ? r.push(`${a}: "item" must be a non-empty string.`) : t !== void 0 && !t.items.some((e) => e.id === o) && r.push(`${a}: the item "${o}" is not in the items file.`), U(e, "chance", 1, 100, a, r), U(e, "count", 1, 999, a, r), e.countMax !== void 0) {
			let t = e.count;
			U(e, "countMax", ze(t) && t >= 1 ? t : 1, 999, a, r);
		}
	}) : r.push(`${n}: "loot" must be a list.`);
}
function He(e) {
	let t = e.loot, n = [];
	if (Array.isArray(t)) for (let e of t) Re(e) && typeof e.item == "string" && n.push(e.item);
	return n;
}
function Ue(e, t, n, r, i) {
	let a = e.rare;
	if (!Re(a)) {
		i.push(`${r}: "rare" must be an object with "item".`);
		return;
	}
	let o = `${r} rare`;
	Be(a, ["item"], o, i);
	let s = a.item;
	if (typeof s != "string" || s === "") i.push(`${o}: "item" must be a non-empty string.`);
	else {
		n !== void 0 && !n.items.some((e) => e.id === s) && i.push(`${o}: the item "${s}" is not in the items file.`), He(e).includes(s) || i.push(`${o}: the item "${s}" is not in its loot.`);
		for (let n of t) Re(n) && n !== e && He(n).includes(s) && i.push(`${o}: the item "${s}" is also in the loot of monster "${String(n.id)}".`);
	}
	let c = e.respawnMs, l = e.respawnMaxMs;
	(!ze(c) || !ze(l) || l <= c) && i.push(`${r}: a rare monster needs "respawnMaxMs" above "respawnMs".`);
}
function We(e, t) {
	let n = [];
	if (!Re(e)) return ["The monsters file is not an object."];
	Be(e, ["format", "monsters"], "The monsters file", n), e.format !== 1 && n.push("The monsters file must have format 1.");
	let r = e.monsters;
	if (!Array.isArray(r)) return n.push("The monsters file must have a \"monsters\" list."), n;
	let i = /* @__PURE__ */ new Set();
	return r.forEach((e, a) => {
		if (!Re(e)) {
			n.push(`Monster entry ${a} is not an object.`);
			return;
		}
		let o = e.id, s = typeof o == "string" ? `monster "${o}"` : `monster entry ${a}`;
		"speedTilesPerSecond" in e && n.push(`${s}: the key "speedTilesPerSecond" is not part of the format; use "speed" in points, 100 = a new player.`), Be(Object.fromEntries(Object.entries(e).filter(([e]) => e !== "speedTilesPerSecond")), /* @__PURE__ */ "id.name.health.speed.body.damage.attackIntervalMs.passive.flees.leashTiles.respawnMs.respawnMaxMs.experience.loot.rare.boss.hide.nameColour.critChance.noticeTiles.single.poison.homeWait.pushesParcels.switchesTarget.slots".split("."), s, n), typeof o != "string" || !/^[a-z0-9-]+$/.test(o) ? n.push(`${s}: the id must be a non-empty string of lower case letters, digits and hyphens.`) : i.has(o) ? n.push(`${s}: the id is used more than once.`) : i.add(o), (typeof e.name != "string" || e.name === "") && n.push(`${s}: the name must be a non-empty string.`), U(e, "health", 1, 1e5, s, n), U(e, "speed", 1, Le, s, n);
		let c = e.body;
		(!ze(c) || c < 2 || c > 256 || c % 2 != 0) && n.push(`${s}: "body" must be an even whole number from 2 to 256.`);
		let l = e.damage;
		if (Re(l) ? (Be(l, ["min", "max"], `${s} damage`, n), U(l, "min", 0, 1e5, `${s} damage`, n), U(l, "max", 0, 1e5, `${s} damage`, n), ze(l.min) && ze(l.max) && l.min > l.max && n.push(`${s}: the damage "min" must not be above "max".`)) : n.push(`${s}: "damage" must be an object with "min" and "max".`), U(e, "attackIntervalMs", 50, 6e5, s, n), e.passive !== void 0 && e.passive !== !0 && n.push(`${s}: "passive" must be true when it is written.`), e.flees !== void 0 && e.flees !== "always" && e.flees !== "hurt" && n.push(`${s}: "flees" must be "always" or "hurt" when it is written.`), U(e, "leashTiles", 1, 100, s, n), U(e, "respawnMs", 0, 864e5, s, n), e.respawnMaxMs !== void 0) {
			let t = e.respawnMs;
			U(e, "respawnMaxMs", ze(t) && t >= 0 ? t : 0, 864e5, s, n);
		}
		if (U(e, "experience", 0, 1e6, s, n), e.critChance !== void 0 && U(e, "critChance", 0, 100, s, n), e.single !== void 0 && e.single !== !0 && n.push(`${s}: "single" must be true when it is written.`), e.switchesTarget !== void 0 && e.switchesTarget !== !0 && n.push(`${s}: "switchesTarget" must be true when it is written.`), e.slots !== void 0 && (e.slots === 0 ? (Array.isArray(e.loot) && e.loot.length > 0 || e.rare !== void 0) && n.push(`${s}: "slots" 0 leaves no corpse to hold its "loot" or "rare" drop.`) : n.push(`${s}: "slots" must be 0 (a corpse that cannot be opened) when it is written; other sizes come with the container sizes from the data.`)), e.pushesParcels !== void 0 && typeof e.pushesParcels != "boolean" && n.push(`${s}: "pushesParcels" must be true or false.`), e.homeWait !== void 0) {
			if (e.homeWait !== !0) n.push(`${s}: "homeWait" must be true when it is written.`);
			else for (let t of [
				"rare",
				"boss",
				"single",
				"respawnMaxMs"
			]) e[t] !== void 0 && n.push(`${s}: "homeWait" cannot be written with "${t}".`);
		}
		if (e.noticeTiles !== void 0 && U(e, "noticeTiles", 1, 7, s, n), e.poison !== void 0) {
			let t = e.poison;
			if (!Re(t)) n.push(`${s}: "poison" must be an object with "ms".`);
			else {
				Be(t, ["ms", "chance"], `${s} poison`, n);
				let e = t.ms;
				(!ze(e) || e < 1e3 || e > 6e5 || e % 1e3 != 0) && n.push(`${s} poison: "ms" must be a whole number of seconds in milliseconds, from 1000 to 600000.`);
			}
		}
		e.loot !== void 0 && Ve(e.loot, t, s, n), e.rare !== void 0 && Ue(e, r, t, s, n), t !== void 0 && Ge(e, t, s, n), e.hide !== void 0 && Ke(e.hide, t, `${s} hide`, n), e.nameColour !== void 0 && e.nameColour !== "red" && e.nameColour !== "gold" && e.nameColour !== "amber" && n.push(`${s}: "nameColour" must be "red", "gold" or "amber" when it is written.`), e.boss !== void 0 && Ie(e.boss, `${s} boss`, n);
	}), n;
}
function Ge(e, t, n, r) {
	let i = e.loot;
	if (!Array.isArray(i) || e.slots === 0) return;
	let a = (t.items.find((t) => t.id === `${String(e.id)}-corpse`) ?? t.items.find((e) => e.id === "chest"))?.slots;
	a !== void 0 && i.length > a && r.push(`${n}: ${i.length} loot lines do not fit its corpse of ${a} slots.`);
}
function Ke(e, t, n, r) {
	if (!Re(e)) {
		r.push(`${n} must be an object with "item" and "count".`);
		return;
	}
	Be(e, ["item", "count"], n, r);
	let i = e.item;
	(typeof i != "string" || t !== void 0 && !t.items.some((e) => e.id === i)) && r.push(`${n}: "item" must be the id of an item in the items file.`), U(e, "count", 1, 3, n, r);
}
// ../../packages/shared/src/house-floors.ts
var qe = {
	north: {
		dx: 0,
		dy: -1
	},
	east: {
		dx: 1,
		dy: 0
	},
	south: {
		dx: 0,
		dy: 1
	},
	west: {
		dx: -1,
		dy: 0
	}
};
[...te.map((e) => qe[e])], l.indexOf("amulet"), f(12e4, 20);
// ../../packages/shared/src/quest.ts
var Je = ["village", "guard"], Ye = -100;
function Xe(e, t) {
	return (e.stories ?? []).find((e) => e.quests.includes(t));
}
function Ze(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Qe(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function $e(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function et(e) {
	return typeof e == "string" && Je.includes(e);
}
function tt(e, t, n, r, i) {
	if (!Ze(e)) {
		r.push(`${t} must be an object.`);
		return;
	}
	$e(e, ["item", "count"], t, r);
	let a = e.item;
	typeof a != "string" || !n.has(a) ? r.push(`${t}: "item" must be the id of an item of the items file.`) : i?.has(a) === !0 && r.push(`${t}: "item" is a container (an item with slots) and cannot be handed in; it would take what it holds with it.`);
	let o = e.count;
	(typeof o != "number" || !Number.isInteger(o) || o < 1) && r.push(`${t}: "count" must be a whole number of 1 or more.`);
}
function nt(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 100;
}
function rt(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1;
}
function it(e, t, n, r, i, a) {
	if (!Array.isArray(e) || e.length === 0) {
		a.push(`${t}: "stages" must be a non-empty list.`);
		return;
	}
	let o = /* @__PURE__ */ new Set();
	e.forEach((e, s) => {
		let c = `${t}: stage ${s}`;
		if (!Ze(e)) {
			a.push(`${c} is not an object.`);
			return;
		}
		$e(e, ["want", "works"], c, a), tt(e.want, `${c} "want"`, r, a, i);
		let l = e.works;
		if (l !== void 0) {
			if (!Array.isArray(l) || l.length === 0 || l.some((e) => !lt(e)) || new Set(l).size !== l.length) a.push(`${c}: "works" must be a non-empty list of different lessons.`);
			else for (let e of l) n.includes(e) ? o.has(e) && a.push(`${c}: the lesson "${String(e)}" is already opened by an earlier stage.`) : a.push(`${c}: "works" names "${String(e)}", which the quest does not teach.`), o.add(e);
		}
	});
}
function at(e, t, n) {
	if (!Array.isArray(e)) {
		n.push("The quests file: \"stories\" must be a list.");
		return;
	}
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		if (!Ze(e)) {
			n.push(`Story entry ${a} is not an object.`);
			return;
		}
		let o = e.id, s = typeof o == "string" ? `story "${o}"` : `story entry ${a}`;
		$e(e, [
			"id",
			"name",
			"zone",
			"opensAtLevel",
			"quests",
			"xpPercent"
		], s, n);
		let c = e.xpPercent;
		c !== void 0 && !(typeof c == "number" && Number.isInteger(c) && c >= 0 && c <= 100) && n.push(`${s}: "xpPercent" must be a whole number from 0 to 100.`), Qe(o) ? r.has(o) ? n.push(`${s}: the id is used more than once.`) : r.add(o) : n.push(`${s}: the id must be a non-empty string of lower case letters, digits and hyphens.`);
		let l = e.name;
		(typeof l != "string" || l.trim() === "") && n.push(`${s}: "name" must be a non-empty text.`), Qe(e.zone) || n.push(`${s}: "zone" must be a zone id of lower case letters, digits and hyphens.`);
		let u = e.opensAtLevel;
		rt(u) || n.push(`${s}: "opensAtLevel" must be a whole number of 1 or more.`);
		let d = e.quests;
		if (!Array.isArray(d)) n.push(`${s}: "quests" must be a list of quest ids.`);
		else for (let e of d) {
			let r = typeof e == "string" ? t.get(e) : void 0;
			if (typeof e != "string" || r === void 0) {
				n.push(`${s}: "quests" must name only quests of the quests file.`);
				continue;
			}
			let c = i.get(e);
			c === void 0 ? (i.set(e, typeof o == "string" ? o : `entry ${a}`), rt(u) && r < u && n.push(`${s}: the quest "${e}" has minLevel ${r}, below the story's opensAtLevel ${u}.`)) : n.push(`${s}: the quest "${e}" is already in the story "${c}".`);
		}
	});
}
function ot(e, t) {
	if (!Array.isArray(e)) {
		t.push("The quests file: \"pacing\" must be a list.");
		return;
	}
	let n = /* @__PURE__ */ new Set();
	e.forEach((e, r) => {
		let i = `pacing entry ${r}`;
		if (!Ze(e)) {
			t.push(`${i} is not an object.`);
			return;
		}
		$e(e, ["level", "minutes"], i, t);
		let a = e.level;
		rt(a) ? n.has(a) ? t.push(`${i}: the level ${a} is used more than once.`) : n.add(a) : t.push(`${i}: "level" must be a whole number of 1 or more.`), rt(e.minutes) || t.push(`${i}: "minutes" must be a whole number of 1 or more.`);
	});
}
function st(e, t) {
	if (!Ze(e)) return ["The quests file is not an object."];
	let n = [];
	$e(e, [
		"format",
		"xpPercent",
		"quests",
		"stories",
		"pacing"
	], "The quests file", n), e.format !== 1 && n.push("The quests file must have format 1."), e.xpPercent !== void 0 && !nt(e.xpPercent) && n.push("The quests file: \"xpPercent\" must be a whole number from 1 to 100.");
	let r = e.quests;
	if (!Array.isArray(r)) return n.push("The quests file must have a \"quests\" list."), n;
	let i = new Set(t.items.map((e) => e.id)), a = new Set(t.items.filter((e) => e.slots !== void 0).map((e) => e.id)), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
	return r.forEach((e, t) => {
		if (!Ze(e)) {
			n.push(`Quest entry ${t} is not an object.`);
			return;
		}
		let r = e.id, c = typeof r == "string" ? `quest "${r}"` : `quest entry ${t}`;
		$e(e, [
			"id",
			"name",
			"giver",
			"want",
			"stages",
			"minLevel",
			"reward"
		], c, n), Qe(r) ? o.has(r) ? n.push(`${c}: the id is used more than once.`) : o.add(r) : n.push(`${c}: the id must be a non-empty string of lower case letters, digits and hyphens.`);
		let l = e.name;
		if ((typeof l != "string" || l.trim() === "") && n.push(`${c}: "name" must be a non-empty text.`), Qe(e.giver) || n.push(`${c}: "giver" must be an NPC id.`), tt(e.want, `${c}: "want"`, i, n, a), e.stages !== void 0) {
			let t = e.reward, r = Ze(t) && Array.isArray(t.teaches) ? t.teaches : [];
			it(e.stages, c, r, i, a, n);
		}
		let u = e.minLevel;
		u !== void 0 && !rt(u) && n.push(`${c}: "minLevel" must be a whole number of 1 or more.`), typeof r == "string" && s.set(r, rt(u) ? u : 1);
		let d = e.reward;
		if (!Ze(d)) {
			n.push(`${c}: "reward" must be an object.`);
			return;
		}
		$e(d, [
			"items",
			"standing",
			"xpPercent",
			"teaches"
		], `${c}: "reward"`, n), d.xpPercent !== void 0 && !nt(d.xpPercent) && n.push(`${c}: "reward.xpPercent" must be a whole number from 1 to 100.`);
		let f = d.teaches;
		f !== void 0 && (!Array.isArray(f) || f.length === 0 || f.some((e) => !lt(e)) || new Set(f).size !== f.length) && n.push(`${c}: "reward.teaches" must be a list of different lessons.`);
		let p = d.items;
		Array.isArray(p) ? p.forEach((e, t) => {
			tt(e, `${c}: reward item ${t}`, i, n);
		}) : n.push(`${c}: "reward.items" must be a list.`);
		let m = d.standing;
		Array.isArray(m) ? m.forEach((e, t) => {
			let r = `${c}: reward standing ${t}`;
			if (!Ze(e)) {
				n.push(`${r} must be an object.`);
				return;
			}
			$e(e, ["faction", "amount"], r, n), et(e.faction) || n.push(`${r}: "faction" must be one of ${Je.join(", ")}.`);
			let i = e.amount;
			(typeof i != "number" || !Number.isInteger(i) || i === 0 || i < -100 || i > 100) && n.push(`${r}: "amount" must be a whole number from ${Ye} to 100, not 0.`);
		}) : n.push(`${c}: "reward.standing" must be a list.`);
	}), e.stories !== void 0 && at(e.stories, s, n), e.pacing !== void 0 && ot(e.pacing, n), n;
}
// ../../packages/shared/src/lessons.ts
var ct = [
	"herbalism",
	"brewing",
	"mining",
	"woodcutting",
	"skinning",
	"smithing",
	"tailoring",
	"merging",
	"sneaking"
];
function lt(e) {
	return typeof e == "string" && ct.includes(e);
}
// ../../packages/shared/src/house-agent.ts
var ut = "home-maker", dt = [
	"shirt",
	"sleeve",
	"legs",
	"belt",
	"boots",
	"hair"
], ft = [...Object.values({
	helmet: "straw-hat",
	armour: "plain-shirt",
	legs: "plain-trousers",
	boots: "plain-boots"
}), "hood"], pt = [
	"quest",
	"stageNext",
	"arrival",
	"lesson",
	"price",
	"service",
	"comeBack"
], W = {
	required: [],
	allowed: [],
	by: [],
	first: !1,
	textPrice: !1,
	opens: "none"
}, mt = {
	say: W,
	end: W,
	travel: {
		...W,
		first: !0
	},
	board: {
		...W,
		first: !0
	},
	trade: {
		...W,
		by: ["shop"],
		opens: "shop"
	},
	merge: {
		...W,
		by: ["smith"],
		opens: "smith"
	},
	"quest-start": {
		...W,
		required: ["quest"],
		allowed: ["quest", "comeBack"]
	},
	"quest-done": {
		...W,
		required: ["quest"],
		allowed: ["quest", "stageNext"]
	},
	"house-floor-up": {
		...W,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-down": {
		...W,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-give-up": {
		...W,
		by: ["houseAgent"],
		first: !0
	},
	"house-floor-drop-up": {
		...W,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-drop-down": {
		...W,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-maker-visit": {
		...W,
		by: ["houseHandyman", "houseAgent"],
		textPrice: !0
	},
	"house-move": {
		...W,
		required: ["service"],
		allowed: ["service"],
		by: ["houseMaker"],
		textPrice: !0,
		opens: "placement"
	},
	"house-buy": {
		...W,
		by: ["houseGuide"],
		first: !0,
		textPrice: !0
	},
	depart: {
		...W,
		required: ["arrival"],
		allowed: ["arrival"]
	},
	teach: {
		...W,
		required: ["lesson", "price"],
		allowed: ["lesson", "price"],
		textPrice: !0
	},
	"tutorial-end": {
		...W,
		required: ["arrival"],
		allowed: ["arrival"],
		first: !0
	}
}, ht = [
	"shop",
	"smith",
	"houseAgent",
	"houseMaker",
	"houseHandyman",
	"houseGuide"
], gt = ["stairs", "bed"], _t = 1e6, vt = {
	quest: { valid: (e) => typeof e == "string" },
	lesson: {
		valid: lt,
		choices: ct
	},
	price: { valid: (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 1e6 },
	arrival: { valid: (e) => typeof e == "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e) },
	service: {
		valid: (e) => typeof e == "string" && gt.includes(e),
		choices: gt
	}
}, yt = [
	"ask",
	"cheeky",
	"yes",
	"no"
], bt = "extend", xt = 1e3;
function St(e, t) {
	return typeof e != "number" || !Number.isInteger(e) || e < 1 ? `"${t}" must be a whole number of 1 or more.` : e > 1e6 ? `"${t}" must be at most ${_t}.` : null;
}
var Ct = "a little while", wt = "1000000";
function Tt(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charAt(r);
		i !== "." && i !== "!" && i !== "?" || r + 1 !== e.length && e.charAt(r + 1) !== " " || (t.push(e.slice(n, r + 1).trim()), n = r + 1);
	}
	return t.push(e.slice(n).trim()), t.filter((e) => e !== "");
}
function G(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function K(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Et(e, t, n, r) {
	typeof e != "string" || !/^[a-z0-9-]+$/.test(e) ? r.push(`${t}: the id must be a non-empty string of lower case letters, digits and hyphens.`) : n.has(e) ? r.push(`${t}: the id is used more than once.`) : n.add(e);
}
function Dt(e) {
	return Math.max(0, ...Tt(e.split("{departure}").join(Ct).split("{price}").join(wt)).map((e) => e.length));
}
function Ot(e) {
	return e.replace("{price}", wt).length;
}
function kt(e, t, n) {
	let r = e.line;
	typeof r == "string" && Dt(r) > 140 && n.push(`${t}: a sentence of "line" is longer than 140 characters.`);
}
function At(e, t, n, r) {
	let i = e[t];
	(typeof i != "string" || i.trim() === "") && r.push(`${n}: "${t}" must be a non-empty text.`);
}
var jt = [
	"house-floor-up",
	"house-floor-down",
	"house-give-up"
], Mt = ["house-floor-drop-up", "house-floor-drop-down"], Nt = gt, Pt = Object.keys(mt);
function Ft(e) {
	return typeof e == "string" && Pt.includes(e) ? mt[e] : void 0;
}
function It(e, t) {
	return e?.allowed.includes(t) === !0;
}
function Lt(e, t) {
	return e.by.length === 0 || e.by.some((e) => t.roles.includes(e));
}
function Rt(e, t, n) {
	return Lt(e, t) && (!e.first || n === void 0);
}
var zt = (e) => e.map((e) => `"${e}"`).join(" or "), Bt = {
	quest: () => "a quest choice must name its \"quest\".",
	lesson: (e) => `a ${e} choice needs a "lesson" that is one of ${ct.join(", ")}.`,
	price: (e) => `a ${e} choice needs a "price" that is a whole number of 1 or more.`,
	arrival: (e) => `a ${e} choice needs an "arrival" that is a lower-case slug (letters, digits, hyphens).`,
	service: (e) => `a ${e} choice needs a "service" that is one of ${Nt.join(", ")}.`
}, Vt = Pt.filter((e) => mt[e].textPrice && e !== "house-maker-visit"), Ht = `"{price}" is only for a ${Vt.slice(0, -1).join(", ")} or ${Vt[Vt.length - 1]} choice, or the call of the worker (house-maker-visit).`, Ut = ht.filter((e) => jt.some((t) => mt[t].by.includes(e))), Wt = (() => {
	let e = [];
	for (let t of pt) {
		let n = Pt.filter((e) => It(Ft(e), t)), r = e.find((e) => e.effects.join() === n.join());
		r === void 0 ? e.push({
			fields: [t],
			effects: n
		}) : r.fields.push(t);
	}
	return e.map(({ fields: e, effects: t }) => ({
		fields: e,
		effects: t,
		refusal: `${e.map((e) => `"${e}"`).join(" and ")} ${e.length === 1 ? "is" : "are"} only for a ${t.join(" or ")} choice.`
	}));
})(), Gt = [
	"none",
	"active",
	"done"
], Kt = 40;
function qt(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = `${t} condition ${i}`;
		if (!G(e)) r.push(`${a} is not an object.`);
		else if (e.type === "quest") {
			K(e, [
				"type",
				"quest",
				"state"
			], a, r);
			let t = e.quest;
			(typeof t != "string" || n !== void 0 && !n.quests.some((e) => e.id === t)) && r.push(`${a}: "quest" must be the id of a quest of the quests file.`), typeof e.state == "string" && Gt.includes(e.state) || r.push(`${a}: "state" must be "none", "active" or "done".`);
		} else if (e.type === "standing") {
			K(e, [
				"type",
				"faction",
				"min"
			], a, r), typeof e.faction == "string" && Je.includes(e.faction) || r.push(`${a}: "faction" must be one of ${Je.join(", ")}.`);
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < -100 || t > 100) && r.push(`${a}: "min" must be a whole number from ${Ye} to 100.`);
		} else if (e.type === "level") {
			K(e, ["type", "min"], a, r);
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < 1) && r.push(`${a}: "min" must be a whole number of 1 or more.`);
		} else e.type === "lesson" ? (K(e, ["type", "lesson"], a, r), lt(e.lesson) || r.push(`${a}: "lesson" must be one of ${ct.join(", ")}.`)) : e.type === "gender" ? (K(e, ["type", "gender"], a, r), e.gender !== "male" && e.gender !== "female" && r.push(`${a}: "gender" must be "male" or "female".`)) : r.push(`${a}: "type" must be "quest", "standing", "level", "lesson" or "gender".`);
	}) : r.push(`${t}: "requires" must be a list of conditions.`);
}
function Jt(e, t) {
	return Array.isArray(e) && e.some((e) => G(e) && e.type === "level" && typeof e.min == "number" && e.min >= t);
}
function Yt(e, t, n, r) {
	let i = e.comeBack;
	i !== void 0 && (It(Ft(t), "comeBack") && !Jt(e.requires, 2) && r.push(`${n}: "comeBack" needs a level condition of 2 or more.`), typeof i != "string" || i.trim() === "" ? r.push(`${n}: "comeBack" must be a non-empty text.`) : i.includes("{level}") || r.push(`${n}: "comeBack" must contain {level}.`));
}
function Xt(e, t, n, r, i, a) {
	let o = e.stageNext, s = typeof e.quest == "string" ? i.quests?.quests.find((t) => t.id === e.quest) : void 0, c = s === void 0 || s.giver !== i.npc ? void 0 : s.stages?.length ?? 0;
	t === "quest-done" && c !== void 0 && c > 0 && o === void 0 ? a.push(Zt(n, s?.id ?? "", c)) : o !== void 0 && It(Ft(t), "stageNext") && (!Array.isArray(o) || o.length === 0 || o.some((e) => typeof e != "string") ? a.push(`${n}: "stageNext" must be a non-empty list of node ids.`) : (c === 0 ? a.push(`${n}: "stageNext" is only for a quest with stages; the quest "${s?.id ?? ""}" has none.`) : c !== void 0 && o.length !== c && a.push(Zt(n, s?.id ?? "", c)), o.forEach((e, t) => {
		i.nexts.push({
			target: e,
			where: `${n} stageNext ${t}`,
			from: r
		});
	})));
}
function Zt(e, t, n) {
	return `${e}: the quest "${t}" has ${n} ${n === 1 ? "stage" : "stages"} before its hand-in, so "stageNext" must be a list of exactly ${n} node ${n === 1 ? "id" : "ids"}.`;
}
function Qt(e, t, n, r, i) {
	let a = Ft(t);
	if (a !== void 0 && Lt(a, n)) {
		for (let n of a.required) if (!vt[n].valid(e[n]) && (t !== "teach" || n !== "price" || e[n] !== 0)) {
			let a = n === "price" && typeof e[n] == "number" && Number.isInteger(e[n]) && e[n] > 1e6;
			i.push(`${r}: ${a ? `a ${t} choice needs a "price" of at most ${_t}.` : Bt[n](t)}`);
		}
	}
	for (let { fields: n, effects: a, refusal: o } of Wt) !(typeof t == "string" && a.includes(t)) && n.some((t) => e[t] !== void 0) && i.push(`${r}: ${o}`);
}
function $t(e, t, n, r) {
	let i = e.tone;
	i !== void 0 && (typeof i != "string" || !yt.includes(i) ? r.push(`${n}: "tone" must be one of ${yt.join(", ")}.`) : (t === "end" && i !== "no" && r.push(`${n}: an end choice may only have the tone "no".`), (t === "trade" || t === "merge") && i !== "yes" && r.push(`${n}: a trade or merge choice may only have the tone "yes".`)));
}
function en(e, t, n, r, i) {
	let a = e.choices;
	if (!Array.isArray(a) || a.length < 1 || a.length > 4) {
		i.push(`${t}: "choices" must be a list of 1 to 4 choices.`);
		return;
	}
	a.forEach((e, a) => {
		if (!G(e)) {
			i.push(`${t} choice ${a} is not an object.`);
			return;
		}
		let o = e.id, s = typeof o == "string" ? `${t} choice "${o}"` : `${t} choice ${a}`;
		K(e, [
			"id",
			"text",
			"effect",
			"tone",
			"next",
			"requires",
			...pt
		], s, i), Et(o, s, r.choiceIds, i), At(e, "text", s, i);
		let c = e.text;
		typeof c == "string" && Ot(c) > 48 && i.push(`${s}: "text" is longer than 48 characters once {price} is filled in.`);
		let l = e.effect, u = Ft(l);
		if (u === void 0 && i.push(`${s}: "effect" must be one of ${Pt.join(", ")}.`), $t(e, l, s, i), l === "trade" && (r.hasTrade = !0), l === "merge" && (r.hasMerge = !0), u !== void 0 && l === "house-maker-visit" && (Lt(u, r) ? (r.houseVisits += 1, r.houseVisits > 1 && i.push(`${s}: the effect "house-maker-visit" is used by another choice of this NPC.`)) : i.push(`${s}: "house-maker-visit" is only for an NPC with ${zt(u.by)}.`)), u !== void 0 && typeof l == "string" && jt.includes(l) && (Rt(u, r, n) ? r.houseEffects.has(l) ? i.push(`${s}: the effect "${l}" is used by another choice of this NPC.`) : r.houseEffects.add(l) : i.push(r.isHouseMaker && l === "house-give-up" ? `${s}: a home maker has no choice with the effect "house-give-up".` : r.isHouseAgent && l !== "house-give-up" ? `${s}: a house agent has no choice with the effect "${l}".` : `${s}: a house effect must be among the first choices of an NPC with ${zt(Ut)}.`)), u !== void 0 && typeof l == "string" && Mt.includes(l) && (Lt(u, r) ? r.houseEffects.has(l) ? i.push(`${s}: the effect "${l}" is used by another choice of this NPC.`) : r.houseEffects.add(l) : i.push(`${s}: the effect "${l}" is only for an NPC with ${zt(u.by)}.`)), u !== void 0 && l === "house-move") {
			let t = e.service;
			Lt(u, r) ? typeof t == "string" && Nt.includes(t) && (r.moves.has(t) ? i.push(`${s}: the service "${t}" is used by another choice of this NPC.`) : r.moves.add(t)) : i.push(`${s}: "house-move" is only for an NPC with ${zt(u.by)}.`);
		}
		Qt(e, l, r, s, i);
		let d = e.text;
		u !== void 0 && l === "house-buy" && (Rt(u, r, n) ? (r.houseBuys += 1, r.houseBuys > 1 && i.push(`${s}: the effect "house-buy" is used by another choice of this NPC.`)) : i.push(`${s}: a house-buy choice must be among the first choices of an NPC with ${zt(u.by)}.`)), typeof d == "string" && d.includes("{price}") && u?.textPrice !== !0 && i.push(`${s}: ${Ht}`), u?.first === !0 && u.by.length === 0 && n !== void 0 && i.push(`${s}: a "${l}" choice must be among the first choices of the NPC, not in a node.`), l === "depart" && !Jt(e.requires, 8) && i.push(`${s}: a depart choice needs a level condition of at least 8.`), l === "quest-start" && typeof e.quest == "string" && r.startedQuests.add(e.quest);
		let f = e.quest;
		if (It(u, "quest") && typeof f == "string" && r.quests !== void 0) {
			let t = r.quests.quests.find((e) => e.id === f);
			(t === void 0 || t.giver !== r.npc) && i.push(`${s}: "quest" must be a quest given by this NPC.`);
			let n = l === "quest-start" ? Xe(r.quests, f) : void 0;
			n !== void 0 && !Jt(e.requires, n.opensAtLevel) && i.push(`${s}: a choice that starts the story quest "${f}" needs a level condition of at least ${n.opensAtLevel}.`);
		}
		let p = e.next;
		p !== void 0 && (typeof p == "string" ? r.nexts.push({
			target: p,
			where: s,
			from: n
		}) : i.push(`${s}: "next" must be a node id.`)), Xt(e, l, s, n, r, i), Yt(e, l, s, i), e.requires !== void 0 && qt(e.requires, s, r.quests, i);
	});
	let o = a.map((e) => G(e) ? e.effect : void 0);
	o.filter((e) => e === "end").length > 1 && i.push(`${t}: at most one choice may have the effect "end".`), o.filter((e) => e === "trade" || e === "merge").length > 1 && i.push(`${t}: at most one choice may have the effect "trade" or "merge".`);
}
function tn(e, t, n, r) {
	let i = e.nodes;
	if (!Array.isArray(i)) {
		r.push(`${t}: "nodes" must be a list.`);
		return;
	}
	let a = /* @__PURE__ */ new Set();
	i.forEach((e, i) => {
		if (!G(e)) {
			r.push(`${t} node ${i} is not an object.`);
			return;
		}
		let o = e.id, s = typeof o == "string" ? `${t} node "${o}"` : `${t} node ${i}`;
		K(e, [
			"id",
			"line",
			"choices"
		], s, r), Et(o, s, a, r), At(e, "line", s, r), kt(e, s, r), en(e, s, typeof o == "string" ? o : void 0, n, r);
	});
	for (let { target: e, where: t } of n.nexts) a.has(e) || r.push(`${t}: "next" names "${e}", which is not a node of this NPC.`);
	let o = /* @__PURE__ */ new Set(), s = [void 0];
	for (n.isHouseAgent && a.has("extend") && (o.add(bt), s.push(bt)); s.length > 0;) {
		let e = n.nexts.filter((e) => s.includes(e.from) && a.has(e.target) && !o.has(e.target));
		s = [];
		for (let t of e) o.has(t.target) || (o.add(t.target), s.push(t.target));
	}
	for (let e of a) o.has(e) || r.push(`${t} node "${e}": no choice leads to it from the first choices.`);
}
function nn(e, t, n, r) {
	let i = e.houseAgent, a = `${t} houseAgent`;
	if (!G(i)) {
		r.push(`${a} must be an object.`);
		return;
	}
	K(i, ["rent"], a, r);
	let o = i.rent;
	if (o !== void 0) {
		if (!G(o)) r.push(`${a}: "rent" must be an object.`);
		else {
			K(o, ["gold", "reminderDays"], `${a} rent`, r);
			let e = St(o.gold, "gold");
			e !== null && r.push(`${a} rent: ${e}`);
			let t = o.reminderDays;
			(typeof t != "number" || !Number.isSafeInteger(t) || t < 1) && r.push(`${a} rent: "reminderDays" must be a whole number of 1 or more.`);
		}
	}
	n.houseEffects.has("house-give-up") || r.push(`${a}: an NPC with a house agent needs a choice with the effect "house-give-up".`);
}
var rn = [
	"visit",
	"stairs",
	"bed",
	"dropUp",
	"dropDown"
];
function an(e, t, n, r) {
	let i = e.houseMaker, a = `${t} houseMaker`;
	if (!G(i)) {
		r.push(`${a} must be an object.`);
		return;
	}
	K(i, ["prices"], a, r);
	let o = i.prices;
	if (!G(o)) r.push(`${a}: "prices" must be an object.`);
	else {
		K(o, [
			"floorUp",
			"floorDown",
			...rn
		], `${a} prices`, r);
		for (let e of [
			"floorUp",
			"floorDown",
			...rn
		]) {
			let t = o[e], n = t === void 0 && rn.includes(e) ? null : St(t, e);
			n !== null && r.push(`${a} prices: ${n}`);
		}
	}
	n.isHouseAgent && r.push(`${a}: an NPC cannot be a house agent and a home maker.`);
	for (let e of n.moves) G(o) && o[e] !== void 0 || r.push(`${a}: the choice that moves the ${e} needs a "${e}" price.`);
	for (let e of ["house-floor-up", "house-floor-down"]) n.houseEffects.has(e) || r.push(`${a}: an NPC with a home maker needs a choice with the effect "${e}".`);
}
function on(e, t, n, r) {
	e.houseHandyman !== !0 && r.push(`${t}: "houseHandyman" must be true.`), (n.isHouseAgent || n.isHouseMaker || n.isHouseGuide) && r.push(`${t}: an NPC with "houseHandyman" is no house agent, home maker or house guide.`), n.houseVisits === 0 && r.push(`${t}: an NPC with "houseHandyman" needs a choice with the effect "house-maker-visit".`);
}
function sn(e, t, n) {
	let r = `${t} smith`;
	if (!G(e)) {
		n.push(`${r} must be an object.`);
		return;
	}
	K(e, ["feePercent"], r, n);
	let i = e.feePercent;
	(typeof i != "number" || !Number.isInteger(i) || i < 1 || i > 1e3) && n.push(`${r}: "feePercent" must be a whole number from 1 to ${xt}.`);
}
function cn(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map(), o = e[t];
	if (!Array.isArray(o) || o.length > Kt) return i.push(`${n}: "${t}" must be a list of at most ${Kt} lines.`), a;
	let s = /* @__PURE__ */ new Set();
	return o.forEach((e, o) => {
		let c = `${n} ${t} ${o}`;
		if (!G(e)) {
			i.push(`${c} is not an object.`);
			return;
		}
		K(e, t === "buys" ? [
			"item",
			"price",
			"freshOnly"
		] : ["item", "price"], c, i);
		let l = e.item, u = e.price;
		typeof l != "string" || r !== void 0 && !r.items.some((e) => e.id === l) ? i.push(`${c}: "item" must be the id of an item of the items file.`) : l === "gold-coin" ? i.push(`${c}: the item "${l}" is the money itself, so a shop cannot buy or sell it.`) : s.has(l) ? i.push(`${c}: the item "${l}" is listed more than once.`) : (s.add(l), typeof u == "number" && a.set(l, u));
		let d = St(u, "price");
		d !== null && i.push(`${c}: ${d}`);
		let f = e.freshOnly;
		f === void 0 || f === !0 && typeof l == "string" && l.endsWith("-corpse") || i.push(`${c}: "freshOnly" is only true, and only for an item whose id ends in "-corpse".`);
	}), a;
}
function ln(e, t, n, r) {
	if (!G(e)) {
		r.push(`${t} must be an object.`);
		return;
	}
	K(e, [
		"cap",
		"refillGold",
		"refillEveryMs"
	], t, r);
	let i = (n, i, a) => {
		let o = e[n];
		if (typeof o == "number" && Number.isInteger(o) && o >= i && o <= a) return o;
		r.push(`${t}: "${n}" must be a whole number from ${i} to ${a}.`);
	}, a = i("cap", 1, 1e5);
	if (a !== void 0) {
		i("refillGold", 1, a);
		for (let [e, i] of n) i > a && r.push(`${t}: "cap" must be at least the price of "${e}", or the NPC could never buy it.`);
	} else i("refillGold", 1, 1e5);
	i("refillEveryMs", 50, 864e5);
}
function un(e, t, n, r, i) {
	let a = e.shop, o = `${t} shop`;
	if (!G(a)) {
		i.push(`${o} must be an object.`);
		return;
	}
	n.hasTrade || i.push(`${o}: an NPC with a shop needs a choice with the effect "trade".`), K(a, [
		"sells",
		"buys",
		"purse"
	], o, i);
	let s = cn(a, "sells", o, r, i), c = cn(a, "buys", o, r, i);
	a.purse !== void 0 && ln(a.purse, `${o} purse`, c, i);
	for (let [e, t] of s) {
		let n = c.get(e);
		n !== void 0 && t <= n && i.push(`${o}: the item "${e}" must sell to the player for more than the NPC pays for it.`);
	}
}
function dn(e, t, n, r) {
	if (!G(e)) {
		r.push(`${t}: the look must be an object.`);
		return;
	}
	K(e, [
		"body",
		"parts",
		"colours"
	], `${t} look`, r), e.body !== "man" && e.body !== "woman" && r.push(`${t}: the look needs a "body" of "man" or "woman".`);
	let i = e.parts;
	if (i !== void 0) {
		if (!Array.isArray(i)) r.push(`${t}: the look "parts" must be a list.`);
		else {
			let e = /* @__PURE__ */ new Set();
			for (let a of i) {
				if (e.has(a)) r.push(`${t}: the look part "${String(a)}" is listed more than once.`);
				else if (typeof a != "string" || !ft.includes(a)) {
					let e = typeof a == "string" && n?.items.some((e) => e.id === a) === !0;
					r.push(e ? `${t}: the look part "${a}" is equipment, which an NPC never wears.` : `${t}: the look part "${String(a)}" is not a plain part or "hood".`);
				}
				e.add(a);
			}
		}
	}
	let a = e.colours;
	if (a !== void 0) {
		if (!G(a)) r.push(`${t}: the look "colours" must be an object of outfit materials.`);
		else {
			K(a, dt, `${t} look colours`, r);
			for (let [e, n] of Object.entries(a)) !dt.some((t) => t === e) || Array.isArray(n) && n.length === 4 && n.every((e) => typeof e == "string" && /^[A-Za-z]$/.test(e)) || r.push(`${t}: the look colour "${e}" must be a list of four palette keys (one letter each): light, mid, dark, darkest.`);
		}
	}
}
function fn(e, t, n) {
	let r = [];
	if (!G(e)) return ["The NPCs file is not an object."];
	K(e, ["format", "npcs"], "The NPCs file", r), e.format !== 1 && r.push("The NPCs file must have format 1.");
	let i = e.npcs;
	if (!Array.isArray(i)) return r.push("The NPCs file must have an \"npcs\" list."), r;
	let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = [], c;
	if (i.forEach((e, i) => {
		if (!G(e)) {
			r.push(`NPC entry ${i} is not an object.`);
			return;
		}
		let l = e.id, u = typeof l == "string" ? `NPC "${l}"` : `NPC entry ${i}`;
		K(e, [
			"id",
			"name",
			"line",
			"choices",
			"nodes",
			"shop",
			"houseAgent",
			"houseMaker",
			"houseHandyman",
			"houseGuide",
			"smith",
			"look"
		], u, r), e.houseGuide !== void 0 && e.houseGuide !== !0 && r.push(`${u}: "houseGuide" must be true.`), Et(l, u, a, r), At(e, "name", u, r), At(e, "line", u, r), kt(e, u, r);
		let d = {
			npc: typeof l == "string" ? l : "",
			quests: t,
			choiceIds: /* @__PURE__ */ new Set(),
			nexts: [],
			hasTrade: !1,
			hasMerge: !1,
			roles: ht.filter((t) => t === "houseGuide" ? e[t] === !0 : e[t] !== void 0),
			isHouseAgent: e.houseAgent !== void 0,
			isHouseMaker: e.houseMaker !== void 0,
			isHandyman: e.houseHandyman !== void 0,
			houseVisits: 0,
			houseEffects: /* @__PURE__ */ new Set(),
			moves: /* @__PURE__ */ new Set(),
			isHouseGuide: e.houseGuide === !0,
			houseBuys: 0,
			startedQuests: /* @__PURE__ */ new Set()
		};
		if (en(e, u, void 0, d, r), e.nodes !== void 0) tn(e, u, d, r);
		else for (let { target: e, where: t } of d.nexts) r.push(`${t}: "next" names "${e}", which is not a node of this NPC.`);
		e.shop === void 0 ? d.hasTrade && r.push(`${u}: a choice with the effect "trade" needs the NPC to have a "shop".`) : un(e, u, d, n, r), e.smith === void 0 ? d.hasMerge && r.push(`${u}: a choice with the effect "merge" needs the NPC to have a "smith".`) : (sn(e.smith, u, r), d.hasMerge || r.push(`${u}: an NPC with a smith needs a choice with the effect "merge".`)), e.look !== void 0 && dn(e.look, u, n, r), d.isHouseAgent && nn(e, u, d, r), d.isHouseMaker && an(e, u, d, r), d.isHandyman && on(e, u, d, r), d.houseVisits > 0 && s.push(u), l === "home-maker" && G(e.houseMaker) && G(e.houseMaker.prices) && (c = e.houseMaker.prices.visit), d.isHouseGuide && d.houseBuys !== 1 && r.push(`${u}: an NPC with "houseGuide" needs exactly one choice with the effect "house-buy".`), o.set(d.npc, d.startedQuests);
	}), s.length > 0 && c === void 0 && r.push(`${s.join(", ")}: takes calls, so the NPC "${ut}" needs a "houseMaker" with a "visit" price.`), t !== void 0) for (let e of t.quests) {
		let t = o.get(e.giver);
		t === void 0 ? r.push(`quest "${e.id}": the giver "${e.giver}" is not an NPC of the NPCs file.`) : t.has(e.id) || r.push(`quest "${e.id}": the giver "${e.giver}" has no quest-start choice for it.`);
	}
	return r;
}
[
	[0, -1],
	[1, 0],
	[0, 1],
	[-1, 0],
	[1, -1],
	[1, 1],
	[-1, 1],
	[-1, -1]
].slice(0, 4);
// ../../packages/shared/src/stall.ts
var pn = 1e5, mn = 2147483647, hn = 1048574, gn = 1023, _n = ["local", "global"], vn = [
	"too-large",
	"not-json",
	"too-deep",
	"forbidden-key",
	"old-protocol",
	"not-finite",
	"too-long",
	"too-many",
	"not-object",
	"unknown-type",
	"missing-field",
	"extra-field",
	"wrong-type",
	"out-of-range",
	"bad-text",
	"stale-seq",
	"rate-limited",
	"no-hello"
], yn = /^[A-Za-z0-9_-]+$/;
function q(e, t) {
	return {
		ok: !1,
		problem: e,
		path: t
	};
}
function bn(e, t) {
	return e === "" ? String(t) : `${e}.${t}`;
}
function xn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Sn = () => null;
function J(e, t) {
	return (n, r) => typeof n != "number" || !Number.isInteger(n) ? q("wrong-type", r) : n < e || n > t ? q("out-of-range", r) : null;
}
function Cn(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n < 32 || n >= 127 && n <= 159) return !0;
	}
	return !1;
}
function wn(e, t) {
	return (n, r) => typeof n == "string" ? n.length > e ? q("too-long", r) : n.length === 0 || Cn(n) || t !== void 0 && !t.test(n) ? q("bad-text", r) : null : q("wrong-type", r);
}
function Y(e) {
	return (t, n) => e.includes(t) ? null : e.some((e) => typeof e == typeof t) ? q("out-of-range", n) : q("wrong-type", n);
}
function Tn(e) {
	return (t, n) => t === null ? null : e(t, n);
}
function En(e) {
	return (t, n) => {
		if (!Array.isArray(t)) return q("wrong-type", n);
		for (let r = 0; r < t.length; r += 1) {
			let i = e(t[r], bn(n, r));
			if (i !== null) return i;
		}
		return null;
	};
}
var Dn = (e, t) => xn(e) ? null : q("wrong-type", t), On = (e, t) => typeof e == "string" ? null : q("wrong-type", t), kn = (e, t) => typeof e == "boolean" ? null : q("wrong-type", t);
function An(e, t) {
	return (n, r) => {
		if (!xn(n)) return q(r === "" ? "not-object" : "wrong-type", r);
		for (let i of Object.keys(n)) if (!Object.hasOwn(e, i) && !Object.hasOwn(t, i)) return q("extra-field", bn(r, i));
		for (let [t, i] of Object.entries(e)) {
			if (!Object.hasOwn(n, t)) return q("missing-field", bn(r, t));
			let e = i(n[t], bn(r, t));
			if (e !== null) return e;
		}
		for (let [e, i] of Object.entries(t)) {
			let t = Object.hasOwn(n, e) ? i(n[e], bn(r, e)) : null;
			if (t !== null) return t;
		}
		return null;
	};
}
function jn(e) {
	return Object.assign((t, n) => e(t, n), { optional: !0 });
}
function Mn(e, t) {
	return An(e, t);
}
function X(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of Object.entries(t)) {
		let t = Object.entries(i), a = ([, e]) => "optional" in e;
		n.set(r, An({
			[e]: Sn,
			...Object.fromEntries(t.filter((e) => !a(e)))
		}, Object.fromEntries(t.filter(a))));
	}
	return (t, r) => {
		if (!xn(t)) return q(r === "" ? "not-object" : "wrong-type", r);
		let i = t[e], a = typeof i == "string" ? n.get(i) : void 0;
		return a === void 0 ? q("unknown-type", bn(r, e)) : a(t, r);
	};
}
var Nn = J(1, hn), Z = J(0, gn), Pn = J(0, 54), Fn = J(0, 49), Q = wn(64), In = wn(64, /^[a-z0-9-]+$/), Ln = wn(64, /^[a-z0-9-]+$/), Rn = An({
	x: Z,
	y: Z
}, {}), zn = J(1, 100), Bn = J(0, 16), Vn = X("type", {
	corpse: {
		kind: Q,
		x: Z,
		y: Z,
		level: Bn,
		born: J(0, mn)
	},
	chest: {
		x: Z,
		y: Z,
		level: Bn
	},
	quest: {
		x: Z,
		y: Z,
		level: Bn
	},
	item: {
		kind: Q,
		id: J(0, mn),
		x: Z,
		y: Z,
		level: Bn
	},
	depot: {
		x: Z,
		y: Z,
		level: Bn,
		page: J(0, m - 1),
		town: Ln
	}
}), Hn = jn(Vn), Un = X("side", {
	backpack: { slot: Pn },
	container: { slot: Fn },
	worn: { slot: J(0, l.length - 1) },
	ground: {
		x: Z,
		y: Z,
		level: jn(Bn)
	}
}), Wn = X("type", {
	move: {
		from: Pn,
		to: Pn
	},
	active: { slot: J(0, 4) },
	eat: { slot: Pn },
	withdraw: {
		from: Fn,
		to: Pn,
		ref: Hn
	},
	deposit: {
		from: Pn,
		to: Fn,
		ref: Hn
	},
	arrange: {
		from: Fn,
		to: Fn,
		ref: Hn
	},
	quickLoot: { ref: Hn },
	close: { ref: Hn },
	page: {
		page: J(0, m - 1),
		ref: Hn
	},
	put: {
		from: Un,
		to: Un,
		ref: Hn
	},
	transfer: {
		from: Fn,
		to: Fn,
		ref: Vn,
		toRef: Vn
	},
	enter: { place: Un },
	leave: {}
}), Gn = X("type", {
	buy: {
		npc: Nn,
		item: Q,
		count: zn
	},
	sell: {
		npc: Nn,
		item: Q,
		count: zn
	}
}), Kn = X("op", {
	put: {
		slot: Pn,
		count: zn,
		price: J(1, pn)
	},
	price: {
		line: J(0, 7),
		price: J(1, pn)
	},
	take: { line: J(0, 7) },
	close: {},
	buy: {
		line: J(0, 7),
		kind: Q,
		price: J(1, pn),
		count: zn
	}
}), qn = X("kind", {
	item: {
		from: Rn,
		to: Rn
	},
	npc: {
		npc: Nn,
		to: Rn
	},
	thing: {
		from: Rn,
		to: Rn
	},
	corpse: {
		from: Rn,
		to: Rn
	}
}), Jn = Mn({
	seq: J(1, mn),
	dir: J(0, 16)
}, {
	face: J(0, 3),
	action: Q,
	choice: Q,
	at: Rn,
	room: J(1, 8),
	target: Tn(Nn),
	stance: Y(["sword", "shield"]),
	sneak: Y([!0, !1]),
	inventory: Wn,
	label: Mn({
		name: Q,
		town: Ln
	}, {}),
	profession: Q,
	talk: Mn({
		npc: Nn,
		choice: Q
	}, { house: In }),
	trade: Gn,
	merge: Mn({
		npc: Nn,
		kind: Q
	}, {}),
	houseList: Mn({
		op: Y(["add", "remove"]),
		list: Y(u),
		name: Q
	}, {}),
	houseEdit: Mn({ kind: Y([
		"wall",
		"door",
		"window",
		"remove"
	]) }, {}),
	homeMaker: X("service", {
		stairs: { joint: J(0, 5) },
		bed: { from: Rn }
	}),
	stall: Kn,
	shove: qn,
	respawn: Y([!0])
}), Yn = X("type", {
	outfit: { id: Q },
	companion: { kind: Q },
	claimDaily: {},
	pickRest: {
		activity: Y(Object.keys({
			training: !0,
			hunting: !0,
			gathering: !0
		})),
		hours: J(1, 72)
	},
	setLookShown: {
		id: Q,
		shown: Y([!0, !1])
	},
	trackQuest: { id: Tn(Q) },
	buyOutfit: { offer: Q },
	buyGender: { gender: Y(["male", "female"]) },
	buyName: { name: Q }
});
X("type", {
	hello: {
		token: wn(128, yn),
		protocol: J(1, mn)
	},
	input: { input: Jn },
	say: {
		channel: Y(_n),
		text: wn(200)
	},
	ping: {},
	command: { command: Yn },
	bye: {}
});
var Xn = J(0, 2 ** 53 - 1);
X("type", {
	welcome: {
		protocol: Xn,
		content: On,
		playerId: Xn,
		tick: Xn,
		tickHz: Xn
	},
	snapshot: {
		ack: Xn,
		state: Dn,
		whole: kn,
		creatures: En(Dn),
		gone: En(Xn),
		view: jn(Dn),
		mapParts: jn(Dn)
	},
	chat: {
		from: On,
		channel: Y(_n),
		text: On
	},
	pong: {},
	refused: { problem: Y(vn) }
});
// src/live/live-read.ts
var Zn = 3;
function Qn(e, t) {
	try {
		return {
			ok: !0,
			value: JSON.parse(t)
		};
	} catch {
		return {
			ok: !1,
			reason: `${e}: not valid JSON`
		};
	}
}
function $n(e, t) {
	return `${e} cannot be used: ${t.slice(0, Zn).join(" ")}`;
}
function er(e, n) {
	let r = {};
	for (let n of t) {
		let t = Qn(n, e[n]);
		if (!t.ok) return t;
		r[n] = t.value;
	}
	let i = We(r["monsters.json"], n.items);
	if (i.length > 0) return {
		ok: !1,
		reason: $n("monsters.json", i)
	};
	let a = r["monsters.json"], o = st(r["quests.json"], n.items);
	if (o.length > 0) return {
		ok: !1,
		reason: $n("quests.json", o)
	};
	let s = r["quests.json"], c = fn(r["npcs.json"], s, n.items);
	if (c.length > 0) return {
		ok: !1,
		reason: $n("npcs.json", c)
	};
	let l = r["npcs.json"], u = xe(r["maps/test.json"], r["tiles.json"], a.monsters.map((e) => e.id), l.npcs.map((e) => e.id), n.items.items, a.monsters.filter((e) => e.homeWait === !0).map((e) => e.id));
	return u.length > 0 ? {
		ok: !1,
		reason: $n("The live map", u)
	} : {
		ok: !0,
		files: {
			map: r["maps/test.json"],
			tiles: r["tiles.json"],
			monsters: a,
			npcs: l,
			quests: s
		}
	};
}
// src/live/live-payload.ts
var tr = "test", nr = "Live map save ", rr = /^gravia-live-save 1 sha256=([0-9a-f]{64})$/, ir = /^gravia-live-save 2 part ([1-9]\d?)\/([1-9]\d?) sha256=([0-9a-f]{64})$/, ar = /^[A-Za-z0-9+/]+={0,2}$/, or = /^[0-9a-f]{16}$/, sr = /^[0-9A-Za-z._-]{1,64}$/, cr = /[\p{C}\p{Zl}\p{Zp}]/u, lr = /^[0-9a-f]{64}$/, ur = [
	"format",
	"expectedRev",
	"build",
	"savedAt",
	"nonce",
	"note",
	"base",
	"files"
], dr = "the save is too big for one GitHub issue";
function fr(e) {
	return Uint8Array.from(atob(e), (e) => e.charCodeAt(0));
}
function $(e) {
	return {
		ok: !1,
		verdict: "malformed",
		reason: e
	};
}
function pr(e) {
	if (e.length > 65200) return $(dr);
	let t = e.split("\n");
	if (t.length !== 2) return $("the body must be a header line and one data line");
	let n = rr.exec(t[0]);
	if (n === null) return $("the header line is not \"gravia-live-save 1 sha256=<hex>\"");
	let r = t[1];
	return !ar.test(r) || r.length % 4 != 0 ? $("the data line is not base64") : {
		ok: !0,
		sha256: n[1],
		base64: r
	};
}
function mr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function hr(e) {
	let n;
	try {
		n = JSON.parse(e);
	} catch {
		return $("the payload is not valid JSON");
	}
	if (!mr(n)) return $("the payload is not a JSON object");
	for (let e of Object.keys(n)) if (!ur.includes(e)) return $(`unknown key "${e}"`);
	if (n.format !== 1 && n.format !== 2) return $("format must be 1 or 2");
	if (n.format === 1 && Object.hasOwn(n, "base")) return $("unknown key \"base\"");
	let { expectedRev: r, build: a, savedAt: o, nonce: s, files: c } = n;
	if (typeof r != "number" || !Number.isInteger(r) || r < 1) return $("expectedRev must be a positive whole number");
	if (typeof a != "string" || !sr.test(a)) return $("build is not a build id");
	if (typeof o != "string" || !i.test(o) || Number.isNaN(Date.parse(o))) return $("savedAt must be an ISO 8601 UTC time");
	if (typeof s != "string" || !or.test(s)) return $("nonce must be 16 hex characters");
	if (Object.hasOwn(n, "note")) {
		let e = n.note;
		if (typeof e != "string") return $("note must be a string");
		if (Array.from(e).length > 200) return $("note is over 200 characters");
		if (cr.test(e)) return $("note has a character that cannot be shown");
	}
	if (!mr(c)) return $("files must be an object");
	for (let e of Object.keys(c)) if (!t.includes(e)) return $(`unknown file "${e}"`);
	let l = {};
	for (let e of t) {
		let t = c[e];
		if (t !== void 0 || n.format !== 2) {
			if (typeof t != "string") return $(`file "${e}" must be a text`);
			l[e] = t;
		}
	}
	let u;
	if (n.format === 1) u = {
		format: 1,
		expectedRev: r,
		build: a,
		savedAt: o,
		nonce: s,
		files: l
	};
	else {
		if (Object.keys(l).length === 0) return $("files must hold at least one file");
		let e = n.base;
		if (!mr(e)) return $("base must be an object");
		let i = {};
		for (let n of Object.keys(e)) if (!t.includes(n)) return $(`unknown base file "${n}"`);
		for (let n of t) {
			let t = e[n];
			if (typeof t != "string" || !lr.test(t)) return $(`base of "${n}" must be a sha-256`);
			i[n] = t;
		}
		u = {
			format: 2,
			expectedRev: r,
			build: a,
			savedAt: o,
			nonce: s,
			base: i,
			files: l
		};
	}
	return typeof n.note == "string" && (u.note = n.note), {
		ok: !0,
		payload: u
	};
}
function gr(e) {
	if (e.length > 65200) return null;
	let t = ir.exec(e.split("\n", 1)[0]);
	if (t === null) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return r < 2 || r > 20 || n > r ? null : {
		index: n,
		total: r,
		sha256: t[3]
	};
}
async function _r(e, t, n, r) {
	let i;
	try {
		let e = await n(fr(t));
		i = new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !0
		}).decode(e);
	} catch {
		return $("the data is not valid compressed text");
	}
	return await r(i) === e ? hr(i) : $("the sha-256 of the payload differs from the header");
}
async function vr(e, t, n = s) {
	let r = pr(e);
	return r.ok ? _r(r.sha256, r.base64, t, n) : r;
}
async function yr(e, t, n = s) {
	let r = gr(e[0] ?? "");
	if (r === null) return $("the issue body is not the first part of a split save");
	let i = [], a = "";
	for (let [t, n] of e.entries()) {
		let e = gr(n), o = n.split("\n");
		if (e === null || o.length !== 2) return $(`part ${t + 1} is not a header line and one data line`);
		if (e.total !== r.total || e.sha256 !== r.sha256) return $(`part ${t + 1} belongs to another save`);
		let s = o[1];
		if (!ar.test(s)) return $(`the data line of part ${e.index} is not base64`);
		if (e.index < e.total && s.length !== 65e3) return $(`part ${e.index} is not full`);
		i.push(e.index), a += s;
	}
	for (let e = 1; e <= r.total; e++) {
		let t = i.filter((t) => t === e).length;
		if (t === 0) return $(`part ${e} of ${r.total} is missing`);
		if (t > 1) return $(`part ${e} was sent twice`);
	}
	if (i.some((e, t) => e !== t + 1)) return $("the parts are out of order");
	if (!ar.test(a) || a.length % 4 != 0) return $("the joined data is not base64");
	let o = await _r(r.sha256, a, t, n);
	return o.ok ? {
		...o,
		sha256: r.sha256
	} : o;
}
function br(e, t) {
	let n = t.getTime() - Date.parse(e);
	return Number.isNaN(n) || n > 18e5 ? {
		ok: !1,
		verdict: "late",
		reason: "the save waited too long for the checker and is not applied"
	} : { ok: !0 };
}
async function xr(e, n, r = s) {
	if (e.format === 1) return {
		ok: !0,
		files: e.files
	};
	let i = {};
	for (let a of t) {
		let t = e.files[a];
		if (t !== void 0) {
			i[a] = t;
			continue;
		}
		let o = n[a];
		if (o === void 0 || await r(o) !== e.base[a]) return {
			ok: !1,
			verdict: "stale",
			reason: `the live copy of "${a}" is not the file the editor opened`
		};
		i[a] = o;
	}
	return {
		ok: !0,
		files: i
	};
}
function Sr(e, t) {
	let n = er(e.files, t);
	return n.ok ? n.files.map.name === "test" ? {
		ok: !0,
		...n.files
	} : {
		ok: !1,
		verdict: "invalid",
		reason: `The live map is named "${tr}" and cannot be renamed.`
	} : {
		ok: !1,
		verdict: "invalid",
		reason: n.reason
	};
}
async function Cr(e, n, r, i = s) {
	let a = {};
	for (let n of t) a[n] = await i(e.files[n]);
	if (t.every((e) => a[e] === n.files[e])) return {
		kind: "identical",
		rev: n.rev
	};
	if (n.rev !== e.expectedRev) return {
		kind: "stale",
		live: {
			rev: n.rev,
			savedAt: n.savedAt,
			by: n.by
		}
	};
	let o = {
		format: 3,
		rev: n.rev + 1,
		savedAt: r.toISOString(),
		by: "mapmaker",
		files: a
	};
	return e.note !== void 0 && (o.note = e.note), {
		kind: "next",
		manifest: o
	};
}
// src/live/live-check-entry.ts
var wr = { items: e };
export { t as LIVE_FILES, nr as LIVE_TITLE_PREFIX, Sr as checkLivePayload, br as checkLivePayloadAge, xr as completeLivePayload, yr as decodeLiveParts, vr as decodeLivePayload, wr as known, gr as livePartOf, Cr as nextManifest, o as parseLiveManifest, pr as splitLiveBody };
