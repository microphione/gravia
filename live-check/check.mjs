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
		}
	]
}, t = {
	format: 1,
	npcs: [
		{
			id: "ferryman",
			name: "Ferryman",
			look: {
				body: "man",
				colours: {
					shirt: [
						"c",
						"b",
						"B",
						"C"
					],
					legs: [
						"S",
						"m",
						"M",
						"k"
					]
				}
			},
			line: "The crossing is short. Shall I take you over to the other island?",
			choices: [{
				id: "travel",
				text: "Yes, take me across.",
				effect: "travel"
			}, {
				id: "bye",
				text: "Not now.",
				effect: "end"
			}]
		},
		{
			id: "farmer",
			name: "Farmer",
			look: {
				body: "man",
				colours: {
					shirt: [
						"z",
						"y",
						"Y",
						"H"
					],
					legs: [
						"v",
						"w",
						"W",
						"x"
					]
				}
			},
			line: "Good day. Mind the mud, it clings to boots.",
			choices: [
				{
					id: "chat",
					text: "What's new with you?",
					effect: "say",
					next: "news"
				},
				{
					id: "work",
					text: "Do you need help?",
					effect: "say",
					next: "work"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "work",
					line: "There is always work on a farm.",
					choices: [
						{
							id: "ask",
							text: "What can I do?",
							effect: "quest-start",
							quest: "rat-tails",
							next: "ask-yes",
							requires: [{
								type: "level",
								min: 1
							}, {
								type: "quest",
								quest: "rat-tails",
								state: "none"
							}]
						},
						{
							id: "hand-in",
							text: "I have your rat tails.",
							effect: "quest-done",
							quest: "rat-tails",
							next: "hand-in-thanks",
							requires: [{
								type: "quest",
								quest: "rat-tails",
								state: "active"
							}]
						},
						{
							id: "more-work",
							text: "Any more work for me?",
							effect: "say",
							next: "more",
							requires: [{
								type: "quest",
								quest: "rat-tails",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "more",
					line: "Now that you mention it, aye.",
					choices: [
						{
							id: "ask-herbs",
							text: "What do you need?",
							effect: "quest-start",
							quest: "herb-bundle",
							next: "ask-herbs-yes",
							requires: [{
								type: "level",
								min: 2
							}, {
								type: "quest",
								quest: "herb-bundle",
								state: "none"
							}]
						},
						{
							id: "hand-in-herbs",
							text: "I have the healing herbs.",
							effect: "quest-done",
							quest: "herb-bundle",
							next: "hand-in-herbs-thanks",
							requires: [{
								type: "quest",
								quest: "herb-bundle",
								state: "active"
							}]
						},
						{
							id: "further-work",
							text: "And after that?",
							effect: "say",
							next: "further",
							requires: [{
								type: "quest",
								quest: "herb-bundle",
								state: "done"
							}]
						},
						{
							id: "more-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "further",
					line: "You are a fine hand, I will say that.",
					choices: [
						{
							id: "ask-potions",
							text: "What is it this time?",
							effect: "quest-start",
							quest: "farmer-potions",
							next: "ask-potions-yes",
							requires: [{
								type: "level",
								min: 3
							}, {
								type: "quest",
								quest: "farmer-potions",
								state: "none"
							}]
						},
						{
							id: "hand-in-potions",
							text: "I have the health potions.",
							effect: "quest-done",
							quest: "farmer-potions",
							next: "hand-in-potions-thanks",
							requires: [{
								type: "quest",
								quest: "farmer-potions",
								state: "active"
							}]
						},
						{
							id: "further-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-herbs-yes",
					line: "Aye. The little ones are down with fever. Bring me six healing herbs.",
					choices: [{
						id: "ask-herbs-back",
						text: "I will fetch them.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-herbs-thanks",
					line: "Good green herbs. The village will sleep easier tonight.",
					choices: [{
						id: "thanks-herbs-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "ask-potions-yes",
					line: "Winter is coming. Bring me two health potions, and the barn is yours to call friend.",
					choices: [{
						id: "ask-potions-back",
						text: "I will see to it.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-potions-thanks",
					line: "Fine brewing! You have my thanks again.",
					choices: [{
						id: "thanks-potions-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "ask-yes",
					line: "Aye, the rats are eating me out of house and home.",
					choices: [{
						id: "ask-yes-back",
						text: "I will see to it.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "Fine tails! You have my thanks, and the village's.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "news",
					line: "The barley is up, but the rats are fat this year.",
					choices: [
						{
							id: "rats",
							text: "Fat rats?",
							effect: "say",
							next: "rats"
						},
						{
							id: "weather",
							text: "How is the weather?",
							effect: "say",
							next: "weather"
						},
						{
							id: "news-back",
							text: "Let me ask something else.",
							effect: "say"
						}
					]
				},
				{
					id: "rats",
					line: "They eat my grain and leave their tails behind.",
					choices: [{
						id: "rats-back",
						text: "Ugly business.",
						effect: "say"
					}, {
						id: "rats-news",
						text: "Tell me more news.",
						effect: "say",
						next: "news"
					}]
				},
				{
					id: "weather",
					line: "Dry for now. My knee says rain by the weekend.",
					choices: [{
						id: "weather-back",
						text: "Take care of that knee.",
						effect: "say"
					}, {
						id: "weather-news",
						text: "Tell me more news.",
						effect: "say",
						next: "news"
					}]
				}
			]
		},
		{
			id: "trader",
			name: "Trader",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"h",
						"g",
						"G",
						"F"
					],
					belt: [
						"z",
						"y",
						"Y",
						"H"
					],
					hair: [
						"V",
						"v",
						"w",
						"W"
					]
				}
			},
			line: "Welcome, friend. Bread, cheese, and fair prices.",
			choices: [
				{
					id: "chat",
					text: "What's new with you?",
					effect: "say",
					next: "news"
				},
				{
					id: "trade",
					text: "Let's trade.",
					effect: "trade"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [{
				id: "news",
				line: "Slow days. The road is quiet and my cart is full.",
				choices: [{
					id: "road",
					text: "Why is the road quiet?",
					effect: "say",
					next: "road"
				}, {
					id: "news-back",
					text: "Let me ask something else.",
					effect: "say"
				}]
			}, {
				id: "road",
				line: "Folk stay home when the wolves howl at night.",
				choices: [{
					id: "road-back",
					text: "I will be careful.",
					effect: "say"
				}]
			}],
			shop: {
				sells: [
					{
						item: "bread",
						price: 6
					},
					{
						item: "cheese",
						price: 5
					},
					{
						item: "small-health-potion",
						price: 15
					},
					{
						item: "small-mana-potion",
						price: 15
					},
					{
						item: "taming-bell",
						price: 30
					}
				],
				buys: [
					{
						item: "rat-tail",
						price: 1
					},
					{
						item: "rat-corpse",
						price: 5,
						freshOnly: !0
					},
					{
						item: "cheese",
						price: 3
					},
					{
						item: "grey-fang",
						price: 10
					}
				],
				purse: {
					cap: 100,
					refillGold: 1,
					refillEveryMs: 1e4
				}
			}
		},
		{
			id: "house-agent",
			name: "House agent",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"N",
						"A",
						"D",
						"m"
					],
					sleeve: [
						"X",
						"i",
						"N",
						"A"
					],
					legs: [
						"S",
						"m",
						"M",
						"k"
					],
					hair: [
						"t",
						"s",
						"S",
						"m"
					]
				}
			},
			line: "Welcome home. Rent is taken from the gold in your depot each month; after a few days of reminders an unpaid house is lost. What shall I see to?",
			choices: [{
				id: "give-up",
				text: "I give this house up.",
				effect: "house-give-up",
				next: "gave-up"
			}, {
				id: "bye",
				text: "Not now.",
				effect: "end"
			}],
			nodes: [
				{
					id: "gave-up",
					line: "The house is no longer yours. Farewell.",
					choices: [{
						id: "gave-up-back",
						text: "Farewell.",
						effect: "say"
					}]
				},
				{
					id: "extend",
					line: "It is yours now. Shall I send for the worker to extend the house now? He charges {price} gold for coming, and each job is paid on top.",
					choices: [{
						id: "extend-yes",
						text: "Yes, send for him ({price} gold).",
						effect: "house-maker-visit",
						next: "extend-sent"
					}, {
						id: "extend-no",
						text: "Not now.",
						effect: "say",
						next: "extend-later"
					}]
				},
				{
					id: "extend-sent",
					line: "He will be here shortly.",
					choices: [{
						id: "extend-sent-back",
						text: "Thank you.",
						effect: "end"
					}]
				},
				{
					id: "extend-later",
					line: "The handyman sits in the reeve's office, across High Street from the green. Find him and he sends the worker when you order.",
					choices: [{
						id: "extend-later-back",
						text: "Thank you.",
						effect: "end"
					}]
				}
			],
			houseAgent: { rent: {
				gold: 1,
				reminderDays: 3
			} }
		},
		{
			id: "house-guide",
			name: "House guide",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"E",
						"r",
						"R",
						"I"
					],
					belt: [
						"z",
						"y",
						"Y",
						"H"
					],
					hair: [
						"y",
						"Q",
						"I",
						"k"
					]
				}
			},
			line: "Welcome, look around as you like, but please touch nothing. This house is for sale for {price} gold.",
			choices: [{
				id: "buy",
				text: "I will buy it ({price} gold).",
				effect: "house-buy",
				next: "sold"
			}, {
				id: "bye",
				text: "Just looking.",
				effect: "end"
			}],
			nodes: [{
				id: "sold",
				line: "It is yours now. The house agent will look after it.",
				choices: [{
					id: "sold-back",
					text: "Thank you.",
					effect: "say"
				}]
			}],
			houseGuide: !0
		},
		{
			id: "home-maker",
			name: "House worker",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"Z",
						"n",
						"f",
						"F"
					],
					belt: [
						"z",
						"y",
						"Y",
						"H"
					],
					hair: [
						"z",
						"y",
						"Y",
						"H"
					]
				}
			},
			line: "Good day. I work here until my hours are up. What shall it be?",
			choices: [
				{
					id: "move",
					text: "Move something.",
					effect: "say",
					next: "move"
				},
				{
					id: "floors",
					text: "About the floors.",
					effect: "say",
					next: "floors"
				},
				{
					id: "bye",
					text: "Not now.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "move",
					line: "I move things inside your house. What shall it be?",
					choices: [
						{
							id: "move-stairs",
							text: "The stairs ({price} gold).",
							effect: "house-move",
							service: "stairs"
						},
						{
							id: "move-bed",
							text: "The bed ({price} gold).",
							effect: "house-move",
							service: "bed"
						},
						{
							id: "move-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "floors",
					line: "Floors I can add, and take away when they stand empty.",
					choices: [
						{
							id: "floors-add",
							text: "Add a floor.",
							effect: "say",
							next: "add"
						},
						{
							id: "floors-remove",
							text: "Remove a floor.",
							effect: "say",
							next: "remove"
						},
						{
							id: "floors-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "add",
					line: "Above or below?",
					choices: [
						{
							id: "floor-up",
							text: "Build one above ({price} gold).",
							effect: "house-floor-up",
							next: "built"
						},
						{
							id: "floor-down",
							text: "Dig one below ({price} gold).",
							effect: "house-floor-down",
							next: "built"
						},
						{
							id: "add-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "remove",
					line: "The outermost one of its side. It must stand empty.",
					choices: [
						{
							id: "drop-up",
							text: "The top one ({price} gold).",
							effect: "house-floor-drop-up",
							next: "built"
						},
						{
							id: "drop-down",
							text: "The lowest one ({price} gold).",
							effect: "house-floor-drop-down",
							next: "built"
						},
						{
							id: "remove-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "built",
					line: "It is done. Take a look.",
					choices: [{
						id: "built-back",
						text: "Thank you.",
						effect: "say"
					}]
				}
			],
			houseMaker: { prices: {
				visit: 15,
				floorUp: 300,
				floorDown: 300,
				stairs: 25,
				bed: 10,
				dropUp: 100,
				dropDown: 100
			} }
		},
		{
			id: "handyman",
			name: "Handyman",
			look: {
				body: "man",
				colours: {
					shirt: [
						"E",
						"r",
						"R",
						"I"
					],
					sleeve: [
						"h",
						"g",
						"G",
						"F"
					],
					hair: [
						"t",
						"s",
						"S",
						"m"
					]
				}
			},
			line: "I look after the houses of Linden. Want work done on yours? I send a worker.",
			choices: [
				{
					id: "send",
					text: "Send the worker to my house ({price} gold).",
					effect: "house-maker-visit",
					next: "sent"
				},
				{
					id: "does",
					text: "What does he do?",
					effect: "say",
					next: "does"
				},
				{
					id: "bye",
					text: "Not now.",
					effect: "end"
				}
			],
			nodes: [{
				id: "sent",
				line: "He is on his way. He will be at your house shortly.",
				choices: [{
					id: "sent-back",
					text: "Thank you.",
					effect: "say"
				}]
			}, {
				id: "does",
				line: "Beds moved, stairs moved, floors above and below, a floor taken away. He names his price before each job. I also sell chairs.",
				choices: [{
					id: "does-trade",
					text: "Let's trade.",
					effect: "trade"
				}, {
					id: "does-back",
					text: "Thank you.",
					effect: "say"
				}]
			}],
			houseHandyman: !0,
			shop: {
				sells: [{
					item: "chair",
					price: 20
				}],
				buys: []
			}
		},
		{
			id: "boatman",
			name: "Boatman",
			look: {
				body: "man",
				colours: {
					shirt: [
						"X",
						"i",
						"N",
						"A"
					],
					sleeve: [
						"c",
						"b",
						"B",
						"C"
					],
					legs: [
						"c",
						"b",
						"B",
						"C"
					]
				}
			},
			line: "The boat leaves in {departure}.",
			choices: [
				{
					id: "board",
					text: "I want to sail.",
					effect: "board",
					next: "board-ok"
				},
				{
					id: "when",
					text: "When does it leave?",
					effect: "say",
					next: "when"
				},
				{
					id: "bye",
					text: "Not now.",
					effect: "end"
				}
			],
			nodes: [{
				id: "board-ok",
				line: "Take a seat when you are by the boat. It leaves in {departure}.",
				choices: [{
					id: "board-ok-back",
					text: "Thank you.",
					effect: "say"
				}]
			}, {
				id: "when",
				line: "Next departure in {departure}. Do not be late.",
				choices: [{
					id: "when-back",
					text: "I see.",
					effect: "say"
				}]
			}]
		},
		{
			id: "smith",
			name: "Smith",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"S",
						"m",
						"M",
						"k"
					],
					legs: [
						"S",
						"m",
						"M",
						"k"
					],
					belt: [
						"v",
						"w",
						"W",
						"x"
					],
					hair: [
						"M",
						"k",
						"k",
						"k"
					]
				}
			},
			line: "Bring me two of a kind and some coins, and I will make one better piece of them. My blades and maces hang by the forge.",
			choices: [{
				id: "merge",
				text: "Let's merge two pieces.",
				effect: "merge"
			}, {
				id: "bye",
				text: "Goodbye.",
				effect: "end"
			}],
			smith: { feePercent: 50 }
		},
		{
			id: "thomas",
			name: "Thomas",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"v",
						"w",
						"W",
						"x"
					],
					hair: [
						"x",
						"x",
						"k",
						"k"
					]
				}
			},
			line: "Good to see you, my child. Mind the mud, it clings to boots.",
			choices: [
				{
					id: "fight",
					text: "How do I fight a beast?",
					effect: "say",
					next: "fight"
				},
				{
					id: "work",
					text: "Is there work to do?",
					effect: "say",
					next: "work"
				},
				{
					id: "cellar",
					text: "What of the old root cellar?",
					effect: "say",
					next: "cellar",
					requires: [{
						type: "quest",
						quest: "granary-rats",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "cellar",
					line: "The old root cellar in the south-west is overrun with burrow rats, and it is dark down there. Someone must thin them.",
					choices: [
						{
							id: "ask-cellar",
							text: "I will go down.",
							effect: "quest-start",
							quest: "cellar-rats",
							next: "cellar-yes",
							requires: [
								{
									type: "level",
									min: 2
								},
								{
									type: "quest",
									quest: "granary-rats",
									state: "done"
								},
								{
									type: "quest",
									quest: "cellar-rats",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-cellar",
							text: "I have the six burrow tails.",
							effect: "quest-done",
							quest: "cellar-rats",
							next: "cellar-thanks",
							requires: [{
								type: "quest",
								quest: "cellar-rats",
								state: "active"
							}]
						},
						{
							id: "after-cellar",
							text: "About the cellar...",
							effect: "say",
							next: "cellar-after",
							requires: [{
								type: "quest",
								quest: "cellar-rats",
								state: "done"
							}]
						},
						{
							id: "cellar-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "cellar-yes",
					line: "Take the stairs in the lane south-west of our house and mind the dark; a torch may lie in a chest near the foot. Bring me six burrow tails.",
					choices: [{
						id: "cellar-yes-back",
						text: "I will see to it.",
						effect: "say"
					}]
				},
				{
					id: "cellar-thanks",
					line: "Six tails, and the cellar is quiet again. Keep these torches, you will need them below.",
					choices: [{
						id: "cellar-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "cellar-after",
					line: "The cellar is quiet. There are deeper holes on this island, though.",
					choices: [{
						id: "cellar-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "fight",
					line: "Walk up to the beast and strike until it falls. Back away and eat or drink when it bites hard.",
					choices: [{
						id: "loot",
						text: "And what it leaves behind?",
						effect: "say",
						next: "loot"
					}, {
						id: "fight-back",
						text: "I understand.",
						effect: "say"
					}]
				},
				{
					id: "loot",
					line: "Open the corpse and take what it carried into your backpack. Agnes the weaver will teach you to skin one.",
					choices: [{
						id: "loot-back",
						text: "Thank you, father.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "Work? There is always some on a farm.",
					choices: [
						{
							id: "ask",
							text: "What can I do?",
							effect: "quest-start",
							quest: "granary-rats",
							next: "ask-yes",
							requires: [{
								type: "level",
								min: 1
							}, {
								type: "quest",
								quest: "granary-rats",
								state: "none"
							}]
						},
						{
							id: "hand-in",
							text: "I have the five rat tails.",
							effect: "quest-done",
							quest: "granary-rats",
							next: "hand-in-thanks",
							requires: [{
								type: "quest",
								quest: "granary-rats",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the rats in the granary...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "granary-rats",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "There are rats in the granary, more than ever, and they come down from the north. Bring me five rat tails and I will count them.",
					choices: [{
						id: "ask-yes-back",
						text: "I will see to it.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "That is a fair count. The beasts are fleeing something in the north, I fear.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "They keep coming down from the north. Something is wrong up there.",
					choices: [{
						id: "after-ruth",
						text: "Who else needs a hand?",
						effect: "say",
						next: "ruth",
						requires: [{
							type: "quest",
							quest: "granary-rats",
							state: "done"
						}]
					}, {
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "ruth",
					line: "Ruth the miller, past the Crag on the Mill Road. She has rats of her own.",
					choices: [{
						id: "ruth-back",
						text: "I will look for her.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "martha",
			name: "Martha",
			look: {
				body: "woman",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"K",
						"J",
						"r",
						"R"
					],
					hair: [
						"V",
						"v",
						"w",
						"W"
					]
				}
			},
			line: "Come in, my dear, the kettle is on.",
			choices: [
				{
					id: "herbs",
					text: "Where do I find herbs?",
					effect: "say",
					next: "herbs"
				},
				{
					id: "work",
					text: "Do you need anything?",
					effect: "say",
					next: "work"
				},
				{
					id: "mend",
					text: "Is there more to healing?",
					effect: "say",
					next: "mend",
					requires: [{
						type: "level",
						min: 7
					}, {
						type: "quest",
						quest: "mothers-remedy",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "herbs",
					line: "Healing herbs grow in the meadow to the east, and they grow back. Pick only what you need.",
					choices: [
						{
							id: "brew",
							text: "And how do I brew them?",
							effect: "say",
							next: "brew"
						},
						{
							id: "teach-herbs",
							text: "Teach me, please. ({price} zloty)",
							effect: "teach",
							lesson: "herbalism",
							price: 10,
							next: "taught-herbs",
							requires: [
								{
									type: "level",
									min: 2
								},
								{
									type: "quest",
									quest: "granary-rats",
									state: "done"
								},
								{
									type: "quest",
									quest: "mothers-remedy",
									state: "none"
								}
							]
						},
						{
							id: "herbs-back",
							text: "Thank you, mother.",
							effect: "say"
						}
					]
				},
				{
					id: "taught-herbs",
					line: "Pick the leaf, leave the root. Three at my table, and a potion comes of them.",
					choices: [{
						id: "taught-herbs-back",
						text: "Thank you, mother.",
						effect: "say"
					}]
				},
				{
					id: "brew",
					line: "Use my table with three healing herbs in your backpack, and a health potion comes of them. Keep one in your quick slot for a bad moment.",
					choices: [{
						id: "teach-brewing",
						text: "Teach me to brew. ({price} zloty)",
						effect: "teach",
						lesson: "brewing",
						price: 10,
						next: "taught-brewing",
						requires: [
							{
								type: "level",
								min: 2
							},
							{
								type: "quest",
								quest: "granary-rats",
								state: "done"
							},
							{
								type: "quest",
								quest: "mothers-remedy",
								state: "none"
							},
							{
								type: "lesson",
								lesson: "herbalism"
							}
						]
					}, {
						id: "brew-back",
						text: "I will remember.",
						effect: "say"
					}]
				},
				{
					id: "taught-brewing",
					line: "Three leaves in the pot, and the fire kept low. Patience does the rest.",
					choices: [{
						id: "taught-brewing-back",
						text: "Thank you, mother.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "I may need a hand when the time is right.",
					choices: [
						{
							id: "ask",
							text: "What do you need?",
							effect: "quest-start",
							quest: "mothers-remedy",
							next: "ask-yes",
							requires: [
								{
									type: "level",
									min: 2
								},
								{
									type: "quest",
									quest: "granary-rats",
									state: "done"
								},
								{
									type: "quest",
									quest: "mothers-remedy",
									state: "none"
								}
							]
						},
						{
							id: "hand-in",
							text: "I have something for the remedy.",
							effect: "quest-done",
							quest: "mothers-remedy",
							next: "hand-in-thanks",
							stageNext: ["herbs-seen"],
							requires: [{
								type: "quest",
								quest: "mothers-remedy",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the remedy...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "mothers-remedy",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "The animals flee the north, and frightened folk fall ill. Pick three herbs in the meadow and show them to me.",
					choices: [{
						id: "ask-yes-back",
						text: "I will brew it.",
						effect: "say"
					}]
				},
				{
					id: "herbs-seen",
					line: "Good leaves, and the roots left whole. Now brew them at my table and bring me the potion.",
					choices: [{
						id: "herbs-seen-back",
						text: "I will brew it.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "Well brewed, my dear. Take these for the road.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "They say something on Watch Hill has stirred. I do not like it.",
					choices: [{
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "mend",
					line: "A potion heals slowly, my dear, and some hurts cannot wait. There is an older way, with the hands.",
					choices: [
						{
							id: "ask-mend",
							text: "Will you show me?",
							effect: "quest-start",
							quest: "hands-that-mend",
							next: "mend-yes",
							requires: [
								{
									type: "level",
									min: 7
								},
								{
									type: "quest",
									quest: "mothers-remedy",
									state: "done"
								},
								{
									type: "quest",
									quest: "hands-that-mend",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-mend",
							text: "I have the herbs for the charm.",
							effect: "quest-done",
							quest: "hands-that-mend",
							next: "mend-thanks",
							requires: [{
								type: "quest",
								quest: "hands-that-mend",
								state: "active"
							}]
						},
						{
							id: "mend-trade",
							text: "I have lost my charm.",
							effect: "trade",
							requires: [{
								type: "quest",
								quest: "hands-that-mend",
								state: "done"
							}]
						},
						{
							id: "mend-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "mend-yes",
					line: "Bring me five healing herbs from the meadow, fresh and whole. I shall tie them into a charm for you.",
					choices: [{
						id: "mend-yes-back",
						text: "I will bring them.",
						effect: "say"
					}]
				},
				{
					id: "mend-thanks",
					line: "Good leaves. Keep the charm in your quick slot and use it when you are hurt; it costs some mana.",
					choices: [{
						id: "mend-thanks-back",
						text: "Thank you, mother.",
						effect: "say"
					}]
				}
			],
			shop: {
				sells: [{
					item: "mending-charm",
					price: 60
				}],
				buys: []
			}
		},
		{
			id: "hanna",
			name: "Hanna",
			look: {
				body: "woman",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"h",
						"g",
						"G",
						"F"
					],
					hair: [
						"z",
						"y",
						"Y",
						"H"
					]
				}
			},
			line: "Hello! I know where everybody is.",
			choices: [{
				id: "where",
				text: "Where is everyone?",
				effect: "say",
				next: "places"
			}, {
				id: "bye",
				text: "Goodbye.",
				effect: "end"
			}],
			nodes: [
				{
					id: "places",
					line: "Do you mean home, the town, or the places outside it?",
					choices: [
						{
							id: "home",
							text: "At home.",
							effect: "say",
							next: "home"
						},
						{
							id: "town",
							text: "In the town.",
							effect: "say",
							next: "town"
						},
						{
							id: "outside",
							text: "Outside the town.",
							effect: "say",
							next: "outside"
						},
						{
							id: "places-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "home",
					line: "Mother is in the kitchen, and father is in the barn or the fields. Grandfather is at the pier by day.",
					choices: [{
						id: "home-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "town",
					line: "Brother Anselm lives in the chapel, north of the green. The reeve is across the High Street from the green, east of the chapel. The storehouse is west of the green.",
					choices: [{
						id: "market",
						text: "And the shops?",
						effect: "say",
						next: "market"
					}, {
						id: "town-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "market",
					line: "Helen sells at her stall on the green and lives by Pier Street. Agnes weaves in her house across the square; Jacob works at the smithy and lives beside it.",
					choices: [{
						id: "market-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "outside",
					line: "Simon has a hut by Fir Wood in the north-west. The quarry is in the north-east, and the herb meadow to the east.",
					choices: [
						{
							id: "maze",
							text: "Is there a maze anywhere?",
							effect: "say",
							next: "maze"
						},
						{
							id: "lookout",
							text: "Where is grandfather's lookout?",
							effect: "say",
							next: "lookout"
						},
						{
							id: "glade",
							text: "Is there any secret place?",
							effect: "say",
							next: "glade"
						},
						{
							id: "outside-back",
							text: "Thank you.",
							effect: "say"
						}
					]
				},
				{
					id: "maze",
					line: "Past the Crag, beside the old manor's walls, grows a hedge maze. Nobody I know has found the middle of it.",
					choices: [{
						id: "maze-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "lookout",
					line: "Grandfather talks of a lookout hill, far in the north-east beyond the Crag. He says you can see the whole coast from its top.",
					choices: [{
						id: "lookout-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "glade",
					line: "They say there is a glade in the east wood that has no path to it. If you ever find it, keep it to yourself.",
					choices: [{
						id: "glade-back",
						text: "I will.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "victor",
			name: "Old Victor",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"N",
						"A",
						"D",
						"m"
					],
					legs: [
						"N",
						"A",
						"D",
						"m"
					],
					hair: [
						"X",
						"T",
						"t",
						"s"
					]
				}
			},
			line: "There you are, child. The old boat still floats, and so do I.",
			choices: [
				{
					id: "sea",
					text: "Can I sail with you?",
					effect: "say",
					next: "sea"
				},
				{
					id: "ready",
					text: "I am ready to leave the island.",
					effect: "say",
					next: "mend",
					requires: [{
						type: "level",
						min: 8
					}]
				},
				{
					id: "tale",
					text: "Tell me a tale.",
					effect: "say",
					next: "tale"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "sea",
					line: "The sea is wide and I row it only once. My boat needs mending first; come back when you are level 8 and we shall see.",
					choices: [{
						id: "chart",
						text: "Is there anything you need first?",
						effect: "say",
						next: "chart",
						requires: [{
							type: "quest",
							quest: "grain-thieves",
							state: "done"
						}]
					}, {
						id: "sea-back",
						text: "I will wait.",
						effect: "say"
					}]
				},
				{
					id: "chart",
					line: "A boat is no use without a chart, and mine was my father's. It lies torn in pieces.",
					choices: [
						{
							id: "ask-chart",
							text: "I will look for the pieces.",
							effect: "quest-start",
							quest: "torn-chart",
							next: "chart-yes",
							requires: [
								{
									type: "level",
									min: 5
								},
								{
									type: "quest",
									quest: "grain-thieves",
									state: "done"
								},
								{
									type: "quest",
									quest: "torn-chart",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-chart",
							text: "I have the three chart scraps.",
							effect: "quest-done",
							quest: "torn-chart",
							next: "chart-thanks",
							requires: [{
								type: "quest",
								quest: "torn-chart",
								state: "active"
							}]
						},
						{
							id: "after-chart",
							text: "About the chart...",
							effect: "say",
							next: "chart-after",
							requires: [{
								type: "quest",
								quest: "torn-chart",
								state: "done"
							}]
						},
						{
							id: "chart-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "chart-yes",
					line: "My father's sea chart was torn in three and hidden past the Crag: on the lookout, on the lake's islet and in the old manor's maze. Bring me the pieces, and I will know the way out once my boat is mended.",
					choices: [{
						id: "chart-yes-back",
						text: "I will bring them.",
						effect: "say"
					}]
				},
				{
					id: "chart-thanks",
					line: "The three pieces fit. No fog will turn me round now; take my old cap and a few coins.",
					choices: [{
						id: "chart-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "chart-after",
					line: "The chart lies flat on my knee, and I read it every evening.",
					choices: [{
						id: "chart-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "tale",
					line: "I rowed the north shore when I was young. The hill was quiet then.",
					choices: [{
						id: "tale-back",
						text: "Thank you, grandfather.",
						effect: "say"
					}]
				},
				{
					id: "mend",
					line: "The keel of my boat is rotten, and I must mend it before I can sail on. Come back to me later.",
					choices: [{
						id: "voyage",
						text: "The boat is mended, take me across.",
						effect: "say",
						next: "warning",
						requires: [{
							type: "level",
							min: 100
						}]
					}, {
						id: "mend-back",
						text: "I will wait.",
						effect: "say"
					}]
				},
				{
					id: "warning",
					line: "I am too old to row back, mind. Whoever crosses cannot return, for the island is closed behind you.",
					choices: [{
						id: "depart",
						text: "Take me across.",
						effect: "depart",
						arrival: "gdonsk",
						requires: [{
							type: "level",
							min: 100
						}]
					}, {
						id: "stay",
						text: "I will stay a while longer.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "agnes",
			name: "Agnes",
			look: {
				body: "woman",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"c",
						"b",
						"B",
						"C"
					],
					sleeve: [
						"X",
						"i",
						"N",
						"A"
					],
					hair: [
						"M",
						"k",
						"k",
						"k"
					]
				}
			},
			line: "Welcome, child. Mind the loom, the thread tangles.",
			choices: [
				{
					id: "skin",
					text: "How do I skin a corpse?",
					effect: "say",
					next: "skin"
				},
				{
					id: "work",
					text: "Can I help?",
					effect: "say",
					next: "work"
				},
				{
					id: "silk",
					text: "Do you need silk?",
					effect: "say",
					next: "silk",
					requires: [{
						type: "quest",
						quest: "winter-jerkin",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "silk",
					line: "My loom is hungry for silk. The cave spiders in the Old Mine spin the finest there is.",
					choices: [
						{
							id: "ask-silk",
							text: "I will fetch some.",
							effect: "quest-start",
							quest: "silk-for-the-loom",
							next: "silk-yes",
							requires: [
								{
									type: "level",
									min: 5
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "silk-for-the-loom",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-silk",
							text: "I have the spider silk.",
							effect: "quest-done",
							quest: "silk-for-the-loom",
							next: "silk-thanks",
							requires: [{
								type: "quest",
								quest: "silk-for-the-loom",
								state: "active"
							}]
						},
						{
							id: "after-silk",
							text: "About the silk...",
							effect: "say",
							next: "silk-after",
							requires: [{
								type: "quest",
								quest: "silk-for-the-loom",
								state: "done"
							}]
						},
						{
							id: "silk-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "silk-yes",
					line: "Bring me four skeins of spider silk from the Old Mine under the quarry. Go with a light, for they bite from the dark.",
					choices: [{
						id: "silk-yes-back",
						text: "I will be careful.",
						effect: "say"
					}]
				},
				{
					id: "silk-thanks",
					line: "Soft and strong, just as I hoped. Here is a cap for your trouble.",
					choices: [{
						id: "silk-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "silk-after",
					line: "The new cloth is already on the loom.",
					choices: [{
						id: "silk-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "skin",
					line: "Use a fresh corpse and you take its hide, but only while it is fresh. A rat hide is small, yet four make a jerkin.",
					choices: [
						{
							id: "loom",
							text: "And the loom?",
							effect: "say",
							next: "loom"
						},
						{
							id: "skin-sell",
							text: "Will you buy hides and pelts?",
							effect: "trade"
						},
						{
							id: "teach-skin",
							text: "Teach me to skin. ({price} zloty)",
							effect: "teach",
							lesson: "skinning",
							price: 15,
							next: "taught-skin",
							requires: [
								{
									type: "level",
									min: 3
								},
								{
									type: "quest",
									quest: "granary-rats",
									state: "done"
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "none"
								}
							]
						},
						{
							id: "skin-back",
							text: "Thank you.",
							effect: "say"
						}
					]
				},
				{
					id: "taught-skin",
					line: "Fresh only. A clean cut, the way I taught my own hands.",
					choices: [{
						id: "taught-skin-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "loom",
					line: "Use my loom with four rat hides in your backpack and a hide jerkin comes of them. Wear it, and bites hurt less.",
					choices: [{
						id: "teach-loom",
						text: "Teach me to sew. ({price} zloty)",
						effect: "teach",
						lesson: "tailoring",
						price: 20,
						next: "taught-loom",
						requires: [
							{
								type: "level",
								min: 3
							},
							{
								type: "quest",
								quest: "mothers-remedy",
								state: "done"
							},
							{
								type: "quest",
								quest: "winter-jerkin",
								state: "none"
							}
						]
					}, {
						id: "loom-back",
						text: "I will try it.",
						effect: "say"
					}]
				},
				{
					id: "taught-loom",
					line: "Small stitches, even stitches. The loom does the rest.",
					choices: [{
						id: "taught-loom-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "There is always cloth to mend.",
					choices: [
						{
							id: "ask",
							text: "What do you need?",
							effect: "quest-start",
							quest: "winter-jerkin",
							next: "ask-yes",
							requires: [
								{
									type: "level",
									min: 3
								},
								{
									type: "quest",
									quest: "mothers-remedy",
									state: "done"
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "none"
								}
							]
						},
						{
							id: "hand-in",
							text: "I have something for the jerkin.",
							effect: "quest-done",
							quest: "winter-jerkin",
							next: "hand-in-thanks",
							stageNext: ["hides-seen"],
							requires: [{
								type: "quest",
								quest: "winter-jerkin",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the jerkin...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "winter-jerkin",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "The wind off the hill came early and cold. Skin four rats and show me the hides.",
					choices: [{
						id: "ask-yes-back",
						text: "I will make it.",
						effect: "say"
					}]
				},
				{
					id: "hides-seen",
					line: "Four good hides. Now sew them into a jerkin at my loom: small stitches, even stitches.",
					choices: [{
						id: "hides-seen-back",
						text: "I will sew it.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "A warm, sound jerkin. Simon says the boars are tearing up Fir Wood; they flee the hill, too.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "The wind off Watch Hill is cold and strange.",
					choices: [{
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			],
			shop: {
				sells: [],
				buys: [
					{
						item: "bear-hide",
						price: 7
					},
					{
						item: "hare-pelt",
						price: 2
					},
					{
						item: "adder-skin",
						price: 3
					},
					{
						item: "fox-pelt",
						price: 2
					}
				],
				purse: {
					cap: 100,
					refillGold: 1,
					refillEveryMs: 1e4
				}
			}
		},
		{
			id: "helen",
			name: "Helen",
			look: {
				body: "woman",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"E",
						"r",
						"R",
						"I"
					],
					hair: [
						"y",
						"Q",
						"I",
						"k"
					]
				}
			},
			line: "Welcome, child. Bread, cheese, and fair prices.",
			choices: [
				{
					id: "buying",
					text: "What do you buy?",
					effect: "say",
					next: "buying"
				},
				{
					id: "trade",
					text: "Let's trade.",
					effect: "trade"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [{
				id: "buying",
				line: "Tails, tusks, hides and pelts, spider silk and goblin ears, and fresh rat corpses. My purse is thin, so come back when it has filled.",
				choices: [{
					id: "buying-back",
					text: "Thank you.",
					effect: "say"
				}]
			}],
			shop: {
				sells: [
					{
						item: "bread",
						price: 6
					},
					{
						item: "cheese",
						price: 5
					},
					{
						item: "small-health-potion",
						price: 15
					},
					{
						item: "small-mana-potion",
						price: 15
					},
					{
						item: "torch",
						price: 12
					},
					{
						item: "oak-club",
						price: 90
					},
					{
						item: "ash-pitchfork",
						price: 180
					}
				],
				buys: [
					{
						item: "rat-tail",
						price: 1
					},
					{
						item: "rat-corpse",
						price: 5,
						freshOnly: !0
					},
					{
						item: "boar-tusk",
						price: 3
					},
					{
						item: "boar-hide",
						price: 4
					},
					{
						item: "wolf-pelt",
						price: 8
					},
					{
						item: "wolf-fang",
						price: 4
					},
					{
						item: "burrow-tail",
						price: 2
					},
					{
						item: "spider-silk",
						price: 5
					},
					{
						item: "goblin-ear",
						price: 6
					},
					{
						item: "cheese",
						price: 3
					},
					{
						item: "grey-fang",
						price: 10
					}
				],
				purse: {
					cap: 100,
					refillGold: 1,
					refillEveryMs: 1e4
				}
			}
		},
		{
			id: "simon",
			name: "Simon",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"V",
						"o",
						"u",
						"U"
					],
					sleeve: [
						"v",
						"w",
						"W",
						"x"
					],
					hair: [
						"y",
						"Q",
						"I",
						"k"
					]
				}
			},
			line: "Hail, child. Fir Wood is quiet today, mostly.",
			choices: [
				{
					id: "firs",
					text: "How do I cut firs?",
					effect: "say",
					next: "firs"
				},
				{
					id: "work",
					text: "Do you need help?",
					effect: "say",
					next: "work"
				},
				{
					id: "claws",
					text: "What of the bears?",
					effect: "say",
					next: "claws",
					requires: [{
						type: "quest",
						quest: "boars-in-the-wood",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "claws",
					line: "Bears have denned in a hollow under the north-west edge of the wood, and they grow bold. I split my logs with wedges made of their claws.",
					choices: [
						{
							id: "ask-claws",
							text: "I will hunt them.",
							effect: "quest-start",
							quest: "claws-for-simon",
							next: "claws-yes",
							requires: [
								{
									type: "level",
									min: 12
								},
								{
									type: "quest",
									quest: "boars-in-the-wood",
									state: "done"
								},
								{
									type: "quest",
									quest: "claws-for-simon",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-claws",
							text: "I have the bear claws.",
							effect: "quest-done",
							quest: "claws-for-simon",
							next: "claws-thanks",
							requires: [{
								type: "quest",
								quest: "claws-for-simon",
								state: "active"
							}]
						},
						{
							id: "after-claws",
							text: "About the bears...",
							effect: "say",
							next: "claws-after",
							requires: [{
								type: "quest",
								quest: "claws-for-simon",
								state: "done"
							}]
						},
						{
							id: "claws-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "claws-yes",
					line: "Go down by the hut path into the hollow, and bring me three bear claws. A bear bites hard, so go well fed.",
					choices: [{
						id: "claws-yes-back",
						text: "I will go.",
						effect: "say"
					}]
				},
				{
					id: "claws-thanks",
					line: "Three fine claws. Take these trousers; thorns will not tear them.",
					choices: [{
						id: "claws-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "claws-after",
					line: "The wood is quieter now. The bears will be back, as bears are.",
					choices: [{
						id: "claws-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "firs",
					line: "Use a fir tree and you take a log; the tree grows back in time. The more you cut, the better you cut.",
					choices: [
						{
							id: "logs",
							text: "What are logs for?",
							effect: "say",
							next: "logs"
						},
						{
							id: "hearths-ask",
							text: "Can I cut some for you?",
							effect: "say",
							next: "hearths",
							requires: [{
								type: "quest",
								quest: "winter-jerkin",
								state: "done"
							}]
						},
						{
							id: "teach-cutting",
							text: "Teach me to cut. ({price} zloty)",
							effect: "teach",
							lesson: "woodcutting",
							price: 25,
							next: "taught-cutting",
							requires: [
								{
									type: "level",
									min: 4
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "logs-for-the-hearths",
									state: "none"
								}
							]
						},
						{
							id: "firs-back",
							text: "Thank you.",
							effect: "say"
						}
					]
				},
				{
					id: "hearths",
					line: "The hearths of the town are always hungry.",
					choices: [
						{
							id: "ask-hearths",
							text: "I will cut them.",
							effect: "quest-start",
							quest: "logs-for-the-hearths",
							next: "hearths-yes",
							requires: [
								{
									type: "level",
									min: 4
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "logs-for-the-hearths",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-hearths",
							text: "I have the three logs.",
							effect: "quest-done",
							quest: "logs-for-the-hearths",
							next: "hearths-thanks",
							requires: [{
								type: "quest",
								quest: "logs-for-the-hearths",
								state: "active"
							}]
						},
						{
							id: "after-hearths",
							text: "About the hearths...",
							effect: "say",
							next: "hearths-after",
							requires: [{
								type: "quest",
								quest: "logs-for-the-hearths",
								state: "done"
							}]
						},
						{
							id: "hearths-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "hearths-yes",
					line: "The hearths of the town eat logs all winter. Cut three firs and bring me the logs.",
					choices: [{
						id: "hearths-yes-back",
						text: "I will begin.",
						effect: "say"
					}]
				},
				{
					id: "hearths-thanks",
					line: "Three good logs. Low, then across: that is how the axe goes.",
					choices: [{
						id: "hearths-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "hearths-after",
					line: "The hearths are warm. The firs grow back in time.",
					choices: [{
						id: "hearths-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "taught-cutting",
					line: "Low, then across. Let the axe do the work.",
					choices: [{
						id: "taught-cutting-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "logs",
					line: "The smith needs them at his forge, and the joiner for his planks. Fire eats them, too.",
					choices: [{
						id: "logs-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "The wood is never done.",
					choices: [
						{
							id: "ask",
							text: "What is the trouble?",
							effect: "quest-start",
							quest: "boars-in-the-wood",
							next: "ask-yes",
							requires: [
								{
									type: "level",
									min: 4
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "boars-in-the-wood",
									state: "none"
								}
							]
						},
						{
							id: "hand-in",
							text: "I have the four boar tusks.",
							effect: "quest-done",
							quest: "boars-in-the-wood",
							next: "hand-in-thanks",
							requires: [{
								type: "quest",
								quest: "boars-in-the-wood",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the boars...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "boars-in-the-wood",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "Boars from the hill are tearing up my firs. Bring me four of their tusks.",
					choices: [{
						id: "ask-yes-back",
						text: "I will hunt them.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "Four good tusks; something drove them down from the hill.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "Jacob is worried about the old gate. Go and see him.",
					choices: [{
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "jacob",
			name: "Jacob",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"v",
						"w",
						"W",
						"x"
					],
					belt: [
						"S",
						"m",
						"M",
						"k"
					],
					hair: [
						"M",
						"k",
						"k",
						"k"
					]
				}
			},
			line: "Come in, child. Bring me two of a kind and some coins, and I will make one better piece of them.",
			choices: [
				{
					id: "ore",
					text: "How do I mine ore?",
					effect: "say",
					next: "ore"
				},
				{
					id: "work",
					text: "Do you need iron?",
					effect: "say",
					next: "work"
				},
				{
					id: "merge",
					text: "Let's merge two pieces.",
					effect: "merge",
					requires: [{
						type: "lesson",
						lesson: "merging"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "ore",
					line: "Use an iron ore rock in the quarry and you take ore; the rock grows back in time. Wolves roam there, so go ready.",
					choices: [
						{
							id: "forge",
							text: "And the forge?",
							effect: "say",
							next: "forge"
						},
						{
							id: "teach-mining",
							text: "Teach me to mine. ({price} zloty)",
							effect: "teach",
							lesson: "mining",
							price: 30,
							next: "taught-mining",
							requires: [
								{
									type: "level",
									min: 5
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "iron-for-the-gate",
									state: "none"
								}
							]
						},
						{
							id: "ore-back",
							text: "Thank you.",
							effect: "say"
						}
					]
				},
				{
					id: "taught-mining",
					line: "Hold the pick so, and strike where the rock glints.",
					choices: [{
						id: "taught-mining-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "forge",
					line: "Use my forge with three iron ore and two logs in your backpack and an iron shield comes of them. Two equal pieces and coins, and I merge them into one better. I sell blades and maces too, and buy what the hunt leaves.",
					choices: [
						{
							id: "forge-sell",
							text: "What do you sell and buy?",
							effect: "trade"
						},
						{
							id: "teach-smithing",
							text: "Teach me to forge. ({price} zloty)",
							effect: "teach",
							lesson: "smithing",
							price: 40,
							next: "taught-smithing",
							requires: [
								{
									type: "level",
									min: 5
								},
								{
									type: "quest",
									quest: "boars-in-the-wood",
									state: "done"
								},
								{
									type: "quest",
									quest: "iron-for-the-gate",
									state: "none"
								}
							]
						},
						{
							id: "teach-merging",
							text: "Show me how two become one. ({price} zloty)",
							effect: "teach",
							lesson: "merging",
							price: 50,
							next: "taught-merging",
							requires: [
								{
									type: "level",
									min: 5
								},
								{
									type: "quest",
									quest: "boars-in-the-wood",
									state: "done"
								},
								{
									type: "quest",
									quest: "iron-for-the-gate",
									state: "none"
								}
							]
						},
						{
							id: "forge-back",
							text: "I see.",
							effect: "say"
						}
					]
				},
				{
					id: "taught-merging",
					line: "Two of a kind, a few coins, and the fire does the rest.",
					choices: [{
						id: "taught-merging-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "taught-smithing",
					line: "Heat it, hammer it, and watch the colour.",
					choices: [{
						id: "taught-smithing-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "The forge is never idle.",
					choices: [
						{
							id: "ask",
							text: "What do you need?",
							effect: "quest-start",
							quest: "iron-for-the-gate",
							next: "ask-yes",
							requires: [
								{
									type: "level",
									min: 5
								},
								{
									type: "quest",
									quest: "boars-in-the-wood",
									state: "done"
								},
								{
									type: "quest",
									quest: "iron-for-the-gate",
									state: "none"
								}
							]
						},
						{
							id: "hand-in",
							text: "I have something for the gate.",
							effect: "quest-done",
							quest: "iron-for-the-gate",
							next: "hand-in-thanks",
							stageNext: ["ore-seen"],
							requires: [{
								type: "quest",
								quest: "iron-for-the-gate",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the gate...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "iron-for-the-gate",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "The hill road needs a gate that holds. Mine three ore at the quarry and show it to me; mind the wolves.",
					choices: [{
						id: "ask-yes-back",
						text: "I will forge it.",
						effect: "say"
					}]
				},
				{
					id: "ore-seen",
					line: "Good ore; it rings true. Now forge it with two logs at my forge into an iron shield.",
					choices: [{
						id: "ore-seen-back",
						text: "I will forge it.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "Heavy and true. Take this plank shield for it; I have made it a little better. Come, I will show you how two pieces become one.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "The gate will hold, I think. Brother Anselm is worried about the ruin.",
					choices: [{
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			],
			smith: { feePercent: 50 },
			shop: {
				sells: [
					{
						item: "flint-dagger",
						price: 100
					},
					{
						item: "iron-cleaver",
						price: 200
					},
					{
						item: "studded-mace",
						price: 400
					},
					{
						item: "steel-dirk",
						price: 450
					}
				],
				buys: [
					{
						item: "bear-claw",
						price: 8
					},
					{
						item: "warg-fang",
						price: 12
					},
					{
						item: "troll-tooth",
						price: 20
					},
					{
						item: "horn-fragment",
						price: 30
					}
				],
				purse: {
					cap: 150,
					refillGold: 1,
					refillEveryMs: 1e4
				}
			}
		},
		{
			id: "nicholas",
			name: "Nicholas",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"L",
						"n",
						"a",
						"l"
					],
					belt: [
						"z",
						"y",
						"Y",
						"H"
					],
					legs: [
						"v",
						"w",
						"W",
						"x"
					],
					hair: [
						"z",
						"y",
						"Y",
						"H"
					]
				}
			},
			line: "Good day, child. I keep the book of the houses and the rent.",
			choices: [
				{
					id: "house",
					text: "How do I buy a house?",
					effect: "say",
					next: "house"
				},
				{
					id: "store",
					text: "What of the storehouse?",
					effect: "say",
					next: "store"
				},
				{
					id: "ledger",
					text: "Does the reeve need help?",
					effect: "say",
					next: "ledger"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "ledger",
					line: "My old rent ledger was lost in the Old Mine under the quarry, and the roll cannot be mended without it. It lies in a chest at the far end, they say.",
					choices: [
						{
							id: "ask-ledger",
							text: "I will look for it.",
							effect: "quest-start",
							quest: "reeve-ledger",
							next: "ledger-yes",
							requires: [{
								type: "level",
								min: 4
							}, {
								type: "quest",
								quest: "reeve-ledger",
								state: "none"
							}]
						},
						{
							id: "hand-in-ledger",
							text: "I have the ledger.",
							effect: "quest-done",
							quest: "reeve-ledger",
							next: "ledger-thanks",
							requires: [{
								type: "quest",
								quest: "reeve-ledger",
								state: "active"
							}]
						},
						{
							id: "more-ledger",
							text: "Any more work for me?",
							effect: "say",
							next: "bounty",
							requires: [{
								type: "quest",
								quest: "reeve-ledger",
								state: "done"
							}]
						},
						{
							id: "ledger-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ledger-yes",
					line: "Take a light into the mine and search its far end. Bring me the ledger, and I will pay you well.",
					choices: [{
						id: "ledger-yes-back",
						text: "I will find it.",
						effect: "say"
					}]
				},
				{
					id: "ledger-thanks",
					line: "My ledger, a little damp but whole. Take this vest, and my thanks.",
					choices: [{
						id: "ledger-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "bounty",
					line: "Goblins have dug in beyond the mine, and they rob the carts. The reeve pays for their ears.",
					choices: [
						{
							id: "ask-bounty",
							text: "I will take the bounty.",
							effect: "quest-start",
							quest: "goblin-bounty",
							next: "bounty-yes",
							requires: [
								{
									type: "level",
									min: 8
								},
								{
									type: "quest",
									quest: "reeve-ledger",
									state: "done"
								},
								{
									type: "quest",
									quest: "goblin-bounty",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-bounty",
							text: "I have the goblin ears.",
							effect: "quest-done",
							quest: "goblin-bounty",
							next: "bounty-thanks",
							requires: [{
								type: "quest",
								quest: "goblin-bounty",
								state: "active"
							}]
						},
						{
							id: "after-bounty",
							text: "About the goblins...",
							effect: "say",
							next: "bounty-after",
							requires: [{
								type: "quest",
								quest: "goblin-bounty",
								state: "done"
							}]
						},
						{
							id: "bounty-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "bounty-yes",
					line: "The warren lies below the mine; follow the stairs at its far end. Bring me six goblin ears.",
					choices: [{
						id: "bounty-yes-back",
						text: "I will see to it.",
						effect: "say"
					}]
				},
				{
					id: "bounty-thanks",
					line: "Six ears, counted twice. Take this shield and your pay.",
					choices: [{
						id: "bounty-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "bounty-after",
					line: "The carts roll safer now. They say goblins have dug up into the old abbey far in the east, too.",
					choices: [{
						id: "bounty-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "house",
					line: "A house nobody owns keeps its door open: step inside and talk to the house guide, from 8:00 to 20:00. The price is taken from your backpack.",
					choices: [{
						id: "inside",
						text: "And inside?",
						effect: "say",
						next: "inside"
					}, {
						id: "house-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "inside",
					line: "A house has a chest to keep things in and a bed to rest in. The rent falls due each month, and a house left unpaid is lost.",
					choices: [{
						id: "inside-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "store",
					line: "The storehouse has six chests, and each one opens your own depot, whichever you choose. What you leave there is yours in any town.",
					choices: [{
						id: "store-back",
						text: "Thank you.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "anselm",
			name: "Brother Anselm",
			look: {
				body: "man",
				parts: [
					"hood",
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"v",
						"w",
						"W",
						"x"
					],
					sleeve: [
						"v",
						"w",
						"W",
						"x"
					],
					hair: [
						"t",
						"s",
						"S",
						"m"
					]
				}
			},
			line: "Peace, child. The chapel is open to all.",
			choices: [
				{
					id: "chapel",
					text: "What is the chapel for?",
					effect: "say",
					next: "chapel"
				},
				{
					id: "work",
					text: "Can I be of service?",
					effect: "say",
					next: "work"
				},
				{
					id: "bones",
					text: "What of the barrow?",
					effect: "say",
					next: "bones",
					requires: [{
						type: "quest",
						quest: "the-hill-wakes",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "bones",
					line: "Beneath the ruin lies an old barrow, and its dead walk again. I would lay them to rest, but I need what they leave behind.",
					choices: [
						{
							id: "ask-bones",
							text: "I will go down.",
							effect: "quest-start",
							quest: "bones-under-the-hill",
							next: "bones-yes",
							requires: [
								{
									type: "level",
									min: 10
								},
								{
									type: "quest",
									quest: "the-hill-wakes",
									state: "done"
								},
								{
									type: "quest",
									quest: "bones-under-the-hill",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-bones",
							text: "I have the bone dust.",
							effect: "quest-done",
							quest: "bones-under-the-hill",
							next: "bones-thanks",
							requires: [{
								type: "quest",
								quest: "bones-under-the-hill",
								state: "active"
							}]
						},
						{
							id: "after-bones",
							text: "About the barrow...",
							effect: "say",
							next: "bones-after",
							requires: [{
								type: "quest",
								quest: "bones-under-the-hill",
								state: "done"
							}]
						},
						{
							id: "bones-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "bones-yes",
					line: "The stairs are inside the ruin on Watch Hill. Bring me five handfuls of bone dust, and I will lay it in the chapel ground.",
					choices: [{
						id: "bones-yes-back",
						text: "I will bring it.",
						effect: "say"
					}]
				},
				{
					id: "bones-thanks",
					line: "The dust will rest in hallowed ground. Take this cap, child, and my blessing.",
					choices: [{
						id: "bones-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "bones-after",
					line: "The barrow is quieter, and the dead rest easier.",
					choices: [{
						id: "bones-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "chapel",
					line: "Here you rest, and here you wake if you fall in the wild. A fall costs you, so be careful.",
					choices: [
						{
							id: "chapel-sell",
							text: "Do you take what the dead leave?",
							effect: "trade"
						},
						{
							id: "chapel-dim",
							text: "It is dim in here, brother.",
							effect: "say",
							next: "light",
							requires: [{
								type: "level",
								min: 5
							}]
						},
						{
							id: "chapel-abbey",
							text: "Did the chapel ever lose a book?",
							effect: "say",
							next: "abbey",
							requires: [{
								type: "quest",
								quest: "wolves-on-the-ridge",
								state: "done"
							}]
						},
						{
							id: "chapel-back",
							text: "Thank you, brother.",
							effect: "say"
						}
					]
				},
				{
					id: "light",
					line: "The lamps burn low, and the nights are long. A little light would make the chapel kinder.",
					choices: [
						{
							id: "ask-light",
							text: "I can bring you torches.",
							effect: "quest-start",
							quest: "a-light-for-the-chapel",
							next: "light-yes",
							requires: [{
								type: "level",
								min: 5
							}, {
								type: "quest",
								quest: "a-light-for-the-chapel",
								state: "none"
							}]
						},
						{
							id: "hand-in-light",
							text: "I have the torches.",
							effect: "quest-done",
							quest: "a-light-for-the-chapel",
							next: "light-thanks",
							requires: [{
								type: "quest",
								quest: "a-light-for-the-chapel",
								state: "active"
							}]
						},
						{
							id: "after-light",
							text: "About the light...",
							effect: "say",
							next: "light-after",
							requires: [{
								type: "quest",
								quest: "a-light-for-the-chapel",
								state: "done"
							}]
						},
						{
							id: "light-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "light-yes",
					line: "Two torches would do, and Helen sells them at her stall on the green. Bring them to me, and I shall repay you.",
					choices: [{
						id: "light-yes-back",
						text: "I will fetch them.",
						effect: "say"
					}]
				},
				{
					id: "light-thanks",
					line: "Warm and bright, thank you. Take these coins and this hazel wand, child: it throws a spark of the chapel's own light.",
					choices: [{
						id: "light-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "light-after",
					line: "The chapel is bright now. Hold the wand in your quick slot, and it will cost you a little mana.",
					choices: [{
						id: "light-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "abbey",
					line: "The first book of our chapel was left behind when the old abbey fell. I have longed to read it again.",
					choices: [
						{
							id: "ask-abbey",
							text: "I will search for it.",
							effect: "quest-start",
							quest: "abbey-book",
							next: "abbey-yes",
							requires: [
								{
									type: "level",
									min: 7
								},
								{
									type: "quest",
									quest: "wolves-on-the-ridge",
									state: "done"
								},
								{
									type: "quest",
									quest: "abbey-book",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-abbey",
							text: "I have the abbey psalter.",
							effect: "quest-done",
							quest: "abbey-book",
							next: "abbey-thanks",
							requires: [{
								type: "quest",
								quest: "abbey-book",
								state: "active"
							}]
						},
						{
							id: "after-abbey",
							text: "About the old book...",
							effect: "say",
							next: "abbey-after",
							requires: [{
								type: "quest",
								quest: "abbey-book",
								state: "done"
							}]
						},
						{
							id: "abbey-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "abbey-yes",
					line: "The old abbey in the south-east kept the first book of our chapel. Goblins hold the ruin now; the psalter lies in the undercroft.",
					choices: [{
						id: "abbey-yes-back",
						text: "I will go with a light.",
						effect: "say"
					}]
				},
				{
					id: "abbey-thanks",
					line: "The psalter, whole! The brothers who wrote it would bless you; wear these, the cloth is good.",
					choices: [{
						id: "abbey-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "abbey-after",
					line: "The psalter lies on the chapel desk, and the brothers read from it each morning.",
					choices: [{
						id: "abbey-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "There may be a task for the ready.",
					choices: [
						{
							id: "ask",
							text: "What troubles you?",
							effect: "quest-start",
							quest: "the-hill-wakes",
							next: "ask-yes",
							requires: [
								{
									type: "level",
									min: 7
								},
								{
									type: "quest",
									quest: "iron-for-the-gate",
									state: "done"
								},
								{
									type: "quest",
									quest: "the-hill-wakes",
									state: "none"
								}
							]
						},
						{
							id: "hand-in",
							text: "I have a shard of the warden.",
							effect: "quest-done",
							quest: "the-hill-wakes",
							next: "hand-in-thanks",
							requires: [{
								type: "quest",
								quest: "the-hill-wakes",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the hill...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "the-hill-wakes",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "Something in the ruin on Watch Hill has stirred, and a stone warden guards it. Bring me a shard of it, that I may learn what wakes.",
					choices: [{
						id: "ask-yes-back",
						text: "I will bring one.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "A cold shard of old stone. The hill only kept its watch; take this charm, and this old fork of the keepers.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "Old Victor waits at the pier, when you are ready to leave.",
					choices: [{
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			],
			shop: {
				sells: [],
				buys: [{
					item: "bone-dust",
					price: 5
				}],
				purse: {
					cap: 100,
					refillGold: 1,
					refillEveryMs: 1e4
				}
			}
		},
		{
			id: "edda",
			name: "Edda",
			look: {
				body: "woman",
				parts: [
					"hood",
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"N",
						"A",
						"D",
						"m"
					],
					sleeve: [
						"N",
						"A",
						"D",
						"m"
					],
					hair: [
						"t",
						"s",
						"S",
						"m"
					]
				}
			},
			line: "Few climb this far. The mountain keeps its own counsel, and so do I.",
			choices: [
				{
					id: "mountain",
					text: "What is this mountain?",
					effect: "say",
					next: "mountain"
				},
				{
					id: "work",
					text: "Do you need help?",
					effect: "say",
					next: "work"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "mountain",
					line: "Crown Crag, the old watch of the isle. Beasts and worse live on it and beneath it.",
					choices: [{
						id: "mountain-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "I have little use for visitors, but I can use a strong arm.",
					choices: [
						{
							id: "ask-warg",
							text: "What do you need?",
							effect: "quest-start",
							quest: "warg-trail",
							next: "warg-yes",
							requires: [{
								type: "level",
								min: 14
							}, {
								type: "quest",
								quest: "warg-trail",
								state: "none"
							}]
						},
						{
							id: "hand-in-warg",
							text: "I have the warg fangs.",
							effect: "quest-done",
							quest: "warg-trail",
							next: "warg-thanks",
							requires: [{
								type: "quest",
								quest: "warg-trail",
								state: "active"
							}]
						},
						{
							id: "more-work",
							text: "Is there more?",
							effect: "say",
							next: "more",
							requires: [{
								type: "quest",
								quest: "warg-trail",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "warg-yes",
					line: "Wargs hunt on the slopes above, and they thin my herd of goats. Bring me four of their fangs.",
					choices: [{
						id: "warg-yes-back",
						text: "I will hunt them.",
						effect: "say"
					}]
				},
				{
					id: "warg-thanks",
					line: "Sharp and clean. Take this cap, and a little coin.",
					choices: [{
						id: "warg-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "more",
					line: "The wargs were only the start. A stone maze lies beneath the isle, and horned guards walk it.",
					choices: [
						{
							id: "ask-maze",
							text: "What would you have me do?",
							effect: "quest-start",
							quest: "the-maze",
							next: "maze-yes",
							requires: [
								{
									type: "level",
									min: 17
								},
								{
									type: "quest",
									quest: "warg-trail",
									state: "done"
								},
								{
									type: "quest",
									quest: "the-maze",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-maze",
							text: "I have the horn fragments.",
							effect: "quest-done",
							quest: "the-maze",
							next: "maze-thanks",
							requires: [{
								type: "quest",
								quest: "the-maze",
								state: "active"
							}]
						},
						{
							id: "further-work",
							text: "And after that?",
							effect: "say",
							next: "further",
							requires: [{
								type: "quest",
								quest: "the-maze",
								state: "done"
							}]
						},
						{
							id: "more-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "maze-yes",
					line: "The maze lies under the mine and the warren, at the end of the deep stairs. Bring me three fragments of the guards' horned helms.",
					choices: [{
						id: "maze-yes-back",
						text: "I will find my way.",
						effect: "say"
					}]
				},
				{
					id: "maze-thanks",
					line: "So they are real. These trousers should serve you better than they served me.",
					choices: [{
						id: "maze-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "further",
					line: "The guards serve something that sits at the top of the crag. It wears a cairn of stones for a crown.",
					choices: [
						{
							id: "ask-cairn",
							text: "I will face it.",
							effect: "quest-start",
							quest: "cairn-lord",
							next: "cairn-yes",
							requires: [
								{
									type: "level",
									min: 19
								},
								{
									type: "quest",
									quest: "the-maze",
									state: "done"
								},
								{
									type: "quest",
									quest: "cairn-lord",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-cairn",
							text: "I have the cairn seal.",
							effect: "quest-done",
							quest: "cairn-lord",
							next: "cairn-thanks",
							requires: [{
								type: "quest",
								quest: "cairn-lord",
								state: "active"
							}]
						},
						{
							id: "after-cairn",
							text: "About the cairn lord...",
							effect: "say",
							next: "cairn-after",
							requires: [{
								type: "quest",
								quest: "cairn-lord",
								state: "done"
							}]
						},
						{
							id: "further-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "cairn-yes",
					line: "Climb the stairs at the foot of the crag, past the wargs, to the summit. Bring me the seal it carries, and be ready to fall back.",
					choices: [{
						id: "cairn-yes-back",
						text: "I will be ready.",
						effect: "say"
					}]
				},
				{
					id: "cairn-thanks",
					line: "The seal, and you walk back down on your own feet. Keep this vest and the coin; you have earned both.",
					choices: [{
						id: "cairn-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "cairn-after",
					line: "The crag is quiet for now. Such things grow back, in time.",
					choices: [{
						id: "cairn-after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "greta",
			name: "Greta",
			look: {
				body: "woman",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"z",
						"y",
						"Y",
						"H"
					],
					hair: [
						"x",
						"x",
						"k",
						"k"
					]
				}
			},
			line: "Welcome in. Sit where you like; there is bread and cheese for anyone who is hungry.",
			choices: [{
				id: "trade",
				text: "Let's trade.",
				effect: "trade"
			}, {
				id: "bye",
				text: "Goodbye.",
				effect: "end"
			}],
			shop: {
				sells: [{
					item: "bread",
					price: 6
				}, {
					item: "cheese",
					price: 5
				}],
				buys: []
			}
		},
		{
			id: "osric",
			name: "Osric",
			look: {
				body: "man",
				parts: [
					"hood",
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"h",
						"g",
						"G",
						"F"
					],
					sleeve: [
						"h",
						"g",
						"G",
						"F"
					],
					legs: [
						"v",
						"w",
						"W",
						"x"
					],
					hair: [
						"y",
						"Q",
						"I",
						"k"
					]
				}
			},
			line: "Quiet, friend. A deer hears a boot from a long way off.",
			choices: [
				{
					id: "stalk",
					text: "How do I stalk game?",
					effect: "say",
					next: "stalk"
				},
				{
					id: "work",
					text: "Can I help you?",
					effect: "say",
					next: "work"
				},
				{
					id: "trade",
					text: "Do you sell a sling?",
					effect: "trade",
					requires: [{
						type: "level",
						min: 6
					}, {
						type: "quest",
						quest: "venison-for-the-larder",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "stalk",
					line: "Go low and slow, and wear nothing bright. A creature that does not see you cannot run from you.",
					choices: [{
						id: "teach-sneaking",
						text: "Teach me to stalk. ({price} zloty)",
						effect: "teach",
						lesson: "sneaking",
						price: 40,
						next: "taught-sneaking",
						requires: [
							{
								type: "level",
								min: 6
							},
							{
								type: "quest",
								quest: "iron-for-the-gate",
								state: "done"
							},
							{
								type: "quest",
								quest: "venison-for-the-larder",
								state: "none"
							}
						]
					}, {
						id: "stalk-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "taught-sneaking",
					line: "Slow and low. Dark things on your back, and the deer will never lift a head.",
					choices: [{
						id: "taught-sneaking-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "work",
					line: "My larder is bare, and the deer keep out of reach.",
					choices: [
						{
							id: "ask",
							text: "Can I fill it for you?",
							effect: "quest-start",
							quest: "venison-for-the-larder",
							next: "ask-yes",
							requires: [
								{
									type: "level",
									min: 6
								},
								{
									type: "quest",
									quest: "iron-for-the-gate",
									state: "done"
								},
								{
									type: "quest",
									quest: "venison-for-the-larder",
									state: "none"
								}
							]
						},
						{
							id: "hand-in",
							text: "I have venison for you.",
							effect: "quest-done",
							quest: "venison-for-the-larder",
							next: "hand-in-thanks",
							stageNext: ["venison-seen"],
							requires: [{
								type: "quest",
								quest: "venison-for-the-larder",
								state: "active"
							}]
						},
						{
							id: "after",
							text: "About the larder...",
							effect: "say",
							next: "after",
							requires: [{
								type: "quest",
								quest: "venison-for-the-larder",
								state: "done"
							}]
						},
						{
							id: "work-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ask-yes",
					line: "Creep up on a deer and show me its venison. Then bring me three in all, and the larder is full.",
					choices: [{
						id: "ask-yes-back",
						text: "I will hunt them.",
						effect: "say"
					}]
				},
				{
					id: "venison-seen",
					line: "Clean meat. Now bring me three venison in all.",
					choices: [{
						id: "venison-seen-back",
						text: "I will bring them.",
						effect: "say"
					}]
				},
				{
					id: "hand-in-thanks",
					line: "Three fine haunches. Take these coins and this jerkin: dark and soft, a hunter's friend.",
					choices: [{
						id: "thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "after",
					line: "The larder is full. Stay low and the wood will hold few surprises for you.",
					choices: [{
						id: "after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			],
			shop: {
				sells: [{
					item: "sling",
					price: 40
				}, {
					item: "pebble",
					price: 1
				}],
				buys: []
			}
		},
		{
			id: "ruth",
			name: "Ruth",
			look: {
				body: "woman",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"X",
						"i",
						"N",
						"A"
					],
					sleeve: [
						"v",
						"w",
						"W",
						"x"
					],
					belt: [
						"z",
						"y",
						"Y",
						"H"
					],
					hair: [
						"u",
						"U",
						"x",
						"k"
					]
				}
			},
			line: "Mind the flour, it gets into everything. Welcome to the old mill.",
			choices: [
				{
					id: "mill",
					text: "What is this mill?",
					effect: "say",
					next: "mill"
				},
				{
					id: "grain",
					text: "Do you need a hand?",
					effect: "say",
					next: "grain"
				},
				{
					id: "ridge",
					text: "What of the Ridge Way?",
					effect: "say",
					next: "ridge",
					requires: [{
						type: "quest",
						quest: "grain-thieves",
						state: "done"
					}]
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "mill",
					line: "This mill ground the grain of the whole east once. I keep what is left of it, and the granary beside it.",
					choices: [{
						id: "mill-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "grain",
					line: "Flour does not keep when the rats find the sacks.",
					choices: [
						{
							id: "ask-grain",
							text: "I can chase them out.",
							effect: "quest-start",
							quest: "grain-thieves",
							next: "grain-yes",
							requires: [
								{
									type: "level",
									min: 3
								},
								{
									type: "quest",
									quest: "granary-rats",
									state: "done"
								},
								{
									type: "quest",
									quest: "grain-thieves",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-grain",
							text: "I have the six rat tails.",
							effect: "quest-done",
							quest: "grain-thieves",
							next: "grain-thanks",
							requires: [{
								type: "quest",
								quest: "grain-thieves",
								state: "active"
							}]
						},
						{
							id: "after-grain",
							text: "About the grain thieves...",
							effect: "say",
							next: "grain-after",
							requires: [{
								type: "quest",
								quest: "grain-thieves",
								state: "done"
							}]
						},
						{
							id: "grain-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "grain-yes",
					line: "Rats have got into my granary, and they eat more than I grind. Bring me six of their tails and you shall have bread.",
					choices: [{
						id: "grain-yes-back",
						text: "I will see to it.",
						effect: "say"
					}]
				},
				{
					id: "grain-thanks",
					line: "Six tails, and the sacks are safe for a while. Here is bread from my own flour.",
					choices: [{
						id: "grain-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "grain-after",
					line: "The sacks stay full since you came by. My thanks again.",
					choices: [{
						id: "grain-after-back",
						text: "I see.",
						effect: "say"
					}]
				},
				{
					id: "ridge",
					line: "The Ridge Way runs north of the meadows, and my carts must use it.",
					choices: [
						{
							id: "ask-ridge",
							text: "I will deal with the wolves.",
							effect: "quest-start",
							quest: "wolves-on-the-ridge",
							next: "ridge-yes",
							requires: [
								{
									type: "level",
									min: 6
								},
								{
									type: "quest",
									quest: "grain-thieves",
									state: "done"
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "wolves-on-the-ridge",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-ridge",
							text: "I have the four wolf pelts.",
							effect: "quest-done",
							quest: "wolves-on-the-ridge",
							next: "ridge-thanks",
							requires: [{
								type: "quest",
								quest: "wolves-on-the-ridge",
								state: "active"
							}]
						},
						{
							id: "after-ridge",
							text: "About the wolves...",
							effect: "say",
							next: "ridge-after",
							requires: [{
								type: "quest",
								quest: "wolves-on-the-ridge",
								state: "done"
							}]
						},
						{
							id: "ridge-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "ridge-yes",
					line: "Wolves come down from the lookout and chase my cart on the Ridge Way. Bring me four of their pelts, and the carters will know the road is safe.",
					choices: [{
						id: "ridge-yes-back",
						text: "I will bring them.",
						effect: "say"
					}]
				},
				{
					id: "ridge-thanks",
					line: "Four pelts, and the carters will drink to you. Take these potions, the road is long.",
					choices: [{
						id: "ridge-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "ridge-after",
					line: "The carts roll quietly on the Ridge Way now.",
					choices: [{
						id: "ridge-after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "bram",
			name: "Bram",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"c",
						"b",
						"S",
						"m"
					],
					sleeve: [
						"c",
						"b",
						"S",
						"m"
					],
					legs: [
						"S",
						"m",
						"M",
						"k"
					],
					hair: [
						"t",
						"s",
						"S",
						"m"
					]
				}
			},
			line: "Mind the nets. They snag more boots than fish.",
			choices: [
				{
					id: "who",
					text: "Who are you?",
					effect: "say",
					next: "who"
				},
				{
					id: "hand",
					text: "Do you need a hand?",
					effect: "say",
					next: "hand"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [
				{
					id: "who",
					line: "Bram, and I keep the jetty and mend the nets. The islet is a short walk on planks.",
					choices: [{
						id: "who-back",
						text: "Thank you.",
						effect: "say"
					}]
				},
				{
					id: "hand",
					line: "The fen creeps closer to my door every spring.",
					choices: [
						{
							id: "ask-adders",
							text: "I can thin out the adders.",
							effect: "quest-start",
							quest: "snakes-in-the-reeds",
							next: "adders-yes",
							requires: [
								{
									type: "level",
									min: 4
								},
								{
									type: "quest",
									quest: "grain-thieves",
									state: "done"
								},
								{
									type: "quest",
									quest: "winter-jerkin",
									state: "done"
								},
								{
									type: "quest",
									quest: "snakes-in-the-reeds",
									state: "none"
								}
							]
						},
						{
							id: "hand-in-adders",
							text: "I have the five adder skins.",
							effect: "quest-done",
							quest: "snakes-in-the-reeds",
							next: "adders-thanks",
							requires: [{
								type: "quest",
								quest: "snakes-in-the-reeds",
								state: "active"
							}]
						},
						{
							id: "after-adders",
							text: "About the adders...",
							effect: "say",
							next: "adders-after",
							requires: [{
								type: "quest",
								quest: "snakes-in-the-reeds",
								state: "done"
							}]
						},
						{
							id: "hand-back",
							text: "Never mind.",
							effect: "say"
						}
					]
				},
				{
					id: "adders-yes",
					line: "Adders nest in the fen and bite my legs while I mend the nets. Skin five of them and I will see you dressed for wet ground.",
					choices: [{
						id: "adders-yes-back",
						text: "I will bring them.",
						effect: "say"
					}]
				},
				{
					id: "adders-thanks",
					line: "Five good skins. These trousers have kept many a fisherman dry.",
					choices: [{
						id: "adders-thanks-back",
						text: "Glad to help.",
						effect: "say"
					}]
				},
				{
					id: "adders-after",
					line: "The reeds are quieter now.",
					choices: [{
						id: "adders-after-back",
						text: "I see.",
						effect: "say"
					}]
				}
			]
		},
		{
			id: "postman",
			name: "Postman",
			look: {
				body: "man",
				parts: [
					"plain-shirt",
					"plain-trousers",
					"plain-boots"
				],
				colours: {
					shirt: [
						"c",
						"b",
						"B",
						"C"
					],
					sleeve: [
						"c",
						"b",
						"B",
						"C"
					],
					legs: [
						"S",
						"m",
						"M",
						"k"
					],
					belt: [
						"z",
						"y",
						"Y",
						"H"
					],
					hair: [
						"w",
						"W",
						"x",
						"k"
					]
				}
			},
			line: "Letters and parcels, carried to any town that has a letter box. What can I do for you?",
			choices: [
				{
					id: "send",
					text: "How do I send a parcel?",
					effect: "say",
					next: "send"
				},
				{
					id: "rent",
					text: "Can I pay my rent from here?",
					effect: "say",
					next: "rent"
				},
				{
					id: "trade",
					text: "Let's trade.",
					effect: "trade"
				},
				{
					id: "bye",
					text: "Goodbye.",
					effect: "end"
				}
			],
			nodes: [{
				id: "send",
				line: "Buy a parcel and open it. Write a name and a town on its label, pack your things inside, then drop it on the letter box. With a wrong address it stays lying on the box.",
				choices: [{
					id: "send-back",
					text: "Let me ask something else.",
					effect: "say"
				}]
			}, {
				id: "rent",
				line: "Send gold to your own name and the town of your house. It waits in your depot there, and the rent is taken from it, even from inside the parcel.",
				choices: [{
					id: "rent-back",
					text: "Let me ask something else.",
					effect: "say"
				}]
			}],
			shop: {
				sells: [{
					item: "parcel",
					price: 10
				}],
				buys: []
			}
		}
	]
}, n = [
	"maps/test.json",
	"tiles.json",
	"monsters.json"
], r = [
	"format",
	"rev",
	"savedAt",
	"by",
	"note",
	"files"
], i = /^[0-9a-f]{64}$/, a = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
function o(e) {
	return {
		ok: !1,
		reason: e
	};
}
function s(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return o("not valid JSON");
	}
	if (typeof t != "object" || !t || Array.isArray(t)) return o("not a JSON object");
	let s = t;
	for (let e of Object.keys(s)) if (!r.includes(e)) return o(`unknown key "${e}"`);
	if (s.format !== 2) return o("format must be 2");
	let c = s.rev;
	if (typeof c != "number" || !Number.isInteger(c) || c < 1) return o("rev must be a positive whole number");
	let l = s.savedAt;
	if (typeof l != "string" || !a.test(l) || Number.isNaN(Date.parse(l))) return o("savedAt must be an ISO 8601 UTC time");
	let u = s.by;
	if (u !== "mapmaker" && u !== "script") return o("by must be \"mapmaker\" or \"script\"");
	if ("note" in s && typeof s.note != "string") return o("note must be a string");
	let d = s.files;
	if (typeof d != "object" || !d || Array.isArray(d)) return o("files must be an object");
	let f = d;
	for (let e of Object.keys(f)) if (!n.includes(e)) return o(`unknown file "${e}"`);
	let p = {};
	for (let e of n) {
		let t = f[e];
		if (t === void 0) return o(`missing file "${e}"`);
		if (typeof t != "string" || !i.test(t)) return o(`bad hash for "${e}"`);
		p[e] = t;
	}
	let m = {
		format: 2,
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
async function c(e, t = globalThis.crypto.subtle) {
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return Array.from(new Uint8Array(n), (e) => e.toString(16).padStart(2, "0")).join("");
}
// ../../packages/shared/src/constants.ts
var l = 2e3, u = [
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
], d = [
	"invited",
	"coOwners",
	"blocked"
];
// ../../packages/shared/src/convert.ts
function f(e, t) {
	return Math.floor((2 * e + t) / (2 * t));
}
function p(e, t) {
	return f(e * t, 1e3);
}
// ../../packages/shared/src/nest.ts
var m = "chest", h = 1e3;
u.indexOf("backpack"), Math.floor(l / 1e3);
var g = [0];
for (let e = 1; e <= 100; e += 1) {
	let t = e - 1;
	g.push(10 * t * t * t + 40 * t * t);
}
// ../../packages/shared/src/trades.ts
var _ = [
	"mining",
	"woodcutting",
	"skinning",
	"smithing",
	"tailoring"
], v = 3e4, y = 36e5, b = [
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
function x(e) {
	return e <= 1 ? 1 : e <= 9 ? 9 : 25;
}
function S(e, t) {
	return b.slice(0, x(t)).map((t) => ({
		x: e.x + t.dx,
		y: e.y + t.dy
	}));
}
var C = [
	"id",
	"name",
	"level",
	"minLevel",
	"homes",
	"pinned"
], w = ["x", "y"];
function T(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function E(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function D(e, t, n) {
	let r = [];
	return e.forEach((e, i) => {
		let a = `${t}[${i}]`;
		if (!T(e) || !E(e.x) || !E(e.y)) n.push(`${a} must be a tile with whole numbers x and y.`);
		else {
			for (let t of Object.keys(e)) w.includes(t) || n.push(`${a}: the key "${t}" is not part of the format.`);
			r.push({
				x: e.x,
				y: e.y,
				index: i
			});
		}
	}), r;
}
function O(e, t, n) {
	if (!Array.isArray(e)) return ["markers.spots must be a list."];
	let r = [];
	e.length > 200 && r.push("markers.spots has more than 200 spots.");
	let i = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t) ? t : []) T(e) && E(e.x) && E(e.y) && E(e.level) && i.add(`${e.level},${e.x},${e.y}`);
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.slice(0, 200).forEach((e, t) => {
		let s = `markers.spots[${t}]`;
		if (!T(e)) {
			r.push(`${s} must be an object.`);
			return;
		}
		for (let t of Object.keys(e)) C.includes(t) || r.push(`${s}: the key "${t}" is not part of the format.`);
		let c = e.id;
		if (typeof c != "string" || !/^[a-z0-9-]+$/.test(c)) r.push(`${s}: "id" must be a lower-case slug (a to z, 0 to 9 and -).`);
		else {
			let e = a.get(c);
			e === void 0 ? a.set(c, t) : r.push(`${s}: the id "${c}" is already used by markers.spots[${e}].`);
		}
		let l = e.name;
		(typeof l != "string" || l.length < 1 || l.length > 40) && r.push(`${s}: "name" must be 1 to 40 characters.`);
		let u = e.level, d = E(u) && u >= 0 && u < n;
		d || r.push(`${s}: "level" must be a whole number of a level of the map (0 to ${n - 1}).`);
		let f = e.minLevel;
		(!E(f) || f < 1 || f > 100) && r.push(`${s}: "minLevel" must be a whole number from 1 to 100.`);
		let p = e.homes, m = /* @__PURE__ */ new Set();
		if (!Array.isArray(p)) r.push(`${s}: "homes" must be a list of tiles.`);
		else if (p.length === 0) r.push(`${s} has no home; a spot needs 1 to 200.`);
		else {
			p.length > 200 && r.push(`${s} has more than 200 homes.`);
			for (let { x: e, y: n, index: a } of D(p.slice(0, 200), `${s}.homes`, r)) {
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
				for (let { x: t, y: n, index: i } of D(h, `${s}.pinned`, r)) e.has(`${t},${n}`) ? r.push(`${s}.pinned[${i}]: (${t}, ${n}) is listed twice.`) : m.has(`${t},${n}`) || r.push(`${s}.pinned[${i}]: (${t}, ${n}) is not one of the homes of this spot.`), e.add(`${t},${n}`);
			}
		}
	}), r;
}
// ../../packages/shared/src/zone.ts
var k = ["kind", "area"], A = [
	"x0",
	"y0",
	"x1",
	"y1"
];
function j(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function M(e, t, n) {
	if (!Array.isArray(e)) return ["markers.zones must be a list."];
	let r = [];
	return e.forEach((e, i) => {
		let a = `markers.zones[${i}]`;
		if (!j(e)) {
			r.push(`${a} must be an object.`);
			return;
		}
		for (let t of Object.keys(e)) k.includes(t) || r.push(`${a}: the key "${t}" is not part of the format.`);
		e.kind !== "protection" && r.push(`${a}: "kind" must be "protection".`);
		let o = e.area;
		if (!j(o)) {
			r.push(`${a}: "area" must be an object with x0, y0, x1 and y1.`);
			return;
		}
		for (let e of Object.keys(o)) A.includes(e) || r.push(`${a}.area: the key "${e}" is not part of the format.`);
		let s = !0;
		for (let e of A) typeof o[e] == "number" && Number.isInteger(o[e]) || (r.push(`${a}.area: "${e}" must be a whole number.`), s = !1);
		if (!s) return;
		let { x0: c, y0: l, x1: u, y1: d } = o;
		(c > u || l > d) && r.push(`${a}.area: x0 and y0 must not be greater than x1 and y1.`), Number.isFinite(t) && Number.isFinite(n) && (c < 0 || l < 0 || u >= t || d >= n) && r.push(`${a}.area: the rectangle must lie inside the map (${t} by ${n} tiles).`);
	}), r;
}
var N = ["forge", "loom"], ee = [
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
function P(e, t, n, r) {
	return e.level === r && t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1;
}
var ne = "none", re = 2, ie = 16, ae = [
	"x",
	"y",
	"level",
	"movable",
	"openable",
	"shutterable",
	"lit",
	"loot",
	"quest"
], oe = [
	"id",
	"kind",
	"x",
	"y",
	"level",
	"facing",
	"push"
];
function se(e, t, n, r) {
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
function ce(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
	for (let e of t.tiles) e.walkCost !== void 0 && g.set(e.id, e.walkCost), e.swing !== void 0 && h.set(e.id, ee.indexOf(e.swing) + 1), e.herb !== void 0 && p.set(e.id, { item: e.herb }), e.node !== void 0 && p.set(e.id, {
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
	}, M = g.size === 0 ? j : {
		...j,
		costs: x
	}, N = E.length === 0 ? M : {
		...M,
		portals: E
	}, te = S.length === 0 ? N : {
		...N,
		herbs: S
	}, P = C.length === 0 ? te : {
		...te,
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
function le(e, t, n) {
	return (e ?? []).find((e) => t >= e.area.x0 && t <= e.area.x1 && n >= e.area.y0 && n <= e.area.y1)?.id ?? "none";
}
function ue(e, t, n, r) {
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
function de(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
var fe = 100, pe = 1e3;
function z(e) {
	return e.length > fe;
}
function me(e, t, n, r) {
	let { x0: i, y0: a, x1: o, y1: s } = r, c = (r, i) => t.get(F(e, n, 0, r, i))?.blocks === !1, l = (r, i) => c(r, i) && t.get(F(e, n, 1, r, i))?.blocks !== !0, u = 0;
	for (let r = a; r <= s; r += 1) for (let d = i; d <= o; d += 1) if ((d === i || d === o || r === a || r === s) && t.get(F(e, n, 1, d, r))?.opens === "door" && c(d, r) && (u += 1, d === i ? l(d - 1, r) : d === o ? l(d + 1, r) : l(d, r + (r === a ? -1 : 1)))) return null;
	return u === 0 ? "door" : "outside";
}
function B(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function he(e, t) {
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
		B(e, /* @__PURE__ */ "id.name.image.layer.blocks.opens.openImage.swing.container.bed.herb.pickedImage.workplace.node.depot.gate.stall.mailbox.walkCost.movable.item.joined.turnsTo.quest.shutImage.torch.outImage.passable.raises".split("."), o, t);
		let s = !0;
		!L(a) || a < 1 ? (t.push(`${o}: the id must be a whole number of 1 or more.`), s = !1) : i.has(a) ? (t.push(`${o}: the id is used more than once.`), s = !1) : i.add(a);
		let c = e.layer;
		c !== 0 && c !== 1 && c !== 3 && (t.push(`${o}: the layer must be 0, 1 or 3.`), s = !1);
		let l = e.blocks;
		typeof l == "boolean" ? c === 3 && l && (t.push(`${o}: a layer 3 tile type cannot block.`), s = !1) : (t.push(`${o}: "blocks" must be true or false.`), s = !1), R(e.name) || (t.push(`${o}: the name must be a non-empty string.`), s = !1), R(e.image) || (t.push(`${o}: the image must be a non-empty string.`), s = !1);
		let u = e.opens;
		u === void 0 ? e.openImage !== void 0 && (t.push(`${o}: "openImage" is only allowed with "opens".`), s = !1) : u !== "door" && u !== "window" ? (t.push(`${o}: "opens" must be "door" or "window".`), s = !1) : (c !== 1 && (t.push(`${o}: a tile type that opens must be on layer 1.`), s = !1), l !== !0 && (t.push(`${o}: a tile type that opens must block.`), s = !1), R(e.openImage) || (t.push(`${o}: a tile type that opens needs an "openImage" that is a non-empty string.`), s = !1));
		let d = e.swing;
		d !== void 0 && (ee.some((e) => e === d) ? u !== "door" && (t.push(`${o}: "swing" is only allowed on a door (a type with "opens": "door").`), s = !1) : (t.push(`${o}: "swing" must be "north", "south", "west" or "east".`), s = !1));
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
		let g = e.stall;
		g !== void 0 && (g === !0 ? c === 1 ? l === !0 ? [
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
			g,
			e.quest
		].some((e) => e !== void 0) && (t.push(`${o}: a letter box tile type cannot be a door, window, container, bed, herb, node, workplace, depot, gate, stall or quest chest.`), s = !1) : (t.push(`${o}: a letter box tile type must block.`), s = !1) : (t.push(`${o}: a letter box tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "mailbox" must be true when present.`), s = !1));
		let y = e.walkCost;
		y !== void 0 && (!L(y) || y < 50 || y > 250 ? (t.push(`${o}: "walkCost" must be a whole number from 50 to 250.`), s = !1) : c === 0 ? l !== !1 && (t.push(`${o}: a tile type with "walkCost" must not block.`), s = !1) : (t.push(`${o}: a tile type with "walkCost" must be on layer 0.`), s = !1));
		let b = e.herb, x = e.workplace, S = e.node;
		S !== void 0 && (I(S) ? (B(S, [
			"trade",
			"item",
			"regrowMs"
		], `${o} node`, t), _.some((e) => e === S.trade) || (t.push(`${o}: the node "trade" must be one of ${_.join(", ")}.`), s = !1), R(S.item) || (t.push(`${o}: the node "item" must be the id of an item, a non-empty string.`), s = !1), (!L(S.regrowMs) || S.regrowMs < 1) && (t.push(`${o}: the node "regrowMs" must be a whole number of milliseconds, 1 or more.`), s = !1)) : (t.push(`${o}: "node" must be an object with "trade", "item" and "regrowMs".`), s = !1)), S !== void 0 && !R(e.pickedImage) && (t.push(`${o}: a node tile type needs a "pickedImage" that is a non-empty string.`), s = !1), b === void 0 ? e.pickedImage !== void 0 && S === void 0 && (t.push(`${o}: "pickedImage" is only allowed with "herb" or "node".`), s = !1) : (R(b) || (t.push(`${o}: "herb" must be the id of an item, a non-empty string.`), s = !1), R(e.pickedImage) || (t.push(`${o}: a herb tile type needs a "pickedImage" that is a non-empty string.`), s = !1)), x !== void 0 && x !== !0 && !N.some((e) => e === x) && (t.push(`${o}: "workplace" must be true when present, or "forge" or "loom".`), s = !1), (b !== void 0 || x !== void 0 || S !== void 0) && (c === 1 ? l !== !0 && (t.push(`${o}: a herb or workplace tile type must block.`), s = !1) : (t.push(`${o}: a herb or workplace tile type must be on layer 1.`), s = !1), [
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
		].some((e) => e !== void 0) ? (t.push(`${o}: a door, window, gate, depot, herb, node or quest chest cannot be movable.`), s = !1) : g === void 0 ? v !== void 0 && (t.push(`${o}: a letter box cannot be movable.`), s = !1) : (t.push(`${o}: a stall stand cannot be movable.`), s = !1) : (t.push(`${o}: a movable tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "movable" must be true when present.`), s = !1));
		let T = e.joined;
		T !== void 0 && (ee.some((e) => e === T) ? c !== 1 && (t.push(`${o}: a joined tile type must be on layer 1.`), s = !1) : (t.push(`${o}: "joined" must be "north", "south", "west" or "east".`), s = !1));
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
			g,
			v,
			C,
			w,
			D,
			T
		].some((e) => e !== void 0) && (t.push(`${o}: a torch tile type cannot also be a door, window, container, bed, herb, node, workplace, depot, gate, stall, quest chest or movable thing.`), s = !1)), R(A) || (t.push(`${o}: a torch tile type needs an "outImage" that is a non-empty string.`), s = !1));
		let j = e.passable;
		j !== void 0 && (j === !0 ? w === !0 ? [
			T,
			f,
			u,
			p,
			g,
			v,
			C,
			k
		].some((e) => e !== void 0) && (t.push(`${o}: a joined thing, container, door, window, bed, stall, letter box, quest chest or torch cannot be passable.`), s = !1) : (t.push(`${o}: "passable" is only for a movable tile type.`), s = !1) : (t.push(`${o}: "passable" must be true when present.`), s = !1));
		let M = e.raises;
		M !== void 0 && (M !== 1 && M !== 2 && M !== 3 ? (t.push(`${o}: "raises" must be 1, 2 or 3.`), s = !1) : c !== 1 && (t.push(`${o}: a tile type that raises must be on layer 1.`), s = !1)), s && L(a) && n.set(a, e);
	}), ve(r, t), n;
}
var ge = [
	"layer",
	"blocks",
	"movable",
	"container",
	"item",
	"passable",
	"raises"
], _e = /* @__PURE__ */ new Map([
	["east", "south"],
	["south", "east"],
	["west", "north"],
	["north", "west"]
]);
function ve(e, t) {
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
		for (let r of i.slice(1)) for (let i of ge) n.get(r)[i] !== s[i] && t.push(`tile type ${r} turns with tile type ${e} and must have the same ${i}.`);
		for (let e of i) {
			let i = r.get(e), a = n.get(e).joined, o = n.get(i).joined;
			if (a === void 0 != (o === void 0)) {
				t.push(`tile type ${e} and tile type ${i} turn into each other, so both or neither must be "joined".`);
				break;
			}
			if (typeof a == "string" && _e.get(a) !== o) {
				t.push(`tile type ${e}: "joined" must swap between "east" and "south" (the half that stays) or between "west" and "north" (the half that moves) when it turns to tile type ${i}, which has "joined" "${String(o)}".`);
				break;
			}
		}
	}
}
function ye(e, t, n, r) {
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
function be(e, t, n) {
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
		de(l) ? l === "none" ? r.push(`${c}: the id "${ne}" is reserved for the ground that is in no town.`) : i.has(l) ? r.push(`${c} has the same id as an earlier town.`) : i.add(l) : r.push(`${c}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
		let u = e.name, d = typeof u == "string" ? Array.from(u).length : 0;
		typeof u != "string" || d < re || d > ie || u !== u.trim() ? r.push(`${c}: name must be ${re} to ${ie} characters with no space at either end.`) : a.has(u.toLowerCase()) ? r.push(`${c} has the same name as an earlier town.`) : a.add(u.toLowerCase());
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
function xe(e, t, n, r, i) {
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
function Se(e, t, n, r, i, a) {
	let o = [];
	return Te(e, t, o, n, r, i, a), z(o) && (o.length = fe, o.push(`There are more than ${fe} problems; the rest are not listed.`)), o;
}
function Ce(e) {
	let t = I(e.markers) ? e.markers : {}, n = t.start, r = t.portals, i = t.stairs, a = t.gates, o = t.spawns, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		I(e) && L(e.x) && L(e.y) && L(e.level) && s.set(`${e.level},${e.x},${e.y}`, t);
	};
	c(n, "the start tile");
	for (let e of Array.isArray(r) ? r : []) c(e, "a portal tile");
	for (let e of Array.isArray(i) ? i : []) c(e, "a stairs tile");
	for (let e of Array.isArray(i) ? i : []) c(I(e) ? e.to : void 0, "a stairs landing");
	for (let t of Array.isArray(r) ? r : []) c(I(t) && t.toMap === e.name ? t.to : void 0, "a portal landing");
	for (let e of Array.isArray(a) ? a : []) for (let t of I(e) && Array.isArray(e.to) ? e.to : []) c(t, "a gate landing");
	let l = t.zones !== void 0 && M(t.zones, Infinity, Infinity).length === 0 ? t.zones : [], u = /* @__PURE__ */ new Set();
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
function we(e, t, n, r, i, a, o, s, c) {
	let l = e, u = s >= 0 && c >= 0 && s < r && c < i, d = n && u ? t.get(F(l, o, 0, s, c)) : void 0, f = n && u ? t.get(F(l, o, 1, s, c)) : void 0, p = u && (!n || d !== void 0 && !d.blocks && !(f !== void 0 && f.blocks)), m = `${o},${s},${c}`, h = a.taken.has(m) || a.spawnTiles.has(m) || a.npcTilesOf.has(m), g = a.zones.some((e) => s >= e.area.x0 && s <= e.area.x1 && c >= e.area.y0 && c <= e.area.y1);
	return !p || h || g;
}
function Te(e, t, n, r, i, a, o) {
	let s = he(t, n);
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
	], "The map", n), e.format !== 1 && n.push("The map must have format 1."), de(e.name) || n.push("The map name must be made of the characters a to z, 0 to 9 and \"-\" only.");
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
	let h = u && f && n.length === m, g = u ? c * 16 : 0, _ = u ? l * 16 : 0, S = Array.isArray(d) ? d.length : 0, C = e.markers;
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
	if (V(w, "The start marker", n) && u && H(w, "The start marker", g, _, S, n) && h) {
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
			if (l !== void 0 && l !== a && n.push(`${o} is on the same tile as stairs ${l}.`), H(i, o, g, _, S, n) && h) {
				let t = `${o} at (${i.x}, ${i.y}) on level ${i.level}`, r = e, a = s.get(F(r, i.level, 0, i.x, i.y)), c = s.get(F(r, i.level, 1, i.x, i.y));
				a === void 0 ? n.push(`${t} has no floor tile.`) : a.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : c !== void 0 && c.blocks && n.push(`${t} is on a solid tile.`);
			}
			let d = i.to;
			if (V(d, `${o} target`, n)) {
				if (H(d, `${o} target`, g, _, S, n) && h) {
					let t = `${o} target at (${d.x}, ${d.y}) on level ${d.level}`, r = s.get(F(e, d.level, 0, d.x, d.y)), i = s.get(F(e, d.level, 1, d.x, d.y));
					r === void 0 ? n.push(`${t} has no floor tile.`) : r.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : i !== void 0 && i.blocks && n.push(`${t} is on a solid tile.`);
				}
				Math.abs(d.level - i.level) !== 1 && n.push(`${o} target: level ${d.level} is not one level above or below level ${i.level}.`), t.has(`${d.level},${d.x},${d.y}`) && n.push(`${o} target: tile (${d.x}, ${d.y}) on level ${d.level} is itself a stairs tile.`), r.has(`${d.level},${d.x},${d.y}`) && n.push(`${o} target: tile (${d.x}, ${d.y}) on level ${d.level} is a portal tile.`);
			}
		});
	}
	let E = C.respawn;
	if (E !== void 0 && V(E, "The respawn marker", n) && u && H(E, "The respawn marker", g, _, S, n) && h) {
		let t = `The respawn marker at (${E.x}, ${E.y}) on level ${E.level}`, r = e, i = s.get(F(r, E.level, 0, E.x, E.y)), a = s.get(F(r, E.level, 1, E.x, E.y)), o = Array.isArray(T) && T.some((e) => I(e) && e.x === E.x && e.y === E.y && e.level === E.level);
		i === void 0 ? n.push(`${t} has no floor tile.`) : i.blocks ? n.push(`${t} is on a floor that cannot be walked on.`) : a !== void 0 && a.blocks ? n.push(`${t} is on a solid tile.`) : o && n.push(`${t} is on a stairs tile.`);
	}
	let D = C.arrivals;
	if (D !== void 0 && !Array.isArray(D)) n.push("markers.arrivals must be a list.");
	else if (D !== void 0) {
		let t = /* @__PURE__ */ new Set();
		D.forEach((r, i) => {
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
			de(o) ? t.has(o) ? n.push(`${a} has the same id as an earlier arrival.`) : t.add(o) : n.push(`${a}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
			let c = r.x, l = r.y, d = r.level;
			if (!L(c) || !L(l) || !L(d)) {
				n.push(`${a} must have whole numbers x, y and level.`);
				return;
			}
			if (!u || !H({
				x: c,
				y: l,
				level: d
			}, a, g, _, S, n) || !h) return;
			let f = `${a} at (${c}, ${l}) on level ${d}`, p = e, m = s.get(F(p, d, 0, c, l)), v = s.get(F(p, d, 1, c, l)), y = (e) => Array.isArray(e) && e.some((e) => I(e) && e.x === c && e.y === l && e.level === d);
			m === void 0 ? n.push(`${f} has no floor tile.`) : m.blocks ? n.push(`${f} is on a floor that cannot be walked on.`) : v !== void 0 && v.blocks ? n.push(`${f} is on a solid tile.`) : y(T) ? n.push(`${f} is on a stairs tile.`) : y(C.portals) && n.push(`${f} is on a portal tile.`);
		});
	}
	let k = C.houses;
	if (k !== void 0 && !Array.isArray(k)) n.push("markers.houses must be a list.");
	else if (k !== void 0) {
		k.length > pe && n.push(`markers.houses must hold at most ${pe} houses.`);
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
			], c, n), a.island !== void 0 && !de(a.island) && n.push(`${c}: island must be made of the characters a to z, 0 to 9 and "-" only.`), de(a.id) ? t.has(a.id) ? n.push(`${c} has the same id as an earlier house.`) : t.add(a.id) : n.push(`${c}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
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
				e > r || t > i ? n.push(`${c}: area must have x0 <= x1 and y0 <= y1.`) : u && (e < 0 || t < 0 || r >= g || i >= _) ? n.push(`${c}: area is outside the map.`) : f = {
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
					let t = xe(e, s, f, S, "depot");
					t !== void 0 && n.push(`${c} area holds a depot chest at (${t.x}, ${t.y}) on level ${t.level}.`);
					let r = xe(e, s, f, S, "stall");
					r !== void 0 && n.push(`${c} area holds a stall stand at (${r.x}, ${r.y}) on level ${r.level}.`);
					let i = xe(e, s, f, S, "mailbox");
					i !== void 0 && n.push(`${c} area holds a letter box at (${i.x}, ${i.y}) on level ${i.level}.`);
				}
				if (u && H(p, `${c} sign`, g, _, S, n) && h) {
					let t = F(e, p.level, 1, p.x, p.y), r = s.get(t);
					t === 0 || (r === void 0 || !r.blocks ? n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} must be on a solid tile or an empty one.`) : r.opens !== void 0 || r.container === !0 || r.bed === !0 ? n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} cannot be on a door, window, chest or bed.`) : r.depot === !0 ? n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} cannot be on a depot chest.`) : (r.herb !== void 0 || r.node !== void 0 || r.workplace !== void 0) && n.push(`${c} sign at (${p.x}, ${p.y}) on level ${p.level} cannot be on a herb or a workplace.`));
					let i = f === void 0 ? null : me(e, s, p.level, f);
					i === "door" ? n.push(`${c} has no door on the outer ring of its area on its ground level.`) : i === "outside" && n.push(`${c} has no door on the outer ring of its area with free ground outside it.`);
				}
			}
		});
	}
	if (C.zones !== void 0) for (let e of M(C.zones, u ? g : Infinity, u ? _ : Infinity)) {
		if (z(n)) break;
		n.push(e);
	}
	if (C.towns !== void 0) {
		let t = be(C.towns, u ? g : Infinity, u ? _ : Infinity);
		for (let e of t) {
			if (z(n)) break;
			n.push(e);
		}
		if (t.length === 0 && C.towns.length > 0 && u) {
			let t = C.towns;
			if (I(w) && L(w.x) && L(w.y) && le(t, w.x, w.y) === "none" && n.push("The start marker is in no town."), Array.isArray(k) && k.forEach((e, r) => {
				let i = I(e) ? e.area : void 0;
				if (I(i) && [
					"x0",
					"y0",
					"x1",
					"y1"
				].every((e) => L(i[e]))) {
					let e = (e, n) => le(t, e, n), a = /* @__PURE__ */ new Set([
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
			]) for (let a of ye(e, s, S, r)) le(t, a.x, a.y) === "none" && !z(n) && n.push(`The ${i} at (${a.x}, ${a.y}) on level ${a.level} is in no town.`);
		}
	}
	if (C.spots !== void 0) for (let e of O(C.spots, C.spawns, S)) {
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
			let c = u && H(a, s, g, _, S, n), l = a;
			de(l.toMap) || n.push(`${s}: toMap must be made of the characters a to z, 0 to 9 and "-" only.`);
			let d = l.to, f = V(d, `${s} target`, n);
			if (f && (d.x < 0 || d.y < 0 || d.level < 0) && n.push(`${s} target: x, y and level cannot be negative.`), l.toMap !== e.name) return;
			let p = `${a.level},${a.x},${a.y}`, m = t.get(p);
			if (m !== void 0 && m !== o && n.push(`${s} is on the same tile as portal ${m}.`), r.has(p) && n.push(`${s} is on a stairs tile.`), c && h && i(a, s), f) {
				u && H(d, `${s} target`, g, _, S, n) && h && i(d, `${s} target`);
				let e = `${d.level},${d.x},${d.y}`;
				r.has(e) && n.push(`${s} target: tile (${d.x}, ${d.y}) on level ${d.level} is a stairs tile.`), t.has(e) && n.push(`${s} target: tile (${d.x}, ${d.y}) on level ${d.level} is a portal tile.`);
			}
		});
	}
	let j = C.gates;
	if (j !== void 0 && !Array.isArray(j)) n.push("markers.gates must be a list.");
	else if (j !== void 0) {
		let t = /* @__PURE__ */ new Set();
		for (let e of [...Array.isArray(T) ? T : [], ...Array.isArray(A) ? A : []]) I(e) && L(e.x) && L(e.y) && L(e.level) && t.add(`${e.level},${e.x},${e.y}`);
		let r = [];
		j.forEach((i, a) => {
			if (z(n)) return;
			let o = `Gate ${a}`;
			if (!V(i, o, n, ["to", "rooms"])) return;
			let c = i;
			u && H(i, o, g, _, S, n) && h && s.get(F(e, i.level, 1, i.x, i.y))?.gate !== !0 && n.push(`${o} at (${i.x}, ${i.y}) on level ${i.level} has no gate tile under it.`);
			let l = c.to, d = 0;
			!Array.isArray(l) || l.length === 0 ? n.push(`${o}: "to" must be a non-empty list of places.`) : (d = l.length, l.forEach((r, i) => {
				let a = `${o} target ${i}`;
				if (V(r, a, n)) {
					if (u && H(r, a, g, _, S, n) && h) {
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
				if (u && (h < 0 || h >= S || s < 0 || c < 0 || d >= g || f >= _)) {
					n.push(`${i} is outside the map.`);
					return;
				}
				let v = Array.isArray(l) ? l[t] : void 0;
				I(v) && L(v.x) && L(v.y) && L(v.level) && (v.level !== h || v.x < s || v.x > d || v.y < c || v.y > f) && n.push(`${o} target ${t} is outside its room.`), p === -1 ? (p = d - s, m = f - c) : (d - s !== p || f - c !== m) && n.push(`${i} is not the same size as the first room of the gate.`);
				let y = r.find((e) => e.level === h && s <= e.x1 && e.x0 <= d && c <= e.y1 && e.y0 <= f);
				y !== void 0 && n.push(`${i} overlaps gate ${y.gate} room ${y.room}.`), r.push({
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
	let N = C.spawns;
	if (N !== void 0 && !Array.isArray(N)) n.push("markers.spawns must be a list.");
	else if (N !== void 0) {
		let { taken: t, zones: i, npcTilesOf: a, spawnTiles: c } = Ce(e);
		N.forEach((l, d) => {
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
			w !== void 0 && !(L(w) && w >= 3e4 && w <= 36e5) && n.push(`${f}: baseMs must be a whole number from ${v} to ${y}.`), R(p) && o !== void 0 && !o.includes(p) && (C && m !== void 0 && m > 1 && n.push(`${f}: the kind "${p}" has no home timer, so count must be 1 or absent.`), w !== void 0 && n.push(`${f}: the kind "${p}" has no home timer, so baseMs may not be written.`));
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
			}, f, g, _, S, n)) return;
			let j = `${f} at (${E}, ${D}) on level ${O}`;
			if (h) {
				let t = e, r = s.get(F(t, O, 0, E, D)), i = s.get(F(t, O, 1, E, D));
				r === void 0 ? n.push(`${j} has no floor tile.`) : r.blocks ? n.push(`${j} is on a floor that cannot be walked on.`) : i !== void 0 && i.blocks && n.push(`${j} is on a solid tile.`);
			}
			let M = t.get(k);
			M !== void 0 && n.push(`${j} is on ${M}.`);
			let N = i.findIndex((e) => E >= e.area.x0 && E <= e.area.x1 && D >= e.area.y0 && D <= e.area.y1);
			if (N >= 0 && n.push(`${j} is inside protection zone ${N}, where a monster may not step.`), C && m !== void 0 && m > 1) {
				let r = 1;
				for (let n of b.slice(1, x(m))) {
					let o = E + n.dx, l = D + n.dy;
					we(e, s, h, g, _, {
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
	let ee = C.npcs;
	if (ee !== void 0 && !Array.isArray(ee)) n.push("markers.npcs must be a list.");
	else if (ee !== void 0) {
		let t = /* @__PURE__ */ new Map(), r = (e, n) => {
			I(e) && L(e.x) && L(e.y) && L(e.level) && t.set(`${e.level},${e.x},${e.y}`, n);
		};
		r(w, "the start tile");
		for (let e of Array.isArray(A) ? A : []) r(e, "a portal tile");
		for (let e of Array.isArray(T) ? T : []) r(e, "a stairs tile");
		for (let e of Array.isArray(N) ? N : []) r(e, "the tile of a spawn");
		for (let e of Array.isArray(D) ? D : []) r(e, "an arrival tile");
		let a = 0;
		for (let e of Array.isArray(N) ? N : []) {
			let t = I(e) ? e.count : void 0;
			a += L(t) && t >= 1 && t <= 25 ? t : 1;
		}
		a > 481 && ee.some((e) => I(e) && L(e.id) && e.id >= 500) && n.push(`The map has ${a} monsters and an NPC with an id of 500 or more: with more than 481 monsters the monster ids reach 500 and meet the NPC ids.`);
		let o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
		ee.forEach((e, t) => {
			if (I(e) && L(e.x) && L(e.y) && L(e.level)) {
				let n = `${e.level},${e.x},${e.y}`;
				o.has(n) || o.set(n, t);
			}
			I(e) && L(e.id) && !c.has(e.id) && c.set(e.id, t);
		}), ee.forEach((r, a) => {
			if (z(n)) return;
			let l = `NPC ${a}`;
			if (!I(r)) {
				n.push(`${l} must be an object.`);
				return;
			}
			B(r, oe, l, n);
			let d = r.id;
			!L(d) || !(d >= 4 && d <= 18 || d >= 500 && d <= 999) ? n.push(`${l}: id must be a whole number from 4 to 18 or from 500 to 999 (1 to 3 are stand-ins, and monsters are numbered from 19 by spawn order).`) : c.get(d) !== a && n.push(`${l} has the same id as NPC ${c.get(d)}.`);
			let f = r.kind;
			R(f) ? i !== void 0 && f !== "trainer" && !i.includes(f) && n.push(`${l}: the kind "${f}" is not a known NPC.`) : n.push(`${l}: kind must be a non-empty string.`);
			let p = r.facing;
			p !== void 0 && !(L(p) && p >= 0 && p <= 3) && n.push(`${l} has a facing that is not 0 (down), 1 (left), 2 (right) or 3 (up).`);
			let m = r.x, v = r.y, y = r.level;
			if (!L(m) || !L(v) || !L(y)) {
				n.push(`${l} must have whole numbers x, y and level.`);
				return;
			}
			let b = r.push;
			if (b !== void 0) {
				if (f === "trainer") n.push(`${l}: the trainer cannot be pushed, so it has no push.`);
				else if (!I(b)) n.push(`${l}: push must be an object.`);
				else {
					B(b, [
						"x0",
						"y0",
						"x1",
						"y1"
					], `${l} push`, n);
					let { x0: e, y0: t, x1: r, y1: i } = b;
					!L(e) || !L(t) || !L(r) || !L(i) ? n.push(`${l}: push needs whole numbers x0, y0, x1 and y1.`) : e > r || t > i ? n.push(`${l}: push must have x0 <= x1 and y0 <= y1.`) : u && (e < 0 || t < 0 || r >= g || i >= _) ? n.push(`${l}: push is not inside the map.`) : (m < e || m > r || v < t || v > i) && n.push(`${l}: push must contain the NPC's own tile.`);
				}
			}
			let x = `${y},${m},${v}`, C = o.get(x);
			if (C !== void 0 && C !== a && n.push(`${l} is on the same tile as NPC ${C}.`), !u || !H({
				x: m,
				y: v,
				level: y
			}, l, g, _, S, n)) return;
			let w = `${l} at (${m}, ${v}) on level ${y}`;
			if (h) {
				let t = e, r = s.get(F(t, y, 0, m, v)), i = s.get(F(t, y, 1, m, v));
				r === void 0 ? n.push(`${w} has no floor tile.`) : r.blocks ? n.push(`${w} is on a floor that cannot be walked on.`) : i !== void 0 && i.blocks && n.push(`${w} is on a solid tile.`);
			}
			let T = t.get(x);
			T !== void 0 && n.push(`${w} is on ${T}.`);
		});
	}
	let P = C.dungeons === void 0 ? [] : Ae(C.dungeons, e, s, {
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: _,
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
	}), De(ne ?? [], {
		map: e,
		known: s,
		items: a,
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: _,
		levelCount: S,
		jumps: re,
		areas: ie
	}, n), P.length > 0 && n.length === 0) {
		let r = ce(e, t);
		for (let e of P) je(r, e) || n.push(e.problem);
	}
}
var Ee = {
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
function De(e, t, n) {
	let { map: r, known: i } = t, a = (e, t, n) => `${e},${t},${n}`, o = /* @__PURE__ */ new Map(), s;
	e.forEach((e, c) => {
		if (z(n)) return;
		let l = `Thing marker ${c}`;
		if (!V(e, l, n, ae.filter((e) => e !== "x" && e !== "y" && e !== "level"))) return;
		if (s !== void 0) {
			let t = e.level - s.point.level || e.y - s.point.y || e.x - s.point.x;
			t === 0 ? n.push(`${l} is on the same tile as thing marker ${s.index}.`) : t < 0 && n.push(`${l} is out of order: thing markers are sorted by level, y, then x.`);
		}
		s = {
			point: e,
			index: c
		};
		let u = e, d = u.movable, f = u.openable, p = u.shutterable, m = u.lit, h = u.loot, g = u.quest;
		if (d !== void 0 && typeof d != "boolean" && n.push(`${l}: "movable" must be true or false.`), f !== void 0 && f !== !1 && n.push(`${l}: "openable" must be false when present.`), p !== void 0 && p !== !1 && n.push(`${l}: "shutterable" must be false when present.`), m !== void 0 && m !== !1 && n.push(`${l}: "lit" must be false when present.`), d === void 0 && f === void 0 && p === void 0 && m === void 0 && h === void 0 && n.push(`${l} changes nothing: it needs "movable", "openable", "shutterable", "loot" or "lit".`), g !== void 0 && !de(g) && n.push(`${l}: "quest" must be made of the characters a to z, 0 to 9 and "-" only.`), h !== void 0 && Oe(h, l, t.items, n), !t.sizeOk || !H(e, l, t.widthTiles, t.heightTiles, t.levelCount, n) || !t.structureOk) return;
		let _ = `${l} at (${e.x}, ${e.y}) on level ${e.level}`, v = i.get(F(r, e.level, 1, e.x, e.y));
		if (v === void 0) {
			n.push(`${_} has no layer 1 tile under it.`);
			return;
		}
		let y = a(e.level, e.x, e.y);
		o.has(y) || o.set(y, {
			index: c,
			point: e,
			record: u,
			type: v
		});
		let b = v.movable === !0;
		if (d === !0 && (v.opens !== void 0 || v.gate === !0 || v.depot === !0 || v.herb !== void 0 || v.node !== void 0 || v.quest === !0) ? n.push(`${_} cannot be movable: a door, window, gate, depot, herb, node or quest chest never moves.`) : d === !0 && v.stall === !0 ? n.push(`${_} cannot be movable: a stall stand never moves.`) : d === !0 && v.mailbox === !0 ? n.push(`${_} cannot be movable: a letter box never moves.`) : d === !0 && v.torch !== void 0 ? n.push(`${_} cannot be movable: a torch never moves.`) : d === !0 && t.jumps.has(y) ? n.push(`${_} is on a stairs or portal tile and cannot be movable.`) : typeof d == "boolean" && d === b && n.push(`${_}: "movable" is the tile type's own value and changes nothing.`), f === !1 && v.opens === void 0 && n.push(`${_}: "openable" is only for a window or a door.`), p === !1 && (v.opens !== "window" || v.shutImage === void 0) && n.push(`${_}: "shutterable" is only for a window whose tile type has a "shutImage".`), m === !1 && v.torch === void 0 && n.push(`${_}: "lit" is only for a torch.`), g !== void 0 && (v.quest !== !0 || h === void 0) && n.push(`${_}: "quest" is only for a quest chest.`), h !== void 0) {
			if (v.container !== !0) n.push(`${_}: "loot" is only for a container.`);
			else {
				(typeof d == "boolean" ? d : b) && n.push(`${_}: a container with "loot" is never movable.`);
				let r = t.areas.find((t) => e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1);
				r !== void 0 && n.push(`${_}: a container with "loot" cannot stand inside the area of house ${r.index}.`);
			}
		}
	});
	let c = (e, t) => {
		let n = e?.movable;
		return typeof n == "boolean" ? n : t.movable === !0;
	};
	for (let { index: e, point: t, record: s, type: l } of o.values()) {
		if (l.joined === void 0 || z(n)) continue;
		let [u, d, f] = Ee[l.joined], p = i.get(F(r, t.level, 1, t.x + u, t.y + d));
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
function Oe(e, t, n, r) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 25) {
		r.push(`${t}: "loot" must be a list of 1 to 25 stacks.`);
		return;
	}
	let i = n?.find((e) => e.id === m)?.slots;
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
function ke(e) {
	return I(e) && L(e.x) && L(e.y) && L(e.level) ? {
		x: e.x,
		y: e.y,
		level: e.level
	} : void 0;
}
function Ae(e, t, n, r, i) {
	if (!Array.isArray(e)) return i.push("markers.dungeons must be a list."), [];
	let { sizeOk: a, structureOk: o, widthTiles: s, heightTiles: c, levelCount: l } = r, u = t, d = t.markers, f = (e) => Array.isArray(e) ? e : [], p = f(d.gates), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = [], v = (e) => `${e.level},${e.x},${e.y}`, y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
	for (let [e, t] of [[f(d.stairs), y], [f(d.portals), b]]) for (let n of e) {
		let e = ke(n);
		e !== void 0 && t.add(v(e));
	}
	let x = new Set(b);
	for (let e of f(d.things)) {
		let t = ke(e);
		t !== void 0 && I(e) && e.openable === !1 && x.add(v(t));
	}
	let C = (e) => h.find((t) => P(t.box, e.x, e.y, e.level)), w = (e, t) => {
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
		de(u) ? m.has(u) ? i.push(`${r} has the same id as dungeon ${m.get(u)}.`) : m.set(u, t) : i.push(`${r}: id must be made of the characters a to z, 0 to 9 and "-" only.`);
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
				"gateIn"
			], m, i);
			let g = `${m} box`, _ = e.box;
			if (I(_) && B(_, [
				"x0",
				"y0",
				"x1",
				"y1",
				"level"
			], g, i), !I(_) || !L(_.x0) || !L(_.y0) || !L(_.x1) || !L(_.y1) || !L(_.level)) i.push(`${g} must have whole numbers x0, y0, x1, y1 and level.`);
			else if (_.x0 > _.x1 || _.y0 > _.y1) i.push(`${g} must have x0 not above x1 and y0 not above y1.`);
			else if (a && (_.level < 0 || _.level >= l || _.x0 < 0 || _.y0 < 0 || _.x1 >= s || _.y1 >= c)) i.push(`${g} is outside the map.`);
			else {
				let e = {
					x0: _.x0,
					y0: _.y0,
					x1: _.x1,
					y1: _.y1,
					level: _.level
				}, n = h.find((t) => t.box.level === e.level && e.x0 <= t.box.x1 && t.box.x0 <= e.x1 && e.y0 <= t.box.y1 && t.box.y0 <= e.y1);
				n !== void 0 && i.push(`${g} overlaps section ${n.section} of dungeon ${n.dungeon}.`), h.push({
					dungeon: t,
					section: u,
					box: e
				}), d.box = e;
			}
			let v = `${m} start`, y = e.start;
			if (V(y, v, i)) {
				let e = T(y, v);
				d.box !== void 0 && !P(d.box, y.x, y.y, y.level) ? i.push(`${v} must be inside its box.`) : e && d.box !== void 0 && (d.start = y), e && o && w(y, v);
			}
			let b = e.gateIn;
			if (b !== void 0 && V(b, `${m} gateIn`, i)) {
				let e = `${m} gateIn at (${b.x}, ${b.y}) on level ${b.level}`, t = p.find((e) => I(e) && e.x === b.x && e.y === b.y && e.level === b.level);
				if (!I(t)) i.push(`${e} is not the tile of a gate.`);
				else {
					d.gateIn = b;
					let n = f(t.to);
					d.start !== void 0 && !(n.length === 1 && ke(n[0]) !== void 0 && Me(ke(n[0]), d.start)) && i.push(`${e} must lead to the start of the section and nowhere else.`);
				}
			}
		});
		let b = n.flatMap((e) => e.box === void 0 ? [] : [e.box]);
		for (let e = 1; e < n.length; e += 1) {
			let t = n[e - 1]?.start, i = n[e]?.start;
			t !== void 0 && i !== void 0 && _.push({
				problem: `${r} section ${e} start at (${i.x}, ${i.y}) on level ${i.level} cannot be reached on foot from the start of section ${e - 1}.`,
				closed: x,
				from: t,
				to: i,
				boxes: b
			});
		}
	}), E.forEach((e, t) => {
		let r = g[t] ?? [];
		if (!I(e) || z(i)) return;
		let a = `Dungeon ${t}`, s = r[r.length - 1]?.box, c = e.main;
		V(c, `${a} main`, i) && T(c, `${a} main`) && s !== void 0 && (P(s, c.x, c.y, c.level) ? o && n.get(F(u, c.level, 1, c.x, c.y))?.quest !== !0 && i.push(`${a} main at (${c.x}, ${c.y}) on level ${c.level} is not a quest chest.`) : i.push(`${a} main must be inside the box of the last section.`));
		let l = e.exit;
		l !== void 0 && V(l, `${a} exit`, i) && T(l, `${a} exit`) && s !== void 0 && (P(s, l.x, l.y, l.level) ? o && w(l, `${a} exit`) : i.push(`${a} exit must be inside the box of the last section.`));
		let d = e.exitTo;
		if (V(d, `${a} exitTo`, i) && T(d, `${a} exitTo`)) {
			o && w(d, `${a} exitTo`);
			let e = C(d);
			e !== void 0 && i.push(`${a} exitTo at (${d.x}, ${d.y}) on level ${d.level} is inside the box of section ${e.section} of dungeon ${e.dungeon}.`);
		}
	});
	let D = (e) => `inside the box of section ${e.section} of dungeon ${e.dungeon}`;
	f(d.spawns).forEach((e, t) => {
		let n = ke(e), r = I(e) ? e.count : void 0;
		if (!(n === void 0 || C(n) !== void 0 || !L(r) || r < 2 || r > 25)) for (let e of S(n, r)) {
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
		let r = ke(e), a = r === void 0 ? void 0 : C(r);
		if (r === void 0 || a === void 0 || !I(e) || e.loot === void 0 || !o) return;
		let s = n.get(F(u, r.level, 1, r.x, r.y));
		s !== void 0 && s.quest !== !0 && i.push(`Thing marker ${t} at (${r.x}, ${r.y}) on level ${r.level} has loot but is not a quest chest, and it stands ${D(a)}.`);
	});
	let O = (e, t, n) => {
		let r = ke(e), a = r === void 0 ? void 0 : C(r);
		if (r === void 0 || a === void 0) return;
		let o = g[a.dungeon]?.[a.section]?.gateIn;
		n !== void 0 && o !== void 0 && Me(n, o) || i.push(`${t} at (${r.x}, ${r.y}) on level ${r.level} is ${D(a)}: only the gate in of that section may lead there.`);
	};
	return f(d.stairs).forEach((e, t) => O(I(e) ? e.to : void 0, `Stairs ${t} target`)), f(d.portals).forEach((e, n) => {
		I(e) && e.toMap === t.name && O(e.to, `Portal ${n} target`);
	}), p.forEach((e, t) => {
		let n = ke(e);
		f(I(e) ? e.to : void 0).forEach((e, r) => O(e, `Gate ${t} target ${r}`, n));
	}), _;
}
function je(e, t) {
	let n = (e) => t.boxes.some((t) => P(t, e.x, e.y, e.level)), r = (t) => (t.level * e.heightTiles + t.y) * e.widthTiles + t.x, i = /* @__PURE__ */ new Set([r(t.from)]), a = [t.from];
	for (let o = 0; o < a.length; o += 1) {
		let s = a[o];
		if (Me(s, t.to)) return !0;
		for (let [o, c] of [
			[0, -1],
			[1, 0],
			[0, 1],
			[-1, 0]
		]) {
			let l = s.x + o, u = s.y + c;
			if (t.closed.has(`${s.level},${l},${u}`)) continue;
			let d = (e.gates ?? []).find((e) => e.level === s.level && e.x === l && e.y === u), f = se(e, s.level, l, u), p = ue(e, s.level, l, u), m = d === void 0 ? f === 0 || f === 2 || f === 13 ? p?.to ?? {
				x: l,
				y: u,
				level: s.level
			} : void 0 : d.to[0];
			m !== void 0 && n(m) && !i.has(r(m)) && (i.add(r(m)), a.push(m));
		}
	}
	return !1;
}
function Me(e, t) {
	return e.x === t.x && e.y === t.y && e.level === t.level;
}
u.indexOf("amulet");
// ../../packages/shared/src/boss.ts
function Ne(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Pe(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Fe(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Ie(e, t, n, r, i, a) {
	let o = e[t];
	(!Pe(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function Le(e, t, n) {
	if (!Ne(e)) {
		n.push(`${t}: must be an object.`);
		return;
	}
	Fe(e, [
		"rangeTiles",
		"recoveryMs",
		"attacks"
	], t, n), Ie(e, "rangeTiles", 1, 30, t, n), Ie(e, "recoveryMs", 0, 6e5, t, n);
	let r = e.attacks;
	if (!Array.isArray(r) || r.length !== 1) {
		n.push(`${t}: "attacks" must be a list of exactly one attack.`);
		return;
	}
	let i = `${t} attack 0`, a = r[0];
	if (!Ne(a)) {
		n.push(`${i}: must be an object.`);
		return;
	}
	Fe(a, [
		"id",
		"shape",
		"length",
		"width",
		"delayMs",
		"damage"
	], i, n);
	let o = a.id;
	typeof o == "string" && /^[a-z0-9-]+$/.test(o) || n.push(`${i}: the id must be a non-empty string of lower case letters, digits and hyphens.`), a.shape !== "line" && n.push(`${i}: "shape" must be "line".`), Ie(a, "length", 1, 30, i, n);
	let s = a.width;
	(!Pe(s) || s < 1 || s > 15 || s % 2 == 0) && n.push(`${i}: "width" must be an odd whole number from 1 to 15.`), Ie(a, "delayMs", 200, 6e4, i, n), Ie(a, "damage", 1, 1e5, i, n);
}
// ../../packages/shared/src/step-time.ts
var Re = 1e3;
// ../../packages/shared/src/monsters.ts
function U(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function W(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function ze(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function G(e, t, n, r, i, a) {
	let o = e[t];
	(!W(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function Be(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = `${n} loot line ${i}`;
		if (!U(e)) {
			r.push(`${a} is not an object.`);
			return;
		}
		ze(e, [
			"item",
			"chance",
			"count",
			"countMax"
		], a, r);
		let o = e.item;
		if (typeof o != "string" || o === "" ? r.push(`${a}: "item" must be a non-empty string.`) : t !== void 0 && !t.items.some((e) => e.id === o) && r.push(`${a}: the item "${o}" is not in the items file.`), G(e, "chance", 1, 100, a, r), G(e, "count", 1, 999, a, r), e.countMax !== void 0) {
			let t = e.count;
			G(e, "countMax", W(t) && t >= 1 ? t : 1, 999, a, r);
		}
	}) : r.push(`${n}: "loot" must be a list.`);
}
function Ve(e) {
	let t = e.loot, n = [];
	if (Array.isArray(t)) for (let e of t) U(e) && typeof e.item == "string" && n.push(e.item);
	return n;
}
function He(e, t, n, r, i) {
	let a = e.rare;
	if (!U(a)) {
		i.push(`${r}: "rare" must be an object with "item".`);
		return;
	}
	let o = `${r} rare`;
	ze(a, ["item"], o, i);
	let s = a.item;
	if (typeof s != "string" || s === "") i.push(`${o}: "item" must be a non-empty string.`);
	else {
		n !== void 0 && !n.items.some((e) => e.id === s) && i.push(`${o}: the item "${s}" is not in the items file.`), Ve(e).includes(s) || i.push(`${o}: the item "${s}" is not in its loot.`);
		for (let n of t) U(n) && n !== e && Ve(n).includes(s) && i.push(`${o}: the item "${s}" is also in the loot of monster "${String(n.id)}".`);
	}
	let c = e.respawnMs, l = e.respawnMaxMs;
	(!W(c) || !W(l) || l <= c) && i.push(`${r}: a rare monster needs "respawnMaxMs" above "respawnMs".`);
}
function Ue(e, t) {
	let n = [];
	if (!U(e)) return ["The monsters file is not an object."];
	ze(e, ["format", "monsters"], "The monsters file", n), e.format !== 1 && n.push("The monsters file must have format 1.");
	let r = e.monsters;
	if (!Array.isArray(r)) return n.push("The monsters file must have a \"monsters\" list."), n;
	let i = /* @__PURE__ */ new Set();
	return r.forEach((e, a) => {
		if (!U(e)) {
			n.push(`Monster entry ${a} is not an object.`);
			return;
		}
		let o = e.id, s = typeof o == "string" ? `monster "${o}"` : `monster entry ${a}`;
		"speedTilesPerSecond" in e && n.push(`${s}: the key "speedTilesPerSecond" is not part of the format; use "speed" in points, 100 = a new player.`), ze(Object.fromEntries(Object.entries(e).filter(([e]) => e !== "speedTilesPerSecond")), /* @__PURE__ */ "id.name.health.speed.body.damage.attackIntervalMs.passive.flees.leashTiles.respawnMs.respawnMaxMs.experience.loot.rare.boss.hide.nameColour.critChance.noticeTiles.single.poison.homeWait.pushesParcels.switchesTarget.slots".split("."), s, n), typeof o != "string" || !/^[a-z0-9-]+$/.test(o) ? n.push(`${s}: the id must be a non-empty string of lower case letters, digits and hyphens.`) : i.has(o) ? n.push(`${s}: the id is used more than once.`) : i.add(o), (typeof e.name != "string" || e.name === "") && n.push(`${s}: the name must be a non-empty string.`), G(e, "health", 1, 1e5, s, n), G(e, "speed", 1, Re, s, n);
		let c = e.body;
		(!W(c) || c < 2 || c > 256 || c % 2 != 0) && n.push(`${s}: "body" must be an even whole number from 2 to 256.`);
		let l = e.damage;
		if (U(l) ? (ze(l, ["min", "max"], `${s} damage`, n), G(l, "min", 0, 1e5, `${s} damage`, n), G(l, "max", 0, 1e5, `${s} damage`, n), W(l.min) && W(l.max) && l.min > l.max && n.push(`${s}: the damage "min" must not be above "max".`)) : n.push(`${s}: "damage" must be an object with "min" and "max".`), G(e, "attackIntervalMs", 50, 6e5, s, n), e.passive !== void 0 && e.passive !== !0 && n.push(`${s}: "passive" must be true when it is written.`), e.flees !== void 0 && e.flees !== "always" && e.flees !== "hurt" && n.push(`${s}: "flees" must be "always" or "hurt" when it is written.`), G(e, "leashTiles", 1, 100, s, n), G(e, "respawnMs", 0, 864e5, s, n), e.respawnMaxMs !== void 0) {
			let t = e.respawnMs;
			G(e, "respawnMaxMs", W(t) && t >= 0 ? t : 0, 864e5, s, n);
		}
		if (G(e, "experience", 0, 1e6, s, n), e.critChance !== void 0 && G(e, "critChance", 0, 100, s, n), e.single !== void 0 && e.single !== !0 && n.push(`${s}: "single" must be true when it is written.`), e.switchesTarget !== void 0 && e.switchesTarget !== !0 && n.push(`${s}: "switchesTarget" must be true when it is written.`), e.slots !== void 0 && (e.slots === 0 ? (Array.isArray(e.loot) && e.loot.length > 0 || e.rare !== void 0) && n.push(`${s}: "slots" 0 leaves no corpse to hold its "loot" or "rare" drop.`) : n.push(`${s}: "slots" must be 0 (a corpse that cannot be opened) when it is written; other sizes come with the container sizes from the data.`)), e.pushesParcels !== void 0 && typeof e.pushesParcels != "boolean" && n.push(`${s}: "pushesParcels" must be true or false.`), e.homeWait !== void 0) {
			if (e.homeWait !== !0) n.push(`${s}: "homeWait" must be true when it is written.`);
			else for (let t of [
				"rare",
				"boss",
				"single",
				"respawnMaxMs"
			]) e[t] !== void 0 && n.push(`${s}: "homeWait" cannot be written with "${t}".`);
		}
		if (e.noticeTiles !== void 0 && G(e, "noticeTiles", 1, 7, s, n), e.poison !== void 0) {
			let t = e.poison;
			if (!U(t)) n.push(`${s}: "poison" must be an object with "ms".`);
			else {
				ze(t, ["ms", "chance"], `${s} poison`, n);
				let e = t.ms;
				(!W(e) || e < 1e3 || e > 6e5 || e % 1e3 != 0) && n.push(`${s} poison: "ms" must be a whole number of seconds in milliseconds, from 1000 to 600000.`);
			}
		}
		e.loot !== void 0 && Be(e.loot, t, s, n), e.rare !== void 0 && He(e, r, t, s, n), t !== void 0 && We(e, t, s, n), e.hide !== void 0 && Ge(e.hide, t, `${s} hide`, n), e.nameColour !== void 0 && e.nameColour !== "red" && e.nameColour !== "gold" && n.push(`${s}: "nameColour" must be "red" or "gold" when it is written.`), e.boss !== void 0 && Le(e.boss, `${s} boss`, n);
	}), n;
}
function We(e, t, n, r) {
	let i = e.loot;
	if (!Array.isArray(i) || e.slots === 0) return;
	let a = (t.items.find((t) => t.id === `${String(e.id)}-corpse`) ?? t.items.find((e) => e.id === "chest"))?.slots;
	a !== void 0 && i.length > a && r.push(`${n}: ${i.length} loot lines do not fit its corpse of ${a} slots.`);
}
function Ge(e, t, n, r) {
	if (!U(e)) {
		r.push(`${n} must be an object with "item" and "count".`);
		return;
	}
	ze(e, ["item", "count"], n, r);
	let i = e.item;
	(typeof i != "string" || t !== void 0 && !t.items.some((e) => e.id === i)) && r.push(`${n}: "item" must be the id of an item in the items file.`), G(e, "count", 1, 3, n, r);
}
// ../../packages/shared/src/house-floors.ts
var Ke = {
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
[...te.map((e) => Ke[e])], u.indexOf("amulet"), p(12e4, 20), [...Object.values({
	helmet: "straw-hat",
	armour: "plain-shirt",
	legs: "plain-trousers",
	boots: "plain-boots"
})];
// ../../packages/shared/src/npc-effects.ts
var qe = [
	"quest",
	"stageNext",
	"arrival",
	"lesson",
	"price",
	"service",
	"comeBack"
], K = {
	required: [],
	allowed: [],
	by: [],
	first: !1,
	textPrice: !1,
	opens: "none"
}, Je = {
	say: K,
	end: K,
	travel: {
		...K,
		first: !0
	},
	board: {
		...K,
		first: !0
	},
	trade: {
		...K,
		by: ["shop"],
		opens: "shop"
	},
	merge: {
		...K,
		by: ["smith"],
		opens: "smith"
	},
	"quest-start": {
		...K,
		required: ["quest"],
		allowed: ["quest", "comeBack"]
	},
	"quest-done": {
		...K,
		required: ["quest"],
		allowed: ["quest", "stageNext"]
	},
	"house-floor-up": {
		...K,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-down": {
		...K,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-give-up": {
		...K,
		by: ["houseAgent"],
		first: !0
	},
	"house-floor-drop-up": {
		...K,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-drop-down": {
		...K,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-maker-visit": {
		...K,
		by: ["houseHandyman", "houseAgent"],
		textPrice: !0
	},
	"house-move": {
		...K,
		required: ["service"],
		allowed: ["service"],
		by: ["houseMaker"],
		textPrice: !0,
		opens: "placement"
	},
	"house-buy": {
		...K,
		by: ["houseGuide"],
		first: !0,
		textPrice: !0
	},
	depart: {
		...K,
		required: ["arrival"],
		allowed: ["arrival"]
	},
	teach: {
		...K,
		required: ["lesson", "price"],
		allowed: ["lesson", "price"],
		textPrice: !0
	}
}, Ye = [
	"shop",
	"smith",
	"houseAgent",
	"houseMaker",
	"houseHandyman",
	"houseGuide"
], Xe = [
	"house-floor-up",
	"house-floor-down",
	"house-give-up"
], Ze = Object.keys(Je);
function Qe(e) {
	return typeof e == "string" && Ze.includes(e) ? Je[e] : void 0;
}
function $e(e, t) {
	return e?.allowed.includes(t) === !0;
}
var et = Ze.filter((e) => Je[e].textPrice && e !== "house-maker-visit");
`${et.slice(0, -1).join(", ")}${et[et.length - 1]}`, Ye.filter((e) => Xe.some((t) => Je[t].by.includes(e))), (() => {
	let e = [];
	for (let t of qe) {
		let n = Ze.filter((e) => $e(Qe(e), t)), r = e.find((e) => e.effects.join() === n.join());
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
})(), [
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
var tt = 1e5, nt = 2147483647, rt = 1048574, it = 1023, at = ["local", "global"], ot = [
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
], st = /^[A-Za-z0-9_-]+$/;
function q(e, t) {
	return {
		ok: !1,
		problem: e,
		path: t
	};
}
function ct(e, t) {
	return e === "" ? String(t) : `${e}.${t}`;
}
function lt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var ut = () => null;
function J(e, t) {
	return (n, r) => typeof n != "number" || !Number.isInteger(n) ? q("wrong-type", r) : n < e || n > t ? q("out-of-range", r) : null;
}
function dt(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n < 32 || n >= 127 && n <= 159) return !0;
	}
	return !1;
}
function ft(e, t) {
	return (n, r) => typeof n == "string" ? n.length > e ? q("too-long", r) : n.length === 0 || dt(n) || t !== void 0 && !t.test(n) ? q("bad-text", r) : null : q("wrong-type", r);
}
function Y(e) {
	return (t, n) => e.includes(t) ? null : e.some((e) => typeof e == typeof t) ? q("out-of-range", n) : q("wrong-type", n);
}
function pt(e) {
	return (t, n) => t === null ? null : e(t, n);
}
function mt(e) {
	return (t, n) => {
		if (!Array.isArray(t)) return q("wrong-type", n);
		for (let r = 0; r < t.length; r += 1) {
			let i = e(t[r], ct(n, r));
			if (i !== null) return i;
		}
		return null;
	};
}
var ht = (e, t) => lt(e) ? null : q("wrong-type", t), gt = (e, t) => typeof e == "string" ? null : q("wrong-type", t), _t = (e, t) => typeof e == "boolean" ? null : q("wrong-type", t);
function vt(e, t) {
	return (n, r) => {
		if (!lt(n)) return q(r === "" ? "not-object" : "wrong-type", r);
		for (let i of Object.keys(n)) if (!Object.hasOwn(e, i) && !Object.hasOwn(t, i)) return q("extra-field", ct(r, i));
		for (let [t, i] of Object.entries(e)) {
			if (!Object.hasOwn(n, t)) return q("missing-field", ct(r, t));
			let e = i(n[t], ct(r, t));
			if (e !== null) return e;
		}
		for (let [e, i] of Object.entries(t)) {
			let t = Object.hasOwn(n, e) ? i(n[e], ct(r, e)) : null;
			if (t !== null) return t;
		}
		return null;
	};
}
function yt(e) {
	return Object.assign((t, n) => e(t, n), { optional: !0 });
}
function bt(e, t) {
	return vt(e, t);
}
function X(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of Object.entries(t)) {
		let t = Object.entries(i), a = ([, e]) => "optional" in e;
		n.set(r, vt({
			[e]: ut,
			...Object.fromEntries(t.filter((e) => !a(e)))
		}, Object.fromEntries(t.filter(a))));
	}
	return (t, r) => {
		if (!lt(t)) return q(r === "" ? "not-object" : "wrong-type", r);
		let i = t[e], a = typeof i == "string" ? n.get(i) : void 0;
		return a === void 0 ? q("unknown-type", ct(r, e)) : a(t, r);
	};
}
var xt = J(1, rt), Z = J(0, it), St = J(0, 54), Ct = J(0, 49), Q = ft(64), wt = ft(64, /^[a-z0-9-]+$/), Tt = ft(64, /^[a-z0-9-]+$/), Et = vt({
	x: Z,
	y: Z
}, {}), Dt = J(1, 100), Ot = J(0, 16), kt = X("type", {
	corpse: {
		kind: Q,
		x: Z,
		y: Z,
		level: Ot,
		born: J(0, nt)
	},
	chest: {
		x: Z,
		y: Z,
		level: Ot
	},
	quest: {
		x: Z,
		y: Z,
		level: Ot
	},
	item: {
		kind: Q,
		id: J(0, nt),
		x: Z,
		y: Z,
		level: Ot
	},
	depot: {
		x: Z,
		y: Z,
		level: Ot,
		page: J(0, h - 1),
		town: Tt
	}
}), At = yt(kt), jt = X("side", {
	backpack: { slot: St },
	container: { slot: Ct },
	worn: { slot: J(0, u.length - 1) },
	ground: {
		x: Z,
		y: Z,
		level: yt(Ot)
	}
}), Mt = X("type", {
	move: {
		from: St,
		to: St
	},
	active: { slot: J(0, 4) },
	withdraw: {
		from: Ct,
		to: St,
		ref: At
	},
	deposit: {
		from: St,
		to: Ct,
		ref: At
	},
	arrange: {
		from: Ct,
		to: Ct,
		ref: At
	},
	quickLoot: { ref: At },
	close: { ref: At },
	page: {
		page: J(0, h - 1),
		ref: At
	},
	put: {
		from: jt,
		to: jt,
		ref: At
	},
	transfer: {
		from: Ct,
		to: Ct,
		ref: kt,
		toRef: kt
	},
	enter: { place: jt },
	leave: {}
}), Nt = X("type", {
	buy: {
		npc: xt,
		item: Q,
		count: Dt
	},
	sell: {
		npc: xt,
		item: Q,
		count: Dt
	}
}), Pt = X("op", {
	put: {
		slot: St,
		count: Dt,
		price: J(1, tt)
	},
	price: {
		line: J(0, 7),
		price: J(1, tt)
	},
	take: { line: J(0, 7) },
	close: {},
	buy: {
		line: J(0, 7),
		kind: Q,
		price: J(1, tt),
		count: Dt
	}
}), Ft = X("kind", {
	item: {
		from: Et,
		to: Et
	},
	npc: {
		npc: xt,
		to: Et
	},
	thing: {
		from: Et,
		to: Et
	},
	corpse: {
		from: Et,
		to: Et
	}
}), It = bt({
	seq: J(1, nt),
	dir: J(0, 16)
}, {
	face: J(0, 3),
	action: Q,
	choice: Q,
	at: Et,
	target: pt(xt),
	stance: Y(["sword", "shield"]),
	sneak: Y([!0, !1]),
	inventory: Mt,
	label: bt({
		name: Q,
		town: Tt
	}, {}),
	profession: Q,
	talk: bt({
		npc: xt,
		choice: Q
	}, { house: wt }),
	trade: Nt,
	merge: bt({
		npc: xt,
		kind: Q
	}, {}),
	houseList: bt({
		op: Y(["add", "remove"]),
		list: Y(d),
		name: Q
	}, {}),
	houseEdit: bt({ kind: Y([
		"wall",
		"door",
		"window",
		"remove"
	]) }, {}),
	homeMaker: X("service", {
		stairs: { joint: J(0, 5) },
		bed: { from: Et }
	}),
	stall: Pt,
	shove: Ft,
	respawn: Y([!0])
}), Lt = X("type", {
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
	}
});
X("type", {
	hello: {
		token: ft(128, st),
		protocol: J(1, nt)
	},
	input: { input: It },
	say: {
		channel: Y(at),
		text: ft(200)
	},
	ping: {},
	command: { command: Lt }
});
var Rt = J(0, 2 ** 53 - 1);
X("type", {
	welcome: {
		protocol: Rt,
		content: gt,
		playerId: Rt,
		tick: Rt,
		tickHz: Rt
	},
	snapshot: {
		ack: Rt,
		state: ht,
		whole: _t,
		creatures: mt(ht),
		gone: mt(Rt)
	},
	chat: {
		from: gt,
		channel: Y(at),
		text: gt
	},
	pong: {},
	refused: { problem: Y(ot) }
});
// src/live/live-read.ts
var zt = 3;
function Bt(e, t) {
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
function Vt(e, t) {
	return `${e} cannot be used: ${t.slice(0, zt).join(" ")}`;
}
function Ht(e, t) {
	let r = {};
	for (let t of n) {
		let n = Bt(t, e[t]);
		if (!n.ok) return n;
		r[t] = n.value;
	}
	let i = Ue(r["monsters.json"], t.items);
	if (i.length > 0) return {
		ok: !1,
		reason: Vt("monsters.json", i)
	};
	let a = r["monsters.json"], o = Se(r["maps/test.json"], r["tiles.json"], a.monsters.map((e) => e.id), t.npcs.npcs.map((e) => e.id), t.items.items, a.monsters.filter((e) => e.homeWait === !0).map((e) => e.id));
	return o.length > 0 ? {
		ok: !1,
		reason: Vt("The live map", o)
	} : {
		ok: !0,
		files: {
			map: r["maps/test.json"],
			tiles: r["tiles.json"],
			monsters: a
		}
	};
}
// src/live/live-payload.ts
var Ut = "test", Wt = "Live map save ", Gt = /^gravia-live-save 1 sha256=([0-9a-f]{64})$/, Kt = /^[A-Za-z0-9+/]+={0,2}$/, qt = /^[0-9a-f]{16}$/, Jt = /^[0-9A-Za-z._-]{1,64}$/, Yt = /[\p{C}\p{Zl}\p{Zp}]/u, Xt = /^[0-9a-f]{64}$/, Zt = [
	"format",
	"expectedRev",
	"build",
	"savedAt",
	"nonce",
	"note",
	"base",
	"files"
], Qt = "the save is too big for one GitHub issue";
function $t(e) {
	return Uint8Array.from(atob(e), (e) => e.charCodeAt(0));
}
function $(e) {
	return {
		ok: !1,
		verdict: "malformed",
		reason: e
	};
}
function en(e) {
	if (e.length > 60200) return $(Qt);
	let t = e.split("\n");
	if (t.length !== 2) return $("the body must be a header line and one data line");
	let n = Gt.exec(t[0]);
	if (n === null) return $("the header line is not \"gravia-live-save 1 sha256=<hex>\"");
	let r = t[1];
	return !Kt.test(r) || r.length % 4 != 0 ? $("the data line is not base64") : {
		ok: !0,
		sha256: n[1],
		base64: r
	};
}
function tn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function nn(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return $("the payload is not valid JSON");
	}
	if (!tn(t)) return $("the payload is not a JSON object");
	for (let e of Object.keys(t)) if (!Zt.includes(e)) return $(`unknown key "${e}"`);
	if (t.format !== 1 && t.format !== 2) return $("format must be 1 or 2");
	if (t.format === 1 && Object.hasOwn(t, "base")) return $("unknown key \"base\"");
	let { expectedRev: r, build: i, savedAt: o, nonce: s, files: c } = t;
	if (typeof r != "number" || !Number.isInteger(r) || r < 1) return $("expectedRev must be a positive whole number");
	if (typeof i != "string" || !Jt.test(i)) return $("build is not a build id");
	if (typeof o != "string" || !a.test(o) || Number.isNaN(Date.parse(o))) return $("savedAt must be an ISO 8601 UTC time");
	if (typeof s != "string" || !qt.test(s)) return $("nonce must be 16 hex characters");
	if (Object.hasOwn(t, "note")) {
		let e = t.note;
		if (typeof e != "string") return $("note must be a string");
		if (Array.from(e).length > 200) return $("note is over 200 characters");
		if (Yt.test(e)) return $("note has a character that cannot be shown");
	}
	if (!tn(c)) return $("files must be an object");
	for (let e of Object.keys(c)) if (!n.includes(e)) return $(`unknown file "${e}"`);
	let l = {};
	for (let e of n) {
		let n = c[e];
		if (n !== void 0 || t.format !== 2) {
			if (typeof n != "string") return $(`file "${e}" must be a text`);
			l[e] = n;
		}
	}
	let u;
	if (t.format === 1) u = {
		format: 1,
		expectedRev: r,
		build: i,
		savedAt: o,
		nonce: s,
		files: l
	};
	else {
		if (Object.keys(l).length === 0) return $("files must hold at least one file");
		let e = t.base;
		if (!tn(e)) return $("base must be an object");
		let a = {};
		for (let t of Object.keys(e)) if (!n.includes(t)) return $(`unknown base file "${t}"`);
		for (let t of n) {
			let n = e[t];
			if (typeof n != "string" || !Xt.test(n)) return $(`base of "${t}" must be a sha-256`);
			a[t] = n;
		}
		u = {
			format: 2,
			expectedRev: r,
			build: i,
			savedAt: o,
			nonce: s,
			base: a,
			files: l
		};
	}
	return typeof t.note == "string" && (u.note = t.note), {
		ok: !0,
		payload: u
	};
}
async function rn(e, t, n = c) {
	let r = en(e);
	if (!r.ok) return r;
	let i;
	try {
		let e = await t($t(r.base64));
		i = new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !0
		}).decode(e);
	} catch {
		return $("the data is not valid compressed text");
	}
	return await n(i) === r.sha256 ? nn(i) : $("the sha-256 of the payload differs from the header");
}
function an(e, t) {
	let n = t.getTime() - Date.parse(e);
	return Number.isNaN(n) || n > 18e5 ? {
		ok: !1,
		verdict: "late",
		reason: "the save waited too long for the checker and is not applied"
	} : { ok: !0 };
}
async function on(e, t, r = c) {
	if (e.format === 1) return {
		ok: !0,
		files: e.files
	};
	let i = {};
	for (let a of n) {
		let n = e.files[a];
		if (n !== void 0) {
			i[a] = n;
			continue;
		}
		let o = t[a];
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
function sn(e, t) {
	let n = Ht(e.files, t);
	return n.ok ? n.files.map.name === "test" ? {
		ok: !0,
		...n.files
	} : {
		ok: !1,
		verdict: "invalid",
		reason: `The live map is named "${Ut}" and cannot be renamed.`
	} : {
		ok: !1,
		verdict: "invalid",
		reason: n.reason
	};
}
async function cn(e, t, r, i = c) {
	let a = {};
	for (let t of n) a[t] = await i(e.files[t]);
	if (n.every((e) => a[e] === t.files[e])) return {
		kind: "identical",
		rev: t.rev
	};
	if (t.rev !== e.expectedRev) return {
		kind: "stale",
		live: {
			rev: t.rev,
			savedAt: t.savedAt,
			by: t.by
		}
	};
	let o = {
		format: 2,
		rev: t.rev + 1,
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
var ln = {
	items: e,
	npcs: t
};
export { n as LIVE_FILES, Wt as LIVE_TITLE_PREFIX, sn as checkLivePayload, an as checkLivePayloadAge, on as completeLivePayload, rn as decodeLivePayload, ln as known, cn as nextManifest, s as parseLiveManifest, en as splitLiveBody };
