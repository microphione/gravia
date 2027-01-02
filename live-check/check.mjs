// src/live/live-known.ts
var e = {
	offline: {
		format: 1,
		hours: [
			1,
			4,
			8
		],
		activities: {
			training: {
				triesPerHour: 150,
				skills: {
					warrior: "blade",
					rogue: "blade",
					mage: "magic",
					villager: "fist"
				}
			},
			hunting: {
				experiencePerHour: 8,
				itemsPerHour: [{
					item: "rat-tail",
					count: 1
				}]
			},
			gathering: { itemsPerHour: [{
				item: "cheese",
				count: 1
			}] }
		}
	},
	boats: {
		format: 1,
		periodMs: 3e5,
		crossingMs: 6e4,
		level: 8,
		islands: [{
			quay: {
				x: 46,
				y: 37
			},
			landings: [{
				x: 46,
				y: 38
			}, {
				x: 46,
				y: 36
			}]
		}, {
			quay: {
				x: 57,
				y: 37
			},
			landings: [{
				x: 57,
				y: 38
			}, {
				x: 57,
				y: 36
			}]
		}],
		routes: [[
			{
				x: 47,
				y: 37,
				permille: 0
			},
			{
				x: 49,
				y: 35,
				permille: 290
			},
			{
				x: 53,
				y: 35,
				permille: 710
			},
			{
				x: 55,
				y: 37,
				permille: 1e3
			}
		], [
			{
				x: 55,
				y: 37,
				permille: 0
			},
			{
				x: 53,
				y: 39,
				permille: 290
			},
			{
				x: 49,
				y: 39,
				permille: 710
			},
			{
				x: 47,
				y: 37,
				permille: 1e3
			}
		]]
	},
	stalls: {
		format: 1,
		leaseMs: 864e5,
		buyerDayGold: 200,
		standIns: [{
			x: 145,
			y: 50,
			level: 8,
			owner: "Brisa",
			lines: [
				{
					item: "health-potion",
					count: 3,
					price: 50
				},
				{
					item: "leather-cap-1",
					count: 1,
					price: 35
				},
				{
					item: "iron-ore",
					count: 5,
					price: 7
				},
				{
					item: "log",
					count: 5,
					price: 4
				}
			]
		}]
	},
	skulls: {
		format: 1,
		blockMs: 6e4,
		killBlockMs: 9e5,
		damageWindowMs: 3e5,
		maxCounted: 5,
		damagePercent: 50,
		blackDamagePercent: 100,
		blackHealth: 40,
		revengeMs: 2592e5,
		windowsMs: {
			day: 864e5,
			week: 6048e5,
			month: 2592e6
		},
		red: {
			kills: {
				day: 3,
				week: 4,
				month: 6
			},
			lastsMs: 6048e5
		},
		black: {
			kills: {
				day: 5,
				week: 7,
				month: 10
			},
			lastsMs: 12096e5
		}
	},
	status: {
		format: 1,
		battleMs: 6e4
	},
	sneaking: {
		format: 1,
		growth: {
			base: 50,
			num: 13,
			den: 10,
			start: 0
		},
		maxLevel: 10,
		startPercent: 20,
		percentPerLevel: 3,
		speedPercent: 40,
		darkPercent: 60,
		litPercent: 110,
		bareVisibility: 65
	},
	taming: {
		item: "taming-bell",
		chance: 20,
		usedUpChance: 40,
		kinds: {
			rat: { bonus: {
				type: "experience",
				amount: 5
			} },
			"grey-rat": { bonus: {
				type: "regen",
				amount: 25
			} }
		}
	},
	tutorial: {
		format: 1,
		steps: [
			{
				id: "wake",
				done: {
					type: "any",
					of: [{
						type: "quest",
						id: "mums-knife",
						state: "active"
					}, {
						type: "talkOver",
						npc: 520,
						at: {
							x: 301,
							y: 16,
							level: 9
						}
					}]
				},
				guide: "Mum is here. Tap her or press E to talk."
			},
			{
				id: "trousers",
				done: {
					type: "carries",
					item: "linen-trousers"
				},
				guide: "Drag the trousers from the floor to a slot.",
				touchGuide: "Touch the trousers and drag them to a slot."
			},
			{
				id: "dress",
				done: {
					type: "any",
					of: [{
						type: "packed",
						item: "linen-trousers"
					}, {
						type: "worn",
						items: ["linen-trousers"]
					}]
				},
				guide: "Drag the trousers onto the equipment.",
				touchGuide: "Tap the bag button, drag the trousers on."
			},
			{
				id: "equip",
				done: {
					type: "worn",
					items: ["linen-trousers"]
				},
				guide: "Drag the trousers onto the equipment.",
				touchGuide: "Tap the bag button, drag the trousers on."
			},
			{
				id: "dress-all",
				done: {
					type: "worn",
					items: [
						"linen-trousers",
						"linen-shirt",
						"leather-boots"
					]
				},
				guide: "Take the shirt from the wardrobe, wear boots.",
				touchGuide: "Tap the wardrobe, take the shirt, wear boots.",
				hints: [
					{
						item: "linen-trousers",
						state: "fetch",
						guide: "Drag the trousers from the floor to a slot.",
						touchGuide: "Touch the trousers, drag them to a slot."
					},
					{
						item: "linen-trousers",
						state: "wear",
						guide: "Drag the trousers onto the equipment.",
						touchGuide: "Tap the bag button, drag the trousers on."
					},
					{
						item: "linen-shirt",
						state: "fetch",
						guide: "Take the shirt from the wardrobe.",
						touchGuide: "Tap the wardrobe, take the shirt."
					},
					{
						item: "linen-shirt",
						state: "wear",
						guide: "Drag the shirt onto the equipment.",
						touchGuide: "Tap the bag button, drag the shirt on."
					},
					{
						item: "leather-boots",
						state: "fetch",
						guide: "Drag the boots from the floor to a slot.",
						touchGuide: "Touch the boots, drag them to a slot."
					},
					{
						item: "leather-boots",
						state: "wear",
						guide: "Drag the boots onto the equipment.",
						touchGuide: "Tap the bag button, drag the boots on."
					}
				]
			},
			{
				id: "downstairs",
				done: {
					type: "inBox",
					box: {
						x0: 299,
						y0: 13,
						x1: 305,
						y1: 18,
						level: 8
					}
				},
				guide: "Go downstairs. Something smells good."
			},
			{
				id: "eat",
				done: {
					type: "any",
					of: [
						{
							type: "inBox",
							box: {
								x0: 301,
								y0: 15,
								x1: 301,
								y1: 15,
								level: 8
							}
						},
						{ type: "sitting" },
						{ type: "full" }
					]
				},
				guide: "Walk onto the marked chair.",
				touchGuide: "Walk onto the marked chair."
			},
			{
				id: "eat-sit",
				done: {
					type: "any",
					of: [{ type: "sitting" }, { type: "full" }]
				},
				guide: "Click the star or press E, pick Sit.",
				touchGuide: "Tap the star, pick Sit."
			},
			{
				id: "eat-look",
				done: { type: "full" },
				guide: "Hold Ctrl, click the soup on the table.",
				touchGuide: "Hold the magnifier, tap the soup.",
				hints: [{
					item: "mums-meal",
					state: "held",
					guide: "Now click the soup on the table.",
					touchGuide: "Keep holding, tap the soup."
				}, {
					item: "mums-meal",
					state: "menu",
					guide: "Pick Eat.",
					touchGuide: "Pick Eat."
				}]
			},
			{
				id: "ask-mum",
				done: {
					type: "quest",
					id: "mums-knife",
					state: "active"
				},
				guide: "Talk to Mum. She has a task for you."
			},
			{
				id: "knife-tile",
				done: {
					type: "any",
					of: [{
						type: "inBox",
						box: {
							x0: 300,
							y0: 14,
							x1: 300,
							y1: 14,
							level: 8
						}
					}, {
						type: "carries",
						item: "chipped-knife"
					}]
				},
				guide: "Walk onto the marked tile by the chest.",
				touchGuide: "Walk onto the marked tile by the chest."
			},
			{
				id: "knife",
				done: {
					type: "carries",
					item: "chipped-knife"
				},
				guide: "Click the star or press E, pick Open.",
				touchGuide: "Tap the star, pick Open.",
				hints: [{
					item: "chipped-knife",
					state: "menu",
					guide: "Now pick Open."
				}, {
					item: "chipped-knife",
					state: "fetch",
					guide: "Drag the knife into your backpack."
				}]
			},
			{
				id: "smith-walk",
				done: {
					type: "any",
					of: [{
						type: "inBox",
						box: {
							x0: 312,
							y0: 12,
							x1: 316,
							y1: 15,
							level: 8
						}
					}, {
						type: "quest",
						id: "smith-knife",
						state: "done"
					}]
				},
				guide: "Follow the arrow to the smithy.",
				remind: "You were to take the knife to the smith. I am waiting."
			},
			{
				id: "smith",
				done: {
					type: "quest",
					id: "smith-knife",
					state: "done"
				},
				guide: "Ask the smith to mend the knife.",
				remind: "You were to take the knife to the smith. I am waiting.",
				target: {
					x: 314,
					y: 13,
					level: 8
				}
			},
			{
				id: "mum-walk",
				done: {
					type: "any",
					of: [{
						type: "inBox",
						box: {
							x0: 299,
							y0: 13,
							x1: 305,
							y1: 18,
							level: 8
						}
					}, {
						type: "quest",
						id: "mums-knife",
						state: "done"
					}]
				},
				guide: "Follow the arrow home to Mum.",
				remind: "You were to bring me the knife."
			},
			{
				id: "back-to-mum",
				done: {
					type: "quest",
					id: "mums-knife",
					state: "done"
				},
				guide: "Give Mum the knife. Tap her or press E.",
				touchGuide: "Give Mum the knife. Tap her.",
				remind: "You were to bring me the knife.",
				target: {
					x: 299,
					y: 14,
					level: 8
				}
			},
			{
				id: "dad-walk",
				done: {
					type: "any",
					of: [{
						type: "inBox",
						box: {
							x0: 309,
							y0: 22,
							x1: 313,
							y1: 26,
							level: 8
						}
					}, {
						type: "quest",
						id: "dads-loaf",
						state: "done"
					}]
				},
				guide: "Follow the arrow to Dad's stall.",
				remind: "You were to take the loaf to Dad."
			},
			{
				id: "dad",
				done: {
					type: "quest",
					id: "dads-loaf",
					state: "done"
				},
				guide: "Give Dad the loaf. Tap him or press E.",
				touchGuide: "Give Dad the loaf. Tap him.",
				remind: "You were to take the loaf to Dad.",
				target: {
					x: 311,
					y: 24,
					level: 8
				}
			},
			{
				id: "to-store",
				done: {
					type: "any",
					of: [{
						type: "inBox",
						box: {
							x0: 304,
							y0: 49,
							x1: 312,
							y1: 52,
							level: 8
						}
					}, {
						type: "inBox",
						box: {
							x0: 304,
							y0: 54,
							x1: 312,
							y1: 58,
							level: 8
						}
					}]
				},
				guide: "Follow the lane south to the storehouse.",
				remind: "You were to chase the rats out of the storehouse. Dad will be cross."
			},
			{
				id: "pitchfork",
				done: {
					type: "carries",
					item: "old-pitchfork"
				},
				guide: "Pick up the pitchfork by the storehouse door.",
				remind: "You were to chase the rats out of the storehouse. Dad will be cross.",
				target: {
					x: 307,
					y: 52,
					level: 8
				}
			},
			{
				id: "rats",
				done: {
					type: "cleared",
					box: {
						x0: 304,
						y0: 54,
						x1: 312,
						y1: 58,
						level: 8
					}
				},
				guide: "Hold the pitchfork. Go in, kill the rats.",
				hints: [{
					item: "old-pitchfork",
					state: "wear",
					guide: "Another slot is lit. Click the pitchfork.",
					touchGuide: "Another slot is lit. Tap the pitchfork."
				}, {
					item: "old-pitchfork",
					state: "fetch",
					guide: "Move the pitchfork from your bag to the bar."
				}],
				remind: "You were to chase the rats out of the storehouse. Dad will be cross."
			},
			{
				id: "hay",
				done: {
					type: "things",
					tile: 401,
					box: {
						x0: 312,
						y0: 54,
						x1: 312,
						y1: 58,
						level: 8
					},
					count: 3
				},
				guide: "Fork in hand: push the hay to the wall.",
				hints: [{
					item: "old-pitchfork",
					state: "wear",
					guide: "Another slot is lit. Click the pitchfork.",
					touchGuide: "Another slot is lit. Tap the pitchfork."
				}, {
					item: "old-pitchfork",
					state: "fetch",
					guide: "Move the pitchfork from your bag to the bar."
				}],
				remind: "You were to fork the hay over in the storehouse. Dad will be cross."
			},
			{
				id: "nap",
				done: {
					type: "sitting",
					box: {
						x0: 304,
						y0: 57,
						x1: 304,
						y1: 57,
						level: 8
					}
				},
				guide: "Tired. Lie down on the hay and rest.",
				remind: "You were to rest on the hay in the storehouse."
			},
			{
				id: "night-wake",
				done: {
					type: "inBox",
					box: {
						x0: 307,
						y0: 38,
						x1: 309,
						y1: 40,
						level: 8
					}
				},
				guide: "Night. Smoke over the village. Go home.",
				hints: [{
					item: "torch",
					state: "fetch",
					guide: "Dark out. Take the torch by the hay."
				}, {
					item: "torch",
					state: "wear",
					guide: "Put the torch in your shield slot for light."
				}],
				remind: "The village is burning. You were to go home."
			},
			{
				id: "warning",
				done: {
					type: "lesson",
					lesson: "sneaking"
				},
				guide: "Someone hides by the cart. Talk to him.",
				remind: "Someone hides by the cart. Talk to him.",
				target: {
					x: 309,
					y: 37,
					level: 8
				}
			},
			{
				id: "night-home",
				done: {
					type: "inBox",
					box: {
						x0: 300,
						y0: 20,
						x1: 300,
						y1: 20,
						level: 8
					},
					facing: 3
				},
				guide: "Sneak (C) to the marked window.",
				touchGuide: "Sneak to the marked window.",
				hints: [{
					state: "turn",
					guide: "Turn to the window: press up.",
					touchGuide: "Turn to the window: push the stick up."
				}, {
					state: "idle",
					guide: "Press up to look in through the window.",
					touchGuide: "Push the stick up to look in the window."
				}],
				remind: "You were to sneak past the guards and go home."
			},
			{
				id: "witness",
				done: {
					type: "talkOver",
					npc: 538,
					at: {
						x: 299,
						y: 14,
						level: 8
					}
				},
				guide: "Stay hidden. Watch. Do not move.",
				remind: "You were to watch from the window, hidden.",
				watch: {
					x: 299,
					y: 15,
					level: 8
				}
			},
			{
				id: "witness-dad",
				done: {
					type: "talkOver",
					npc: 538,
					at: {
						x: 299,
						y: 15,
						level: 8
					}
				},
				guide: "Stay hidden. Watch. Do not move.",
				remind: "You were to watch from the window, hidden.",
				watch: {
					x: 299,
					y: 15,
					level: 8
				}
			},
			{
				id: "witness-mum",
				done: {
					type: "talkOver",
					npc: 538,
					at: {
						x: 304,
						y: 14,
						level: 8
					}
				},
				guide: "Stay hidden. Watch. Do not move.",
				remind: "You were to watch from the window, hidden.",
				watch: {
					x: 299,
					y: 15,
					level: 8
				}
			},
			{
				id: "keepsake",
				done: {
					type: "carries",
					item: "parents-medallion"
				},
				guide: "Take Mum's medallion.",
				hints: [
					{
						state: "upstairs",
						guide: "Go downstairs to the kitchen."
					},
					{
						state: "far",
						guide: "The door is barred. Go to the marked tile."
					},
					{
						state: "shuttered",
						guide: "Press E to take the shutters off.",
						touchGuide: "Tap the star button, then Unshutter."
					},
					{
						state: "turn",
						guide: "Turn to face the window."
					},
					{
						state: "closed",
						guide: "Press E, then 1: open the window.",
						touchGuide: "Tap the star button, then Open."
					},
					{
						state: "open",
						guide: "Press E, then 2: climb through.",
						touchGuide: "Tap the star button, then Climb."
					},
					{
						state: "idle",
						guide: "Face the window: E, 1. Then E, 2.",
						touchGuide: "Star, then Open. Star again, then Climb."
					}
				],
				remind: "You were to take Mum's medallion.",
				target: {
					x: 299,
					y: 16,
					level: 8
				}
			},
			{
				id: "ambush-sneak",
				done: {
					type: "any",
					of: [{ type: "sneaking" }, { type: "ambushed" }]
				},
				guide: "Press C to sneak.",
				touchGuide: "Tap the sneak button.",
				hints: [
					{
						state: "gone",
						guide: "Step back. He returns to his post."
					},
					{
						state: "awake",
						guide: "He saw you. Get away, then sneak back."
					},
					{
						state: "upstairs",
						guide: "Go downstairs to the window."
					},
					{
						state: "far",
						guide: "Climb back out. Go to the marked tile."
					},
					{
						state: "shuttered",
						guide: "Press E to take the shutters off.",
						touchGuide: "Tap the star button, then Unshutter."
					},
					{
						state: "turn",
						guide: "Turn to face the window."
					},
					{
						state: "closed",
						guide: "Press E, then 1: open the window.",
						touchGuide: "Tap the star button, then Open."
					},
					{
						state: "open",
						guide: "Press E, then 2: climb out.",
						touchGuide: "Tap the star button, then Climb."
					},
					{
						state: "idle",
						guide: "Face the window: E, 1. Then E, 2.",
						touchGuide: "Star, then Open. Star again, then Climb."
					}
				],
				remind: "You were to strike the soldier from behind."
			},
			{
				id: "ambush-walk",
				done: {
					type: "any",
					of: [{
						type: "inBox",
						box: {
							x0: 304,
							y0: 24,
							x1: 304,
							y1: 24,
							level: 8
						}
					}, { type: "ambushed" }]
				},
				guide: "Sneak to the marked tile behind the soldier.",
				hints: [
					{
						state: "gone",
						guide: "Step back. He returns to his post."
					},
					{
						state: "awake",
						guide: "He saw you. Get away, then sneak back."
					},
					{
						state: "upright",
						guide: "Sneak again: press C.",
						touchGuide: "Sneak again: tap the sneak button."
					},
					{
						state: "upstairs",
						guide: "Go downstairs to the window."
					},
					{
						state: "far",
						guide: "Climb back out. Go to the marked tile."
					},
					{
						state: "shuttered",
						guide: "Press E to take the shutters off.",
						touchGuide: "Tap the star button, then Unshutter."
					},
					{
						state: "turn",
						guide: "Turn to face the window."
					},
					{
						state: "closed",
						guide: "Press E, then 1: open the window.",
						touchGuide: "Tap the star button, then Open."
					},
					{
						state: "open",
						guide: "Press E, then 2: climb out.",
						touchGuide: "Tap the star button, then Climb."
					},
					{
						state: "idle",
						guide: "Face the window: E, 1. Then E, 2.",
						touchGuide: "Star, then Open. Star again, then Climb."
					}
				],
				remind: "You were to strike the soldier from behind."
			},
			{
				id: "ambush-aim",
				done: {
					type: "any",
					of: [{
						type: "aiming",
						at: {
							x: 306,
							y: 23,
							level: 8
						}
					}, { type: "ambushed" }]
				},
				guide: "Now click the soldier to mark him.",
				touchGuide: "Now tap the soldier to mark him.",
				hints: [
					{
						state: "gone",
						guide: "Step back. He returns to his post."
					},
					{
						state: "awake",
						guide: "He saw you. Get away, then sneak back."
					},
					{
						state: "upright",
						guide: "Sneak again: press C.",
						touchGuide: "Sneak again: tap the sneak button."
					}
				],
				remind: "You were to strike the soldier from behind.",
				target: {
					x: 306,
					y: 23,
					level: 8
				}
			},
			{
				id: "ambush-strike",
				done: { type: "ambushed" },
				guide: "Sneak up to him: a critical hit!",
				hints: [
					{
						state: "gone",
						guide: "Step back. He returns to his post."
					},
					{
						state: "awake",
						guide: "He saw you. Get away, then sneak back."
					},
					{
						state: "upright",
						guide: "Sneak again: press C.",
						touchGuide: "Sneak again: tap the sneak button."
					},
					{
						state: "unaimed",
						guide: "He is not marked. Click him again.",
						touchGuide: "He is not marked. Tap him again."
					}
				],
				remind: "You were to strike the soldier from behind.",
				target: {
					x: 306,
					y: 23,
					level: 8
				}
			},
			{
				id: "escape",
				done: {
					type: "inBox",
					box: {
						x0: 327,
						y0: 42,
						x1: 327,
						y1: 43,
						level: 8
					}
				},
				guide: "Sneak (C) past the soldiers to the dock.",
				touchGuide: "Sneak again, past the soldiers to the dock.",
				hints: [
					{
						item: "old-pitchfork",
						state: "wear",
						guide: "Another slot is lit. Click the pitchfork.",
						touchGuide: "Another slot is lit. Tap the pitchfork."
					},
					{
						item: "old-pitchfork",
						state: "fetch",
						guide: "Move the pitchfork from your bag to the bar."
					},
					{
						item: "old-pitchfork",
						state: "held",
						guide: "Finish him with the fork in your hand."
					},
					{
						item: "small-health-potion",
						state: "body",
						guide: "He has a potion. Click his body.",
						touchGuide: "He has a potion. Tap his body."
					},
					{
						item: "small-health-potion",
						state: "fetch",
						guide: "Drag the potion onto your bar."
					},
					{
						item: "small-health-potion",
						state: "wear",
						guide: "Click the potion on your bar.",
						touchGuide: "Tap the potion on your bar."
					},
					{
						item: "small-health-potion",
						state: "held",
						guide: "Press F: you heal from the bar.",
						touchGuide: "Big button: you heal from the bar."
					}
				],
				remind: "You were to find the ferryman at the burned dock."
			},
			{
				id: "ferryman",
				done: {
					type: "talkOver",
					npc: 531,
					at: {
						x: 326,
						y: 42,
						level: 8
					}
				},
				guide: "Talk to the man in the bushes.",
				remind: "You were to talk to the man in the bushes.",
				target: {
					x: 326,
					y: 43,
					level: 8
				}
			},
			{
				id: "boat",
				done: {
					type: "cleared",
					box: {
						x0: 327,
						y0: 45,
						x1: 329,
						y1: 47,
						level: 8
					}
				},
				guide: "Beat the guard on the beach. Reach the boat.",
				remind: "You were to get to the boat in the cove.",
				target: {
					x: 328,
					y: 45,
					level: 8
				}
			},
			{
				id: "leave",
				done: { type: "end" },
				guide: "Talk to the ferryman. Leave the island.",
				remind: "You were to leave the island by boat.",
				target: {
					x: 329,
					y: 46,
					level: 8
				}
			}
		],
		laid: [
			{
				step: "wake",
				item: "linen-trousers",
				at: {
					x: 301,
					y: 15,
					level: 9
				}
			},
			{
				step: "wake",
				item: "leather-boots",
				at: {
					x: 302,
					y: 16,
					level: 9
				}
			},
			{
				step: "trousers",
				item: "linen-trousers",
				at: {
					x: 301,
					y: 15,
					level: 9
				}
			},
			{
				step: "trousers",
				item: "leather-boots",
				at: {
					x: 302,
					y: 16,
					level: 9
				}
			},
			{
				step: "dress",
				item: "leather-boots",
				at: {
					x: 302,
					y: 16,
					level: 9
				}
			},
			{
				step: "dress",
				item: "linen-trousers",
				at: {
					x: 301,
					y: 15,
					level: 9
				}
			},
			{
				step: "eat",
				item: "mums-meal",
				at: {
					x: 301,
					y: 16,
					level: 8
				}
			},
			{
				step: "eat-sit",
				item: "mums-meal",
				at: {
					x: 301,
					y: 16,
					level: 8
				}
			},
			{
				step: "eat-look",
				item: "mums-meal",
				at: {
					x: 301,
					y: 16,
					level: 8
				}
			},
			{
				step: "equip",
				item: "leather-boots",
				at: {
					x: 302,
					y: 16,
					level: 9
				}
			},
			{
				step: "equip",
				item: "linen-trousers",
				at: {
					x: 301,
					y: 15,
					level: 9
				}
			},
			{
				step: "dress-all",
				item: "leather-boots",
				at: {
					x: 302,
					y: 16,
					level: 9
				}
			},
			{
				step: "dress-all",
				item: "linen-trousers",
				at: {
					x: 301,
					y: 15,
					level: 9
				}
			},
			{
				step: "to-store",
				item: "old-pitchfork",
				at: {
					x: 307,
					y: 52,
					level: 8
				}
			},
			{
				step: "pitchfork",
				item: "old-pitchfork",
				at: {
					x: 307,
					y: 52,
					level: 8
				}
			},
			{
				step: "rats",
				item: "old-pitchfork",
				at: {
					x: 307,
					y: 52,
					level: 8
				}
			},
			{
				step: "hay",
				item: "old-pitchfork",
				at: {
					x: 307,
					y: 52,
					level: 8
				}
			},
			{
				step: "nap",
				item: "old-pitchfork",
				at: {
					x: 307,
					y: 52,
					level: 8
				}
			},
			{
				step: "night-wake",
				item: "torch",
				at: {
					x: 305,
					y: 58,
					level: 8
				}
			},
			{
				step: "keepsake",
				item: "parents-medallion",
				at: {
					x: 299,
					y: 16,
					level: 8
				}
			}
		],
		restock: [
			{
				step: "dress",
				item: "linen-shirt",
				at: {
					x: 300,
					y: 13,
					level: 9
				}
			},
			{
				step: "knife-tile",
				item: "chipped-knife",
				at: {
					x: 300,
					y: 13,
					level: 8
				}
			},
			{
				step: "knife",
				item: "chipped-knife",
				at: {
					x: 300,
					y: 13,
					level: 8
				}
			},
			{
				step: "smith-walk",
				item: "chipped-knife",
				at: {
					x: 300,
					y: 13,
					level: 8
				}
			},
			{
				step: "smith",
				item: "chipped-knife",
				at: {
					x: 300,
					y: 13,
					level: 8
				}
			},
			{
				step: "equip",
				item: "linen-shirt",
				at: {
					x: 300,
					y: 13,
					level: 9
				}
			},
			{
				step: "dress-all",
				item: "linen-shirt",
				at: {
					x: 300,
					y: 13,
					level: 9
				}
			}
		],
		regive: [
			{
				step: "mum-walk",
				item: "kitchen-knife"
			},
			{
				step: "back-to-mum",
				item: "kitchen-knife"
			},
			{
				step: "dad-walk",
				item: "dads-loaf"
			},
			{
				step: "dad",
				item: "dads-loaf"
			},
			{
				step: "ambush-sneak",
				item: "parents-medallion"
			},
			{
				step: "ambush-walk",
				item: "parents-medallion"
			},
			{
				step: "ambush-aim",
				item: "parents-medallion"
			},
			{
				step: "ambush-strike",
				item: "parents-medallion"
			},
			{
				step: "escape",
				item: "parents-medallion"
			},
			{
				step: "ferryman",
				item: "parents-medallion"
			},
			{
				step: "boat",
				item: "parents-medallion"
			},
			{
				step: "leave",
				item: "parents-medallion"
			}
		],
		walks: [
			{
				steps: ["wake"],
				npc: 520,
				path: [
					{
						x: 303,
						y: 15,
						level: 9
					},
					{
						x: 302,
						y: 15,
						level: 9
					},
					{
						x: 302,
						y: 16,
						level: 9
					},
					{
						x: 301,
						y: 16,
						level: 9
					}
				]
			},
			{
				steps: [
					"trousers",
					"dress",
					"equip",
					"dress-all",
					"downstairs",
					"eat",
					"eat-sit",
					"eat-look",
					"ask-mum",
					"knife-tile",
					"knife",
					"smith-walk",
					"smith",
					"mum-walk",
					"back-to-mum",
					"dad-walk",
					"dad",
					"to-store",
					"pitchfork",
					"rats",
					"hay",
					"nap"
				],
				npc: 520,
				after: "talk-end",
				path: [
					{
						x: 302,
						y: 16,
						level: 9
					},
					{
						x: 302,
						y: 15,
						level: 9
					},
					{
						x: 303,
						y: 15,
						level: 9
					},
					{
						x: 303,
						y: 14,
						level: 9
					}
				],
				jump: {
					x: 303,
					y: 15,
					level: 8
				}
			},
			{
				steps: [
					"trousers",
					"dress",
					"equip",
					"dress-all",
					"downstairs",
					"eat",
					"eat-sit",
					"eat-look",
					"ask-mum",
					"knife-tile",
					"knife",
					"smith-walk",
					"smith",
					"mum-walk",
					"back-to-mum",
					"dad-walk",
					"dad",
					"to-store",
					"pitchfork",
					"rats",
					"hay",
					"nap"
				],
				npc: 520,
				after: "talk-end",
				path: [
					{
						x: 302,
						y: 15,
						level: 8
					},
					{
						x: 302,
						y: 14,
						level: 8
					},
					{
						x: 301,
						y: 14,
						level: 8
					},
					{
						x: 300,
						y: 14,
						level: 8
					},
					{
						x: 299,
						y: 14,
						level: 8
					}
				]
			},
			{
				steps: ["witness"],
				npc: 538,
				path: [
					{
						x: 304,
						y: 14,
						level: 8,
						wait: 2500,
						say: [{
							at: 600,
							node: "scene-1"
						}]
					},
					{
						x: 304,
						y: 15,
						level: 8,
						wait: 1800,
						say: [{
							at: 0,
							by: "dad",
							node: "scene-1"
						}]
					},
					{
						x: 303,
						y: 15,
						level: 8,
						wait: 1800,
						say: [{
							at: 0,
							node: "scene-2"
						}]
					},
					{
						x: 302,
						y: 15,
						level: 8,
						wait: 1800,
						say: [{
							at: 0,
							by: "mum",
							node: "scene-1"
						}]
					},
					{
						x: 302,
						y: 14,
						level: 8,
						wait: 1800,
						say: [{
							at: 0,
							node: "scene-3"
						}]
					},
					{
						x: 301,
						y: 14,
						level: 8,
						wait: 2400,
						say: [{
							at: 0,
							by: "dad",
							node: "scene-2"
						}]
					},
					{
						x: 300,
						y: 14,
						level: 8,
						wait: 1800,
						say: [{
							at: 0,
							node: "scene-4"
						}]
					},
					{
						x: 299,
						y: 14,
						level: 8,
						face: 0
					}
				]
			},
			{
				steps: ["witness-dad"],
				npc: 538,
				path: [
					{
						x: 304,
						y: 14,
						level: 8
					},
					{
						x: 304,
						y: 15,
						level: 8
					},
					{
						x: 303,
						y: 15,
						level: 8
					},
					{
						x: 302,
						y: 15,
						level: 8
					},
					{
						x: 302,
						y: 14,
						level: 8
					},
					{
						x: 301,
						y: 14,
						level: 8
					},
					{
						x: 300,
						y: 14,
						level: 8
					},
					{
						x: 299,
						y: 14,
						level: 8,
						wait: 1e4,
						face: 0,
						say: [
							{ at: 0 },
							{
								at: 800,
								by: "mum",
								node: "scene-2"
							},
							{
								at: 2900,
								by: "mum",
								node: "scene-3"
							},
							{
								at: 5e3,
								node: "scene-5"
							},
							{
								at: 6600,
								by: "mum",
								node: "scene-4"
							},
							{ at: 8800 }
						]
					},
					{
						x: 299,
						y: 15,
						level: 8,
						face: 0
					}
				]
			},
			{
				steps: ["witness-mum"],
				npc: 538,
				path: [
					{
						x: 299,
						y: 15,
						level: 8,
						wait: 3e3,
						face: 0,
						say: [{ at: 0 }]
					},
					{
						x: 299,
						y: 14,
						level: 8
					},
					{
						x: 300,
						y: 14,
						level: 8
					},
					{
						x: 301,
						y: 14,
						level: 8,
						wait: 2800,
						say: [{
							at: 0,
							node: "scene-6"
						}]
					},
					{
						x: 302,
						y: 14,
						level: 8
					},
					{
						x: 302,
						y: 15,
						level: 8
					},
					{
						x: 303,
						y: 15,
						level: 8
					},
					{
						x: 304,
						y: 15,
						level: 8
					},
					{
						x: 304,
						y: 14,
						level: 8
					}
				]
			},
			{
				steps: ["witness-dad"],
				npc: 536,
				path: [{
					x: 299,
					y: 16,
					level: 8,
					face: 0
				}]
			}
		],
		windows: [
			{
				steps: ["night-home"],
				at: {
					x: 300,
					y: 19,
					level: 8
				},
				stand: {
					x: 300,
					y: 20,
					level: 8
				},
				way: "look"
			},
			{
				steps: ["keepsake"],
				at: {
					x: 300,
					y: 19,
					level: 8
				},
				stand: {
					x: 300,
					y: 20,
					level: 8
				},
				inside: {
					x0: 299,
					y0: 13,
					x1: 308,
					y1: 18,
					level: 8
				},
				upstairs: {
					x0: 299,
					y0: 13,
					x1: 303,
					y1: 17,
					level: 9
				},
				way: "in"
			},
			{
				steps: ["ambush-sneak", "ambush-walk"],
				at: {
					x: 300,
					y: 19,
					level: 8
				},
				stand: {
					x: 300,
					y: 18,
					level: 8
				},
				inside: {
					x0: 299,
					y0: 13,
					x1: 308,
					y1: 18,
					level: 8
				},
				upstairs: {
					x0: 299,
					y0: 13,
					x1: 303,
					y1: 17,
					level: 9
				},
				way: "out"
			}
		],
		lockedIn: [{
			steps: [
				"night-wake",
				"warning",
				"night-home",
				"ambush-aim",
				"ambush-strike",
				"escape",
				"ferryman",
				"boat",
				"leave"
			],
			inside: [{
				x0: 299,
				y0: 13,
				x1: 308,
				y1: 19,
				level: 8
			}, {
				x0: 299,
				y0: 13,
				x1: 303,
				y1: 17,
				level: 9
			}],
			to: {
				x: 300,
				y: 20,
				level: 8
			}
		}],
		holds: [{ steps: [
			"witness",
			"witness-dad",
			"witness-mum"
		] }],
		locks: [{
			steps: [
				"wake",
				"trousers",
				"dress",
				"equip",
				"dress-all"
			],
			at: {
				x: 303,
				y: 14,
				level: 9
			}
		}],
		scenes: [
			{
				id: "night",
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness"
				],
				night: !0,
				burn: [{
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 8
				}, {
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 9
				}],
				writes: [
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 19,
						id: 412
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 309,
						y: 15,
						id: 414
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 34,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 20,
						id: 396
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 19,
						id: 397
					},
					{
						level: 8,
						layer: 1,
						x: 323,
						y: 28,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 46,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 43,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 46,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 42,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 43,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 42,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 29,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 32,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 31,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 30,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 33,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 29,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 24,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 305,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 28,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 22,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 21,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 321,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 26,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 325,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 10,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 10,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 12,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 13,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 35,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 329,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 36,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 35,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 37,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 36,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 20,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 324,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 332,
						y: 43,
						id: 0
					},
					{
						level: 8,
						layer: 1,
						x: 333,
						y: 43,
						id: 0
					},
					{
						level: 9,
						layer: 1,
						x: 312,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 316,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 314,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 308,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 324,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 326,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 328,
						y: 18,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 298,
						y: 23,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 296,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 300,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 24,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 27,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 318,
						y: 25,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 29,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 304,
						y: 32,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 31,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 38,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 305,
						y: 41,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 303,
						y: 44,
						id: 400
					},
					{
						level: 8,
						layer: 3,
						x: 312,
						y: 16,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 317,
						y: 15,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 322,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 326,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 319,
						y: 17,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 300,
						y: 24,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 321,
						y: 27,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 318,
						y: 26,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 306,
						y: 30,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 301,
						y: 15,
						id: 404
					},
					{
						level: 8,
						layer: 1,
						x: 306,
						y: 25,
						id: 101
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 32,
						id: 369
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 27,
						id: 394
					}
				]
			},
			{
				id: "dad-down",
				steps: ["witness-dad"],
				night: !0,
				strike: {
					x: 299,
					y: 15,
					level: 8
				},
				burn: [{
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 8
				}, {
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 9
				}],
				writes: [
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 19,
						id: 412
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 309,
						y: 15,
						id: 414
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 34,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 20,
						id: 396
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 19,
						id: 397
					},
					{
						level: 8,
						layer: 1,
						x: 323,
						y: 28,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 46,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 43,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 46,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 42,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 43,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 42,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 29,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 32,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 31,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 30,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 33,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 29,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 24,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 305,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 28,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 22,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 21,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 321,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 26,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 325,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 10,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 10,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 12,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 13,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 35,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 329,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 36,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 35,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 37,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 36,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 20,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 324,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 332,
						y: 43,
						id: 0
					},
					{
						level: 8,
						layer: 1,
						x: 333,
						y: 43,
						id: 0
					},
					{
						level: 9,
						layer: 1,
						x: 312,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 316,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 314,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 308,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 324,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 326,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 328,
						y: 18,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 298,
						y: 23,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 296,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 300,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 24,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 27,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 318,
						y: 25,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 29,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 304,
						y: 32,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 31,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 38,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 305,
						y: 41,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 303,
						y: 44,
						id: 400
					},
					{
						level: 8,
						layer: 3,
						x: 312,
						y: 16,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 317,
						y: 15,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 322,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 326,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 319,
						y: 17,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 300,
						y: 24,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 321,
						y: 27,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 318,
						y: 26,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 306,
						y: 30,
						id: 403
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 15,
						id: 399
					},
					{
						level: 8,
						layer: 3,
						x: 301,
						y: 15,
						id: 404
					},
					{
						level: 8,
						layer: 1,
						x: 306,
						y: 25,
						id: 101
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 32,
						id: 369
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 27,
						id: 394
					}
				]
			},
			{
				id: "both-down",
				steps: ["witness-mum"],
				night: !0,
				strike: {
					x: 299,
					y: 16,
					level: 8
				},
				burn: [{
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 8
				}, {
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 9
				}],
				writes: [
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 19,
						id: 412
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 309,
						y: 15,
						id: 414
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 34,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 20,
						id: 396
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 19,
						id: 397
					},
					{
						level: 8,
						layer: 1,
						x: 323,
						y: 28,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 46,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 43,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 46,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 42,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 43,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 42,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 29,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 32,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 31,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 30,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 33,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 29,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 24,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 305,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 28,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 22,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 21,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 321,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 26,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 325,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 10,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 10,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 12,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 13,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 35,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 329,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 36,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 35,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 37,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 36,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 20,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 324,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 332,
						y: 43,
						id: 0
					},
					{
						level: 8,
						layer: 1,
						x: 333,
						y: 43,
						id: 0
					},
					{
						level: 9,
						layer: 1,
						x: 312,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 316,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 314,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 308,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 324,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 326,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 328,
						y: 18,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 298,
						y: 23,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 296,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 300,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 24,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 27,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 318,
						y: 25,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 29,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 304,
						y: 32,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 31,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 38,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 305,
						y: 41,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 303,
						y: 44,
						id: 400
					},
					{
						level: 8,
						layer: 3,
						x: 312,
						y: 16,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 317,
						y: 15,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 322,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 326,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 319,
						y: 17,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 300,
						y: 24,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 321,
						y: 27,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 318,
						y: 26,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 306,
						y: 30,
						id: 403
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 15,
						id: 399
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 16,
						id: 398
					},
					{
						level: 8,
						layer: 3,
						x: 301,
						y: 15,
						id: 404
					},
					{
						level: 8,
						layer: 1,
						x: 306,
						y: 25,
						id: 101
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 32,
						id: 369
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 27,
						id: 394
					}
				]
			},
			{
				id: "after",
				steps: [
					"keepsake",
					"ambush-sneak",
					"ambush-walk",
					"ambush-aim",
					"ambush-strike",
					"escape",
					"ferryman",
					"boat",
					"leave"
				],
				night: !0,
				burn: [{
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 8
				}, {
					x0: 294,
					y0: 8,
					x1: 333,
					y1: 47,
					level: 9
				}],
				writes: [
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 19,
						id: 412
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 19,
						id: 413
					},
					{
						level: 8,
						layer: 1,
						x: 309,
						y: 15,
						id: 414
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 34,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 20,
						id: 396
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 19,
						id: 397
					},
					{
						level: 8,
						layer: 1,
						x: 323,
						y: 28,
						id: 395
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 46,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 43,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 46,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 42,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 43,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 46,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 42,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 29,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 32,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 31,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 30,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 296,
						y: 33,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 300,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 30,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 307,
						y: 29,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 24,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 305,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 303,
						y: 28,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 295,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 302,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 301,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 27,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 28,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 22,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 22,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 21,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 26,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 320,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 321,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 22,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 322,
						y: 21,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 23,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 26,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 325,
						y: 23,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 27,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 25,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 24,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 27,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 23,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 10,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 9,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 10,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 9,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 12,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 310,
						y: 13,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 314,
						y: 10,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 315,
						y: 9,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 35,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 329,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 330,
						y: 34,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 327,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 326,
						y: 32,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 316,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 317,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 318,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 319,
						y: 31,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 36,
						id: 411
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 35,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 37,
						id: 400
					},
					{
						level: 8,
						layer: 1,
						x: 311,
						y: 36,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 35,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 44,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 33,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 308,
						y: 28,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 304,
						y: 20,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 312,
						y: 25,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 324,
						y: 37,
						id: 410
					},
					{
						level: 8,
						layer: 1,
						x: 332,
						y: 43,
						id: 0
					},
					{
						level: 8,
						layer: 1,
						x: 333,
						y: 43,
						id: 0
					},
					{
						level: 9,
						layer: 1,
						x: 312,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 316,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 314,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 308,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 14,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 324,
						y: 12,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 326,
						y: 15,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 328,
						y: 18,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 17,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 298,
						y: 23,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 296,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 300,
						y: 26,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 320,
						y: 24,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 322,
						y: 27,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 318,
						y: 25,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 29,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 304,
						y: 32,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 306,
						y: 31,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 302,
						y: 38,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 305,
						y: 41,
						id: 400
					},
					{
						level: 9,
						layer: 1,
						x: 303,
						y: 44,
						id: 400
					},
					{
						level: 8,
						layer: 3,
						x: 312,
						y: 16,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 317,
						y: 15,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 322,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 326,
						y: 18,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 319,
						y: 17,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 300,
						y: 24,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 321,
						y: 27,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 318,
						y: 26,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 306,
						y: 30,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 300,
						y: 12,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 303,
						y: 12,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 305,
						y: 15,
						id: 403
					},
					{
						level: 8,
						layer: 3,
						x: 298,
						y: 17,
						id: 403
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 15,
						id: 399
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 16,
						id: 398
					},
					{
						level: 8,
						layer: 3,
						x: 301,
						y: 15,
						id: 404
					},
					{
						level: 8,
						layer: 1,
						x: 306,
						y: 25,
						id: 101
					},
					{
						level: 8,
						layer: 1,
						x: 299,
						y: 32,
						id: 369
					},
					{
						level: 8,
						layer: 1,
						x: 313,
						y: 27,
						id: 394
					}
				]
			}
		],
		cast: [
			{
				steps: [
					"wake",
					"trousers",
					"dress",
					"equip",
					"dress-all",
					"downstairs",
					"eat",
					"eat-sit",
					"eat-look",
					"ask-mum",
					"knife-tile",
					"knife",
					"smith-walk",
					"smith",
					"mum-walk",
					"back-to-mum",
					"dad-walk",
					"dad",
					"to-store",
					"pitchfork",
					"rats",
					"hay",
					"nap"
				],
				npcs: [
					520,
					521,
					522,
					524,
					525,
					526,
					527,
					528,
					529,
					530,
					539,
					540,
					541
				],
				homes: [
					{
						x: 306,
						y: 56,
						level: 8
					},
					{
						x: 306,
						y: 58,
						level: 8
					},
					{
						x: 307,
						y: 57,
						level: 8
					}
				],
				quests: [
					"ottos-pie",
					"tildas-water",
					"rolfs-bow"
				]
			},
			{
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness",
					"witness-dad",
					"witness-mum",
					"keepsake",
					"ambush-sneak",
					"ambush-walk",
					"ambush-aim",
					"ambush-strike",
					"escape",
					"ferryman"
				],
				npcs: [531]
			},
			{
				steps: ["leave"],
				npcs: [532]
			},
			{
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness",
					"witness-dad",
					"witness-mum",
					"keepsake",
					"ambush-sneak",
					"ambush-walk",
					"ambush-aim",
					"ambush-strike",
					"escape",
					"ferryman",
					"boat",
					"leave"
				],
				npcs: [
					533,
					534,
					535
				],
				homes: [
					{
						x: 310,
						y: 31,
						level: 8
					},
					{
						x: 307,
						y: 26,
						level: 8
					},
					{
						x: 317,
						y: 20,
						level: 8
					},
					{
						x: 306,
						y: 23,
						level: 8
					},
					{
						x: 315,
						y: 28,
						level: 8
					}
				]
			},
			{
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness",
					"witness-dad",
					"witness-mum",
					"keepsake",
					"ambush-sneak",
					"ambush-walk",
					"ambush-aim",
					"ambush-strike",
					"escape",
					"ferryman",
					"boat"
				],
				homes: [{
					x: 328,
					y: 45,
					level: 8
				}]
			},
			{
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness"
				],
				npcs: [537]
			},
			{
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness",
					"witness-dad"
				],
				npcs: [536]
			},
			{
				steps: [
					"night-wake",
					"warning",
					"night-home",
					"witness",
					"witness-dad",
					"witness-mum"
				],
				npcs: [538]
			}
		],
		wake: [
			{
				steps: [
					"smith-walk",
					"smith",
					"mum-walk",
					"back-to-mum",
					"dad-walk",
					"dad",
					"to-store",
					"pitchfork",
					"rats",
					"hay",
					"nap"
				],
				arrival: "tutorial-home",
				by: "mum"
			},
			{
				steps: [
					"night-home",
					"witness",
					"witness-dad",
					"witness-mum"
				],
				arrival: "tutorial-nap",
				by: "farmhand",
				first: "night-home"
			},
			{
				steps: [
					"night-wake",
					"warning",
					"keepsake",
					"ambush-sneak",
					"ambush-walk",
					"ambush-aim",
					"ambush-strike",
					"escape",
					"ferryman",
					"boat",
					"leave"
				],
				arrival: "tutorial-nap",
				by: "farmhand"
			}
		],
		ambush: {
			steps: [
				"ambush-sneak",
				"ambush-walk",
				"ambush-aim",
				"ambush-strike"
			],
			home: {
				x: 306,
				y: 23,
				level: 8
			},
			percent: 75,
			drop: {
				item: "small-health-potion",
				step: "escape"
			},
			answer: 25
		}
	}
}, t = [
	"maps/test.json",
	"tiles.json",
	"monsters.json",
	"npcs.json",
	"quests.json",
	"items.json",
	"achievements.json",
	"daily.json",
	"store.json",
	"professions.json"
], n = [
	"pictures.json",
	"lang/pl.json",
	"rules.json"
], r = [...t, ...n], i = [
	"format",
	"rev",
	"savedAt",
	"by",
	"note",
	"files"
], a = /^[0-9a-f]{64}$/, o = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/, s = /[\p{C}\p{Zl}\p{Zp}]/u;
function c(e) {
	return {
		ok: !1,
		reason: e
	};
}
function l(e) {
	let n;
	try {
		n = JSON.parse(e);
	} catch {
		return c("not valid JSON");
	}
	if (typeof n != "object" || !n || Array.isArray(n)) return c("not a JSON object");
	let s = n;
	for (let e of Object.keys(s)) if (!i.includes(e)) return c(`unknown key "${e}"`);
	if (s.format !== 4) return c("format must be 4");
	let l = s.rev;
	if (typeof l != "number" || !Number.isInteger(l) || l < 1) return c("rev must be a positive whole number");
	let u = s.savedAt;
	if (typeof u != "string" || !o.test(u) || Number.isNaN(Date.parse(u))) return c("savedAt must be an ISO 8601 UTC time");
	let d = s.by;
	if (d !== "mapmaker" && d !== "script") return c("by must be \"mapmaker\" or \"script\"");
	if ("note" in s && typeof s.note != "string") return c("note must be a string");
	let f = s.files;
	if (typeof f != "object" || !f || Array.isArray(f)) return c("files must be an object");
	let p = f;
	for (let e of Object.keys(p)) if (!r.includes(e)) return c(`unknown file "${e}"`);
	let m = {};
	for (let e of r) {
		let n = p[e];
		if (n === void 0) {
			if (t.includes(e)) return c(`missing file "${e}"`);
		} else {
			if (typeof n != "string" || !a.test(n)) return c(`bad hash for "${e}"`);
			m[e] = n;
		}
	}
	let h = {
		format: 4,
		rev: l,
		savedAt: u,
		by: d,
		files: m
	};
	return typeof s.note == "string" && (h.note = s.note), {
		ok: !0,
		manifest: h
	};
}
async function u(e, t = globalThis.crypto.subtle) {
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return Array.from(new Uint8Array(n), (e) => e.toString(16).padStart(2, "0")).join("");
}
var d = {
	transparent: ".",
	colors: {
		k: "#1b1a1f",
		d: "#3a3340",
		g: "#4f7a3a",
		G: "#3e6130",
		h: "#6a9648",
		f: "#2f5d34",
		F: "#234a2c",
		e: "#4f8242",
		w: "#7a5536",
		W: "#5a3d28",
		v: "#9a7148",
		o: "#8a6f4d",
		s: "#8b8a86",
		S: "#66656a",
		t: "#aeada6",
		m: "#4b4a50",
		p: "#d9a57c",
		P: "#b07f5c",
		r: "#8c3b32",
		R: "#6a2b27",
		b: "#47617a",
		B: "#334860",
		i: "#c9c5b8",
		y: "#c9a24a",
		a: "#2a4425",
		j: "#88ac5a",
		l: "#18321f",
		L: "#74a253",
		u: "#6e5b40",
		U: "#4d4030",
		x: "#3b281b",
		V: "#b98d60",
		T: "#cfcec6",
		M: "#35343a",
		n: "#6f7a58",
		q: "#efc8a2",
		Q: "#84553f",
		c: "#6585a2",
		C: "#24344a",
		Y: "#9a7732",
		z: "#e3c574",
		E: "#b5574a",
		A: "#7b7268",
		D: "#58514b",
		N: "#a39a8d",
		X: "#f2efe4",
		O: "#0c0a0a",
		H: "#6b5220",
		I: "#451b19",
		K: "#e0a0a4",
		J: "#b0666e",
		1: "#c4bba9",
		2: "#665e55",
		3: "#8a7752",
		4: "#3f3a37",
		5: "#3f464f",
		6: "#565e69",
		7: "#7f8893",
		8: "#2c3239",
		9: "#171a1f",
		0: "#3c5e5a",
		Z: "#7fa69d"
	}
}, f = 6e5, p = 2e3, m = /^[a-z0-9-]{1,64}$/, h = ["ui-", "cursor-"], g = /* @__PURE__ */ new Set([d.transparent, ...Object.keys(d.colors)]);
function _(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function v(e, t, n) {
	let r = (e) => ({
		entries: [],
		problems: [e]
	});
	if (new TextEncoder().encode(e).length > n) return r(`The file is over ${n} bytes.`);
	let i;
	try {
		i = JSON.parse(e);
	} catch {
		return r("The file is not valid JSON.");
	}
	if (!_(i)) return r("The file is not a JSON object.");
	if (i.format !== 1) return r("The format must be 1.");
	let a = i[t];
	if (!_(a)) return r(`"${t}" must be an object.`);
	let o = Object.keys(i).filter((e) => e !== "format" && e !== t).map((e) => `Unknown key "${e}".`);
	return {
		entries: Object.entries(a),
		problems: o
	};
}
function y(e) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 64) return "needs 1 to 64 rows";
	let t;
	for (let n of e) {
		if (typeof n != "string" || n.length < 1 || n.length > 64) return "needs rows of 1 to 64 characters";
		if (t ??= n.length, n.length !== t) return "needs rows of equal length";
		let e = Array.from(n).find((e) => !g.has(e));
		if (e !== void 0) return `has "${e}", which is no letter of the palette`;
	}
	return null;
}
function b(e) {
	let { entries: t, problems: n } = v(e, "pictures", f), r = /* @__PURE__ */ new Map();
	if (t.length > 2e3) return {
		pictures: r,
		problems: [...n, `The file has over ${p} pictures.`]
	};
	for (let [e, i] of t) if (!m.test(e)) n.push(`"${e}" is not an art key.`);
	else if (h.some((t) => e.startsWith(t))) n.push(`"${e}" is a picture of the page and cannot be replaced.`);
	else {
		let t = y(i);
		t === null ? r.set(e, i) : n.push(`"${e}" ${t}.`);
	}
	return {
		pictures: r,
		problems: n
	};
}
// src/lang/lang.ts
var x = "{g:";
function S(e) {
	let t = [], n = [], r = "", i = 0;
	for (; i < e.length;) {
		if (!e.startsWith(x, i)) {
			r += e[i], i += 1;
			continue;
		}
		let a = [], o = 1, s = !1, c = i + 3, l = c;
		for (; l < e.length; l += 1) {
			let t = e[l];
			if (t === "{") s ||= e.startsWith(x, l), o += 1;
			else if (t === "}") {
				if (--o, o === 0) break;
			} else t === "|" && o === 1 && (a.push(e.slice(c, l)), c = l + 1);
		}
		if (o > 0) {
			n.push(`the marker at ${i} is not closed`), r += e.slice(i);
			break;
		}
		a.push(e.slice(c, l));
		let u = e.slice(i, l + 1), [d, f] = a;
		s ? (n.push(`the marker ${u} holds another marker`), r += u) : d === void 0 || f === void 0 || a.length !== 2 || d.trim() === "" || f.trim() === "" ? (n.push(`the marker ${u} needs exactly two non-empty forms`), r += u) : (r !== "" && (t.push(r), r = ""), t.push({
			male: d,
			female: f
		})), i = l + 1;
	}
	return r !== "" && t.push(r), {
		parts: t,
		problems: n
	};
}
// src/lang/live-lang.ts
var C = 1e6, w = 1e3, T = /^(item|monster|npc|quest|story|town|dungeon|achievement|outfit|pack|daily)(\.[A-Za-z0-9-]+)+(#(one|few|many))?$/, E = /^tile\.([a-z0-9-]*[a-z][a-z0-9-]*|[1-9]\d{3,})\.name$/;
function D(e, t) {
	let n = t ? 40 : w;
	if (typeof e != "string" || (t ? e.trim() : e) === "" || Array.from(e).length > n) return {
		why: "length",
		words: `must be a text of 1 to ${n} characters`
	};
	if (s.test(e)) return {
		why: "characters",
		words: "has a character that cannot be shown"
	};
	let [r] = S(e).problems;
	return r === void 0 ? t && e.includes("{g:") ? {
		why: "gender",
		words: "has a gender marker, which a tile name cannot have"
	} : null : {
		why: "gender",
		words: `has a wrong gender marker (${r})`
	};
}
function O(e) {
	let t = v(e, "entries", C), { problems: n } = t, r = /* @__PURE__ */ new Map();
	for (let [e, i] of t.entries) {
		let t = e.startsWith("tile.");
		if (e.length > 120 || !(t ? E : T).test(e)) {
			n.push(`"${e}" is not a key of a live content text.`);
			continue;
		}
		if (typeof i != "object" || !i || Array.isArray(i)) {
			n.push(`"${e}" must be an object with "en" and "text".`);
			continue;
		}
		let { en: a, text: o, english: s, ...c } = i, l = [["en", a], ["text", o]].flatMap(([n, r]) => {
			let i = D(r, t);
			return i === null ? [] : [`"${n}" of "${e}" ${i.words}.`];
		});
		n.push(...l);
		let u = s === "missing" || s === "check" ? s : void 0;
		s !== u && n.push(`"english" of "${e}" must be "missing" or "check".`), n.push(...Object.keys(c).map((t) => `"${e}" has the unknown key "${t}".`)), l.length === 0 && r.set(e, {
			en: a,
			text: o,
			...u === void 0 ? {} : { english: u }
		});
	}
	return {
		entries: r,
		problems: n
	};
}
// ../../packages/shared/src/constants.ts
var k = 2e3, A = [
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
], j = [
	"invited",
	"coOwners",
	"blocked"
];
// ../../packages/shared/src/convert.ts
function ee(e, t) {
	return Math.floor((2 * e + t) / (2 * t));
}
function te(e, t) {
	return ee(e * t, 1e3);
}
// ../../packages/shared/src/house.ts
var ne = "backpack", re = "house-list", ie = 1e3, ae = /^held-[1-9][0-9]*-(.+)$/;
function oe(e) {
	return ae.exec(e)?.[1] ?? null;
}
var se = ["kind", "count"], ce = [
	...se,
	"items",
	"label",
	"stamped"
], le = /^[a-z0-9-]+$/;
function ue(e, t) {
	if (!Array.isArray(e)) return ["The depot is not a list."];
	let n = [];
	return e.length > 1e3 && n.push(`The depot has ${e.length} slots, more than ${ie}.`), e.forEach((e, r) => {
		e !== null && n.push(...de(e, `Depot slot ${r}`, t, !1));
	}), n;
}
function de(e, t, n, r) {
	if (typeof e != "object" || !e || Array.isArray(e)) return [`${t} is not a stack.`];
	let i = e, a = i.kind, o = i.count;
	if (typeof a != "string" || typeof o != "number" || !Number.isInteger(o) || o < 1) return [`${t} is not a stack of a kind and a whole count of 1 or more.`];
	let s = [], c = a === _e, l = Object.keys(i).filter((e) => !(c && !r ? ce : se).includes(e));
	l.length > 0 && s.push(`${t} has ${l.join(", ")}, which a depot stack never has.`);
	let u = xe(n, a);
	if (u === void 0 || a.endsWith("-corpse") ? s.push(`${t} is of the kind "${a}", which cannot be kept here.`) : u.houseBound === !0 ? s.push(`${t} is a house-bound "${a}", which a depot never keeps.`) : o > u.stackLimit && s.push(`${t} holds more than the stack limit of ${u.stackLimit} of "${a}".`), r && (a === "backpack" || c) && s.push(`${t} is a container, which a parcel never holds.`), c && !r) {
		s.push(...ve(i, t));
		let e = i.items;
		if (e !== void 0 && !Array.isArray(e)) s.push(`${t} has items that are not a list.`);
		else if (e !== void 0) {
			let r = be({
				kind: a,
				count: o
			}, n);
			e.length > r && s.push(`${t} holds more than ${r} slots.`), e.forEach((e, r) => {
				e !== null && s.push(...de(e, `${t}, item ${r}`, n, !0));
			});
		}
	}
	return s;
}
var fe = /^(?:\p{L}\p{M}*|[ \u0027’-])*$/u, pe = /\p{L}/u;
function me(e) {
	return e.normalize("NFC").trim();
}
function he(e) {
	let t = me(e), n = Array.from(t).length;
	return n < 2 ? "short" : n > 16 ? "long" : !fe.test(t) || !pe.test(t) ? "chars" : t.includes("  ") ? "double-space" : null;
}
function ge(e) {
	return typeof e == "string" && he(e) === null ? me(e) : null;
}
// ../../packages/shared/src/parcel.ts
var _e = "parcel";
function ve(e, t) {
	let n = [], r = e.kind === _e, i = e.label;
	if (i !== void 0) {
		let e = typeof i == "object" && i && !Array.isArray(i) ? i : void 0, a = e?.town;
		r ? e !== void 0 && Object.keys(e).length === 2 && typeof e.name == "string" && ge(e.name) === e.name && typeof a == "string" && le.test(a) || n.push(`${t} has a label that is not exactly a good character name and a town id.`) : n.push(`${t} has a label, which only a parcel has.`);
	}
	let a = e.stamped;
	return a === void 0 || r && a === !0 || n.push(`${t} has a stamp that is not true or is not on a parcel.`), n;
}
// ../../packages/shared/src/nest.ts
var ye = "chest";
function be(e, t) {
	return t.find((t) => t.id === e.kind)?.slots ?? 0;
}
A.indexOf("backpack");
// ../../packages/shared/src/backpack.ts
function xe(e, t) {
	return e.find((e) => e.id === t);
}
// ../../packages/shared/src/hunger.ts
var Se = 3540;
Math.floor(k / 1e3), Object.freeze({});
var Ce = [0];
for (let e = 1; e <= 100; e += 1) {
	let t = e - 1;
	Ce.push(10 * t * t * t + 40 * t * t);
}
var we = [
	"fist",
	"blade",
	"blunt",
	"polearm",
	"distance",
	"shield",
	"magic",
	"healing"
], Te = [
	"mining",
	"woodcutting",
	"skinning",
	"smithing",
	"tailoring"
];
function Ee(e) {
	return Math.floor(e / 5);
}
var De = 3e4, Oe = 36e5, ke = [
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
function Ae(e) {
	return e <= 1 ? 1 : e <= 9 ? 9 : 25;
}
function je(e, t) {
	return ke.slice(0, Ae(t)).map((t) => ({
		x: e.x + t.dx,
		y: e.y + t.dy
	}));
}
// ../../packages/shared/src/fire.ts
var Me = {
	embers: 0,
	low: 10,
	high: 20
};
({
	embers: 0,
	low: 8,
	high: 12
}).high;
function Ne(e) {
	return e?.fire !== void 0 && Me[e.fire] > 0;
}
// ../../packages/shared/src/problem.ts
function M(e, t, ...n) {
	return {
		code: e,
		...t === void 0 || Object.keys(t).length === 0 ? {} : { values: t },
		...n.length === 0 ? {} : { at: n }
	};
}
var Pe = [
	"id",
	"name",
	"level",
	"minLevel",
	"homes",
	"pinned"
], Fe = ["x", "y"];
function Ie(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Le(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Re(e, t, n, r) {
	let i = [];
	return e.forEach((e, a) => {
		let o = [t, [n, a]];
		if (!Ie(e) || !Le(e.x) || !Le(e.y)) r.push(M("spot-tile", void 0, ...o));
		else {
			for (let t of Object.keys(e)) Fe.includes(t) || r.push(M("key-unknown", { key: t }, ...o));
			i.push({
				x: e.x,
				y: e.y,
				index: a
			});
		}
	}), i;
}
function ze(e, t, n) {
	if (!Array.isArray(e)) return [M("spot-list")];
	let r = [];
	e.length > 200 && r.push(M("spot-too-many", { max: 200 }));
	let i = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t) ? t : []) Ie(e) && Le(e.x) && Le(e.y) && Le(e.level) && i.add(`${e.level},${e.x},${e.y}`);
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.slice(0, 200).forEach((e, t) => {
		let s = ["spot", t];
		if (!Ie(e)) {
			r.push(M("not-object", void 0, s));
			return;
		}
		for (let t of Object.keys(e)) Pe.includes(t) || r.push(M("key-unknown", { key: t }, s));
		let c = e.id;
		if (typeof c != "string" || !/^[a-z0-9-]+$/.test(c)) r.push(M("spot-id-format", void 0, s));
		else {
			let e = a.get(c);
			e === void 0 ? a.set(c, t) : r.push(M("spot-id-repeated", {
				id: c,
				first: e
			}, s));
		}
		let l = e.name;
		(typeof l != "string" || l.length < 1 || l.length > 40) && r.push(M("spot-name", { max: 40 }, s));
		let u = e.level, d = Le(u) && u >= 0 && u < n;
		d || r.push(M("spot-level", { last: n - 1 }, s));
		let f = e.minLevel;
		(!Le(f) || f < 1 || f > 100) && r.push(M("spot-min-level", { max: 100 }, s));
		let p = e.homes, m = /* @__PURE__ */ new Set();
		if (!Array.isArray(p)) r.push(M("spot-homes-list", void 0, s));
		else if (p.length === 0) r.push(M("spot-no-home", { max: 200 }, s));
		else {
			p.length > 200 && r.push(M("spot-homes-many", { max: 200 }, s));
			for (let { x: e, y: n, index: a } of Re(p.slice(0, 200), s, "spot-home", r)) {
				let c = [s, ["spot-home", a]], l = {
					x: e,
					y: n
				}, f = `${u},${e},${n}`;
				if (m.has(`${e},${n}`)) {
					r.push(M("spot-home-twice", l, ...c));
					continue;
				}
				if (m.add(`${e},${n}`), !d) continue;
				i.has(f) || r.push(M("spot-home-no-spawn", {
					...l,
					level: String(u)
				}, ...c));
				let p = o.get(f);
				p === void 0 ? o.set(f, t) : r.push(M("spot-home-taken", {
					...l,
					owner: p
				}, ...c));
			}
		}
		let h = e.pinned;
		if (h !== void 0) {
			if (!Array.isArray(h)) r.push(M("spot-pinned-list", void 0, s));
			else {
				let e = /* @__PURE__ */ new Set();
				for (let { x: t, y: n, index: i } of Re(h, s, "spot-pinned", r)) e.has(`${t},${n}`) ? r.push(M("spot-pinned-twice", {
					x: t,
					y: n
				}, s, ["spot-pinned", i])) : m.has(`${t},${n}`) || r.push(M("spot-pinned-foreign", {
					x: t,
					y: n
				}, s, ["spot-pinned", i])), e.add(`${t},${n}`);
			}
		}
	}), r;
}
// ../../packages/shared/src/zone.ts
var Be = ["kind", "area"], Ve = [
	"x0",
	"y0",
	"x1",
	"y1"
];
function He(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ue(e, t, n) {
	if (!Array.isArray(e)) return [M("zone-list")];
	let r = [];
	return e.forEach((e, i) => {
		let a = ["zone", i], o = [a, ["zone-area"]];
		if (!He(e)) {
			r.push(M("not-object", void 0, a));
			return;
		}
		for (let t of Object.keys(e)) Be.includes(t) || r.push(M("key-unknown", { key: t }, a));
		e.kind !== "protection" && r.push(M("zone-kind", void 0, a));
		let s = e.area;
		if (!He(s)) {
			r.push(M("zone-area-object", void 0, a));
			return;
		}
		for (let e of Object.keys(s)) Ve.includes(e) || r.push(M("key-unknown", { key: e }, ...o));
		let c = !0;
		for (let e of Ve) typeof s[e] == "number" && Number.isInteger(s[e]) || (r.push(M("zone-whole", { field: e }, ...o)), c = !1);
		if (!c) return;
		let { x0: l, y0: u, x1: d, y1: f } = s;
		(l > d || u > f) && r.push(M("zone-order", void 0, ...o)), Number.isFinite(t) && Number.isFinite(n) && (l < 0 || u < 0 || d >= t || f >= n) && r.push(M("zone-inside", {
			width: t,
			height: n
		}, ...o));
	}), r;
}
var We = ["forge", "loom"], Ge = [
	"north",
	"south",
	"west",
	"east"
], Ke = [
	"embers",
	"low",
	"high"
], qe = [
	"north",
	"east",
	"south",
	"west"
];
function Je(e, t, n, r) {
	return e.level === r && t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1;
}
var Ye = "none", Xe = 2, Ze = 16, Qe = [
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
], $e = [
	"id",
	"kind",
	"x",
	"y",
	"level",
	"facing",
	"push"
];
function et(e, t, n, r) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r)) return 1;
	let i = e.levels[t];
	return i === void 0 || n < 0 || r < 0 || n >= e.widthTiles || r >= e.heightTiles ? 1 : i[r * e.widthTiles + n] ?? 1;
}
function N(e, t, n, r, i) {
	if (r < 0 || i < 0 || r >= e.widthChunks * 16 || i >= e.heightChunks * 16) return 0;
	let a = e.levels[t]?.layers[n];
	if (a === void 0) return 0;
	let o = Math.floor(r / 16), s = Math.floor(i / 16), c = a[s * e.widthChunks + o];
	if (c == null) return 0;
	let l = c[(i - s * 16) * 16 + (r - o * 16)];
	return l === void 0 ? 0 : l;
}
function tt(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
	for (let e of t.tiles) e.fire !== void 0 && Me[e.fire] > 0 && _.set(e.id, Me[e.fire]), e.walkCost !== void 0 && g.set(e.id, e.walkCost), e.swing !== void 0 && h.set(e.id, Ge.indexOf(e.swing) + 1), e.herb !== void 0 && p.set(e.id, { item: e.herb }), e.node !== void 0 && p.set(e.id, {
		item: e.node.item,
		trade: e.node.trade,
		regrowMs: e.node.regrowMs
	}), e.workplace !== void 0 && m.set(e.id, e.workplace === !0 ? "alchemy" : e.workplace), n.set(e.id, e.blocks), e.movable === !0 && i.add(e.id), e.container === !0 && a.add(e.id), e.container === !0 && e.quest === !0 && o.add(e.id), e.bed === !0 && s.add(e.id), e.depot === !0 && c.add(e.id), e.gate === !0 && l.add(e.id), e.stall === !0 && u.add(e.id), e.mailbox === !0 && d.add(e.id), e.passable === !0 && f.add(e.id), e.opens !== void 0 && r.set(e.id, e.opens);
	let v = e.widthChunks * 16, y = e.heightChunks * 16, b = [], x = [], S = [], C = [], w = [], T = [];
	for (let t = 0; t < e.levels.length; t += 1) {
		let i = new Uint8Array(v * y), E = new Uint8Array(v * y), D = new Uint8Array(v * y).fill(100), O = new Uint8Array(v * y);
		for (let b = 0; b < y; b += 1) for (let y = 0; y < v; y += 1) {
			let x = N(e, t, 0, y, b), S = n.get(x);
			D[b * v + y] = g.get(x) ?? 100;
			let C = N(e, t, 1, y, b), k = n.get(C), A = r.get(C);
			O[b * v + y] = _.get(C) ?? 0;
			let j = 0;
			if (S === void 0 || S) j = 1;
			else if (A === "door") j = 2, E[b * v + y] = h.get(C) ?? 0;
			else if (A === "window") j = 3;
			else if (k === !0) {
				let e = p.get(C);
				e !== void 0 && w.push(e.trade === void 0 || e.regrowMs === void 0 ? {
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
				let n = m.get(C);
				n !== void 0 && T.push({
					x: y,
					y: b,
					level: t,
					station: n
				}), j = a.has(C) ? o.has(C) ? 10 : 4 : s.has(C) ? 5 : e === void 0 ? n === void 0 ? c.has(C) ? 8 : l.has(C) ? 9 : u.has(C) ? 11 : d.has(C) ? 12 : f.has(C) ? 13 : 1 : 7 : 6;
			}
			i[b * v + y] = j;
		}
		b.push(i), x.push(E), S.push(D), C.push(O);
	}
	let E = (t) => {
		if (!Number.isInteger(t.level) || t.level < 0 || t.level >= e.levels.length || !Number.isInteger(t.x) || !Number.isInteger(t.y) || t.x < 0 || t.y < 0 || t.x >= v || t.y >= y) return !1;
		let r = n.get(N(e, t.level, 0, t.x, t.y)), a = N(e, t.level, 1, t.x, t.y);
		return r === !1 && (n.get(a) !== !0 || i.has(a));
	}, D = e.markers.stairs.filter((e) => E(e.to)), O = e.markers.portals.filter((t) => t.toMap === e.name && E(t.to)), k = (t, n, r) => Number.isInteger(t) && Number.isInteger(n) && Number.isInteger(r) && r >= 0 && r < e.levels.length && t >= 0 && n >= 0 && t < v && n < y, A = (e.markers.gates ?? []).filter((t) => k(t.x, t.y, t.level) && l.has(N(e, t.level, 1, t.x, t.y)) && t.to.length > 0 && t.to.every(E) && (t.rooms === void 0 || t.rooms.length === t.to.length && t.rooms.every((e) => k(e.x0, e.y0, e.level) && k(e.x1, e.y1, e.level) && e.x0 <= e.x1 && e.y0 <= e.y1) && t.rooms.every((e, n) => {
		let r = t.to[n];
		return r.level === e.level && r.x >= e.x0 && r.x <= e.x1 && r.y >= e.y0 && r.y <= e.y1;
	}))), j = e.markers.closed, ee = j === void 0 ? e.markers.houses : e.markers.houses?.filter((e) => rt(j, {
		x: e.area.x0,
		y: e.area.y0,
		level: e.sign.level
	}) === void 0), te = (e.markers.arrivals ?? []).filter(E), ne = h.size === 0 ? {
		widthTiles: v,
		heightTiles: y,
		levels: b,
		stairs: D
	} : {
		widthTiles: v,
		heightTiles: y,
		levels: b,
		stairs: D,
		leaves: x
	}, re = g.size === 0 ? ne : {
		...ne,
		costs: S
	}, ie = _.size === 0 ? re : {
		...re,
		fires: C
	}, ae = O.length === 0 ? ie : {
		...ie,
		portals: O
	}, oe = w.length === 0 ? ae : {
		...ae,
		herbs: w
	}, se = T.length === 0 ? oe : {
		...oe,
		workplaces: T
	}, ce = A.length === 0 ? se : {
		...se,
		gates: A
	}, le = te.length === 0 ? ce : {
		...ce,
		arrivals: te
	}, ue = ee === void 0 ? le : {
		...le,
		houses: ee
	}, de = e.markers.dungeons, fe = de === void 0 || de.length === 0 ? ue : {
		...ue,
		dungeons: de
	}, pe = e.markers.towns;
	return pe === void 0 || pe.length === 0 ? fe : {
		...fe,
		towns: pe
	};
}
function nt(e, t, n) {
	return (e ?? []).find((e) => t >= e.area.x0 && t <= e.area.x1 && n >= e.area.y0 && n <= e.area.y1)?.id ?? "none";
}
function rt(e, { x: t, y: n, level: r }) {
	return e?.find((e) => e.areas.some((e) => t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1 && (e.level ?? r) === r));
}
function it(e, t, n, r) {
	let i = (e) => e.level === t && e.x === n && e.y === r;
	return (e.stairs ?? []).find(i) ?? (e.portals ?? []).find(i);
}
function P(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function F(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function I(e) {
	return typeof e == "string" && e.length > 0;
}
function at(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
var ot = 100, st = 1e3;
function L(e) {
	return e.length > ot;
}
function ct(e, t, n, r) {
	let { x0: i, y0: a, x1: o, y1: s } = r, c = (r, i) => t.get(N(e, n, 0, r, i))?.blocks === !1, l = (r, i) => c(r, i) && t.get(N(e, n, 1, r, i))?.blocks !== !0, u = 0;
	for (let r = a; r <= s; r += 1) for (let d = i; d <= o; d += 1) if ((d === i || d === o || r === a || r === s) && t.get(N(e, n, 1, d, r))?.opens === "door" && c(d, r) && (u += 1, d === i ? l(d - 1, r) : d === o ? l(d + 1, r) : l(d, r + (r === a ? -1 : 1)))) return null;
	return u === 0 ? "door" : "outside";
}
function R(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(M("key-unknown", { key: i }, ...n));
}
function lt(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	if (!P(e)) return t.push(M("tiles-file-not-object")), r;
	R(e, ["format", "tiles"], [["tiles-file"]], t), e.format !== 1 && t.push(M("tiles-format"));
	let i = e.tiles;
	if (!Array.isArray(i)) return t.push(M("tiles-list")), r;
	let a = /* @__PURE__ */ new Set();
	return i.forEach((e, i) => {
		if (L(t)) return;
		if (!P(e)) {
			t.push(M("tile-entry-not-object", { index: i }));
			return;
		}
		let o = e.id, s = F(o) ? ["tile-type", o] : ["tile-entry", i];
		R(e, /* @__PURE__ */ "id.name.image.layer.blocks.opens.openImage.swing.container.bed.herb.pickedImage.workplace.node.depot.gate.stall.mailbox.walkCost.movable.item.pushTool.joined.turnsTo.quest.shutImage.torch.outImage.passable.raises.sittable.flat.glow.burned.fire.barred".split("."), [s], t);
		let c = !0;
		!F(o) || o < 1 ? (t.push(M("tile-id", void 0, s)), c = !1) : a.has(o) ? (t.push(M("id-repeated", void 0, s)), c = !1) : a.add(o);
		let l = e.layer;
		l !== 0 && l !== 1 && l !== 3 && (t.push(M("tile-layer", void 0, s)), c = !1);
		let u = e.blocks;
		typeof u == "boolean" ? l === 3 && u && (t.push(M("tile-layer3-blocks", void 0, s)), c = !1) : (t.push(M("tile-blocks", void 0, s)), c = !1), I(e.name) || (t.push(M("name-required", void 0, s)), c = !1), I(e.image) || (t.push(M("tile-image", void 0, s)), c = !1);
		let d = e.opens;
		d === void 0 ? e.openImage !== void 0 && (t.push(M("tile-open-image-only", void 0, s)), c = !1) : d !== "door" && d !== "window" ? (t.push(M("tile-opens", void 0, s)), c = !1) : (l !== 1 && (t.push(M("tile-opens-layer", void 0, s)), c = !1), u !== !0 && (t.push(M("tile-opens-blocks", void 0, s)), c = !1), I(e.openImage) || (t.push(M("tile-open-image", void 0, s)), c = !1));
		let f = e.swing;
		f !== void 0 && (Ge.some((e) => e === f) ? d !== "door" && (t.push(M("tile-swing-door", void 0, s)), c = !1) : (t.push(M("tile-swing", void 0, s)), c = !1));
		let p = e.container;
		p !== void 0 && (p === !0 ? l === 1 ? u === !0 ? d !== void 0 && (t.push(M("tile-container-opens", void 0, s)), c = !1) : (t.push(M("tile-container-blocks", void 0, s)), c = !1) : (t.push(M("tile-container-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "container" }, s)), c = !1));
		let m = e.bed;
		m !== void 0 && (m === !0 ? l === 1 ? u === !0 ? d === void 0 ? p !== void 0 && (t.push(M("tile-bed-container", void 0, s)), c = !1) : (t.push(M("tile-bed-opens", void 0, s)), c = !1) : (t.push(M("tile-bed-blocks", void 0, s)), c = !1) : (t.push(M("tile-bed-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "bed" }, s)), c = !1));
		let h = e.depot;
		h !== void 0 && (h === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace
		].some((e) => e !== void 0) && (t.push(M("tile-depot-roles", void 0, s)), c = !1) : (t.push(M("tile-depot-blocks", void 0, s)), c = !1) : (t.push(M("tile-depot-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "depot" }, s)), c = !1));
		let g = e.gate;
		g !== void 0 && (g === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot
		].some((e) => e !== void 0) && (t.push(M("tile-gate-roles", void 0, s)), c = !1) : (t.push(M("tile-gate-blocks", void 0, s)), c = !1) : (t.push(M("tile-gate-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "gate" }, s)), c = !1));
		let _ = e.stall;
		_ !== void 0 && (_ === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot,
			g
		].some((e) => e !== void 0) && (t.push(M("tile-stall-roles", void 0, s)), c = !1) : (t.push(M("tile-stall-blocks", void 0, s)), c = !1) : (t.push(M("tile-stall-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "stall" }, s)), c = !1));
		let v = e.mailbox;
		v !== void 0 && (v === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot,
			g,
			_,
			e.quest
		].some((e) => e !== void 0) && (t.push(M("tile-mailbox-roles", void 0, s)), c = !1) : (t.push(M("tile-mailbox-blocks", void 0, s)), c = !1) : (t.push(M("tile-mailbox-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "mailbox" }, s)), c = !1));
		let y = e.walkCost;
		y !== void 0 && (!F(y) || y < 50 || y > 250 ? (t.push(M("whole-range", {
			field: "walkCost",
			min: 50,
			max: 250
		}, s)), c = !1) : l === 0 ? u !== !1 && (t.push(M("tile-walk-cost-blocks", void 0, s)), c = !1) : (t.push(M("tile-walk-cost-layer", void 0, s)), c = !1));
		let b = e.herb, x = e.workplace, S = e.node;
		S !== void 0 && (P(S) ? (R(S, [
			"trade",
			"item",
			"regrowMs"
		], [s, ["tile-node"]], t), Te.some((e) => e === S.trade) || (t.push(M("tile-node-trade", { list: Te.join(", ") }, s)), c = !1), I(S.item) || (t.push(M("tile-node-item", void 0, s)), c = !1), (!F(S.regrowMs) || S.regrowMs < 1) && (t.push(M("tile-node-regrow", void 0, s)), c = !1)) : (t.push(M("tile-node-object", void 0, s)), c = !1)), S !== void 0 && !I(e.pickedImage) && (t.push(M("tile-node-picked-image", void 0, s)), c = !1), b === void 0 ? e.pickedImage !== void 0 && S === void 0 && (t.push(M("tile-picked-image-only", void 0, s)), c = !1) : (I(b) || (t.push(M("tile-item-id", { field: "herb" }, s)), c = !1), I(e.pickedImage) || (t.push(M("tile-herb-picked-image", void 0, s)), c = !1)), x !== void 0 && x !== !0 && !We.some((e) => e === x) && (t.push(M("tile-workplace", void 0, s)), c = !1), (b !== void 0 || x !== void 0 || S !== void 0) && (l === 1 ? u !== !0 && (t.push(M("tile-herb-blocks", void 0, s)), c = !1) : (t.push(M("tile-herb-layer", void 0, s)), c = !1), [
			d,
			p,
			m,
			b,
			S,
			x
		].filter((e) => e !== void 0).length > 1 && (t.push(M("tile-one-role", void 0, s)), c = !1));
		let C = e.quest;
		C !== void 0 && (C === !0 ? p !== !0 && (t.push(M("tile-quest-container", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "quest" }, s)), c = !1));
		let w = e.movable;
		w !== void 0 && (w === !0 ? l === 1 ? [
			d,
			g,
			h,
			b,
			S,
			C
		].some((e) => e !== void 0) ? (t.push(M("tile-movable-roles", void 0, s)), c = !1) : _ === void 0 ? v !== void 0 && (t.push(M("tile-movable-mailbox", void 0, s)), c = !1) : (t.push(M("tile-movable-stall", void 0, s)), c = !1) : (t.push(M("tile-movable-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "movable" }, s)), c = !1));
		let T = e.joined;
		T !== void 0 && (Ge.some((e) => e === T) ? l !== 1 && (t.push(M("tile-joined-layer", void 0, s)), c = !1) : (t.push(M("tile-joined", void 0, s)), c = !1));
		let E = e.turnsTo;
		E !== void 0 && (!F(E) || E < 1) && (t.push(M("tile-turns-to", void 0, s)), c = !1);
		let D = e.item;
		D !== void 0 && (I(D) ? w === !0 ? T !== void 0 && (t.push(M("tile-item-joined", void 0, s)), c = !1) : (t.push(M("tile-item-movable", void 0, s)), c = !1) : (t.push(M("tile-item-id", { field: "item" }, s)), c = !1));
		let O = e.pushTool;
		O !== void 0 && (I(O) ? w === !0 ? n !== void 0 && !n.some((e) => e.id === O) && (t.push(M("tile-push-tool-item", { item: O }, s)), c = !1) : (t.push(M("tile-push-tool-movable", void 0, s)), c = !1) : (t.push(M("tile-item-id", { field: "pushTool" }, s)), c = !1));
		let k = e.shutImage;
		k !== void 0 && (I(k) ? d !== "window" && (t.push(M("tile-shut-image-window", void 0, s)), c = !1) : (t.push(M("string-required", { field: "shutImage" }, s)), c = !1));
		let A = e.torch, j = e.outImage;
		A === void 0 ? j !== void 0 && (t.push(M("tile-out-image-only", void 0, s)), c = !1) : (A !== "standing" && A !== "south" && A !== "east" ? (t.push(M("tile-torch", void 0, s)), c = !1) : ((l !== 1 || u !== !0) && (t.push(M("tile-torch-layer", void 0, s)), c = !1), [
			d,
			p,
			m,
			b,
			S,
			x,
			h,
			g,
			_,
			v,
			C,
			w,
			D,
			T
		].some((e) => e !== void 0) && (t.push(M("tile-torch-roles", void 0, s)), c = !1)), I(j) || (t.push(M("tile-torch-out-image", void 0, s)), c = !1));
		let ee = e.passable;
		ee !== void 0 && (ee === !0 ? w !== !0 && T === void 0 ? (t.push(M("tile-passable-kind", void 0, s)), c = !1) : [
			p,
			d,
			m,
			_,
			v,
			C,
			A
		].some((e) => e !== void 0) && (t.push(M("tile-passable-roles", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "passable" }, s)), c = !1));
		let te = e.sittable;
		te !== void 0 && (qe.some((e) => e === te) ? ee !== !0 && (t.push(M("tile-sittable-passable", void 0, s)), c = !1) : (t.push(M("tile-sittable", void 0, s)), c = !1));
		let ne = e.raises;
		ne !== void 0 && (ne !== 1 && ne !== 2 && ne !== 3 ? (t.push(M("tile-raises", void 0, s)), c = !1) : l !== 1 && (t.push(M("tile-raises-layer", void 0, s)), c = !1));
		let re = e.flat;
		re !== void 0 && (re === !0 ? l !== 1 || u !== !1 ? (t.push(M("tile-flat-layer", void 0, s)), c = !1) : (w !== void 0 || ne !== void 0 || T !== void 0) && (t.push(M("tile-flat-roles", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "flat" }, s)), c = !1));
		let ie = e.glow;
		ie !== void 0 && (!F(ie) || ie < 1 || ie > 4) && (t.push(M("whole-range", {
			field: "glow",
			min: 1,
			max: 4
		}, s)), c = !1);
		let ae = e.fire;
		ae !== void 0 && (Ke.includes(ae) ? (l !== 1 || u !== !1) && (t.push(M("tile-fire-layer", void 0, s)), c = !1) : (t.push(M("tile-fire", void 0, s)), c = !1));
		let oe = e.barred;
		oe !== void 0 && (oe === !0 ? l === 1 ? u === !0 ? (Object.keys(e).some((e) => ![
			"id",
			"name",
			"image",
			"layer",
			"blocks",
			"barred",
			"opens",
			"openImage"
		].includes(e)) || d !== void 0 && d !== "window") && (t.push(M("tile-barred-roles", void 0, s)), c = !1) : (t.push(M("tile-barred-blocks", void 0, s)), c = !1) : (t.push(M("tile-barred-layer", void 0, s)), c = !1) : (t.push(M("tile-true-when-present", { field: "barred" }, s)), c = !1));
		let se = e.burned;
		se !== void 0 && (!F(se) || se < 1 ? (t.push(M("tile-burned-id", void 0, s)), c = !1) : [
			w,
			p,
			d,
			m
		].some((e) => e !== void 0) && (t.push(M("tile-burned-roles", void 0, s)), c = !1)), c && F(o) && r.set(o, e);
	}), ht(i, t), ft(i, t), r;
}
var ut = ["layer", "blocks"], dt = [
	"movable",
	"container",
	"opens",
	"bed"
];
function ft(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) P(t) && F(t.id) && !n.has(t.id) && n.set(t.id, t);
	for (let [e, r] of n) {
		let i = r.burned;
		if (!F(i) || i < 1 || L(t)) continue;
		let a = n.get(i);
		if (a === void 0) t.push(M("tile-burned-missing", { to: i }, ["tile-type", e]));
		else {
			for (let n of ut) a[n] !== r[n] && t.push(M("tile-burned-alike", {
				to: i,
				field: n
			}, ["tile-type", e]));
			dt.some((e) => a[e] !== void 0) && t.push(M("tile-burned-twin-roles", { to: i }, ["tile-type", e]));
		}
	}
}
var pt = [
	"layer",
	"blocks",
	"movable",
	"container",
	"item",
	"passable",
	"raises"
], mt = /* @__PURE__ */ new Map([
	["east", "south"],
	["south", "east"],
	["west", "north"],
	["north", "west"]
]);
function ht(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let t of e) if (P(t) && F(t.id) && !n.has(t.id)) {
		n.set(t.id, t);
		let e = t.turnsTo;
		F(e) && e >= 1 && r.set(t.id, e);
	}
	let i = /* @__PURE__ */ new Map();
	for (let [e, a] of [...r]) n.has(a) ? i.set(a, [...i.get(a) ?? [], e]) : (t.push(M("tile-turns-missing", { to: a }, ["tile-type", e])), r.delete(e));
	for (let [e, n] of i) n.length > 1 && t.push(M("tile-turns-twice", {
		first: n[0],
		second: n[1]
	}, ["tile-type", e]));
	let a = /* @__PURE__ */ new Set();
	for (let e of r.keys()) {
		if (a.has(e) || L(t)) continue;
		let i = [e], o = r.get(e);
		for (let t = 0; t <= r.size && o !== e && r.has(o); t += 1) i.push(o), o = r.get(o);
		if (o !== e) {
			r.has(o) || t.push(M("tile-turns-open", { end: o }, ["tile-type", e]));
			continue;
		}
		if (i.forEach((e) => a.add(e)), i.length !== 2 && i.length !== 4) {
			t.push(i.length === 1 ? M("tile-turns-cycle-one", void 0, ["tile-type", e]) : M("tile-turns-cycle-many", { count: i.length }, ["tile-type", e]));
			continue;
		}
		let s = n.get(e);
		for (let r of i.slice(1)) for (let i of pt) n.get(r)[i] !== s[i] && t.push(M("tile-turns-alike", {
			start: e,
			field: i
		}, ["tile-type", r]));
		for (let e of i) {
			let i = r.get(e), a = n.get(e).joined, o = n.get(i).joined;
			if (a === void 0 != (o === void 0)) {
				t.push(M("tile-turns-joined-both", { to: i }, ["tile-type", e]));
				break;
			}
			if (typeof a == "string" && mt.get(a) !== o) {
				t.push(M("tile-turns-joined-swap", {
					to: i,
					side: String(o)
				}, ["tile-type", e]));
				break;
			}
		}
	}
}
function gt(e, t, n, r) {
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
function _t(e, t, n) {
	if (!Array.isArray(e)) return [M("map-towns-list")];
	let r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = [];
	return e.forEach((e, s) => {
		let c = ["town", s];
		if (!P(e)) {
			r.push(M("not-object", void 0, c));
			return;
		}
		R(e, [
			"id",
			"name",
			"area"
		], [c], r);
		let l = e.id;
		at(l) ? l === "none" ? r.push(M("map-town-id-reserved", { id: Ye }, c)) : oe(l) === null ? i.has(l) ? r.push(M("map-town-id-twice", void 0, c)) : i.add(l) : r.push(M("map-town-id-held", { id: l }, c)) : r.push(M("map-slug", { field: "id" }, c));
		let u = e.name, d = typeof u == "string" ? Array.from(u).length : 0;
		typeof u != "string" || d < Xe || d > Ze || u !== u.trim() ? r.push(M("map-town-name", {
			min: Xe,
			max: Ze
		}, c)) : a.has(u.toLowerCase()) ? r.push(M("map-town-name-twice", void 0, c)) : a.add(u.toLowerCase());
		let f = e.area;
		if (!P(f) || ![
			"x0",
			"y0",
			"x1",
			"y1"
		].every((e) => F(f[e]))) {
			r.push(M("map-area", void 0, c));
			return;
		}
		R(f, [
			"x0",
			"y0",
			"x1",
			"y1"
		], [c, ["area"]], r);
		let { x0: p, y0: m, x1: h, y1: g } = f;
		if (p > h || m > g) r.push(M("map-area-order", void 0, c));
		else if (p < 0 || m < 0 || h >= t || g >= n) r.push(M("map-area-outside", void 0, c));
		else {
			let e = o.find((e) => p <= e.x1 && e.x0 <= h && m <= e.y1 && e.y0 <= g);
			e !== void 0 && r.push(M("map-town-overlap", { other: e.index }, c)), o.push({
				index: s,
				x0: p,
				y0: m,
				x1: h,
				y1: g
			});
		}
	}), r;
}
function vt(e, t, n, r, i) {
	if (!Array.isArray(e)) return [M("map-closed-list")];
	let a = (Array.isArray(t) ? t : []).flatMap((e) => P(e) ? [e.id] : []), o = /* @__PURE__ */ new Set();
	return e.flatMap((e, t) => {
		let { id: s, to: c, areas: l, ...u } = P(e) ? e : {}, d = at(s) && s !== "none" && !a.includes(s) && !o.has(s) && a.includes(c) && Object.keys(u).length === 0 && Array.isArray(l) && l.length > 0 && l.every((e) => {
			let { x0: t, y0: a, x1: o, y1: s, level: c = 0, ...l } = P(e) ? e : {};
			return F(c) && c >= 0 && c < i && F(t) && F(a) && F(o) && F(s) && t >= 0 && a >= 0 && t <= o && a <= s && o < n && s < r && Object.keys(l).length === 0;
		});
		return o.add(s), at(s) && oe(s) !== null ? [M("map-town-id-held", { id: s }, ["markers"])] : d ? [] : [M("map-closed-entry", { index: t })];
	});
}
function yt(e, t, n, r, i) {
	for (let a = 0; a < r; a += 1) for (let r = n.y0; r <= n.y1; r += 1) for (let o = n.x0; o <= n.x1; o += 1) if (t.get(N(e, a, 1, o, r))?.[i] === !0) return {
		x: o,
		y: r,
		level: a
	};
}
function z(e, t, n, r = []) {
	return P(e) && R(e, [
		"x",
		"y",
		"level",
		...r
	], t, n), !P(e) || !F(e.x) || !F(e.y) || !F(e.level) ? (n.push(M("map-point-whole", void 0, ...t)), !1) : !0;
}
function B(e, t, n, r, i, a) {
	let o = !0;
	return (e.level < 0 || e.level >= i) && (a.push(M("map-level-missing", { level: e.level }, ...t)), o = !1), (e.x < 0 || e.y < 0 || e.x >= n || e.y >= r) && (a.push(M("map-tile-outside", {
		x: e.x,
		y: e.y
	}, ...t)), o = !1), o;
}
function bt(e, t, n, r, i, a) {
	let o = [];
	return Ct(e, t, o, n, r, i, a), L(o) && (o.length = ot, o.push(M("map-too-many", { max: ot }))), o;
}
function xt(e) {
	let t = P(e.markers) ? e.markers : {}, n = t.start, r = t.portals, i = t.stairs, a = t.gates, o = t.spawns, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		P(e) && F(e.x) && F(e.y) && F(e.level) && s.set(`${e.level},${e.x},${e.y}`, t);
	};
	c(n, "map-on-start");
	for (let e of Array.isArray(r) ? r : []) c(e, "map-on-portal");
	for (let e of Array.isArray(i) ? i : []) c(e, "map-on-stairs");
	for (let e of Array.isArray(i) ? i : []) c(P(e) ? e.to : void 0, "map-on-stairs-landing");
	for (let t of Array.isArray(r) ? r : []) c(P(t) && t.toMap === e.name ? t.to : void 0, "map-on-portal-landing");
	for (let e of Array.isArray(a) ? a : []) for (let t of P(e) && Array.isArray(e.to) ? e.to : []) c(t, "map-on-gate-landing");
	let l = t.zones !== void 0 && Ue(t.zones, Infinity, Infinity).length === 0 ? t.zones : [], u = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t.npcs) ? t.npcs : []) P(e) && F(e.x) && F(e.y) && F(e.level) && u.add(`${e.level},${e.x},${e.y}`);
	let d = /* @__PURE__ */ new Map();
	return (Array.isArray(o) ? o : []).forEach((e, t) => {
		if (P(e) && F(e.x) && F(e.y) && F(e.level)) {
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
function St(e, t, n, r, i, a, o, s, c) {
	let l = e, u = s >= 0 && c >= 0 && s < r && c < i, d = n && u ? t.get(N(l, o, 0, s, c)) : void 0, f = n && u ? t.get(N(l, o, 1, s, c)) : void 0, p = u && (!n || d !== void 0 && !d.blocks && !(f !== void 0 && f.blocks) && !Ne(f)), m = `${o},${s},${c}`, h = a.taken.has(m) || a.spawnTiles.has(m) || a.npcTilesOf.has(m), g = a.zones.some((e) => s >= e.area.x0 && s <= e.area.x1 && c >= e.area.y0 && c <= e.area.y1);
	return !p || h || g;
}
function Ct(e, t, n, r, i, a, o) {
	let s = lt(t, n, a);
	if (!P(e)) {
		n.push(M("map-not-object"));
		return;
	}
	R(e, [
		"format",
		"name",
		"widthChunks",
		"heightChunks",
		"levels",
		"groundLevel",
		"markers"
	], [["map"]], n), e.format !== 1 && n.push(M("map-format")), at(e.name) || n.push(M("map-name"));
	let c = e.widthChunks, l = e.heightChunks, u = !0;
	for (let [e, t] of [["widthChunks", c], ["heightChunks", l]]) (!F(t) || t < 1 || t > 64) && (n.push(M("map-chunks-range", { field: e })), u = !1);
	let d = e.levels, f = !0;
	Array.isArray(d) && d.length !== 0 || (n.push(M("map-levels-list")), f = !1);
	let p = e.groundLevel;
	!F(p) || p < 0 || Array.isArray(d) && p >= d.length ? n.push(M("map-ground-level")) : Array.isArray(d) && (p > 8 && n.push(M("map-levels-below", {
		count: p,
		max: 8
	})), d.length - 1 - p > 8 && n.push(M("map-levels-above", {
		count: d.length - 1 - p,
		max: 8
	})));
	let m = n.length;
	if (u && Array.isArray(d)) {
		let e = c * l;
		d.forEach((t, r) => {
			if (L(n)) return;
			P(t) && R(t, ["layers"], [["map-level", r]], n);
			let i = P(t) ? t.layers : void 0;
			if (!P(i)) n.push(M("map-layers-missing", void 0, ["map-level", r])), f = !1;
			else {
				R(i, [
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
					Array.isArray(o) ? (o.length !== e && n.push(M("map-chunk-count", {
						count: o.length,
						expected: e
					}, ...a)), o.forEach((e, r) => {
						if (e === null || L(n)) return;
						if (!Array.isArray(e)) {
							n.push(M("map-chunk-not-list", void 0, ...a, ["map-chunk", r]));
							return;
						}
						if (e.length !== 256) {
							n.push(M("map-chunk-size", {
								count: e.length,
								expected: 256
							}, ...a, ["map-chunk", r]));
							return;
						}
						let i = !1;
						for (let o = 0; o < e.length && !L(n); o += 1) {
							let c = e[o];
							if (c === 0) continue;
							if (i = !0, !F(c) || c < 0) {
								n.push(M("map-tile-id-whole", void 0, ...a, ["map-chunk", r], ["map-chunk-tile", o]));
								continue;
							}
							let l = s.get(c);
							l === void 0 ? n.push(M("map-tile-type-unknown", { id: c }, ...a, ["map-chunk", r], ["map-chunk-tile", o])) : l.layer !== t && n.push(M("map-tile-type-layer", {
								id: c,
								layer: t,
								actual: l.layer
							}, ...a, ["map-chunk", r], ["map-chunk-tile", o]));
						}
						i || n.push(M("map-chunk-empty", void 0, ...a, ["map-chunk", r]));
					})) : (n.push(M("map-chunk-list-missing", void 0, ...a)), f = !1);
				}
			}
		});
	}
	let h = u && f && n.length === m, g = u ? c * 16 : 0, _ = u ? l * 16 : 0, v = Array.isArray(d) ? d.length : 0, y = e.markers;
	if (!P(y)) {
		n.push(M("map-markers-object"));
		return;
	}
	R(y, [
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
	let b = y.start;
	if (z(b, [["start-marker"]], n) && u && B(b, [["start-marker"]], g, _, v, n) && h) {
		let t = {
			x: b.x,
			y: b.y,
			level: b.level
		}, r = e, i = s.get(N(r, b.level, 0, b.x, b.y)), a = s.get(N(r, b.level, 1, b.x, b.y));
		i === void 0 ? n.push(M("map-no-floor", t, ["start-marker"])) : i.blocks ? n.push(M("map-floor-blocked", t, ["start-marker"])) : a !== void 0 && a.blocks ? n.push(M("map-on-solid", t, ["start-marker"])) : Ne(a) && n.push(M("map-on-fire", t, ["start-marker"]));
	}
	let x = y.stairs;
	if (!Array.isArray(x)) n.push(M("map-stairs-list"));
	else {
		let t = /* @__PURE__ */ new Map();
		x.forEach((e, n) => {
			if (P(e) && F(e.x) && F(e.y) && F(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let t of Array.isArray(y.portals) ? y.portals : []) P(t) && t.toMap === e.name && F(t.x) && F(t.y) && F(t.level) && r.add(`${t.level},${t.x},${t.y}`);
		x.forEach((i, a) => {
			if (L(n)) return;
			let o = ["stairs", a];
			if (!z(i, [o], n, ["to", "facing"]) || !u) return;
			let c = i.facing;
			c !== void 0 && !qe.some((e) => e === c) && n.push(M("map-stairs-facing", void 0, o));
			let l = t.get(`${i.level},${i.x},${i.y}`);
			if (l !== void 0 && l !== a && n.push(M("map-stairs-same-tile", { first: l }, o)), B(i, [o], g, _, v, n) && h) {
				let t = {
					x: i.x,
					y: i.y,
					level: i.level
				}, r = e, a = s.get(N(r, i.level, 0, i.x, i.y)), c = s.get(N(r, i.level, 1, i.x, i.y));
				a === void 0 ? n.push(M("map-no-floor", t, o)) : a.blocks ? n.push(M("map-floor-blocked", t, o)) : c !== void 0 && c.blocks && n.push(M("map-on-solid", t, o));
			}
			let d = i.to;
			if (z(d, [o, ["target"]], n)) {
				if (B(d, [o, ["target"]], g, _, v, n) && h) {
					let t = {
						x: d.x,
						y: d.y,
						level: d.level
					}, r = s.get(N(e, d.level, 0, d.x, d.y)), i = s.get(N(e, d.level, 1, d.x, d.y));
					r === void 0 ? n.push(M("map-no-floor", t, o, ["target"])) : r.blocks ? n.push(M("map-floor-blocked", t, o, ["target"])) : i !== void 0 && i.blocks && n.push(M("map-on-solid", t, o, ["target"]));
				}
				Math.abs(d.level - i.level) !== 1 && n.push(M("map-stairs-target-level", {
					level: d.level,
					from: i.level
				}, o, ["target"])), t.has(`${d.level},${d.x},${d.y}`) && n.push(M("map-stairs-target-stairs", {
					x: d.x,
					y: d.y,
					level: d.level
				}, o, ["target"])), r.has(`${d.level},${d.x},${d.y}`) && n.push(M("map-target-portal", {
					x: d.x,
					y: d.y,
					level: d.level
				}, o, ["target"]));
			}
		});
	}
	let S = y.respawn;
	if (S !== void 0 && z(S, [["respawn-marker"]], n) && u && B(S, [["respawn-marker"]], g, _, v, n) && h) {
		let t = {
			x: S.x,
			y: S.y,
			level: S.level
		}, r = e, i = s.get(N(r, S.level, 0, S.x, S.y)), a = s.get(N(r, S.level, 1, S.x, S.y)), o = Array.isArray(x) && x.some((e) => P(e) && e.x === S.x && e.y === S.y && e.level === S.level);
		i === void 0 ? n.push(M("map-no-floor", t, ["respawn-marker"])) : i.blocks ? n.push(M("map-floor-blocked", t, ["respawn-marker"])) : a !== void 0 && a.blocks ? n.push(M("map-on-solid", t, ["respawn-marker"])) : Ne(a) ? n.push(M("map-on-fire", t, ["respawn-marker"])) : o && n.push(M("map-on-stairs", t, ["respawn-marker"]));
	}
	let C = y.arrivals;
	if (C !== void 0 && !Array.isArray(C)) n.push(M("map-arrivals-list"));
	else if (C !== void 0) {
		let t = /* @__PURE__ */ new Set();
		C.forEach((r, i) => {
			if (L(n)) return;
			let a = ["arrival", i];
			if (!P(r)) {
				n.push(M("not-object", void 0, a));
				return;
			}
			R(r, [
				"id",
				"x",
				"y",
				"level"
			], [a], n);
			let o = r.id;
			at(o) ? t.has(o) ? n.push(M("map-arrival-id-twice", void 0, a)) : t.add(o) : n.push(M("map-slug", { field: "id" }, a));
			let c = r.x, l = r.y, d = r.level;
			if (!F(c) || !F(l) || !F(d)) {
				n.push(M("map-point-whole", void 0, a));
				return;
			}
			if (!u || !B({
				x: c,
				y: l,
				level: d
			}, [a], g, _, v, n) || !h) return;
			let f = {
				x: c,
				y: l,
				level: d
			}, p = e, m = s.get(N(p, d, 0, c, l)), b = s.get(N(p, d, 1, c, l)), S = (e) => Array.isArray(e) && e.some((e) => P(e) && e.x === c && e.y === l && e.level === d);
			m === void 0 ? n.push(M("map-no-floor", f, a)) : m.blocks ? n.push(M("map-floor-blocked", f, a)) : b !== void 0 && b.blocks ? n.push(M("map-on-solid", f, a)) : Ne(b) ? n.push(M("map-on-fire", f, a)) : S(x) ? n.push(M("map-on-stairs", f, a)) : S(y.portals) && n.push(M("map-on-portal", f, a));
		});
	}
	let w = y.houses;
	if (w !== void 0 && !Array.isArray(w)) n.push(M("map-houses-list"));
	else if (w !== void 0) {
		w.length > st && n.push(M("map-houses-many", { max: st }));
		let t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = [];
		w.forEach((a, o) => {
			if (L(n)) return;
			let c = ["house", o];
			if (!P(a)) {
				n.push(M("not-object", void 0, c));
				return;
			}
			R(a, [
				"id",
				"price",
				"sign",
				"area",
				"island"
			], [c], n), a.island !== void 0 && !at(a.island) && n.push(M("map-slug", { field: "island" }, c)), at(a.id) ? t.has(a.id) ? n.push(M("map-house-id-twice", void 0, c)) : t.add(a.id) : n.push(M("map-slug", { field: "id" }, c));
			let l = a.price;
			(!F(l) || l < 1 || l > 1e6) && n.push(M("map-house-price", void 0, c));
			let d = a.area, f;
			if (!P(d) || ![
				"x0",
				"y0",
				"x1",
				"y1"
			].every((e) => F(d[e]))) n.push(M("map-area", void 0, c));
			else {
				R(d, [
					"x0",
					"y0",
					"x1",
					"y1"
				], [c, ["area"]], n);
				let e = d.x0, t = d.y0, r = d.x1, i = d.y1;
				e > r || t > i ? n.push(M("map-area-order", void 0, c)) : u && (e < 0 || t < 0 || r >= g || i >= _) ? n.push(M("map-area-outside", void 0, c)) : f = {
					x0: e,
					y0: t,
					x1: r,
					y1: i
				};
			}
			let p = a.sign;
			if (z(p, [c, ["house-sign"]], n)) {
				let t = `${p.level},${p.y},${p.x}`;
				if (r.has(t) && n.push(M("map-house-sign-twice", void 0, c)), r.add(t), f !== void 0) {
					let { x0: e, y0: t, x1: r, y1: a } = f, s = i.find((n) => e <= n.x1 && n.x0 <= r && t <= n.y1 && n.y0 <= a);
					s !== void 0 && n.push(M("map-house-overlap", { other: s.index }, c)), i.push({
						index: o,
						...f
					});
				}
				if (f !== void 0 && u && h) {
					let t = yt(e, s, f, v, "depot");
					t !== void 0 && n.push(M("map-house-holds-depot", {
						x: t.x,
						y: t.y,
						level: t.level
					}, c));
					let r = yt(e, s, f, v, "stall");
					r !== void 0 && n.push(M("map-house-holds-stall", {
						x: r.x,
						y: r.y,
						level: r.level
					}, c));
					let i = yt(e, s, f, v, "mailbox");
					i !== void 0 && n.push(M("map-house-holds-mailbox", {
						x: i.x,
						y: i.y,
						level: i.level
					}, c));
				}
				if (u && B(p, [c, ["house-sign"]], g, _, v, n) && h) {
					let t = N(e, p.level, 1, p.x, p.y), r = s.get(t);
					t === 0 || (r === void 0 || !r.blocks ? n.push(M("map-sign-solid", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : r.opens !== void 0 || r.container === !0 || r.bed === !0 ? n.push(M("map-sign-door", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : r.depot === !0 ? n.push(M("map-sign-depot", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : (r.herb !== void 0 || r.node !== void 0 || r.workplace !== void 0) && n.push(M("map-sign-herb", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])));
					let i = f === void 0 ? null : ct(e, s, p.level, f);
					i === "door" ? n.push(M("map-house-no-door", void 0, c)) : i === "outside" && n.push(M("map-house-no-door-outside", void 0, c));
				}
			}
		});
	}
	if (y.zones !== void 0) for (let e of Ue(y.zones, u ? g : Infinity, u ? _ : Infinity)) {
		if (L(n)) break;
		n.push(e);
	}
	let T = [];
	if (y.closed !== void 0) {
		let e = vt(y.closed, y.towns, u ? g : Infinity, u ? _ : Infinity, v);
		n.push(...e), e.length === 0 && (T = y.closed, [b, y.respawn].some((e) => P(e) && rt(T, e) !== void 0) && n.push(M("map-closed-wake")));
	}
	if (y.towns !== void 0) {
		let t = _t(y.towns, u ? g : Infinity, u ? _ : Infinity);
		for (let e of t) {
			if (L(n)) break;
			n.push(e);
		}
		if (t.length === 0 && y.towns.length > 0 && u) {
			let t = [...y.towns, ...T.flatMap((e) => e.areas.map((t) => ({
				id: e.id,
				name: e.id,
				area: t
			})))];
			if (P(b) && F(b.x) && F(b.y) && nt(t, b.x, b.y) === "none" && n.push(M("map-start-no-town", void 0, ["start-marker"])), Array.isArray(w) && w.forEach((e, r) => {
				let i = P(e) ? e.area : void 0;
				if (P(i) && [
					"x0",
					"y0",
					"x1",
					"y1"
				].every((e) => F(i[e]))) {
					let e = (e, n) => nt(t, e, n), a = /* @__PURE__ */ new Set([
						e(i.x0, i.y0),
						e(i.x1, i.y0),
						e(i.x0, i.y1),
						e(i.x1, i.y1)
					]);
					(a.size !== 1 || a.has("none")) && n.push(M("map-house-not-in-town", void 0, ["house", r]));
				}
			}), h) for (let [r, i] of [
				["depot", "map-depot-no-town"],
				["stall", "map-stall-no-town"],
				["mailbox", "map-mailbox-no-town"]
			]) for (let a of gt(e, s, v, r)) nt(t, a.x, a.y) === "none" && !L(n) && n.push(M(i, {
				x: a.x,
				y: a.y,
				level: a.level
			}));
		}
	}
	if (y.spots !== void 0) for (let e of ze(y.spots, y.spawns, v)) {
		if (L(n)) break;
		n.push(e);
	}
	let E = y.portals;
	if (!Array.isArray(E)) n.push(M("map-portals-list"));
	else {
		let t = /* @__PURE__ */ new Map();
		E.forEach((e, n) => {
			if (P(e) && F(e.x) && F(e.y) && F(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let e of Array.isArray(x) ? x : []) P(e) && F(e.x) && F(e.y) && F(e.level) && r.add(`${e.level},${e.x},${e.y}`);
		let i = (t, r) => {
			let i = e, a = {
				x: t.x,
				y: t.y,
				level: t.level
			}, o = s.get(N(i, t.level, 0, t.x, t.y)), c = s.get(N(i, t.level, 1, t.x, t.y));
			o === void 0 ? n.push(M("map-no-floor", a, ...r)) : o.blocks ? n.push(M("map-floor-blocked", a, ...r)) : c !== void 0 && c.blocks && n.push(M("map-on-solid", a, ...r));
		};
		E.forEach((a, o) => {
			if (L(n)) return;
			let s = ["portal", o];
			if (!z(a, [s], n, ["toMap", "to"])) return;
			let c = u && B(a, [s], g, _, v, n), l = a;
			at(l.toMap) || n.push(M("map-slug", { field: "toMap" }, s));
			let d = l.to, f = z(d, [s, ["target"]], n);
			if (f && (d.x < 0 || d.y < 0 || d.level < 0) && n.push(M("map-portal-target-negative", void 0, s, ["target"])), l.toMap !== e.name) return;
			let p = `${a.level},${a.x},${a.y}`, m = t.get(p);
			if (m !== void 0 && m !== o && n.push(M("map-portal-same-tile", { first: m }, s)), r.has(p) && n.push(M("map-portal-on-stairs", void 0, s)), c && h && i(a, [s]), f) {
				u && B(d, [s, ["target"]], g, _, v, n) && h && i(d, [s, ["target"]]);
				let e = `${d.level},${d.x},${d.y}`;
				r.has(e) && n.push(M("map-target-stairs", {
					x: d.x,
					y: d.y,
					level: d.level
				}, s, ["target"])), t.has(e) && n.push(M("map-target-portal", {
					x: d.x,
					y: d.y,
					level: d.level
				}, s, ["target"]));
			}
		});
	}
	let D = y.gates;
	if (D !== void 0 && !Array.isArray(D)) n.push(M("map-gates-list"));
	else if (D !== void 0) {
		let t = /* @__PURE__ */ new Set();
		for (let e of [...Array.isArray(x) ? x : [], ...Array.isArray(E) ? E : []]) P(e) && F(e.x) && F(e.y) && F(e.level) && t.add(`${e.level},${e.x},${e.y}`);
		let r = [];
		D.forEach((i, a) => {
			if (L(n)) return;
			let o = ["gate", a];
			if (!z(i, [o], n, ["to", "rooms"])) return;
			let c = i;
			u && B(i, [o], g, _, v, n) && h && s.get(N(e, i.level, 1, i.x, i.y))?.gate !== !0 && n.push(M("map-gate-no-tile", {
				x: i.x,
				y: i.y,
				level: i.level
			}, o));
			let l = c.to, d = 0;
			!Array.isArray(l) || l.length === 0 ? n.push(M("map-gate-to-list", void 0, o)) : (d = l.length, l.forEach((r, i) => {
				let a = [o, ["gate-target", i]];
				if (z(r, a, n)) {
					if (u && B(r, a, g, _, v, n) && h) {
						let t = {
							x: r.x,
							y: r.y,
							level: r.level
						}, i = s.get(N(e, r.level, 0, r.x, r.y)), o = s.get(N(e, r.level, 1, r.x, r.y));
						i === void 0 ? n.push(M("map-no-floor", t, ...a)) : i.blocks ? n.push(M("map-floor-blocked", t, ...a)) : o !== void 0 && o.blocks && n.push(M("map-on-solid", t, ...a));
					}
					t.has(`${r.level},${r.x},${r.y}`) && n.push(M("map-gate-jump", {
						x: r.x,
						y: r.y,
						level: r.level
					}, ...a));
				}
			}));
			let f = c.rooms;
			if (f === void 0) return;
			if (!Array.isArray(f)) {
				n.push(M("map-gate-rooms-list", void 0, o));
				return;
			}
			d > 0 && f.length !== d && n.push(M("map-gate-rooms-count", {
				places: d,
				rooms: f.length
			}, o));
			let p = -1, m = -1;
			f.forEach((e, t) => {
				let i = [o, ["gate-room", t]];
				if (!P(e)) {
					n.push(M("not-object", void 0, ...i));
					return;
				}
				R(e, [
					"x0",
					"y0",
					"x1",
					"y1",
					"level"
				], i, n);
				let { x0: s, y0: c, x1: d, y1: f, level: h } = e;
				if (!F(s) || !F(c) || !F(d) || !F(f) || !F(h)) {
					n.push(M("map-box-whole", void 0, ...i));
					return;
				}
				if (s > d || c > f) {
					n.push(M("map-box-order", void 0, ...i));
					return;
				}
				if (u && (h < 0 || h >= v || s < 0 || c < 0 || d >= g || f >= _)) {
					n.push(M("map-box-outside", void 0, ...i));
					return;
				}
				let y = Array.isArray(l) ? l[t] : void 0;
				P(y) && F(y.x) && F(y.y) && F(y.level) && (y.level !== h || y.x < s || y.x > d || y.y < c || y.y > f) && n.push(M("map-gate-outside-room", void 0, o, ["gate-target", t])), p === -1 ? (p = d - s, m = f - c) : (d - s !== p || f - c !== m) && n.push(M("map-gate-room-size", void 0, ...i));
				let b = r.find((e) => e.level === h && s <= e.x1 && e.x0 <= d && c <= e.y1 && e.y0 <= f);
				b !== void 0 && n.push(M("map-gate-room-overlap", {
					gate: b.gate,
					room: b.room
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
	let O = y.spawns;
	if (O !== void 0 && !Array.isArray(O)) n.push(M("map-spawns-list"));
	else if (O !== void 0) {
		let { taken: t, zones: i, npcTilesOf: a, spawnTiles: c } = xt(e);
		O.forEach((l, d) => {
			if (L(n)) return;
			let f = ["spawn", d];
			if (!P(l)) {
				n.push(M("not-object", void 0, f));
				return;
			}
			R(l, [
				"kind",
				"x",
				"y",
				"level",
				"facing",
				"count",
				"baseMs"
			], [f], n);
			let p = l.kind;
			I(p) ? r !== void 0 && !r.includes(p) && n.push(M("map-spawn-kind-unknown", { kind: p }, f)) : n.push(M("map-kind-name", void 0, f));
			let m = l.count, y = m === void 0 || F(m) && m >= 1 && m <= 25;
			y || n.push(M("map-spawn-count", { max: 25 }, f));
			let b = l.baseMs;
			b !== void 0 && !(F(b) && b >= 3e4 && b <= 36e5) && n.push(M("map-spawn-base-ms", {
				min: De,
				max: Oe
			}, f)), I(p) && o !== void 0 && !o.includes(p) && (y && m !== void 0 && m > 1 && n.push(M("map-spawn-count-no-timer", { kind: p }, f)), b !== void 0 && n.push(M("map-spawn-base-no-timer", { kind: p }, f)));
			let x = l.facing;
			x !== void 0 && !(F(x) && x >= 0 && x <= 3) && n.push(M("map-facing", void 0, f));
			let S = l.x, C = l.y, w = l.level;
			if (!F(S) || !F(C) || !F(w)) {
				n.push(M("map-point-whole", void 0, f));
				return;
			}
			let T = `${w},${S},${C}`, E = c.get(T);
			if (E !== void 0 && E !== d && n.push(M("map-spawn-same-tile", { first: E }, f)), !u || !B({
				x: S,
				y: C,
				level: w
			}, [f], g, _, v, n)) return;
			let D = {
				x: S,
				y: C,
				level: w
			};
			if (h) {
				let t = e, r = s.get(N(t, w, 0, S, C)), i = s.get(N(t, w, 1, S, C));
				r === void 0 ? n.push(M("map-no-floor", D, f)) : r.blocks ? n.push(M("map-floor-blocked", D, f)) : i !== void 0 && i.blocks ? n.push(M("map-on-solid", D, f)) : Ne(i) && n.push(M("map-on-fire", D, f));
			}
			let O = t.get(T);
			O !== void 0 && n.push(M(O, D, f));
			let k = i.findIndex((e) => S >= e.area.x0 && S <= e.area.x1 && C >= e.area.y0 && C <= e.area.y1);
			if (k >= 0 && n.push(M("map-spawn-zone", {
				...D,
				zone: k
			}, f)), y && m !== void 0 && m > 1) {
				let r = 1;
				for (let n of ke.slice(1, Ae(m))) {
					let o = S + n.dx, l = C + n.dy;
					St(e, s, h, g, _, {
						taken: t,
						zones: i,
						npcTilesOf: a,
						spawnTiles: c
					}, w, o, l) || (r += 1);
				}
				r < m && n.push(M("map-spawn-squares", {
					...D,
					count: m,
					free: r
				}, f));
			}
		});
	}
	let k = y.npcs;
	if (k !== void 0 && !Array.isArray(k)) n.push(M("map-npcs-list"));
	else if (k !== void 0) {
		let t = /* @__PURE__ */ new Map(), r = (e, n) => {
			P(e) && F(e.x) && F(e.y) && F(e.level) && t.set(`${e.level},${e.x},${e.y}`, n);
		};
		r(b, "map-on-start");
		for (let e of Array.isArray(E) ? E : []) r(e, "map-on-portal");
		for (let e of Array.isArray(x) ? x : []) r(e, "map-on-stairs");
		for (let e of Array.isArray(O) ? O : []) r(e, "map-on-spawn");
		for (let e of Array.isArray(C) ? C : []) r(e, "map-on-arrival");
		let a = 0;
		for (let e of Array.isArray(O) ? O : []) {
			let t = P(e) ? e.count : void 0;
			a += F(t) && t >= 1 && t <= 25 ? t : 1;
		}
		a > 481 && k.some((e) => P(e) && F(e.id) && e.id >= 500) && n.push(M("map-monsters-meet-npcs", {
			count: a,
			max: 481
		}));
		let o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
		k.forEach((e, t) => {
			if (P(e) && F(e.x) && F(e.y) && F(e.level)) {
				let n = `${e.level},${e.x},${e.y}`;
				o.has(n) || o.set(n, t);
			}
			P(e) && F(e.id) && !c.has(e.id) && c.set(e.id, t);
		}), k.forEach((r, a) => {
			if (L(n)) return;
			let l = ["npc-marker", a];
			if (!P(r)) {
				n.push(M("not-object", void 0, l));
				return;
			}
			R(r, $e, [l], n);
			let d = r.id;
			!F(d) || !(d >= 4 && d <= 18 || d >= 500 && d <= 999) ? n.push(M("map-npc-id", void 0, l)) : c.get(d) !== a && n.push(M("map-npc-id-twice", { other: c.get(d) }, l));
			let f = r.kind;
			I(f) ? i !== void 0 && f !== "trainer" && !i.includes(f) && n.push(M("map-npc-kind-unknown", { kind: f }, l)) : n.push(M("map-kind-name", void 0, l));
			let p = r.facing;
			p !== void 0 && !(F(p) && p >= 0 && p <= 3) && n.push(M("map-facing", void 0, l));
			let m = r.x, y = r.y, b = r.level;
			if (!F(m) || !F(y) || !F(b)) {
				n.push(M("map-point-whole", void 0, l));
				return;
			}
			let x = r.push;
			if (x !== void 0) {
				if (f === "trainer") n.push(M("map-npc-trainer-push", void 0, l));
				else if (!P(x)) n.push(M("map-npc-push-object", void 0, l));
				else {
					R(x, [
						"x0",
						"y0",
						"x1",
						"y1"
					], [l, ["npc-push"]], n);
					let { x0: e, y0: t, x1: r, y1: i } = x;
					!F(e) || !F(t) || !F(r) || !F(i) ? n.push(M("map-npc-push-whole", void 0, l)) : e > r || t > i ? n.push(M("map-npc-push-order", void 0, l)) : u && (e < 0 || t < 0 || r >= g || i >= _) ? n.push(M("map-npc-push-outside", void 0, l)) : (m < e || m > r || y < t || y > i) && n.push(M("map-npc-push-tile", void 0, l));
				}
			}
			let S = `${b},${m},${y}`, C = o.get(S);
			if (C !== void 0 && C !== a && n.push(M("map-npc-same-tile", { first: C }, l)), !u || !B({
				x: m,
				y,
				level: b
			}, [l], g, _, v, n)) return;
			let w = {
				x: m,
				y,
				level: b
			};
			if (h) {
				let t = e, r = s.get(N(t, b, 0, m, y)), i = s.get(N(t, b, 1, m, y));
				r === void 0 ? n.push(M("map-no-floor", w, l)) : r.blocks ? n.push(M("map-floor-blocked", w, l)) : i !== void 0 && i.blocks ? n.push(M("map-on-solid", w, l)) : Ne(i) && n.push(M("map-on-fire", w, l));
			}
			let T = t.get(S);
			T !== void 0 && n.push(M(T, w, l));
		});
	}
	let A = y.dungeons === void 0 ? [] : Ot(y.dungeons, e, s, {
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: _,
		levelCount: v
	}, n), j = y.things;
	if (j !== void 0 && !Array.isArray(j)) {
		n.push(M("map-things-list"));
		return;
	}
	let ee = /* @__PURE__ */ new Set();
	for (let e of [...Array.isArray(x) ? x : [], ...Array.isArray(E) ? E : []]) P(e) && F(e.x) && F(e.y) && F(e.level) && ee.add(`${e.level},${e.x},${e.y}`);
	let te = [];
	if ((Array.isArray(w) ? w : []).forEach((e, t) => {
		let n = P(e) ? e.area : void 0;
		P(n) && F(n.x0) && F(n.y0) && F(n.x1) && F(n.y1) && te.push({
			index: t,
			x0: n.x0,
			y0: n.y0,
			x1: n.x1,
			y1: n.y1
		});
	}), Tt(j ?? [], {
		map: e,
		known: s,
		items: a,
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: _,
		levelCount: v,
		jumps: ee,
		areas: te
	}, n), A.length > 0 && n.length === 0) {
		let r = tt(e, t);
		for (let e of A) kt(r, e) || n.push(e.problem);
	}
}
var wt = {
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
function Tt(e, t, n) {
	let { map: r, known: i } = t, a = (e, t, n) => `${e},${t},${n}`, o = /* @__PURE__ */ new Map(), s;
	e.forEach((e, c) => {
		if (L(n)) return;
		let l = ["thing-marker", c];
		if (!z(e, [l], n, Qe.filter((e) => e !== "x" && e !== "y" && e !== "level"))) return;
		if (s !== void 0) {
			let t = e.level - s.point.level || e.y - s.point.y || e.x - s.point.x;
			t === 0 ? n.push(M("map-thing-same-tile", { first: s.index }, l)) : t < 0 && n.push(M("map-thing-order", void 0, l));
		}
		s = {
			point: e,
			index: c
		};
		let u = e, d = u.movable, f = u.openable, p = u.shutterable, m = u.lit, h = u.loot, g = u.quest, _ = u.lock;
		if (d !== void 0 && typeof d != "boolean" && n.push(M("map-thing-movable", void 0, l)), f !== void 0 && f !== !1 && n.push(M("map-false-when-present", { field: "openable" }, l)), p !== void 0 && p !== !1 && n.push(M("map-false-when-present", { field: "shutterable" }, l)), m !== void 0 && m !== !1 && n.push(M("map-false-when-present", { field: "lit" }, l)), d === void 0 && f === void 0 && p === void 0 && m === void 0 && h === void 0 && _ === void 0 && n.push(M("map-thing-changes-nothing", void 0, l)), g !== void 0 && !at(g) && n.push(M("map-slug-quoted", { field: "quest" }, l)), _ !== void 0 && !at(_) && n.push(M("map-slug-quoted", { field: "lock" }, l)), h !== void 0 && Et(h, [l], t.items, n), !t.sizeOk || !B(e, [l], t.widthTiles, t.heightTiles, t.levelCount, n) || !t.structureOk) return;
		let v = {
			x: e.x,
			y: e.y,
			level: e.level
		}, y = i.get(N(r, e.level, 1, e.x, e.y));
		if (y === void 0) {
			n.push(M("map-thing-no-tile", v, l));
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
		if (d === !0 && (y.opens !== void 0 || y.gate === !0 || y.depot === !0 || y.herb !== void 0 || y.node !== void 0 || y.quest === !0) ? n.push(M("map-thing-movable-roles", v, l)) : d === !0 && y.stall === !0 ? n.push(M("map-thing-movable-stall", v, l)) : d === !0 && y.mailbox === !0 ? n.push(M("map-thing-movable-mailbox", v, l)) : d === !0 && y.torch !== void 0 ? n.push(M("map-thing-movable-torch", v, l)) : d === !0 && t.jumps.has(b) ? n.push(M("map-thing-movable-jump", v, l)) : typeof d == "boolean" && d === x && n.push(M("map-thing-movable-own", v, l)), f === !1 && y.opens === void 0 && n.push(M("map-thing-openable", v, l)), _ !== void 0 && y.opens !== "door" && n.push(M("map-thing-lock", v, l)), p === !1 && (y.opens !== "window" || y.shutImage === void 0) && n.push(M("map-thing-shutterable", v, l)), m === !1 && y.torch === void 0 && n.push(M("map-thing-lit", v, l)), g !== void 0 && (y.quest !== !0 || h === void 0) && n.push(M("map-thing-quest", v, l)), h !== void 0) {
			if (y.container !== !0) n.push(M("map-thing-loot-container", v, l));
			else {
				(typeof d == "boolean" ? d : x) && n.push(M("map-thing-loot-movable", v, l));
				let r = t.areas.find((t) => e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1);
				r !== void 0 && n.push(M("map-thing-loot-house", {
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
		if (l.joined === void 0 || L(n)) continue;
		let [u, d, f] = wt[l.joined], p = i.get(N(r, t.level, 1, t.x + u, t.y + d));
		if (p?.joined !== f) continue;
		let m = o.get(a(t.level, t.x + u, t.y + d));
		m !== void 0 && m.index < e || c(s, l) !== c(m?.record, p) && n.push(M("map-thing-joined-movable", {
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
			for (let s = 0; e !== null && s < e.length && !L(n); s += 1) {
				if (!l.has(e[s] ?? 0)) continue;
				let c = i % r.widthChunks * 16 + s % 16, u = Math.floor(i / r.widthChunks) * 16 + Math.floor(s / 16);
				o.get(a(t, c, u))?.record.loot === void 0 && n.push(M("map-quest-chest-no-loot", {
					x: c,
					y: u,
					level: t
				}));
			}
		});
	});
}
function Et(e, t, n, r) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 25) {
		r.push(M("map-loot-list", { max: 25 }, ...t));
		return;
	}
	let i = n?.find((e) => e.id === ye)?.slots;
	i !== void 0 && e.length > i && r.push(M("map-loot-chest-slots", {
		count: e.length,
		slots: i
	}, ...t)), e.forEach((e, i) => {
		let a = [...t, ["loot-stack", i]];
		if (!P(e)) {
			r.push(M("map-loot-stack-object", void 0, ...a));
			return;
		}
		R(e, ["item", "count"], a, r);
		let o = e.item, s = n?.find((e) => e.id === o);
		I(o) ? n !== void 0 && s === void 0 && r.push(M("map-loot-item-unknown", { item: o }, ...a)) : r.push(M("map-loot-item", void 0, ...a));
		let c = s?.stackLimit ?? 999, l = e.count;
		(!F(l) || l < 1 || l > c) && r.push(M("map-loot-count", { max: c }, ...a));
	});
}
function Dt(e) {
	return P(e) && F(e.x) && F(e.y) && F(e.level) ? {
		x: e.x,
		y: e.y,
		level: e.level
	} : void 0;
}
function Ot(e, t, n, r, i) {
	if (!Array.isArray(e)) return i.push(M("map-dungeons-list")), [];
	let { sizeOk: a, structureOk: o, widthTiles: s, heightTiles: c, levelCount: l } = r, u = t, d = t.markers, f = (e) => Array.isArray(e) ? e : [], p = f(d.gates), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = [], v = (e) => `${e.level},${e.x},${e.y}`, y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
	for (let [e, t] of [[f(d.stairs), y], [f(d.portals), b]]) for (let n of e) {
		let e = Dt(n);
		e !== void 0 && t.add(v(e));
	}
	let x = new Set(b);
	for (let e of f(d.things)) {
		let t = Dt(e);
		t !== void 0 && P(e) && e.openable === !1 && x.add(v(t));
	}
	let S = (e) => h.find((t) => Je(t.box, e.x, e.y, e.level)), C = (e, t) => {
		let r = {
			x: e.x,
			y: e.y,
			level: e.level
		}, a = n.get(N(u, e.level, 0, e.x, e.y)), o = n.get(N(u, e.level, 1, e.x, e.y));
		a === void 0 ? i.push(M("map-no-floor", r, ...t)) : a.blocks ? i.push(M("map-floor-blocked", r, ...t)) : o !== void 0 && o.blocks ? i.push(M("map-on-solid", r, ...t)) : (y.has(v(e)) || b.has(v(e))) && i.push(M("map-on-stairs-or-portal", r, ...t));
	}, w = (e, t) => a && B(e, t, s, c, l, i), T = e;
	T.forEach((e, t) => {
		let n = [];
		if (g.push(n), L(i)) return;
		let r = ["dungeon", t];
		if (!P(e)) {
			i.push(M("not-object", void 0, r));
			return;
		}
		R(e, [
			"id",
			"name",
			"level",
			"sections",
			"main",
			"exit",
			"exitTo"
		], [r], i);
		let u = e.id;
		at(u) ? m.has(u) ? i.push(M("map-dungeon-id-twice", { other: m.get(u) }, r)) : m.set(u, t) : i.push(M("map-slug", { field: "id" }, r));
		let d = e.name;
		(typeof d != "string" || d.length < 2 || d.length > 32) && i.push(M("map-dungeon-name", {
			min: 2,
			max: 32
		}, r));
		let v = e.level;
		(!F(v) || v < 1 || v > 100) && i.push(M("map-dungeon-level", { max: 100 }, r));
		let y = e.sections;
		if (!Array.isArray(y) || y.length === 0) {
			i.push(M("map-dungeon-sections", void 0, r));
			return;
		}
		y.forEach((e, u) => {
			let d = {};
			n.push(d);
			let m = [r, ["dungeon-section", u]];
			if (!P(e)) {
				i.push(M("not-object", void 0, ...m));
				return;
			}
			R(e, [
				"box",
				"start",
				"gateIn",
				"note"
			], m, i);
			let g = e.note;
			g !== void 0 && (typeof g != "string" || g.length < 1 || g.length > 60) && i.push(M("map-dungeon-note", { max: 60 }, ...m));
			let _ = [...m, ["dungeon-box"]], v = e.box;
			if (P(v) && R(v, [
				"x0",
				"y0",
				"x1",
				"y1",
				"level"
			], _, i), !P(v) || !F(v.x0) || !F(v.y0) || !F(v.x1) || !F(v.y1) || !F(v.level)) i.push(M("map-box-whole", void 0, ..._));
			else if (v.x0 > v.x1 || v.y0 > v.y1) i.push(M("map-box-order", void 0, ..._));
			else if (a && (v.level < 0 || v.level >= l || v.x0 < 0 || v.y0 < 0 || v.x1 >= s || v.y1 >= c)) i.push(M("map-box-outside", void 0, ..._));
			else {
				let e = {
					x0: v.x0,
					y0: v.y0,
					x1: v.x1,
					y1: v.y1,
					level: v.level
				}, n = h.find((t) => t.box.level === e.level && e.x0 <= t.box.x1 && t.box.x0 <= e.x1 && e.y0 <= t.box.y1 && t.box.y0 <= e.y1);
				n !== void 0 && i.push(M("map-dungeon-box-overlap", {
					section: n.section,
					dungeon: n.dungeon
				}, ..._)), h.push({
					dungeon: t,
					section: u,
					box: e
				}), d.box = e;
			}
			let y = [...m, ["dungeon-start"]], b = e.start;
			if (z(b, y, i)) {
				let e = w(b, y);
				d.box !== void 0 && !Je(d.box, b.x, b.y, b.level) ? i.push(M("map-dungeon-start-outside", void 0, ...y)) : e && d.box !== void 0 && (d.start = b), e && o && C(b, y);
			}
			let x = e.gateIn, S = [...m, ["dungeon-gate-in"]];
			if (x !== void 0 && z(x, S, i)) {
				let e = {
					x: x.x,
					y: x.y,
					level: x.level
				}, t = p.find((e) => P(e) && e.x === x.x && e.y === x.y && e.level === x.level);
				if (!P(t)) i.push(M("map-dungeon-gate-in-no-gate", e, ...S));
				else {
					d.gateIn = x;
					let n = f(t.to);
					d.start !== void 0 && !(n.length === 1 && Dt(n[0]) !== void 0 && At(Dt(n[0]), d.start)) && i.push(M("map-dungeon-gate-in-leads", e, ...S));
				}
			}
		});
		let b = n.flatMap((e) => e.box === void 0 ? [] : [e.box]);
		for (let e = 1; e < n.length; e += 1) {
			let t = n[e - 1]?.start, i = n[e]?.start;
			t !== void 0 && i !== void 0 && _.push({
				problem: M("map-dungeon-unreachable", {
					x: i.x,
					y: i.y,
					level: i.level,
					from: e - 1
				}, r, ["dungeon-section", e]),
				closed: x,
				from: t,
				to: i,
				boxes: b
			});
		}
	}), T.forEach((e, t) => {
		let r = g[t] ?? [];
		if (!P(e) || L(i)) return;
		let a = ["dungeon", t], s = r[r.length - 1]?.box, c = e.main, l = [a, ["dungeon-main"]];
		z(c, l, i) && w(c, l) && s !== void 0 && (Je(s, c.x, c.y, c.level) ? o && n.get(N(u, c.level, 1, c.x, c.y))?.quest !== !0 && i.push(M("map-dungeon-main-chest", {
			x: c.x,
			y: c.y,
			level: c.level
		}, ...l)) : i.push(M("map-dungeon-not-in-last-box", void 0, ...l)));
		let d = e.exit, f = [a, ["dungeon-exit"]];
		d !== void 0 && z(d, f, i) && w(d, f) && s !== void 0 && (Je(s, d.x, d.y, d.level) ? o && C(d, f) : i.push(M("map-dungeon-not-in-last-box", void 0, ...f)));
		let p = e.exitTo, m = [a, ["dungeon-exit-to"]];
		if (z(p, m, i) && w(p, m)) {
			o && C(p, m);
			let e = S(p);
			e !== void 0 && i.push(M("map-dungeon-exit-to-in-box", {
				x: p.x,
				y: p.y,
				level: p.level,
				section: e.section,
				dungeon: e.dungeon
			}, ...m));
		}
	}), f(d.spawns).forEach((e, t) => {
		let n = Dt(e), r = P(e) ? e.count : void 0;
		if (!(n === void 0 || S(n) !== void 0 || !F(r) || r < 2 || r > 25)) for (let e of je(n, r)) {
			let r = S({
				x: e.x,
				y: e.y,
				level: n.level
			});
			if (r !== void 0) {
				i.push(M("map-dungeon-spawn-reach", {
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
		let r = Dt(e), a = r === void 0 ? void 0 : S(r);
		if (r === void 0 || a === void 0 || !P(e) || e.loot === void 0 || !o) return;
		let s = n.get(N(u, r.level, 1, r.x, r.y));
		s !== void 0 && s.quest !== !0 && i.push(M("map-dungeon-thing-loot", {
			x: r.x,
			y: r.y,
			level: r.level,
			section: a.section,
			dungeon: a.dungeon
		}, ["thing-marker", t]));
	});
	let E = (e, t, n) => {
		let r = Dt(e), a = r === void 0 ? void 0 : S(r);
		if (r === void 0 || a === void 0) return;
		let o = g[a.dungeon]?.[a.section]?.gateIn;
		n !== void 0 && o !== void 0 && At(n, o) || i.push(M("map-dungeon-landing", {
			x: r.x,
			y: r.y,
			level: r.level,
			section: a.section,
			dungeon: a.dungeon
		}, ...t));
	};
	return f(d.stairs).forEach((e, t) => E(P(e) ? e.to : void 0, [["stairs", t], ["target"]])), f(d.portals).forEach((e, n) => {
		P(e) && e.toMap === t.name && E(e.to, [["portal", n], ["target"]]);
	}), p.forEach((e, t) => {
		let n = Dt(e);
		f(P(e) ? e.to : void 0).forEach((e, r) => E(e, [["gate", t], ["gate-target", r]], n));
	}), _;
}
function kt(e, t) {
	let n = (e) => t.boxes.some((t) => Je(t, e.x, e.y, e.level)), r = (t) => (t.level * e.heightTiles + t.y) * e.widthTiles + t.x, i = /* @__PURE__ */ new Set([r(t.from)]), a = [t.from];
	for (let o = 0; o < a.length; o += 1) {
		let s = a[o];
		if (At(s, t.to)) return !0;
		for (let [o, c] of [
			[0, -1],
			[1, 0],
			[0, 1],
			[-1, 0]
		]) {
			let l = s.x + o, u = s.y + c;
			if (t.closed.has(`${s.level},${l},${u}`)) continue;
			let d = (e.gates ?? []).find((e) => e.level === s.level && e.x === l && e.y === u), f = et(e, s.level, l, u), p = it(e, s.level, l, u), m = d === void 0 ? f === 0 || f === 2 || f === 13 ? p?.to ?? {
				x: l,
				y: u,
				level: s.level
			} : void 0 : d.to[0];
			m !== void 0 && n(m) && !i.has(r(m)) && (i.add(r(m)), a.push(m));
		}
	}
	return !1;
}
function At(e, t) {
	return e.x === t.x && e.y === t.y && e.level === t.level;
}
// ../../packages/shared/src/skull.ts
function jt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Mt(e) {
	return typeof e == "number" && Number.isInteger(e);
}
var Nt = ["kills", "lastsMs"], Pt = [
	"day",
	"week",
	"month"
], Ft = 864e5, It = 365 * Ft, Lt = 1e3, Rt = [
	{
		key: "blockMs",
		max: Ft
	},
	{
		key: "killBlockMs",
		max: Ft
	},
	{
		key: "damageWindowMs",
		max: Ft
	},
	{
		key: "maxCounted",
		max: 100
	},
	{
		key: "damagePercent",
		max: 100
	},
	{
		key: "blackDamagePercent",
		max: 100
	},
	{
		key: "blackHealth",
		max: 1e4
	},
	{
		key: "revengeMs",
		max: It
	}
];
function zt(e, t, n, r) {
	(!Mt(t) || t < 1 || r !== void 0 && t > r) && e.push(`"${n}" must be a whole number, 1${r === void 0 ? " or more" : ` to ${r}`}.`);
}
function Bt(e, t, n, r) {
	for (let i of Object.keys(t)) n.includes(i) || e.push(`${r}: the key "${i}" is not part of the skulls format.`);
}
function Vt(e, t, n, r) {
	if (!jt(t)) e.push(`"${n}" must be an object.`);
	else return Bt(e, t, r, n), t;
}
function Ht(e) {
	if (!jt(e)) return ["The skulls file must be an object."];
	let t = [];
	Bt(t, e, [
		"format",
		"windowsMs",
		"red",
		"black",
		...Rt.map((e) => e.key)
	], "The skulls file"), e.format !== 1 && t.push("\"format\" must be 1.");
	for (let n of Rt) zt(t, e[n.key], n.key, n.max);
	let n = Vt(t, e.windowsMs, "windowsMs", Pt);
	if (n !== void 0) for (let e of Pt) zt(t, n[e], `windowsMs.${e}`);
	for (let n of ["red", "black"]) {
		let r = Vt(t, e[n], n, Nt);
		if (r === void 0) continue;
		zt(t, r.lastsMs, `${n}.lastsMs`, It);
		let i = Vt(t, r.kills, `${n}.kills`, Pt);
		if (i !== void 0) for (let e of Pt) zt(t, i[e], `${n}.kills.${e}`, Lt);
	}
	return t;
}
// ../../packages/shared/src/battle.ts
var Ut = 864e5;
function Wt(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return ["The status file must be an object."];
	let t = e, n = [];
	for (let e of Object.keys(t)) e !== "format" && e !== "battleMs" && n.push(`The key "${e}" is not part of the status format.`);
	t.format !== 1 && n.push("\"format\" must be 1.");
	let r = t.battleMs;
	return (typeof r != "number" || !Number.isInteger(r) || r < 1 || r > Ut) && n.push(`"battleMs" must be a whole number of milliseconds, 1 to ${Ut}.`), n;
}
var Gt = 50, Kt = 864e5;
function qt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Jt(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Yt(e) {
	return qt(e) && Jt(e.x) && Jt(e.y) ? {
		x: e.x,
		y: e.y
	} : void 0;
}
function Xt(e, t) {
	let n = e.y >= t.y && e.y < t.y + 2, r = e.x >= t.x && e.x < t.x + 2, i = n && (e.x === t.x - 1 || e.x === t.x + 2), a = r && (e.y === t.y - 1 || e.y === t.y + 2);
	return i || a;
}
function Zt(e, t) {
	let n = [];
	if (!qt(e)) return ["The boats file is not an object."];
	e.format !== 1 && n.push("The boats file must have format 1.");
	let r = e.periodMs, i = e.crossingMs;
	(!Jt(r) || r < 1e3 || r > Kt) && n.push(`"periodMs" must be a whole number of milliseconds, 1000 to ${Kt}.`), (!Jt(i) || i < 1e3 || i > Kt) && n.push(`"crossingMs" must be a whole number of milliseconds, 1000 to ${Kt}.`), Jt(r) && Jt(i) && i >= r && n.push("\"crossingMs\" must be shorter than \"periodMs\": the boats are back at the quay before the next departure.");
	let a = e.level;
	(!Jt(a) || a < 0) && n.push("\"level\" must be a whole level index, 0 or more.");
	let o = e.islands, s = e.routes;
	if (!Array.isArray(o) || o.length !== 2 || !Array.isArray(s) || s.length !== 2) return n.push("\"islands\" and \"routes\" must each list exactly 2 entries."), n;
	let c = [], l = [];
	o.forEach((e, t) => {
		let r = `Island ${t}`, i = qt(e) ? Yt(e.quay) : void 0;
		c.push(i), i === void 0 && n.push(`${r} must have a "quay" tile of whole numbers.`);
		let a = qt(e) ? e.landings : void 0;
		!Array.isArray(a) || a.length < 1 ? n.push(`${r} must list 1 or more "landings".`) : a.forEach((e, t) => {
			let a = Yt(e);
			a === void 0 ? n.push(`${r} landing ${t} must be a tile of whole numbers.`) : (l.push(a), i !== void 0 && Math.abs(a.x - i.x) + Math.abs(a.y - i.y) !== 1 && n.push(`${r} landing (${a.x}, ${a.y}) must be beside the quay (${i.x}, ${i.y}).`));
		});
	});
	let u = [];
	s.forEach((e, t) => {
		let r = `Route ${t}`, i = [];
		if (u.push(i), !Array.isArray(e) || e.length < 2) n.push(`${r} must list 2 or more waypoints.`);
		else if (e.forEach((e, t) => {
			let a = Yt(e), o = qt(e) ? e.permille : void 0;
			a === void 0 || !Jt(o) ? n.push(`${r} waypoint ${t} must have whole "x", "y" and "permille".`) : i.push({
				...a,
				permille: o
			});
		}), i.length === e.length) {
			(i[0]?.permille !== 0 || i[i.length - 1]?.permille !== 1e3) && n.push(`${r} must start at permille 0 and end at permille 1000.`);
			for (let e = 1; e < i.length; e += 1) (i[e]?.permille ?? 0) <= (i[e - 1]?.permille ?? 0) && n.push(`${r} waypoint ${e} must come later than the one before it.`);
		}
	});
	let [d, f] = u;
	if (d !== void 0 && f !== void 0 && d.length >= 2 && f.length >= 2) {
		let e = d[0], t = d[d.length - 1], r = f[0], i = f[f.length - 1];
		(e?.x !== i?.x || e?.y !== i?.y || t?.x !== r?.x || t?.y !== r?.y) && n.push("Route 1 must start where route 0 ends and end where route 0 starts (the two docks)."), [e, r].forEach((e, t) => {
			let r = c[t];
			e !== void 0 && r !== void 0 && !Xt(r, e) && n.push(`The quay (${r.x}, ${r.y}) of island ${t} must share an edge with the docked boat.`);
		});
	}
	return n.length === 0 && t !== void 0 && Jt(a) && Qt(t, a, c, l, u, n), n.length > Gt && (n.length = Gt, n.push(`There are more than ${Gt} problems; the rest are not listed.`)), n;
}
function Qt(e, t, n, r, i, a) {
	let { map: o, tiles: s } = e;
	if (t >= o.levels.length) {
		a.push(`The map has no level ${t}.`);
		return;
	}
	let c = tt(o, s), l = new Set(s.tiles.filter((e) => e.layer === 0 && e.blocks).map((e) => e.id)), u = (e, n) => l.has(N(o, t, 0, e, n)) && N(o, t, 1, e, n) === 0;
	i.forEach((e, t) => {
		for (let n = 1; n < e.length; n += 1) {
			let r = e[n - 1], i = e[n];
			if (r === void 0 || i === void 0) continue;
			let o = Math.max(r.x, i.x) + 2 - 1, s = Math.max(r.y, i.y) + 2 - 1;
			for (let e = Math.min(r.y, i.y); e <= s; e += 1) for (let s = Math.min(r.x, i.x); s <= o; s += 1) if (!u(s, e)) {
				a.push(`Route ${t}, waypoints ${n - 1} to ${n}: tile (${s}, ${e}) is not water.`);
				return;
			}
		}
	});
	for (let e of r) et(c, t, e.x, e.y) !== 0 && a.push(`Landing (${e.x}, ${e.y}) cannot be walked on.`);
	for (let e of n) e !== void 0 && et(c, t, e.x, e.y) !== 0 && a.push(`Quay (${e.x}, ${e.y}) cannot be walked on.`);
}
A.indexOf("amulet");
// ../../packages/shared/src/quest.ts
var $t = ["village", "guard"], en = -100;
function tn(e, t) {
	return (e.stories ?? []).find((e) => e.quests.includes(t));
}
function nn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function rn(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function an(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(M("key-unknown", { key: i }, ...n));
}
function on(e) {
	return typeof e == "string" && $t.includes(e);
}
function sn(e, t, n, r, i) {
	if (!nn(e)) {
		r.push(M("not-object", void 0, ...t));
		return;
	}
	an(e, ["item", "count"], t, r);
	let a = e.item;
	typeof a != "string" || !n.has(a) ? r.push(M("item-not-in-file", void 0, ...t)) : i?.has(a) === !0 && r.push(M("quest-item-container", void 0, ...t));
	let o = e.count;
	(typeof o != "number" || !Number.isInteger(o) || o < 1) && r.push(M("whole-one-or-more", { field: "count" }, ...t));
}
function cn(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 100;
}
function ln(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1;
}
function un(e, t, n, r, i, a) {
	if (!Array.isArray(e) || e.length === 0) {
		a.push(M("list-non-empty", { field: "stages" }, ...t));
		return;
	}
	let o = /* @__PURE__ */ new Set();
	e.forEach((e, s) => {
		let c = [...t, ["quest-stage", s]];
		if (!nn(e)) {
			a.push(M("is-not-object", void 0, ...c));
			return;
		}
		an(e, ["want", "works"], c, a), sn(e.want, [...c, ["stage-field", "want"]], r, a, i);
		let l = e.works;
		if (l !== void 0) {
			if (!Array.isArray(l) || l.length === 0 || l.some((e) => !gn(e)) || new Set(l).size !== l.length) a.push(M("quest-works-list", { field: "works" }, ...c));
			else for (let e of l) n.includes(e) ? o.has(e) && a.push(M("quest-lesson-twice", { lesson: String(e) }, ...c)) : a.push(M("quest-works-unknown", {
				field: "works",
				lesson: String(e)
			}, ...c)), o.add(e);
		}
	});
}
function dn(e, t, n) {
	if (!Array.isArray(e)) {
		n.push(M("list-required", { field: "stories" }, ["quests-file"]));
		return;
	}
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		if (!nn(e)) {
			n.push(M("story-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["story", o] : ["story-entry", a];
		an(e, [
			"id",
			"name",
			"zone",
			"opensAtLevel",
			"quests",
			"xpPercent"
		], [s], n);
		let c = e.xpPercent;
		c !== void 0 && !(typeof c == "number" && Number.isInteger(c) && c >= 0 && c <= 100) && n.push(M("whole-range", {
			field: "xpPercent",
			min: 0,
			max: 100
		}, s)), rn(o) ? r.has(o) ? n.push(M("id-repeated", void 0, s)) : r.add(o) : n.push(M("id-format", void 0, s));
		let l = e.name;
		(typeof l != "string" || l.trim() === "") && n.push(M("text-required", { field: "name" }, s)), rn(e.zone) || n.push(M("story-zone", void 0, s));
		let u = e.opensAtLevel;
		ln(u) || n.push(M("whole-one-or-more", { field: "opensAtLevel" }, s));
		let d = e.quests;
		if (!Array.isArray(d)) n.push(M("story-quests-list", void 0, s));
		else for (let e of d) {
			let r = typeof e == "string" ? t.get(e) : void 0;
			if (typeof e != "string" || r === void 0) {
				n.push(M("story-quests-unknown", void 0, s));
				continue;
			}
			let c = i.get(e);
			c === void 0 ? (i.set(e, typeof o == "string" ? o : a), ln(u) && r < u && n.push(M("story-quest-level", {
				quest: e,
				level: r,
				opens: u
			}, s))) : n.push(typeof c == "string" ? M("story-quest-twice", {
				quest: e,
				story: c
			}, s) : M("story-quest-twice-entry", {
				quest: e,
				index: c
			}, s));
		}
	});
}
function fn(e, t) {
	if (!Array.isArray(e)) {
		t.push(M("list-required", { field: "pacing" }, ["quests-file"]));
		return;
	}
	let n = /* @__PURE__ */ new Set();
	e.forEach((e, r) => {
		let i = ["pacing-entry", r];
		if (!nn(e)) {
			t.push(M("is-not-object", void 0, i));
			return;
		}
		an(e, ["level", "minutes"], [i], t);
		let a = e.level;
		ln(a) ? n.has(a) ? t.push(M("pacing-level-twice", { level: a }, i)) : n.add(a) : t.push(M("whole-one-or-more", { field: "level" }, i)), ln(e.minutes) || t.push(M("whole-one-or-more", { field: "minutes" }, i));
	});
}
function pn(e, t) {
	if (!nn(e)) return [M("quests-file-not-object")];
	let n = [];
	an(e, [
		"format",
		"xpPercent",
		"quests",
		"stories",
		"pacing"
	], [["quests-file"]], n), e.format !== 1 && n.push(M("quests-format")), e.xpPercent !== void 0 && !cn(e.xpPercent) && n.push(M("whole-range", {
		field: "xpPercent",
		min: 1,
		max: 100
	}, ["quests-file"]));
	let r = e.quests;
	if (!Array.isArray(r)) return n.push(M("quests-list")), n;
	let i = new Set(t.items.map((e) => e.id)), a = new Set(t.items.filter((e) => e.slots !== void 0).map((e) => e.id)), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
	return r.forEach((e, t) => {
		if (!nn(e)) {
			n.push(M("quest-entry-not-object", { index: t }));
			return;
		}
		let r = e.id, c = typeof r == "string" ? ["quest", r] : ["quest-entry", t];
		an(e, [
			"id",
			"name",
			"giver",
			"want",
			"stages",
			"minLevel",
			"reward",
			"retired"
		], [c], n), e.retired !== void 0 && e.retired !== !0 && n.push(M("true-when-written", { field: "retired" }, c)), rn(r) ? o.has(r) ? n.push(M("id-repeated", void 0, c)) : o.add(r) : n.push(M("id-format", void 0, c));
		let l = e.name;
		if ((typeof l != "string" || l.trim() === "") && n.push(M("text-required", { field: "name" }, c)), rn(e.giver) || n.push(M("quest-giver", void 0, c)), sn(e.want, [c, ["quest-field", "want"]], i, n, a), e.stages !== void 0) {
			let t = e.reward, r = nn(t) && Array.isArray(t.teaches) ? t.teaches : [];
			un(e.stages, [c], r, i, a, n);
		}
		let u = e.minLevel;
		u !== void 0 && !ln(u) && n.push(M("whole-one-or-more", { field: "minLevel" }, c)), typeof r == "string" && s.set(r, ln(u) ? u : 1);
		let d = e.reward;
		if (!nn(d)) {
			n.push(M("field-object", { field: "reward" }, c));
			return;
		}
		an(d, [
			"items",
			"standing",
			"xpPercent",
			"teaches"
		], [c, ["quest-field", "reward"]], n), d.xpPercent !== void 0 && !cn(d.xpPercent) && n.push(M("whole-range", {
			field: "reward.xpPercent",
			min: 1,
			max: 100
		}, c));
		let f = d.teaches;
		f !== void 0 && (!Array.isArray(f) || f.length === 0 || f.some((e) => !gn(e)) || new Set(f).size !== f.length) && n.push(M("quest-teaches-list", void 0, c));
		let p = d.items;
		Array.isArray(p) ? p.forEach((e, t) => {
			sn(e, [c, ["quest-reward-item", t]], i, n);
		}) : n.push(M("list-required", { field: "reward.items" }, c));
		let m = d.standing;
		Array.isArray(m) ? m.forEach((e, t) => {
			let r = [c, ["quest-reward-standing", t]];
			if (!nn(e)) {
				n.push(M("not-object", void 0, ...r));
				return;
			}
			an(e, ["faction", "amount"], r, n), on(e.faction) || n.push(M("faction-unknown", { list: $t.join(", ") }, ...r));
			let i = e.amount;
			(typeof i != "number" || !Number.isInteger(i) || i === 0 || i < -100 || i > 100) && n.push(M("quest-amount", {
				min: en,
				max: 100
			}, ...r));
		}) : n.push(M("list-required", { field: "reward.standing" }, c));
	}), e.stories !== void 0 && dn(e.stories, s, n), e.pacing !== void 0 && fn(e.pacing, n), n;
}
// ../../packages/shared/src/trade.ts
var mn = "gold-coin", hn = [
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
function gn(e) {
	return typeof e == "string" && hn.includes(e);
}
// ../../packages/shared/src/smith.ts
function _n(e, t) {
	let n = xe(e, t);
	if (n === void 0) return;
	let r = n.base ?? n.id, i = (n.grade ?? 0) + 1;
	return e.find((e) => e.base === r && e.grade === i)?.id;
}
function vn(e, t, n) {
	let r = _n(e, t), i = r === void 0 ? void 0 : xe(e, r)?.value;
	if (i !== void 0) return Math.max(1, Math.floor(i * n.feePercent / 100));
}
function yn(e, t) {
	return (e.recipe ?? []).map(({ item: n, count: r }, i) => ({
		item: n,
		count: i === 0 && e.station !== void 0 ? Math.max(1, r - t) : r
	}));
}
function bn(e, t, n) {
	let r = /* @__PURE__ */ new Map([[mn, {
		cost: 1,
		sellers: []
	}]]), i = (e, t, n) => {
		t < (r.get(e)?.cost ?? Infinity) && r.set(e, {
			cost: t,
			sellers: [n]
		});
	};
	for (let { id: e, shop: n } of t?.npcs ?? []) n?.sells.forEach(({ item: t, price: n }) => i(t, n, e));
	for (let { owner: e, lines: t } of n?.standIns ?? []) t.forEach(({ item: t, price: n }) => i(t, n, e));
	let a = (t?.npcs ?? []).flatMap(({ smith: e }) => e === void 0 ? [] : [e]), o = [...e.items.map((e) => ({
		made: e.id,
		takes: yn(e, Ee(10))
	})), ...a.flatMap((t) => e.items.flatMap(({ id: n }) => {
		let r = _n(e.items, n), i = vn(e.items, n, t);
		return r === void 0 || i === void 0 ? [] : [{
			made: r,
			takes: [{
				item: n,
				count: 2
			}, {
				item: mn,
				count: i
			}]
		}];
	}))];
	for (let e = !0; e;) {
		e = !1;
		for (let { made: t, takes: n } of o) {
			let i = n.map(({ item: e, count: t }) => ({
				count: t,
				known: r.get(e)
			}));
			if (i.length === 0 || i.some(({ known: e }) => e === void 0)) continue;
			let a = i.reduce((e, { count: t, known: n }) => e + t * (n?.cost ?? 0), 0);
			a < (r.get(t)?.cost ?? Infinity) && (r.set(t, {
				cost: a,
				sellers: [...new Set(i.flatMap(({ known: e }) => e?.sellers ?? []))]
			}), e = !0);
		}
	}
	return r;
}
// ../../packages/shared/src/black-market.ts
function xn({ value: e, percent: t, ceiling: n, stock: r }) {
	return r < 0 || r > n ? 0 : Math.floor(e * t * (n - r) / (100 * n));
}
function Sn(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Cn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function wn(e, t, n, r, i) {
	if (!Cn(e)) return [M("market-file-not-object")];
	if (e.format !== 1) return [M("market-format")];
	let a = Object.keys(e).filter((e) => e !== "format" && e !== "percent" && e !== "items").map((e) => M("market-key", { key: e })), o = e.percent, s = Sn(o) && o >= 1 && o <= 100;
	s || a.push(M("market-percent"));
	let c = e.items;
	if (!Array.isArray(c)) return [...a, M("market-list")];
	let l = new Set(n.monsters.flatMap((e) => (e.loot ?? []).map((e) => e.item))), u = /* @__PURE__ */ new Set(), d = t === void 0 ? void 0 : bn(t, r, i);
	return c.forEach((e, n) => {
		if (!Cn(e) || typeof e.item != "string" || !Object.keys(e).every((e) => e === "item" || e === "ceiling" || e === "start")) {
			a.push(M("market-entry-shape", { index: n }));
			return;
		}
		let { item: i, ceiling: c, start: f } = e;
		if (u.has(i)) {
			a.push(M("market-item-twice", { item: i }));
			return;
		}
		u.add(i);
		let p = Sn(c) && c >= 1;
		p ? (!Sn(f) || f < 0 || f > c) && a.push(M("market-start", { item: i })) : a.push(M("market-ceiling", { item: i }));
		let m = t?.items.find((e) => e.id === i);
		if (m === void 0) {
			a.push(M("market-item-unknown", { item: i }));
			return;
		}
		if (m.retired === !0) {
			a.push(M("market-item-retired", { item: i }));
			return;
		}
		let h = m.value;
		if (h === void 0 || h < 1) {
			a.push(M("market-item-no-value", { item: i }));
			return;
		}
		l.has(i) || a.push(M("market-item-no-loot", { item: i }));
		for (let e of r?.npcs ?? []) for (let t of e.shop?.sells ?? []) s && t.item === i && t.price * 100 < h * o && a.push(M("market-shop-price", {
			npc: e.id,
			item: i,
			price: t.price,
			percent: o
		}));
		let g = d?.get(i);
		if (s && p && g !== void 0) {
			let e = xn({
				value: h,
				percent: o,
				ceiling: c,
				stock: Math.floor(c / 2)
			});
			g.cost < e && a.push(M("market-money-loop", {
				item: i,
				cost: g.cost,
				sellers: g.sellers.join(", "),
				price: e
			}));
		}
	}), a;
}
// ../../packages/shared/src/house-floors.ts
var Tn = {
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
[...qe.map((e) => Tn[e])];
// ../../packages/shared/src/things.ts
function En(e, t, n) {
	let r = t;
	for (let t = 0; t < 4; t += 1) {
		if (r === n) return !0;
		let t = e.get(r)?.turnsTo;
		if (t === void 0) return !1;
		r = t;
	}
	return !1;
}
A.indexOf("shield");
// ../../packages/shared/src/achievements.ts
var Dn = [
	"shirt",
	"sleeve",
	"legs",
	"belt",
	"boots",
	"hair"
], On = "default", kn = [
	"kills",
	"level",
	"chests",
	"deaths",
	"skill"
];
function An(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function jn(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Mn(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Nn(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function Pn(e) {
	return typeof e == "string" && e.trim() !== "";
}
function Fn(e, t, n) {
	if (!An(e)) {
		n.push(`${t}: "condition" must be an object.`);
		return;
	}
	let r = e.type;
	typeof r != "string" || !kn.includes(r) ? n.push(`${t}: the condition "type" must be one of ${kn.join(", ")}.`) : (Mn(e, [
		"type",
		"min",
		...r === "kills" ? ["monster"] : r === "skill" ? ["skill"] : []
	], `${t} condition`, n), (!jn(e.min) || e.min < 1) && n.push(`${t}: the condition "min" must be a whole number of at least 1.`), r === "kills" && !Nn(e.monster) && n.push(`${t}: a "kills" condition needs a "monster" id of lower case letters, digits and hyphens.`), r === "skill" && !we.includes(e.skill) && n.push(`${t}: a "skill" condition needs a "skill" of ${we.join(", ")}.`));
}
function In(e, t, n, r) {
	if (!An(e)) {
		r.push(`Outfit entry ${t} is not an object.`);
		return;
	}
	let i = e.id, a = typeof i == "string" ? `outfit "${i}"` : `outfit entry ${t}`;
	Mn(e, [
		"id",
		"name",
		"colours"
	], a, r), Nn(i) ? n.has(i) ? r.push(`${a}: the id is used more than once.`) : n.add(i) : r.push(`${a}: the id must be a non-empty string of lower case letters, digits and hyphens.`), Pn(e.name) || r.push(`${a}: "name" must be a non-empty string.`);
	let o = e.colours;
	if (!An(o)) r.push(`${a}: "colours" must be an object with ${Dn.join(", ")}.`);
	else {
		Mn(o, Dn, `${a} "colours"`, r);
		for (let e of Dn) {
			let t = Object.hasOwn(o, e) ? o[e] : void 0;
			Array.isArray(t) && t.length === 4 && t.every((e) => typeof e == "string" && /^[A-Za-z]$/.test(e)) || r.push(`${a}: the colour "${e}" must be a list of four palette keys (one letter each): light, mid, dark, darkest.`);
		}
	}
}
function Ln(e, t, n, r, i) {
	if (!An(e)) {
		i.push(`Achievement entry ${t} is not an object.`);
		return;
	}
	let a = e.id, o = typeof a == "string" ? `achievement "${a}"` : `achievement entry ${t}`;
	Mn(e, [
		"id",
		"name",
		"description",
		"condition",
		"outfit",
		"retired"
	], o, i), e.retired !== void 0 && e.retired !== !0 && i.push(`${o}: "retired" must be true or absent.`), Nn(a) ? n.has(a) ? i.push(`${o}: the id is used more than once.`) : n.add(a) : i.push(`${o}: the id must be a non-empty string of lower case letters, digits and hyphens.`), Pn(e.name) || i.push(`${o}: "name" must be a non-empty string.`), Pn(e.description) || i.push(`${o}: "description" must be a non-empty string.`), Fn(e.condition, o, i);
	let s = e.outfit;
	typeof s != "string" || !r.has(s) ? i.push(`${o}: "outfit" must be the id of an outfit of the file.`) : s === "default" && i.push(`${o}: "outfit" must not be "${On}", which needs no achievement.`);
}
function Rn(e) {
	let t = [];
	if (!An(e)) return ["The achievements file is not an object."];
	Mn(e, [
		"format",
		"outfits",
		"achievements"
	], "The achievements file", t), e.format !== 1 && t.push("The achievements file must have format 1.");
	let n = e.outfits, r = e.achievements;
	if (Array.isArray(n) || t.push("The achievements file must have an \"outfits\" list."), Array.isArray(r) || t.push("The achievements file must have an \"achievements\" list."), !Array.isArray(n) || !Array.isArray(r)) return t;
	let i = /* @__PURE__ */ new Set();
	n.forEach((e, n) => In(e, n, i, t)), i.has("default") || t.push(`The achievements file must have the outfit "${On}".`);
	let a = /* @__PURE__ */ new Set();
	r.forEach((e, n) => Ln(e, n, a, i, t));
	let o = /* @__PURE__ */ new Set();
	for (let e of r) {
		let n = An(e) ? e.outfit : void 0;
		typeof n == "string" && i.has(n) && n !== "default" && (o.has(n) && t.push(`The outfit "${n}" is unlocked by more than one achievement.`), o.add(n));
	}
	return t;
}
var zn = [
	...Object.values({
		helmet: "straw-hat",
		armour: "plain-shirt",
		legs: "plain-trousers",
		boots: "plain-boots"
	}),
	"hood",
	"full-helm",
	"plate-armour"
], Bn = [
	"quest",
	"stageNext",
	"arrival",
	"lesson",
	"price",
	"service",
	"comeBack"
], V = {
	required: [],
	allowed: [],
	by: [],
	first: !1,
	textPrice: !1,
	opens: "none"
}, Vn = {
	say: V,
	end: V,
	travel: {
		...V,
		first: !0
	},
	board: {
		...V,
		first: !0
	},
	trade: {
		...V,
		by: ["shop"],
		opens: "shop"
	},
	merge: {
		...V,
		by: ["smith"],
		opens: "smith"
	},
	"quest-start": {
		...V,
		required: ["quest"],
		allowed: ["quest", "comeBack"]
	},
	"quest-done": {
		...V,
		required: ["quest"],
		allowed: ["quest", "stageNext"]
	},
	"house-floor-up": {
		...V,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-down": {
		...V,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-give-up": {
		...V,
		by: ["houseAgent"],
		first: !0
	},
	"house-floor-drop-up": {
		...V,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-floor-drop-down": {
		...V,
		by: ["houseMaker"],
		textPrice: !0
	},
	"house-maker-visit": {
		...V,
		by: ["houseHandyman", "houseAgent"],
		textPrice: !0
	},
	"house-move": {
		...V,
		required: ["service"],
		allowed: ["service"],
		by: ["houseMaker"],
		textPrice: !0,
		opens: "placement"
	},
	"house-buy": {
		...V,
		by: ["houseGuide"],
		first: !0,
		textPrice: !0
	},
	depart: {
		...V,
		required: ["arrival"],
		allowed: ["arrival"]
	},
	teach: {
		...V,
		required: ["lesson", "price"],
		allowed: ["lesson", "price"],
		textPrice: !0
	},
	"tutorial-end": {
		...V,
		required: ["arrival"],
		allowed: ["arrival"],
		first: !0
	}
}, Hn = [
	"shop",
	"smith",
	"houseAgent",
	"houseMaker",
	"houseHandyman",
	"houseGuide"
], Un = ["stairs", "bed"], Wn = 1e6, Gn = {
	quest: { valid: (e) => typeof e == "string" },
	lesson: {
		valid: gn,
		choices: hn
	},
	price: { valid: (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 1e6 },
	arrival: { valid: (e) => typeof e == "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e) },
	service: {
		valid: (e) => typeof e == "string" && Un.includes(e),
		choices: Un
	}
}, Kn = [
	"ask",
	"cheeky",
	"yes",
	"no"
], qn = 2;
function Jn(e) {
	return e.effect === "say" && e.reply !== void 0;
}
function Yn(e) {
	return e.effect !== "end" && !Jn(e);
}
var Xn = Kn.filter((e) => e !== "no"), Zn = "extend", Qn = "wake", $n = "scene-";
function er(e) {
	return e.startsWith($n);
}
var tr = 1e3;
function nr(e, t, n) {
	return typeof e != "number" || !Number.isInteger(e) || e < 1 ? M("whole-one-or-more", { field: t }, ...n) : e > 1e6 ? M("npc-price-max", {
		field: t,
		max: Wn
	}, ...n) : null;
}
var rr = "a little while", ir = "1000000";
function ar(e) {
	let t = [], n = 0;
	for (let r = 0; r < e.length; r += 1) {
		let i = e.charAt(r);
		i !== "." && i !== "!" && i !== "?" || r + 1 !== e.length && e.charAt(r + 1) !== " " || (t.push(e.slice(n, r + 1).trim()), n = r + 1);
	}
	return t.push(e.slice(n).trim()), t.filter((e) => e !== "");
}
function H(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function U(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(M("key-unknown", { key: i }, ...n));
}
function or(e, t, n, r) {
	typeof e != "string" || !/^[a-z0-9-]+$/.test(e) ? r.push(M("id-format", void 0, ...t)) : n.has(e) ? r.push(M("id-repeated", void 0, ...t)) : n.add(e);
}
function sr(e) {
	return Math.max(0, ...ar(e.split("{departure}").join(rr).split("{price}").join(ir)).map((e) => e.length));
}
function cr(e) {
	return e.replace("{price}", ir).length;
}
function lr(e, t, n) {
	let r = e.line;
	typeof r == "string" && sr(r) > 140 && n.push(M("npc-line-long", { max: 140 }, ...t));
}
function ur(e, t, n, r) {
	let i = e[t];
	(typeof i != "string" || i.trim() === "") && r.push(M("text-required", { field: t }, ...n));
}
var dr = [
	"house-floor-up",
	"house-floor-down",
	"house-give-up"
], fr = ["house-floor-drop-up", "house-floor-drop-down"], pr = Un, mr = Object.keys(Vn);
function hr(e) {
	return typeof e == "string" && mr.includes(e) ? Vn[e] : void 0;
}
function gr(e, t) {
	return e?.allowed.includes(t) === !0;
}
function _r(e, t) {
	return e.by.length === 0 || e.by.some((e) => t.roles.includes(e));
}
function vr(e, t, n) {
	return _r(e, t) && (!e.first || n === void 0);
}
function yr(e) {
	return {
		list: e.slice(0, -1).join(", "),
		last: e[e.length - 1]
	};
}
function br(e, t, n, r, i) {
	return n.length === 1 ? M(e, {
		...r,
		kind: n[0]
	}, ...i) : M(t, {
		...r,
		...yr(n)
	}, ...i);
}
var xr = {
	quest: (e, t) => M("npc-need-quest", void 0, ...t),
	lesson: (e, t) => M("npc-need-lesson", {
		effect: e,
		list: hn.join(", ")
	}, ...t),
	price: (e, t) => M("npc-need-price", { effect: e }, ...t),
	arrival: (e, t) => M("npc-need-arrival", { effect: e }, ...t),
	service: (e, t) => M("npc-need-service", {
		effect: e,
		list: pr.join(", ")
	}, ...t)
}, Sr = yr(mr.filter((e) => Vn[e].textPrice && e !== "house-maker-visit")), Cr = Hn.filter((e) => dr.some((t) => Vn[t].by.includes(e))), wr = (() => {
	let e = [];
	for (let t of Bn) {
		let n = mr.filter((e) => gr(hr(e), t)), r = e.find((e) => e.effects.join() === n.join());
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
})(), Tr = [
	"none",
	"active",
	"done"
], Er = 40;
function Dr(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = [...t, ["condition", i]];
		if (!H(e)) r.push(M("is-not-object", void 0, ...a));
		else if (e.type === "quest") {
			U(e, [
				"type",
				"quest",
				"state"
			], a, r);
			let t = e.quest;
			(typeof t != "string" || n !== void 0 && !n.quests.some((e) => e.id === t)) && r.push(M("npc-condition-quest", void 0, ...a)), typeof e.state == "string" && Tr.includes(e.state) || r.push(M("npc-condition-state", void 0, ...a));
		} else if (e.type === "standing") {
			U(e, [
				"type",
				"faction",
				"min"
			], a, r), typeof e.faction == "string" && $t.includes(e.faction) || r.push(M("faction-unknown", { list: $t.join(", ") }, ...a));
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < -100 || t > 100) && r.push(M("whole-range", {
				field: "min",
				min: en,
				max: 100
			}, ...a));
		} else if (e.type === "level") {
			U(e, ["type", "min"], a, r);
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < 1) && r.push(M("whole-one-or-more", { field: "min" }, ...a));
		} else e.type === "lesson" ? (U(e, ["type", "lesson"], a, r), gn(e.lesson) || r.push(M("npc-condition-lesson", { list: hn.join(", ") }, ...a))) : e.type === "gender" ? (U(e, ["type", "gender"], a, r), e.gender !== "male" && e.gender !== "female" && r.push(M("npc-condition-gender", void 0, ...a))) : r.push(M("npc-condition-type", void 0, ...a));
	}) : r.push(M("npc-requires-list", void 0, ...t));
}
function Or(e, t) {
	return Array.isArray(e) && e.some((e) => H(e) && e.type === "level" && typeof e.min == "number" && e.min >= t);
}
function kr(e, t, n, r) {
	let i = e.reply;
	i !== void 0 && ((t !== "say" || e.next !== void 0) && r.push(M("npc-reply", void 0, ...n)), t === "say" && (e.tone === void 0 || e.tone === "no") && r.push(M("npc-tone-list", { list: Xn.join(", ") }, ...n)), typeof i != "string" || i.trim() === "" ? r.push(M("text-required", { field: "reply" }, ...n)) : sr(i) > 140 && r.push(M("npc-line-long", { max: 140 }, ...n)));
}
function Ar(e, t, n, r) {
	let i = e.comeBack;
	i !== void 0 && (gr(hr(t), "comeBack") && !Or(e.requires, 2) && r.push(M("npc-comeback-level", void 0, ...n)), typeof i != "string" || i.trim() === "" ? r.push(M("text-required", { field: "comeBack" }, ...n)) : i.includes("{level}") || r.push(M("npc-comeback-placeholder", void 0, ...n)));
}
function jr(e, t, n, r, i, a) {
	let o = e.stageNext, s = typeof e.quest == "string" ? i.quests?.quests.find((t) => t.id === e.quest) : void 0, c = s === void 0 || s.giver !== i.npc ? void 0 : s.stages?.length ?? 0;
	t === "quest-done" && c !== void 0 && c > 0 && o === void 0 ? a.push(Mr(n, s?.id ?? "", c)) : o !== void 0 && gr(hr(t), "stageNext") && (!Array.isArray(o) || o.length === 0 || o.some((e) => typeof e != "string") ? a.push(M("npc-stage-next-list", void 0, ...n)) : (c === 0 ? a.push(M("npc-stage-next-none", { quest: s?.id ?? "" }, ...n)) : c !== void 0 && o.length !== c && a.push(Mr(n, s?.id ?? "", c)), o.forEach((e, t) => {
		i.nexts.push({
			target: e,
			where: [...n, ["stage-next", t]],
			from: r
		});
	})));
}
function Mr(e, t, n) {
	return M(n === 1 ? "npc-stage-next-one" : "npc-stage-next-many", {
		quest: t,
		count: n
	}, ...e);
}
function Nr(e, t, n, r, i) {
	let a = hr(t);
	if (a !== void 0 && _r(a, n)) {
		for (let n of a.required) if (!Gn[n].valid(e[n]) && (t !== "teach" || n !== "price" || e[n] !== 0)) {
			let a = n === "price" && typeof e[n] == "number" && Number.isInteger(e[n]) && e[n] > 1e6;
			i.push(a ? M("npc-need-price-max", {
				effect: t,
				max: Wn
			}, ...r) : xr[n](t, r));
		}
	}
	for (let { fields: n, effects: a, code: o, values: s } of wr) !(typeof t == "string" && a.includes(t)) && n.some((t) => e[t] !== void 0) && i.push(M(o, s, ...r));
}
function Pr(e, t, n, r) {
	let i = e.tone;
	i !== void 0 && (typeof i != "string" || !Kn.includes(i) ? r.push(M("npc-tone-list", { list: Kn.join(", ") }, ...n)) : (t === "end" && i !== "no" && r.push(M("npc-tone-end", void 0, ...n)), (t === "trade" || t === "merge") && i !== "yes" && r.push(M("npc-tone-trade", void 0, ...n))));
}
function Fr(e) {
	let t = e.requires;
	return Array.isArray(t) && t.some((t) => H(t) && t.type === "quest" && t.quest === e.quest && t.state === "none");
}
function Ir(e, t, n, r) {
	let i = e.openings;
	Array.isArray(i) ? i.forEach((e, i) => {
		let a = [...t, ["opening", i]];
		if (!H(e)) {
			r.push(M("is-not-object", void 0, ...a));
			return;
		}
		U(e, ["node", "requires"], a, r);
		let o = e.node;
		typeof o == "string" ? n.nexts.push({
			target: o,
			where: a,
			from: void 0
		}) : r.push(M("npc-next-id", void 0, ...a)), Dr(e.requires, a, n.quests, r);
	}) : r.push(M("list-required", { field: "openings" }, ...t));
}
function Lr(e, t, n, r, i) {
	let a = e.choices, o = Array.isArray(a) ? a.map((e) => H(e) ? e : {}) : [];
	if (!Array.isArray(a) || o.every(Jn) || o.filter(Yn).length > 4) {
		i.push(M("npc-choices-list", { max: 4 }, ...t));
		return;
	}
	a.forEach((e, a) => {
		if (!H(e)) {
			i.push(M("is-not-object", void 0, ...t, ["choice-entry", a]));
			return;
		}
		let o = e.id, s = [...t, typeof o == "string" ? ["choice", o] : ["choice-entry", a]];
		U(e, [
			"id",
			"text",
			"effect",
			"tone",
			"next",
			"requires",
			"reply",
			...Bn
		], s, i), or(o, s, r.choiceIds, i), ur(e, "text", s, i);
		let c = e.text;
		typeof c == "string" && cr(c) > 48 && i.push(M("npc-answer-long", { max: 48 }, ...s));
		let l = e.effect, u = hr(l);
		if (u === void 0 && i.push(M("npc-effect-list", { list: mr.join(", ") }, ...s)), Pr(e, l, s, i), l === "trade" && (r.hasTrade = !0), l === "merge" && (r.hasMerge = !0), u !== void 0 && l === "house-maker-visit" && (_r(u, r) ? (r.houseVisits += 1, r.houseVisits > 1 && i.push(M("npc-effect-twice", { effect: "house-maker-visit" }, ...s))) : i.push(br("npc-effect-kind", "npc-effect-kinds", u.by, { effect: "house-maker-visit" }, s))), u !== void 0 && typeof l == "string" && dr.includes(l) && (vr(u, r, n) ? r.houseEffects.has(l) ? i.push(M("npc-effect-twice", { effect: l }, ...s)) : r.houseEffects.add(l) : i.push(r.isHouseMaker && l === "house-give-up" ? M("npc-maker-no-give-up", void 0, ...s) : r.isHouseAgent && l !== "house-give-up" ? M("npc-agent-no-effect", { effect: l }, ...s) : br("npc-house-kind", "npc-house-kinds", Cr, {}, s))), u !== void 0 && typeof l == "string" && fr.includes(l) && (_r(u, r) ? r.houseEffects.has(l) ? i.push(M("npc-effect-twice", { effect: l }, ...s)) : r.houseEffects.add(l) : i.push(br("npc-drop-kind", "npc-drop-kinds", u.by, { effect: l }, s))), u !== void 0 && l === "house-move") {
			let t = e.service;
			_r(u, r) ? typeof t == "string" && pr.includes(t) && (r.moves.has(t) ? i.push(M("npc-service-twice", { service: t }, ...s)) : r.moves.add(t)) : i.push(br("npc-effect-kind", "npc-effect-kinds", u.by, { effect: "house-move" }, s));
		}
		Nr(e, l, r, s, i);
		let d = e.text;
		u !== void 0 && l === "house-buy" && (vr(u, r, n) ? (r.houseBuys += 1, r.houseBuys > 1 && i.push(M("npc-effect-twice", { effect: "house-buy" }, ...s))) : i.push(br("npc-buy-kind", "npc-buy-kinds", u.by, {}, s))), typeof d == "string" && d.includes("{price}") && u?.textPrice !== !0 && i.push(M("npc-price-text", Sr, ...s)), u?.first === !0 && u.by.length === 0 && n !== void 0 && i.push(M("npc-first-only", { effect: l }, ...s)), l === "depart" && !Or(e.requires, 8) && i.push(M("npc-depart-level", { level: 8 }, ...s)), typeof e.quest == "string" && (l === "quest-start" || l === "quest-done" && Fr(e)) && r.startedQuests.add(e.quest);
		let f = e.quest;
		if (gr(u, "quest") && typeof f == "string" && r.quests !== void 0) {
			let t = r.quests.quests.find((e) => e.id === f);
			(t === void 0 || t.giver !== r.npc) && i.push(M("npc-quest-giver", void 0, ...s));
			let n = l === "quest-start" ? tn(r.quests, f) : void 0;
			n !== void 0 && !Or(e.requires, n.opensAtLevel) && i.push(M("npc-story-level", {
				quest: f,
				level: String(n.opensAtLevel)
			}, ...s));
		}
		let p = e.next;
		p !== void 0 && (typeof p == "string" ? r.nexts.push({
			target: p,
			where: s,
			from: n
		}) : i.push(M("npc-next-id", void 0, ...s))), jr(e, l, s, n, r, i), Ar(e, l, s, i), kr(e, l, s, i), e.requires !== void 0 && Dr(e.requires, s, r.quests, i);
	});
	let s = a.map((e) => H(e) ? e.effect : void 0);
	s.filter((e) => e === "end").length > 1 && i.push(M("npc-end-twice", void 0, ...t)), s.filter((e) => e === "trade" || e === "merge").length > 1 && i.push(M("npc-trade-merge-twice", void 0, ...t)), s.includes("house-maker-visit") && o.filter((e) => Yn(e) && e.effect !== "house-maker-visit").length > qn && i.push(M("npc-visit-room", { max: qn }, ...t));
	for (let e of Xn) o.filter((t) => Jn(t) && t.tone === e).length > 1 && i.push(M("npc-filler-twice", { tone: e }, ...t));
}
function Rr(e, t, n, r) {
	let i = e.nodes;
	if (!Array.isArray(i)) {
		r.push(M("list-required", { field: "nodes" }, ...t));
		return;
	}
	let a = /* @__PURE__ */ new Set();
	i.forEach((e, i) => {
		if (!H(e)) {
			r.push(M("is-not-object", void 0, ...t, ["node-entry", i]));
			return;
		}
		let o = e.id, s = [...t, typeof o == "string" ? ["node", o] : ["node-entry", i]];
		U(e, [
			"id",
			"line",
			"choices"
		], s, r), or(o, s, a, r), ur(e, "line", s, r), lr(e, s, r), typeof o == "string" && er(o) && Array.isArray(e.choices) && e.choices.length === 0 || Lr(e, s, typeof o == "string" ? o : void 0, n, r);
	});
	for (let { target: e, where: t } of n.nexts) a.has(e) || r.push(M("npc-next-unknown", { target: e }, ...t));
	let o = /* @__PURE__ */ new Set(), s = [void 0];
	n.isHouseAgent && a.has("extend") && (o.add(Zn), s.push(Zn)), a.has("wake") && (o.add(Qn), s.push(Qn));
	for (let e of a) er(e) && (o.add(e), s.push(e));
	for (; s.length > 0;) {
		let e = n.nexts.filter((e) => s.includes(e.from) && a.has(e.target) && !o.has(e.target));
		s = [];
		for (let t of e) o.has(t.target) || (o.add(t.target), s.push(t.target));
	}
	for (let e of a) o.has(e) || r.push(M("npc-node-unreached", void 0, ...t, ["node", e]));
}
function zr(e, t, n, r) {
	let i = e.houseAgent, a = [...t, ["house-agent"]];
	if (!H(i)) {
		r.push(M("not-object", void 0, ...a));
		return;
	}
	U(i, ["rent"], a, r);
	let o = i.rent;
	if (o !== void 0) {
		if (!H(o)) r.push(M("field-object", { field: "rent" }, ...a));
		else {
			let e = [...a, ["house-rent"]];
			U(o, ["gold", "reminderDays"], e, r);
			let t = nr(o.gold, "gold", e);
			t !== null && r.push(t);
			let n = o.reminderDays;
			(typeof n != "number" || !Number.isSafeInteger(n) || n < 1) && r.push(M("whole-one-or-more", { field: "reminderDays" }, ...e));
		}
	}
	n.houseEffects.has("house-give-up") || r.push(M("npc-agent-needs-give-up", void 0, ...a));
}
var Br = [
	"visit",
	"stairs",
	"bed",
	"dropUp",
	"dropDown"
];
function Vr(e, t, n, r) {
	let i = e.houseMaker, a = [...t, ["house-maker"]];
	if (!H(i)) {
		r.push(M("not-object", void 0, ...a));
		return;
	}
	U(i, ["prices"], a, r);
	let o = i.prices;
	if (!H(o)) r.push(M("field-object", { field: "prices" }, ...a));
	else {
		let e = [...a, ["house-prices"]];
		U(o, [
			"floorUp",
			"floorDown",
			...Br
		], e, r);
		for (let t of [
			"floorUp",
			"floorDown",
			...Br
		]) {
			let n = o[t], i = n === void 0 && Br.includes(t) ? null : nr(n, t, e);
			i !== null && r.push(i);
		}
	}
	n.isHouseAgent && r.push(M("npc-agent-and-maker", void 0, ...a));
	for (let e of n.moves) H(o) && o[e] !== void 0 || r.push(M("npc-move-price", { service: e }, ...a));
	for (let e of ["house-floor-up", "house-floor-down"]) n.houseEffects.has(e) || r.push(M("npc-maker-needs-effect", { effect: e }, ...a));
}
function Hr(e, t, n, r) {
	e.houseHandyman !== !0 && r.push(M("npc-handyman-true", void 0, ...t)), (n.isHouseAgent || n.isHouseMaker || n.isHouseGuide) && r.push(M("npc-handyman-exclusive", void 0, ...t)), n.houseVisits === 0 && r.push(M("npc-handyman-needs-visit", void 0, ...t));
}
function Ur(e, t, n) {
	let r = [...t, ["smith"]];
	if (!H(e)) {
		n.push(M("not-object", void 0, ...r));
		return;
	}
	U(e, ["feePercent"], r, n);
	let i = e.feePercent;
	(typeof i != "number" || !Number.isInteger(i) || i < 1 || i > 1e3) && n.push(M("whole-range", {
		field: "feePercent",
		min: 1,
		max: tr
	}, ...r));
}
function Wr(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map(), o = e[t];
	if (!Array.isArray(o) || o.length > Er) return i.push(M("npc-shop-list", {
		field: t,
		max: Er
	}, ...n)), a;
	let s = /* @__PURE__ */ new Set();
	return o.forEach((e, o) => {
		let c = [...n, [t === "sells" ? "shop-sells" : "shop-buys", o]];
		if (!H(e)) {
			i.push(M("is-not-object", void 0, ...c));
			return;
		}
		U(e, t === "buys" ? [
			"item",
			"price",
			"freshOnly"
		] : ["item", "price"], c, i);
		let l = e.item, u = e.price;
		typeof l != "string" || r !== void 0 && !r.items.some((e) => e.id === l) ? i.push(M("item-not-in-file", void 0, ...c)) : l === "gold-coin" ? i.push(M("npc-shop-coin", { item: l }, ...c)) : s.has(l) ? i.push(M("npc-shop-item-twice", { item: l }, ...c)) : (s.add(l), typeof u == "number" && a.set(l, u));
		let d = nr(u, "price", c);
		d !== null && i.push(d);
		let f = e.freshOnly;
		f === void 0 || f === !0 && typeof l == "string" && l.endsWith("-corpse") || i.push(M("npc-shop-fresh", void 0, ...c));
	}), a;
}
function Gr(e, t, n, r) {
	if (!H(e)) {
		r.push(M("not-object", void 0, ...t));
		return;
	}
	U(e, [
		"cap",
		"refillGold",
		"refillEveryMs"
	], t, r);
	let i = (n, i, a) => {
		let o = e[n];
		if (typeof o == "number" && Number.isInteger(o) && o >= i && o <= a) return o;
		r.push(M("whole-range", {
			field: n,
			min: i,
			max: a
		}, ...t));
	}, a = i("cap", 1, 1e5);
	if (a !== void 0) {
		i("refillGold", 1, a);
		for (let [e, i] of n) i > a && r.push(M("npc-purse-cap", { item: e }, ...t));
	} else i("refillGold", 1, 1e5);
	i("refillEveryMs", 50, 864e5);
}
function Kr(e, t, n, r, i) {
	let a = e.shop, o = [...t, ["shop"]];
	if (!H(a)) {
		i.push(M("not-object", void 0, ...o));
		return;
	}
	n.hasTrade || i.push(M("npc-shop-needs-trade", void 0, ...o)), U(a, [
		"sells",
		"buys",
		"purse"
	], o, i);
	let s = Wr(a, "sells", o, r, i), c = Wr(a, "buys", o, r, i);
	a.purse !== void 0 && Gr(a.purse, [...o, ["purse"]], c, i);
	for (let [e, t] of s) {
		let n = c.get(e);
		n !== void 0 && t <= n && i.push(M("npc-shop-margin", { item: e }, ...o));
	}
}
function qr(e, t, n, r) {
	if (!H(e)) {
		r.push(M("npc-look-object", void 0, ...t));
		return;
	}
	let i = [...t, ["look"]];
	U(e, [
		"body",
		"picture",
		"parts",
		"colours"
	], i, r), e.body !== "man" && e.body !== "woman" && r.push(M("npc-look-body", void 0, ...t));
	let a = e.picture;
	a !== void 0 && (typeof a != "string" || a === "") && r.push(M("npc-look-picture", void 0, ...t));
	let o = e.parts;
	if (o !== void 0) {
		if (!Array.isArray(o)) r.push(M("npc-look-parts", void 0, ...t));
		else {
			let e = /* @__PURE__ */ new Set();
			for (let i of o) {
				if (e.has(i)) r.push(M("npc-look-part-twice", { part: String(i) }, ...t));
				else if (typeof i != "string" || !zn.includes(i)) {
					let e = typeof i == "string" && n?.items.some((e) => e.id === i) === !0;
					r.push(M(e ? "npc-look-part-equipment" : "npc-look-part-unknown", { part: String(i) }, ...t));
				}
				e.add(i);
			}
		}
	}
	let s = e.colours;
	if (s !== void 0) {
		if (!H(s)) r.push(M("npc-look-colours-object", void 0, ...t));
		else {
			U(s, Dn, [...i, ["look-colours"]], r);
			for (let [e, n] of Object.entries(s)) !Dn.some((t) => t === e) || Array.isArray(n) && n.length === 4 && n.every((e) => typeof e == "string" && /^[A-Za-z]$/.test(e)) || r.push(M("npc-look-colour", { material: e }, ...t));
		}
	}
}
function Jr(e, t, n) {
	let r = [];
	if (!H(e)) return [M("npcs-file-not-object")];
	U(e, ["format", "npcs"], [["npcs-file"]], r), e.format !== 1 && r.push(M("npcs-format"));
	let i = e.npcs;
	if (!Array.isArray(i)) return r.push(M("npcs-list")), r;
	let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = [], c;
	if (i.forEach((e, i) => {
		if (!H(e)) {
			r.push(M("is-not-object", void 0, ["npc-entry", i]));
			return;
		}
		let l = e.id, u = typeof l == "string" ? ["npc", l] : ["npc-entry", i], d = [u];
		U(e, [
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
			"blackMarket",
			"look"
		], d, r), e.houseGuide !== void 0 && e.houseGuide !== !0 && r.push(M("npc-guide-true", void 0, u)), or(l, d, a, r), ur(e, "name", d, r), ur(e, "line", d, r), lr(e, d, r);
		let f = {
			npc: typeof l == "string" ? l : "",
			quests: t,
			choiceIds: /* @__PURE__ */ new Set(),
			nexts: [],
			hasTrade: !1,
			hasMerge: !1,
			roles: Hn.filter((t) => t === "houseGuide" ? e[t] === !0 : e[t] !== void 0),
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
		if (Lr(e, d, void 0, f, r), e.openings !== void 0 && Ir(e, d, f, r), e.nodes !== void 0) Rr(e, d, f, r);
		else for (let { target: e, where: t } of f.nexts) r.push(M("npc-next-unknown", { target: e }, ...t));
		e.blackMarket !== void 0 && (e.blackMarket === !0 ? f.hasTrade || r.push(M("npc-black-needs-trade", void 0, u)) : r.push(M("true-when-written", { field: "blackMarket" }, u))), e.shop === void 0 ? f.hasTrade && e.blackMarket !== !0 && r.push(M("npc-trade-needs-shop", void 0, u)) : Kr(e, d, f, n, r), e.smith === void 0 ? f.hasMerge && r.push(M("npc-merge-needs-smith", void 0, u)) : (Ur(e.smith, d, r), f.hasMerge || r.push(M("npc-smith-needs-merge", void 0, u))), e.look !== void 0 && qr(e.look, d, n, r), f.isHouseAgent && zr(e, d, f, r), f.isHouseMaker && Vr(e, d, f, r), f.isHandyman && Hr(e, d, f, r), f.houseVisits > 0 && s.push(s.length === 0 ? u : [typeof l == "string" ? "npc-more" : "npc-entry-more", u[1]]), l === "home-maker" && H(e.houseMaker) && H(e.houseMaker.prices) && (c = e.houseMaker.prices.visit), f.isHouseGuide && f.houseBuys !== 1 && r.push(M("npc-guide-needs-buy", void 0, u)), o.set(f.npc, f.startedQuests);
	}), s.length > 0 && c === void 0 && r.push(M("npc-visit-needs-fee", { npc: Vi }, ...s)), t !== void 0) for (let e of t.quests) {
		let t = o.get(e.giver);
		t === void 0 ? r.push(M("npc-giver-unknown", { giver: String(e.giver) }, ["quest", String(e.id)])) : t.has(e.id) || r.push(M("npc-giver-no-start", { giver: String(e.giver) }, ["quest", String(e.id)]));
	}
	return r;
}
// ../../packages/shared/src/boss.ts
function Yr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Xr(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Zr(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(M("key-unknown", { key: i }, ...n));
}
function Qr(e, t, n, r, i, a) {
	let o = e[t];
	(!Xr(o) || o < n || o > r) && a.push(M("whole-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function $r(e, t, n) {
	if (!Yr(e)) {
		n.push(M("object-required", void 0, ...t));
		return;
	}
	Zr(e, [
		"rangeTiles",
		"recoveryMs",
		"attacks"
	], t, n), Qr(e, "rangeTiles", 1, 30, t, n), Qr(e, "recoveryMs", 0, 6e5, t, n);
	let r = e.attacks;
	if (!Array.isArray(r) || r.length !== 1) {
		n.push(M("boss-attacks", { field: "attacks" }, ...t));
		return;
	}
	let i = [...t, ["boss-attack", 0]], a = r[0];
	if (!Yr(a)) {
		n.push(M("object-required", void 0, ...i));
		return;
	}
	Zr(a, [
		"id",
		"shape",
		"length",
		"width",
		"delayMs",
		"damage"
	], i, n);
	let o = a.id;
	typeof o == "string" && /^[a-z0-9-]+$/.test(o) || n.push(M("id-format", void 0, ...i)), a.shape !== "line" && n.push(M("boss-shape", { field: "shape" }, ...i)), Qr(a, "length", 1, 30, i, n);
	let s = a.width;
	(!Xr(s) || s < 1 || s > 15 || s % 2 == 0) && n.push(M("boss-width", { field: "width" }, ...i)), Qr(a, "delayMs", 200, 6e4, i, n), Qr(a, "damage", 1, 1e5, i, n);
}
// ../../packages/shared/src/protocol.ts
var ei = 2147483647, ti = 1e6, ni = 1048574, ri = 1023, ii = [
	"local",
	"global",
	"guild"
], ai = [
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
], oi = 1e3, si = [
	"weapon",
	"food",
	"potion-health",
	"potion-mana",
	"tool",
	"other"
], ci = [
	"shovel",
	"pickaxe",
	"rope",
	"taming"
], li = [
	"helmet",
	"amulet",
	"armour",
	"legs",
	"boots",
	"gloves",
	"ring",
	"shield",
	"backpack"
], ui = [
	"blade",
	"blunt",
	"polearm"
], di = [
	"distance",
	"magic",
	"healing"
], fi = [
	"helmet",
	"armour",
	"legs",
	"boots",
	"shield"
], pi = ["forge", "loom"];
function W(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function G(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function mi(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(M("key-unknown", { key: i }, ...n));
}
function K(e, t, n, r, i, a) {
	let o = e[t];
	(!G(o) || o < n || o > r) && a.push(M("whole-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function hi(e, t) {
	let n = [];
	if (!W(e)) return [M("items-file-not-object")];
	mi(e, ["format", "items"], [["items-file"]], n), e.format !== 1 && n.push(M("items-format"));
	let r = e.items;
	if (!Array.isArray(r)) return n.push(M("items-list")), n;
	let i = /* @__PURE__ */ new Set();
	if (r.forEach((e, a) => {
		if (!W(e)) {
			n.push(M("item-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["item", o] : ["item-entry", a];
		mi(e, /* @__PURE__ */ "id.name.stackLimit.kind.weight.tool.heal.fedMs.fullMs.poisonMs.mana.recipe.station.value.slot.armour.attack.skill.shot.ammoBreakPercent.keepsBackpack.light.visibility.houseBound.base.grade.thing.raises.slots.opens.retired.wears".split("."), [s], n), typeof o != "string" || !/^[a-z0-9-]+$/.test(o) || o.length > 64 ? n.push(M("id-format", void 0, s)) : i.has(o) ? n.push(M("id-repeated", void 0, s)) : i.add(o), (typeof e.name != "string" || e.name === "") && n.push(M("name-required", void 0, s)), K(e, "stackLimit", 1, 999, [s], n), K(e, "weight", 0, 1e5, [s], n);
		let c = e.kind;
		si.some((e) => e === c) || n.push(M("item-one-of", {
			field: "kind",
			list: si.join(", ")
		}, s)), c === "tool" ? ci.some((t) => t === e.tool) || n.push(M("item-tool-needed", { list: ci.join(", ") }, s)) : e.tool !== void 0 && n.push(M("item-only-kind", {
			field: "tool",
			kind: "tool"
		}, s)), (e.heal !== void 0 || c === "potion-health") && K(e, "heal", 1, 1e5, [s], n), e.heal !== void 0 && c !== "food" && c !== "potion-health" && n.push(M("item-heal-kinds", void 0, s));
		for (let [t, r, i, a] of [
			[
				"fedMs",
				6e4,
				6e4,
				36e5
			],
			[
				"fullMs",
				6e4,
				6e4,
				Se * 1e3
			],
			[
				"poisonMs",
				1e3,
				1e3,
				6e5
			]
		]) {
			let o = e[t];
			o !== void 0 && (!G(o) || o < i || o > a || o % r !== 0) ? n.push(M(r === 1e3 ? "ms-whole-seconds" : "ms-whole-minutes", {
				field: t,
				min: i,
				max: a
			}, s)) : o !== void 0 && c !== "food" && n.push(M("item-only-kind", {
				field: t,
				kind: "food"
			}, s));
		}
		(e.mana !== void 0 || c === "potion-mana") && K(e, "mana", 1, 1e5, [s], n), e.mana !== void 0 && c !== "potion-mana" && n.push(M("item-only-kind", {
			field: "mana",
			kind: "potion-mana"
		}, s)), e.value !== void 0 && wi(e, s, n), xi(e, s, n), vi(e, s, n), yi(e, s, n), Si(e, s, t, n), Ci(e, s, n), e.raises !== void 0 && e.raises !== 1 ? n.push(M("item-raises", void 0, s)) : e.raises !== void 0 && e.thing !== void 0 && n.push(M("item-thing-raises", void 0, s)), e.wears !== void 0 && ki(e, r, "item", s, n), e.retired !== void 0 && e.retired !== !0 ? n.push(M("true-when-written", { field: "retired" }, s)) : e.retired === !0 && e.recipe !== void 0 && n.push(M("item-retired-recipe", void 0, s));
	}), t !== void 0) {
		let e = new Map(t.tiles.map((e) => [e.id, e]));
		for (let i of t.tiles) {
			let t = r.find((e) => W(e) && e.id === i.item);
			i.item === void 0 || W(t) && typeof t.thing == "number" && En(e, t.thing, i.id) || n.push(M("tile-item-thing", { id: String(i.id) }, ["tile-type", String(i.id)]));
		}
	}
	return r.forEach((e) => {
		W(e) && (bi(e, r, n), e.recipe === void 0 ? e.station !== void 0 && n.push(M("item-station-recipe", void 0, ["item", String(e.id)])) : _i(e, r, i, n));
	}), gi(r, n), n;
}
function gi(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) W(t) && typeof t.id == "string" && n.set(t.id, t);
	let r = /* @__PURE__ */ new Map();
	for (let e of n.values()) {
		let i = ["item", String(e.id)], a = e.base, o = e.grade;
		if (a === void 0 && o === void 0) continue;
		if (a === void 0 || o === void 0) {
			t.push(M("item-base-grade-together", void 0, i));
			continue;
		}
		if (!G(o) || o < 1 || o > 5) {
			t.push(M("whole-range", {
				field: "grade",
				min: 1,
				max: 5
			}, i));
			continue;
		}
		let s = typeof a == "string" ? n.get(a) : void 0;
		if (s === void 0) {
			t.push(M("item-field-in-file", { field: "base" }, i));
			continue;
		}
		if (s.base !== void 0 || s.grade !== void 0) {
			t.push(M("item-base-ungraded", void 0, i));
			continue;
		}
		(e.slot === void 0 || e.slot !== s.slot) && t.push(M("item-grade-slot", void 0, i)), e.stackLimit !== 1 && t.push(M("item-grade-stack", void 0, i)), e.visibility !== void 0 && s.visibility !== void 0 && e.visibility !== s.visibility && t.push(M("item-grade-visibility", void 0, i)), (e.tool !== void 0 || e.heal !== void 0 || e.houseBound !== void 0 || e.keepsBackpack !== void 0) && t.push(M("item-grade-fields", void 0, i)), e.retired === !0 != (s.retired === !0) && t.push(M("item-grade-retired", { base: String(a) }, i));
		let c = `${String(a)}#${o}`;
		r.has(c) ? t.push(M("item-grade-twice", {
			grade: o,
			base: String(a)
		}, i)) : r.set(c, e);
	}
	for (let [e, i] of r) {
		let a = ["item", String(i.id)], o = Number(e.slice(e.lastIndexOf("#") + 1)), s = String(i.base), c = o === 1 ? n.get(s) : r.get(`${s}#${o - 1}`);
		if (c === void 0) {
			t.push(M("item-grade-gap", {
				below: o - 1,
				base: s
			}, a));
			continue;
		}
		let l = i.armour, u = c.armour, d = typeof u == "number" ? u : 0;
		(!G(l) || l <= d) && t.push(M("item-grade-armour", void 0, a));
		let f = i.value, p = c.value;
		(!G(f) || typeof p == "number" && f < 2 * p) && t.push(M("item-grade-value", void 0, a));
	}
}
function _i(e, t, n, r) {
	let i = e.id, a = typeof i == "string" ? ["item", i] : ["item-unnamed"], o = e.recipe;
	if (e.kind !== "potion-health" && e.kind !== "potion-mana" && e.kind !== "weapon" && e.slot === void 0 && r.push(M("item-recipe-kind", void 0, a)), e.station !== void 0 && !pi.some((t) => t === e.station) && r.push(M("item-one-of", {
		field: "station",
		list: pi.join(", ")
	}, a)), !Array.isArray(o) || o.length < 1 || o.length > 4) {
		r.push(M("item-recipe-list", void 0, a));
		return;
	}
	let s = /* @__PURE__ */ new Set();
	o.forEach((e, o) => {
		let c = [a, ["item-recipe-input", o]];
		if (!W(e)) {
			r.push(M("is-not-object", void 0, ...c));
			return;
		}
		mi(e, ["item", "count"], c, r);
		let l = e.item;
		typeof l != "string" || !n.has(l) ? r.push(M("item-field-in-file", { field: "item" }, ...c)) : l === i ? r.push(M("item-recipe-self", void 0, ...c)) : t.some((e) => W(e) && e.id === l && e.slots !== void 0) ? r.push(M("item-recipe-container", { item: l }, ...c)) : s.has(l) ? r.push(M("item-recipe-twice", { item: l }, ...c)) : s.add(l), K(e, "count", 1, 20, c, r);
	});
}
function vi(e, t, n) {
	let r = e.attack, i = e.skill;
	(r !== void 0 || i !== void 0) && (e.kind === "weapon" ? ((r === void 0 || i === void 0) && n.push(M("item-attack-skill-together", void 0, t)), r !== void 0 && (!W(r) || Object.keys(r).length !== 2 || !G(r.min) || !G(r.max) || r.min < 1 || r.max > 20 || r.min > r.max) && n.push(M("item-attack-shape", void 0, t)), i !== void 0 && !ui.some((e) => e === i) && n.push(M("item-weapon-skill", void 0, t)), e.stackLimit !== 1 && n.push(M("item-weapon-stack", void 0, t)), (e.base !== void 0 || e.grade !== void 0) && n.push(M("item-weapon-graded", void 0, t)), li.some((t) => t === e.slot) && n.push(M("item-weapon-slot", void 0, t))) : (r !== void 0 && n.push(M("item-only-kind", {
		field: "attack",
		kind: "weapon"
	}, t)), i !== void 0 && n.push(M("item-only-kind", {
		field: "skill",
		kind: "weapon"
	}, t))));
}
function yi(e, t, n) {
	let r = e.ammoBreakPercent;
	r !== void 0 && ((!G(r) || r < 0 || r > 100) && n.push(M("whole-range", {
		field: "ammoBreakPercent",
		min: 0,
		max: 100
	}, t)), e.kind !== "other" && n.push(M("item-only-kind", {
		field: "ammoBreakPercent",
		kind: "other"
	}, t)));
	let i = e.shot;
	if (i === void 0) return;
	if (!W(i)) {
		n.push(M("item-shot-object", void 0, t));
		return;
	}
	let a = [t, ["item-shot"]];
	mi(i, [
		"range",
		"min",
		"max",
		"intervalMs",
		"skill",
		"ammo",
		"mana",
		"target"
	], a, n);
	let o = i.target, s = o === "self";
	o !== void 0 && !s && n.push(M("item-shot-target", void 0, ...a)), (e.attack !== void 0 || e.skill !== void 0) && n.push(M("item-shot-with-attack", void 0, t)), e.kind !== (s ? "other" : "weapon") && n.push(M("item-shot-kind", void 0, t)), s || (e.stackLimit !== 1 && n.push(M("item-shot-stack", void 0, t)), li.some((t) => t === e.slot) && n.push(M("item-shot-slot", void 0, t))), K(i, "range", s ? 0 : 3, s ? 0 : 8, a, n), K(i, "min", 1, 1e5, a, n), K(i, "max", 1, 1e5, a, n), G(i.min) && G(i.max) && i.min > i.max && n.push(M("item-shot-min-max", void 0, ...a)), K(i, "intervalMs", 50, 6e5, a, n);
	let c = i.skill;
	di.some((e) => e === c) || n.push(M("item-one-of", {
		field: "skill",
		list: di.join(", ")
	}, ...a)), i.mana === void 0 ? (c === "magic" || c === "healing") && n.push(M("item-shot-mana", void 0, ...a)) : K(i, "mana", 1, 1e5, a, n), s && (c !== "healing" || i.ammo !== void 0 || i.min !== i.max) && n.push(M("item-shot-self", void 0, ...a)), !s && c === "healing" && n.push(M("item-shot-healing", void 0, ...a));
}
function bi(e, t, n) {
	let r = e.shot, i = W(r) ? r.ammo : void 0;
	if (i === void 0) return;
	let a = [["item", String(e.id)], ["item-shot"]], o = typeof i == "string" ? t.find((e) => W(e) && e.id === i) : void 0;
	W(o) ? o === e ? n.push(M("item-ammo-self", void 0, ...a)) : o.kind !== "other" && n.push(M("item-ammo-kind", void 0, ...a)) : n.push(M("item-field-in-file", { field: "ammo" }, ...a));
}
function xi(e, t, n) {
	let r = e.slot;
	r !== void 0 && (li.some((e) => e === r) || n.push(M("item-one-of", {
		field: "slot",
		list: li.join(", ")
	}, t)), e.stackLimit !== 1 && n.push(M("item-slot-stack", void 0, t)));
	let i = e.armour;
	i !== void 0 && (r === void 0 && n.push(M("item-armour-slot", void 0, t)), (!G(i) || i < 0) && n.push(M("whole-zero-or-more", { field: "armour" }, t)));
	let a = e.houseBound;
	a !== void 0 && (a !== !0 && n.push(M("true-when-written", { field: "houseBound" }, t)), (e.stackLimit !== 1 || r !== void 0 || e.heal !== void 0 || e.tool !== void 0) && n.push(M("item-house-bound", void 0, t)));
	let o = e.light;
	o !== void 0 && (o !== !0 || r === void 0) && n.push(M("item-light", void 0, t));
	let s = e.visibility;
	s !== void 0 && !fi.some((e) => e === r) && n.push(M("item-visibility-slot", void 0, t)), s !== void 0 && K(e, "visibility", 1, 100, [t], n);
	let c = e.keepsBackpack;
	c !== void 0 && (r === "amulet" ? c !== !0 && n.push(M("true-when-written", { field: "keepsBackpack" }, t)) : n.push(M("item-keeps-slot", void 0, t)));
	let l = e.opens;
	l === void 0 || typeof l == "string" && /^[a-z0-9-]+$/.test(l) || n.push(M("item-opens", void 0, t));
}
function Si(e, t, n, r) {
	let i = e.thing;
	if (i === void 0) return;
	if (!G(i) || i < 1) {
		r.push(M("item-thing-id", void 0, t));
		return;
	}
	e.value !== void 0 && e.value !== 0 && r.push(M("item-thing-value", void 0, t));
	let a = n?.tiles.find((e) => e.id === i);
	n !== void 0 && (a === void 0 || a.layer !== 1 || a.item !== void 0 && a.item !== e.id) && r.push(M("item-thing-tile", void 0, t));
}
function Ci(e, t, n) {
	if (e.slots === void 0) return;
	let r = e.id;
	r !== "backpack" && r !== "parcel" && r !== "chest" && !(typeof r == "string" && r.endsWith("-corpse")) ? n.push(M("item-slots-kind", void 0, t)) : K(e, "slots", r === "chest" ? 5 + A.length : 1, 50, [t], n);
}
function wi(e, t, n) {
	let r = e.value;
	(!G(r) || r < 0) && n.push(M("whole-zero-or-more", { field: "value" }, t));
}
function Ti(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = [n, ["monster-loot-line", i]];
		if (!W(e)) {
			r.push(M("is-not-object", void 0, ...a));
			return;
		}
		mi(e, [
			"item",
			"chance",
			"count",
			"countMax"
		], a, r);
		let o = e.item;
		if (typeof o != "string" || o === "" ? r.push(M("string-required", { field: "item" }, ...a)) : t !== void 0 && !t.items.some((e) => e.id === o) && r.push(M("monster-item-unknown", { item: o }, ...a)), K(e, "chance", 1, 100, a, r), K(e, "count", 1, 999, a, r), e.countMax !== void 0) {
			let t = e.count;
			K(e, "countMax", G(t) && t >= 1 ? t : 1, 999, a, r);
		}
	}) : r.push(M("list-required", { field: "loot" }, n));
}
function Ei(e) {
	let t = e.loot, n = [];
	if (Array.isArray(t)) for (let e of t) W(e) && typeof e.item == "string" && n.push(e.item);
	return n;
}
function Di(e, t, n, r, i) {
	let a = e.rare;
	if (!W(a)) {
		i.push(M("monster-rare-object", { field: "rare" }, r));
		return;
	}
	let o = [r, ["monster-rare"]];
	mi(a, ["item"], o, i);
	let s = a.item;
	if (typeof s != "string" || s === "") i.push(M("string-required", { field: "item" }, ...o));
	else {
		n !== void 0 && !n.items.some((e) => e.id === s) && i.push(M("monster-item-unknown", { item: s }, ...o)), Ei(e).includes(s) || i.push(M("monster-rare-not-loot", { item: s }, ...o));
		for (let n of t) W(n) && n !== e && Ei(n).includes(s) && i.push(M("monster-rare-other-loot", {
			item: s,
			monster: String(n.id)
		}, ...o));
	}
	let c = e.respawnMs, l = e.respawnMaxMs;
	(!G(c) || !G(l) || l <= c) && i.push(M("monster-rare-respawn", void 0, r));
}
function Oi(e, t) {
	let n = [];
	if (!W(e)) return [M("monsters-file-not-object")];
	mi(e, ["format", "monsters"], [["monsters-file"]], n), e.format !== 1 && n.push(M("monsters-format"));
	let r = e.monsters;
	if (!Array.isArray(r)) return n.push(M("monsters-list")), n;
	let i = /* @__PURE__ */ new Set();
	return r.forEach((e, a) => {
		if (!W(e)) {
			n.push(M("monster-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["monster", o] : ["monster-entry", a];
		"speedTilesPerSecond" in e && n.push(M("monster-speed-old", void 0, s)), mi(Object.fromEntries(Object.entries(e).filter(([e]) => e !== "speedTilesPerSecond")), /* @__PURE__ */ "id.name.health.speed.body.damage.attackIntervalMs.passive.flees.leashTiles.respawnMs.respawnMaxMs.experience.loot.rare.boss.hide.nameColour.critChance.noticeTiles.single.poison.homeWait.pushesParcels.switchesTarget.still.slots.wears".split("."), [s], n), typeof o != "string" || !/^[a-z0-9-]+$/.test(o) ? n.push(M("id-format", void 0, s)) : i.has(o) ? n.push(M("id-repeated", void 0, s)) : i.add(o), (typeof e.name != "string" || e.name === "") && n.push(M("name-required", void 0, s)), K(e, "health", 1, 1e5, [s], n), K(e, "speed", 1, oi, [s], n);
		let c = e.body;
		(!G(c) || c < 2 || c > 256 || c % 2 != 0) && n.push(M("monster-body", {
			field: "body",
			min: 2,
			max: 256
		}, s));
		let l = e.damage;
		if (!W(l)) n.push(M("monster-damage-object", { field: "damage" }, s));
		else {
			let e = [s, ["monster-damage"]];
			mi(l, ["min", "max"], e, n), K(l, "min", 0, 1e5, e, n), K(l, "max", 0, 1e5, e, n), G(l.min) && G(l.max) && l.min > l.max && n.push(M("monster-damage-order", void 0, s));
		}
		if (K(e, "attackIntervalMs", 50, 6e5, [s], n), e.passive !== void 0 && e.passive !== !0 && n.push(M("true-when-written", { field: "passive" }, s)), e.flees !== void 0 && e.flees !== "always" && e.flees !== "hurt" && n.push(M("monster-flees", { field: "flees" }, s)), K(e, "leashTiles", 1, 100, [s], n), K(e, "respawnMs", 0, 864e5, [s], n), e.respawnMaxMs !== void 0) {
			let t = e.respawnMs;
			K(e, "respawnMaxMs", G(t) && t >= 0 ? t : 0, 864e5, [s], n);
		}
		if (K(e, "experience", 0, 1e6, [s], n), e.critChance !== void 0 && K(e, "critChance", 0, 100, [s], n), e.single !== void 0 && e.single !== !0 && n.push(M("true-when-written", { field: "single" }, s)), e.switchesTarget !== void 0 && e.switchesTarget !== !0 && n.push(M("true-when-written", { field: "switchesTarget" }, s)), e.still !== void 0 && e.still !== !0 && n.push(M("true-when-written", { field: "still" }, s)), e.slots !== void 0 && (e.slots === 0 ? (Array.isArray(e.loot) && e.loot.length > 0 || e.rare !== void 0) && n.push(M("monster-slots-no-drop", void 0, s)) : n.push(M("monster-slots-zero", { field: "slots" }, s))), e.pushesParcels !== void 0 && typeof e.pushesParcels != "boolean" && n.push(M("monster-pushes-parcels", { field: "pushesParcels" }, s)), e.homeWait !== void 0) {
			if (e.homeWait !== !0) n.push(M("true-when-written", { field: "homeWait" }, s));
			else for (let t of [
				"rare",
				"boss",
				"single",
				"respawnMaxMs",
				"still"
			]) e[t] !== void 0 && n.push(M("monster-home-wait-with", {
				field: "homeWait",
				other: t
			}, s));
		}
		if (e.noticeTiles !== void 0 && K(e, "noticeTiles", 1, 7, [s], n), e.poison !== void 0) {
			let t = e.poison;
			if (!W(t)) n.push(M("monster-poison-object", { field: "poison" }, s));
			else {
				let e = [s, ["monster-poison"]];
				mi(t, ["ms", "chance"], e, n);
				let r = t.ms;
				(!G(r) || r < 1e3 || r > 6e5 || r % 1e3 != 0) && n.push(M("ms-whole-seconds", {
					field: "ms",
					min: 1e3,
					max: 6e5
				}, ...e));
			}
		}
		e.loot !== void 0 && Ti(e.loot, t, s, n), e.rare !== void 0 && Di(e, r, t, s, n), t !== void 0 && Ai(e, t, s, n), e.hide !== void 0 && ji(e.hide, t, [s, ["monster-hide"]], n), e.nameColour !== void 0 && e.nameColour !== "red" && e.nameColour !== "gold" && e.nameColour !== "amber" && n.push(M("monster-name-colour", { field: "nameColour" }, s)), e.wears !== void 0 && ki(e, r, "monster", s, n), e.boss !== void 0 && $r(e.boss, [s, ["monster-boss"]], n);
	}), n;
}
function ki(e, t, n, r, i) {
	let a = e.wears;
	if (typeof a != "string" || a === "") {
		i.push(M("string-required", { field: "wears" }, r));
		return;
	}
	if (a === e.id) {
		i.push(M(`${n}-wears-self`, { field: "wears" }, r));
		return;
	}
	let o = t.find((e) => W(e) && e.id === a);
	W(o) ? o.wears !== void 0 && i.push(M(`${n}-wears-chain`, {
		field: "wears",
		[n]: a
	}, r)) : i.push(M(`${n}-wears-unknown`, {
		field: "wears",
		[n]: a
	}, r));
}
function Ai(e, t, n, r) {
	let i = e.loot;
	if (!Array.isArray(i) || e.slots === 0) return;
	let a = (t.items.find((t) => t.id === `${String(e.id)}-corpse`) ?? t.items.find((e) => e.id === "chest"))?.slots;
	a !== void 0 && i.length > a && r.push(M("monster-loot-fit", {
		count: i.length,
		size: a
	}, n));
}
function ji(e, t, n, r) {
	if (!W(e)) {
		r.push(M("monster-hide-object", void 0, ...n));
		return;
	}
	mi(e, ["item", "count"], n, r);
	let i = e.item;
	(typeof i != "string" || t !== void 0 && !t.items.some((e) => e.id === i)) && r.push(M("monster-hide-item", { field: "item" }, ...n)), K(e, "count", 1, 3, n, r);
}
// ../../packages/shared/src/stall.ts
var Mi = 36e5, Ni = 1e5, Pi = 168 * Mi, Fi = 1e5, Ii = 36e5;
function Li(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ri(e, t, n = 2 ** 53 - 1) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= n;
}
var zi = (e, t) => Object.keys(e).every((e) => t.includes(e));
function Bi(e, t, n) {
	if (!Li(e)) return ["The stalls file is not an object."];
	if (e.format !== 1) return ["The stalls file must have \"format\": 1."];
	let r = e.standIns;
	if (!Array.isArray(r)) return ["The stalls file needs a \"standIns\" list."];
	let i = [], a = e.leaseMs;
	a !== void 0 && !(Ri(a, Ii, 6048e5) && a % Ii === 0) && i.push(`The stalls file: "leaseMs" must be a whole number of hours, 1 to ${Pi / Ii}.`);
	let o = e.buyerDayGold;
	o !== void 0 && !Ri(o, 1, 1e5) && i.push(`The stalls file: "buyerDayGold" must be whole, 1 to ${Fi}.`);
	let s = [];
	return r.forEach((e, r) => {
		let a = `Stand-in ${r}`;
		if (!Li(e) || !zi(e, [
			"x",
			"y",
			"level",
			"owner",
			"lines"
		])) {
			i.push(`${a} is not an object of x, y, level, owner and lines.`);
			return;
		}
		let { x: o, y: c, level: l, owner: u, lines: d } = e;
		if (!Ri(o, 0) || !Ri(c, 0) || !Ri(l, 0)) {
			i.push(`${a}: the stand must be made of whole numbers.`);
			return;
		}
		if (typeof u != "string" || ge(u) !== u) {
			i.push(`${a}: the owner must be a character name.`);
			return;
		}
		if (!Array.isArray(d) || d.length < 1 || d.length > 8) {
			i.push(`${a}: "lines" must be a list of 1 to 8.`);
			return;
		}
		let f = !0;
		d.forEach((e, n) => {
			let r = `${a} line ${n}`;
			if (!Li(e) || !zi(e, [
				"item",
				"count",
				"price"
			]) || typeof e.item != "string" || typeof e.count != "number") {
				i.push(`${r} must be an item, a count and a price.`), f = !1;
				return;
			}
			let o = xe(t, e.item);
			ue([{
				kind: e.item,
				count: e.count
			}], t).length > 0 || e.item === "gold-coin" ? (i.push(`${r}: "${e.item}" must be a known item that may be set out, in a count of 1 up to its stack limit.`), f = !1) : Ri(e.price, o?.value ?? 1, 1e5) || (i.push(`${r}: the price must be whole, from the item's value (${o?.value ?? 1}) to ${Ni}.`), f = !1);
		}), f && (n !== void 0 && et(n, l, o, c) !== 11 && i.push(`${a} at (${o}, ${c}) on level ${l} is not a stall stand.`), s.some((e) => e.x === o && e.y === c && e.level === l) ? i.push(`${a} is on the stand (${o}, ${c}) on level ${l}, which another holds.`) : s.some((e) => e.owner === u) && i.push(`${a} is the second of ${u}.`), s.push({
			x: o,
			y: c,
			level: l,
			owner: u
		}));
	}), i;
}
// ../../packages/shared/src/house-agent.ts
var Vi = "home-maker";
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
// ../../packages/shared/src/sneak.ts
var Hi = [
	"format",
	"growth",
	"maxLevel",
	"startPercent",
	"percentPerLevel",
	"speedPercent",
	"darkPercent",
	"litPercent",
	"bareVisibility"
], Ui = [
	"base",
	"num",
	"den",
	"start"
], Wi = 100, Gi = 76, Ki = 114;
function qi(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function q(e, t, n) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= n;
}
function Ji(e) {
	let t = [];
	if (!qi(e)) return ["The sneaking file must be an object."];
	for (let n of Object.keys(e)) Hi.includes(n) || t.push(`The sneaking file has an unknown key "${n}".`);
	e.format !== 1 && t.push("The sneaking file must have \"format\": 1."), q(e.maxLevel, 1, Wi) || t.push(`The sneaking file needs a "maxLevel" that is a whole number from 1 to ${Wi}.`), q(e.startPercent, 0, 100) || t.push("The sneaking file needs a \"startPercent\" that is a whole number from 0 to 100."), q(e.percentPerLevel, 0, 100) || t.push("The sneaking file needs a \"percentPerLevel\" that is a whole number from 0 to 100."), q(e.speedPercent, 1, 100) || t.push("The sneaking file needs a \"speedPercent\" that is a whole number from 1 to 100."), q(e.darkPercent, 1, Ki) || t.push(`The sneaking file needs a "darkPercent" that is a whole number from 1 to ${Ki}, so that a kind of 7 tiles never notices from beyond the sight box.`), q(e.litPercent, 1, Ki) || t.push(`The sneaking file needs a "litPercent" that is a whole number from 1 to ${Ki}, so that a kind of 7 tiles never notices from beyond the sight box.`), q(e.bareVisibility, 1, 100) || t.push("The sneaking file needs a \"bareVisibility\" that is a whole number from 1 to 100."), q(e.maxLevel, 1, Wi) && q(e.startPercent, 0, 100) && q(e.percentPerLevel, 0, 100) && e.startPercent + e.percentPerLevel * e.maxLevel > Gi && t.push(`The sneaking "startPercent" plus "percentPerLevel" times "maxLevel" must stay at ${Gi} or less, so the quietest outfit never takes more than 100 percent.`);
	let n = e.growth;
	if (!qi(n)) return t.push("The sneaking file needs a \"growth\" object."), t;
	for (let e of Object.keys(n)) Ui.includes(e) || t.push(`The growth has an unknown key "${e}".`);
	for (let e of Ui) e === "start" ? n.start !== 0 && t.push("The growth \"start\" must be 0: sneaking starts at level 0.") : q(n[e], 1, 1e6) || t.push(`The growth "${e}" must be a whole number from 1 to 1000000.`);
	return q(n.num, 1, 1e6) && q(n.den, 1, 1e6) && n.num < n.den && t.push("The growth \"num\" must not be below \"den\", the cost of a level must not fall."), t;
}
// ../../packages/shared/src/taming.ts
function Yi(e, t) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= 100;
}
function Xi(e, t, n) {
	let r = [];
	n.has(e.item) || r.push(`The taming item "${e.item}" is not an item.`), Yi(e.chance, 1) || r.push("taming: \"chance\" must be a whole number from 1 to 100."), Yi(e.usedUpChance, 0) || r.push("taming: \"usedUpChance\" must be a whole number from 0 to 100.");
	for (let [n, i] of Object.entries(e.kinds)) {
		let e = `taming kind "${n}"`;
		t.has(n) || r.push(`${e}: no monster has this id.`), i.bonus.type !== "experience" && i.bonus.type !== "regen" && r.push(`${e}: the bonus type must be "experience" or "regen".`), Yi(i.bonus.amount, 1) || r.push(`${e}: the bonus "amount" must be a whole number from 1 to 100.`);
	}
	return r;
}
A.indexOf("amulet"), te(12e4, 20);
// ../../packages/shared/src/professions.ts
var Zi = [
	"warrior",
	"rogue",
	"mage",
	"villager"
];
function Qi(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function $i(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function ea(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(M("key-unknown", { key: i }, ...n));
}
function ta(e, t, n, r, i, a) {
	let o = e[t];
	(!$i(o) || o < n || o > r) && a.push(M("profession-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function na(e, t, n, r) {
	let i = e[t];
	if (!Qi(i)) {
		r.push(M("profession-gain-object", { field: t }, ...n));
		return;
	}
	let a = [...n, ["profession-group", t]];
	ea(i, ["base", "perLevel"], a, r), ta(i, "base", 1, 1e5, a, r), ta(i, "perLevel", 0, 1e4, a, r);
}
function ra() {
	return {
		list: we.slice(0, -1).join(", "),
		last: we[we.length - 1]
	};
}
function ia(e, t) {
	if (!Qi(e)) t.push(M("profession-file-skills-object", ra()));
	else {
		ea(e, we, [["professions-file"], ["professions-section", "skills"]], t);
		for (let n of we) {
			let r = e[n], i = [["skill-constant", n]];
			Qi(r) ? (ea(r, ["first", "start"], i, t), ta(r, "first", 1, 1e4, i, t), ta(r, "start", 0, 99, i, t)) : t.push(M("profession-constant-object", void 0, ...i));
		}
	}
}
function aa(e, t, n) {
	let r = e.classSkills;
	if (!Array.isArray(r) || r.length !== 2) n.push(M("profession-class-skills-list", { field: "classSkills" }, ...t));
	else {
		for (let e of r) we.some((t) => t === e) || n.push(M("profession-class-skill-unknown", {
			field: "classSkills",
			name: String(e)
		}, ...t));
		r[0] === r[1] && n.push(M("profession-class-skills-same", { field: "classSkills" }, ...t));
	}
}
function oa(e, t, n, r, i) {
	let a = e[t], o = [...r, ["skill", t]];
	if (!Qi(a)) {
		i.push(M("profession-skill-object", void 0, ...o));
		return;
	}
	ea(a, ["percent", "cap"], o, i), ta(a, "percent", 0, 1e3, o, i);
	let { cap: s } = a;
	s !== void 0 && (!$i(s) || s > 100 || $i(n) && s <= n) && i.push(M("profession-cap", {
		field: "cap",
		max: 100
	}, ...o));
}
function sa(e) {
	let t = [];
	if (!Qi(e)) return [M("profession-file-not-object")];
	ea(e, [
		"format",
		"skills",
		"professions"
	], [["professions-file"]], t), e.format !== 1 && t.push(M("profession-format"));
	let n = e.skills;
	ia(n, t);
	let r = e.professions;
	if (!Array.isArray(r)) return t.push(M("profession-list")), t;
	let i = /* @__PURE__ */ new Set();
	r.forEach((e, r) => {
		if (!Qi(e)) {
			t.push(M("profession-entry-not-object", { index: r }));
			return;
		}
		let a = e.id, o = [typeof a == "string" ? ["profession", a] : ["profession-entry", r]];
		ea(e, [
			"id",
			"health",
			"mana",
			"capacity",
			"classSkills",
			"skills",
			"critChance"
		], o, t), typeof a != "string" || !/^[a-z0-9-]+$/.test(a) ? t.push(M("id-format", void 0, ...o)) : i.has(a) ? t.push(M("id-repeated", void 0, ...o)) : i.add(a), na(e, "health", o, t), na(e, "mana", o, t), na(e, "capacity", o, t), e.critChance !== void 0 && ta(e, "critChance", 0, 100, o, t), aa(e, o, t);
		let s = e.skills;
		if (!Qi(s)) t.push(M("profession-skills-object", {
			field: "skills",
			...ra()
		}, ...o));
		else {
			ea(s, we, [...o, ["profession-group", "skills"]], t);
			for (let e of we) {
				let r = Qi(n) ? n[e] : void 0;
				oa(s, e, Qi(r) ? r.start : void 0, o, t);
			}
		}
	});
	for (let e of Zi) i.has(e) || t.push(M("profession-required", { id: e }));
	return t;
}
// ../../packages/shared/src/subclasses.ts
var ca = 1e4;
[...[
	["meleePercent", 1e3],
	["hurtMeleePercent", 1e3],
	["shotPercent", 1e3],
	["surprisePercent", 1e3],
	["mendPercent", 1e3],
	["companionPercent", 1e3],
	["ammoBreakPercent", 100],
	["regenPercent", 100],
	["sneakSpeedPercent", 100],
	["splashPercent", 100],
	["healthPercent", 100],
	["armour", 10],
	["shotRange", 10],
	["mendReachTiles", 10],
	["critPoints", 100],
	["speedPoints", 100]
].map(([e]) => e)];
// ../../packages/shared/src/house-rent.ts
var la = "house-lost-note";
// ../../packages/shared/src/item-uses.ts
function ua(e) {
	switch (e.type) {
		case "worn": return e.items;
		case "carries":
		case "packed": return [e.item];
		case "any": return e.of.flatMap(ua);
		default: return [];
	}
}
function da(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = (e, r, i, a) => {
		let o = `${e}/${r}/${i}`;
		i !== void 0 && !n.has(o) && (n.add(o), t.push({
			item: i,
			place: {
				kind: e,
				of: r
			},
			source: a
		}));
	};
	for (let { id: t, recipe: n, base: i, shot: a, wears: o } of e.items.items) n?.forEach((e) => r("ingredient", t, e.item, !0)), r("base", t, i, !1), r("ammo", t, a?.ammo, !1), r("wears", t, o, !1);
	for (let { id: t, loot: n, rare: i, hide: a } of e.monsters?.monsters ?? []) n?.forEach((e) => r("loot", t, e.item, !0)), r("rare", t, i?.item, !0), r("hide", t, a?.item, !0);
	for (let { id: t, shop: n } of e.npcs?.npcs ?? []) n?.sells.forEach((e) => r("sells", t, e.item, !0)), n?.buys.forEach((e) => r("buys", t, e.item, !1));
	for (let { id: t, want: n, stages: i, reward: a } of e.quests?.quests ?? []) r("quest-want", t, n.item, !0), i?.forEach((e) => r("quest-want", t, e.want.item, !0)), a.items.forEach((e) => r("quest-reward", t, e.item, !0));
	for (let { id: t, item: n, reward: i, retired: a } of e.daily?.tasks ?? []) r("daily-want", t, n, a !== !0), i.items?.forEach((e) => r("daily-reward", t, e.item, a !== !0));
	for (let { x: t, y: n, level: i, loot: a } of e.map?.markers.things ?? []) a?.forEach((e) => r("chest", `${t}, ${n}, ${i}`, e.item, !0));
	for (let { id: t, herb: n, node: i, item: a, pushTool: o } of e.tiles?.tiles ?? []) r("herb", String(t), n, !0), r("node", String(t), i?.item, !0), r("tile-thing", String(t), a, !0), r("push-tool", String(t), o, !0);
	for (let { owner: t, lines: n } of e.stalls?.standIns ?? []) n.forEach((e) => r("stall", t, e.item, !0));
	if (e.offline !== void 0) {
		let { hunting: t, gathering: n } = e.offline.activities;
		t.itemsPerHour.forEach((e) => r("offline", "hunting", e.item, !0)), n.itemsPerHour.forEach((e) => r("offline", "gathering", e.item, !0));
	}
	r("taming", "", e.taming?.item, !0);
	let i = e.tutorial;
	for (let { id: e, done: t, hints: n } of i?.steps ?? []) ua(t).forEach((t) => r("tutorial", e, t, !0)), n?.forEach((t) => r("tutorial", e, t.item, !0));
	for (let { step: e, item: t } of [
		...i?.laid ?? [],
		...i?.restock ?? [],
		...i?.regive ?? []
	]) r("tutorial", e, t, !0);
	for (let { steps: e, forget: t } of i?.wake ?? []) t?.forEach((t) => r("tutorial", e.join(", "), t, !0));
	return t;
}
var fa = [
	mn,
	ne,
	re,
	ye,
	_e,
	la,
	"apple",
	"old-pitchfork",
	"torch",
	"cheese",
	"small-health-potion",
	"chipped-knife",
	"linen-trousers",
	"linen-shirt",
	"leather-boots",
	"mums-meal",
	"bread",
	"plank-shield-1",
	"plank-shield-3",
	"old-ledger",
	"health-potion",
	"leather-cap-2",
	"padded-vest-2",
	"padded-vest-3",
	"linen-trousers-3",
	"bed",
	"stash",
	"barrel",
	"chair",
	"crate",
	"hood",
	"stool"
];
function pa(e) {
	return fa.includes(e) || e.endsWith("-corpse");
}
function ma(e, t, n) {
	let r = bn(e, t, n);
	return t.npcs.flatMap(({ id: e, shop: t }) => (t?.buys ?? []).flatMap(({ item: t, price: n }) => {
		let i = r.get(t);
		return i !== void 0 && n >= i.cost ? [{
			item: t,
			...i,
			buyer: e,
			price: n
		}] : [];
	}));
}
function ha(e) {
	let t = e.items.items, n = [], r = new Set(t.filter((e) => e.retired === !0).map((e) => e.id));
	for (let { item: t, place: i, source: a } of da(e)) a && r.has(t) && n.push(M(`item-retired-${i.kind}`, i.of === "" ? void 0 : { of: i.of }, ["item", t]));
	for (let e of r) pa(e) && n.push(M("item-retired-code", void 0, ["item", e]));
	for (let { item: t, cost: r, sellers: i, buyer: a, price: o } of e.npcs === void 0 ? [] : ma(e.items, e.npcs, e.stalls)) n.push(M("item-money-loop", {
		cost: r,
		sellers: i.join(", "),
		buyer: a,
		price: o
	}, ["item", t]));
	return n;
}
// ../../packages/shared/src/daily.ts
var ga = /^[a-z0-9-]+$/;
function _a(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function va(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function ya(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function ba(e, t, n, r, i, a) {
	let o = e[t];
	(!va(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function xa(e, t, n, r) {
	ya(e, ["items", "xpPercent"], `${t} reward`, r), e.xpPercent !== void 0 && ba(e, "xpPercent", 1, 100, `${t} reward`, r);
	let i = e.items;
	i !== void 0 && (Array.isArray(i) ? i.forEach((e, i) => {
		let a = `${t} reward item ${i}`;
		if (!_a(e)) {
			r.push(`${a} is not an object.`);
			return;
		}
		ya(e, ["item", "count"], a, r);
		let o = e.item;
		typeof o != "string" || !ga.test(o) ? r.push(`${a}: "item" must be a non-empty id.`) : n !== void 0 && !n.includes(o) && r.push(`${a}: the item "${o}" does not exist.`), ba(e, "count", 1, 100, a, r);
	}) : r.push(`${t} reward: "items" must be a list of { "item", "count" }.`));
}
function Sa(e, t, n, r) {
	let i = [];
	if (!_a(e)) return ["The daily file is not an object."];
	ya(e, ["format", "tasks"], "The daily file", i), e.format !== 1 && i.push("The daily file must have format 1.");
	let a = e.tasks;
	if (!Array.isArray(a) || a.length === 0) return i.push("The daily file must have a non-empty \"tasks\" list."), i;
	a.every((e) => _a(e) && e.retired === !0) && i.push("The daily file must keep at least one task that is not retired.");
	let o = [];
	return a.forEach((e, a) => {
		let s = `Daily task ${a}`;
		if (!_a(e)) {
			i.push(`${s} is not an object.`);
			return;
		}
		ya(e, [
			"id",
			"text",
			"kind",
			"monster",
			"item",
			"count",
			"reward",
			"retired"
		], s, i), e.retired !== void 0 && e.retired !== !0 && i.push(`${s}: "retired" must be true or absent.`);
		let c = e.id;
		typeof c != "string" || !ga.test(c) ? i.push(`${s}: "id" must be a non-empty string of lower case letters, digits and hyphens.`) : o.includes(c) ? i.push(`${s}: the id "${c}" is used more than once.`) : o.push(c), (typeof e.text != "string" || e.text.length === 0) && i.push(`${s}: "text" must be a non-empty string.`), ba(e, "count", 1, 100, s, i);
		let l = e.kind;
		if (l !== "kill" && l !== "bring") i.push(`${s}: "kind" must be "kill" or "bring".`);
		else {
			let a = l === "kill" ? "monster" : "item", o = l === "kill" ? "item" : "monster", c = e[a];
			if (typeof c != "string" || !ga.test(c)) i.push(`${s}: a "${l}" task needs "${a}" as a non-empty id.`);
			else {
				let e = l === "kill" ? t : n;
				e !== void 0 && !e.includes(c) ? i.push(`${s}: the ${a} "${c}" does not exist.`) : l === "bring" && r?.includes(c) === !0 && i.push(`${s}: the item "${c}" is a container (an item with slots) and cannot be handed in.`);
			}
			e[o] !== void 0 && i.push(`${s}: a "${l}" task must not have "${o}".`);
		}
		let u = e.reward;
		_a(u) ? xa(u, s, n, i) : i.push(`${s}: "reward" must be an object.`);
	}), i;
}
// ../../packages/shared/src/store.ts
var Ca = 1e6, wa = ["outfits"], Ta = ["gender", "name"];
function Ea(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Da(e, t, n = 2 ** 53 - 1) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= n;
}
function Oa(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function ka(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Aa(e, t, n, r) {
	if (!Ea(e)) {
		r.push(`Pack entry ${t} is not an object.`);
		return;
	}
	let i = e.id, a = typeof i == "string" ? `pack "${i}"` : `pack entry ${t}`;
	ka(e, [
		"id",
		"name",
		"diamonds",
		"bonusPercent",
		"eurCents",
		"plnGrosze"
	], a, r), Oa(i) ? n.has(i) ? r.push(`${a}: the id is used more than once.`) : n.add(i) : r.push(`${a}: the id must be a non-empty string of lower case letters, digits and hyphens.`), (typeof e.name != "string" || e.name.trim() === "") && r.push(`${a}: "name" must be a non-empty string.`), Da(e.diamonds, 1, 1e6) || r.push(`${a}: "diamonds" must be a whole number from 1 to ${Ca}.`), Da(e.bonusPercent, 0) || r.push(`${a}: "bonusPercent" must be a whole number of 0 or more.`);
	for (let t of ["eurCents", "plnGrosze"]) Da(e[t], 1) || r.push(`${a}: "${t}" must be a whole number of at least 1.`);
}
function ja(e, t, n, r, i) {
	if (!Ea(e)) {
		i.push(`Offer entry ${t} is not an object.`);
		return;
	}
	let a = e.outfit, o = typeof a == "string" ? `offer "${a}"` : `offer entry ${t}`;
	ka(e, [
		"outfit",
		"price",
		"category"
	], o, i), typeof a != "string" || !r.has(a) ? i.push(`${o}: "outfit" must be the id of an outfit of the file.`) : n.has(a) ? i.push(`${o}: the outfit is offered more than once.`) : n.add(a), Da(e.price, 1) || i.push(`${o}: "price" must be a whole number of at least 1.`), wa.includes(e.category) || i.push(`${o}: "category" must be one of ${wa.join(", ")}.`);
}
function Ma(e, t, n, r) {
	if (!Ea(e)) {
		r.push(`Service entry ${t} is not an object.`);
		return;
	}
	let i = e.id, a = typeof i == "string" ? `service "${i}"` : `service entry ${t}`;
	ka(e, ["id", "price"], a, r), typeof i != "string" || !Ta.includes(i) ? r.push(`${a}: "id" must be one of ${Ta.join(", ")}.`) : n.has(i) ? r.push(`${a}: the id is used more than once.`) : n.add(i), Da(e.price, 1) || r.push(`${a}: "price" must be a whole number of at least 1.`);
}
function Na(e, t) {
	if (!Ea(e)) return ["The store file is not an object."];
	let n = [];
	ka(e, [
		"format",
		"packs",
		"outfits",
		"offers",
		"services"
	], "The store file", n), e.format !== 1 && n.push("The store file must have format 1.");
	let r = e.packs, i = e.outfits, a = e.offers;
	for (let [e, t] of [
		["packs", r],
		["outfits", i],
		["offers", a]
	]) Array.isArray(t) || n.push(`The store file must have a "${e}" list.`);
	if (!Array.isArray(r) || !Array.isArray(i) || !Array.isArray(a)) return n;
	let o = /* @__PURE__ */ new Set();
	r.forEach((e, t) => Aa(e, t, o, n));
	let s = new Set(t.outfits.map((e) => e.id));
	i.forEach((e, t) => In(e, t, s, n));
	let c = new Set(i.flatMap((e) => Ea(e) && typeof e.id == "string" ? [e.id] : [])), l = /* @__PURE__ */ new Set();
	a.forEach((e, t) => ja(e, t, l, c, n));
	let u = e.services;
	if (u !== void 0) {
		if (!Array.isArray(u)) n.push("The store file \"services\" must be a list.");
		else {
			let e = /* @__PURE__ */ new Set();
			u.forEach((t, r) => Ma(t, r, e, n));
		}
	}
	return n;
}
// ../../packages/shared/src/route.ts
var Pa = 2e4;
Pa * 250 * Pa;
// ../../packages/shared/src/offline.ts
var Fa = [
	"training",
	"hunting",
	"gathering"
];
function Ia(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function La(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Ra(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function za(e, t, n, r, i, a) {
	let o = e[t];
	(!La(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function Ba(e, t, n) {
	let r = e.itemsPerHour;
	!Array.isArray(r) || r.length === 0 ? n.push(`${t}: "itemsPerHour" must be a non-empty list of { "item", "count" }.`) : r.forEach((e, r) => {
		let i = `${t} item ${r}`;
		Ia(e) ? (Ra(e, ["item", "count"], i, n), typeof e.item == "string" && /^[a-z0-9-]+$/.test(e.item) || n.push(`${i}: "item" must be a non-empty string of lower case letters, digits and hyphens.`), za(e, "count", 1, 100, i, n)) : n.push(`${i} is not an object.`);
	});
}
function Va(e) {
	let t = [];
	if (!Ia(e)) return ["The offline file is not an object."];
	Ra(e, [
		"format",
		"hours",
		"activities"
	], "The offline file", t), e.format !== 1 && t.push("The offline file must have format 1.");
	let n = e.hours;
	!Array.isArray(n) || n.length === 0 ? t.push("The offline file must have a non-empty \"hours\" list.") : n.forEach((e, r) => {
		!La(e) || e < 1 || e > 72 ? t.push(`Offline length ${r} must be a whole number of hours from 1 to 72.`) : n.indexOf(e) !== r && t.push(`Offline length ${e} is listed more than once.`);
	});
	let r = e.activities;
	if (!Ia(r)) return t.push("The offline file must have an \"activities\" object."), t;
	Ra(r, Fa, "The offline \"activities\"", t);
	for (let e of Fa) {
		let n = r[e], i = `offline activity "${e}"`;
		if (!Ia(n)) t.push(`${i}: missing or not an object.`);
		else if (e === "training") {
			Ra(n, ["triesPerHour", "skills"], i, t), za(n, "triesPerHour", 1, 1e5, i, t);
			let e = n.skills;
			if (!Ia(e)) {
				t.push(`${i}: "skills" must be an object from a profession id to a skill.`);
				continue;
			}
			Ra(e, Zi, `${i} "skills"`, t);
			for (let n of Zi) {
				let r = e[n];
				typeof r == "string" && we.some((e) => e === r) || t.push(`${i}: the skill of "${n}" must be one of ${we.join(", ")}.`);
			}
		} else e === "hunting" ? (Ra(n, ["experiencePerHour", "itemsPerHour"], i, t), za(n, "experiencePerHour", 0, 1e5, i, t), Ba(n, i, t)) : (Ra(n, ["itemsPerHour"], i, t), Ba(n, i, t));
	}
	return t;
}
// ../../packages/shared/src/problem-en.ts
var Ha = {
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
	"link-needs-retired": "{at}: a new player cannot get it without a withdrawn quest",
	"link-service-retired": "{at}: a new player could not use it without a withdrawn quest",
	"link-unfinished-retired": "{at}: a new player could take it but not finish it without a withdrawn quest",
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
	"npc-black-needs-trade": "{at}: a black market dealer needs a choice with the effect \"trade\".",
	"market-file-not-object": "The market file is not an object.",
	"market-format": "The market file must have format 1.",
	"market-key": "The market file: the key \"{key}\" is not part of the format.",
	"market-percent": "The market file: \"percent\" must be a whole number from 1 to 100.",
	"market-list": "The market file must have an \"items\" list.",
	"market-entry-shape": "The market file: entry {index} must be an object of \"item\", \"ceiling\" and \"start\".",
	"market-item-twice": "The market file: \"{item}\" is listed more than once.",
	"market-ceiling": "The market file: the ceiling of \"{item}\" must be a whole number of 1 or more.",
	"market-start": "The market file: the start of \"{item}\" must be a whole number from 0 to its ceiling.",
	"market-item-unknown": "The market file: \"{item}\" is not an item of the items file.",
	"market-item-retired": "The market file: \"{item}\" is retired.",
	"market-item-no-value": "The market file: \"{item}\" has no value of 1 or more.",
	"market-item-no-loot": "The market file: no monster drops \"{item}\", so it could never leave the stock.",
	"market-shop-price": "The market file: the NPC \"{npc}\" sells \"{item}\" for {price}, under {percent} percent of its value.",
	"market-money-loop": "The market file: a player can get \"{item}\" for {cost} gold (from: {sellers}), and the dealer pays {price} for it at half stock, so gold would come from nothing.",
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
	"item-recipe-kind": "{at}: \"recipe\" is only for an item of the kind potion-health or potion-mana, of the kind weapon, or with a \"slot\".",
	"item-recipe-list": "{at}: \"recipe\" must be a list of 1 to 4 inputs.",
	"item-recipe-self": "{at}: an item cannot be an input of its own recipe.",
	"item-recipe-container": "{at}: the item \"{item}\" holds other items, so it cannot be an input: a craft would destroy what is inside.",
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
	"item-wears-self": "{at}: \"{field}\" must name another item, not itself.",
	"item-wears-unknown": "{at}: the item \"{item}\" in \"{field}\" is not in the file.",
	"item-wears-chain": "{at}: the item \"{item}\" in \"{field}\" wears another itself; pick one with its own picture.",
	"item-grade-retired": "{at}: a graded item is retired exactly when its base \"{base}\" is.",
	"item-retired-recipe": "{at}: a retired item cannot have a \"recipe\".",
	"item-retired-loot": "{at}: it is retired, but the monster \"{of}\" still drops it.",
	"item-retired-rare": "{at}: it is retired, but it is still the rare drop of the monster \"{of}\".",
	"item-retired-hide": "{at}: it is retired, but skinning the monster \"{of}\" still gives it.",
	"item-retired-sells": "{at}: it is retired, but the NPC \"{of}\" still sells it.",
	"item-retired-ingredient": "{at}: it is retired, but the recipe of the item \"{of}\" still needs it.",
	"item-retired-quest-want": "{at}: it is retired, but the quest \"{of}\" still wants it.",
	"item-retired-quest-reward": "{at}: it is retired, but the quest \"{of}\" still gives it as a reward.",
	"item-retired-daily-want": "{at}: it is retired, but the daily task \"{of}\" still wants it.",
	"item-retired-daily-reward": "{at}: it is retired, but the daily task \"{of}\" still gives it as a reward.",
	"item-retired-chest": "{at}: it is retired, but it still lies in the thing of the map at ({of}: x, y, level).",
	"item-retired-herb": "{at}: it is retired, but it is still picked from the tile type {of}.",
	"item-retired-node": "{at}: it is retired, but it is still gathered from the tile type {of}.",
	"item-retired-tile-thing": "{at}: it is retired, but the thing of the tile type {of} still turns into it when lifted.",
	"item-retired-push-tool": "{at}: it is retired, but the tile type {of} can only be pushed with it.",
	"item-retired-stall": "{at}: it is retired, but the stand-in seller \"{of}\" still has it on the stall.",
	"item-retired-offline": "{at}: it is retired, but it is still found while the player is away ({of}).",
	"item-retired-taming": "{at}: it is retired, but monsters are still tamed with it.",
	"item-retired-tutorial": "{at}: it is retired, but the tutorial step \"{of}\" still needs it.",
	"item-retired-code": "{at}: the game itself needs this item, so it cannot be retired.",
	"item-money-loop": "{at}: a player can get it for {cost} gold (from: {sellers}), and the NPC \"{buyer}\" pays {price} for it, so gold would come from nothing.",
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
	"map-town-id-held": "{at}: the id \"{id}\" is reserved for things that wait for room in a depot.",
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
}, Ua = {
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
function Wa(e, t) {
	return e.replace(/ \([^(){}]*\{([\w-]+)\}\)/g, (e, n) => t[n] === "" ? "" : e).replace(/\{([\w-]+)\?([^{}]*)\}/g, (e, n, r) => t[n] === "" ? "" : r).replace(/\{([\w-]+)\}/g, (e, n) => {
		let r = t[n];
		return r === void 0 ? e : String(r);
	});
}
function Ga(e, t, n) {
	let r = e.at === void 0 ? {} : { at: e.at.map(([e, t]) => Wa(n[e], { key: t })).join("") };
	return Wa(t[e.code], {
		...e.values,
		...r
	});
}
function Ka(e) {
	return Ga(e, Ha, Ua);
}
// ../../packages/shared/src/protocol-validate.ts
var qa = /^[A-Za-z0-9_-]+$/;
function J(e, t) {
	return {
		ok: !1,
		problem: e,
		path: t
	};
}
function Ja(e, t) {
	return e === "" ? String(t) : `${e}.${t}`;
}
function Ya(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Xa = () => null;
function Y(e, t) {
	return (n, r) => typeof n != "number" || !Number.isInteger(n) ? J("wrong-type", r) : n < e || n > t ? J("out-of-range", r) : null;
}
function Za(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n < 32 || n >= 127 && n <= 159) return !0;
	}
	return !1;
}
function Qa(e, t) {
	return (n, r) => typeof n == "string" ? n.length > e ? J("too-long", r) : n.length === 0 || Za(n) || t !== void 0 && !t.test(n) ? J("bad-text", r) : null : J("wrong-type", r);
}
function X(e) {
	return (t, n) => e.includes(t) ? null : e.some((e) => typeof e == typeof t) ? J("out-of-range", n) : J("wrong-type", n);
}
function $a(e) {
	return (t, n) => t === null ? null : e(t, n);
}
function eo(e) {
	return (t, n) => {
		if (!Array.isArray(t)) return J("wrong-type", n);
		for (let r = 0; r < t.length; r += 1) {
			let i = e(t[r], Ja(n, r));
			if (i !== null) return i;
		}
		return null;
	};
}
var to = (e, t) => Ya(e) ? null : J("wrong-type", t), no = (e, t) => typeof e == "string" ? null : J("wrong-type", t), ro = (e, t) => typeof e == "boolean" ? null : J("wrong-type", t);
function io(e, t) {
	return (n, r) => {
		if (!Ya(n)) return J(r === "" ? "not-object" : "wrong-type", r);
		for (let i of Object.keys(n)) if (!Object.hasOwn(e, i) && !Object.hasOwn(t, i)) return J("extra-field", Ja(r, i));
		for (let [t, i] of Object.entries(e)) {
			if (!Object.hasOwn(n, t)) return J("missing-field", Ja(r, t));
			let e = i(n[t], Ja(r, t));
			if (e !== null) return e;
		}
		for (let [e, i] of Object.entries(t)) {
			let t = Object.hasOwn(n, e) ? i(n[e], Ja(r, e)) : null;
			if (t !== null) return t;
		}
		return null;
	};
}
function ao(e) {
	return Object.assign((t, n) => e(t, n), { optional: !0 });
}
function oo(e, t) {
	return io(e, t);
}
function so(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of Object.entries(t)) {
		let t = Object.entries(i), a = ([, e]) => "optional" in e;
		n.set(r, io({
			[e]: Xa,
			...Object.fromEntries(t.filter((e) => !a(e)))
		}, Object.fromEntries(t.filter(a))));
	}
	return (t, r) => {
		if (!Ya(t)) return J(r === "" ? "not-object" : "wrong-type", r);
		let i = t[e], a = typeof i == "string" ? n.get(i) : void 0;
		return a === void 0 ? J("unknown-type", Ja(r, e)) : a(t, r);
	};
}
var co = Y(1, ni), Z = Y(0, ri), lo = Y(0, 54), uo = Y(0, 49), Q = Qa(64), fo = Qa(64, /^[a-z0-9-]+$/), po = Qa(64, /^[a-z0-9-]+$/), mo = Qa(64, /^[a-z0-9-]+$/), ho = io({
	x: Z,
	y: Z
}, {}), go = Y(1, 100), _o = Y(0, 16), vo = so("type", {
	corpse: {
		kind: Q,
		x: Z,
		y: Z,
		level: _o,
		born: Y(0, ei)
	},
	chest: {
		x: Z,
		y: Z,
		level: _o
	},
	quest: {
		x: Z,
		y: Z,
		level: _o
	},
	item: {
		kind: Q,
		id: Y(0, ei),
		x: Z,
		y: Z,
		level: _o
	},
	depot: {
		x: Z,
		y: Z,
		level: _o,
		page: Y(0, ie - 1),
		town: po
	}
}), yo = ao(vo), bo = so("side", {
	backpack: { slot: lo },
	container: { slot: uo },
	worn: { slot: Y(0, A.length - 1) },
	ground: {
		x: Z,
		y: Z,
		level: ao(_o)
	}
}), xo = so("type", {
	move: {
		from: lo,
		to: lo
	},
	active: { slot: Y(0, 4) },
	eat: { slot: lo },
	withdraw: {
		from: uo,
		to: lo,
		ref: yo
	},
	deposit: {
		from: lo,
		to: uo,
		ref: yo
	},
	arrange: {
		from: uo,
		to: uo,
		ref: yo
	},
	quickLoot: { ref: yo },
	close: { ref: yo },
	page: {
		page: Y(0, ie - 1),
		ref: yo
	},
	put: {
		from: bo,
		to: bo,
		ref: yo
	},
	transfer: {
		from: uo,
		to: uo,
		ref: vo,
		toRef: vo
	},
	enter: { place: bo },
	leave: {}
}), So = so("type", {
	buy: {
		npc: co,
		item: Q,
		count: go
	},
	sell: {
		npc: co,
		item: Q,
		count: go
	},
	black: {
		npc: co,
		item: Q,
		count: go,
		total: Y(1, ei)
	}
}), Co = so("op", {
	put: {
		slot: lo,
		count: go,
		price: Y(1, Ni)
	},
	price: {
		line: Y(0, 7),
		price: Y(1, Ni)
	},
	take: { line: Y(0, 7) },
	close: {},
	buy: {
		line: Y(0, 7),
		kind: Q,
		price: Y(1, Ni),
		count: go
	}
}), wo = so("kind", {
	item: {
		from: ho,
		to: ho
	},
	npc: {
		npc: co,
		to: ho
	},
	thing: {
		from: ho,
		to: ho
	},
	corpse: {
		from: ho,
		to: ho
	}
}), To = oo({
	seq: Y(1, ei),
	dir: Y(0, 16)
}, {
	face: Y(0, 3),
	oneStep: X([!0]),
	action: Q,
	choice: Q,
	at: ho,
	room: Y(1, 8),
	target: $a(co),
	stance: X(["sword", "shield"]),
	sneak: X([!0, !1]),
	inventory: xo,
	label: oo({
		name: Q,
		town: po
	}, {}),
	profession: Q,
	talk: oo({
		npc: co,
		choice: Q
	}, { house: fo }),
	trade: So,
	merge: oo({
		npc: co,
		kind: Q
	}, {}),
	craft: oo({ item: Q }, {}),
	subclass: oo({
		id: mo,
		pay: Y(0, ca)
	}, {}),
	houseList: oo({
		op: X(["add", "remove"]),
		list: X(j),
		name: Q
	}, {}),
	houseEdit: oo({ kind: X([
		"wall",
		"door",
		"window",
		"remove"
	]) }, {}),
	homeMaker: so("service", {
		stairs: { joint: Y(0, 5) },
		bed: { from: ho }
	}),
	stall: Co,
	shove: wo,
	respawn: X([!0])
}), Eo = so("type", {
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
	trackQuest: { id: $a(Q) },
	buyOutfit: { offer: Q },
	buyGender: { gender: X(["male", "female"]) },
	buyName: { name: Q },
	tradeAsk: { player: co },
	tradeAnswer: {
		player: co,
		yes: X([!0, !1])
	},
	tradeOffer: {
		item: Q,
		count: Y(0, ti)
	},
	tradeAccept: { rev: Y(1, ei) },
	tradeClose: {},
	guildFound: { name: Q },
	guildInvite: { name: Q },
	guildAnswer: {
		guild: Y(1, ei),
		join: X([!0, !1])
	},
	guildLeave: {},
	guildRemove: { id: co },
	guildLead: { id: co },
	guildHouse: {}
});
so("type", {
	hello: {
		token: Qa(128, qa),
		protocol: Y(1, ei)
	},
	input: { input: To },
	say: {
		channel: X(ii),
		text: Qa(200)
	},
	whisper: {
		to: co,
		text: Qa(200)
	},
	ping: {},
	command: { command: Eo },
	bye: {}
});
var Do = Y(0, 2 ** 53 - 1), Oo = eo(Qa(160));
so("type", {
	welcome: {
		protocol: Do,
		content: no,
		playerId: Do,
		tick: Do,
		tickHz: Do
	},
	snapshot: {
		ack: Do,
		state: to,
		whole: ro,
		creatures: eo(to),
		gone: eo(Do),
		looks: ao(eo(io({
			id: Do,
			looks: (e, t) => Array.isArray(e) && e.length > 16 ? J("too-long", t) : Oo(e, t)
		}, {}))),
		view: ao(to),
		mapParts: ao(to)
	},
	chat: {
		id: Do,
		from: no,
		channel: X(ii),
		text: no
	},
	whisper: {
		id: Do,
		name: no,
		text: no,
		mine: ro
	},
	whisperGone: { id: Do },
	pong: {},
	refused: { problem: X(ai) }
});
var ko = [
	"offline",
	"boats",
	"stalls",
	"skulls",
	"status",
	"sneaking",
	"taming"
], Ao = 1e3, jo = 60 * Ao, Mo = 60 * jo, No = 24 * Mo;
function Po(e, t) {
	let n = [], r = (t, r, i, a, o, s = 1) => {
		let c = i.reduce((e, t) => e[t], e[t]);
		n.push({
			key: `${t}.${r}`,
			group: t,
			min: a,
			max: o,
			step: s,
			value: c,
			path: i
		});
	};
	r("offline", "training.triesPerHour", [
		"activities",
		"training",
		"triesPerHour"
	], 1, 1e5), r("offline", "hunting.experiencePerHour", [
		"activities",
		"hunting",
		"experiencePerHour"
	], 0, 1e5);
	for (let t of ["hunting", "gathering"]) e.offline.activities[t].itemsPerHour.forEach(({ item: e }, n) => {
		r("offline", `${t}.${e}.count`, [
			"activities",
			t,
			"itemsPerHour",
			n,
			"count"
		], 1, 100);
	});
	r("boats", "periodMs", ["periodMs"], Ao, No, Ao), r("boats", "crossingMs", ["crossingMs"], Ao, No, Ao), r("stalls", "leaseMs", ["leaseMs"], Mo, Pi, Mo), r("stalls", "buyerDayGold", ["buyerDayGold"], 1, Fi), e.stalls.standIns.forEach(({ owner: e, lines: n }, i) => {
		n.forEach(({ item: n }, a) => {
			r("stalls", `${e}.${n}.count`, [
				"standIns",
				i,
				"lines",
				a,
				"count"
			], 1, xe(t.items, n)?.stackLimit ?? 1);
		}), n.forEach(({ item: n }, a) => {
			r("stalls", `${e}.${n}.price`, [
				"standIns",
				i,
				"lines",
				a,
				"price"
			], xe(t.items, n)?.value ?? 1, Ni);
		});
	}), r("skulls", "blockMs", ["blockMs"], Ao, No, Ao), r("skulls", "killBlockMs", ["killBlockMs"], jo, No, jo), r("skulls", "damageWindowMs", ["damageWindowMs"], jo, No, jo), r("skulls", "maxCounted", ["maxCounted"], 1, 100), r("skulls", "damagePercent", ["damagePercent"], 1, 100), r("skulls", "blackDamagePercent", ["blackDamagePercent"], 1, 100), r("skulls", "blackHealth", ["blackHealth"], 1, 1e4), r("skulls", "revengeMs", ["revengeMs"], Mo, 365 * No, Mo);
	for (let e of ["red", "black"]) {
		for (let t of [
			"day",
			"week",
			"month"
		]) r("skulls", `${e}.kills.${t}`, [
			e,
			"kills",
			t
		], 1, 1e3);
		r("skulls", `${e}.lastsMs`, [e, "lastsMs"], No, 365 * No, No);
	}
	r("status", "battleMs", ["battleMs"], Ao, No, Ao), r("sneaking", "growth.base", ["growth", "base"], 1, 1e6), r("sneaking", "growth.num", ["growth", "num"], e.sneaking.growth.den, 1e6), r("sneaking", "maxLevel", ["maxLevel"], 1, 100), r("sneaking", "startPercent", ["startPercent"], 0, 100), r("sneaking", "percentPerLevel", ["percentPerLevel"], 0, 100), r("sneaking", "speedPercent", ["speedPercent"], 1, 100), r("sneaking", "darkPercent", ["darkPercent"], 1, 114), r("sneaking", "litPercent", ["litPercent"], 1, 114), r("sneaking", "bareVisibility", ["bareVisibility"], 1, 100), r("taming", "chance", ["chance"], 1, 100), r("taming", "usedUpChance", ["usedUpChance"], 0, 100);
	for (let t of Object.keys(e.taming.kinds)) r("taming", `${t}.amount`, [
		"kinds",
		t,
		"bonus",
		"amount"
	], 1, 100);
	return n;
}
function Fo(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Io(e) {
	let t = (...e) => ({
		numbers: /* @__PURE__ */ new Map(),
		problems: e
	});
	if (!Fo(e)) return t("The file is not a JSON object.");
	if (e.format !== 1) return t("The format must be 1.");
	let n = e.numbers;
	if (!Fo(n)) return t("\"numbers\" must be an object.");
	let r = Object.keys(e).filter((e) => e !== "format" && e !== "numbers");
	if (r.length > 0) return t(...r.map((e) => `Unknown key "${e}".`));
	let i = Object.entries(n);
	if (i.length > 200) return t("The file has over 200 numbers.");
	let a = /* @__PURE__ */ new Map(), o = [];
	for (let [e, t] of i) typeof t == "number" ? a.set(e, t) : o.push(`"${e}" must be a number.`);
	return o.length > 0 ? t(...o) : {
		numbers: a,
		problems: o
	};
}
function Lo(e, t, n) {
	let [r, ...i] = t;
	if (r === void 0) return n;
	if (Array.isArray(e)) return e.map((e, t) => t === r ? Lo(e, i, n) : e);
	let a = e;
	return {
		...a,
		[r]: Lo(a[r], i, n)
	};
}
function Ro(e, t) {
	return Number.isInteger(t) && !Object.is(t, -0) && t % e.step === 0 ? [] : [`"${e.key}" must be a whole number${e.step === 1 ? "" : `, a multiple of ${e.step}`}.`];
}
function zo(e, t, n) {
	switch (e) {
		case "offline": return Va(t);
		case "boats": return Zt(t);
		case "stalls": return Bi(t, n.items);
		case "skulls": return Ht(t);
		case "status": return Wt(t);
		case "sneaking": return Ji(t);
		case "taming": {
			let e = t;
			return Xi(e, new Set(Object.keys(e.kinds)), /* @__PURE__ */ new Set([e.item]));
		}
	}
}
function Bo(e, t, n) {
	let r = Po(e, n), i = new Set(r.map(({ key: e }) => e)), a = [], o = {
		offline: e.offline,
		boats: e.boats,
		stalls: e.stalls,
		skulls: e.skulls,
		status: e.status,
		sneaking: e.sneaking,
		taming: e.taming
	};
	for (let i of ko) {
		let s = r.flatMap((e) => {
			let n = e.group === i ? t.get(e.key) : void 0;
			return n === void 0 ? [] : [{
				row: e,
				value: n
			}];
		});
		if (s.length === 0) continue;
		let c = s.reduce((e, { row: t, value: n }) => Lo(e, t.path, n), e[i]), l = s.flatMap(({ row: e, value: t }) => Ro(e, t)), u = l.length > 0 ? l : zo(i, c, n);
		u.length === 0 && (o[i] = c), a.push(...u.map((e) => ({
			group: i,
			sentence: e
		})));
	}
	return {
		files: o,
		problems: a,
		unknown: [...t.keys()].filter((e) => !i.has(e))
	};
}
var Vo = {
	format: 1,
	percent: 60,
	items: [
		{
			item: "plank-shield",
			ceiling: 10,
			start: 5
		},
		{
			item: "plank-shield-1",
			ceiling: 10,
			start: 5
		},
		{
			item: "plank-shield-2",
			ceiling: 10,
			start: 5
		},
		{
			item: "leather-cap-1",
			ceiling: 10,
			start: 5
		},
		{
			item: "leather-cap-2",
			ceiling: 10,
			start: 5
		},
		{
			item: "linen-trousers-1",
			ceiling: 10,
			start: 5
		},
		{
			item: "linen-trousers-2",
			ceiling: 10,
			start: 5
		},
		{
			item: "hornsteel-blade",
			ceiling: 10,
			start: 5
		},
		{
			item: "night-stiletto",
			ceiling: 10,
			start: 5
		},
		{
			item: "iron-shield",
			ceiling: 10,
			start: 0
		},
		{
			item: "hide-jerkin",
			ceiling: 10,
			start: 0
		}
	]
}, Ho = 2e4;
function Uo(e) {
	let t = (e) => ({
		numbers: /* @__PURE__ */ new Map(),
		problems: [e]
	});
	if (new TextEncoder().encode(e).length > 2e4) return t(`The file is over ${Ho} bytes.`);
	let n;
	try {
		n = JSON.parse(e);
	} catch {
		return t("The file is not valid JSON.");
	}
	return Io(n);
}
function Wo(e, t, n) {
	let r = e === void 0 ? {
		numbers: /* @__PURE__ */ new Map(),
		problems: []
	} : Uo(e), { files: i, problems: a, unknown: o } = Bo(t, r.numbers, n);
	return {
		files: i,
		known: {
			...t,
			...i
		},
		usable: r.problems.length === 0,
		problems: [...r.problems, ...a.map(({ group: e, sentence: t }) => `${e}: ${t}`)],
		unknown: o
	};
}
function Go(e, t) {
	let n;
	try {
		n = JSON.parse(e["items.json"] ?? "null");
	} catch {
		n = null;
	}
	return hi(n).length > 0 ? Wo(void 0, t, {
		format: 1,
		items: []
	}) : Wo(e["rules.json"], t, n);
}
// src/live/live-read.ts
var Ko = 3;
function qo(e, t) {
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
function Jo(e, t) {
	return `${e} cannot be used: ${t.slice(0, Ko).join(" ")}`;
}
function Yo(e, t) {
	return e.achievements.flatMap(({ id: e, condition: n }) => n.type === "kills" && !t.includes(n.monster) ? [`Achievement "${e}": no monster has the id "${n.monster}".`] : []);
}
function Xo(e, n) {
	let r = {};
	for (let n of t) {
		let t = qo(n, e[n]);
		if (!t.ok) return t;
		r[n] = t.value;
	}
	let i = r["items.json"], a = r["monsters.json"], o = r["quests.json"], s = r["npcs.json"], c = r["achievements.json"], l = r["tiles.json"], u = () => a.monsters.map((e) => e.id), d = () => i.items.map((e) => e.id), f = [
		["items.json", () => hi(i).map(Ka)],
		["professions.json", () => sa(r["professions.json"]).map(Ka)],
		["monsters.json", () => Oi(a, i).map(Ka)],
		["quests.json", () => pn(o, i).map(Ka)],
		["npcs.json", () => Jr(s, o, i).map(Ka)],
		["achievements.json", () => Rn(c)],
		["achievements.json", () => Yo(c, u())],
		["store.json", () => Na(r["store.json"], c)],
		["daily.json", () => Sa(r["daily.json"], u(), d(), i.items.filter((e) => e.slots !== void 0).map((e) => e.id))],
		["stalls.json", () => Bi(n.stalls, i.items)],
		["taming.json", () => Xi(n.taming, new Set(u()), new Set(d()))],
		["The live map", () => bt(r["maps/test.json"], l, u(), s.npcs.map((e) => e.id), i.items, a.monsters.filter((e) => e.homeWait === !0).map((e) => e.id)).map(Ka)],
		["items.json", () => hi(i, l).map(Ka)],
		["items.json", () => ha({
			items: i,
			monsters: a,
			npcs: s,
			quests: o,
			daily: r["daily.json"],
			map: r["maps/test.json"],
			tiles: l,
			stalls: n.stalls,
			offline: n.offline,
			taming: n.taming,
			tutorial: n.tutorial
		}).map(Ka)],
		["market.json", () => wn(n.market ?? Vo, i, a, s, n.stalls).map(Ka)]
	];
	for (let [e, t] of f) {
		let n = t();
		if (n.length > 0) return {
			ok: !1,
			reason: Jo(e, n)
		};
	}
	return {
		ok: !0,
		files: {
			map: r["maps/test.json"],
			tiles: l,
			monsters: a,
			npcs: s,
			quests: o,
			items: i,
			achievements: c,
			daily: r["daily.json"],
			store: r["store.json"],
			professions: r["professions.json"]
		}
	};
}
// src/live/live-payload.ts
var Zo = "test", Qo = "Live map save ", $o = /^gravia-live-save 1 sha256=([0-9a-f]{64})$/, es = /^gravia-live-save 2 part ([1-9]\d?)\/([1-9]\d?) sha256=([0-9a-f]{64})$/, ts = /^[A-Za-z0-9+/]+={0,2}$/, ns = /^[0-9a-f]{16}$/, rs = /^[0-9A-Za-z._-]{1,64}$/, is = /^[0-9a-f]{64}$/, as = [
	"format",
	"expectedRev",
	"build",
	"savedAt",
	"nonce",
	"note",
	"base",
	"files"
], os = "the save is too big for one GitHub issue", ss = [
	"maps/test.json",
	"tiles.json",
	"monsters.json",
	"npcs.json",
	"quests.json"
], cs = [...t, ...n], ls = (e) => n.includes(e);
function us(e) {
	return Uint8Array.from(atob(e), (e) => e.charCodeAt(0));
}
function $(e) {
	return {
		ok: !1,
		verdict: "malformed",
		reason: e
	};
}
function ds(e) {
	if (e.length > 65200) return $(os);
	let t = e.split("\n");
	if (t.length !== 2) return $("the body must be a header line and one data line");
	let n = $o.exec(t[0]);
	if (n === null) return $("the header line is not \"gravia-live-save 1 sha256=<hex>\"");
	let r = t[1];
	return !ts.test(r) || r.length % 4 != 0 ? $("the data line is not base64") : {
		ok: !0,
		sha256: n[1],
		base64: r
	};
}
function fs(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var ps = (e) => fs(e) && Object.keys(e).length === ss.length && ss.every((t) => Object.hasOwn(e, t));
function ms(e) {
	let t;
	try {
		t = JSON.parse(e);
	} catch {
		return $("the payload is not valid JSON");
	}
	if (!fs(t)) return $("the payload is not a JSON object");
	for (let e of Object.keys(t)) if (!as.includes(e)) return $(`unknown key "${e}"`);
	if (t.format !== 1 && t.format !== 2) return $("format must be 1 or 2");
	if (t.format === 1 && Object.hasOwn(t, "base")) return $("unknown key \"base\"");
	let { expectedRev: n, build: r, savedAt: i, nonce: a, files: c } = t;
	if (typeof n != "number" || !Number.isInteger(n) || n < 1) return $("expectedRev must be a positive whole number");
	if (typeof r != "string" || !rs.test(r)) return $("build is not a build id");
	if (typeof i != "string" || !o.test(i) || Number.isNaN(Date.parse(i))) return $("savedAt must be an ISO 8601 UTC time");
	if (typeof a != "string" || !ns.test(a)) return $("nonce must be 16 hex characters");
	if (Object.hasOwn(t, "note")) {
		let e = t.note;
		if (typeof e != "string") return $("note must be a string");
		if (Array.from(e).length > 200) return $("note is over 200 characters");
		if (s.test(e)) return $("note has a character that cannot be shown");
	}
	if (!fs(c)) return $("files must be an object");
	if (ps(t.format === 1 ? c : t.base)) return {
		ok: !1,
		verdict: "oldbuild",
		reason: "the save holds the five live files of an older page"
	};
	for (let e of Object.keys(c)) if (!cs.includes(e)) return $(`unknown file "${e}"`);
	let l = {};
	for (let e of cs) {
		let n = c[e];
		if (n !== void 0 || t.format !== 2 && !ls(e)) {
			if (typeof n != "string") return $(`file "${e}" must be a text`);
			l[e] = n;
		}
	}
	let u;
	if (t.format === 1) u = {
		format: 1,
		expectedRev: n,
		build: r,
		savedAt: i,
		nonce: a,
		files: l
	};
	else {
		if (Object.keys(l).length === 0) return $("files must hold at least one file");
		let e = t.base;
		if (!fs(e)) return $("base must be an object");
		let o = {};
		for (let t of Object.keys(e)) if (!cs.includes(t)) return $(`unknown base file "${t}"`);
		for (let t of cs) {
			let n = e[t];
			if (!(n === void 0 && ls(t))) {
				if (typeof n != "string" || !is.test(n)) return $(`base of "${t}" must be a sha-256`);
				o[t] = n;
			}
		}
		u = {
			format: 2,
			expectedRev: n,
			build: r,
			savedAt: i,
			nonce: a,
			base: o,
			files: l
		};
	}
	return typeof t.note == "string" && (u.note = t.note), {
		ok: !0,
		payload: u
	};
}
function hs(e) {
	if (e.length > 65200) return null;
	let t = es.exec(e.split("\n", 1)[0]);
	if (t === null) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return r < 2 || r > 20 || n > r ? null : {
		index: n,
		total: r,
		sha256: t[3]
	};
}
async function gs(e, t, n, r) {
	let i;
	try {
		let e = await n(us(t));
		i = new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !0
		}).decode(e);
	} catch {
		return $("the data is not valid compressed text");
	}
	return await r(i) === e ? ms(i) : $("the sha-256 of the payload differs from the header");
}
async function _s(e, t, n = u) {
	let r = ds(e);
	return r.ok ? gs(r.sha256, r.base64, t, n) : r;
}
async function vs(e, t, n = u) {
	let r = hs(e[0] ?? "");
	if (r === null) return $("the issue body is not the first part of a split save");
	let i = [], a = "";
	for (let [t, n] of e.entries()) {
		let e = hs(n), o = n.split("\n");
		if (e === null || o.length !== 2) return $(`part ${t + 1} is not a header line and one data line`);
		if (e.total !== r.total || e.sha256 !== r.sha256) return $(`part ${t + 1} belongs to another save`);
		let s = o[1];
		if (!ts.test(s)) return $(`the data line of part ${e.index} is not base64`);
		if (e.index < e.total && s.length !== 65e3) return $(`part ${e.index} is not full`);
		i.push(e.index), a += s;
	}
	for (let e = 1; e <= r.total; e++) {
		let t = i.filter((t) => t === e).length;
		if (t === 0) return $(`part ${e} of ${r.total} is missing`);
		if (t > 1) return $(`part ${e} was sent twice`);
	}
	if (i.some((e, t) => e !== t + 1)) return $("the parts are out of order");
	if (!ts.test(a) || a.length % 4 != 0) return $("the joined data is not base64");
	let o = await gs(r.sha256, a, t, n);
	return o.ok ? {
		...o,
		sha256: r.sha256
	} : o;
}
function ys(e, t) {
	let n = t.getTime() - Date.parse(e);
	return Number.isNaN(n) || n > 18e5 ? {
		ok: !1,
		verdict: "late",
		reason: "the save waited too long for the checker and is not applied"
	} : { ok: !0 };
}
async function bs(e, t, n = u) {
	if (e.format === 1) {
		let n = e.files["rules.json"] ?? t["rules.json"];
		return {
			ok: !0,
			files: n === void 0 ? e.files : {
				...e.files,
				"rules.json": n
			}
		};
	}
	let r = {};
	for (let i of cs) {
		let a = e.files[i];
		if (a !== void 0) {
			r[i] = a;
			continue;
		}
		let o = t[i];
		if (!(o === void 0 && e.base[i] === void 0 && ls(i))) {
			if (o === void 0 || await n(o) !== e.base[i]) return {
				ok: !1,
				verdict: "stale",
				reason: `the live copy of "${i}" is not the file the editor opened`
			};
			r[i] = o;
		}
	}
	return {
		ok: !0,
		files: r
	};
}
var xs = [
	["items.json", "items"],
	["achievements.json", "achievements"],
	["achievements.json", "outfits"],
	["store.json", "outfits"],
	["daily.json", "tasks"]
];
function Ss(e, t) {
	let n;
	try {
		n = JSON.parse(e ?? "null");
	} catch {
		n = null;
	}
	let r = fs(n) && Array.isArray(n[t]) ? n[t] : [];
	return new Map(r.flatMap((e) => fs(e) && typeof e.id == "string" ? [[e.id, e]] : []));
}
function Cs(e, t) {
	let n = new Map(t.map((e) => [e.id, e]));
	return e.flatMap((e) => {
		let { id: t } = e, r = n.get(t);
		if (r === void 0) return [{
			id: t,
			field: "removed"
		}];
		let i = [];
		return Number(r.stackLimit) < Number(e.stackLimit) && i.push("stackLimit"), r.slot !== e.slot && i.push("slot"), r.slots !== e.slots && i.push("slots"), r.houseBound === !0 != (e.houseBound === !0) && i.push("houseBound"), r.kind !== e.kind && i.push("kind"), i.map((e) => ({
			id: t,
			field: e
		}));
	});
}
function ws(e, t) {
	let n = [];
	for (let [r, i] of xs) {
		let a = Ss(e[r], i);
		for (let e of Ss(t[r], i).keys()) a.has(e) || n.push(`${r}: "${e}" of "${i}" cannot be removed.`);
	}
	let r = (e) => [...Ss(e, "items").values()];
	for (let { id: i, field: a } of Cs(r(t["items.json"]), r(e["items.json"]))) a !== "removed" && n.push(a === "stackLimit" ? `items.json: the stackLimit of "${i}" cannot be lowered.` : `items.json: "${a}" of "${i}" cannot be changed.`);
	return n;
}
async function Ts(e, t, n, r = u) {
	if (e.format === 2) for (let t of cs) {
		let i = e.files[t], a = n[t];
		if (i !== void 0 && i !== a && !(a === void 0 && e.base[t] === void 0 && ls(t)) && (a === void 0 || await r(a) !== e.base[t])) return {
			ok: !1,
			verdict: "stale",
			reason: `the live copy of "${t}" is not the file the editor opened`
		};
	}
	let i = ws(t, n);
	return i.length === 0 ? { ok: !0 } : {
		ok: !1,
		verdict: "invalid",
		reason: i.slice(0, 3).join(" ")
	};
}
var Es = {
	"pictures.json": (e) => b(e).problems,
	"lang/pl.json": (e) => O(e).problems
};
function Ds(e, t) {
	let r = Go(e.files, t), i = Xo(e.files, r.known);
	if (!i.ok) return {
		ok: !1,
		verdict: "invalid",
		reason: i.reason
	};
	if (i.files.map.name !== "test") return {
		ok: !1,
		verdict: "invalid",
		reason: `The live map is named "${Zo}" and cannot be renamed.`
	};
	for (let t of n) {
		let n = e.files[t], i = n === void 0 ? [] : t === "rules.json" ? r.problems : Es[t](n);
		if (i.length > 0) return {
			ok: !1,
			verdict: "invalid",
			reason: Jo(t, i)
		};
	}
	return {
		ok: !0,
		...i.files
	};
}
async function Os(e, t, n, r = u) {
	let i = {};
	for (let n of cs) {
		let a = e.files[n], o = a === void 0 ? t.files[n] : await r(a);
		o !== void 0 && (i[n] = o);
	}
	if (cs.every((e) => i[e] === t.files[e])) return {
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
	let a = {
		format: 4,
		rev: t.rev + 1,
		savedAt: n.toISOString(),
		by: "mapmaker",
		files: i
	};
	return e.note !== void 0 && (a.note = e.note), {
		kind: "next",
		manifest: a
	};
}
// src/live/live-check-entry.ts
var ks = e;
export { t as LIVE_FILES, Qo as LIVE_TITLE_PREFIX, n as OPTIONAL_LIVE_FILES, Ts as checkAgainstCopy, Ds as checkLivePayload, ys as checkLivePayloadAge, bs as completeLivePayload, vs as decodeLiveParts, _s as decodeLivePayload, ks as known, hs as livePartOf, Os as nextManifest, l as parseLiveManifest, ds as splitLiveBody };
