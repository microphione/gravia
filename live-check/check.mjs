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
		},
		{
			id: "parents-medallion",
			name: "Mum's medallion",
			stackLimit: 1,
			kind: "other",
			weight: 50,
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
// ../../packages/shared/src/fire.ts
var S = {
	embers: 0,
	low: 10,
	high: 20
};
({
	embers: 0,
	low: 8,
	high: 12
}).high;
function C(e) {
	return e?.fire !== void 0 && S[e.fire] > 0;
}
// ../../packages/shared/src/problem.ts
function w(e, t, ...n) {
	return {
		code: e,
		...t === void 0 || Object.keys(t).length === 0 ? {} : { values: t },
		...n.length === 0 ? {} : { at: n }
	};
}
var T = [
	"id",
	"name",
	"level",
	"minLevel",
	"homes",
	"pinned"
], E = ["x", "y"];
function D(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function O(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function k(e, t, n, r) {
	let i = [];
	return e.forEach((e, a) => {
		let o = [t, [n, a]];
		if (!D(e) || !O(e.x) || !O(e.y)) r.push(w("spot-tile", void 0, ...o));
		else {
			for (let t of Object.keys(e)) E.includes(t) || r.push(w("key-unknown", { key: t }, ...o));
			i.push({
				x: e.x,
				y: e.y,
				index: a
			});
		}
	}), i;
}
function A(e, t, n) {
	if (!Array.isArray(e)) return [w("spot-list")];
	let r = [];
	e.length > 200 && r.push(w("spot-too-many", { max: 200 }));
	let i = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t) ? t : []) D(e) && O(e.x) && O(e.y) && O(e.level) && i.add(`${e.level},${e.x},${e.y}`);
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.slice(0, 200).forEach((e, t) => {
		let s = ["spot", t];
		if (!D(e)) {
			r.push(w("not-object", void 0, s));
			return;
		}
		for (let t of Object.keys(e)) T.includes(t) || r.push(w("key-unknown", { key: t }, s));
		let c = e.id;
		if (typeof c != "string" || !/^[a-z0-9-]+$/.test(c)) r.push(w("spot-id-format", void 0, s));
		else {
			let e = a.get(c);
			e === void 0 ? a.set(c, t) : r.push(w("spot-id-repeated", {
				id: c,
				first: e
			}, s));
		}
		let l = e.name;
		(typeof l != "string" || l.length < 1 || l.length > 40) && r.push(w("spot-name", { max: 40 }, s));
		let u = e.level, d = O(u) && u >= 0 && u < n;
		d || r.push(w("spot-level", { last: n - 1 }, s));
		let f = e.minLevel;
		(!O(f) || f < 1 || f > 100) && r.push(w("spot-min-level", { max: 100 }, s));
		let p = e.homes, m = /* @__PURE__ */ new Set();
		if (!Array.isArray(p)) r.push(w("spot-homes-list", void 0, s));
		else if (p.length === 0) r.push(w("spot-no-home", { max: 200 }, s));
		else {
			p.length > 200 && r.push(w("spot-homes-many", { max: 200 }, s));
			for (let { x: e, y: n, index: a } of k(p.slice(0, 200), s, "spot-home", r)) {
				let c = [s, ["spot-home", a]], l = {
					x: e,
					y: n
				}, f = `${u},${e},${n}`;
				if (m.has(`${e},${n}`)) {
					r.push(w("spot-home-twice", l, ...c));
					continue;
				}
				if (m.add(`${e},${n}`), !d) continue;
				i.has(f) || r.push(w("spot-home-no-spawn", {
					...l,
					level: String(u)
				}, ...c));
				let p = o.get(f);
				p === void 0 ? o.set(f, t) : r.push(w("spot-home-taken", {
					...l,
					owner: p
				}, ...c));
			}
		}
		let h = e.pinned;
		if (h !== void 0) {
			if (!Array.isArray(h)) r.push(w("spot-pinned-list", void 0, s));
			else {
				let e = /* @__PURE__ */ new Set();
				for (let { x: t, y: n, index: i } of k(h, s, "spot-pinned", r)) e.has(`${t},${n}`) ? r.push(w("spot-pinned-twice", {
					x: t,
					y: n
				}, s, ["spot-pinned", i])) : m.has(`${t},${n}`) || r.push(w("spot-pinned-foreign", {
					x: t,
					y: n
				}, s, ["spot-pinned", i])), e.add(`${t},${n}`);
			}
		}
	}), r;
}
// ../../packages/shared/src/zone.ts
var j = ["kind", "area"], M = [
	"x0",
	"y0",
	"x1",
	"y1"
];
function N(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ee(e, t, n) {
	if (!Array.isArray(e)) return [w("zone-list")];
	let r = [];
	return e.forEach((e, i) => {
		let a = ["zone", i], o = [a, ["zone-area"]];
		if (!N(e)) {
			r.push(w("not-object", void 0, a));
			return;
		}
		for (let t of Object.keys(e)) j.includes(t) || r.push(w("key-unknown", { key: t }, a));
		e.kind !== "protection" && r.push(w("zone-kind", void 0, a));
		let s = e.area;
		if (!N(s)) {
			r.push(w("zone-area-object", void 0, a));
			return;
		}
		for (let e of Object.keys(s)) M.includes(e) || r.push(w("key-unknown", { key: e }, ...o));
		let c = !0;
		for (let e of M) typeof s[e] == "number" && Number.isInteger(s[e]) || (r.push(w("zone-whole", { field: e }, ...o)), c = !1);
		if (!c) return;
		let { x0: l, y0: u, x1: d, y1: f } = s;
		(l > d || u > f) && r.push(w("zone-order", void 0, ...o)), Number.isFinite(t) && Number.isFinite(n) && (l < 0 || u < 0 || d >= t || f >= n) && r.push(w("zone-inside", {
			width: t,
			height: n
		}, ...o));
	}), r;
}
var te = ["forge", "loom"], P = [
	"north",
	"south",
	"west",
	"east"
], ne = [
	"embers",
	"low",
	"high"
], re = [
	"north",
	"east",
	"south",
	"west"
];
function F(e, t, n, r) {
	return e.level === r && t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1;
}
var ie = "none", ae = 2, oe = 16, se = [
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
], ce = [
	"id",
	"kind",
	"x",
	"y",
	"level",
	"facing",
	"push"
];
function le(e, t, n, r) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r)) return 1;
	let i = e.levels[t];
	return i === void 0 || n < 0 || r < 0 || n >= e.widthTiles || r >= e.heightTiles ? 1 : i[r * e.widthTiles + n] ?? 1;
}
function I(e, t, n, r, i) {
	if (r < 0 || i < 0 || r >= e.widthChunks * 16 || i >= e.heightChunks * 16) return 0;
	let a = e.levels[t]?.layers[n];
	if (a === void 0) return 0;
	let o = Math.floor(r / 16), s = Math.floor(i / 16), c = a[s * e.widthChunks + o];
	if (c == null) return 0;
	let l = c[(i - s * 16) * 16 + (r - o * 16)];
	return l === void 0 ? 0 : l;
}
function ue(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
	for (let e of t.tiles) e.fire !== void 0 && S[e.fire] > 0 && _.set(e.id, S[e.fire]), e.walkCost !== void 0 && g.set(e.id, e.walkCost), e.swing !== void 0 && h.set(e.id, P.indexOf(e.swing) + 1), e.herb !== void 0 && p.set(e.id, { item: e.herb }), e.node !== void 0 && p.set(e.id, {
		item: e.node.item,
		trade: e.node.trade,
		regrowMs: e.node.regrowMs
	}), e.workplace !== void 0 && m.set(e.id, e.workplace === !0 ? "alchemy" : e.workplace), n.set(e.id, e.blocks), e.movable === !0 && i.add(e.id), e.container === !0 && a.add(e.id), e.container === !0 && e.quest === !0 && o.add(e.id), e.bed === !0 && s.add(e.id), e.depot === !0 && c.add(e.id), e.gate === !0 && l.add(e.id), e.stall === !0 && u.add(e.id), e.mailbox === !0 && d.add(e.id), e.passable === !0 && f.add(e.id), e.opens !== void 0 && r.set(e.id, e.opens);
	let v = e.widthChunks * 16, y = e.heightChunks * 16, b = [], x = [], C = [], w = [], T = [], E = [];
	for (let t = 0; t < e.levels.length; t += 1) {
		let i = new Uint8Array(v * y), S = new Uint8Array(v * y), D = new Uint8Array(v * y).fill(100), O = new Uint8Array(v * y);
		for (let b = 0; b < y; b += 1) for (let y = 0; y < v; y += 1) {
			let x = I(e, t, 0, y, b), C = n.get(x);
			D[b * v + y] = g.get(x) ?? 100;
			let w = I(e, t, 1, y, b), k = n.get(w), A = r.get(w);
			O[b * v + y] = _.get(w) ?? 0;
			let j = 0;
			if (C === void 0 || C) j = 1;
			else if (A === "door") j = 2, S[b * v + y] = h.get(w) ?? 0;
			else if (A === "window") j = 3;
			else if (k === !0) {
				let e = p.get(w);
				e !== void 0 && T.push(e.trade === void 0 || e.regrowMs === void 0 ? {
					x: y,
					y: b,
					level: t,
					item: e.item
				} : {
					x: y,
					y: b,
					level: t,
					item: e.item,
					trade: e.trade,
					regrowMs: e.regrowMs
				});
				let n = m.get(w);
				n !== void 0 && E.push({
					x: y,
					y: b,
					level: t,
					station: n
				}), j = a.has(w) ? o.has(w) ? 10 : 4 : s.has(w) ? 5 : e === void 0 ? n === void 0 ? c.has(w) ? 8 : l.has(w) ? 9 : u.has(w) ? 11 : d.has(w) ? 12 : f.has(w) ? 13 : 1 : 7 : 6;
			}
			i[b * v + y] = j;
		}
		b.push(i), x.push(S), C.push(D), w.push(O);
	}
	let D = (t) => {
		if (!Number.isInteger(t.level) || t.level < 0 || t.level >= e.levels.length || !Number.isInteger(t.x) || !Number.isInteger(t.y) || t.x < 0 || t.y < 0 || t.x >= v || t.y >= y) return !1;
		let r = n.get(I(e, t.level, 0, t.x, t.y)), a = I(e, t.level, 1, t.x, t.y);
		return r === !1 && (n.get(a) !== !0 || i.has(a));
	}, O = e.markers.stairs.filter((e) => D(e.to)), k = e.markers.portals.filter((t) => t.toMap === e.name && D(t.to)), A = (t, n, r) => Number.isInteger(t) && Number.isInteger(n) && Number.isInteger(r) && r >= 0 && r < e.levels.length && t >= 0 && n >= 0 && t < v && n < y, j = (e.markers.gates ?? []).filter((t) => A(t.x, t.y, t.level) && l.has(I(e, t.level, 1, t.x, t.y)) && t.to.length > 0 && t.to.every(D) && (t.rooms === void 0 || t.rooms.length === t.to.length && t.rooms.every((e) => A(e.x0, e.y0, e.level) && A(e.x1, e.y1, e.level) && e.x0 <= e.x1 && e.y0 <= e.y1) && t.rooms.every((e, n) => {
		let r = t.to[n];
		return r.level === e.level && r.x >= e.x0 && r.x <= e.x1 && r.y >= e.y0 && r.y <= e.y1;
	}))), M = e.markers.closed, N = M === void 0 ? e.markers.houses : e.markers.houses?.filter((e) => fe(M, {
		x: e.area.x0,
		y: e.area.y0,
		level: e.sign.level
	}) === void 0), ee = (e.markers.arrivals ?? []).filter(D), te = h.size === 0 ? {
		widthTiles: v,
		heightTiles: y,
		levels: b,
		stairs: O
	} : {
		widthTiles: v,
		heightTiles: y,
		levels: b,
		stairs: O,
		leaves: x
	}, ne = g.size === 0 ? te : {
		...te,
		costs: C
	}, re = _.size === 0 ? ne : {
		...ne,
		fires: w
	}, F = k.length === 0 ? re : {
		...re,
		portals: k
	}, ie = T.length === 0 ? F : {
		...F,
		herbs: T
	}, ae = E.length === 0 ? ie : {
		...ie,
		workplaces: E
	}, oe = j.length === 0 ? ae : {
		...ae,
		gates: j
	}, se = ee.length === 0 ? oe : {
		...oe,
		arrivals: ee
	}, ce = N === void 0 ? se : {
		...se,
		houses: N
	}, le = e.markers.dungeons, ue = le === void 0 || le.length === 0 ? ce : {
		...ce,
		dungeons: le
	}, de = e.markers.towns;
	return de === void 0 || de.length === 0 ? ue : {
		...ue,
		towns: de
	};
}
function de(e, t, n) {
	return (e ?? []).find((e) => t >= e.area.x0 && t <= e.area.x1 && n >= e.area.y0 && n <= e.area.y1)?.id ?? "none";
}
function fe(e, { x: t, y: n, level: r }) {
	return e?.find((e) => e.areas.some((e) => t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1 && (e.level ?? r) === r));
}
function pe(e, t, n, r) {
	let i = (e) => e.level === t && e.x === n && e.y === r;
	return (e.stairs ?? []).find(i) ?? (e.portals ?? []).find(i);
}
function L(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function R(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function z(e) {
	return typeof e == "string" && e.length > 0;
}
function me(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
var he = 100, ge = 1e3;
function B(e) {
	return e.length > he;
}
function _e(e, t, n, r) {
	let { x0: i, y0: a, x1: o, y1: s } = r, c = (r, i) => t.get(I(e, n, 0, r, i))?.blocks === !1, l = (r, i) => c(r, i) && t.get(I(e, n, 1, r, i))?.blocks !== !0, u = 0;
	for (let r = a; r <= s; r += 1) for (let d = i; d <= o; d += 1) if ((d === i || d === o || r === a || r === s) && t.get(I(e, n, 1, d, r))?.opens === "door" && c(d, r) && (u += 1, d === i ? l(d - 1, r) : d === o ? l(d + 1, r) : l(d, r + (r === a ? -1 : 1)))) return null;
	return u === 0 ? "door" : "outside";
}
function V(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(w("key-unknown", { key: i }, ...n));
}
function ve(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	if (!L(e)) return t.push(w("tiles-file-not-object")), r;
	V(e, ["format", "tiles"], [["tiles-file"]], t), e.format !== 1 && t.push(w("tiles-format"));
	let i = e.tiles;
	if (!Array.isArray(i)) return t.push(w("tiles-list")), r;
	let a = /* @__PURE__ */ new Set();
	return i.forEach((e, i) => {
		if (B(t)) return;
		if (!L(e)) {
			t.push(w("tile-entry-not-object", { index: i }));
			return;
		}
		let o = e.id, s = R(o) ? ["tile-type", o] : ["tile-entry", i];
		V(e, /* @__PURE__ */ "id.name.image.layer.blocks.opens.openImage.swing.container.bed.herb.pickedImage.workplace.node.depot.gate.stall.mailbox.walkCost.movable.item.pushTool.joined.turnsTo.quest.shutImage.torch.outImage.passable.raises.sittable.flat.glow.burned.fire.barred".split("."), [s], t);
		let c = !0;
		!R(o) || o < 1 ? (t.push(w("tile-id", void 0, s)), c = !1) : a.has(o) ? (t.push(w("id-repeated", void 0, s)), c = !1) : a.add(o);
		let l = e.layer;
		l !== 0 && l !== 1 && l !== 3 && (t.push(w("tile-layer", void 0, s)), c = !1);
		let u = e.blocks;
		typeof u == "boolean" ? l === 3 && u && (t.push(w("tile-layer3-blocks", void 0, s)), c = !1) : (t.push(w("tile-blocks", void 0, s)), c = !1), z(e.name) || (t.push(w("name-required", void 0, s)), c = !1), z(e.image) || (t.push(w("tile-image", void 0, s)), c = !1);
		let d = e.opens;
		d === void 0 ? e.openImage !== void 0 && (t.push(w("tile-open-image-only", void 0, s)), c = !1) : d !== "door" && d !== "window" ? (t.push(w("tile-opens", void 0, s)), c = !1) : (l !== 1 && (t.push(w("tile-opens-layer", void 0, s)), c = !1), u !== !0 && (t.push(w("tile-opens-blocks", void 0, s)), c = !1), z(e.openImage) || (t.push(w("tile-open-image", void 0, s)), c = !1));
		let f = e.swing;
		f !== void 0 && (P.some((e) => e === f) ? d !== "door" && (t.push(w("tile-swing-door", void 0, s)), c = !1) : (t.push(w("tile-swing", void 0, s)), c = !1));
		let p = e.container;
		p !== void 0 && (p === !0 ? l === 1 ? u === !0 ? d !== void 0 && (t.push(w("tile-container-opens", void 0, s)), c = !1) : (t.push(w("tile-container-blocks", void 0, s)), c = !1) : (t.push(w("tile-container-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "container" }, s)), c = !1));
		let m = e.bed;
		m !== void 0 && (m === !0 ? l === 1 ? u === !0 ? d === void 0 ? p !== void 0 && (t.push(w("tile-bed-container", void 0, s)), c = !1) : (t.push(w("tile-bed-opens", void 0, s)), c = !1) : (t.push(w("tile-bed-blocks", void 0, s)), c = !1) : (t.push(w("tile-bed-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "bed" }, s)), c = !1));
		let h = e.depot;
		h !== void 0 && (h === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace
		].some((e) => e !== void 0) && (t.push(w("tile-depot-roles", void 0, s)), c = !1) : (t.push(w("tile-depot-blocks", void 0, s)), c = !1) : (t.push(w("tile-depot-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "depot" }, s)), c = !1));
		let _ = e.gate;
		_ !== void 0 && (_ === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot
		].some((e) => e !== void 0) && (t.push(w("tile-gate-roles", void 0, s)), c = !1) : (t.push(w("tile-gate-blocks", void 0, s)), c = !1) : (t.push(w("tile-gate-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "gate" }, s)), c = !1));
		let v = e.stall;
		v !== void 0 && (v === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot,
			_
		].some((e) => e !== void 0) && (t.push(w("tile-stall-roles", void 0, s)), c = !1) : (t.push(w("tile-stall-blocks", void 0, s)), c = !1) : (t.push(w("tile-stall-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "stall" }, s)), c = !1));
		let y = e.mailbox;
		y !== void 0 && (y === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot,
			_,
			v,
			e.quest
		].some((e) => e !== void 0) && (t.push(w("tile-mailbox-roles", void 0, s)), c = !1) : (t.push(w("tile-mailbox-blocks", void 0, s)), c = !1) : (t.push(w("tile-mailbox-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "mailbox" }, s)), c = !1));
		let b = e.walkCost;
		b !== void 0 && (!R(b) || b < 50 || b > 250 ? (t.push(w("whole-range", {
			field: "walkCost",
			min: 50,
			max: 250
		}, s)), c = !1) : l === 0 ? u !== !1 && (t.push(w("tile-walk-cost-blocks", void 0, s)), c = !1) : (t.push(w("tile-walk-cost-layer", void 0, s)), c = !1));
		let x = e.herb, S = e.workplace, C = e.node;
		C !== void 0 && (L(C) ? (V(C, [
			"trade",
			"item",
			"regrowMs"
		], [s, ["tile-node"]], t), g.some((e) => e === C.trade) || (t.push(w("tile-node-trade", { list: g.join(", ") }, s)), c = !1), z(C.item) || (t.push(w("tile-node-item", void 0, s)), c = !1), (!R(C.regrowMs) || C.regrowMs < 1) && (t.push(w("tile-node-regrow", void 0, s)), c = !1)) : (t.push(w("tile-node-object", void 0, s)), c = !1)), C !== void 0 && !z(e.pickedImage) && (t.push(w("tile-node-picked-image", void 0, s)), c = !1), x === void 0 ? e.pickedImage !== void 0 && C === void 0 && (t.push(w("tile-picked-image-only", void 0, s)), c = !1) : (z(x) || (t.push(w("tile-item-id", { field: "herb" }, s)), c = !1), z(e.pickedImage) || (t.push(w("tile-herb-picked-image", void 0, s)), c = !1)), S !== void 0 && S !== !0 && !te.some((e) => e === S) && (t.push(w("tile-workplace", void 0, s)), c = !1), (x !== void 0 || S !== void 0 || C !== void 0) && (l === 1 ? u !== !0 && (t.push(w("tile-herb-blocks", void 0, s)), c = !1) : (t.push(w("tile-herb-layer", void 0, s)), c = !1), [
			d,
			p,
			m,
			x,
			C,
			S
		].filter((e) => e !== void 0).length > 1 && (t.push(w("tile-one-role", void 0, s)), c = !1));
		let T = e.quest;
		T !== void 0 && (T === !0 ? p !== !0 && (t.push(w("tile-quest-container", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "quest" }, s)), c = !1));
		let E = e.movable;
		E !== void 0 && (E === !0 ? l === 1 ? [
			d,
			_,
			h,
			x,
			C,
			T
		].some((e) => e !== void 0) ? (t.push(w("tile-movable-roles", void 0, s)), c = !1) : v === void 0 ? y !== void 0 && (t.push(w("tile-movable-mailbox", void 0, s)), c = !1) : (t.push(w("tile-movable-stall", void 0, s)), c = !1) : (t.push(w("tile-movable-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "movable" }, s)), c = !1));
		let D = e.joined;
		D !== void 0 && (P.some((e) => e === D) ? l !== 1 && (t.push(w("tile-joined-layer", void 0, s)), c = !1) : (t.push(w("tile-joined", void 0, s)), c = !1));
		let O = e.turnsTo;
		O !== void 0 && (!R(O) || O < 1) && (t.push(w("tile-turns-to", void 0, s)), c = !1);
		let k = e.item;
		k !== void 0 && (z(k) ? E === !0 ? D !== void 0 && (t.push(w("tile-item-joined", void 0, s)), c = !1) : (t.push(w("tile-item-movable", void 0, s)), c = !1) : (t.push(w("tile-item-id", { field: "item" }, s)), c = !1));
		let A = e.pushTool;
		A !== void 0 && (z(A) ? E === !0 ? n !== void 0 && !n.some((e) => e.id === A) && (t.push(w("tile-push-tool-item", { item: A }, s)), c = !1) : (t.push(w("tile-push-tool-movable", void 0, s)), c = !1) : (t.push(w("tile-item-id", { field: "pushTool" }, s)), c = !1));
		let j = e.shutImage;
		j !== void 0 && (z(j) ? d !== "window" && (t.push(w("tile-shut-image-window", void 0, s)), c = !1) : (t.push(w("string-required", { field: "shutImage" }, s)), c = !1));
		let M = e.torch, N = e.outImage;
		M === void 0 ? N !== void 0 && (t.push(w("tile-out-image-only", void 0, s)), c = !1) : (M !== "standing" && M !== "south" && M !== "east" ? (t.push(w("tile-torch", void 0, s)), c = !1) : ((l !== 1 || u !== !0) && (t.push(w("tile-torch-layer", void 0, s)), c = !1), [
			d,
			p,
			m,
			x,
			C,
			S,
			h,
			_,
			v,
			y,
			T,
			E,
			k,
			D
		].some((e) => e !== void 0) && (t.push(w("tile-torch-roles", void 0, s)), c = !1)), z(N) || (t.push(w("tile-torch-out-image", void 0, s)), c = !1));
		let ee = e.passable;
		ee !== void 0 && (ee === !0 ? E !== !0 && D === void 0 ? (t.push(w("tile-passable-kind", void 0, s)), c = !1) : [
			p,
			d,
			m,
			v,
			y,
			T,
			M
		].some((e) => e !== void 0) && (t.push(w("tile-passable-roles", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "passable" }, s)), c = !1));
		let F = e.sittable;
		F !== void 0 && (re.some((e) => e === F) ? ee !== !0 && (t.push(w("tile-sittable-passable", void 0, s)), c = !1) : (t.push(w("tile-sittable", void 0, s)), c = !1));
		let ie = e.raises;
		ie !== void 0 && (ie !== 1 && ie !== 2 && ie !== 3 ? (t.push(w("tile-raises", void 0, s)), c = !1) : l !== 1 && (t.push(w("tile-raises-layer", void 0, s)), c = !1));
		let ae = e.flat;
		ae !== void 0 && (ae === !0 ? l !== 1 || u !== !1 ? (t.push(w("tile-flat-layer", void 0, s)), c = !1) : (E !== void 0 || ie !== void 0 || D !== void 0) && (t.push(w("tile-flat-roles", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "flat" }, s)), c = !1));
		let oe = e.glow;
		oe !== void 0 && (!R(oe) || oe < 1 || oe > 4) && (t.push(w("whole-range", {
			field: "glow",
			min: 1,
			max: 4
		}, s)), c = !1);
		let se = e.fire;
		se !== void 0 && (ne.includes(se) ? (l !== 1 || u !== !1) && (t.push(w("tile-fire-layer", void 0, s)), c = !1) : (t.push(w("tile-fire", void 0, s)), c = !1));
		let ce = e.barred;
		ce !== void 0 && (ce === !0 ? l === 1 ? u === !0 ? (Object.keys(e).some((e) => ![
			"id",
			"name",
			"image",
			"layer",
			"blocks",
			"barred",
			"opens",
			"openImage"
		].includes(e)) || d !== void 0 && d !== "window") && (t.push(w("tile-barred-roles", void 0, s)), c = !1) : (t.push(w("tile-barred-blocks", void 0, s)), c = !1) : (t.push(w("tile-barred-layer", void 0, s)), c = !1) : (t.push(w("tile-true-when-present", { field: "barred" }, s)), c = !1));
		let le = e.burned;
		le !== void 0 && (!R(le) || le < 1 ? (t.push(w("tile-burned-id", void 0, s)), c = !1) : [
			E,
			p,
			d,
			m
		].some((e) => e !== void 0) && (t.push(w("tile-burned-roles", void 0, s)), c = !1)), c && R(o) && r.set(o, e);
	}), we(i, t), xe(i, t), r;
}
var ye = ["layer", "blocks"], be = [
	"movable",
	"container",
	"opens",
	"bed"
];
function xe(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) L(t) && R(t.id) && !n.has(t.id) && n.set(t.id, t);
	for (let [e, r] of n) {
		let i = r.burned;
		if (!R(i) || i < 1 || B(t)) continue;
		let a = n.get(i);
		if (a === void 0) t.push(w("tile-burned-missing", { to: i }, ["tile-type", e]));
		else {
			for (let n of ye) a[n] !== r[n] && t.push(w("tile-burned-alike", {
				to: i,
				field: n
			}, ["tile-type", e]));
			be.some((e) => a[e] !== void 0) && t.push(w("tile-burned-twin-roles", { to: i }, ["tile-type", e]));
		}
	}
}
var Se = [
	"layer",
	"blocks",
	"movable",
	"container",
	"item",
	"passable",
	"raises"
], Ce = /* @__PURE__ */ new Map([
	["east", "south"],
	["south", "east"],
	["west", "north"],
	["north", "west"]
]);
function we(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let t of e) if (L(t) && R(t.id) && !n.has(t.id)) {
		n.set(t.id, t);
		let e = t.turnsTo;
		R(e) && e >= 1 && r.set(t.id, e);
	}
	let i = /* @__PURE__ */ new Map();
	for (let [e, a] of [...r]) n.has(a) ? i.set(a, [...i.get(a) ?? [], e]) : (t.push(w("tile-turns-missing", { to: a }, ["tile-type", e])), r.delete(e));
	for (let [e, n] of i) n.length > 1 && t.push(w("tile-turns-twice", {
		first: n[0],
		second: n[1]
	}, ["tile-type", e]));
	let a = /* @__PURE__ */ new Set();
	for (let e of r.keys()) {
		if (a.has(e) || B(t)) continue;
		let i = [e], o = r.get(e);
		for (let t = 0; t <= r.size && o !== e && r.has(o); t += 1) i.push(o), o = r.get(o);
		if (o !== e) {
			r.has(o) || t.push(w("tile-turns-open", { end: o }, ["tile-type", e]));
			continue;
		}
		if (i.forEach((e) => a.add(e)), i.length !== 2 && i.length !== 4) {
			t.push(i.length === 1 ? w("tile-turns-cycle-one", void 0, ["tile-type", e]) : w("tile-turns-cycle-many", { count: i.length }, ["tile-type", e]));
			continue;
		}
		let s = n.get(e);
		for (let r of i.slice(1)) for (let i of Se) n.get(r)[i] !== s[i] && t.push(w("tile-turns-alike", {
			start: e,
			field: i
		}, ["tile-type", r]));
		for (let e of i) {
			let i = r.get(e), a = n.get(e).joined, o = n.get(i).joined;
			if (a === void 0 != (o === void 0)) {
				t.push(w("tile-turns-joined-both", { to: i }, ["tile-type", e]));
				break;
			}
			if (typeof a == "string" && Ce.get(a) !== o) {
				t.push(w("tile-turns-joined-swap", {
					to: i,
					side: String(o)
				}, ["tile-type", e]));
				break;
			}
		}
	}
}
function Te(e, t, n, r) {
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
function Ee(e, t, n) {
	if (!Array.isArray(e)) return [w("map-towns-list")];
	let r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = [];
	return e.forEach((e, s) => {
		let c = ["town", s];
		if (!L(e)) {
			r.push(w("not-object", void 0, c));
			return;
		}
		V(e, [
			"id",
			"name",
			"area"
		], [c], r);
		let l = e.id;
		me(l) ? l === "none" ? r.push(w("map-town-id-reserved", { id: ie }, c)) : i.has(l) ? r.push(w("map-town-id-twice", void 0, c)) : i.add(l) : r.push(w("map-slug", { field: "id" }, c));
		let u = e.name, d = typeof u == "string" ? Array.from(u).length : 0;
		typeof u != "string" || d < ae || d > oe || u !== u.trim() ? r.push(w("map-town-name", {
			min: ae,
			max: oe
		}, c)) : a.has(u.toLowerCase()) ? r.push(w("map-town-name-twice", void 0, c)) : a.add(u.toLowerCase());
		let f = e.area;
		if (!L(f) || ![
			"x0",
			"y0",
			"x1",
			"y1"
		].every((e) => R(f[e]))) {
			r.push(w("map-area", void 0, c));
			return;
		}
		V(f, [
			"x0",
			"y0",
			"x1",
			"y1"
		], [c, ["area"]], r);
		let { x0: p, y0: m, x1: h, y1: g } = f;
		if (p > h || m > g) r.push(w("map-area-order", void 0, c));
		else if (p < 0 || m < 0 || h >= t || g >= n) r.push(w("map-area-outside", void 0, c));
		else {
			let e = o.find((e) => p <= e.x1 && e.x0 <= h && m <= e.y1 && e.y0 <= g);
			e !== void 0 && r.push(w("map-town-overlap", { other: e.index }, c)), o.push({
				index: s,
				x0: p,
				y0: m,
				x1: h,
				y1: g
			});
		}
	}), r;
}
function De(e, t, n, r, i) {
	if (!Array.isArray(e)) return [w("map-closed-list")];
	let a = (Array.isArray(t) ? t : []).flatMap((e) => L(e) ? [e.id] : []), o = /* @__PURE__ */ new Set();
	return e.flatMap((e, t) => {
		let { id: s, to: c, areas: l, ...u } = L(e) ? e : {}, d = me(s) && s !== "none" && !a.includes(s) && !o.has(s) && a.includes(c) && Object.keys(u).length === 0 && Array.isArray(l) && l.length > 0 && l.every((e) => {
			let { x0: t, y0: a, x1: o, y1: s, level: c = 0, ...l } = L(e) ? e : {};
			return R(c) && c >= 0 && c < i && R(t) && R(a) && R(o) && R(s) && t >= 0 && a >= 0 && t <= o && a <= s && o < n && s < r && Object.keys(l).length === 0;
		});
		return o.add(s), d ? [] : [w("map-closed-entry", { index: t })];
	});
}
function Oe(e, t, n, r, i) {
	for (let a = 0; a < r; a += 1) for (let r = n.y0; r <= n.y1; r += 1) for (let o = n.x0; o <= n.x1; o += 1) if (t.get(I(e, a, 1, o, r))?.[i] === !0) return {
		x: o,
		y: r,
		level: a
	};
}
function H(e, t, n, r = []) {
	return L(e) && V(e, [
		"x",
		"y",
		"level",
		...r
	], t, n), !L(e) || !R(e.x) || !R(e.y) || !R(e.level) ? (n.push(w("map-point-whole", void 0, ...t)), !1) : !0;
}
function U(e, t, n, r, i, a) {
	let o = !0;
	return (e.level < 0 || e.level >= i) && (a.push(w("map-level-missing", { level: e.level }, ...t)), o = !1), (e.x < 0 || e.y < 0 || e.x >= n || e.y >= r) && (a.push(w("map-tile-outside", {
		x: e.x,
		y: e.y
	}, ...t)), o = !1), o;
}
function ke(e, t, n, r, i, a) {
	let o = [];
	return Me(e, t, o, n, r, i, a), B(o) && (o.length = he, o.push(w("map-too-many", { max: he }))), o;
}
function Ae(e) {
	let t = L(e.markers) ? e.markers : {}, n = t.start, r = t.portals, i = t.stairs, a = t.gates, o = t.spawns, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		L(e) && R(e.x) && R(e.y) && R(e.level) && s.set(`${e.level},${e.x},${e.y}`, t);
	};
	c(n, "map-on-start");
	for (let e of Array.isArray(r) ? r : []) c(e, "map-on-portal");
	for (let e of Array.isArray(i) ? i : []) c(e, "map-on-stairs");
	for (let e of Array.isArray(i) ? i : []) c(L(e) ? e.to : void 0, "map-on-stairs-landing");
	for (let t of Array.isArray(r) ? r : []) c(L(t) && t.toMap === e.name ? t.to : void 0, "map-on-portal-landing");
	for (let e of Array.isArray(a) ? a : []) for (let t of L(e) && Array.isArray(e.to) ? e.to : []) c(t, "map-on-gate-landing");
	let l = t.zones !== void 0 && ee(t.zones, Infinity, Infinity).length === 0 ? t.zones : [], u = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t.npcs) ? t.npcs : []) L(e) && R(e.x) && R(e.y) && R(e.level) && u.add(`${e.level},${e.x},${e.y}`);
	let d = /* @__PURE__ */ new Map();
	return (Array.isArray(o) ? o : []).forEach((e, t) => {
		if (L(e) && R(e.x) && R(e.y) && R(e.level)) {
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
function je(e, t, n, r, i, a, o, s, c) {
	let l = e, u = s >= 0 && c >= 0 && s < r && c < i, d = n && u ? t.get(I(l, o, 0, s, c)) : void 0, f = n && u ? t.get(I(l, o, 1, s, c)) : void 0, p = u && (!n || d !== void 0 && !d.blocks && !(f !== void 0 && f.blocks) && !C(f)), m = `${o},${s},${c}`, h = a.taken.has(m) || a.spawnTiles.has(m) || a.npcTilesOf.has(m), g = a.zones.some((e) => s >= e.area.x0 && s <= e.area.x1 && c >= e.area.y0 && c <= e.area.y1);
	return !p || h || g;
}
function Me(e, t, n, r, i, a, o) {
	let s = ve(t, n, a);
	if (!L(e)) {
		n.push(w("map-not-object"));
		return;
	}
	V(e, [
		"format",
		"name",
		"widthChunks",
		"heightChunks",
		"levels",
		"groundLevel",
		"markers"
	], [["map"]], n), e.format !== 1 && n.push(w("map-format")), me(e.name) || n.push(w("map-name"));
	let c = e.widthChunks, l = e.heightChunks, u = !0;
	for (let [e, t] of [["widthChunks", c], ["heightChunks", l]]) (!R(t) || t < 1 || t > 64) && (n.push(w("map-chunks-range", { field: e })), u = !1);
	let d = e.levels, f = !0;
	Array.isArray(d) && d.length !== 0 || (n.push(w("map-levels-list")), f = !1);
	let p = e.groundLevel;
	!R(p) || p < 0 || Array.isArray(d) && p >= d.length ? n.push(w("map-ground-level")) : Array.isArray(d) && (p > 8 && n.push(w("map-levels-below", {
		count: p,
		max: 8
	})), d.length - 1 - p > 8 && n.push(w("map-levels-above", {
		count: d.length - 1 - p,
		max: 8
	})));
	let m = n.length;
	if (u && Array.isArray(d)) {
		let e = c * l;
		d.forEach((t, r) => {
			if (B(n)) return;
			L(t) && V(t, ["layers"], [["map-level", r]], n);
			let i = L(t) ? t.layers : void 0;
			if (!L(i)) n.push(w("map-layers-missing", void 0, ["map-level", r])), f = !1;
			else {
				V(i, [
					"0",
					"1",
					"3"
				], [["map-level", r], ["map-layers"]], n);
				for (let t of [
					0,
					1,
					3
				]) {
					let a = [["map-level", r], ["map-layer", t]], o = i[String(t)];
					Array.isArray(o) ? (o.length !== e && n.push(w("map-chunk-count", {
						count: o.length,
						expected: e
					}, ...a)), o.forEach((e, r) => {
						if (e === null || B(n)) return;
						if (!Array.isArray(e)) {
							n.push(w("map-chunk-not-list", void 0, ...a, ["map-chunk", r]));
							return;
						}
						if (e.length !== 256) {
							n.push(w("map-chunk-size", {
								count: e.length,
								expected: 256
							}, ...a, ["map-chunk", r]));
							return;
						}
						let i = !1;
						for (let o = 0; o < e.length && !B(n); o += 1) {
							let c = e[o];
							if (c === 0) continue;
							if (i = !0, !R(c) || c < 0) {
								n.push(w("map-tile-id-whole", void 0, ...a, ["map-chunk", r], ["map-chunk-tile", o]));
								continue;
							}
							let l = s.get(c);
							l === void 0 ? n.push(w("map-tile-type-unknown", { id: c }, ...a, ["map-chunk", r], ["map-chunk-tile", o])) : l.layer !== t && n.push(w("map-tile-type-layer", {
								id: c,
								layer: t,
								actual: l.layer
							}, ...a, ["map-chunk", r], ["map-chunk-tile", o]));
						}
						i || n.push(w("map-chunk-empty", void 0, ...a, ["map-chunk", r]));
					})) : (n.push(w("map-chunk-list-missing", void 0, ...a)), f = !1);
				}
			}
		});
	}
	let h = u && f && n.length === m, g = u ? c * 16 : 0, x = u ? l * 16 : 0, S = Array.isArray(d) ? d.length : 0, T = e.markers;
	if (!L(T)) {
		n.push(w("map-markers-object"));
		return;
	}
	V(T, [
		"start",
		"respawn",
		"stairs",
		"portals",
		"gates",
		"dungeons",
		"houses",
		"zones",
		"towns",
		"closed",
		"spawns",
		"spots",
		"arrivals",
		"npcs",
		"things"
	], [["markers"]], n);
	let E = T.start;
	if (H(E, [["start-marker"]], n) && u && U(E, [["start-marker"]], g, x, S, n) && h) {
		let t = {
			x: E.x,
			y: E.y,
			level: E.level
		}, r = e, i = s.get(I(r, E.level, 0, E.x, E.y)), a = s.get(I(r, E.level, 1, E.x, E.y));
		i === void 0 ? n.push(w("map-no-floor", t, ["start-marker"])) : i.blocks ? n.push(w("map-floor-blocked", t, ["start-marker"])) : a !== void 0 && a.blocks ? n.push(w("map-on-solid", t, ["start-marker"])) : C(a) && n.push(w("map-on-fire", t, ["start-marker"]));
	}
	let D = T.stairs;
	if (!Array.isArray(D)) n.push(w("map-stairs-list"));
	else {
		let t = /* @__PURE__ */ new Map();
		D.forEach((e, n) => {
			if (L(e) && R(e.x) && R(e.y) && R(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let t of Array.isArray(T.portals) ? T.portals : []) L(t) && t.toMap === e.name && R(t.x) && R(t.y) && R(t.level) && r.add(`${t.level},${t.x},${t.y}`);
		D.forEach((i, a) => {
			if (B(n)) return;
			let o = ["stairs", a];
			if (!H(i, [o], n, ["to", "facing"]) || !u) return;
			let c = i.facing;
			c !== void 0 && !re.some((e) => e === c) && n.push(w("map-stairs-facing", void 0, o));
			let l = t.get(`${i.level},${i.x},${i.y}`);
			if (l !== void 0 && l !== a && n.push(w("map-stairs-same-tile", { first: l }, o)), U(i, [o], g, x, S, n) && h) {
				let t = {
					x: i.x,
					y: i.y,
					level: i.level
				}, r = e, a = s.get(I(r, i.level, 0, i.x, i.y)), c = s.get(I(r, i.level, 1, i.x, i.y));
				a === void 0 ? n.push(w("map-no-floor", t, o)) : a.blocks ? n.push(w("map-floor-blocked", t, o)) : c !== void 0 && c.blocks && n.push(w("map-on-solid", t, o));
			}
			let d = i.to;
			if (H(d, [o, ["target"]], n)) {
				if (U(d, [o, ["target"]], g, x, S, n) && h) {
					let t = {
						x: d.x,
						y: d.y,
						level: d.level
					}, r = s.get(I(e, d.level, 0, d.x, d.y)), i = s.get(I(e, d.level, 1, d.x, d.y));
					r === void 0 ? n.push(w("map-no-floor", t, o, ["target"])) : r.blocks ? n.push(w("map-floor-blocked", t, o, ["target"])) : i !== void 0 && i.blocks && n.push(w("map-on-solid", t, o, ["target"]));
				}
				Math.abs(d.level - i.level) !== 1 && n.push(w("map-stairs-target-level", {
					level: d.level,
					from: i.level
				}, o, ["target"])), t.has(`${d.level},${d.x},${d.y}`) && n.push(w("map-stairs-target-stairs", {
					x: d.x,
					y: d.y,
					level: d.level
				}, o, ["target"])), r.has(`${d.level},${d.x},${d.y}`) && n.push(w("map-target-portal", {
					x: d.x,
					y: d.y,
					level: d.level
				}, o, ["target"]));
			}
		});
	}
	let O = T.respawn;
	if (O !== void 0 && H(O, [["respawn-marker"]], n) && u && U(O, [["respawn-marker"]], g, x, S, n) && h) {
		let t = {
			x: O.x,
			y: O.y,
			level: O.level
		}, r = e, i = s.get(I(r, O.level, 0, O.x, O.y)), a = s.get(I(r, O.level, 1, O.x, O.y)), o = Array.isArray(D) && D.some((e) => L(e) && e.x === O.x && e.y === O.y && e.level === O.level);
		i === void 0 ? n.push(w("map-no-floor", t, ["respawn-marker"])) : i.blocks ? n.push(w("map-floor-blocked", t, ["respawn-marker"])) : a !== void 0 && a.blocks ? n.push(w("map-on-solid", t, ["respawn-marker"])) : C(a) ? n.push(w("map-on-fire", t, ["respawn-marker"])) : o && n.push(w("map-on-stairs", t, ["respawn-marker"]));
	}
	let k = T.arrivals;
	if (k !== void 0 && !Array.isArray(k)) n.push(w("map-arrivals-list"));
	else if (k !== void 0) {
		let t = /* @__PURE__ */ new Set();
		k.forEach((r, i) => {
			if (B(n)) return;
			let a = ["arrival", i];
			if (!L(r)) {
				n.push(w("not-object", void 0, a));
				return;
			}
			V(r, [
				"id",
				"x",
				"y",
				"level"
			], [a], n);
			let o = r.id;
			me(o) ? t.has(o) ? n.push(w("map-arrival-id-twice", void 0, a)) : t.add(o) : n.push(w("map-slug", { field: "id" }, a));
			let c = r.x, l = r.y, d = r.level;
			if (!R(c) || !R(l) || !R(d)) {
				n.push(w("map-point-whole", void 0, a));
				return;
			}
			if (!u || !U({
				x: c,
				y: l,
				level: d
			}, [a], g, x, S, n) || !h) return;
			let f = {
				x: c,
				y: l,
				level: d
			}, p = e, m = s.get(I(p, d, 0, c, l)), _ = s.get(I(p, d, 1, c, l)), v = (e) => Array.isArray(e) && e.some((e) => L(e) && e.x === c && e.y === l && e.level === d);
			m === void 0 ? n.push(w("map-no-floor", f, a)) : m.blocks ? n.push(w("map-floor-blocked", f, a)) : _ !== void 0 && _.blocks ? n.push(w("map-on-solid", f, a)) : C(_) ? n.push(w("map-on-fire", f, a)) : v(D) ? n.push(w("map-on-stairs", f, a)) : v(T.portals) && n.push(w("map-on-portal", f, a));
		});
	}
	let j = T.houses;
	if (j !== void 0 && !Array.isArray(j)) n.push(w("map-houses-list"));
	else if (j !== void 0) {
		j.length > ge && n.push(w("map-houses-many", { max: ge }));
		let t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = [];
		j.forEach((a, o) => {
			if (B(n)) return;
			let c = ["house", o];
			if (!L(a)) {
				n.push(w("not-object", void 0, c));
				return;
			}
			V(a, [
				"id",
				"price",
				"sign",
				"area",
				"island"
			], [c], n), a.island !== void 0 && !me(a.island) && n.push(w("map-slug", { field: "island" }, c)), me(a.id) ? t.has(a.id) ? n.push(w("map-house-id-twice", void 0, c)) : t.add(a.id) : n.push(w("map-slug", { field: "id" }, c));
			let l = a.price;
			(!R(l) || l < 1 || l > 1e6) && n.push(w("map-house-price", void 0, c));
			let d = a.area, f;
			if (!L(d) || ![
				"x0",
				"y0",
				"x1",
				"y1"
			].every((e) => R(d[e]))) n.push(w("map-area", void 0, c));
			else {
				V(d, [
					"x0",
					"y0",
					"x1",
					"y1"
				], [c, ["area"]], n);
				let e = d.x0, t = d.y0, r = d.x1, i = d.y1;
				e > r || t > i ? n.push(w("map-area-order", void 0, c)) : u && (e < 0 || t < 0 || r >= g || i >= x) ? n.push(w("map-area-outside", void 0, c)) : f = {
					x0: e,
					y0: t,
					x1: r,
					y1: i
				};
			}
			let p = a.sign;
			if (H(p, [c, ["house-sign"]], n)) {
				let t = `${p.level},${p.y},${p.x}`;
				if (r.has(t) && n.push(w("map-house-sign-twice", void 0, c)), r.add(t), f !== void 0) {
					let { x0: e, y0: t, x1: r, y1: a } = f, s = i.find((n) => e <= n.x1 && n.x0 <= r && t <= n.y1 && n.y0 <= a);
					s !== void 0 && n.push(w("map-house-overlap", { other: s.index }, c)), i.push({
						index: o,
						...f
					});
				}
				if (f !== void 0 && u && h) {
					let t = Oe(e, s, f, S, "depot");
					t !== void 0 && n.push(w("map-house-holds-depot", {
						x: t.x,
						y: t.y,
						level: t.level
					}, c));
					let r = Oe(e, s, f, S, "stall");
					r !== void 0 && n.push(w("map-house-holds-stall", {
						x: r.x,
						y: r.y,
						level: r.level
					}, c));
					let i = Oe(e, s, f, S, "mailbox");
					i !== void 0 && n.push(w("map-house-holds-mailbox", {
						x: i.x,
						y: i.y,
						level: i.level
					}, c));
				}
				if (u && U(p, [c, ["house-sign"]], g, x, S, n) && h) {
					let t = I(e, p.level, 1, p.x, p.y), r = s.get(t);
					t === 0 || (r === void 0 || !r.blocks ? n.push(w("map-sign-solid", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : r.opens !== void 0 || r.container === !0 || r.bed === !0 ? n.push(w("map-sign-door", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : r.depot === !0 ? n.push(w("map-sign-depot", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : (r.herb !== void 0 || r.node !== void 0 || r.workplace !== void 0) && n.push(w("map-sign-herb", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])));
					let i = f === void 0 ? null : _e(e, s, p.level, f);
					i === "door" ? n.push(w("map-house-no-door", void 0, c)) : i === "outside" && n.push(w("map-house-no-door-outside", void 0, c));
				}
			}
		});
	}
	if (T.zones !== void 0) for (let e of ee(T.zones, u ? g : Infinity, u ? x : Infinity)) {
		if (B(n)) break;
		n.push(e);
	}
	let M = [];
	if (T.closed !== void 0) {
		let e = De(T.closed, T.towns, u ? g : Infinity, u ? x : Infinity, S);
		n.push(...e), e.length === 0 && (M = T.closed, [E, T.respawn].some((e) => L(e) && fe(M, e) !== void 0) && n.push(w("map-closed-wake")));
	}
	if (T.towns !== void 0) {
		let t = Ee(T.towns, u ? g : Infinity, u ? x : Infinity);
		for (let e of t) {
			if (B(n)) break;
			n.push(e);
		}
		if (t.length === 0 && T.towns.length > 0 && u) {
			let t = [...T.towns, ...M.flatMap((e) => e.areas.map((t) => ({
				id: e.id,
				name: e.id,
				area: t
			})))];
			if (L(E) && R(E.x) && R(E.y) && de(t, E.x, E.y) === "none" && n.push(w("map-start-no-town", void 0, ["start-marker"])), Array.isArray(j) && j.forEach((e, r) => {
				let i = L(e) ? e.area : void 0;
				if (L(i) && [
					"x0",
					"y0",
					"x1",
					"y1"
				].every((e) => R(i[e]))) {
					let e = (e, n) => de(t, e, n), a = /* @__PURE__ */ new Set([
						e(i.x0, i.y0),
						e(i.x1, i.y0),
						e(i.x0, i.y1),
						e(i.x1, i.y1)
					]);
					(a.size !== 1 || a.has("none")) && n.push(w("map-house-not-in-town", void 0, ["house", r]));
				}
			}), h) for (let [r, i] of [
				["depot", "map-depot-no-town"],
				["stall", "map-stall-no-town"],
				["mailbox", "map-mailbox-no-town"]
			]) for (let a of Te(e, s, S, r)) de(t, a.x, a.y) === "none" && !B(n) && n.push(w(i, {
				x: a.x,
				y: a.y,
				level: a.level
			}));
		}
	}
	if (T.spots !== void 0) for (let e of A(T.spots, T.spawns, S)) {
		if (B(n)) break;
		n.push(e);
	}
	let N = T.portals;
	if (!Array.isArray(N)) n.push(w("map-portals-list"));
	else {
		let t = /* @__PURE__ */ new Map();
		N.forEach((e, n) => {
			if (L(e) && R(e.x) && R(e.y) && R(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let e of Array.isArray(D) ? D : []) L(e) && R(e.x) && R(e.y) && R(e.level) && r.add(`${e.level},${e.x},${e.y}`);
		let i = (t, r) => {
			let i = e, a = {
				x: t.x,
				y: t.y,
				level: t.level
			}, o = s.get(I(i, t.level, 0, t.x, t.y)), c = s.get(I(i, t.level, 1, t.x, t.y));
			o === void 0 ? n.push(w("map-no-floor", a, ...r)) : o.blocks ? n.push(w("map-floor-blocked", a, ...r)) : c !== void 0 && c.blocks && n.push(w("map-on-solid", a, ...r));
		};
		N.forEach((a, o) => {
			if (B(n)) return;
			let s = ["portal", o];
			if (!H(a, [s], n, ["toMap", "to"])) return;
			let c = u && U(a, [s], g, x, S, n), l = a;
			me(l.toMap) || n.push(w("map-slug", { field: "toMap" }, s));
			let d = l.to, f = H(d, [s, ["target"]], n);
			if (f && (d.x < 0 || d.y < 0 || d.level < 0) && n.push(w("map-portal-target-negative", void 0, s, ["target"])), l.toMap !== e.name) return;
			let p = `${a.level},${a.x},${a.y}`, m = t.get(p);
			if (m !== void 0 && m !== o && n.push(w("map-portal-same-tile", { first: m }, s)), r.has(p) && n.push(w("map-portal-on-stairs", void 0, s)), c && h && i(a, [s]), f) {
				u && U(d, [s, ["target"]], g, x, S, n) && h && i(d, [s, ["target"]]);
				let e = `${d.level},${d.x},${d.y}`;
				r.has(e) && n.push(w("map-target-stairs", {
					x: d.x,
					y: d.y,
					level: d.level
				}, s, ["target"])), t.has(e) && n.push(w("map-target-portal", {
					x: d.x,
					y: d.y,
					level: d.level
				}, s, ["target"]));
			}
		});
	}
	let te = T.gates;
	if (te !== void 0 && !Array.isArray(te)) n.push(w("map-gates-list"));
	else if (te !== void 0) {
		let t = /* @__PURE__ */ new Set();
		for (let e of [...Array.isArray(D) ? D : [], ...Array.isArray(N) ? N : []]) L(e) && R(e.x) && R(e.y) && R(e.level) && t.add(`${e.level},${e.x},${e.y}`);
		let r = [];
		te.forEach((i, a) => {
			if (B(n)) return;
			let o = ["gate", a];
			if (!H(i, [o], n, ["to", "rooms"])) return;
			let c = i;
			u && U(i, [o], g, x, S, n) && h && s.get(I(e, i.level, 1, i.x, i.y))?.gate !== !0 && n.push(w("map-gate-no-tile", {
				x: i.x,
				y: i.y,
				level: i.level
			}, o));
			let l = c.to, d = 0;
			!Array.isArray(l) || l.length === 0 ? n.push(w("map-gate-to-list", void 0, o)) : (d = l.length, l.forEach((r, i) => {
				let a = [o, ["gate-target", i]];
				if (H(r, a, n)) {
					if (u && U(r, a, g, x, S, n) && h) {
						let t = {
							x: r.x,
							y: r.y,
							level: r.level
						}, i = s.get(I(e, r.level, 0, r.x, r.y)), o = s.get(I(e, r.level, 1, r.x, r.y));
						i === void 0 ? n.push(w("map-no-floor", t, ...a)) : i.blocks ? n.push(w("map-floor-blocked", t, ...a)) : o !== void 0 && o.blocks && n.push(w("map-on-solid", t, ...a));
					}
					t.has(`${r.level},${r.x},${r.y}`) && n.push(w("map-gate-jump", {
						x: r.x,
						y: r.y,
						level: r.level
					}, ...a));
				}
			}));
			let f = c.rooms;
			if (f === void 0) return;
			if (!Array.isArray(f)) {
				n.push(w("map-gate-rooms-list", void 0, o));
				return;
			}
			d > 0 && f.length !== d && n.push(w("map-gate-rooms-count", {
				places: d,
				rooms: f.length
			}, o));
			let p = -1, m = -1;
			f.forEach((e, t) => {
				let i = [o, ["gate-room", t]];
				if (!L(e)) {
					n.push(w("not-object", void 0, ...i));
					return;
				}
				V(e, [
					"x0",
					"y0",
					"x1",
					"y1",
					"level"
				], i, n);
				let { x0: s, y0: c, x1: d, y1: f, level: h } = e;
				if (!R(s) || !R(c) || !R(d) || !R(f) || !R(h)) {
					n.push(w("map-box-whole", void 0, ...i));
					return;
				}
				if (s > d || c > f) {
					n.push(w("map-box-order", void 0, ...i));
					return;
				}
				if (u && (h < 0 || h >= S || s < 0 || c < 0 || d >= g || f >= x)) {
					n.push(w("map-box-outside", void 0, ...i));
					return;
				}
				let _ = Array.isArray(l) ? l[t] : void 0;
				L(_) && R(_.x) && R(_.y) && R(_.level) && (_.level !== h || _.x < s || _.x > d || _.y < c || _.y > f) && n.push(w("map-gate-outside-room", void 0, o, ["gate-target", t])), p === -1 ? (p = d - s, m = f - c) : (d - s !== p || f - c !== m) && n.push(w("map-gate-room-size", void 0, ...i));
				let v = r.find((e) => e.level === h && s <= e.x1 && e.x0 <= d && c <= e.y1 && e.y0 <= f);
				v !== void 0 && n.push(w("map-gate-room-overlap", {
					gate: v.gate,
					room: v.room
				}, ...i)), r.push({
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
	let P = T.spawns;
	if (P !== void 0 && !Array.isArray(P)) n.push(w("map-spawns-list"));
	else if (P !== void 0) {
		let { taken: t, zones: i, npcTilesOf: a, spawnTiles: c } = Ae(e);
		P.forEach((l, d) => {
			if (B(n)) return;
			let f = ["spawn", d];
			if (!L(l)) {
				n.push(w("not-object", void 0, f));
				return;
			}
			V(l, [
				"kind",
				"x",
				"y",
				"level",
				"facing",
				"count",
				"baseMs"
			], [f], n);
			let p = l.kind;
			z(p) ? r !== void 0 && !r.includes(p) && n.push(w("map-spawn-kind-unknown", { kind: p }, f)) : n.push(w("map-kind-name", void 0, f));
			let m = l.count, T = m === void 0 || R(m) && m >= 1 && m <= 25;
			T || n.push(w("map-spawn-count", { max: 25 }, f));
			let E = l.baseMs;
			E !== void 0 && !(R(E) && E >= 3e4 && E <= 36e5) && n.push(w("map-spawn-base-ms", {
				min: _,
				max: v
			}, f)), z(p) && o !== void 0 && !o.includes(p) && (T && m !== void 0 && m > 1 && n.push(w("map-spawn-count-no-timer", { kind: p }, f)), E !== void 0 && n.push(w("map-spawn-base-no-timer", { kind: p }, f)));
			let D = l.facing;
			D !== void 0 && !(R(D) && D >= 0 && D <= 3) && n.push(w("map-facing", void 0, f));
			let O = l.x, k = l.y, A = l.level;
			if (!R(O) || !R(k) || !R(A)) {
				n.push(w("map-point-whole", void 0, f));
				return;
			}
			let j = `${A},${O},${k}`, M = c.get(j);
			if (M !== void 0 && M !== d && n.push(w("map-spawn-same-tile", { first: M }, f)), !u || !U({
				x: O,
				y: k,
				level: A
			}, [f], g, x, S, n)) return;
			let N = {
				x: O,
				y: k,
				level: A
			};
			if (h) {
				let t = e, r = s.get(I(t, A, 0, O, k)), i = s.get(I(t, A, 1, O, k));
				r === void 0 ? n.push(w("map-no-floor", N, f)) : r.blocks ? n.push(w("map-floor-blocked", N, f)) : i !== void 0 && i.blocks ? n.push(w("map-on-solid", N, f)) : C(i) && n.push(w("map-on-fire", N, f));
			}
			let ee = t.get(j);
			ee !== void 0 && n.push(w(ee, N, f));
			let te = i.findIndex((e) => O >= e.area.x0 && O <= e.area.x1 && k >= e.area.y0 && k <= e.area.y1);
			if (te >= 0 && n.push(w("map-spawn-zone", {
				...N,
				zone: te
			}, f)), T && m !== void 0 && m > 1) {
				let r = 1;
				for (let n of y.slice(1, b(m))) {
					let o = O + n.dx, l = k + n.dy;
					je(e, s, h, g, x, {
						taken: t,
						zones: i,
						npcTilesOf: a,
						spawnTiles: c
					}, A, o, l) || (r += 1);
				}
				r < m && n.push(w("map-spawn-squares", {
					...N,
					count: m,
					free: r
				}, f));
			}
		});
	}
	let ne = T.npcs;
	if (ne !== void 0 && !Array.isArray(ne)) n.push(w("map-npcs-list"));
	else if (ne !== void 0) {
		let t = /* @__PURE__ */ new Map(), r = (e, n) => {
			L(e) && R(e.x) && R(e.y) && R(e.level) && t.set(`${e.level},${e.x},${e.y}`, n);
		};
		r(E, "map-on-start");
		for (let e of Array.isArray(N) ? N : []) r(e, "map-on-portal");
		for (let e of Array.isArray(D) ? D : []) r(e, "map-on-stairs");
		for (let e of Array.isArray(P) ? P : []) r(e, "map-on-spawn");
		for (let e of Array.isArray(k) ? k : []) r(e, "map-on-arrival");
		let a = 0;
		for (let e of Array.isArray(P) ? P : []) {
			let t = L(e) ? e.count : void 0;
			a += R(t) && t >= 1 && t <= 25 ? t : 1;
		}
		a > 481 && ne.some((e) => L(e) && R(e.id) && e.id >= 500) && n.push(w("map-monsters-meet-npcs", {
			count: a,
			max: 481
		}));
		let o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
		ne.forEach((e, t) => {
			if (L(e) && R(e.x) && R(e.y) && R(e.level)) {
				let n = `${e.level},${e.x},${e.y}`;
				o.has(n) || o.set(n, t);
			}
			L(e) && R(e.id) && !c.has(e.id) && c.set(e.id, t);
		}), ne.forEach((r, a) => {
			if (B(n)) return;
			let l = ["npc-marker", a];
			if (!L(r)) {
				n.push(w("not-object", void 0, l));
				return;
			}
			V(r, ce, [l], n);
			let d = r.id;
			!R(d) || !(d >= 4 && d <= 18 || d >= 500 && d <= 999) ? n.push(w("map-npc-id", void 0, l)) : c.get(d) !== a && n.push(w("map-npc-id-twice", { other: c.get(d) }, l));
			let f = r.kind;
			z(f) ? i !== void 0 && f !== "trainer" && !i.includes(f) && n.push(w("map-npc-kind-unknown", { kind: f }, l)) : n.push(w("map-kind-name", void 0, l));
			let p = r.facing;
			p !== void 0 && !(R(p) && p >= 0 && p <= 3) && n.push(w("map-facing", void 0, l));
			let m = r.x, _ = r.y, v = r.level;
			if (!R(m) || !R(_) || !R(v)) {
				n.push(w("map-point-whole", void 0, l));
				return;
			}
			let y = r.push;
			if (y !== void 0) {
				if (f === "trainer") n.push(w("map-npc-trainer-push", void 0, l));
				else if (!L(y)) n.push(w("map-npc-push-object", void 0, l));
				else {
					V(y, [
						"x0",
						"y0",
						"x1",
						"y1"
					], [l, ["npc-push"]], n);
					let { x0: e, y0: t, x1: r, y1: i } = y;
					!R(e) || !R(t) || !R(r) || !R(i) ? n.push(w("map-npc-push-whole", void 0, l)) : e > r || t > i ? n.push(w("map-npc-push-order", void 0, l)) : u && (e < 0 || t < 0 || r >= g || i >= x) ? n.push(w("map-npc-push-outside", void 0, l)) : (m < e || m > r || _ < t || _ > i) && n.push(w("map-npc-push-tile", void 0, l));
				}
			}
			let b = `${v},${m},${_}`, T = o.get(b);
			if (T !== void 0 && T !== a && n.push(w("map-npc-same-tile", { first: T }, l)), !u || !U({
				x: m,
				y: _,
				level: v
			}, [l], g, x, S, n)) return;
			let E = {
				x: m,
				y: _,
				level: v
			};
			if (h) {
				let t = e, r = s.get(I(t, v, 0, m, _)), i = s.get(I(t, v, 1, m, _));
				r === void 0 ? n.push(w("map-no-floor", E, l)) : r.blocks ? n.push(w("map-floor-blocked", E, l)) : i !== void 0 && i.blocks ? n.push(w("map-on-solid", E, l)) : C(i) && n.push(w("map-on-fire", E, l));
			}
			let D = t.get(b);
			D !== void 0 && n.push(w(D, E, l));
		});
	}
	let F = T.dungeons === void 0 ? [] : Le(T.dungeons, e, s, {
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: x,
		levelCount: S
	}, n), ie = T.things;
	if (ie !== void 0 && !Array.isArray(ie)) {
		n.push(w("map-things-list"));
		return;
	}
	let ae = /* @__PURE__ */ new Set();
	for (let e of [...Array.isArray(D) ? D : [], ...Array.isArray(N) ? N : []]) L(e) && R(e.x) && R(e.y) && R(e.level) && ae.add(`${e.level},${e.x},${e.y}`);
	let oe = [];
	if ((Array.isArray(j) ? j : []).forEach((e, t) => {
		let n = L(e) ? e.area : void 0;
		L(n) && R(n.x0) && R(n.y0) && R(n.x1) && R(n.y1) && oe.push({
			index: t,
			x0: n.x0,
			y0: n.y0,
			x1: n.x1,
			y1: n.y1
		});
	}), Pe(ie ?? [], {
		map: e,
		known: s,
		items: a,
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: x,
		levelCount: S,
		jumps: ae,
		areas: oe
	}, n), F.length > 0 && n.length === 0) {
		let r = ue(e, t);
		for (let e of F) Re(r, e) || n.push(e.problem);
	}
}
var Ne = {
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
function Pe(e, t, n) {
	let { map: r, known: i } = t, a = (e, t, n) => `${e},${t},${n}`, o = /* @__PURE__ */ new Map(), s;
	e.forEach((e, c) => {
		if (B(n)) return;
		let l = ["thing-marker", c];
		if (!H(e, [l], n, se.filter((e) => e !== "x" && e !== "y" && e !== "level"))) return;
		if (s !== void 0) {
			let t = e.level - s.point.level || e.y - s.point.y || e.x - s.point.x;
			t === 0 ? n.push(w("map-thing-same-tile", { first: s.index }, l)) : t < 0 && n.push(w("map-thing-order", void 0, l));
		}
		s = {
			point: e,
			index: c
		};
		let u = e, d = u.movable, f = u.openable, p = u.shutterable, m = u.lit, h = u.loot, g = u.quest, _ = u.lock;
		if (d !== void 0 && typeof d != "boolean" && n.push(w("map-thing-movable", void 0, l)), f !== void 0 && f !== !1 && n.push(w("map-false-when-present", { field: "openable" }, l)), p !== void 0 && p !== !1 && n.push(w("map-false-when-present", { field: "shutterable" }, l)), m !== void 0 && m !== !1 && n.push(w("map-false-when-present", { field: "lit" }, l)), d === void 0 && f === void 0 && p === void 0 && m === void 0 && h === void 0 && _ === void 0 && n.push(w("map-thing-changes-nothing", void 0, l)), g !== void 0 && !me(g) && n.push(w("map-slug-quoted", { field: "quest" }, l)), _ !== void 0 && !me(_) && n.push(w("map-slug-quoted", { field: "lock" }, l)), h !== void 0 && Fe(h, [l], t.items, n), !t.sizeOk || !U(e, [l], t.widthTiles, t.heightTiles, t.levelCount, n) || !t.structureOk) return;
		let v = {
			x: e.x,
			y: e.y,
			level: e.level
		}, y = i.get(I(r, e.level, 1, e.x, e.y));
		if (y === void 0) {
			n.push(w("map-thing-no-tile", v, l));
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
		if (d === !0 && (y.opens !== void 0 || y.gate === !0 || y.depot === !0 || y.herb !== void 0 || y.node !== void 0 || y.quest === !0) ? n.push(w("map-thing-movable-roles", v, l)) : d === !0 && y.stall === !0 ? n.push(w("map-thing-movable-stall", v, l)) : d === !0 && y.mailbox === !0 ? n.push(w("map-thing-movable-mailbox", v, l)) : d === !0 && y.torch !== void 0 ? n.push(w("map-thing-movable-torch", v, l)) : d === !0 && t.jumps.has(b) ? n.push(w("map-thing-movable-jump", v, l)) : typeof d == "boolean" && d === x && n.push(w("map-thing-movable-own", v, l)), f === !1 && y.opens === void 0 && n.push(w("map-thing-openable", v, l)), _ !== void 0 && y.opens !== "door" && n.push(w("map-thing-lock", v, l)), p === !1 && (y.opens !== "window" || y.shutImage === void 0) && n.push(w("map-thing-shutterable", v, l)), m === !1 && y.torch === void 0 && n.push(w("map-thing-lit", v, l)), g !== void 0 && (y.quest !== !0 || h === void 0) && n.push(w("map-thing-quest", v, l)), h !== void 0) {
			if (y.container !== !0) n.push(w("map-thing-loot-container", v, l));
			else {
				(typeof d == "boolean" ? d : x) && n.push(w("map-thing-loot-movable", v, l));
				let r = t.areas.find((t) => e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1);
				r !== void 0 && n.push(w("map-thing-loot-house", {
					...v,
					house: r.index
				}, l));
			}
		}
	});
	let c = (e, t) => {
		let n = e?.movable;
		return typeof n == "boolean" ? n : t.movable === !0;
	};
	for (let { index: e, point: t, record: s, type: l } of o.values()) {
		if (l.joined === void 0 || B(n)) continue;
		let [u, d, f] = Ne[l.joined], p = i.get(I(r, t.level, 1, t.x + u, t.y + d));
		if (p?.joined !== f) continue;
		let m = o.get(a(t.level, t.x + u, t.y + d));
		m !== void 0 && m.index < e || c(s, l) !== c(m?.record, p) && n.push(w("map-thing-joined-movable", {
			x: t.x,
			y: t.y,
			level: t.level,
			otherX: t.x + u,
			otherY: t.y + d
		}, ["thing-marker", e]));
	}
	let l = new Set([...i.values()].filter((e) => e.quest === !0).map((e) => e.id));
	t.structureOk && l.size !== 0 && r.levels.forEach((e, t) => {
		e.layers[1].forEach((e, i) => {
			for (let s = 0; e !== null && s < e.length && !B(n); s += 1) {
				if (!l.has(e[s] ?? 0)) continue;
				let c = i % r.widthChunks * 16 + s % 16, u = Math.floor(i / r.widthChunks) * 16 + Math.floor(s / 16);
				o.get(a(t, c, u))?.record.loot === void 0 && n.push(w("map-quest-chest-no-loot", {
					x: c,
					y: u,
					level: t
				}));
			}
		});
	});
}
function Fe(e, t, n, r) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 25) {
		r.push(w("map-loot-list", { max: 25 }, ...t));
		return;
	}
	let i = n?.find((e) => e.id === p)?.slots;
	i !== void 0 && e.length > i && r.push(w("map-loot-chest-slots", {
		count: e.length,
		slots: i
	}, ...t)), e.forEach((e, i) => {
		let a = [...t, ["loot-stack", i]];
		if (!L(e)) {
			r.push(w("map-loot-stack-object", void 0, ...a));
			return;
		}
		V(e, ["item", "count"], a, r);
		let o = e.item, s = n?.find((e) => e.id === o);
		z(o) ? n !== void 0 && s === void 0 && r.push(w("map-loot-item-unknown", { item: o }, ...a)) : r.push(w("map-loot-item", void 0, ...a));
		let c = s?.stackLimit ?? 999, l = e.count;
		(!R(l) || l < 1 || l > c) && r.push(w("map-loot-count", { max: c }, ...a));
	});
}
function Ie(e) {
	return L(e) && R(e.x) && R(e.y) && R(e.level) ? {
		x: e.x,
		y: e.y,
		level: e.level
	} : void 0;
}
function Le(e, t, n, r, i) {
	if (!Array.isArray(e)) return i.push(w("map-dungeons-list")), [];
	let { sizeOk: a, structureOk: o, widthTiles: s, heightTiles: c, levelCount: l } = r, u = t, d = t.markers, f = (e) => Array.isArray(e) ? e : [], p = f(d.gates), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = [], v = (e) => `${e.level},${e.x},${e.y}`, y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
	for (let [e, t] of [[f(d.stairs), y], [f(d.portals), b]]) for (let n of e) {
		let e = Ie(n);
		e !== void 0 && t.add(v(e));
	}
	let S = new Set(b);
	for (let e of f(d.things)) {
		let t = Ie(e);
		t !== void 0 && L(e) && e.openable === !1 && S.add(v(t));
	}
	let C = (e) => h.find((t) => F(t.box, e.x, e.y, e.level)), T = (e, t) => {
		let r = {
			x: e.x,
			y: e.y,
			level: e.level
		}, a = n.get(I(u, e.level, 0, e.x, e.y)), o = n.get(I(u, e.level, 1, e.x, e.y));
		a === void 0 ? i.push(w("map-no-floor", r, ...t)) : a.blocks ? i.push(w("map-floor-blocked", r, ...t)) : o !== void 0 && o.blocks ? i.push(w("map-on-solid", r, ...t)) : (y.has(v(e)) || b.has(v(e))) && i.push(w("map-on-stairs-or-portal", r, ...t));
	}, E = (e, t) => a && U(e, t, s, c, l, i), D = e;
	D.forEach((e, t) => {
		let n = [];
		if (g.push(n), B(i)) return;
		let r = ["dungeon", t];
		if (!L(e)) {
			i.push(w("not-object", void 0, r));
			return;
		}
		V(e, [
			"id",
			"name",
			"level",
			"sections",
			"main",
			"exit",
			"exitTo"
		], [r], i);
		let u = e.id;
		me(u) ? m.has(u) ? i.push(w("map-dungeon-id-twice", { other: m.get(u) }, r)) : m.set(u, t) : i.push(w("map-slug", { field: "id" }, r));
		let d = e.name;
		(typeof d != "string" || d.length < 2 || d.length > 32) && i.push(w("map-dungeon-name", {
			min: 2,
			max: 32
		}, r));
		let v = e.level;
		(!R(v) || v < 1 || v > 100) && i.push(w("map-dungeon-level", { max: 100 }, r));
		let y = e.sections;
		if (!Array.isArray(y) || y.length === 0) {
			i.push(w("map-dungeon-sections", void 0, r));
			return;
		}
		y.forEach((e, u) => {
			let d = {};
			n.push(d);
			let m = [r, ["dungeon-section", u]];
			if (!L(e)) {
				i.push(w("not-object", void 0, ...m));
				return;
			}
			V(e, [
				"box",
				"start",
				"gateIn",
				"note"
			], m, i);
			let g = e.note;
			g !== void 0 && (typeof g != "string" || g.length < 1 || g.length > 60) && i.push(w("map-dungeon-note", { max: 60 }, ...m));
			let _ = [...m, ["dungeon-box"]], v = e.box;
			if (L(v) && V(v, [
				"x0",
				"y0",
				"x1",
				"y1",
				"level"
			], _, i), !L(v) || !R(v.x0) || !R(v.y0) || !R(v.x1) || !R(v.y1) || !R(v.level)) i.push(w("map-box-whole", void 0, ..._));
			else if (v.x0 > v.x1 || v.y0 > v.y1) i.push(w("map-box-order", void 0, ..._));
			else if (a && (v.level < 0 || v.level >= l || v.x0 < 0 || v.y0 < 0 || v.x1 >= s || v.y1 >= c)) i.push(w("map-box-outside", void 0, ..._));
			else {
				let e = {
					x0: v.x0,
					y0: v.y0,
					x1: v.x1,
					y1: v.y1,
					level: v.level
				}, n = h.find((t) => t.box.level === e.level && e.x0 <= t.box.x1 && t.box.x0 <= e.x1 && e.y0 <= t.box.y1 && t.box.y0 <= e.y1);
				n !== void 0 && i.push(w("map-dungeon-box-overlap", {
					section: n.section,
					dungeon: n.dungeon
				}, ..._)), h.push({
					dungeon: t,
					section: u,
					box: e
				}), d.box = e;
			}
			let y = [...m, ["dungeon-start"]], b = e.start;
			if (H(b, y, i)) {
				let e = E(b, y);
				d.box !== void 0 && !F(d.box, b.x, b.y, b.level) ? i.push(w("map-dungeon-start-outside", void 0, ...y)) : e && d.box !== void 0 && (d.start = b), e && o && T(b, y);
			}
			let x = e.gateIn, S = [...m, ["dungeon-gate-in"]];
			if (x !== void 0 && H(x, S, i)) {
				let e = {
					x: x.x,
					y: x.y,
					level: x.level
				}, t = p.find((e) => L(e) && e.x === x.x && e.y === x.y && e.level === x.level);
				if (!L(t)) i.push(w("map-dungeon-gate-in-no-gate", e, ...S));
				else {
					d.gateIn = x;
					let n = f(t.to);
					d.start !== void 0 && !(n.length === 1 && Ie(n[0]) !== void 0 && ze(Ie(n[0]), d.start)) && i.push(w("map-dungeon-gate-in-leads", e, ...S));
				}
			}
		});
		let b = n.flatMap((e) => e.box === void 0 ? [] : [e.box]);
		for (let e = 1; e < n.length; e += 1) {
			let t = n[e - 1]?.start, i = n[e]?.start;
			t !== void 0 && i !== void 0 && _.push({
				problem: w("map-dungeon-unreachable", {
					x: i.x,
					y: i.y,
					level: i.level,
					from: e - 1
				}, r, ["dungeon-section", e]),
				closed: S,
				from: t,
				to: i,
				boxes: b
			});
		}
	}), D.forEach((e, t) => {
		let r = g[t] ?? [];
		if (!L(e) || B(i)) return;
		let a = ["dungeon", t], s = r[r.length - 1]?.box, c = e.main, l = [a, ["dungeon-main"]];
		H(c, l, i) && E(c, l) && s !== void 0 && (F(s, c.x, c.y, c.level) ? o && n.get(I(u, c.level, 1, c.x, c.y))?.quest !== !0 && i.push(w("map-dungeon-main-chest", {
			x: c.x,
			y: c.y,
			level: c.level
		}, ...l)) : i.push(w("map-dungeon-not-in-last-box", void 0, ...l)));
		let d = e.exit, f = [a, ["dungeon-exit"]];
		d !== void 0 && H(d, f, i) && E(d, f) && s !== void 0 && (F(s, d.x, d.y, d.level) ? o && T(d, f) : i.push(w("map-dungeon-not-in-last-box", void 0, ...f)));
		let p = e.exitTo, m = [a, ["dungeon-exit-to"]];
		if (H(p, m, i) && E(p, m)) {
			o && T(p, m);
			let e = C(p);
			e !== void 0 && i.push(w("map-dungeon-exit-to-in-box", {
				x: p.x,
				y: p.y,
				level: p.level,
				section: e.section,
				dungeon: e.dungeon
			}, ...m));
		}
	}), f(d.spawns).forEach((e, t) => {
		let n = Ie(e), r = L(e) ? e.count : void 0;
		if (!(n === void 0 || C(n) !== void 0 || !R(r) || r < 2 || r > 25)) for (let e of x(n, r)) {
			let r = C({
				x: e.x,
				y: e.y,
				level: n.level
			});
			if (r !== void 0) {
				i.push(w("map-dungeon-spawn-reach", {
					x: n.x,
					y: n.y,
					level: n.level,
					section: r.section,
					dungeon: r.dungeon
				}, ["spawn", t]));
				return;
			}
		}
	}), f(d.things).forEach((e, t) => {
		let r = Ie(e), a = r === void 0 ? void 0 : C(r);
		if (r === void 0 || a === void 0 || !L(e) || e.loot === void 0 || !o) return;
		let s = n.get(I(u, r.level, 1, r.x, r.y));
		s !== void 0 && s.quest !== !0 && i.push(w("map-dungeon-thing-loot", {
			x: r.x,
			y: r.y,
			level: r.level,
			section: a.section,
			dungeon: a.dungeon
		}, ["thing-marker", t]));
	});
	let O = (e, t, n) => {
		let r = Ie(e), a = r === void 0 ? void 0 : C(r);
		if (r === void 0 || a === void 0) return;
		let o = g[a.dungeon]?.[a.section]?.gateIn;
		n !== void 0 && o !== void 0 && ze(n, o) || i.push(w("map-dungeon-landing", {
			x: r.x,
			y: r.y,
			level: r.level,
			section: a.section,
			dungeon: a.dungeon
		}, ...t));
	};
	return f(d.stairs).forEach((e, t) => O(L(e) ? e.to : void 0, [["stairs", t], ["target"]])), f(d.portals).forEach((e, n) => {
		L(e) && e.toMap === t.name && O(e.to, [["portal", n], ["target"]]);
	}), p.forEach((e, t) => {
		let n = Ie(e);
		f(L(e) ? e.to : void 0).forEach((e, r) => O(e, [["gate", t], ["gate-target", r]], n));
	}), _;
}
function Re(e, t) {
	let n = (e) => t.boxes.some((t) => F(t, e.x, e.y, e.level)), r = (t) => (t.level * e.heightTiles + t.y) * e.widthTiles + t.x, i = /* @__PURE__ */ new Set([r(t.from)]), a = [t.from];
	for (let o = 0; o < a.length; o += 1) {
		let s = a[o];
		if (ze(s, t.to)) return !0;
		for (let [o, c] of [
			[0, -1],
			[1, 0],
			[0, 1],
			[-1, 0]
		]) {
			let l = s.x + o, u = s.y + c;
			if (t.closed.has(`${s.level},${l},${u}`)) continue;
			let d = (e.gates ?? []).find((e) => e.level === s.level && e.x === l && e.y === u), f = le(e, s.level, l, u), p = pe(e, s.level, l, u), m = d === void 0 ? f === 0 || f === 2 || f === 13 ? p?.to ?? {
				x: l,
				y: u,
				level: s.level
			} : void 0 : d.to[0];
			m !== void 0 && n(m) && !i.has(r(m)) && (i.add(r(m)), a.push(m));
		}
	}
	return !1;
}
function ze(e, t) {
	return e.x === t.x && e.y === t.y && e.level === t.level;
}
l.indexOf("amulet");
// ../../packages/shared/src/boss.ts
function Be(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ve(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function He(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(w("key-unknown", { key: i }, ...n));
}
function Ue(e, t, n, r, i, a) {
	let o = e[t];
	(!Ve(o) || o < n || o > r) && a.push(w("whole-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function We(e, t, n) {
	if (!Be(e)) {
		n.push(w("object-required", void 0, ...t));
		return;
	}
	He(e, [
		"rangeTiles",
		"recoveryMs",
		"attacks"
	], t, n), Ue(e, "rangeTiles", 1, 30, t, n), Ue(e, "recoveryMs", 0, 6e5, t, n);
	let r = e.attacks;
	if (!Array.isArray(r) || r.length !== 1) {
		n.push(w("boss-attacks", { field: "attacks" }, ...t));
		return;
	}
	let i = [...t, ["boss-attack", 0]], a = r[0];
	if (!Be(a)) {
		n.push(w("object-required", void 0, ...i));
		return;
	}
	He(a, [
		"id",
		"shape",
		"length",
		"width",
		"delayMs",
		"damage"
	], i, n);
	let o = a.id;
	typeof o == "string" && /^[a-z0-9-]+$/.test(o) || n.push(w("id-format", void 0, ...i)), a.shape !== "line" && n.push(w("boss-shape", { field: "shape" }, ...i)), Ue(a, "length", 1, 30, i, n);
	let s = a.width;
	(!Ve(s) || s < 1 || s > 15 || s % 2 == 0) && n.push(w("boss-width", { field: "width" }, ...i)), Ue(a, "delayMs", 200, 6e4, i, n), Ue(a, "damage", 1, 1e5, i, n);
}
// ../../packages/shared/src/step-time.ts
var Ge = 1e3;
// ../../packages/shared/src/monsters.ts
function Ke(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function qe(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Je(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(w("key-unknown", { key: i }, ...n));
}
function W(e, t, n, r, i, a) {
	let o = e[t];
	(!qe(o) || o < n || o > r) && a.push(w("whole-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function Ye(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = [n, ["monster-loot-line", i]];
		if (!Ke(e)) {
			r.push(w("is-not-object", void 0, ...a));
			return;
		}
		Je(e, [
			"item",
			"chance",
			"count",
			"countMax"
		], a, r);
		let o = e.item;
		if (typeof o != "string" || o === "" ? r.push(w("string-required", { field: "item" }, ...a)) : t !== void 0 && !t.items.some((e) => e.id === o) && r.push(w("monster-item-unknown", { item: o }, ...a)), W(e, "chance", 1, 100, a, r), W(e, "count", 1, 999, a, r), e.countMax !== void 0) {
			let t = e.count;
			W(e, "countMax", qe(t) && t >= 1 ? t : 1, 999, a, r);
		}
	}) : r.push(w("list-required", { field: "loot" }, n));
}
function Xe(e) {
	let t = e.loot, n = [];
	if (Array.isArray(t)) for (let e of t) Ke(e) && typeof e.item == "string" && n.push(e.item);
	return n;
}
function Ze(e, t, n, r, i) {
	let a = e.rare;
	if (!Ke(a)) {
		i.push(w("monster-rare-object", { field: "rare" }, r));
		return;
	}
	let o = [r, ["monster-rare"]];
	Je(a, ["item"], o, i);
	let s = a.item;
	if (typeof s != "string" || s === "") i.push(w("string-required", { field: "item" }, ...o));
	else {
		n !== void 0 && !n.items.some((e) => e.id === s) && i.push(w("monster-item-unknown", { item: s }, ...o)), Xe(e).includes(s) || i.push(w("monster-rare-not-loot", { item: s }, ...o));
		for (let n of t) Ke(n) && n !== e && Xe(n).includes(s) && i.push(w("monster-rare-other-loot", {
			item: s,
			monster: String(n.id)
		}, ...o));
	}
	let c = e.respawnMs, l = e.respawnMaxMs;
	(!qe(c) || !qe(l) || l <= c) && i.push(w("monster-rare-respawn", void 0, r));
}
function Qe(e, t) {
	let n = [];
	if (!Ke(e)) return [w("monsters-file-not-object")];
	Je(e, ["format", "monsters"], [["monsters-file"]], n), e.format !== 1 && n.push(w("monsters-format"));
	let r = e.monsters;
	if (!Array.isArray(r)) return n.push(w("monsters-list")), n;
	let i = /* @__PURE__ */ new Set();
	return r.forEach((e, a) => {
		if (!Ke(e)) {
			n.push(w("monster-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["monster", o] : ["monster-entry", a];
		"speedTilesPerSecond" in e && n.push(w("monster-speed-old", void 0, s)), Je(Object.fromEntries(Object.entries(e).filter(([e]) => e !== "speedTilesPerSecond")), /* @__PURE__ */ "id.name.health.speed.body.damage.attackIntervalMs.passive.flees.leashTiles.respawnMs.respawnMaxMs.experience.loot.rare.boss.hide.nameColour.critChance.noticeTiles.single.poison.homeWait.pushesParcels.switchesTarget.still.slots.wears".split("."), [s], n), typeof o != "string" || !/^[a-z0-9-]+$/.test(o) ? n.push(w("id-format", void 0, s)) : i.has(o) ? n.push(w("id-repeated", void 0, s)) : i.add(o), (typeof e.name != "string" || e.name === "") && n.push(w("name-required", void 0, s)), W(e, "health", 1, 1e5, [s], n), W(e, "speed", 1, Ge, [s], n);
		let c = e.body;
		(!qe(c) || c < 2 || c > 256 || c % 2 != 0) && n.push(w("monster-body", {
			field: "body",
			min: 2,
			max: 256
		}, s));
		let l = e.damage;
		if (!Ke(l)) n.push(w("monster-damage-object", { field: "damage" }, s));
		else {
			let e = [s, ["monster-damage"]];
			Je(l, ["min", "max"], e, n), W(l, "min", 0, 1e5, e, n), W(l, "max", 0, 1e5, e, n), qe(l.min) && qe(l.max) && l.min > l.max && n.push(w("monster-damage-order", void 0, s));
		}
		if (W(e, "attackIntervalMs", 50, 6e5, [s], n), e.passive !== void 0 && e.passive !== !0 && n.push(w("true-when-written", { field: "passive" }, s)), e.flees !== void 0 && e.flees !== "always" && e.flees !== "hurt" && n.push(w("monster-flees", { field: "flees" }, s)), W(e, "leashTiles", 1, 100, [s], n), W(e, "respawnMs", 0, 864e5, [s], n), e.respawnMaxMs !== void 0) {
			let t = e.respawnMs;
			W(e, "respawnMaxMs", qe(t) && t >= 0 ? t : 0, 864e5, [s], n);
		}
		if (W(e, "experience", 0, 1e6, [s], n), e.critChance !== void 0 && W(e, "critChance", 0, 100, [s], n), e.single !== void 0 && e.single !== !0 && n.push(w("true-when-written", { field: "single" }, s)), e.switchesTarget !== void 0 && e.switchesTarget !== !0 && n.push(w("true-when-written", { field: "switchesTarget" }, s)), e.still !== void 0 && e.still !== !0 && n.push(w("true-when-written", { field: "still" }, s)), e.slots !== void 0 && (e.slots === 0 ? (Array.isArray(e.loot) && e.loot.length > 0 || e.rare !== void 0) && n.push(w("monster-slots-no-drop", void 0, s)) : n.push(w("monster-slots-zero", { field: "slots" }, s))), e.pushesParcels !== void 0 && typeof e.pushesParcels != "boolean" && n.push(w("monster-pushes-parcels", { field: "pushesParcels" }, s)), e.homeWait !== void 0) {
			if (e.homeWait !== !0) n.push(w("true-when-written", { field: "homeWait" }, s));
			else for (let t of [
				"rare",
				"boss",
				"single",
				"respawnMaxMs",
				"still"
			]) e[t] !== void 0 && n.push(w("monster-home-wait-with", {
				field: "homeWait",
				other: t
			}, s));
		}
		if (e.noticeTiles !== void 0 && W(e, "noticeTiles", 1, 7, [s], n), e.poison !== void 0) {
			let t = e.poison;
			if (!Ke(t)) n.push(w("monster-poison-object", { field: "poison" }, s));
			else {
				let e = [s, ["monster-poison"]];
				Je(t, ["ms", "chance"], e, n);
				let r = t.ms;
				(!qe(r) || r < 1e3 || r > 6e5 || r % 1e3 != 0) && n.push(w("ms-whole-seconds", {
					field: "ms",
					min: 1e3,
					max: 6e5
				}, ...e));
			}
		}
		e.loot !== void 0 && Ye(e.loot, t, s, n), e.rare !== void 0 && Ze(e, r, t, s, n), t !== void 0 && et(e, t, s, n), e.hide !== void 0 && tt(e.hide, t, [s, ["monster-hide"]], n), e.nameColour !== void 0 && e.nameColour !== "red" && e.nameColour !== "gold" && e.nameColour !== "amber" && n.push(w("monster-name-colour", { field: "nameColour" }, s)), e.wears !== void 0 && $e(e, r, s, n), e.boss !== void 0 && We(e.boss, [s, ["monster-boss"]], n);
	}), n;
}
function $e(e, t, n, r) {
	let i = e.wears;
	if (typeof i != "string" || i === "") {
		r.push(w("string-required", { field: "wears" }, n));
		return;
	}
	if (i === e.id) {
		r.push(w("monster-wears-self", { field: "wears" }, n));
		return;
	}
	let a = t.find((e) => Ke(e) && e.id === i);
	Ke(a) ? a.wears !== void 0 && r.push(w("monster-wears-chain", {
		field: "wears",
		monster: i
	}, n)) : r.push(w("monster-wears-unknown", {
		field: "wears",
		monster: i
	}, n));
}
function et(e, t, n, r) {
	let i = e.loot;
	if (!Array.isArray(i) || e.slots === 0) return;
	let a = (t.items.find((t) => t.id === `${String(e.id)}-corpse`) ?? t.items.find((e) => e.id === "chest"))?.slots;
	a !== void 0 && i.length > a && r.push(w("monster-loot-fit", {
		count: i.length,
		size: a
	}, n));
}
function tt(e, t, n, r) {
	if (!Ke(e)) {
		r.push(w("monster-hide-object", void 0, ...n));
		return;
	}
	Je(e, ["item", "count"], n, r);
	let i = e.item;
	(typeof i != "string" || t !== void 0 && !t.items.some((e) => e.id === i)) && r.push(w("monster-hide-item", { field: "item" }, ...n)), W(e, "count", 1, 3, n, r);
}
// ../../packages/shared/src/house-floors.ts
var nt = {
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
[...re.map((e) => nt[e])];
// ../../packages/shared/src/quest.ts
var rt = ["village", "guard"], it = -100;
function at(e, t) {
	return (e.stories ?? []).find((e) => e.quests.includes(t));
}
function ot(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function st(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function ct(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(w("key-unknown", { key: i }, ...n));
}
function lt(e) {
	return typeof e == "string" && rt.includes(e);
}
function ut(e, t, n, r, i) {
	if (!ot(e)) {
		r.push(w("not-object", void 0, ...t));
		return;
	}
	ct(e, ["item", "count"], t, r);
	let a = e.item;
	typeof a != "string" || !n.has(a) ? r.push(w("item-not-in-file", void 0, ...t)) : i?.has(a) === !0 && r.push(w("quest-item-container", void 0, ...t));
	let o = e.count;
	(typeof o != "number" || !Number.isInteger(o) || o < 1) && r.push(w("whole-one-or-more", { field: "count" }, ...t));
}
function dt(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 100;
}
function ft(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1;
}
function pt(e, t, n, r, i, a) {
	if (!Array.isArray(e) || e.length === 0) {
		a.push(w("list-non-empty", { field: "stages" }, ...t));
		return;
	}
	let o = /* @__PURE__ */ new Set();
	e.forEach((e, s) => {
		let c = [...t, ["quest-stage", s]];
		if (!ot(e)) {
			a.push(w("is-not-object", void 0, ...c));
			return;
		}
		ct(e, ["want", "works"], c, a), ut(e.want, [...c, ["stage-field", "want"]], r, a, i);
		let l = e.works;
		if (l !== void 0) {
			if (!Array.isArray(l) || l.length === 0 || l.some((e) => !vt(e)) || new Set(l).size !== l.length) a.push(w("quest-works-list", { field: "works" }, ...c));
			else for (let e of l) n.includes(e) ? o.has(e) && a.push(w("quest-lesson-twice", { lesson: String(e) }, ...c)) : a.push(w("quest-works-unknown", {
				field: "works",
				lesson: String(e)
			}, ...c)), o.add(e);
		}
	});
}
function mt(e, t, n) {
	if (!Array.isArray(e)) {
		n.push(w("list-required", { field: "stories" }, ["quests-file"]));
		return;
	}
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		if (!ot(e)) {
			n.push(w("story-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["story", o] : ["story-entry", a];
		ct(e, [
			"id",
			"name",
			"zone",
			"opensAtLevel",
			"quests",
			"xpPercent"
		], [s], n);
		let c = e.xpPercent;
		c !== void 0 && !(typeof c == "number" && Number.isInteger(c) && c >= 0 && c <= 100) && n.push(w("whole-range", {
			field: "xpPercent",
			min: 0,
			max: 100
		}, s)), st(o) ? r.has(o) ? n.push(w("id-repeated", void 0, s)) : r.add(o) : n.push(w("id-format", void 0, s));
		let l = e.name;
		(typeof l != "string" || l.trim() === "") && n.push(w("text-required", { field: "name" }, s)), st(e.zone) || n.push(w("story-zone", void 0, s));
		let u = e.opensAtLevel;
		ft(u) || n.push(w("whole-one-or-more", { field: "opensAtLevel" }, s));
		let d = e.quests;
		if (!Array.isArray(d)) n.push(w("story-quests-list", void 0, s));
		else for (let e of d) {
			let r = typeof e == "string" ? t.get(e) : void 0;
			if (typeof e != "string" || r === void 0) {
				n.push(w("story-quests-unknown", void 0, s));
				continue;
			}
			let c = i.get(e);
			c === void 0 ? (i.set(e, typeof o == "string" ? o : a), ft(u) && r < u && n.push(w("story-quest-level", {
				quest: e,
				level: r,
				opens: u
			}, s))) : n.push(typeof c == "string" ? w("story-quest-twice", {
				quest: e,
				story: c
			}, s) : w("story-quest-twice-entry", {
				quest: e,
				index: c
			}, s));
		}
	});
}
function ht(e, t) {
	if (!Array.isArray(e)) {
		t.push(w("list-required", { field: "pacing" }, ["quests-file"]));
		return;
	}
	let n = /* @__PURE__ */ new Set();
	e.forEach((e, r) => {
		let i = ["pacing-entry", r];
		if (!ot(e)) {
			t.push(w("is-not-object", void 0, i));
			return;
		}
		ct(e, ["level", "minutes"], [i], t);
		let a = e.level;
		ft(a) ? n.has(a) ? t.push(w("pacing-level-twice", { level: a }, i)) : n.add(a) : t.push(w("whole-one-or-more", { field: "level" }, i)), ft(e.minutes) || t.push(w("whole-one-or-more", { field: "minutes" }, i));
	});
}
function gt(e, t) {
	if (!ot(e)) return [w("quests-file-not-object")];
	let n = [];
	ct(e, [
		"format",
		"xpPercent",
		"quests",
		"stories",
		"pacing"
	], [["quests-file"]], n), e.format !== 1 && n.push(w("quests-format")), e.xpPercent !== void 0 && !dt(e.xpPercent) && n.push(w("whole-range", {
		field: "xpPercent",
		min: 1,
		max: 100
	}, ["quests-file"]));
	let r = e.quests;
	if (!Array.isArray(r)) return n.push(w("quests-list")), n;
	let i = new Set(t.items.map((e) => e.id)), a = new Set(t.items.filter((e) => e.slots !== void 0).map((e) => e.id)), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
	return r.forEach((e, t) => {
		if (!ot(e)) {
			n.push(w("quest-entry-not-object", { index: t }));
			return;
		}
		let r = e.id, c = typeof r == "string" ? ["quest", r] : ["quest-entry", t];
		ct(e, [
			"id",
			"name",
			"giver",
			"want",
			"stages",
			"minLevel",
			"reward"
		], [c], n), st(r) ? o.has(r) ? n.push(w("id-repeated", void 0, c)) : o.add(r) : n.push(w("id-format", void 0, c));
		let l = e.name;
		if ((typeof l != "string" || l.trim() === "") && n.push(w("text-required", { field: "name" }, c)), st(e.giver) || n.push(w("quest-giver", void 0, c)), ut(e.want, [c, ["quest-field", "want"]], i, n, a), e.stages !== void 0) {
			let t = e.reward, r = ot(t) && Array.isArray(t.teaches) ? t.teaches : [];
			pt(e.stages, [c], r, i, a, n);
		}
		let u = e.minLevel;
		u !== void 0 && !ft(u) && n.push(w("whole-one-or-more", { field: "minLevel" }, c)), typeof r == "string" && s.set(r, ft(u) ? u : 1);
		let d = e.reward;
		if (!ot(d)) {
			n.push(w("field-object", { field: "reward" }, c));
			return;
		}
		ct(d, [
			"items",
			"standing",
			"xpPercent",
			"teaches"
		], [c, ["quest-field", "reward"]], n), d.xpPercent !== void 0 && !dt(d.xpPercent) && n.push(w("whole-range", {
			field: "reward.xpPercent",
			min: 1,
			max: 100
		}, c));
		let f = d.teaches;
		f !== void 0 && (!Array.isArray(f) || f.length === 0 || f.some((e) => !vt(e)) || new Set(f).size !== f.length) && n.push(w("quest-teaches-list", void 0, c));
		let p = d.items;
		Array.isArray(p) ? p.forEach((e, t) => {
			ut(e, [c, ["quest-reward-item", t]], i, n);
		}) : n.push(w("list-required", { field: "reward.items" }, c));
		let m = d.standing;
		Array.isArray(m) ? m.forEach((e, t) => {
			let r = [c, ["quest-reward-standing", t]];
			if (!ot(e)) {
				n.push(w("not-object", void 0, ...r));
				return;
			}
			ct(e, ["faction", "amount"], r, n), lt(e.faction) || n.push(w("faction-unknown", { list: rt.join(", ") }, ...r));
			let i = e.amount;
			(typeof i != "number" || !Number.isInteger(i) || i === 0 || i < -100 || i > 100) && n.push(w("quest-amount", {
				min: it,
				max: 100
			}, ...r));
		}) : n.push(w("list-required", { field: "reward.standing" }, c));
	}), e.stories !== void 0 && mt(e.stories, s, n), e.pacing !== void 0 && ht(e.pacing, n), n;
}
// ../../packages/shared/src/lessons.ts
var _t = [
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
function vt(e) {
	return typeof e == "string" && _t.includes(e);
}
// ../../packages/shared/src/achievements.ts
var yt = [
	"shirt",
	"sleeve",
	"legs",
	"belt",
	"boots",
	"hair"
], bt = "home-maker", xt = [
	...Object.values({
		helmet: "straw-hat",
		armour: "plain-shirt",
		legs: "plain-trousers",
		boots: "plain-boots"
	}),
	"hood",
	"full-helm",
	"plate-armour"
], St = [
	"quest",
	"stageNext",
	"arrival",
	"lesson",
	"price",
	"service",
	"comeBack"
], G = {
	required: [],
	allowed: [],
	by: [],
	first: !1,
	textPrice: !1,
	opens: "none"
}, Ct = {
	say: G,
	end: G,
	travel: {
		...G,
		first: !0
	},
	board: {
		...G,
		first: !0
	},
	trade: {
		...G,
		by: ["shop"],
		opens: "shop"
	},
	merge: {
		...G,
		by: ["smith"],
		opens: "smith"
	},
	"quest-start": {
		...G,
		required: ["quest"],
		allowed: ["quest", "comeBack"]
	},
	"quest-done": {
		...G,
		required: ["quest"],
		allowed: ["quest", "stageNext"]
	},
	"house-floor-up": {
		...G,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-down": {
		...G,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-give-up": {
		...G,
		by: ["houseAgent"],
		first: !0
	},
	"house-floor-drop-up": {
		...G,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-drop-down": {
		...G,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-maker-visit": {
		...G,
		by: ["houseHandyman", "houseAgent"],
		textPrice: !0
	},
	"house-move": {
		...G,
		required: ["service"],
		allowed: ["service"],
		by: ["houseMaker"],
		textPrice: !0,
		opens: "placement"
	},
	"house-buy": {
		...G,
		by: ["houseGuide"],
		first: !0,
		textPrice: !0
	},
	depart: {
		...G,
		required: ["arrival"],
		allowed: ["arrival"]
	},
	teach: {
		...G,
		required: ["lesson", "price"],
		allowed: ["lesson", "price"],
		textPrice: !0
	},
	"tutorial-end": {
		...G,
		required: ["arrival"],
		allowed: ["arrival"],
		first: !0
	}
}, wt = [
	"shop",
	"smith",
	"houseAgent",
	"houseMaker",
	"houseHandyman",
	"houseGuide"
], Tt = ["stairs", "bed"], Et = 1e6, Dt = {
	quest: { valid: (e) => typeof e == "string" },
	lesson: {
		valid: vt,
		choices: _t
	},
	price: { valid: (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 1e6 },
	arrival: { valid: (e) => typeof e == "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e) },
	service: {
		valid: (e) => typeof e == "string" && Tt.includes(e),
		choices: Tt
	}
}, Ot = [
	"ask",
	"cheeky",
	"yes",
	"no"
], kt = 2;
function At(e) {
	return e.effect === "say" && e.reply !== void 0;
}
function jt(e) {
	return e.effect !== "end" && !At(e);
}
var Mt = Ot.filter((e) => e !== "no"), Nt = "extend", Pt = "wake", Ft = "scene-";
function It(e) {
	return e.startsWith(Ft);
}
var Lt = 1e3;
function Rt(e, t, n) {
	return typeof e != "number" || !Number.isInteger(e) || e < 1 ? w("whole-one-or-more", { field: t }, ...n) : e > 1e6 ? w("npc-price-max", {
		field: t,
		max: Et
	}, ...n) : null;
}
var zt = "a little while", Bt = "1000000";
function Vt(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charAt(r);
		i !== "." && i !== "!" && i !== "?" || r + 1 !== e.length && e.charAt(r + 1) !== " " || (t.push(e.slice(n, r + 1).trim()), n = r + 1);
	}
	return t.push(e.slice(n).trim()), t.filter((e) => e !== "");
}
function K(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function q(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(w("key-unknown", { key: i }, ...n));
}
function Ht(e, t, n, r) {
	typeof e != "string" || !/^[a-z0-9-]+$/.test(e) ? r.push(w("id-format", void 0, ...t)) : n.has(e) ? r.push(w("id-repeated", void 0, ...t)) : n.add(e);
}
function Ut(e) {
	return Math.max(0, ...Vt(e.split("{departure}").join(zt).split("{price}").join(Bt)).map((e) => e.length));
}
function Wt(e) {
	return e.replace("{price}", Bt).length;
}
function Gt(e, t, n) {
	let r = e.line;
	typeof r == "string" && Ut(r) > 140 && n.push(w("npc-line-long", { max: 140 }, ...t));
}
function Kt(e, t, n, r) {
	let i = e[t];
	(typeof i != "string" || i.trim() === "") && r.push(w("text-required", { field: t }, ...n));
}
var qt = [
	"house-floor-up",
	"house-floor-down",
	"house-give-up"
], Jt = ["house-floor-drop-up", "house-floor-drop-down"], Yt = Tt, Xt = Object.keys(Ct);
function Zt(e) {
	return typeof e == "string" && Xt.includes(e) ? Ct[e] : void 0;
}
function Qt(e, t) {
	return e?.allowed.includes(t) === !0;
}
function $t(e, t) {
	return e.by.length === 0 || e.by.some((e) => t.roles.includes(e));
}
function en(e, t, n) {
	return $t(e, t) && (!e.first || n === void 0);
}
function tn(e) {
	return {
		list: e.slice(0, -1).join(", "),
		last: e[e.length - 1]
	};
}
function nn(e, t, n, r, i) {
	return n.length === 1 ? w(e, {
		...r,
		kind: n[0]
	}, ...i) : w(t, {
		...r,
		...tn(n)
	}, ...i);
}
var rn = {
	quest: (e, t) => w("npc-need-quest", void 0, ...t),
	lesson: (e, t) => w("npc-need-lesson", {
		effect: e,
		list: _t.join(", ")
	}, ...t),
	price: (e, t) => w("npc-need-price", { effect: e }, ...t),
	arrival: (e, t) => w("npc-need-arrival", { effect: e }, ...t),
	service: (e, t) => w("npc-need-service", {
		effect: e,
		list: Yt.join(", ")
	}, ...t)
}, an = tn(Xt.filter((e) => Ct[e].textPrice && e !== "house-maker-visit")), on = wt.filter((e) => qt.some((t) => Ct[t].by.includes(e))), sn = (() => {
	let e = [];
	for (let t of St) {
		let n = Xt.filter((e) => Qt(Zt(e), t)), r = e.find((e) => e.effects.join() === n.join());
		r === void 0 ? e.push({
			fields: [t],
			effects: n
		}) : r.fields.push(t);
	}
	return e.map(({ fields: e, effects: t }) => {
		let n = e.length > 1, r = t.length > 1, i = n ? r ? "npc-fields-only-for-effects" : "npc-fields-only-for-effect" : r ? "npc-field-only-for-effects" : "npc-field-only-for-effect", a = n ? {
			fields: e.slice(0, -1).join(", "),
			lastField: e[e.length - 1]
		} : { field: e[0] }, o = r ? {
			effects: t.slice(0, -1).join(", "),
			lastEffect: t[t.length - 1]
		} : { effect: t[0] };
		return {
			fields: e,
			effects: t,
			code: i,
			values: {
				...a,
				...o
			}
		};
	});
})(), cn = [
	"none",
	"active",
	"done"
], ln = 40;
function un(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = [...t, ["condition", i]];
		if (!K(e)) r.push(w("is-not-object", void 0, ...a));
		else if (e.type === "quest") {
			q(e, [
				"type",
				"quest",
				"state"
			], a, r);
			let t = e.quest;
			(typeof t != "string" || n !== void 0 && !n.quests.some((e) => e.id === t)) && r.push(w("npc-condition-quest", void 0, ...a)), typeof e.state == "string" && cn.includes(e.state) || r.push(w("npc-condition-state", void 0, ...a));
		} else if (e.type === "standing") {
			q(e, [
				"type",
				"faction",
				"min"
			], a, r), typeof e.faction == "string" && rt.includes(e.faction) || r.push(w("faction-unknown", { list: rt.join(", ") }, ...a));
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < -100 || t > 100) && r.push(w("whole-range", {
				field: "min",
				min: it,
				max: 100
			}, ...a));
		} else if (e.type === "level") {
			q(e, ["type", "min"], a, r);
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < 1) && r.push(w("whole-one-or-more", { field: "min" }, ...a));
		} else e.type === "lesson" ? (q(e, ["type", "lesson"], a, r), vt(e.lesson) || r.push(w("npc-condition-lesson", { list: _t.join(", ") }, ...a))) : e.type === "gender" ? (q(e, ["type", "gender"], a, r), e.gender !== "male" && e.gender !== "female" && r.push(w("npc-condition-gender", void 0, ...a))) : r.push(w("npc-condition-type", void 0, ...a));
	}) : r.push(w("npc-requires-list", void 0, ...t));
}
function dn(e, t) {
	return Array.isArray(e) && e.some((e) => K(e) && e.type === "level" && typeof e.min == "number" && e.min >= t);
}
function fn(e, t, n, r) {
	let i = e.reply;
	i !== void 0 && ((t !== "say" || e.next !== void 0) && r.push(w("npc-reply", void 0, ...n)), t === "say" && (e.tone === void 0 || e.tone === "no") && r.push(w("npc-tone-list", { list: Mt.join(", ") }, ...n)), typeof i != "string" || i.trim() === "" ? r.push(w("text-required", { field: "reply" }, ...n)) : Ut(i) > 140 && r.push(w("npc-line-long", { max: 140 }, ...n)));
}
function pn(e, t, n, r) {
	let i = e.comeBack;
	i !== void 0 && (Qt(Zt(t), "comeBack") && !dn(e.requires, 2) && r.push(w("npc-comeback-level", void 0, ...n)), typeof i != "string" || i.trim() === "" ? r.push(w("text-required", { field: "comeBack" }, ...n)) : i.includes("{level}") || r.push(w("npc-comeback-placeholder", void 0, ...n)));
}
function mn(e, t, n, r, i, a) {
	let o = e.stageNext, s = typeof e.quest == "string" ? i.quests?.quests.find((t) => t.id === e.quest) : void 0, c = s === void 0 || s.giver !== i.npc ? void 0 : s.stages?.length ?? 0;
	t === "quest-done" && c !== void 0 && c > 0 && o === void 0 ? a.push(hn(n, s?.id ?? "", c)) : o !== void 0 && Qt(Zt(t), "stageNext") && (!Array.isArray(o) || o.length === 0 || o.some((e) => typeof e != "string") ? a.push(w("npc-stage-next-list", void 0, ...n)) : (c === 0 ? a.push(w("npc-stage-next-none", { quest: s?.id ?? "" }, ...n)) : c !== void 0 && o.length !== c && a.push(hn(n, s?.id ?? "", c)), o.forEach((e, t) => {
		i.nexts.push({
			target: e,
			where: [...n, ["stage-next", t]],
			from: r
		});
	})));
}
function hn(e, t, n) {
	return w(n === 1 ? "npc-stage-next-one" : "npc-stage-next-many", {
		quest: t,
		count: n
	}, ...e);
}
function gn(e, t, n, r, i) {
	let a = Zt(t);
	if (a !== void 0 && $t(a, n)) {
		for (let n of a.required) if (!Dt[n].valid(e[n]) && (t !== "teach" || n !== "price" || e[n] !== 0)) {
			let a = n === "price" && typeof e[n] == "number" && Number.isInteger(e[n]) && e[n] > 1e6;
			i.push(a ? w("npc-need-price-max", {
				effect: t,
				max: Et
			}, ...r) : rn[n](t, r));
		}
	}
	for (let { fields: n, effects: a, code: o, values: s } of sn) !(typeof t == "string" && a.includes(t)) && n.some((t) => e[t] !== void 0) && i.push(w(o, s, ...r));
}
function _n(e, t, n, r) {
	let i = e.tone;
	i !== void 0 && (typeof i != "string" || !Ot.includes(i) ? r.push(w("npc-tone-list", { list: Ot.join(", ") }, ...n)) : (t === "end" && i !== "no" && r.push(w("npc-tone-end", void 0, ...n)), (t === "trade" || t === "merge") && i !== "yes" && r.push(w("npc-tone-trade", void 0, ...n))));
}
function vn(e) {
	let t = e.requires;
	return Array.isArray(t) && t.some((t) => K(t) && t.type === "quest" && t.quest === e.quest && t.state === "none");
}
function yn(e, t, n, r) {
	let i = e.openings;
	Array.isArray(i) ? i.forEach((e, i) => {
		let a = [...t, ["opening", i]];
		if (!K(e)) {
			r.push(w("is-not-object", void 0, ...a));
			return;
		}
		q(e, ["node", "requires"], a, r);
		let o = e.node;
		typeof o == "string" ? n.nexts.push({
			target: o,
			where: a,
			from: void 0
		}) : r.push(w("npc-next-id", void 0, ...a)), un(e.requires, a, n.quests, r);
	}) : r.push(w("list-required", { field: "openings" }, ...t));
}
function bn(e, t, n, r, i) {
	let a = e.choices, o = Array.isArray(a) ? a.map((e) => K(e) ? e : {}) : [];
	if (!Array.isArray(a) || o.every(At) || o.filter(jt).length > 4) {
		i.push(w("npc-choices-list", { max: 4 }, ...t));
		return;
	}
	a.forEach((e, a) => {
		if (!K(e)) {
			i.push(w("is-not-object", void 0, ...t, ["choice-entry", a]));
			return;
		}
		let o = e.id, s = [...t, typeof o == "string" ? ["choice", o] : ["choice-entry", a]];
		q(e, [
			"id",
			"text",
			"effect",
			"tone",
			"next",
			"requires",
			"reply",
			...St
		], s, i), Ht(o, s, r.choiceIds, i), Kt(e, "text", s, i);
		let c = e.text;
		typeof c == "string" && Wt(c) > 48 && i.push(w("npc-answer-long", { max: 48 }, ...s));
		let l = e.effect, u = Zt(l);
		if (u === void 0 && i.push(w("npc-effect-list", { list: Xt.join(", ") }, ...s)), _n(e, l, s, i), l === "trade" && (r.hasTrade = !0), l === "merge" && (r.hasMerge = !0), u !== void 0 && l === "house-maker-visit" && ($t(u, r) ? (r.houseVisits += 1, r.houseVisits > 1 && i.push(w("npc-effect-twice", { effect: "house-maker-visit" }, ...s))) : i.push(nn("npc-effect-kind", "npc-effect-kinds", u.by, { effect: "house-maker-visit" }, s))), u !== void 0 && typeof l == "string" && qt.includes(l) && (en(u, r, n) ? r.houseEffects.has(l) ? i.push(w("npc-effect-twice", { effect: l }, ...s)) : r.houseEffects.add(l) : i.push(r.isHouseMaker && l === "house-give-up" ? w("npc-maker-no-give-up", void 0, ...s) : r.isHouseAgent && l !== "house-give-up" ? w("npc-agent-no-effect", { effect: l }, ...s) : nn("npc-house-kind", "npc-house-kinds", on, {}, s))), u !== void 0 && typeof l == "string" && Jt.includes(l) && ($t(u, r) ? r.houseEffects.has(l) ? i.push(w("npc-effect-twice", { effect: l }, ...s)) : r.houseEffects.add(l) : i.push(nn("npc-drop-kind", "npc-drop-kinds", u.by, { effect: l }, s))), u !== void 0 && l === "house-move") {
			let t = e.service;
			$t(u, r) ? typeof t == "string" && Yt.includes(t) && (r.moves.has(t) ? i.push(w("npc-service-twice", { service: t }, ...s)) : r.moves.add(t)) : i.push(nn("npc-effect-kind", "npc-effect-kinds", u.by, { effect: "house-move" }, s));
		}
		gn(e, l, r, s, i);
		let d = e.text;
		u !== void 0 && l === "house-buy" && (en(u, r, n) ? (r.houseBuys += 1, r.houseBuys > 1 && i.push(w("npc-effect-twice", { effect: "house-buy" }, ...s))) : i.push(nn("npc-buy-kind", "npc-buy-kinds", u.by, {}, s))), typeof d == "string" && d.includes("{price}") && u?.textPrice !== !0 && i.push(w("npc-price-text", an, ...s)), u?.first === !0 && u.by.length === 0 && n !== void 0 && i.push(w("npc-first-only", { effect: l }, ...s)), l === "depart" && !dn(e.requires, 8) && i.push(w("npc-depart-level", { level: 8 }, ...s)), typeof e.quest == "string" && (l === "quest-start" || l === "quest-done" && vn(e)) && r.startedQuests.add(e.quest);
		let f = e.quest;
		if (Qt(u, "quest") && typeof f == "string" && r.quests !== void 0) {
			let t = r.quests.quests.find((e) => e.id === f);
			(t === void 0 || t.giver !== r.npc) && i.push(w("npc-quest-giver", void 0, ...s));
			let n = l === "quest-start" ? at(r.quests, f) : void 0;
			n !== void 0 && !dn(e.requires, n.opensAtLevel) && i.push(w("npc-story-level", {
				quest: f,
				level: String(n.opensAtLevel)
			}, ...s));
		}
		let p = e.next;
		p !== void 0 && (typeof p == "string" ? r.nexts.push({
			target: p,
			where: s,
			from: n
		}) : i.push(w("npc-next-id", void 0, ...s))), mn(e, l, s, n, r, i), pn(e, l, s, i), fn(e, l, s, i), e.requires !== void 0 && un(e.requires, s, r.quests, i);
	});
	let s = a.map((e) => K(e) ? e.effect : void 0);
	s.filter((e) => e === "end").length > 1 && i.push(w("npc-end-twice", void 0, ...t)), s.filter((e) => e === "trade" || e === "merge").length > 1 && i.push(w("npc-trade-merge-twice", void 0, ...t)), s.includes("house-maker-visit") && o.filter((e) => jt(e) && e.effect !== "house-maker-visit").length > kt && i.push(w("npc-visit-room", { max: kt }, ...t));
	for (let e of Mt) o.filter((t) => At(t) && t.tone === e).length > 1 && i.push(w("npc-filler-twice", { tone: e }, ...t));
}
function xn(e, t, n, r) {
	let i = e.nodes;
	if (!Array.isArray(i)) {
		r.push(w("list-required", { field: "nodes" }, ...t));
		return;
	}
	let a = /* @__PURE__ */ new Set();
	i.forEach((e, i) => {
		if (!K(e)) {
			r.push(w("is-not-object", void 0, ...t, ["node-entry", i]));
			return;
		}
		let o = e.id, s = [...t, typeof o == "string" ? ["node", o] : ["node-entry", i]];
		q(e, [
			"id",
			"line",
			"choices"
		], s, r), Ht(o, s, a, r), Kt(e, "line", s, r), Gt(e, s, r), typeof o == "string" && It(o) && Array.isArray(e.choices) && e.choices.length === 0 || bn(e, s, typeof o == "string" ? o : void 0, n, r);
	});
	for (let { target: e, where: t } of n.nexts) a.has(e) || r.push(w("npc-next-unknown", { target: e }, ...t));
	let o = /* @__PURE__ */ new Set(), s = [void 0];
	n.isHouseAgent && a.has("extend") && (o.add(Nt), s.push(Nt)), a.has("wake") && (o.add(Pt), s.push(Pt));
	for (let e of a) It(e) && (o.add(e), s.push(e));
	for (; s.length > 0;) {
		let e = n.nexts.filter((e) => s.includes(e.from) && a.has(e.target) && !o.has(e.target));
		s = [];
		for (let t of e) o.has(t.target) || (o.add(t.target), s.push(t.target));
	}
	for (let e of a) o.has(e) || r.push(w("npc-node-unreached", void 0, ...t, ["node", e]));
}
function Sn(e, t, n, r) {
	let i = e.houseAgent, a = [...t, ["house-agent"]];
	if (!K(i)) {
		r.push(w("not-object", void 0, ...a));
		return;
	}
	q(i, ["rent"], a, r);
	let o = i.rent;
	if (o !== void 0) {
		if (!K(o)) r.push(w("field-object", { field: "rent" }, ...a));
		else {
			let e = [...a, ["house-rent"]];
			q(o, ["gold", "reminderDays"], e, r);
			let t = Rt(o.gold, "gold", e);
			t !== null && r.push(t);
			let n = o.reminderDays;
			(typeof n != "number" || !Number.isSafeInteger(n) || n < 1) && r.push(w("whole-one-or-more", { field: "reminderDays" }, ...e));
		}
	}
	n.houseEffects.has("house-give-up") || r.push(w("npc-agent-needs-give-up", void 0, ...a));
}
var Cn = [
	"visit",
	"stairs",
	"bed",
	"dropUp",
	"dropDown"
];
function wn(e, t, n, r) {
	let i = e.houseMaker, a = [...t, ["house-maker"]];
	if (!K(i)) {
		r.push(w("not-object", void 0, ...a));
		return;
	}
	q(i, ["prices"], a, r);
	let o = i.prices;
	if (!K(o)) r.push(w("field-object", { field: "prices" }, ...a));
	else {
		let e = [...a, ["house-prices"]];
		q(o, [
			"floorUp",
			"floorDown",
			...Cn
		], e, r);
		for (let t of [
			"floorUp",
			"floorDown",
			...Cn
		]) {
			let n = o[t], i = n === void 0 && Cn.includes(t) ? null : Rt(n, t, e);
			i !== null && r.push(i);
		}
	}
	n.isHouseAgent && r.push(w("npc-agent-and-maker", void 0, ...a));
	for (let e of n.moves) K(o) && o[e] !== void 0 || r.push(w("npc-move-price", { service: e }, ...a));
	for (let e of ["house-floor-up", "house-floor-down"]) n.houseEffects.has(e) || r.push(w("npc-maker-needs-effect", { effect: e }, ...a));
}
function Tn(e, t, n, r) {
	e.houseHandyman !== !0 && r.push(w("npc-handyman-true", void 0, ...t)), (n.isHouseAgent || n.isHouseMaker || n.isHouseGuide) && r.push(w("npc-handyman-exclusive", void 0, ...t)), n.houseVisits === 0 && r.push(w("npc-handyman-needs-visit", void 0, ...t));
}
function En(e, t, n) {
	let r = [...t, ["smith"]];
	if (!K(e)) {
		n.push(w("not-object", void 0, ...r));
		return;
	}
	q(e, ["feePercent"], r, n);
	let i = e.feePercent;
	(typeof i != "number" || !Number.isInteger(i) || i < 1 || i > 1e3) && n.push(w("whole-range", {
		field: "feePercent",
		min: 1,
		max: Lt
	}, ...r));
}
function Dn(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map(), o = e[t];
	if (!Array.isArray(o) || o.length > ln) return i.push(w("npc-shop-list", {
		field: t,
		max: ln
	}, ...n)), a;
	let s = /* @__PURE__ */ new Set();
	return o.forEach((e, o) => {
		let c = [...n, [t === "sells" ? "shop-sells" : "shop-buys", o]];
		if (!K(e)) {
			i.push(w("is-not-object", void 0, ...c));
			return;
		}
		q(e, t === "buys" ? [
			"item",
			"price",
			"freshOnly"
		] : ["item", "price"], c, i);
		let l = e.item, u = e.price;
		typeof l != "string" || r !== void 0 && !r.items.some((e) => e.id === l) ? i.push(w("item-not-in-file", void 0, ...c)) : l === "gold-coin" ? i.push(w("npc-shop-coin", { item: l }, ...c)) : s.has(l) ? i.push(w("npc-shop-item-twice", { item: l }, ...c)) : (s.add(l), typeof u == "number" && a.set(l, u));
		let d = Rt(u, "price", c);
		d !== null && i.push(d);
		let f = e.freshOnly;
		f === void 0 || f === !0 && typeof l == "string" && l.endsWith("-corpse") || i.push(w("npc-shop-fresh", void 0, ...c));
	}), a;
}
function On(e, t, n, r) {
	if (!K(e)) {
		r.push(w("not-object", void 0, ...t));
		return;
	}
	q(e, [
		"cap",
		"refillGold",
		"refillEveryMs"
	], t, r);
	let i = (n, i, a) => {
		let o = e[n];
		if (typeof o == "number" && Number.isInteger(o) && o >= i && o <= a) return o;
		r.push(w("whole-range", {
			field: n,
			min: i,
			max: a
		}, ...t));
	}, a = i("cap", 1, 1e5);
	if (a !== void 0) {
		i("refillGold", 1, a);
		for (let [e, i] of n) i > a && r.push(w("npc-purse-cap", { item: e }, ...t));
	} else i("refillGold", 1, 1e5);
	i("refillEveryMs", 50, 864e5);
}
function kn(e, t, n, r, i) {
	let a = e.shop, o = [...t, ["shop"]];
	if (!K(a)) {
		i.push(w("not-object", void 0, ...o));
		return;
	}
	n.hasTrade || i.push(w("npc-shop-needs-trade", void 0, ...o)), q(a, [
		"sells",
		"buys",
		"purse"
	], o, i);
	let s = Dn(a, "sells", o, r, i), c = Dn(a, "buys", o, r, i);
	a.purse !== void 0 && On(a.purse, [...o, ["purse"]], c, i);
	for (let [e, t] of s) {
		let n = c.get(e);
		n !== void 0 && t <= n && i.push(w("npc-shop-margin", { item: e }, ...o));
	}
}
function An(e, t, n, r) {
	if (!K(e)) {
		r.push(w("npc-look-object", void 0, ...t));
		return;
	}
	let i = [...t, ["look"]];
	q(e, [
		"body",
		"picture",
		"parts",
		"colours"
	], i, r), e.body !== "man" && e.body !== "woman" && r.push(w("npc-look-body", void 0, ...t));
	let a = e.picture;
	a !== void 0 && (typeof a != "string" || a === "") && r.push(w("npc-look-picture", void 0, ...t));
	let o = e.parts;
	if (o !== void 0) {
		if (!Array.isArray(o)) r.push(w("npc-look-parts", void 0, ...t));
		else {
			let e = /* @__PURE__ */ new Set();
			for (let i of o) {
				if (e.has(i)) r.push(w("npc-look-part-twice", { part: String(i) }, ...t));
				else if (typeof i != "string" || !xt.includes(i)) {
					let e = typeof i == "string" && n?.items.some((e) => e.id === i) === !0;
					r.push(w(e ? "npc-look-part-equipment" : "npc-look-part-unknown", { part: String(i) }, ...t));
				}
				e.add(i);
			}
		}
	}
	let s = e.colours;
	if (s !== void 0) {
		if (!K(s)) r.push(w("npc-look-colours-object", void 0, ...t));
		else {
			q(s, yt, [...i, ["look-colours"]], r);
			for (let [e, n] of Object.entries(s)) !yt.some((t) => t === e) || Array.isArray(n) && n.length === 4 && n.every((e) => typeof e == "string" && /^[A-Za-z]$/.test(e)) || r.push(w("npc-look-colour", { material: e }, ...t));
		}
	}
}
function jn(e, t, n) {
	let r = [];
	if (!K(e)) return [w("npcs-file-not-object")];
	q(e, ["format", "npcs"], [["npcs-file"]], r), e.format !== 1 && r.push(w("npcs-format"));
	let i = e.npcs;
	if (!Array.isArray(i)) return r.push(w("npcs-list")), r;
	let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = [], c;
	if (i.forEach((e, i) => {
		if (!K(e)) {
			r.push(w("is-not-object", void 0, ["npc-entry", i]));
			return;
		}
		let l = e.id, u = typeof l == "string" ? ["npc", l] : ["npc-entry", i], d = [u];
		q(e, [
			"id",
			"name",
			"line",
			"choices",
			"nodes",
			"openings",
			"shop",
			"houseAgent",
			"houseMaker",
			"houseHandyman",
			"houseGuide",
			"smith",
			"look"
		], d, r), e.houseGuide !== void 0 && e.houseGuide !== !0 && r.push(w("npc-guide-true", void 0, u)), Ht(l, d, a, r), Kt(e, "name", d, r), Kt(e, "line", d, r), Gt(e, d, r);
		let f = {
			npc: typeof l == "string" ? l : "",
			quests: t,
			choiceIds: /* @__PURE__ */ new Set(),
			nexts: [],
			hasTrade: !1,
			hasMerge: !1,
			roles: wt.filter((t) => t === "houseGuide" ? e[t] === !0 : e[t] !== void 0),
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
		if (bn(e, d, void 0, f, r), e.openings !== void 0 && yn(e, d, f, r), e.nodes !== void 0) xn(e, d, f, r);
		else for (let { target: e, where: t } of f.nexts) r.push(w("npc-next-unknown", { target: e }, ...t));
		e.shop === void 0 ? f.hasTrade && r.push(w("npc-trade-needs-shop", void 0, u)) : kn(e, d, f, n, r), e.smith === void 0 ? f.hasMerge && r.push(w("npc-merge-needs-smith", void 0, u)) : (En(e.smith, d, r), f.hasMerge || r.push(w("npc-smith-needs-merge", void 0, u))), e.look !== void 0 && An(e.look, d, n, r), f.isHouseAgent && Sn(e, d, f, r), f.isHouseMaker && wn(e, d, f, r), f.isHandyman && Tn(e, d, f, r), f.houseVisits > 0 && s.push(s.length === 0 ? u : [typeof l == "string" ? "npc-more" : "npc-entry-more", u[1]]), l === "home-maker" && K(e.houseMaker) && K(e.houseMaker.prices) && (c = e.houseMaker.prices.visit), f.isHouseGuide && f.houseBuys !== 1 && r.push(w("npc-guide-needs-buy", void 0, u)), o.set(f.npc, f.startedQuests);
	}), s.length > 0 && c === void 0 && r.push(w("npc-visit-needs-fee", { npc: bt }, ...s)), t !== void 0) for (let e of t.quests) {
		let t = o.get(e.giver);
		t === void 0 ? r.push(w("npc-giver-unknown", { giver: String(e.giver) }, ["quest", String(e.id)])) : t.has(e.id) || r.push(w("npc-giver-no-start", { giver: String(e.giver) }, ["quest", String(e.id)]));
	}
	return r;
}
l.indexOf("amulet"), f(12e4, 20), [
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
var Mn = 1e5, Nn = 2e4;
Nn * 250 * Nn;
// ../../packages/shared/src/problem-en.ts
var Pn = {
	"key-unknown": "{at}: the key \"{key}\" is not part of the format.",
	"id-format": "{at}: the id must be a non-empty string of lower case letters, digits and hyphens.",
	"id-repeated": "{at}: the id is used more than once.",
	"not-object": "{at} must be an object.",
	"whole-range": "{at}: \"{field}\" must be a whole number from {min} to {max}.",
	"whole-one-or-more": "{at}: \"{field}\" must be a whole number of 1 or more.",
	"text-required": "{at}: \"{field}\" must be a non-empty text.",
	"is-not-object": "{at} is not an object.",
	"list-required": "{at}: \"{field}\" must be a list.",
	"list-non-empty": "{at}: \"{field}\" must be a non-empty list.",
	"field-object": "{at}: \"{field}\" must be an object.",
	"faction-unknown": "{at}: \"faction\" must be one of {list}.",
	"item-not-in-file": "{at}: \"item\" must be the id of an item of the items file.",
	"name-required": "{at}: the name must be a non-empty string.",
	"true-when-written": "{at}: \"{field}\" must be true when it is written.",
	"whole-zero-or-more": "{at}: \"{field}\" must be a whole number of 0 or more.",
	"object-required": "{at}: must be an object.",
	"string-required": "{at}: \"{field}\" must be a non-empty string.",
	"ms-whole-seconds": "{at}: \"{field}\" must be a whole number of seconds in milliseconds, from {min} to {max}.",
	"ms-whole-minutes": "{at}: \"{field}\" must be a whole number of minutes in milliseconds, from {min} to {max}.",
	"profession-file-not-object": "The professions file is not an object.",
	"profession-format": "The professions file must have format 1.",
	"profession-list": "The professions file must have a \"professions\" list.",
	"profession-entry-not-object": "Profession entry {index} is not an object.",
	"profession-required": "The professions file must have the profession \"{id}\".",
	"profession-range": "{at}: \"{field}\" must be a whole number from {min} to {max}.",
	"profession-gain-object": "{at}: \"{field}\" must be an object with \"base\" and \"perLevel\".",
	"profession-file-skills-object": "The professions file must have a \"skills\" object with {list} and {last}.",
	"profession-constant-object": "{at}: must be an object with \"first\" and \"start\".",
	"profession-class-skills-list": "{at}: \"{field}\" must be a list of two skills.",
	"profession-class-skill-unknown": "{at}: \"{field}\" names \"{name}\", which is not a skill.",
	"profession-class-skills-same": "{at}: \"{field}\" must name two different skills.",
	"profession-skill-object": "{at}: must be an object with \"percent\" and optionally \"cap\".",
	"profession-cap": "{at}: \"{field}\" must be a whole number above the start of the skill and at most {max}.",
	"profession-skills-object": "{at}: \"{field}\" must be an object with {list} and {last}.",
	"link-giver-unknown": "{at}: giver {giver} is not an NPC",
	"link-quest-unknown": "{at}: quest {quest} does not exist",
	"link-condition-quest-unknown": "{at}: condition names quest {quest}, which does not exist",
	"link-worker-unknown": "{at}: the house worker {worker} is not an NPC",
	"link-not-at-giver": "{at}: choice {choice} of {npc} is not at its giver {giver}",
	"link-no-start": "{at}: its giver {giver} has no choice that starts it",
	"link-no-take": "{at}: its giver {giver} has no choice that takes it",
	"link-cycle": "prerequisite cycle among quests: {list}",
	"link-unreachable": "{at}: can never be reached, every way to it needs a quest that can never be done",
	"leak-crosses-house": "A diagonal step from ({x}, {y}) to ({tx}, {ty}) on level {level} crosses the outline of house \"{id}\" through a corner; close ({tx}, {y}) or ({x}, {ty}).",
	"leak-crosses-zone": "A diagonal step from ({x}, {y}) to ({tx}, {ty}) on level {level} crosses the outline of protection zone {index} through a corner; close ({tx}, {y}) or ({x}, {ty}).",
	"leak-opens-yard": "A diagonal step from ({x}, {y}) to ({tx}, {ty}) on level {level} opens a closed yard of {size} free tiles through a corner; close ({tx}, {y}) or ({x}, {ty}).",
	"zone-list": "markers.zones must be a list.",
	"zone-kind": "{at}: \"kind\" must be \"protection\".",
	"zone-area-object": "{at}: \"area\" must be an object with x0, y0, x1 and y1.",
	"zone-whole": "{at}: \"{field}\" must be a whole number.",
	"zone-order": "{at}: x0 and y0 must not be greater than x1 and y1.",
	"zone-inside": "{at}: the rectangle must lie inside the map ({width} by {height} tiles).",
	"spot-list": "markers.spots must be a list.",
	"spot-too-many": "markers.spots has more than {max} spots.",
	"spot-tile": "{at} must be a tile with whole numbers x and y.",
	"spot-id-format": "{at}: \"id\" must be a lower-case slug (a to z, 0 to 9 and -).",
	"spot-id-repeated": "{at}: the id \"{id}\" is already used by markers.spots[{first}].",
	"spot-name": "{at}: \"name\" must be 1 to {max} characters.",
	"spot-level": "{at}: \"level\" must be a whole number of a level of the map (0 to {last}).",
	"spot-min-level": "{at}: \"minLevel\" must be a whole number from 1 to {max}.",
	"spot-homes-list": "{at}: \"homes\" must be a list of tiles.",
	"spot-no-home": "{at} has no home; a spot needs 1 to {max}.",
	"spot-homes-many": "{at} has more than {max} homes.",
	"spot-home-twice": "{at}: ({x}, {y}) is listed twice in this spot.",
	"spot-home-no-spawn": "{at}: ({x}, {y}) is not the tile of a spawn on level {level}.",
	"spot-home-taken": "{at}: ({x}, {y}) is already a home of markers.spots[{owner}].",
	"spot-pinned-list": "{at}: \"pinned\" must be a list of tiles.",
	"spot-pinned-twice": "{at}: ({x}, {y}) is listed twice.",
	"spot-pinned-foreign": "{at}: ({x}, {y}) is not one of the homes of this spot.",
	"quests-file-not-object": "The quests file is not an object.",
	"quests-format": "The quests file must have format 1.",
	"quests-list": "The quests file must have a \"quests\" list.",
	"quest-entry-not-object": "Quest entry {index} is not an object.",
	"story-entry-not-object": "Story entry {index} is not an object.",
	"quest-item-container": "{at}: \"item\" is a container (an item with slots) and cannot be handed in; it would take what it holds with it.",
	"quest-works-list": "{at}: \"{field}\" must be a non-empty list of different lessons.",
	"quest-works-unknown": "{at}: \"{field}\" names \"{lesson}\", which the quest does not teach.",
	"quest-lesson-twice": "{at}: the lesson \"{lesson}\" is already opened by an earlier stage.",
	"story-zone": "{at}: \"zone\" must be a zone id of lower case letters, digits and hyphens.",
	"story-quests-list": "{at}: \"quests\" must be a list of quest ids.",
	"story-quests-unknown": "{at}: \"quests\" must name only quests of the quests file.",
	"story-quest-twice": "{at}: the quest \"{quest}\" is already in the story \"{story}\".",
	"story-quest-twice-entry": "{at}: the quest \"{quest}\" is already in the story \"entry {index}\".",
	"story-quest-level": "{at}: the quest \"{quest}\" has minLevel {level}, below the story's opensAtLevel {opens}.",
	"pacing-level-twice": "{at}: the level {level} is used more than once.",
	"quest-giver": "{at}: \"giver\" must be an NPC id.",
	"quest-teaches-list": "{at}: \"reward.teaches\" must be a list of different lessons.",
	"quest-amount": "{at}: \"amount\" must be a whole number from {min} to {max}, not 0.",
	"npcs-file-not-object": "The NPCs file is not an object.",
	"npcs-format": "The NPCs file must have format 1.",
	"npcs-list": "The NPCs file must have an \"npcs\" list.",
	"npc-line-long": "{at}: a sentence of \"line\" is longer than {max} characters.",
	"npc-price-max": "{at}: \"{field}\" must be at most {max}.",
	"npc-need-quest": "{at}: a quest choice must name its \"quest\".",
	"npc-need-lesson": "{at}: a {effect} choice needs a \"lesson\" that is one of {list}.",
	"npc-need-price": "{at}: a {effect} choice needs a \"price\" that is a whole number of 1 or more.",
	"npc-need-arrival": "{at}: a {effect} choice needs an \"arrival\" that is a lower-case slug (letters, digits, hyphens).",
	"npc-need-service": "{at}: a {effect} choice needs a \"service\" that is one of {list}.",
	"npc-need-price-max": "{at}: a {effect} choice needs a \"price\" of at most {max}.",
	"npc-price-text": "{at}: \"{price}\" is only for a {list} or {last} choice, or the call of the worker (house-maker-visit).",
	"npc-field-only-for-effect": "{at}: \"{field}\" is only for a {effect} choice.",
	"npc-field-only-for-effects": "{at}: \"{field}\" is only for a {effects} or {lastEffect} choice.",
	"npc-fields-only-for-effect": "{at}: \"{fields}\" and \"{lastField}\" are only for a {effect} choice.",
	"npc-fields-only-for-effects": "{at}: \"{fields}\" and \"{lastField}\" are only for a {effects} or {lastEffect} choice.",
	"npc-requires-list": "{at}: \"requires\" must be a list of conditions.",
	"npc-condition-quest": "{at}: \"quest\" must be the id of a quest of the quests file.",
	"npc-condition-state": "{at}: \"state\" must be \"none\", \"active\" or \"done\".",
	"npc-condition-lesson": "{at}: \"lesson\" must be one of {list}.",
	"npc-condition-gender": "{at}: \"gender\" must be \"male\" or \"female\".",
	"npc-condition-type": "{at}: \"type\" must be \"quest\", \"standing\", \"level\", \"lesson\" or \"gender\".",
	"npc-comeback-level": "{at}: \"comeBack\" needs a level condition of 2 or more.",
	"npc-comeback-placeholder": "{at}: \"comeBack\" must contain {level}.",
	"npc-reply": "{at}: \"reply\" is only for a say choice without \"next\" (the talk stays on its screen).",
	"npc-filler-twice": "{at}: at most one filler (a say with \"reply\") may have the tone \"{tone}\".",
	"npc-visit-room": "{at}: beside a \"house-maker-visit\" choice the list may hold at most {max} other answers (a goodbye and fillers not counted), or a house or an answer is hidden.",
	"npc-stage-next-list": "{at}: \"stageNext\" must be a non-empty list of node ids.",
	"npc-stage-next-none": "{at}: \"stageNext\" is only for a quest with stages; the quest \"{quest}\" has none.",
	"npc-stage-next-one": "{at}: the quest \"{quest}\" has {count} stage before its hand-in, so \"stageNext\" must be a list of exactly {count} node id.",
	"npc-stage-next-many": "{at}: the quest \"{quest}\" has {count} stages before its hand-in, so \"stageNext\" must be a list of exactly {count} node ids.",
	"npc-tone-list": "{at}: \"tone\" must be one of {list}.",
	"npc-tone-end": "{at}: an end choice may only have the tone \"no\".",
	"npc-tone-trade": "{at}: a trade or merge choice may only have the tone \"yes\".",
	"npc-choices-list": "{at}: \"choices\" must be a list of 1 to {max} choices.",
	"npc-answer-long": "{at}: \"text\" is longer than {max} characters once {price} is filled in.",
	"npc-effect-list": "{at}: \"effect\" must be one of {list}.",
	"npc-effect-kind": "{at}: \"{effect}\" is only for an NPC with \"{kind}\".",
	"npc-effect-kinds": "{at}: \"{effect}\" is only for an NPC with \"{list}\" or \"{last}\".",
	"npc-drop-kind": "{at}: the effect \"{effect}\" is only for an NPC with \"{kind}\".",
	"npc-drop-kinds": "{at}: the effect \"{effect}\" is only for an NPC with \"{list}\" or \"{last}\".",
	"npc-house-kind": "{at}: a house effect must be among the first choices of an NPC with \"{kind}\".",
	"npc-house-kinds": "{at}: a house effect must be among the first choices of an NPC with \"{list}\" or \"{last}\".",
	"npc-buy-kind": "{at}: a house-buy choice must be among the first choices of an NPC with \"{kind}\".",
	"npc-buy-kinds": "{at}: a house-buy choice must be among the first choices of an NPC with \"{list}\" or \"{last}\".",
	"npc-effect-twice": "{at}: the effect \"{effect}\" is used by another choice of this NPC.",
	"npc-maker-no-give-up": "{at}: a home maker has no choice with the effect \"house-give-up\".",
	"npc-agent-no-effect": "{at}: a house agent has no choice with the effect \"{effect}\".",
	"npc-service-twice": "{at}: the service \"{service}\" is used by another choice of this NPC.",
	"npc-first-only": "{at}: a \"{effect}\" choice must be among the first choices of the NPC, not in a node.",
	"npc-depart-level": "{at}: a depart choice needs a level condition of at least {level}.",
	"npc-quest-giver": "{at}: \"quest\" must be a quest given by this NPC.",
	"npc-story-level": "{at}: a choice that starts the story quest \"{quest}\" needs a level condition of at least {level}.",
	"npc-next-id": "{at}: \"next\" must be a node id.",
	"npc-end-twice": "{at}: at most one choice may have the effect \"end\".",
	"npc-trade-merge-twice": "{at}: at most one choice may have the effect \"trade\" or \"merge\".",
	"npc-next-unknown": "{at}: \"next\" names \"{target}\", which is not a node of this NPC.",
	"npc-node-unreached": "{at}: no choice leads to it from the first choices.",
	"npc-agent-needs-give-up": "{at}: an NPC with a house agent needs a choice with the effect \"house-give-up\".",
	"npc-agent-and-maker": "{at}: an NPC cannot be a house agent and a home maker.",
	"npc-move-price": "{at}: the choice that moves the {service} needs a \"{service}\" price.",
	"npc-maker-needs-effect": "{at}: an NPC with a home maker needs a choice with the effect \"{effect}\".",
	"npc-handyman-true": "{at}: \"houseHandyman\" must be true.",
	"npc-handyman-exclusive": "{at}: an NPC with \"houseHandyman\" is no house agent, home maker or house guide.",
	"npc-handyman-needs-visit": "{at}: an NPC with \"houseHandyman\" needs a choice with the effect \"house-maker-visit\".",
	"npc-shop-list": "{at}: \"{field}\" must be a list of at most {max} lines.",
	"npc-shop-coin": "{at}: the item \"{item}\" is the money itself, so a shop cannot buy or sell it.",
	"npc-shop-item-twice": "{at}: the item \"{item}\" is listed more than once.",
	"npc-shop-fresh": "{at}: \"freshOnly\" is only true, and only for an item whose id ends in \"-corpse\".",
	"npc-purse-cap": "{at}: \"cap\" must be at least the price of \"{item}\", or the NPC could never buy it.",
	"npc-shop-needs-trade": "{at}: an NPC with a shop needs a choice with the effect \"trade\".",
	"npc-shop-margin": "{at}: the item \"{item}\" must sell to the player for more than the NPC pays for it.",
	"npc-look-object": "{at}: the look must be an object.",
	"npc-look-body": "{at}: the look needs a \"body\" of \"man\" or \"woman\".",
	"npc-look-picture": "{at}: the look \"picture\" must be a text that is not empty.",
	"npc-look-parts": "{at}: the look \"parts\" must be a list.",
	"npc-look-part-twice": "{at}: the look part \"{part}\" is listed more than once.",
	"npc-look-part-equipment": "{at}: the look part \"{part}\" is equipment, which an NPC never wears.",
	"npc-look-part-unknown": "{at}: the look part \"{part}\" is not a plain part, \"hood\", \"full-helm\" or \"plate-armour\".",
	"npc-look-colours-object": "{at}: the look \"colours\" must be an object of outfit materials.",
	"npc-look-colour": "{at}: the look colour \"{material}\" must be a list of four palette keys (one letter each): light, mid, dark, darkest.",
	"npc-guide-true": "{at}: \"houseGuide\" must be true.",
	"npc-trade-needs-shop": "{at}: a choice with the effect \"trade\" needs the NPC to have a \"shop\".",
	"npc-smith-needs-merge": "{at}: an NPC with a smith needs a choice with the effect \"merge\".",
	"npc-merge-needs-smith": "{at}: a choice with the effect \"merge\" needs the NPC to have a \"smith\".",
	"npc-guide-needs-buy": "{at}: an NPC with \"houseGuide\" needs exactly one choice with the effect \"house-buy\".",
	"npc-visit-needs-fee": "{at}: takes calls, so the NPC \"{npc}\" needs a \"houseMaker\" with a \"visit\" price.",
	"npc-giver-unknown": "{at}: the giver \"{giver}\" is not an NPC of the NPCs file.",
	"npc-giver-no-start": "{at}: the giver \"{giver}\" has no quest-start choice for it.",
	"items-file-not-object": "The items file is not an object.",
	"items-format": "The items file must have format 1.",
	"items-list": "The items file must have an \"items\" list.",
	"item-entry-not-object": "Item entry {index} is not an object.",
	"item-one-of": "{at}: \"{field}\" must be one of {list}.",
	"item-tool-needed": "{at}: a tool must name which one in \"tool\": {list}.",
	"item-only-kind": "{at}: \"{field}\" is only for an item of the kind {kind}.",
	"item-heal-kinds": "{at}: \"heal\" is only for an item of the kind food or potion-health.",
	"item-raises": "{at}: \"raises\" must be 1 when present.",
	"item-thing-raises": "{at}: the item of a thing raises nothing; the thing's tile type does.",
	"tile-item-thing": "{at}: its \"item\" must be an item whose \"thing\" is {id}.",
	"item-station-recipe": "{at}: \"station\" is only for an item with a \"recipe\".",
	"item-base-grade-together": "{at}: \"base\" and \"grade\" must be written together.",
	"item-field-in-file": "{at}: \"{field}\" must be the id of an item in the file.",
	"item-base-ungraded": "{at}: \"base\" must name an ungraded item.",
	"item-grade-slot": "{at}: a graded item must have the same slot as its base.",
	"item-grade-stack": "{at}: a graded item must have a stack limit of 1.",
	"item-grade-visibility": "{at}: a graded item must have the same \"visibility\" as its base.",
	"item-grade-fields": "{at}: a graded item must have no tool, heal, houseBound or keepsBackpack.",
	"item-grade-twice": "{at}: the grade {grade} of \"{base}\" is already given to another item.",
	"item-grade-gap": "{at}: there is no grade {below} of \"{base}\" below it; grades must be contiguous from 1.",
	"item-grade-armour": "{at}: its \"armour\" must be above the armour of the grade below.",
	"item-grade-value": "{at}: its \"value\" must be at least twice the value of the grade below.",
	"item-recipe-kind": "{at}: \"recipe\" is only for an item of the kind potion-health or potion-mana, or an item with a \"slot\".",
	"item-recipe-list": "{at}: \"recipe\" must be a list of 1 to 4 inputs.",
	"item-recipe-self": "{at}: a potion cannot be an input of its own recipe.",
	"item-recipe-twice": "{at}: the item \"{item}\" is used more than once.",
	"item-attack-skill-together": "{at}: \"attack\" and \"skill\" are written together.",
	"item-attack-shape": "{at}: \"attack\" must be a \"min\" and a \"max\", whole numbers from 1 to 20, min at most max.",
	"item-weapon-skill": "{at}: a weapon needs a \"skill\" of blade, blunt or polearm.",
	"item-weapon-stack": "{at}: a weapon with an attack must have a stack limit of 1.",
	"item-weapon-graded": "{at}: a weapon cannot be graded.",
	"item-weapon-slot": "{at}: a weapon has no worn place, so it cannot have a \"slot\".",
	"item-shot-object": "{at}: \"shot\" must be an object.",
	"item-shot-target": "{at}: \"target\" must be \"self\" when it is written.",
	"item-shot-with-attack": "{at}: \"shot\" cannot be written with \"attack\" or \"skill\".",
	"item-shot-kind": "{at}: \"shot\" is only for an item of the kind weapon, or of the kind other with the target \"self\".",
	"item-shot-stack": "{at}: a shot weapon must have a stack limit of 1.",
	"item-shot-slot": "{at}: a shot weapon has no worn place, so it cannot have a \"slot\".",
	"item-shot-min-max": "{at}: \"min\" must be at most \"max\".",
	"item-shot-mana": "{at}: the skill magic or healing needs a \"mana\" cost.",
	"item-shot-self": "{at}: the target \"self\" needs the skill healing, no \"ammo\" and \"min\" equal to \"max\".",
	"item-shot-healing": "{at}: the skill healing needs the target \"self\".",
	"item-ammo-self": "{at}: \"ammo\" must be the id of another item.",
	"item-ammo-kind": "{at}: \"ammo\" must be an item of the kind other.",
	"item-slot-stack": "{at}: an item with a slot must have a stack limit of 1.",
	"item-armour-slot": "{at}: \"armour\" is only for an item with a slot.",
	"item-house-bound": "{at}: a house-bound item must have a stack limit of 1 and no slot, heal or tool.",
	"item-light": "{at}: \"light\" must be true and is only for an item with a slot.",
	"item-visibility-slot": "{at}: \"visibility\" is only for an item for the helmet, armour, legs, boots or shield place.",
	"item-keeps-slot": "{at}: \"keepsBackpack\" is only for an item with the amulet slot.",
	"item-opens": "{at}: \"opens\" must be a lock id made of the characters a to z, 0 to 9 and \"-\" only.",
	"item-thing-id": "{at}: \"thing\" must be the id of a tile type, a whole number of 1 or more.",
	"item-thing-value": "{at}: an item with \"thing\" is worth nothing: its \"value\" must be 0.",
	"item-thing-tile": "{at}: \"thing\" must be the id of a layer 1 tile type whose \"item\" is this item.",
	"item-slots-kind": "{at}: \"slots\" is only for a container kind (the backpack, the parcel, a corpse or the chest).",
	"monsters-file-not-object": "The monsters file is not an object.",
	"monsters-format": "The monsters file must have format 1.",
	"monsters-list": "The monsters file must have a \"monsters\" list.",
	"monster-entry-not-object": "Monster entry {index} is not an object.",
	"monster-speed-old": "{at}: the key \"speedTilesPerSecond\" is not part of the format; use \"speed\" in points, 100 = a new player.",
	"monster-body": "{at}: \"{field}\" must be an even whole number from {min} to {max}.",
	"monster-damage-object": "{at}: \"{field}\" must be an object with \"min\" and \"max\".",
	"monster-damage-order": "{at}: the damage \"min\" must not be above \"max\".",
	"monster-flees": "{at}: \"{field}\" must be \"always\" or \"hurt\" when it is written.",
	"monster-slots-zero": "{at}: \"{field}\" must be 0 (a corpse that cannot be opened) when it is written; other sizes come with the container sizes from the data.",
	"monster-slots-no-drop": "{at}: \"slots\" 0 leaves no corpse to hold its \"loot\" or \"rare\" drop.",
	"monster-pushes-parcels": "{at}: \"{field}\" must be true or false.",
	"monster-home-wait-with": "{at}: \"{field}\" cannot be written with \"{other}\".",
	"monster-poison-object": "{at}: \"{field}\" must be an object with \"ms\".",
	"monster-name-colour": "{at}: \"{field}\" must be \"red\", \"gold\" or \"amber\" when it is written.",
	"monster-wears-self": "{at}: \"{field}\" must name another monster, not itself.",
	"monster-wears-unknown": "{at}: the monster \"{monster}\" in \"{field}\" is not in the file.",
	"monster-wears-chain": "{at}: the monster \"{monster}\" in \"{field}\" wears another itself; pick one with its own pictures.",
	"monster-item-unknown": "{at}: the item \"{item}\" is not in the items file.",
	"monster-rare-object": "{at}: \"{field}\" must be an object with \"item\".",
	"monster-rare-not-loot": "{at}: the item \"{item}\" is not in its loot.",
	"monster-rare-other-loot": "{at}: the item \"{item}\" is also in the loot of monster \"{monster}\".",
	"monster-rare-respawn": "{at}: a rare monster needs \"respawnMaxMs\" above \"respawnMs\".",
	"monster-loot-fit": "{at}: {count} loot lines do not fit its corpse of {size} slots.",
	"monster-hide-object": "{at} must be an object with \"item\" and \"count\".",
	"monster-hide-item": "{at}: \"{field}\" must be the id of an item in the items file.",
	"boss-attacks": "{at}: \"{field}\" must be a list of exactly one attack.",
	"boss-shape": "{at}: \"{field}\" must be \"line\".",
	"boss-width": "{at}: \"{field}\" must be an odd whole number from 1 to 15.",
	"tiles-file-not-object": "The tile types file is not an object.",
	"tiles-format": "The tile types file must have format 1.",
	"tiles-list": "The tile types file must have a \"tiles\" list.",
	"tile-entry-not-object": "Tile type entry {index} is not an object.",
	"tile-id": "{at}: the id must be a whole number of 1 or more.",
	"tile-layer": "{at}: the layer must be 0, 1 or 3.",
	"tile-blocks": "{at}: \"blocks\" must be true or false.",
	"tile-layer3-blocks": "{at}: a layer 3 tile type cannot block.",
	"tile-image": "{at}: the image must be a non-empty string.",
	"tile-opens": "{at}: \"opens\" must be \"door\" or \"window\".",
	"tile-opens-layer": "{at}: a tile type that opens must be on layer 1.",
	"tile-opens-blocks": "{at}: a tile type that opens must block.",
	"tile-open-image": "{at}: a tile type that opens needs an \"openImage\" that is a non-empty string.",
	"tile-open-image-only": "{at}: \"openImage\" is only allowed with \"opens\".",
	"tile-swing": "{at}: \"swing\" must be \"north\", \"south\", \"west\" or \"east\".",
	"tile-swing-door": "{at}: \"swing\" is only allowed on a door (a type with \"opens\": \"door\").",
	"tile-true-when-present": "{at}: \"{field}\" must be true when present.",
	"tile-container-layer": "{at}: a container tile type must be on layer 1.",
	"tile-container-blocks": "{at}: a container tile type must block.",
	"tile-container-opens": "{at}: a container tile type cannot open.",
	"tile-bed-layer": "{at}: a bed tile type must be on layer 1.",
	"tile-bed-blocks": "{at}: a bed tile type must block.",
	"tile-bed-opens": "{at}: a bed tile type cannot open.",
	"tile-bed-container": "{at}: a bed tile type cannot be a container.",
	"tile-depot-layer": "{at}: a depot tile type must be on layer 1.",
	"tile-depot-blocks": "{at}: a depot tile type must block.",
	"tile-depot-roles": "{at}: a depot tile type cannot be a door, window, container, bed, herb, node or workplace.",
	"tile-gate-layer": "{at}: a gate tile type must be on layer 1.",
	"tile-gate-blocks": "{at}: a gate tile type must block.",
	"tile-gate-roles": "{at}: a gate tile type cannot be a door, window, container, bed, herb, node, workplace or depot.",
	"tile-stall-layer": "{at}: a stall tile type must be on layer 1.",
	"tile-stall-blocks": "{at}: a stall tile type must block.",
	"tile-stall-roles": "{at}: a stall tile type cannot be a door, window, container, bed, herb, node, workplace, depot or gate.",
	"tile-mailbox-layer": "{at}: a letter box tile type must be on layer 1.",
	"tile-mailbox-blocks": "{at}: a letter box tile type must block.",
	"tile-mailbox-roles": "{at}: a letter box tile type cannot be a door, window, container, bed, herb, node, workplace, depot, gate, stall or quest chest.",
	"tile-walk-cost-layer": "{at}: a tile type with \"walkCost\" must be on layer 0.",
	"tile-walk-cost-blocks": "{at}: a tile type with \"walkCost\" must not block.",
	"tile-node-object": "{at}: \"node\" must be an object with \"trade\", \"item\" and \"regrowMs\".",
	"tile-node-trade": "{at}: the node \"trade\" must be one of {list}.",
	"tile-node-item": "{at}: the node \"item\" must be the id of an item, a non-empty string.",
	"tile-node-regrow": "{at}: the node \"regrowMs\" must be a whole number of milliseconds, 1 or more.",
	"tile-node-picked-image": "{at}: a node tile type needs a \"pickedImage\" that is a non-empty string.",
	"tile-item-id": "{at}: \"{field}\" must be the id of an item, a non-empty string.",
	"tile-herb-picked-image": "{at}: a herb tile type needs a \"pickedImage\" that is a non-empty string.",
	"tile-picked-image-only": "{at}: \"pickedImage\" is only allowed with \"herb\" or \"node\".",
	"tile-workplace": "{at}: \"workplace\" must be true when present, or \"forge\" or \"loom\".",
	"tile-herb-layer": "{at}: a herb or workplace tile type must be on layer 1.",
	"tile-herb-blocks": "{at}: a herb or workplace tile type must block.",
	"tile-one-role": "{at}: a tile type can be only one of a door or window, container, bed, herb, node and workplace.",
	"tile-quest-container": "{at}: \"quest\" is only for a container tile type.",
	"tile-movable-layer": "{at}: a movable tile type must be on layer 1.",
	"tile-movable-roles": "{at}: a door, window, gate, depot, herb, node or quest chest cannot be movable.",
	"tile-movable-stall": "{at}: a stall stand cannot be movable.",
	"tile-movable-mailbox": "{at}: a letter box cannot be movable.",
	"tile-joined": "{at}: \"joined\" must be \"north\", \"south\", \"west\" or \"east\".",
	"tile-joined-layer": "{at}: a joined tile type must be on layer 1.",
	"tile-turns-to": "{at}: \"turnsTo\" must be the id of a tile type, a whole number of 1 or more.",
	"tile-item-movable": "{at}: \"item\" is only for a movable tile type.",
	"tile-item-joined": "{at}: a joined tile type is never lifted, so it has no \"item\".",
	"tile-push-tool-movable": "{at}: \"pushTool\" is only for a movable tile type.",
	"tile-push-tool-item": "{at}: \"pushTool\" names the item \"{item}\", which is not in the items file.",
	"tile-shut-image-window": "{at}: \"shutImage\" is only allowed on a window (a type with \"opens\": \"window\").",
	"tile-torch": "{at}: \"torch\" must be \"standing\", \"south\" or \"east\".",
	"tile-torch-layer": "{at}: a torch tile type must be on layer 1 and block.",
	"tile-torch-roles": "{at}: a torch tile type cannot also be a door, window, container, bed, herb, node, workplace, depot, gate, stall, quest chest or movable thing.",
	"tile-torch-out-image": "{at}: a torch tile type needs an \"outImage\" that is a non-empty string.",
	"tile-out-image-only": "{at}: \"outImage\" is only allowed with \"torch\".",
	"tile-passable-kind": "{at}: \"passable\" is only for a movable or joined tile type.",
	"tile-passable-roles": "{at}: a container, door, window, bed, stall, letter box, quest chest or torch cannot be passable.",
	"tile-sittable": "{at}: \"sittable\" must be \"south\", \"west\", \"north\" or \"east\".",
	"tile-sittable-passable": "{at}: \"sittable\" is only for a passable tile type.",
	"tile-raises": "{at}: \"raises\" must be 1, 2 or 3.",
	"tile-raises-layer": "{at}: a tile type that raises must be on layer 1.",
	"tile-flat-layer": "{at}: a flat tile type must be on layer 1 and not block.",
	"tile-flat-roles": "{at}: a flat tile type cannot be movable, raise or be joined.",
	"tile-fire": "{at}: \"fire\" must be \"embers\", \"low\" or \"high\".",
	"tile-fire-layer": "{at}: a fire tile type must be on layer 1 and not block.",
	"tile-barred-layer": "{at}: a barred tile type must be on layer 1.",
	"tile-barred-blocks": "{at}: a barred tile type must block.",
	"tile-barred-roles": "{at}: a barred tile type has no other role: only \"opens\": \"window\" with its \"openImage\" goes with it, without shutters or a swing.",
	"tile-turns-missing": "{at}: \"turnsTo\" names tile type {to}, which does not exist.",
	"tile-turns-twice": "{at}: it is the next facing of tile type {first} and of tile type {second}.",
	"tile-turns-open": "{at}: its \"turnsTo\" chain does not come back to it; it ends at tile type {end}, which has no \"turnsTo\".",
	"tile-turns-cycle-one": "{at}: its \"turnsTo\" cycle has 1 tile type; a piece has 2 or 4 facings.",
	"tile-turns-cycle-many": "{at}: its \"turnsTo\" cycle has {count} tile types; a piece has 2 or 4 facings.",
	"tile-turns-alike": "{at} turns with tile type {start} and must have the same {field}.",
	"tile-turns-joined-both": "{at} and tile type {to} turn into each other, so both or neither must be \"joined\".",
	"tile-turns-joined-swap": "{at}: \"joined\" must swap between \"east\" and \"south\" (the half that stays) or between \"west\" and \"north\" (the half that moves) when it turns to tile type {to}, which has \"joined\" \"{side}\".",
	"tile-burned-id": "{at}: \"burned\" must be the id of a tile type, a whole number of 1 or more.",
	"tile-burned-roles": "{at}: a movable, container, door, window or bed tile type cannot have \"burned\".",
	"tile-burned-missing": "{at}: \"burned\" names tile type {to}, which does not exist.",
	"tile-burned-alike": "{at}: its burned twin, tile type {to}, must have the same {field}.",
	"tile-burned-twin-roles": "{at}: its burned twin, tile type {to}, cannot be movable, a container, a door, a window or a bed.",
	"map-too-many": "There are more than {max} problems; the rest are not listed.",
	"map-point-whole": "{at} must have whole numbers x, y and level.",
	"map-level-missing": "{at}: level {level} does not exist.",
	"map-tile-outside": "{at}: tile ({x}, {y}) is outside the map.",
	"map-towns-list": "markers.towns must be a list.",
	"map-town-id-reserved": "{at}: the id \"{id}\" is reserved for the ground that is in no town.",
	"map-town-id-twice": "{at} has the same id as an earlier town.",
	"map-town-name": "{at}: name must be {min} to {max} characters with no space at either end.",
	"map-town-name-twice": "{at} has the same name as an earlier town.",
	"map-area": "{at}: area must have whole numbers x0, y0, x1 and y1.",
	"map-area-order": "{at}: area must have x0 <= x1 and y0 <= y1.",
	"map-area-outside": "{at}: area is outside the map.",
	"map-town-overlap": "{at} area overlaps the area of town {other}.",
	"map-closed-list": "markers.closed must be a list.",
	"map-closed-entry": "markers.closed, entry {index}: it must have exactly an \"id\" that is no town of the map and no other entry, a \"to\" that is a town of the map, and \"areas\" inside the map, each with whole numbers x0 <= x1 and y0 <= y1 and, when only one level is closed, a \"level\" of the map.",
	"map-closed-wake": "The start and the respawn point must not lie on the land of markers.closed.",
	"map-not-object": "The map is not an object.",
	"map-format": "The map must have format 1.",
	"map-name": "The map name must be made of the characters a to z, 0 to 9 and \"-\" only.",
	"map-chunks-range": "{field} must be a whole number from 1 to 64.",
	"map-levels-list": "The map must have a list of levels with at least one level.",
	"map-ground-level": "groundLevel must be the whole-number index of a level in \"levels\".",
	"map-levels-below": "The map has {count} levels below the ground level; at most {max} are allowed.",
	"map-levels-above": "The map has {count} levels above the ground level; at most {max} are allowed.",
	"map-layers-missing": "{at}: there is no \"layers\" object.",
	"map-chunk-list-missing": "{at}: the chunk list is missing.",
	"map-chunk-count": "{at}: {count} chunks, expected {expected}.",
	"map-chunk-not-list": "{at}: it must be a list of tile ids or null.",
	"map-chunk-size": "{at}: {count} tile ids, expected {expected}.",
	"map-tile-id-whole": "{at}: the id must be a whole number of 0 or more.",
	"map-tile-type-unknown": "{at}: tile type {id} is not known.",
	"map-tile-type-layer": "{at}: tile type {id} is on layer {layer} but belongs to layer {actual}.",
	"map-chunk-empty": "{at}: all 256 ids are 0; an empty chunk must be written as null.",
	"map-markers-object": "The map must have a \"markers\" object.",
	"map-no-floor": "{at} at ({x}, {y}) on level {level} has no floor tile.",
	"map-floor-blocked": "{at} at ({x}, {y}) on level {level} is on a floor that cannot be walked on.",
	"map-on-solid": "{at} at ({x}, {y}) on level {level} is on a solid tile.",
	"map-on-fire": "{at} at ({x}, {y}) on level {level} is on a fire that hurts.",
	"map-on-stairs": "{at} at ({x}, {y}) on level {level} is on a stairs tile.",
	"map-on-portal": "{at} at ({x}, {y}) on level {level} is on a portal tile.",
	"map-on-stairs-or-portal": "{at} at ({x}, {y}) on level {level} is on a stairs or portal tile.",
	"map-on-start": "{at} at ({x}, {y}) on level {level} is on the start tile.",
	"map-on-stairs-landing": "{at} at ({x}, {y}) on level {level} is on a stairs landing.",
	"map-on-portal-landing": "{at} at ({x}, {y}) on level {level} is on a portal landing.",
	"map-on-gate-landing": "{at} at ({x}, {y}) on level {level} is on a gate landing.",
	"map-on-spawn": "{at} at ({x}, {y}) on level {level} is on the tile of a spawn.",
	"map-on-arrival": "{at} at ({x}, {y}) on level {level} is on an arrival tile.",
	"map-stairs-list": "markers.stairs must be a list.",
	"map-stairs-facing": "{at} has a facing that is not north, east, south or west.",
	"map-stairs-same-tile": "{at} is on the same tile as stairs {first}.",
	"map-stairs-target-level": "{at}: level {level} is not one level above or below level {from}.",
	"map-stairs-target-stairs": "{at}: tile ({x}, {y}) on level {level} is itself a stairs tile.",
	"map-target-portal": "{at}: tile ({x}, {y}) on level {level} is a portal tile.",
	"map-target-stairs": "{at}: tile ({x}, {y}) on level {level} is a stairs tile.",
	"map-arrivals-list": "markers.arrivals must be a list.",
	"map-slug": "{at}: {field} must be made of the characters a to z, 0 to 9 and \"-\" only.",
	"map-slug-quoted": "{at}: \"{field}\" must be made of the characters a to z, 0 to 9 and \"-\" only.",
	"map-arrival-id-twice": "{at} has the same id as an earlier arrival.",
	"map-houses-list": "markers.houses must be a list.",
	"map-houses-many": "markers.houses must hold at most {max} houses.",
	"map-house-id-twice": "{at} has the same id as an earlier house.",
	"map-house-price": "{at}: price must be a whole number from 1 to 1000000.",
	"map-house-sign-twice": "{at} has the same sign point as an earlier house.",
	"map-house-overlap": "{at} area overlaps the area of house {other}.",
	"map-house-holds-depot": "{at} area holds a depot chest at ({x}, {y}) on level {level}.",
	"map-house-holds-stall": "{at} area holds a stall stand at ({x}, {y}) on level {level}.",
	"map-house-holds-mailbox": "{at} area holds a letter box at ({x}, {y}) on level {level}.",
	"map-sign-solid": "{at} at ({x}, {y}) on level {level} must be on a solid tile or an empty one.",
	"map-sign-door": "{at} at ({x}, {y}) on level {level} cannot be on a door, window, chest or bed.",
	"map-sign-depot": "{at} at ({x}, {y}) on level {level} cannot be on a depot chest.",
	"map-sign-herb": "{at} at ({x}, {y}) on level {level} cannot be on a herb or a workplace.",
	"map-house-no-door": "{at} has no door on the outer ring of its area on its ground level.",
	"map-house-no-door-outside": "{at} has no door on the outer ring of its area with free ground outside it.",
	"map-start-no-town": "{at} is in no town.",
	"map-house-not-in-town": "{at} is not inside one town.",
	"map-depot-no-town": "The depot chest at ({x}, {y}) on level {level} is in no town.",
	"map-stall-no-town": "The stall stand at ({x}, {y}) on level {level} is in no town.",
	"map-mailbox-no-town": "The letter box at ({x}, {y}) on level {level} is in no town.",
	"map-portals-list": "markers.portals must be a list.",
	"map-portal-target-negative": "{at}: x, y and level cannot be negative.",
	"map-portal-same-tile": "{at} is on the same tile as portal {first}.",
	"map-portal-on-stairs": "{at} is on a stairs tile.",
	"map-gates-list": "markers.gates must be a list.",
	"map-gate-no-tile": "{at} at ({x}, {y}) on level {level} has no gate tile under it.",
	"map-gate-to-list": "{at}: \"to\" must be a non-empty list of places.",
	"map-gate-jump": "{at}: tile ({x}, {y}) on level {level} is a stairs or portal tile.",
	"map-gate-rooms-list": "{at}: \"rooms\" must be a list of rectangles.",
	"map-gate-rooms-count": "{at}: \"to\" has {places} places but \"rooms\" has {rooms}.",
	"map-box-whole": "{at} must have whole numbers x0, y0, x1, y1 and level.",
	"map-box-order": "{at} must have x0 not above x1 and y0 not above y1.",
	"map-box-outside": "{at} is outside the map.",
	"map-gate-outside-room": "{at} is outside its room.",
	"map-gate-room-size": "{at} is not the same size as the first room of the gate.",
	"map-gate-room-overlap": "{at} overlaps gate {gate} room {room}.",
	"map-spawns-list": "markers.spawns must be a list.",
	"map-kind-name": "{at}: kind must be a non-empty string.",
	"map-spawn-kind-unknown": "{at}: the kind \"{kind}\" is not a known monster.",
	"map-spawn-count": "{at}: count must be a whole number from 1 to {max}.",
	"map-spawn-base-ms": "{at}: baseMs must be a whole number from {min} to {max}.",
	"map-spawn-count-no-timer": "{at}: the kind \"{kind}\" has no home timer, so count must be 1 or absent.",
	"map-spawn-base-no-timer": "{at}: the kind \"{kind}\" has no home timer, so baseMs may not be written.",
	"map-facing": "{at} has a facing that is not 0 (down), 1 (left), 2 (right) or 3 (up).",
	"map-spawn-same-tile": "{at} is on the same tile as spawn {first}.",
	"map-spawn-zone": "{at} at ({x}, {y}) on level {level} is inside protection zone {zone}, where a monster may not step.",
	"map-spawn-squares": "{at} at ({x}, {y}) on level {level}: count {count} needs {count} free squares and has {free}.",
	"map-npcs-list": "markers.npcs must be a list.",
	"map-monsters-meet-npcs": "The map has {count} monsters and an NPC with an id of 500 or more: with more than {max} monsters the monster ids reach 500 and meet the NPC ids.",
	"map-npc-id": "{at}: id must be a whole number from 4 to 18 or from 500 to 999 (1 to 3 are stand-ins, and monsters are numbered from 19 by spawn order).",
	"map-npc-id-twice": "{at} has the same id as NPC {other}.",
	"map-npc-kind-unknown": "{at}: the kind \"{kind}\" is not a known NPC.",
	"map-npc-trainer-push": "{at}: the trainer cannot be pushed, so it has no push.",
	"map-npc-push-object": "{at}: push must be an object.",
	"map-npc-push-whole": "{at}: push needs whole numbers x0, y0, x1 and y1.",
	"map-npc-push-order": "{at}: push must have x0 <= x1 and y0 <= y1.",
	"map-npc-push-outside": "{at}: push is not inside the map.",
	"map-npc-push-tile": "{at}: push must contain the NPC's own tile.",
	"map-npc-same-tile": "{at} is on the same tile as NPC {first}.",
	"map-things-list": "markers.things must be a list.",
	"map-thing-same-tile": "{at} is on the same tile as thing marker {first}.",
	"map-thing-order": "{at} is out of order: thing markers are sorted by level, y, then x.",
	"map-thing-movable": "{at}: \"movable\" must be true or false.",
	"map-false-when-present": "{at}: \"{field}\" must be false when present.",
	"map-thing-changes-nothing": "{at} changes nothing: it needs \"movable\", \"openable\", \"shutterable\", \"loot\" or \"lit\".",
	"map-thing-no-tile": "{at} at ({x}, {y}) on level {level} has no layer 1 tile under it.",
	"map-thing-movable-roles": "{at} at ({x}, {y}) on level {level} cannot be movable: a door, window, gate, depot, herb, node or quest chest never moves.",
	"map-thing-movable-stall": "{at} at ({x}, {y}) on level {level} cannot be movable: a stall stand never moves.",
	"map-thing-movable-mailbox": "{at} at ({x}, {y}) on level {level} cannot be movable: a letter box never moves.",
	"map-thing-movable-torch": "{at} at ({x}, {y}) on level {level} cannot be movable: a torch never moves.",
	"map-thing-movable-jump": "{at} at ({x}, {y}) on level {level} is on a stairs or portal tile and cannot be movable.",
	"map-thing-movable-own": "{at} at ({x}, {y}) on level {level}: \"movable\" is the tile type's own value and changes nothing.",
	"map-thing-openable": "{at} at ({x}, {y}) on level {level}: \"openable\" is only for a window or a door.",
	"map-thing-lock": "{at} at ({x}, {y}) on level {level}: \"lock\" is only for a door.",
	"map-thing-shutterable": "{at} at ({x}, {y}) on level {level}: \"shutterable\" is only for a window whose tile type has a \"shutImage\".",
	"map-thing-lit": "{at} at ({x}, {y}) on level {level}: \"lit\" is only for a torch.",
	"map-thing-quest": "{at} at ({x}, {y}) on level {level}: \"quest\" is only for a quest chest.",
	"map-thing-loot-container": "{at} at ({x}, {y}) on level {level}: \"loot\" is only for a container.",
	"map-thing-loot-movable": "{at} at ({x}, {y}) on level {level}: a container with \"loot\" is never movable.",
	"map-thing-loot-house": "{at} at ({x}, {y}) on level {level}: a container with \"loot\" cannot stand inside the area of house {house}.",
	"map-thing-joined-movable": "{at} at ({x}, {y}) on level {level}: both halves of a joined thing must have the same \"movable\" (the other half is at ({otherX}, {otherY})).",
	"map-quest-chest-no-loot": "The quest chest at ({x}, {y}) on level {level} needs a thing marker with \"loot\".",
	"map-loot-list": "{at}: \"loot\" must be a list of 1 to {max} stacks.",
	"map-loot-chest-slots": "{at}: \"loot\" has {count} stacks but a chest holds only {slots}.",
	"map-loot-stack-object": "{at} must be an object with \"item\" and \"count\".",
	"map-loot-item": "{at}: \"item\" must be the id of an item, a non-empty string.",
	"map-loot-item-unknown": "{at}: the item \"{item}\" is not known.",
	"map-loot-count": "{at}: \"count\" must be a whole number from 1 to {max}.",
	"map-dungeons-list": "markers.dungeons must be a list.",
	"map-dungeon-id-twice": "{at} has the same id as dungeon {other}.",
	"map-dungeon-name": "{at}: name must be {min} to {max} characters.",
	"map-dungeon-level": "{at}: level must be a whole number from 1 to {max}.",
	"map-dungeon-sections": "{at}: sections must be a list with at least one section.",
	"map-dungeon-note": "{at}: note must be 1 to {max} characters.",
	"map-dungeon-box-overlap": "{at} overlaps section {section} of dungeon {dungeon}.",
	"map-dungeon-start-outside": "{at} must be inside its box.",
	"map-dungeon-gate-in-no-gate": "{at} at ({x}, {y}) on level {level} is not the tile of a gate.",
	"map-dungeon-gate-in-leads": "{at} at ({x}, {y}) on level {level} must lead to the start of the section and nowhere else.",
	"map-dungeon-unreachable": "{at} start at ({x}, {y}) on level {level} cannot be reached on foot from the start of section {from}.",
	"map-dungeon-not-in-last-box": "{at} must be inside the box of the last section.",
	"map-dungeon-main-chest": "{at} at ({x}, {y}) on level {level} is not a quest chest.",
	"map-dungeon-exit-to-in-box": "{at} at ({x}, {y}) on level {level} is inside the box of section {section} of dungeon {dungeon}.",
	"map-dungeon-spawn-reach": "{at} at ({x}, {y}) on level {level} has its home outside the dungeon boxes but its squares reach into the box of section {section} of dungeon {dungeon}.",
	"map-dungeon-thing-loot": "{at} at ({x}, {y}) on level {level} has loot but is not a quest chest, and it stands inside the box of section {section} of dungeon {dungeon}.",
	"map-dungeon-landing": "{at} at ({x}, {y}) on level {level} is inside the box of section {section} of dungeon {dungeon}: only the gate in of that section may lead there."
}, Fn = {
	"professions-file": "The professions file",
	"professions-section": " \"{key}\"",
	profession: "profession \"{key}\"",
	"profession-entry": "profession entry {key}",
	"profession-group": " \"{key}\"",
	skill: " skill \"{key}\"",
	"skill-constant": "skill \"{key}\"",
	"link-npc": "NPC {key}",
	"link-choice": ", choice {key}",
	"link-quest": "quest {key}",
	zone: "markers.zones[{key}]",
	"zone-area": ".area",
	spot: "markers.spots[{key}]",
	"spot-home": ".homes[{key}]",
	"spot-pinned": ".pinned[{key}]",
	"quests-file": "The quests file",
	quest: "quest \"{key}\"",
	"quest-entry": "quest entry {key}",
	"quest-stage": ": stage {key}",
	"quest-field": ": \"{key}\"",
	"stage-field": " \"{key}\"",
	"quest-reward-item": ": reward item {key}",
	"quest-reward-standing": ": reward standing {key}",
	story: "story \"{key}\"",
	"story-entry": "story entry {key}",
	"pacing-entry": "pacing entry {key}",
	"npcs-file": "The NPCs file",
	npc: "NPC \"{key}\"",
	"npc-entry": "NPC entry {key}",
	"npc-more": ", NPC \"{key}\"",
	"npc-entry-more": ", NPC entry {key}",
	choice: " choice \"{key}\"",
	"choice-entry": " choice {key}",
	node: " node \"{key}\"",
	"node-entry": " node {key}",
	opening: " opening {key}",
	condition: " condition {key}",
	"stage-next": " stageNext {key}",
	"house-agent": " houseAgent",
	"house-rent": " rent",
	"house-maker": " houseMaker",
	"house-prices": " prices",
	shop: " shop",
	purse: " purse",
	"shop-sells": " sells {key}",
	"shop-buys": " buys {key}",
	smith: " smith",
	look: " look",
	"look-colours": " colours",
	"items-file": "The items file",
	item: "item \"{key}\"",
	"item-entry": "item entry {key}",
	"item-unnamed": "an item",
	"item-shot": " shot",
	"item-recipe-input": ": recipe input {key}",
	"tile-type": "tile type {key}",
	"monsters-file": "The monsters file",
	monster: "monster \"{key}\"",
	"monster-entry": "monster entry {key}",
	"monster-damage": " damage",
	"monster-loot-line": " loot line {key}",
	"monster-rare": " rare",
	"monster-poison": " poison",
	"monster-hide": " hide",
	"monster-boss": " boss",
	"boss-attack": " attack {key}",
	"tiles-file": "The tile types file",
	"tile-entry": "tile type entry {key}",
	"tile-node": " node",
	town: "Town {key}",
	area: " area",
	map: "The map",
	"map-level": "level {key}",
	"map-layers": ", layers",
	"map-layer": ", layer {key}",
	"map-chunk": ", chunk {key}",
	"map-chunk-tile": ", tile {key}",
	markers: "markers",
	"start-marker": "The start marker",
	"respawn-marker": "The respawn marker",
	stairs: "Stairs {key}",
	target: " target",
	arrival: "Arrival {key}",
	house: "House {key}",
	"house-sign": " sign",
	portal: "Portal {key}",
	gate: "Gate {key}",
	"gate-target": " target {key}",
	"gate-room": " room {key}",
	spawn: "Spawn {key}",
	"npc-marker": "NPC {key}",
	"npc-push": " push",
	"thing-marker": "Thing marker {key}",
	"loot-stack": " loot stack {key}",
	dungeon: "Dungeon {key}",
	"dungeon-section": " section {key}",
	"dungeon-box": " box",
	"dungeon-start": " start",
	"dungeon-gate-in": " gateIn",
	"dungeon-main": " main",
	"dungeon-exit": " exit",
	"dungeon-exit-to": " exitTo"
};
function In(e, t) {
	return e.replace(/\{([\w-]+)\}/g, (e, n) => {
		let r = t[n];
		return r === void 0 ? e : String(r);
	});
}
function Ln(e, t, n) {
	let r = e.at === void 0 ? {} : { at: e.at.map(([e, t]) => In(n[e], { key: t })).join("") };
	return In(t[e.code], {
		...e.values,
		...r
	});
}
function Rn(e) {
	return Ln(e, Pn, Fn);
}
// ../../packages/shared/src/protocol.ts
var zn = 2147483647, Bn = 1e6, Vn = 1048574, Hn = 1023, Un = ["local", "global"], Wn = [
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
], Gn = /^[A-Za-z0-9_-]+$/;
function J(e, t) {
	return {
		ok: !1,
		problem: e,
		path: t
	};
}
function Kn(e, t) {
	return e === "" ? String(t) : `${e}.${t}`;
}
function qn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Jn = () => null;
function Y(e, t) {
	return (n, r) => typeof n != "number" || !Number.isInteger(n) ? J("wrong-type", r) : n < e || n > t ? J("out-of-range", r) : null;
}
function Yn(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n < 32 || n >= 127 && n <= 159) return !0;
	}
	return !1;
}
function Xn(e, t) {
	return (n, r) => typeof n == "string" ? n.length > e ? J("too-long", r) : n.length === 0 || Yn(n) || t !== void 0 && !t.test(n) ? J("bad-text", r) : null : J("wrong-type", r);
}
function X(e) {
	return (t, n) => e.includes(t) ? null : e.some((e) => typeof e == typeof t) ? J("out-of-range", n) : J("wrong-type", n);
}
function Zn(e) {
	return (t, n) => t === null ? null : e(t, n);
}
function Qn(e) {
	return (t, n) => {
		if (!Array.isArray(t)) return J("wrong-type", n);
		for (let r = 0; r < t.length; r += 1) {
			let i = e(t[r], Kn(n, r));
			if (i !== null) return i;
		}
		return null;
	};
}
var $n = (e, t) => qn(e) ? null : J("wrong-type", t), er = (e, t) => typeof e == "string" ? null : J("wrong-type", t), tr = (e, t) => typeof e == "boolean" ? null : J("wrong-type", t);
function nr(e, t) {
	return (n, r) => {
		if (!qn(n)) return J(r === "" ? "not-object" : "wrong-type", r);
		for (let i of Object.keys(n)) if (!Object.hasOwn(e, i) && !Object.hasOwn(t, i)) return J("extra-field", Kn(r, i));
		for (let [t, i] of Object.entries(e)) {
			if (!Object.hasOwn(n, t)) return J("missing-field", Kn(r, t));
			let e = i(n[t], Kn(r, t));
			if (e !== null) return e;
		}
		for (let [e, i] of Object.entries(t)) {
			let t = Object.hasOwn(n, e) ? i(n[e], Kn(r, e)) : null;
			if (t !== null) return t;
		}
		return null;
	};
}
function rr(e) {
	return Object.assign((t, n) => e(t, n), { optional: !0 });
}
function ir(e, t) {
	return nr(e, t);
}
function ar(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of Object.entries(t)) {
		let t = Object.entries(i), a = ([, e]) => "optional" in e;
		n.set(r, nr({
			[e]: Jn,
			...Object.fromEntries(t.filter((e) => !a(e)))
		}, Object.fromEntries(t.filter(a))));
	}
	return (t, r) => {
		if (!qn(t)) return J(r === "" ? "not-object" : "wrong-type", r);
		let i = t[e], a = typeof i == "string" ? n.get(i) : void 0;
		return a === void 0 ? J("unknown-type", Kn(r, e)) : a(t, r);
	};
}
var or = Y(1, Vn), Z = Y(0, Hn), sr = Y(0, 54), cr = Y(0, 49), Q = Xn(64), lr = Xn(64, /^[a-z0-9-]+$/), ur = Xn(64, /^[a-z0-9-]+$/), dr = nr({
	x: Z,
	y: Z
}, {}), fr = Y(1, 100), pr = Y(0, 16), mr = ar("type", {
	corpse: {
		kind: Q,
		x: Z,
		y: Z,
		level: pr,
		born: Y(0, zn)
	},
	chest: {
		x: Z,
		y: Z,
		level: pr
	},
	quest: {
		x: Z,
		y: Z,
		level: pr
	},
	item: {
		kind: Q,
		id: Y(0, zn),
		x: Z,
		y: Z,
		level: pr
	},
	depot: {
		x: Z,
		y: Z,
		level: pr,
		page: Y(0, m - 1),
		town: ur
	}
}), hr = rr(mr), gr = ar("side", {
	backpack: { slot: sr },
	container: { slot: cr },
	worn: { slot: Y(0, l.length - 1) },
	ground: {
		x: Z,
		y: Z,
		level: rr(pr)
	}
}), _r = ar("type", {
	move: {
		from: sr,
		to: sr
	},
	active: { slot: Y(0, 4) },
	eat: { slot: sr },
	withdraw: {
		from: cr,
		to: sr,
		ref: hr
	},
	deposit: {
		from: sr,
		to: cr,
		ref: hr
	},
	arrange: {
		from: cr,
		to: cr,
		ref: hr
	},
	quickLoot: { ref: hr },
	close: { ref: hr },
	page: {
		page: Y(0, m - 1),
		ref: hr
	},
	put: {
		from: gr,
		to: gr,
		ref: hr
	},
	transfer: {
		from: cr,
		to: cr,
		ref: mr,
		toRef: mr
	},
	enter: { place: gr },
	leave: {}
}), vr = ar("type", {
	buy: {
		npc: or,
		item: Q,
		count: fr
	},
	sell: {
		npc: or,
		item: Q,
		count: fr
	}
}), yr = ar("op", {
	put: {
		slot: sr,
		count: fr,
		price: Y(1, Mn)
	},
	price: {
		line: Y(0, 7),
		price: Y(1, Mn)
	},
	take: { line: Y(0, 7) },
	close: {},
	buy: {
		line: Y(0, 7),
		kind: Q,
		price: Y(1, Mn),
		count: fr
	}
}), br = ar("kind", {
	item: {
		from: dr,
		to: dr
	},
	npc: {
		npc: or,
		to: dr
	},
	thing: {
		from: dr,
		to: dr
	},
	corpse: {
		from: dr,
		to: dr
	}
}), xr = ir({
	seq: Y(1, zn),
	dir: Y(0, 16)
}, {
	face: Y(0, 3),
	oneStep: X([!0]),
	action: Q,
	choice: Q,
	at: dr,
	room: Y(1, 8),
	target: Zn(or),
	stance: X(["sword", "shield"]),
	sneak: X([!0, !1]),
	inventory: _r,
	label: ir({
		name: Q,
		town: ur
	}, {}),
	profession: Q,
	talk: ir({
		npc: or,
		choice: Q
	}, { house: lr }),
	trade: vr,
	merge: ir({
		npc: or,
		kind: Q
	}, {}),
	houseList: ir({
		op: X(["add", "remove"]),
		list: X(u),
		name: Q
	}, {}),
	houseEdit: ir({ kind: X([
		"wall",
		"door",
		"window",
		"remove"
	]) }, {}),
	homeMaker: ar("service", {
		stairs: { joint: Y(0, 5) },
		bed: { from: dr }
	}),
	stall: yr,
	shove: br,
	respawn: X([!0])
}), Sr = ar("type", {
	outfit: { id: Q },
	companion: { kind: Q },
	claimDaily: {},
	pickRest: {
		activity: X(Object.keys({
			training: !0,
			hunting: !0,
			gathering: !0
		})),
		hours: Y(1, 72)
	},
	setLookShown: {
		id: Q,
		shown: X([!0, !1])
	},
	trackQuest: { id: Zn(Q) },
	buyOutfit: { offer: Q },
	buyGender: { gender: X(["male", "female"]) },
	buyName: { name: Q },
	tradeAsk: { player: or },
	tradeAnswer: {
		player: or,
		yes: X([!0, !1])
	},
	tradeOffer: {
		item: Q,
		count: Y(0, Bn)
	},
	tradeAccept: { rev: Y(1, zn) },
	tradeClose: {}
});
ar("type", {
	hello: {
		token: Xn(128, Gn),
		protocol: Y(1, zn)
	},
	input: { input: xr },
	say: {
		channel: X(Un),
		text: Xn(200)
	},
	ping: {},
	command: { command: Sr },
	bye: {}
});
var Cr = Y(0, 2 ** 53 - 1);
ar("type", {
	welcome: {
		protocol: Cr,
		content: er,
		playerId: Cr,
		tick: Cr,
		tickHz: Cr
	},
	snapshot: {
		ack: Cr,
		state: $n,
		whole: tr,
		creatures: Qn($n),
		gone: Qn(Cr),
		view: rr($n),
		mapParts: rr($n)
	},
	chat: {
		from: er,
		channel: X(Un),
		text: er
	},
	pong: {},
	refused: { problem: X(Wn) }
});
// src/live/live-read.ts
var wr = 3;
function Tr(e, t) {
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
function Er(e, t) {
	return `${e} cannot be used: ${t.slice(0, wr).join(" ")}`;
}
function Dr(e, n) {
	let r = {};
	for (let n of t) {
		let t = Tr(n, e[n]);
		if (!t.ok) return t;
		r[n] = t.value;
	}
	let i = Qe(r["monsters.json"], n.items).map(Rn);
	if (i.length > 0) return {
		ok: !1,
		reason: Er("monsters.json", i)
	};
	let a = r["monsters.json"], o = gt(r["quests.json"], n.items).map(Rn);
	if (o.length > 0) return {
		ok: !1,
		reason: Er("quests.json", o)
	};
	let s = r["quests.json"], c = jn(r["npcs.json"], s, n.items).map(Rn);
	if (c.length > 0) return {
		ok: !1,
		reason: Er("npcs.json", c)
	};
	let l = r["npcs.json"], u = ke(r["maps/test.json"], r["tiles.json"], a.monsters.map((e) => e.id), l.npcs.map((e) => e.id), n.items.items, a.monsters.filter((e) => e.homeWait === !0).map((e) => e.id)).map(Rn);
	return u.length > 0 ? {
		ok: !1,
		reason: Er("The live map", u)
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
var Or = "test", kr = "Live map save ", Ar = /^gravia-live-save 1 sha256=([0-9a-f]{64})$/, jr = /^gravia-live-save 2 part ([1-9]\d?)\/([1-9]\d?) sha256=([0-9a-f]{64})$/, Mr = /^[A-Za-z0-9+/]+={0,2}$/, Nr = /^[0-9a-f]{16}$/, Pr = /^[0-9A-Za-z._-]{1,64}$/, Fr = /[\p{C}\p{Zl}\p{Zp}]/u, Ir = /^[0-9a-f]{64}$/, Lr = [
	"format",
	"expectedRev",
	"build",
	"savedAt",
	"nonce",
	"note",
	"base",
	"files"
], Rr = "the save is too big for one GitHub issue";
function zr(e) {
	return Uint8Array.from(atob(e), (e) => e.charCodeAt(0));
}
function $(e) {
	return {
		ok: !1,
		verdict: "malformed",
		reason: e
	};
}
function Br(e) {
	if (e.length > 65200) return $(Rr);
	let t = e.split("\n");
	if (t.length !== 2) return $("the body must be a header line and one data line");
	let n = Ar.exec(t[0]);
	if (n === null) return $("the header line is not \"gravia-live-save 1 sha256=<hex>\"");
	let r = t[1];
	return !Mr.test(r) || r.length % 4 != 0 ? $("the data line is not base64") : {
		ok: !0,
		sha256: n[1],
		base64: r
	};
}
function Vr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Hr(e) {
	let n;
	try {
		n = JSON.parse(e);
	} catch {
		return $("the payload is not valid JSON");
	}
	if (!Vr(n)) return $("the payload is not a JSON object");
	for (let e of Object.keys(n)) if (!Lr.includes(e)) return $(`unknown key "${e}"`);
	if (n.format !== 1 && n.format !== 2) return $("format must be 1 or 2");
	if (n.format === 1 && Object.hasOwn(n, "base")) return $("unknown key \"base\"");
	let { expectedRev: r, build: a, savedAt: o, nonce: s, files: c } = n;
	if (typeof r != "number" || !Number.isInteger(r) || r < 1) return $("expectedRev must be a positive whole number");
	if (typeof a != "string" || !Pr.test(a)) return $("build is not a build id");
	if (typeof o != "string" || !i.test(o) || Number.isNaN(Date.parse(o))) return $("savedAt must be an ISO 8601 UTC time");
	if (typeof s != "string" || !Nr.test(s)) return $("nonce must be 16 hex characters");
	if (Object.hasOwn(n, "note")) {
		let e = n.note;
		if (typeof e != "string") return $("note must be a string");
		if (Array.from(e).length > 200) return $("note is over 200 characters");
		if (Fr.test(e)) return $("note has a character that cannot be shown");
	}
	if (!Vr(c)) return $("files must be an object");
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
		if (!Vr(e)) return $("base must be an object");
		let i = {};
		for (let n of Object.keys(e)) if (!t.includes(n)) return $(`unknown base file "${n}"`);
		for (let n of t) {
			let t = e[n];
			if (typeof t != "string" || !Ir.test(t)) return $(`base of "${n}" must be a sha-256`);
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
function Ur(e) {
	if (e.length > 65200) return null;
	let t = jr.exec(e.split("\n", 1)[0]);
	if (t === null) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return r < 2 || r > 20 || n > r ? null : {
		index: n,
		total: r,
		sha256: t[3]
	};
}
async function Wr(e, t, n, r) {
	let i;
	try {
		let e = await n(zr(t));
		i = new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !0
		}).decode(e);
	} catch {
		return $("the data is not valid compressed text");
	}
	return await r(i) === e ? Hr(i) : $("the sha-256 of the payload differs from the header");
}
async function Gr(e, t, n = s) {
	let r = Br(e);
	return r.ok ? Wr(r.sha256, r.base64, t, n) : r;
}
async function Kr(e, t, n = s) {
	let r = Ur(e[0] ?? "");
	if (r === null) return $("the issue body is not the first part of a split save");
	let i = [], a = "";
	for (let [t, n] of e.entries()) {
		let e = Ur(n), o = n.split("\n");
		if (e === null || o.length !== 2) return $(`part ${t + 1} is not a header line and one data line`);
		if (e.total !== r.total || e.sha256 !== r.sha256) return $(`part ${t + 1} belongs to another save`);
		let s = o[1];
		if (!Mr.test(s)) return $(`the data line of part ${e.index} is not base64`);
		if (e.index < e.total && s.length !== 65e3) return $(`part ${e.index} is not full`);
		i.push(e.index), a += s;
	}
	for (let e = 1; e <= r.total; e++) {
		let t = i.filter((t) => t === e).length;
		if (t === 0) return $(`part ${e} of ${r.total} is missing`);
		if (t > 1) return $(`part ${e} was sent twice`);
	}
	if (i.some((e, t) => e !== t + 1)) return $("the parts are out of order");
	if (!Mr.test(a) || a.length % 4 != 0) return $("the joined data is not base64");
	let o = await Wr(r.sha256, a, t, n);
	return o.ok ? {
		...o,
		sha256: r.sha256
	} : o;
}
function qr(e, t) {
	let n = t.getTime() - Date.parse(e);
	return Number.isNaN(n) || n > 18e5 ? {
		ok: !1,
		verdict: "late",
		reason: "the save waited too long for the checker and is not applied"
	} : { ok: !0 };
}
async function Jr(e, n, r = s) {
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
function Yr(e, t) {
	let n = Dr(e.files, t);
	return n.ok ? n.files.map.name === "test" ? {
		ok: !0,
		...n.files
	} : {
		ok: !1,
		verdict: "invalid",
		reason: `The live map is named "${Or}" and cannot be renamed.`
	} : {
		ok: !1,
		verdict: "invalid",
		reason: n.reason
	};
}
async function Xr(e, n, r, i = s) {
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
var Zr = { items: e };
export { t as LIVE_FILES, kr as LIVE_TITLE_PREFIX, Yr as checkLivePayload, qr as checkLivePayloadAge, Jr as completeLivePayload, Kr as decodeLiveParts, Gr as decodeLivePayload, Zr as known, Ur as livePartOf, Xr as nextManifest, o as parseLiveManifest, Br as splitLiveBody };
