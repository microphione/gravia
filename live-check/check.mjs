// src/live/live-known.ts
var e = {
	stalls: {
		format: 1,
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
], n = ["pictures.json", "lang/pl.json"], r = [...t, ...n], i = [
	"format",
	"rev",
	"savedAt",
	"by",
	"note",
	"files"
], a = /^[0-9a-f]{64}$/, o = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
function s(e) {
	return {
		ok: !1,
		reason: e
	};
}
function c(e) {
	let n;
	try {
		n = JSON.parse(e);
	} catch {
		return s("not valid JSON");
	}
	if (typeof n != "object" || !n || Array.isArray(n)) return s("not a JSON object");
	let c = n;
	for (let e of Object.keys(c)) if (!i.includes(e)) return s(`unknown key "${e}"`);
	if (c.format !== 4) return s("format must be 4");
	let l = c.rev;
	if (typeof l != "number" || !Number.isInteger(l) || l < 1) return s("rev must be a positive whole number");
	let u = c.savedAt;
	if (typeof u != "string" || !o.test(u) || Number.isNaN(Date.parse(u))) return s("savedAt must be an ISO 8601 UTC time");
	let d = c.by;
	if (d !== "mapmaker" && d !== "script") return s("by must be \"mapmaker\" or \"script\"");
	if ("note" in c && typeof c.note != "string") return s("note must be a string");
	let f = c.files;
	if (typeof f != "object" || !f || Array.isArray(f)) return s("files must be an object");
	let p = f;
	for (let e of Object.keys(p)) if (!r.includes(e)) return s(`unknown file "${e}"`);
	let m = {};
	for (let e of r) {
		let n = p[e];
		if (n === void 0) {
			if (t.includes(e)) return s(`missing file "${e}"`);
		} else {
			if (typeof n != "string" || !a.test(n)) return s(`bad hash for "${e}"`);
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
	return typeof c.note == "string" && (h.note = c.note), {
		ok: !0,
		manifest: h
	};
}
async function l(e, t = globalThis.crypto.subtle) {
	let n = await t.digest("SHA-256", new TextEncoder().encode(e));
	return Array.from(new Uint8Array(n), (e) => e.toString(16).padStart(2, "0")).join("");
}
// ../../packages/shared/src/constants.ts
var u = 2e3, d = [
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
], f = [
	"invited",
	"coOwners",
	"blocked"
];
// ../../packages/shared/src/convert.ts
function p(e, t) {
	return Math.floor((2 * e + t) / (2 * t));
}
function m(e, t) {
	return p(e * t, 1e3);
}
// ../../packages/shared/src/depot.ts
var h = 1e3, g = /^held-[1-9][0-9]*-(.+)$/;
function _(e) {
	return g.exec(e)?.[1] ?? null;
}
var v = ["kind", "count"], y = [
	...v,
	"items",
	"label",
	"stamped"
], b = /^[a-z0-9-]+$/;
function x(e, t) {
	if (!Array.isArray(e)) return ["The depot is not a list."];
	let n = [];
	return e.length > 1e3 && n.push(`The depot has ${e.length} slots, more than ${h}.`), e.forEach((e, r) => {
		e !== null && n.push(...S(e, `Depot slot ${r}`, t, !1));
	}), n;
}
function S(e, t, n, r) {
	if (typeof e != "object" || !e || Array.isArray(e)) return [`${t} is not a stack.`];
	let i = e, a = i.kind, o = i.count;
	if (typeof a != "string" || typeof o != "number" || !Number.isInteger(o) || o < 1) return [`${t} is not a stack of a kind and a whole count of 1 or more.`];
	let s = [], c = a === O, l = Object.keys(i).filter((e) => !(c && !r ? y : v).includes(e));
	l.length > 0 && s.push(`${t} has ${l.join(", ")}, which a depot stack never has.`);
	let u = ee(n, a);
	if (u === void 0 || a.endsWith("-corpse") ? s.push(`${t} is of the kind "${a}", which cannot be kept here.`) : u.houseBound === !0 ? s.push(`${t} is a house-bound "${a}", which a depot never keeps.`) : o > u.stackLimit && s.push(`${t} holds more than the stack limit of ${u.stackLimit} of "${a}".`), r && (a === "backpack" || c) && s.push(`${t} is a container, which a parcel never holds.`), c && !r) {
		s.push(...k(i, t));
		let e = i.items;
		if (e !== void 0 && !Array.isArray(e)) s.push(`${t} has items that are not a list.`);
		else if (e !== void 0) {
			let r = j({
				kind: a,
				count: o
			}, n);
			e.length > r && s.push(`${t} holds more than ${r} slots.`), e.forEach((e, r) => {
				e !== null && s.push(...S(e, `${t}, item ${r}`, n, !0));
			});
		}
	}
	return s;
}
var C = /^(?:\p{L}\p{M}*|[ \u0027’-])*$/u, w = /\p{L}/u;
function T(e) {
	return e.normalize("NFC").trim();
}
function E(e) {
	let t = T(e), n = Array.from(t).length;
	return n < 2 ? "short" : n > 16 ? "long" : !C.test(t) || !w.test(t) ? "chars" : t.includes("  ") ? "double-space" : null;
}
function D(e) {
	return typeof e == "string" && E(e) === null ? T(e) : null;
}
// ../../packages/shared/src/parcel.ts
var O = "parcel";
function k(e, t) {
	let n = [], r = e.kind === O, i = e.label;
	if (i !== void 0) {
		let e = typeof i == "object" && i && !Array.isArray(i) ? i : void 0, a = e?.town;
		r ? e !== void 0 && Object.keys(e).length === 2 && typeof e.name == "string" && D(e.name) === e.name && typeof a == "string" && b.test(a) || n.push(`${t} has a label that is not exactly a good character name and a town id.`) : n.push(`${t} has a label, which only a parcel has.`);
	}
	let a = e.stamped;
	return a === void 0 || r && a === !0 || n.push(`${t} has a stamp that is not true or is not on a parcel.`), n;
}
// ../../packages/shared/src/nest.ts
var A = "chest";
function j(e, t) {
	return t.find((t) => t.id === e.kind)?.slots ?? 0;
}
d.indexOf("backpack");
// ../../packages/shared/src/backpack.ts
function ee(e, t) {
	return e.find((e) => e.id === t);
}
// ../../packages/shared/src/hunger.ts
var te = 3540;
Math.floor(u / 1e3);
var ne = [0];
for (let e = 1; e <= 100; e += 1) {
	let t = e - 1;
	ne.push(10 * t * t * t + 40 * t * t);
}
var M = [
	"fist",
	"blade",
	"blunt",
	"polearm",
	"distance",
	"shield",
	"magic",
	"healing"
], re = [
	"mining",
	"woodcutting",
	"skinning",
	"smithing",
	"tailoring"
], ie = 3e4, ae = 36e5, oe = [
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
function se(e) {
	return e <= 1 ? 1 : e <= 9 ? 9 : 25;
}
function ce(e, t) {
	return oe.slice(0, se(t)).map((t) => ({
		x: e.x + t.dx,
		y: e.y + t.dy
	}));
}
// ../../packages/shared/src/fire.ts
var le = {
	embers: 0,
	low: 10,
	high: 20
};
({
	embers: 0,
	low: 8,
	high: 12
}).high;
function ue(e) {
	return e?.fire !== void 0 && le[e.fire] > 0;
}
// ../../packages/shared/src/problem.ts
function N(e, t, ...n) {
	return {
		code: e,
		...t === void 0 || Object.keys(t).length === 0 ? {} : { values: t },
		...n.length === 0 ? {} : { at: n }
	};
}
var de = [
	"id",
	"name",
	"level",
	"minLevel",
	"homes",
	"pinned"
], fe = ["x", "y"];
function pe(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function me(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function he(e, t, n, r) {
	let i = [];
	return e.forEach((e, a) => {
		let o = [t, [n, a]];
		if (!pe(e) || !me(e.x) || !me(e.y)) r.push(N("spot-tile", void 0, ...o));
		else {
			for (let t of Object.keys(e)) fe.includes(t) || r.push(N("key-unknown", { key: t }, ...o));
			i.push({
				x: e.x,
				y: e.y,
				index: a
			});
		}
	}), i;
}
function ge(e, t, n) {
	if (!Array.isArray(e)) return [N("spot-list")];
	let r = [];
	e.length > 200 && r.push(N("spot-too-many", { max: 200 }));
	let i = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t) ? t : []) pe(e) && me(e.x) && me(e.y) && me(e.level) && i.add(`${e.level},${e.x},${e.y}`);
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.slice(0, 200).forEach((e, t) => {
		let s = ["spot", t];
		if (!pe(e)) {
			r.push(N("not-object", void 0, s));
			return;
		}
		for (let t of Object.keys(e)) de.includes(t) || r.push(N("key-unknown", { key: t }, s));
		let c = e.id;
		if (typeof c != "string" || !/^[a-z0-9-]+$/.test(c)) r.push(N("spot-id-format", void 0, s));
		else {
			let e = a.get(c);
			e === void 0 ? a.set(c, t) : r.push(N("spot-id-repeated", {
				id: c,
				first: e
			}, s));
		}
		let l = e.name;
		(typeof l != "string" || l.length < 1 || l.length > 40) && r.push(N("spot-name", { max: 40 }, s));
		let u = e.level, d = me(u) && u >= 0 && u < n;
		d || r.push(N("spot-level", { last: n - 1 }, s));
		let f = e.minLevel;
		(!me(f) || f < 1 || f > 100) && r.push(N("spot-min-level", { max: 100 }, s));
		let p = e.homes, m = /* @__PURE__ */ new Set();
		if (!Array.isArray(p)) r.push(N("spot-homes-list", void 0, s));
		else if (p.length === 0) r.push(N("spot-no-home", { max: 200 }, s));
		else {
			p.length > 200 && r.push(N("spot-homes-many", { max: 200 }, s));
			for (let { x: e, y: n, index: a } of he(p.slice(0, 200), s, "spot-home", r)) {
				let c = [s, ["spot-home", a]], l = {
					x: e,
					y: n
				}, f = `${u},${e},${n}`;
				if (m.has(`${e},${n}`)) {
					r.push(N("spot-home-twice", l, ...c));
					continue;
				}
				if (m.add(`${e},${n}`), !d) continue;
				i.has(f) || r.push(N("spot-home-no-spawn", {
					...l,
					level: String(u)
				}, ...c));
				let p = o.get(f);
				p === void 0 ? o.set(f, t) : r.push(N("spot-home-taken", {
					...l,
					owner: p
				}, ...c));
			}
		}
		let h = e.pinned;
		if (h !== void 0) {
			if (!Array.isArray(h)) r.push(N("spot-pinned-list", void 0, s));
			else {
				let e = /* @__PURE__ */ new Set();
				for (let { x: t, y: n, index: i } of he(h, s, "spot-pinned", r)) e.has(`${t},${n}`) ? r.push(N("spot-pinned-twice", {
					x: t,
					y: n
				}, s, ["spot-pinned", i])) : m.has(`${t},${n}`) || r.push(N("spot-pinned-foreign", {
					x: t,
					y: n
				}, s, ["spot-pinned", i])), e.add(`${t},${n}`);
			}
		}
	}), r;
}
// ../../packages/shared/src/zone.ts
var _e = ["kind", "area"], ve = [
	"x0",
	"y0",
	"x1",
	"y1"
];
function ye(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function be(e, t, n) {
	if (!Array.isArray(e)) return [N("zone-list")];
	let r = [];
	return e.forEach((e, i) => {
		let a = ["zone", i], o = [a, ["zone-area"]];
		if (!ye(e)) {
			r.push(N("not-object", void 0, a));
			return;
		}
		for (let t of Object.keys(e)) _e.includes(t) || r.push(N("key-unknown", { key: t }, a));
		e.kind !== "protection" && r.push(N("zone-kind", void 0, a));
		let s = e.area;
		if (!ye(s)) {
			r.push(N("zone-area-object", void 0, a));
			return;
		}
		for (let e of Object.keys(s)) ve.includes(e) || r.push(N("key-unknown", { key: e }, ...o));
		let c = !0;
		for (let e of ve) typeof s[e] == "number" && Number.isInteger(s[e]) || (r.push(N("zone-whole", { field: e }, ...o)), c = !1);
		if (!c) return;
		let { x0: l, y0: u, x1: d, y1: f } = s;
		(l > d || u > f) && r.push(N("zone-order", void 0, ...o)), Number.isFinite(t) && Number.isFinite(n) && (l < 0 || u < 0 || d >= t || f >= n) && r.push(N("zone-inside", {
			width: t,
			height: n
		}, ...o));
	}), r;
}
var xe = ["forge", "loom"], Se = [
	"north",
	"south",
	"west",
	"east"
], Ce = [
	"embers",
	"low",
	"high"
], we = [
	"north",
	"east",
	"south",
	"west"
];
function Te(e, t, n, r) {
	return e.level === r && t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1;
}
var Ee = "none", De = 2, Oe = 16, ke = [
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
], Ae = [
	"id",
	"kind",
	"x",
	"y",
	"level",
	"facing",
	"push"
];
function je(e, t, n, r) {
	if (!Number.isInteger(t) || !Number.isInteger(n) || !Number.isInteger(r)) return 1;
	let i = e.levels[t];
	return i === void 0 || n < 0 || r < 0 || n >= e.widthTiles || r >= e.heightTiles ? 1 : i[r * e.widthTiles + n] ?? 1;
}
function P(e, t, n, r, i) {
	if (r < 0 || i < 0 || r >= e.widthChunks * 16 || i >= e.heightChunks * 16) return 0;
	let a = e.levels[t]?.layers[n];
	if (a === void 0) return 0;
	let o = Math.floor(r / 16), s = Math.floor(i / 16), c = a[s * e.widthChunks + o];
	if (c == null) return 0;
	let l = c[(i - s * 16) * 16 + (r - o * 16)];
	return l === void 0 ? 0 : l;
}
function Me(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map();
	for (let e of t.tiles) e.fire !== void 0 && le[e.fire] > 0 && _.set(e.id, le[e.fire]), e.walkCost !== void 0 && g.set(e.id, e.walkCost), e.swing !== void 0 && h.set(e.id, Se.indexOf(e.swing) + 1), e.herb !== void 0 && p.set(e.id, { item: e.herb }), e.node !== void 0 && p.set(e.id, {
		item: e.node.item,
		trade: e.node.trade,
		regrowMs: e.node.regrowMs
	}), e.workplace !== void 0 && m.set(e.id, e.workplace === !0 ? "alchemy" : e.workplace), n.set(e.id, e.blocks), e.movable === !0 && i.add(e.id), e.container === !0 && a.add(e.id), e.container === !0 && e.quest === !0 && o.add(e.id), e.bed === !0 && s.add(e.id), e.depot === !0 && c.add(e.id), e.gate === !0 && l.add(e.id), e.stall === !0 && u.add(e.id), e.mailbox === !0 && d.add(e.id), e.passable === !0 && f.add(e.id), e.opens !== void 0 && r.set(e.id, e.opens);
	let v = e.widthChunks * 16, y = e.heightChunks * 16, b = [], x = [], S = [], C = [], w = [], T = [];
	for (let t = 0; t < e.levels.length; t += 1) {
		let i = new Uint8Array(v * y), E = new Uint8Array(v * y), D = new Uint8Array(v * y).fill(100), O = new Uint8Array(v * y);
		for (let b = 0; b < y; b += 1) for (let y = 0; y < v; y += 1) {
			let x = P(e, t, 0, y, b), S = n.get(x);
			D[b * v + y] = g.get(x) ?? 100;
			let C = P(e, t, 1, y, b), k = n.get(C), A = r.get(C);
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
		let r = n.get(P(e, t.level, 0, t.x, t.y)), a = P(e, t.level, 1, t.x, t.y);
		return r === !1 && (n.get(a) !== !0 || i.has(a));
	}, D = e.markers.stairs.filter((e) => E(e.to)), O = e.markers.portals.filter((t) => t.toMap === e.name && E(t.to)), k = (t, n, r) => Number.isInteger(t) && Number.isInteger(n) && Number.isInteger(r) && r >= 0 && r < e.levels.length && t >= 0 && n >= 0 && t < v && n < y, A = (e.markers.gates ?? []).filter((t) => k(t.x, t.y, t.level) && l.has(P(e, t.level, 1, t.x, t.y)) && t.to.length > 0 && t.to.every(E) && (t.rooms === void 0 || t.rooms.length === t.to.length && t.rooms.every((e) => k(e.x0, e.y0, e.level) && k(e.x1, e.y1, e.level) && e.x0 <= e.x1 && e.y0 <= e.y1) && t.rooms.every((e, n) => {
		let r = t.to[n];
		return r.level === e.level && r.x >= e.x0 && r.x <= e.x1 && r.y >= e.y0 && r.y <= e.y1;
	}))), j = e.markers.closed, ee = j === void 0 ? e.markers.houses : e.markers.houses?.filter((e) => Pe(j, {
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
	}, M = g.size === 0 ? ne : {
		...ne,
		costs: S
	}, re = _.size === 0 ? M : {
		...M,
		fires: C
	}, ie = O.length === 0 ? re : {
		...re,
		portals: O
	}, ae = w.length === 0 ? ie : {
		...ie,
		herbs: w
	}, oe = T.length === 0 ? ae : {
		...ae,
		workplaces: T
	}, se = A.length === 0 ? oe : {
		...oe,
		gates: A
	}, ce = te.length === 0 ? se : {
		...se,
		arrivals: te
	}, ue = ee === void 0 ? ce : {
		...ce,
		houses: ee
	}, N = e.markers.dungeons, de = N === void 0 || N.length === 0 ? ue : {
		...ue,
		dungeons: N
	}, fe = e.markers.towns;
	return fe === void 0 || fe.length === 0 ? de : {
		...de,
		towns: fe
	};
}
function Ne(e, t, n) {
	return (e ?? []).find((e) => t >= e.area.x0 && t <= e.area.x1 && n >= e.area.y0 && n <= e.area.y1)?.id ?? "none";
}
function Pe(e, { x: t, y: n, level: r }) {
	return e?.find((e) => e.areas.some((e) => t >= e.x0 && t <= e.x1 && n >= e.y0 && n <= e.y1 && (e.level ?? r) === r));
}
function Fe(e, t, n, r) {
	let i = (e) => e.level === t && e.x === n && e.y === r;
	return (e.stairs ?? []).find(i) ?? (e.portals ?? []).find(i);
}
function F(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function I(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function L(e) {
	return typeof e == "string" && e.length > 0;
}
function Ie(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
var Le = 100, Re = 1e3;
function R(e) {
	return e.length > Le;
}
function ze(e, t, n, r) {
	let { x0: i, y0: a, x1: o, y1: s } = r, c = (r, i) => t.get(P(e, n, 0, r, i))?.blocks === !1, l = (r, i) => c(r, i) && t.get(P(e, n, 1, r, i))?.blocks !== !0, u = 0;
	for (let r = a; r <= s; r += 1) for (let d = i; d <= o; d += 1) if ((d === i || d === o || r === a || r === s) && t.get(P(e, n, 1, d, r))?.opens === "door" && c(d, r) && (u += 1, d === i ? l(d - 1, r) : d === o ? l(d + 1, r) : l(d, r + (r === a ? -1 : 1)))) return null;
	return u === 0 ? "door" : "outside";
}
function z(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(N("key-unknown", { key: i }, ...n));
}
function Be(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	if (!F(e)) return t.push(N("tiles-file-not-object")), r;
	z(e, ["format", "tiles"], [["tiles-file"]], t), e.format !== 1 && t.push(N("tiles-format"));
	let i = e.tiles;
	if (!Array.isArray(i)) return t.push(N("tiles-list")), r;
	let a = /* @__PURE__ */ new Set();
	return i.forEach((e, i) => {
		if (R(t)) return;
		if (!F(e)) {
			t.push(N("tile-entry-not-object", { index: i }));
			return;
		}
		let o = e.id, s = I(o) ? ["tile-type", o] : ["tile-entry", i];
		z(e, /* @__PURE__ */ "id.name.image.layer.blocks.opens.openImage.swing.container.bed.herb.pickedImage.workplace.node.depot.gate.stall.mailbox.walkCost.movable.item.pushTool.joined.turnsTo.quest.shutImage.torch.outImage.passable.raises.sittable.flat.glow.burned.fire.barred".split("."), [s], t);
		let c = !0;
		!I(o) || o < 1 ? (t.push(N("tile-id", void 0, s)), c = !1) : a.has(o) ? (t.push(N("id-repeated", void 0, s)), c = !1) : a.add(o);
		let l = e.layer;
		l !== 0 && l !== 1 && l !== 3 && (t.push(N("tile-layer", void 0, s)), c = !1);
		let u = e.blocks;
		typeof u == "boolean" ? l === 3 && u && (t.push(N("tile-layer3-blocks", void 0, s)), c = !1) : (t.push(N("tile-blocks", void 0, s)), c = !1), L(e.name) || (t.push(N("name-required", void 0, s)), c = !1), L(e.image) || (t.push(N("tile-image", void 0, s)), c = !1);
		let d = e.opens;
		d === void 0 ? e.openImage !== void 0 && (t.push(N("tile-open-image-only", void 0, s)), c = !1) : d !== "door" && d !== "window" ? (t.push(N("tile-opens", void 0, s)), c = !1) : (l !== 1 && (t.push(N("tile-opens-layer", void 0, s)), c = !1), u !== !0 && (t.push(N("tile-opens-blocks", void 0, s)), c = !1), L(e.openImage) || (t.push(N("tile-open-image", void 0, s)), c = !1));
		let f = e.swing;
		f !== void 0 && (Se.some((e) => e === f) ? d !== "door" && (t.push(N("tile-swing-door", void 0, s)), c = !1) : (t.push(N("tile-swing", void 0, s)), c = !1));
		let p = e.container;
		p !== void 0 && (p === !0 ? l === 1 ? u === !0 ? d !== void 0 && (t.push(N("tile-container-opens", void 0, s)), c = !1) : (t.push(N("tile-container-blocks", void 0, s)), c = !1) : (t.push(N("tile-container-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "container" }, s)), c = !1));
		let m = e.bed;
		m !== void 0 && (m === !0 ? l === 1 ? u === !0 ? d === void 0 ? p !== void 0 && (t.push(N("tile-bed-container", void 0, s)), c = !1) : (t.push(N("tile-bed-opens", void 0, s)), c = !1) : (t.push(N("tile-bed-blocks", void 0, s)), c = !1) : (t.push(N("tile-bed-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "bed" }, s)), c = !1));
		let h = e.depot;
		h !== void 0 && (h === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace
		].some((e) => e !== void 0) && (t.push(N("tile-depot-roles", void 0, s)), c = !1) : (t.push(N("tile-depot-blocks", void 0, s)), c = !1) : (t.push(N("tile-depot-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "depot" }, s)), c = !1));
		let g = e.gate;
		g !== void 0 && (g === !0 ? l === 1 ? u === !0 ? [
			d,
			p,
			m,
			e.herb,
			e.node,
			e.workplace,
			e.depot
		].some((e) => e !== void 0) && (t.push(N("tile-gate-roles", void 0, s)), c = !1) : (t.push(N("tile-gate-blocks", void 0, s)), c = !1) : (t.push(N("tile-gate-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "gate" }, s)), c = !1));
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
		].some((e) => e !== void 0) && (t.push(N("tile-stall-roles", void 0, s)), c = !1) : (t.push(N("tile-stall-blocks", void 0, s)), c = !1) : (t.push(N("tile-stall-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "stall" }, s)), c = !1));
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
		].some((e) => e !== void 0) && (t.push(N("tile-mailbox-roles", void 0, s)), c = !1) : (t.push(N("tile-mailbox-blocks", void 0, s)), c = !1) : (t.push(N("tile-mailbox-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "mailbox" }, s)), c = !1));
		let y = e.walkCost;
		y !== void 0 && (!I(y) || y < 50 || y > 250 ? (t.push(N("whole-range", {
			field: "walkCost",
			min: 50,
			max: 250
		}, s)), c = !1) : l === 0 ? u !== !1 && (t.push(N("tile-walk-cost-blocks", void 0, s)), c = !1) : (t.push(N("tile-walk-cost-layer", void 0, s)), c = !1));
		let b = e.herb, x = e.workplace, S = e.node;
		S !== void 0 && (F(S) ? (z(S, [
			"trade",
			"item",
			"regrowMs"
		], [s, ["tile-node"]], t), re.some((e) => e === S.trade) || (t.push(N("tile-node-trade", { list: re.join(", ") }, s)), c = !1), L(S.item) || (t.push(N("tile-node-item", void 0, s)), c = !1), (!I(S.regrowMs) || S.regrowMs < 1) && (t.push(N("tile-node-regrow", void 0, s)), c = !1)) : (t.push(N("tile-node-object", void 0, s)), c = !1)), S !== void 0 && !L(e.pickedImage) && (t.push(N("tile-node-picked-image", void 0, s)), c = !1), b === void 0 ? e.pickedImage !== void 0 && S === void 0 && (t.push(N("tile-picked-image-only", void 0, s)), c = !1) : (L(b) || (t.push(N("tile-item-id", { field: "herb" }, s)), c = !1), L(e.pickedImage) || (t.push(N("tile-herb-picked-image", void 0, s)), c = !1)), x !== void 0 && x !== !0 && !xe.some((e) => e === x) && (t.push(N("tile-workplace", void 0, s)), c = !1), (b !== void 0 || x !== void 0 || S !== void 0) && (l === 1 ? u !== !0 && (t.push(N("tile-herb-blocks", void 0, s)), c = !1) : (t.push(N("tile-herb-layer", void 0, s)), c = !1), [
			d,
			p,
			m,
			b,
			S,
			x
		].filter((e) => e !== void 0).length > 1 && (t.push(N("tile-one-role", void 0, s)), c = !1));
		let C = e.quest;
		C !== void 0 && (C === !0 ? p !== !0 && (t.push(N("tile-quest-container", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "quest" }, s)), c = !1));
		let w = e.movable;
		w !== void 0 && (w === !0 ? l === 1 ? [
			d,
			g,
			h,
			b,
			S,
			C
		].some((e) => e !== void 0) ? (t.push(N("tile-movable-roles", void 0, s)), c = !1) : _ === void 0 ? v !== void 0 && (t.push(N("tile-movable-mailbox", void 0, s)), c = !1) : (t.push(N("tile-movable-stall", void 0, s)), c = !1) : (t.push(N("tile-movable-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "movable" }, s)), c = !1));
		let T = e.joined;
		T !== void 0 && (Se.some((e) => e === T) ? l !== 1 && (t.push(N("tile-joined-layer", void 0, s)), c = !1) : (t.push(N("tile-joined", void 0, s)), c = !1));
		let E = e.turnsTo;
		E !== void 0 && (!I(E) || E < 1) && (t.push(N("tile-turns-to", void 0, s)), c = !1);
		let D = e.item;
		D !== void 0 && (L(D) ? w === !0 ? T !== void 0 && (t.push(N("tile-item-joined", void 0, s)), c = !1) : (t.push(N("tile-item-movable", void 0, s)), c = !1) : (t.push(N("tile-item-id", { field: "item" }, s)), c = !1));
		let O = e.pushTool;
		O !== void 0 && (L(O) ? w === !0 ? n !== void 0 && !n.some((e) => e.id === O) && (t.push(N("tile-push-tool-item", { item: O }, s)), c = !1) : (t.push(N("tile-push-tool-movable", void 0, s)), c = !1) : (t.push(N("tile-item-id", { field: "pushTool" }, s)), c = !1));
		let k = e.shutImage;
		k !== void 0 && (L(k) ? d !== "window" && (t.push(N("tile-shut-image-window", void 0, s)), c = !1) : (t.push(N("string-required", { field: "shutImage" }, s)), c = !1));
		let A = e.torch, j = e.outImage;
		A === void 0 ? j !== void 0 && (t.push(N("tile-out-image-only", void 0, s)), c = !1) : (A !== "standing" && A !== "south" && A !== "east" ? (t.push(N("tile-torch", void 0, s)), c = !1) : ((l !== 1 || u !== !0) && (t.push(N("tile-torch-layer", void 0, s)), c = !1), [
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
		].some((e) => e !== void 0) && (t.push(N("tile-torch-roles", void 0, s)), c = !1)), L(j) || (t.push(N("tile-torch-out-image", void 0, s)), c = !1));
		let ee = e.passable;
		ee !== void 0 && (ee === !0 ? w !== !0 && T === void 0 ? (t.push(N("tile-passable-kind", void 0, s)), c = !1) : [
			p,
			d,
			m,
			_,
			v,
			C,
			A
		].some((e) => e !== void 0) && (t.push(N("tile-passable-roles", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "passable" }, s)), c = !1));
		let te = e.sittable;
		te !== void 0 && (we.some((e) => e === te) ? ee !== !0 && (t.push(N("tile-sittable-passable", void 0, s)), c = !1) : (t.push(N("tile-sittable", void 0, s)), c = !1));
		let ne = e.raises;
		ne !== void 0 && (ne !== 1 && ne !== 2 && ne !== 3 ? (t.push(N("tile-raises", void 0, s)), c = !1) : l !== 1 && (t.push(N("tile-raises-layer", void 0, s)), c = !1));
		let M = e.flat;
		M !== void 0 && (M === !0 ? l !== 1 || u !== !1 ? (t.push(N("tile-flat-layer", void 0, s)), c = !1) : (w !== void 0 || ne !== void 0 || T !== void 0) && (t.push(N("tile-flat-roles", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "flat" }, s)), c = !1));
		let ie = e.glow;
		ie !== void 0 && (!I(ie) || ie < 1 || ie > 4) && (t.push(N("whole-range", {
			field: "glow",
			min: 1,
			max: 4
		}, s)), c = !1);
		let ae = e.fire;
		ae !== void 0 && (Ce.includes(ae) ? (l !== 1 || u !== !1) && (t.push(N("tile-fire-layer", void 0, s)), c = !1) : (t.push(N("tile-fire", void 0, s)), c = !1));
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
		].includes(e)) || d !== void 0 && d !== "window") && (t.push(N("tile-barred-roles", void 0, s)), c = !1) : (t.push(N("tile-barred-blocks", void 0, s)), c = !1) : (t.push(N("tile-barred-layer", void 0, s)), c = !1) : (t.push(N("tile-true-when-present", { field: "barred" }, s)), c = !1));
		let se = e.burned;
		se !== void 0 && (!I(se) || se < 1 ? (t.push(N("tile-burned-id", void 0, s)), c = !1) : [
			w,
			p,
			d,
			m
		].some((e) => e !== void 0) && (t.push(N("tile-burned-roles", void 0, s)), c = !1)), c && I(o) && r.set(o, e);
	}), Ke(i, t), Ue(i, t), r;
}
var Ve = ["layer", "blocks"], He = [
	"movable",
	"container",
	"opens",
	"bed"
];
function Ue(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) F(t) && I(t.id) && !n.has(t.id) && n.set(t.id, t);
	for (let [e, r] of n) {
		let i = r.burned;
		if (!I(i) || i < 1 || R(t)) continue;
		let a = n.get(i);
		if (a === void 0) t.push(N("tile-burned-missing", { to: i }, ["tile-type", e]));
		else {
			for (let n of Ve) a[n] !== r[n] && t.push(N("tile-burned-alike", {
				to: i,
				field: n
			}, ["tile-type", e]));
			He.some((e) => a[e] !== void 0) && t.push(N("tile-burned-twin-roles", { to: i }, ["tile-type", e]));
		}
	}
}
var We = [
	"layer",
	"blocks",
	"movable",
	"container",
	"item",
	"passable",
	"raises"
], Ge = /* @__PURE__ */ new Map([
	["east", "south"],
	["south", "east"],
	["west", "north"],
	["north", "west"]
]);
function Ke(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	for (let t of e) if (F(t) && I(t.id) && !n.has(t.id)) {
		n.set(t.id, t);
		let e = t.turnsTo;
		I(e) && e >= 1 && r.set(t.id, e);
	}
	let i = /* @__PURE__ */ new Map();
	for (let [e, a] of [...r]) n.has(a) ? i.set(a, [...i.get(a) ?? [], e]) : (t.push(N("tile-turns-missing", { to: a }, ["tile-type", e])), r.delete(e));
	for (let [e, n] of i) n.length > 1 && t.push(N("tile-turns-twice", {
		first: n[0],
		second: n[1]
	}, ["tile-type", e]));
	let a = /* @__PURE__ */ new Set();
	for (let e of r.keys()) {
		if (a.has(e) || R(t)) continue;
		let i = [e], o = r.get(e);
		for (let t = 0; t <= r.size && o !== e && r.has(o); t += 1) i.push(o), o = r.get(o);
		if (o !== e) {
			r.has(o) || t.push(N("tile-turns-open", { end: o }, ["tile-type", e]));
			continue;
		}
		if (i.forEach((e) => a.add(e)), i.length !== 2 && i.length !== 4) {
			t.push(i.length === 1 ? N("tile-turns-cycle-one", void 0, ["tile-type", e]) : N("tile-turns-cycle-many", { count: i.length }, ["tile-type", e]));
			continue;
		}
		let s = n.get(e);
		for (let r of i.slice(1)) for (let i of We) n.get(r)[i] !== s[i] && t.push(N("tile-turns-alike", {
			start: e,
			field: i
		}, ["tile-type", r]));
		for (let e of i) {
			let i = r.get(e), a = n.get(e).joined, o = n.get(i).joined;
			if (a === void 0 != (o === void 0)) {
				t.push(N("tile-turns-joined-both", { to: i }, ["tile-type", e]));
				break;
			}
			if (typeof a == "string" && Ge.get(a) !== o) {
				t.push(N("tile-turns-joined-swap", {
					to: i,
					side: String(o)
				}, ["tile-type", e]));
				break;
			}
		}
	}
}
function qe(e, t, n, r) {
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
function Je(e, t, n) {
	if (!Array.isArray(e)) return [N("map-towns-list")];
	let r = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = [];
	return e.forEach((e, s) => {
		let c = ["town", s];
		if (!F(e)) {
			r.push(N("not-object", void 0, c));
			return;
		}
		z(e, [
			"id",
			"name",
			"area"
		], [c], r);
		let l = e.id;
		Ie(l) ? l === "none" ? r.push(N("map-town-id-reserved", { id: Ee }, c)) : _(l) === null ? i.has(l) ? r.push(N("map-town-id-twice", void 0, c)) : i.add(l) : r.push(N("map-town-id-held", { id: l }, c)) : r.push(N("map-slug", { field: "id" }, c));
		let u = e.name, d = typeof u == "string" ? Array.from(u).length : 0;
		typeof u != "string" || d < De || d > Oe || u !== u.trim() ? r.push(N("map-town-name", {
			min: De,
			max: Oe
		}, c)) : a.has(u.toLowerCase()) ? r.push(N("map-town-name-twice", void 0, c)) : a.add(u.toLowerCase());
		let f = e.area;
		if (!F(f) || ![
			"x0",
			"y0",
			"x1",
			"y1"
		].every((e) => I(f[e]))) {
			r.push(N("map-area", void 0, c));
			return;
		}
		z(f, [
			"x0",
			"y0",
			"x1",
			"y1"
		], [c, ["area"]], r);
		let { x0: p, y0: m, x1: h, y1: g } = f;
		if (p > h || m > g) r.push(N("map-area-order", void 0, c));
		else if (p < 0 || m < 0 || h >= t || g >= n) r.push(N("map-area-outside", void 0, c));
		else {
			let e = o.find((e) => p <= e.x1 && e.x0 <= h && m <= e.y1 && e.y0 <= g);
			e !== void 0 && r.push(N("map-town-overlap", { other: e.index }, c)), o.push({
				index: s,
				x0: p,
				y0: m,
				x1: h,
				y1: g
			});
		}
	}), r;
}
function Ye(e, t, n, r, i) {
	if (!Array.isArray(e)) return [N("map-closed-list")];
	let a = (Array.isArray(t) ? t : []).flatMap((e) => F(e) ? [e.id] : []), o = /* @__PURE__ */ new Set();
	return e.flatMap((e, t) => {
		let { id: s, to: c, areas: l, ...u } = F(e) ? e : {}, d = Ie(s) && s !== "none" && !a.includes(s) && !o.has(s) && a.includes(c) && Object.keys(u).length === 0 && Array.isArray(l) && l.length > 0 && l.every((e) => {
			let { x0: t, y0: a, x1: o, y1: s, level: c = 0, ...l } = F(e) ? e : {};
			return I(c) && c >= 0 && c < i && I(t) && I(a) && I(o) && I(s) && t >= 0 && a >= 0 && t <= o && a <= s && o < n && s < r && Object.keys(l).length === 0;
		});
		return o.add(s), Ie(s) && _(s) !== null ? [N("map-town-id-held", { id: s }, ["markers"])] : d ? [] : [N("map-closed-entry", { index: t })];
	});
}
function Xe(e, t, n, r, i) {
	for (let a = 0; a < r; a += 1) for (let r = n.y0; r <= n.y1; r += 1) for (let o = n.x0; o <= n.x1; o += 1) if (t.get(P(e, a, 1, o, r))?.[i] === !0) return {
		x: o,
		y: r,
		level: a
	};
}
function B(e, t, n, r = []) {
	return F(e) && z(e, [
		"x",
		"y",
		"level",
		...r
	], t, n), !F(e) || !I(e.x) || !I(e.y) || !I(e.level) ? (n.push(N("map-point-whole", void 0, ...t)), !1) : !0;
}
function V(e, t, n, r, i, a) {
	let o = !0;
	return (e.level < 0 || e.level >= i) && (a.push(N("map-level-missing", { level: e.level }, ...t)), o = !1), (e.x < 0 || e.y < 0 || e.x >= n || e.y >= r) && (a.push(N("map-tile-outside", {
		x: e.x,
		y: e.y
	}, ...t)), o = !1), o;
}
function Ze(e, t, n, r, i, a) {
	let o = [];
	return et(e, t, o, n, r, i, a), R(o) && (o.length = Le, o.push(N("map-too-many", { max: Le }))), o;
}
function Qe(e) {
	let t = F(e.markers) ? e.markers : {}, n = t.start, r = t.portals, i = t.stairs, a = t.gates, o = t.spawns, s = /* @__PURE__ */ new Map(), c = (e, t) => {
		F(e) && I(e.x) && I(e.y) && I(e.level) && s.set(`${e.level},${e.x},${e.y}`, t);
	};
	c(n, "map-on-start");
	for (let e of Array.isArray(r) ? r : []) c(e, "map-on-portal");
	for (let e of Array.isArray(i) ? i : []) c(e, "map-on-stairs");
	for (let e of Array.isArray(i) ? i : []) c(F(e) ? e.to : void 0, "map-on-stairs-landing");
	for (let t of Array.isArray(r) ? r : []) c(F(t) && t.toMap === e.name ? t.to : void 0, "map-on-portal-landing");
	for (let e of Array.isArray(a) ? a : []) for (let t of F(e) && Array.isArray(e.to) ? e.to : []) c(t, "map-on-gate-landing");
	let l = t.zones !== void 0 && be(t.zones, Infinity, Infinity).length === 0 ? t.zones : [], u = /* @__PURE__ */ new Set();
	for (let e of Array.isArray(t.npcs) ? t.npcs : []) F(e) && I(e.x) && I(e.y) && I(e.level) && u.add(`${e.level},${e.x},${e.y}`);
	let d = /* @__PURE__ */ new Map();
	return (Array.isArray(o) ? o : []).forEach((e, t) => {
		if (F(e) && I(e.x) && I(e.y) && I(e.level)) {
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
function $e(e, t, n, r, i, a, o, s, c) {
	let l = e, u = s >= 0 && c >= 0 && s < r && c < i, d = n && u ? t.get(P(l, o, 0, s, c)) : void 0, f = n && u ? t.get(P(l, o, 1, s, c)) : void 0, p = u && (!n || d !== void 0 && !d.blocks && !(f !== void 0 && f.blocks) && !ue(f)), m = `${o},${s},${c}`, h = a.taken.has(m) || a.spawnTiles.has(m) || a.npcTilesOf.has(m), g = a.zones.some((e) => s >= e.area.x0 && s <= e.area.x1 && c >= e.area.y0 && c <= e.area.y1);
	return !p || h || g;
}
function et(e, t, n, r, i, a, o) {
	let s = Be(t, n, a);
	if (!F(e)) {
		n.push(N("map-not-object"));
		return;
	}
	z(e, [
		"format",
		"name",
		"widthChunks",
		"heightChunks",
		"levels",
		"groundLevel",
		"markers"
	], [["map"]], n), e.format !== 1 && n.push(N("map-format")), Ie(e.name) || n.push(N("map-name"));
	let c = e.widthChunks, l = e.heightChunks, u = !0;
	for (let [e, t] of [["widthChunks", c], ["heightChunks", l]]) (!I(t) || t < 1 || t > 64) && (n.push(N("map-chunks-range", { field: e })), u = !1);
	let d = e.levels, f = !0;
	Array.isArray(d) && d.length !== 0 || (n.push(N("map-levels-list")), f = !1);
	let p = e.groundLevel;
	!I(p) || p < 0 || Array.isArray(d) && p >= d.length ? n.push(N("map-ground-level")) : Array.isArray(d) && (p > 8 && n.push(N("map-levels-below", {
		count: p,
		max: 8
	})), d.length - 1 - p > 8 && n.push(N("map-levels-above", {
		count: d.length - 1 - p,
		max: 8
	})));
	let m = n.length;
	if (u && Array.isArray(d)) {
		let e = c * l;
		d.forEach((t, r) => {
			if (R(n)) return;
			F(t) && z(t, ["layers"], [["map-level", r]], n);
			let i = F(t) ? t.layers : void 0;
			if (!F(i)) n.push(N("map-layers-missing", void 0, ["map-level", r])), f = !1;
			else {
				z(i, [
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
					Array.isArray(o) ? (o.length !== e && n.push(N("map-chunk-count", {
						count: o.length,
						expected: e
					}, ...a)), o.forEach((e, r) => {
						if (e === null || R(n)) return;
						if (!Array.isArray(e)) {
							n.push(N("map-chunk-not-list", void 0, ...a, ["map-chunk", r]));
							return;
						}
						if (e.length !== 256) {
							n.push(N("map-chunk-size", {
								count: e.length,
								expected: 256
							}, ...a, ["map-chunk", r]));
							return;
						}
						let i = !1;
						for (let o = 0; o < e.length && !R(n); o += 1) {
							let c = e[o];
							if (c === 0) continue;
							if (i = !0, !I(c) || c < 0) {
								n.push(N("map-tile-id-whole", void 0, ...a, ["map-chunk", r], ["map-chunk-tile", o]));
								continue;
							}
							let l = s.get(c);
							l === void 0 ? n.push(N("map-tile-type-unknown", { id: c }, ...a, ["map-chunk", r], ["map-chunk-tile", o])) : l.layer !== t && n.push(N("map-tile-type-layer", {
								id: c,
								layer: t,
								actual: l.layer
							}, ...a, ["map-chunk", r], ["map-chunk-tile", o]));
						}
						i || n.push(N("map-chunk-empty", void 0, ...a, ["map-chunk", r]));
					})) : (n.push(N("map-chunk-list-missing", void 0, ...a)), f = !1);
				}
			}
		});
	}
	let h = u && f && n.length === m, g = u ? c * 16 : 0, _ = u ? l * 16 : 0, v = Array.isArray(d) ? d.length : 0, y = e.markers;
	if (!F(y)) {
		n.push(N("map-markers-object"));
		return;
	}
	z(y, [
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
	if (B(b, [["start-marker"]], n) && u && V(b, [["start-marker"]], g, _, v, n) && h) {
		let t = {
			x: b.x,
			y: b.y,
			level: b.level
		}, r = e, i = s.get(P(r, b.level, 0, b.x, b.y)), a = s.get(P(r, b.level, 1, b.x, b.y));
		i === void 0 ? n.push(N("map-no-floor", t, ["start-marker"])) : i.blocks ? n.push(N("map-floor-blocked", t, ["start-marker"])) : a !== void 0 && a.blocks ? n.push(N("map-on-solid", t, ["start-marker"])) : ue(a) && n.push(N("map-on-fire", t, ["start-marker"]));
	}
	let x = y.stairs;
	if (!Array.isArray(x)) n.push(N("map-stairs-list"));
	else {
		let t = /* @__PURE__ */ new Map();
		x.forEach((e, n) => {
			if (F(e) && I(e.x) && I(e.y) && I(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let t of Array.isArray(y.portals) ? y.portals : []) F(t) && t.toMap === e.name && I(t.x) && I(t.y) && I(t.level) && r.add(`${t.level},${t.x},${t.y}`);
		x.forEach((i, a) => {
			if (R(n)) return;
			let o = ["stairs", a];
			if (!B(i, [o], n, ["to", "facing"]) || !u) return;
			let c = i.facing;
			c !== void 0 && !we.some((e) => e === c) && n.push(N("map-stairs-facing", void 0, o));
			let l = t.get(`${i.level},${i.x},${i.y}`);
			if (l !== void 0 && l !== a && n.push(N("map-stairs-same-tile", { first: l }, o)), V(i, [o], g, _, v, n) && h) {
				let t = {
					x: i.x,
					y: i.y,
					level: i.level
				}, r = e, a = s.get(P(r, i.level, 0, i.x, i.y)), c = s.get(P(r, i.level, 1, i.x, i.y));
				a === void 0 ? n.push(N("map-no-floor", t, o)) : a.blocks ? n.push(N("map-floor-blocked", t, o)) : c !== void 0 && c.blocks && n.push(N("map-on-solid", t, o));
			}
			let d = i.to;
			if (B(d, [o, ["target"]], n)) {
				if (V(d, [o, ["target"]], g, _, v, n) && h) {
					let t = {
						x: d.x,
						y: d.y,
						level: d.level
					}, r = s.get(P(e, d.level, 0, d.x, d.y)), i = s.get(P(e, d.level, 1, d.x, d.y));
					r === void 0 ? n.push(N("map-no-floor", t, o, ["target"])) : r.blocks ? n.push(N("map-floor-blocked", t, o, ["target"])) : i !== void 0 && i.blocks && n.push(N("map-on-solid", t, o, ["target"]));
				}
				Math.abs(d.level - i.level) !== 1 && n.push(N("map-stairs-target-level", {
					level: d.level,
					from: i.level
				}, o, ["target"])), t.has(`${d.level},${d.x},${d.y}`) && n.push(N("map-stairs-target-stairs", {
					x: d.x,
					y: d.y,
					level: d.level
				}, o, ["target"])), r.has(`${d.level},${d.x},${d.y}`) && n.push(N("map-target-portal", {
					x: d.x,
					y: d.y,
					level: d.level
				}, o, ["target"]));
			}
		});
	}
	let S = y.respawn;
	if (S !== void 0 && B(S, [["respawn-marker"]], n) && u && V(S, [["respawn-marker"]], g, _, v, n) && h) {
		let t = {
			x: S.x,
			y: S.y,
			level: S.level
		}, r = e, i = s.get(P(r, S.level, 0, S.x, S.y)), a = s.get(P(r, S.level, 1, S.x, S.y)), o = Array.isArray(x) && x.some((e) => F(e) && e.x === S.x && e.y === S.y && e.level === S.level);
		i === void 0 ? n.push(N("map-no-floor", t, ["respawn-marker"])) : i.blocks ? n.push(N("map-floor-blocked", t, ["respawn-marker"])) : a !== void 0 && a.blocks ? n.push(N("map-on-solid", t, ["respawn-marker"])) : ue(a) ? n.push(N("map-on-fire", t, ["respawn-marker"])) : o && n.push(N("map-on-stairs", t, ["respawn-marker"]));
	}
	let C = y.arrivals;
	if (C !== void 0 && !Array.isArray(C)) n.push(N("map-arrivals-list"));
	else if (C !== void 0) {
		let t = /* @__PURE__ */ new Set();
		C.forEach((r, i) => {
			if (R(n)) return;
			let a = ["arrival", i];
			if (!F(r)) {
				n.push(N("not-object", void 0, a));
				return;
			}
			z(r, [
				"id",
				"x",
				"y",
				"level"
			], [a], n);
			let o = r.id;
			Ie(o) ? t.has(o) ? n.push(N("map-arrival-id-twice", void 0, a)) : t.add(o) : n.push(N("map-slug", { field: "id" }, a));
			let c = r.x, l = r.y, d = r.level;
			if (!I(c) || !I(l) || !I(d)) {
				n.push(N("map-point-whole", void 0, a));
				return;
			}
			if (!u || !V({
				x: c,
				y: l,
				level: d
			}, [a], g, _, v, n) || !h) return;
			let f = {
				x: c,
				y: l,
				level: d
			}, p = e, m = s.get(P(p, d, 0, c, l)), b = s.get(P(p, d, 1, c, l)), S = (e) => Array.isArray(e) && e.some((e) => F(e) && e.x === c && e.y === l && e.level === d);
			m === void 0 ? n.push(N("map-no-floor", f, a)) : m.blocks ? n.push(N("map-floor-blocked", f, a)) : b !== void 0 && b.blocks ? n.push(N("map-on-solid", f, a)) : ue(b) ? n.push(N("map-on-fire", f, a)) : S(x) ? n.push(N("map-on-stairs", f, a)) : S(y.portals) && n.push(N("map-on-portal", f, a));
		});
	}
	let w = y.houses;
	if (w !== void 0 && !Array.isArray(w)) n.push(N("map-houses-list"));
	else if (w !== void 0) {
		w.length > Re && n.push(N("map-houses-many", { max: Re }));
		let t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), i = [];
		w.forEach((a, o) => {
			if (R(n)) return;
			let c = ["house", o];
			if (!F(a)) {
				n.push(N("not-object", void 0, c));
				return;
			}
			z(a, [
				"id",
				"price",
				"sign",
				"area",
				"island"
			], [c], n), a.island !== void 0 && !Ie(a.island) && n.push(N("map-slug", { field: "island" }, c)), Ie(a.id) ? t.has(a.id) ? n.push(N("map-house-id-twice", void 0, c)) : t.add(a.id) : n.push(N("map-slug", { field: "id" }, c));
			let l = a.price;
			(!I(l) || l < 1 || l > 1e6) && n.push(N("map-house-price", void 0, c));
			let d = a.area, f;
			if (!F(d) || ![
				"x0",
				"y0",
				"x1",
				"y1"
			].every((e) => I(d[e]))) n.push(N("map-area", void 0, c));
			else {
				z(d, [
					"x0",
					"y0",
					"x1",
					"y1"
				], [c, ["area"]], n);
				let e = d.x0, t = d.y0, r = d.x1, i = d.y1;
				e > r || t > i ? n.push(N("map-area-order", void 0, c)) : u && (e < 0 || t < 0 || r >= g || i >= _) ? n.push(N("map-area-outside", void 0, c)) : f = {
					x0: e,
					y0: t,
					x1: r,
					y1: i
				};
			}
			let p = a.sign;
			if (B(p, [c, ["house-sign"]], n)) {
				let t = `${p.level},${p.y},${p.x}`;
				if (r.has(t) && n.push(N("map-house-sign-twice", void 0, c)), r.add(t), f !== void 0) {
					let { x0: e, y0: t, x1: r, y1: a } = f, s = i.find((n) => e <= n.x1 && n.x0 <= r && t <= n.y1 && n.y0 <= a);
					s !== void 0 && n.push(N("map-house-overlap", { other: s.index }, c)), i.push({
						index: o,
						...f
					});
				}
				if (f !== void 0 && u && h) {
					let t = Xe(e, s, f, v, "depot");
					t !== void 0 && n.push(N("map-house-holds-depot", {
						x: t.x,
						y: t.y,
						level: t.level
					}, c));
					let r = Xe(e, s, f, v, "stall");
					r !== void 0 && n.push(N("map-house-holds-stall", {
						x: r.x,
						y: r.y,
						level: r.level
					}, c));
					let i = Xe(e, s, f, v, "mailbox");
					i !== void 0 && n.push(N("map-house-holds-mailbox", {
						x: i.x,
						y: i.y,
						level: i.level
					}, c));
				}
				if (u && V(p, [c, ["house-sign"]], g, _, v, n) && h) {
					let t = P(e, p.level, 1, p.x, p.y), r = s.get(t);
					t === 0 || (r === void 0 || !r.blocks ? n.push(N("map-sign-solid", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : r.opens !== void 0 || r.container === !0 || r.bed === !0 ? n.push(N("map-sign-door", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : r.depot === !0 ? n.push(N("map-sign-depot", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])) : (r.herb !== void 0 || r.node !== void 0 || r.workplace !== void 0) && n.push(N("map-sign-herb", {
						x: p.x,
						y: p.y,
						level: p.level
					}, c, ["house-sign"])));
					let i = f === void 0 ? null : ze(e, s, p.level, f);
					i === "door" ? n.push(N("map-house-no-door", void 0, c)) : i === "outside" && n.push(N("map-house-no-door-outside", void 0, c));
				}
			}
		});
	}
	if (y.zones !== void 0) for (let e of be(y.zones, u ? g : Infinity, u ? _ : Infinity)) {
		if (R(n)) break;
		n.push(e);
	}
	let T = [];
	if (y.closed !== void 0) {
		let e = Ye(y.closed, y.towns, u ? g : Infinity, u ? _ : Infinity, v);
		n.push(...e), e.length === 0 && (T = y.closed, [b, y.respawn].some((e) => F(e) && Pe(T, e) !== void 0) && n.push(N("map-closed-wake")));
	}
	if (y.towns !== void 0) {
		let t = Je(y.towns, u ? g : Infinity, u ? _ : Infinity);
		for (let e of t) {
			if (R(n)) break;
			n.push(e);
		}
		if (t.length === 0 && y.towns.length > 0 && u) {
			let t = [...y.towns, ...T.flatMap((e) => e.areas.map((t) => ({
				id: e.id,
				name: e.id,
				area: t
			})))];
			if (F(b) && I(b.x) && I(b.y) && Ne(t, b.x, b.y) === "none" && n.push(N("map-start-no-town", void 0, ["start-marker"])), Array.isArray(w) && w.forEach((e, r) => {
				let i = F(e) ? e.area : void 0;
				if (F(i) && [
					"x0",
					"y0",
					"x1",
					"y1"
				].every((e) => I(i[e]))) {
					let e = (e, n) => Ne(t, e, n), a = /* @__PURE__ */ new Set([
						e(i.x0, i.y0),
						e(i.x1, i.y0),
						e(i.x0, i.y1),
						e(i.x1, i.y1)
					]);
					(a.size !== 1 || a.has("none")) && n.push(N("map-house-not-in-town", void 0, ["house", r]));
				}
			}), h) for (let [r, i] of [
				["depot", "map-depot-no-town"],
				["stall", "map-stall-no-town"],
				["mailbox", "map-mailbox-no-town"]
			]) for (let a of qe(e, s, v, r)) Ne(t, a.x, a.y) === "none" && !R(n) && n.push(N(i, {
				x: a.x,
				y: a.y,
				level: a.level
			}));
		}
	}
	if (y.spots !== void 0) for (let e of ge(y.spots, y.spawns, v)) {
		if (R(n)) break;
		n.push(e);
	}
	let E = y.portals;
	if (!Array.isArray(E)) n.push(N("map-portals-list"));
	else {
		let t = /* @__PURE__ */ new Map();
		E.forEach((e, n) => {
			if (F(e) && I(e.x) && I(e.y) && I(e.level)) {
				let r = `${e.level},${e.x},${e.y}`;
				t.has(r) || t.set(r, n);
			}
		});
		let r = /* @__PURE__ */ new Set();
		for (let e of Array.isArray(x) ? x : []) F(e) && I(e.x) && I(e.y) && I(e.level) && r.add(`${e.level},${e.x},${e.y}`);
		let i = (t, r) => {
			let i = e, a = {
				x: t.x,
				y: t.y,
				level: t.level
			}, o = s.get(P(i, t.level, 0, t.x, t.y)), c = s.get(P(i, t.level, 1, t.x, t.y));
			o === void 0 ? n.push(N("map-no-floor", a, ...r)) : o.blocks ? n.push(N("map-floor-blocked", a, ...r)) : c !== void 0 && c.blocks && n.push(N("map-on-solid", a, ...r));
		};
		E.forEach((a, o) => {
			if (R(n)) return;
			let s = ["portal", o];
			if (!B(a, [s], n, ["toMap", "to"])) return;
			let c = u && V(a, [s], g, _, v, n), l = a;
			Ie(l.toMap) || n.push(N("map-slug", { field: "toMap" }, s));
			let d = l.to, f = B(d, [s, ["target"]], n);
			if (f && (d.x < 0 || d.y < 0 || d.level < 0) && n.push(N("map-portal-target-negative", void 0, s, ["target"])), l.toMap !== e.name) return;
			let p = `${a.level},${a.x},${a.y}`, m = t.get(p);
			if (m !== void 0 && m !== o && n.push(N("map-portal-same-tile", { first: m }, s)), r.has(p) && n.push(N("map-portal-on-stairs", void 0, s)), c && h && i(a, [s]), f) {
				u && V(d, [s, ["target"]], g, _, v, n) && h && i(d, [s, ["target"]]);
				let e = `${d.level},${d.x},${d.y}`;
				r.has(e) && n.push(N("map-target-stairs", {
					x: d.x,
					y: d.y,
					level: d.level
				}, s, ["target"])), t.has(e) && n.push(N("map-target-portal", {
					x: d.x,
					y: d.y,
					level: d.level
				}, s, ["target"]));
			}
		});
	}
	let D = y.gates;
	if (D !== void 0 && !Array.isArray(D)) n.push(N("map-gates-list"));
	else if (D !== void 0) {
		let t = /* @__PURE__ */ new Set();
		for (let e of [...Array.isArray(x) ? x : [], ...Array.isArray(E) ? E : []]) F(e) && I(e.x) && I(e.y) && I(e.level) && t.add(`${e.level},${e.x},${e.y}`);
		let r = [];
		D.forEach((i, a) => {
			if (R(n)) return;
			let o = ["gate", a];
			if (!B(i, [o], n, ["to", "rooms"])) return;
			let c = i;
			u && V(i, [o], g, _, v, n) && h && s.get(P(e, i.level, 1, i.x, i.y))?.gate !== !0 && n.push(N("map-gate-no-tile", {
				x: i.x,
				y: i.y,
				level: i.level
			}, o));
			let l = c.to, d = 0;
			!Array.isArray(l) || l.length === 0 ? n.push(N("map-gate-to-list", void 0, o)) : (d = l.length, l.forEach((r, i) => {
				let a = [o, ["gate-target", i]];
				if (B(r, a, n)) {
					if (u && V(r, a, g, _, v, n) && h) {
						let t = {
							x: r.x,
							y: r.y,
							level: r.level
						}, i = s.get(P(e, r.level, 0, r.x, r.y)), o = s.get(P(e, r.level, 1, r.x, r.y));
						i === void 0 ? n.push(N("map-no-floor", t, ...a)) : i.blocks ? n.push(N("map-floor-blocked", t, ...a)) : o !== void 0 && o.blocks && n.push(N("map-on-solid", t, ...a));
					}
					t.has(`${r.level},${r.x},${r.y}`) && n.push(N("map-gate-jump", {
						x: r.x,
						y: r.y,
						level: r.level
					}, ...a));
				}
			}));
			let f = c.rooms;
			if (f === void 0) return;
			if (!Array.isArray(f)) {
				n.push(N("map-gate-rooms-list", void 0, o));
				return;
			}
			d > 0 && f.length !== d && n.push(N("map-gate-rooms-count", {
				places: d,
				rooms: f.length
			}, o));
			let p = -1, m = -1;
			f.forEach((e, t) => {
				let i = [o, ["gate-room", t]];
				if (!F(e)) {
					n.push(N("not-object", void 0, ...i));
					return;
				}
				z(e, [
					"x0",
					"y0",
					"x1",
					"y1",
					"level"
				], i, n);
				let { x0: s, y0: c, x1: d, y1: f, level: h } = e;
				if (!I(s) || !I(c) || !I(d) || !I(f) || !I(h)) {
					n.push(N("map-box-whole", void 0, ...i));
					return;
				}
				if (s > d || c > f) {
					n.push(N("map-box-order", void 0, ...i));
					return;
				}
				if (u && (h < 0 || h >= v || s < 0 || c < 0 || d >= g || f >= _)) {
					n.push(N("map-box-outside", void 0, ...i));
					return;
				}
				let y = Array.isArray(l) ? l[t] : void 0;
				F(y) && I(y.x) && I(y.y) && I(y.level) && (y.level !== h || y.x < s || y.x > d || y.y < c || y.y > f) && n.push(N("map-gate-outside-room", void 0, o, ["gate-target", t])), p === -1 ? (p = d - s, m = f - c) : (d - s !== p || f - c !== m) && n.push(N("map-gate-room-size", void 0, ...i));
				let b = r.find((e) => e.level === h && s <= e.x1 && e.x0 <= d && c <= e.y1 && e.y0 <= f);
				b !== void 0 && n.push(N("map-gate-room-overlap", {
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
	if (O !== void 0 && !Array.isArray(O)) n.push(N("map-spawns-list"));
	else if (O !== void 0) {
		let { taken: t, zones: i, npcTilesOf: a, spawnTiles: c } = Qe(e);
		O.forEach((l, d) => {
			if (R(n)) return;
			let f = ["spawn", d];
			if (!F(l)) {
				n.push(N("not-object", void 0, f));
				return;
			}
			z(l, [
				"kind",
				"x",
				"y",
				"level",
				"facing",
				"count",
				"baseMs"
			], [f], n);
			let p = l.kind;
			L(p) ? r !== void 0 && !r.includes(p) && n.push(N("map-spawn-kind-unknown", { kind: p }, f)) : n.push(N("map-kind-name", void 0, f));
			let m = l.count, y = m === void 0 || I(m) && m >= 1 && m <= 25;
			y || n.push(N("map-spawn-count", { max: 25 }, f));
			let b = l.baseMs;
			b !== void 0 && !(I(b) && b >= 3e4 && b <= 36e5) && n.push(N("map-spawn-base-ms", {
				min: ie,
				max: ae
			}, f)), L(p) && o !== void 0 && !o.includes(p) && (y && m !== void 0 && m > 1 && n.push(N("map-spawn-count-no-timer", { kind: p }, f)), b !== void 0 && n.push(N("map-spawn-base-no-timer", { kind: p }, f)));
			let x = l.facing;
			x !== void 0 && !(I(x) && x >= 0 && x <= 3) && n.push(N("map-facing", void 0, f));
			let S = l.x, C = l.y, w = l.level;
			if (!I(S) || !I(C) || !I(w)) {
				n.push(N("map-point-whole", void 0, f));
				return;
			}
			let T = `${w},${S},${C}`, E = c.get(T);
			if (E !== void 0 && E !== d && n.push(N("map-spawn-same-tile", { first: E }, f)), !u || !V({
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
				let t = e, r = s.get(P(t, w, 0, S, C)), i = s.get(P(t, w, 1, S, C));
				r === void 0 ? n.push(N("map-no-floor", D, f)) : r.blocks ? n.push(N("map-floor-blocked", D, f)) : i !== void 0 && i.blocks ? n.push(N("map-on-solid", D, f)) : ue(i) && n.push(N("map-on-fire", D, f));
			}
			let O = t.get(T);
			O !== void 0 && n.push(N(O, D, f));
			let k = i.findIndex((e) => S >= e.area.x0 && S <= e.area.x1 && C >= e.area.y0 && C <= e.area.y1);
			if (k >= 0 && n.push(N("map-spawn-zone", {
				...D,
				zone: k
			}, f)), y && m !== void 0 && m > 1) {
				let r = 1;
				for (let n of oe.slice(1, se(m))) {
					let o = S + n.dx, l = C + n.dy;
					$e(e, s, h, g, _, {
						taken: t,
						zones: i,
						npcTilesOf: a,
						spawnTiles: c
					}, w, o, l) || (r += 1);
				}
				r < m && n.push(N("map-spawn-squares", {
					...D,
					count: m,
					free: r
				}, f));
			}
		});
	}
	let k = y.npcs;
	if (k !== void 0 && !Array.isArray(k)) n.push(N("map-npcs-list"));
	else if (k !== void 0) {
		let t = /* @__PURE__ */ new Map(), r = (e, n) => {
			F(e) && I(e.x) && I(e.y) && I(e.level) && t.set(`${e.level},${e.x},${e.y}`, n);
		};
		r(b, "map-on-start");
		for (let e of Array.isArray(E) ? E : []) r(e, "map-on-portal");
		for (let e of Array.isArray(x) ? x : []) r(e, "map-on-stairs");
		for (let e of Array.isArray(O) ? O : []) r(e, "map-on-spawn");
		for (let e of Array.isArray(C) ? C : []) r(e, "map-on-arrival");
		let a = 0;
		for (let e of Array.isArray(O) ? O : []) {
			let t = F(e) ? e.count : void 0;
			a += I(t) && t >= 1 && t <= 25 ? t : 1;
		}
		a > 481 && k.some((e) => F(e) && I(e.id) && e.id >= 500) && n.push(N("map-monsters-meet-npcs", {
			count: a,
			max: 481
		}));
		let o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
		k.forEach((e, t) => {
			if (F(e) && I(e.x) && I(e.y) && I(e.level)) {
				let n = `${e.level},${e.x},${e.y}`;
				o.has(n) || o.set(n, t);
			}
			F(e) && I(e.id) && !c.has(e.id) && c.set(e.id, t);
		}), k.forEach((r, a) => {
			if (R(n)) return;
			let l = ["npc-marker", a];
			if (!F(r)) {
				n.push(N("not-object", void 0, l));
				return;
			}
			z(r, Ae, [l], n);
			let d = r.id;
			!I(d) || !(d >= 4 && d <= 18 || d >= 500 && d <= 999) ? n.push(N("map-npc-id", void 0, l)) : c.get(d) !== a && n.push(N("map-npc-id-twice", { other: c.get(d) }, l));
			let f = r.kind;
			L(f) ? i !== void 0 && f !== "trainer" && !i.includes(f) && n.push(N("map-npc-kind-unknown", { kind: f }, l)) : n.push(N("map-kind-name", void 0, l));
			let p = r.facing;
			p !== void 0 && !(I(p) && p >= 0 && p <= 3) && n.push(N("map-facing", void 0, l));
			let m = r.x, y = r.y, b = r.level;
			if (!I(m) || !I(y) || !I(b)) {
				n.push(N("map-point-whole", void 0, l));
				return;
			}
			let x = r.push;
			if (x !== void 0) {
				if (f === "trainer") n.push(N("map-npc-trainer-push", void 0, l));
				else if (!F(x)) n.push(N("map-npc-push-object", void 0, l));
				else {
					z(x, [
						"x0",
						"y0",
						"x1",
						"y1"
					], [l, ["npc-push"]], n);
					let { x0: e, y0: t, x1: r, y1: i } = x;
					!I(e) || !I(t) || !I(r) || !I(i) ? n.push(N("map-npc-push-whole", void 0, l)) : e > r || t > i ? n.push(N("map-npc-push-order", void 0, l)) : u && (e < 0 || t < 0 || r >= g || i >= _) ? n.push(N("map-npc-push-outside", void 0, l)) : (m < e || m > r || y < t || y > i) && n.push(N("map-npc-push-tile", void 0, l));
				}
			}
			let S = `${b},${m},${y}`, C = o.get(S);
			if (C !== void 0 && C !== a && n.push(N("map-npc-same-tile", { first: C }, l)), !u || !V({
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
				let t = e, r = s.get(P(t, b, 0, m, y)), i = s.get(P(t, b, 1, m, y));
				r === void 0 ? n.push(N("map-no-floor", w, l)) : r.blocks ? n.push(N("map-floor-blocked", w, l)) : i !== void 0 && i.blocks ? n.push(N("map-on-solid", w, l)) : ue(i) && n.push(N("map-on-fire", w, l));
			}
			let T = t.get(S);
			T !== void 0 && n.push(N(T, w, l));
		});
	}
	let A = y.dungeons === void 0 ? [] : at(y.dungeons, e, s, {
		sizeOk: u,
		structureOk: h,
		widthTiles: g,
		heightTiles: _,
		levelCount: v
	}, n), j = y.things;
	if (j !== void 0 && !Array.isArray(j)) {
		n.push(N("map-things-list"));
		return;
	}
	let ee = /* @__PURE__ */ new Set();
	for (let e of [...Array.isArray(x) ? x : [], ...Array.isArray(E) ? E : []]) F(e) && I(e.x) && I(e.y) && I(e.level) && ee.add(`${e.level},${e.x},${e.y}`);
	let te = [];
	if ((Array.isArray(w) ? w : []).forEach((e, t) => {
		let n = F(e) ? e.area : void 0;
		F(n) && I(n.x0) && I(n.y0) && I(n.x1) && I(n.y1) && te.push({
			index: t,
			x0: n.x0,
			y0: n.y0,
			x1: n.x1,
			y1: n.y1
		});
	}), nt(j ?? [], {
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
		let r = Me(e, t);
		for (let e of A) ot(r, e) || n.push(e.problem);
	}
}
var tt = {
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
function nt(e, t, n) {
	let { map: r, known: i } = t, a = (e, t, n) => `${e},${t},${n}`, o = /* @__PURE__ */ new Map(), s;
	e.forEach((e, c) => {
		if (R(n)) return;
		let l = ["thing-marker", c];
		if (!B(e, [l], n, ke.filter((e) => e !== "x" && e !== "y" && e !== "level"))) return;
		if (s !== void 0) {
			let t = e.level - s.point.level || e.y - s.point.y || e.x - s.point.x;
			t === 0 ? n.push(N("map-thing-same-tile", { first: s.index }, l)) : t < 0 && n.push(N("map-thing-order", void 0, l));
		}
		s = {
			point: e,
			index: c
		};
		let u = e, d = u.movable, f = u.openable, p = u.shutterable, m = u.lit, h = u.loot, g = u.quest, _ = u.lock;
		if (d !== void 0 && typeof d != "boolean" && n.push(N("map-thing-movable", void 0, l)), f !== void 0 && f !== !1 && n.push(N("map-false-when-present", { field: "openable" }, l)), p !== void 0 && p !== !1 && n.push(N("map-false-when-present", { field: "shutterable" }, l)), m !== void 0 && m !== !1 && n.push(N("map-false-when-present", { field: "lit" }, l)), d === void 0 && f === void 0 && p === void 0 && m === void 0 && h === void 0 && _ === void 0 && n.push(N("map-thing-changes-nothing", void 0, l)), g !== void 0 && !Ie(g) && n.push(N("map-slug-quoted", { field: "quest" }, l)), _ !== void 0 && !Ie(_) && n.push(N("map-slug-quoted", { field: "lock" }, l)), h !== void 0 && rt(h, [l], t.items, n), !t.sizeOk || !V(e, [l], t.widthTiles, t.heightTiles, t.levelCount, n) || !t.structureOk) return;
		let v = {
			x: e.x,
			y: e.y,
			level: e.level
		}, y = i.get(P(r, e.level, 1, e.x, e.y));
		if (y === void 0) {
			n.push(N("map-thing-no-tile", v, l));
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
		if (d === !0 && (y.opens !== void 0 || y.gate === !0 || y.depot === !0 || y.herb !== void 0 || y.node !== void 0 || y.quest === !0) ? n.push(N("map-thing-movable-roles", v, l)) : d === !0 && y.stall === !0 ? n.push(N("map-thing-movable-stall", v, l)) : d === !0 && y.mailbox === !0 ? n.push(N("map-thing-movable-mailbox", v, l)) : d === !0 && y.torch !== void 0 ? n.push(N("map-thing-movable-torch", v, l)) : d === !0 && t.jumps.has(b) ? n.push(N("map-thing-movable-jump", v, l)) : typeof d == "boolean" && d === x && n.push(N("map-thing-movable-own", v, l)), f === !1 && y.opens === void 0 && n.push(N("map-thing-openable", v, l)), _ !== void 0 && y.opens !== "door" && n.push(N("map-thing-lock", v, l)), p === !1 && (y.opens !== "window" || y.shutImage === void 0) && n.push(N("map-thing-shutterable", v, l)), m === !1 && y.torch === void 0 && n.push(N("map-thing-lit", v, l)), g !== void 0 && (y.quest !== !0 || h === void 0) && n.push(N("map-thing-quest", v, l)), h !== void 0) {
			if (y.container !== !0) n.push(N("map-thing-loot-container", v, l));
			else {
				(typeof d == "boolean" ? d : x) && n.push(N("map-thing-loot-movable", v, l));
				let r = t.areas.find((t) => e.x >= t.x0 && e.x <= t.x1 && e.y >= t.y0 && e.y <= t.y1);
				r !== void 0 && n.push(N("map-thing-loot-house", {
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
		if (l.joined === void 0 || R(n)) continue;
		let [u, d, f] = tt[l.joined], p = i.get(P(r, t.level, 1, t.x + u, t.y + d));
		if (p?.joined !== f) continue;
		let m = o.get(a(t.level, t.x + u, t.y + d));
		m !== void 0 && m.index < e || c(s, l) !== c(m?.record, p) && n.push(N("map-thing-joined-movable", {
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
			for (let s = 0; e !== null && s < e.length && !R(n); s += 1) {
				if (!l.has(e[s] ?? 0)) continue;
				let c = i % r.widthChunks * 16 + s % 16, u = Math.floor(i / r.widthChunks) * 16 + Math.floor(s / 16);
				o.get(a(t, c, u))?.record.loot === void 0 && n.push(N("map-quest-chest-no-loot", {
					x: c,
					y: u,
					level: t
				}));
			}
		});
	});
}
function rt(e, t, n, r) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 25) {
		r.push(N("map-loot-list", { max: 25 }, ...t));
		return;
	}
	let i = n?.find((e) => e.id === A)?.slots;
	i !== void 0 && e.length > i && r.push(N("map-loot-chest-slots", {
		count: e.length,
		slots: i
	}, ...t)), e.forEach((e, i) => {
		let a = [...t, ["loot-stack", i]];
		if (!F(e)) {
			r.push(N("map-loot-stack-object", void 0, ...a));
			return;
		}
		z(e, ["item", "count"], a, r);
		let o = e.item, s = n?.find((e) => e.id === o);
		L(o) ? n !== void 0 && s === void 0 && r.push(N("map-loot-item-unknown", { item: o }, ...a)) : r.push(N("map-loot-item", void 0, ...a));
		let c = s?.stackLimit ?? 999, l = e.count;
		(!I(l) || l < 1 || l > c) && r.push(N("map-loot-count", { max: c }, ...a));
	});
}
function it(e) {
	return F(e) && I(e.x) && I(e.y) && I(e.level) ? {
		x: e.x,
		y: e.y,
		level: e.level
	} : void 0;
}
function at(e, t, n, r, i) {
	if (!Array.isArray(e)) return i.push(N("map-dungeons-list")), [];
	let { sizeOk: a, structureOk: o, widthTiles: s, heightTiles: c, levelCount: l } = r, u = t, d = t.markers, f = (e) => Array.isArray(e) ? e : [], p = f(d.gates), m = /* @__PURE__ */ new Map(), h = [], g = [], _ = [], v = (e) => `${e.level},${e.x},${e.y}`, y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
	for (let [e, t] of [[f(d.stairs), y], [f(d.portals), b]]) for (let n of e) {
		let e = it(n);
		e !== void 0 && t.add(v(e));
	}
	let x = new Set(b);
	for (let e of f(d.things)) {
		let t = it(e);
		t !== void 0 && F(e) && e.openable === !1 && x.add(v(t));
	}
	let S = (e) => h.find((t) => Te(t.box, e.x, e.y, e.level)), C = (e, t) => {
		let r = {
			x: e.x,
			y: e.y,
			level: e.level
		}, a = n.get(P(u, e.level, 0, e.x, e.y)), o = n.get(P(u, e.level, 1, e.x, e.y));
		a === void 0 ? i.push(N("map-no-floor", r, ...t)) : a.blocks ? i.push(N("map-floor-blocked", r, ...t)) : o !== void 0 && o.blocks ? i.push(N("map-on-solid", r, ...t)) : (y.has(v(e)) || b.has(v(e))) && i.push(N("map-on-stairs-or-portal", r, ...t));
	}, w = (e, t) => a && V(e, t, s, c, l, i), T = e;
	T.forEach((e, t) => {
		let n = [];
		if (g.push(n), R(i)) return;
		let r = ["dungeon", t];
		if (!F(e)) {
			i.push(N("not-object", void 0, r));
			return;
		}
		z(e, [
			"id",
			"name",
			"level",
			"sections",
			"main",
			"exit",
			"exitTo"
		], [r], i);
		let u = e.id;
		Ie(u) ? m.has(u) ? i.push(N("map-dungeon-id-twice", { other: m.get(u) }, r)) : m.set(u, t) : i.push(N("map-slug", { field: "id" }, r));
		let d = e.name;
		(typeof d != "string" || d.length < 2 || d.length > 32) && i.push(N("map-dungeon-name", {
			min: 2,
			max: 32
		}, r));
		let v = e.level;
		(!I(v) || v < 1 || v > 100) && i.push(N("map-dungeon-level", { max: 100 }, r));
		let y = e.sections;
		if (!Array.isArray(y) || y.length === 0) {
			i.push(N("map-dungeon-sections", void 0, r));
			return;
		}
		y.forEach((e, u) => {
			let d = {};
			n.push(d);
			let m = [r, ["dungeon-section", u]];
			if (!F(e)) {
				i.push(N("not-object", void 0, ...m));
				return;
			}
			z(e, [
				"box",
				"start",
				"gateIn",
				"note"
			], m, i);
			let g = e.note;
			g !== void 0 && (typeof g != "string" || g.length < 1 || g.length > 60) && i.push(N("map-dungeon-note", { max: 60 }, ...m));
			let _ = [...m, ["dungeon-box"]], v = e.box;
			if (F(v) && z(v, [
				"x0",
				"y0",
				"x1",
				"y1",
				"level"
			], _, i), !F(v) || !I(v.x0) || !I(v.y0) || !I(v.x1) || !I(v.y1) || !I(v.level)) i.push(N("map-box-whole", void 0, ..._));
			else if (v.x0 > v.x1 || v.y0 > v.y1) i.push(N("map-box-order", void 0, ..._));
			else if (a && (v.level < 0 || v.level >= l || v.x0 < 0 || v.y0 < 0 || v.x1 >= s || v.y1 >= c)) i.push(N("map-box-outside", void 0, ..._));
			else {
				let e = {
					x0: v.x0,
					y0: v.y0,
					x1: v.x1,
					y1: v.y1,
					level: v.level
				}, n = h.find((t) => t.box.level === e.level && e.x0 <= t.box.x1 && t.box.x0 <= e.x1 && e.y0 <= t.box.y1 && t.box.y0 <= e.y1);
				n !== void 0 && i.push(N("map-dungeon-box-overlap", {
					section: n.section,
					dungeon: n.dungeon
				}, ..._)), h.push({
					dungeon: t,
					section: u,
					box: e
				}), d.box = e;
			}
			let y = [...m, ["dungeon-start"]], b = e.start;
			if (B(b, y, i)) {
				let e = w(b, y);
				d.box !== void 0 && !Te(d.box, b.x, b.y, b.level) ? i.push(N("map-dungeon-start-outside", void 0, ...y)) : e && d.box !== void 0 && (d.start = b), e && o && C(b, y);
			}
			let x = e.gateIn, S = [...m, ["dungeon-gate-in"]];
			if (x !== void 0 && B(x, S, i)) {
				let e = {
					x: x.x,
					y: x.y,
					level: x.level
				}, t = p.find((e) => F(e) && e.x === x.x && e.y === x.y && e.level === x.level);
				if (!F(t)) i.push(N("map-dungeon-gate-in-no-gate", e, ...S));
				else {
					d.gateIn = x;
					let n = f(t.to);
					d.start !== void 0 && !(n.length === 1 && it(n[0]) !== void 0 && st(it(n[0]), d.start)) && i.push(N("map-dungeon-gate-in-leads", e, ...S));
				}
			}
		});
		let b = n.flatMap((e) => e.box === void 0 ? [] : [e.box]);
		for (let e = 1; e < n.length; e += 1) {
			let t = n[e - 1]?.start, i = n[e]?.start;
			t !== void 0 && i !== void 0 && _.push({
				problem: N("map-dungeon-unreachable", {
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
		if (!F(e) || R(i)) return;
		let a = ["dungeon", t], s = r[r.length - 1]?.box, c = e.main, l = [a, ["dungeon-main"]];
		B(c, l, i) && w(c, l) && s !== void 0 && (Te(s, c.x, c.y, c.level) ? o && n.get(P(u, c.level, 1, c.x, c.y))?.quest !== !0 && i.push(N("map-dungeon-main-chest", {
			x: c.x,
			y: c.y,
			level: c.level
		}, ...l)) : i.push(N("map-dungeon-not-in-last-box", void 0, ...l)));
		let d = e.exit, f = [a, ["dungeon-exit"]];
		d !== void 0 && B(d, f, i) && w(d, f) && s !== void 0 && (Te(s, d.x, d.y, d.level) ? o && C(d, f) : i.push(N("map-dungeon-not-in-last-box", void 0, ...f)));
		let p = e.exitTo, m = [a, ["dungeon-exit-to"]];
		if (B(p, m, i) && w(p, m)) {
			o && C(p, m);
			let e = S(p);
			e !== void 0 && i.push(N("map-dungeon-exit-to-in-box", {
				x: p.x,
				y: p.y,
				level: p.level,
				section: e.section,
				dungeon: e.dungeon
			}, ...m));
		}
	}), f(d.spawns).forEach((e, t) => {
		let n = it(e), r = F(e) ? e.count : void 0;
		if (!(n === void 0 || S(n) !== void 0 || !I(r) || r < 2 || r > 25)) for (let e of ce(n, r)) {
			let r = S({
				x: e.x,
				y: e.y,
				level: n.level
			});
			if (r !== void 0) {
				i.push(N("map-dungeon-spawn-reach", {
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
		let r = it(e), a = r === void 0 ? void 0 : S(r);
		if (r === void 0 || a === void 0 || !F(e) || e.loot === void 0 || !o) return;
		let s = n.get(P(u, r.level, 1, r.x, r.y));
		s !== void 0 && s.quest !== !0 && i.push(N("map-dungeon-thing-loot", {
			x: r.x,
			y: r.y,
			level: r.level,
			section: a.section,
			dungeon: a.dungeon
		}, ["thing-marker", t]));
	});
	let E = (e, t, n) => {
		let r = it(e), a = r === void 0 ? void 0 : S(r);
		if (r === void 0 || a === void 0) return;
		let o = g[a.dungeon]?.[a.section]?.gateIn;
		n !== void 0 && o !== void 0 && st(n, o) || i.push(N("map-dungeon-landing", {
			x: r.x,
			y: r.y,
			level: r.level,
			section: a.section,
			dungeon: a.dungeon
		}, ...t));
	};
	return f(d.stairs).forEach((e, t) => E(F(e) ? e.to : void 0, [["stairs", t], ["target"]])), f(d.portals).forEach((e, n) => {
		F(e) && e.toMap === t.name && E(e.to, [["portal", n], ["target"]]);
	}), p.forEach((e, t) => {
		let n = it(e);
		f(F(e) ? e.to : void 0).forEach((e, r) => E(e, [["gate", t], ["gate-target", r]], n));
	}), _;
}
function ot(e, t) {
	let n = (e) => t.boxes.some((t) => Te(t, e.x, e.y, e.level)), r = (t) => (t.level * e.heightTiles + t.y) * e.widthTiles + t.x, i = /* @__PURE__ */ new Set([r(t.from)]), a = [t.from];
	for (let o = 0; o < a.length; o += 1) {
		let s = a[o];
		if (st(s, t.to)) return !0;
		for (let [o, c] of [
			[0, -1],
			[1, 0],
			[0, 1],
			[-1, 0]
		]) {
			let l = s.x + o, u = s.y + c;
			if (t.closed.has(`${s.level},${l},${u}`)) continue;
			let d = (e.gates ?? []).find((e) => e.level === s.level && e.x === l && e.y === u), f = je(e, s.level, l, u), p = Fe(e, s.level, l, u), m = d === void 0 ? f === 0 || f === 2 || f === 13 ? p?.to ?? {
				x: l,
				y: u,
				level: s.level
			} : void 0 : d.to[0];
			m !== void 0 && n(m) && !i.has(r(m)) && (i.add(r(m)), a.push(m));
		}
	}
	return !1;
}
function st(e, t) {
	return e.x === t.x && e.y === t.y && e.level === t.level;
}
d.indexOf("amulet");
// ../../packages/shared/src/boss.ts
function ct(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function lt(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function ut(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(N("key-unknown", { key: i }, ...n));
}
function dt(e, t, n, r, i, a) {
	let o = e[t];
	(!lt(o) || o < n || o > r) && a.push(N("whole-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function ft(e, t, n) {
	if (!ct(e)) {
		n.push(N("object-required", void 0, ...t));
		return;
	}
	ut(e, [
		"rangeTiles",
		"recoveryMs",
		"attacks"
	], t, n), dt(e, "rangeTiles", 1, 30, t, n), dt(e, "recoveryMs", 0, 6e5, t, n);
	let r = e.attacks;
	if (!Array.isArray(r) || r.length !== 1) {
		n.push(N("boss-attacks", { field: "attacks" }, ...t));
		return;
	}
	let i = [...t, ["boss-attack", 0]], a = r[0];
	if (!ct(a)) {
		n.push(N("object-required", void 0, ...i));
		return;
	}
	ut(a, [
		"id",
		"shape",
		"length",
		"width",
		"delayMs",
		"damage"
	], i, n);
	let o = a.id;
	typeof o == "string" && /^[a-z0-9-]+$/.test(o) || n.push(N("id-format", void 0, ...i)), a.shape !== "line" && n.push(N("boss-shape", { field: "shape" }, ...i)), dt(a, "length", 1, 30, i, n);
	let s = a.width;
	(!lt(s) || s < 1 || s > 15 || s % 2 == 0) && n.push(N("boss-width", { field: "width" }, ...i)), dt(a, "delayMs", 200, 6e4, i, n), dt(a, "damage", 1, 1e5, i, n);
}
// ../../packages/shared/src/step-time.ts
var pt = 1e3;
// ../../packages/shared/src/things.ts
function mt(e, t, n) {
	let r = t;
	for (let t = 0; t < 4; t += 1) {
		if (r === n) return !0;
		let t = e.get(r)?.turnsTo;
		if (t === void 0) return !1;
		r = t;
	}
	return !1;
}
// ../../packages/shared/src/monsters.ts
var ht = [
	"weapon",
	"food",
	"potion-health",
	"potion-mana",
	"tool",
	"other"
], gt = [
	"shovel",
	"pickaxe",
	"rope",
	"taming"
], _t = [
	"helmet",
	"amulet",
	"armour",
	"legs",
	"boots",
	"gloves",
	"ring",
	"shield",
	"backpack"
], vt = [
	"blade",
	"blunt",
	"polearm"
], yt = [
	"distance",
	"magic",
	"healing"
], bt = [
	"helmet",
	"armour",
	"legs",
	"boots",
	"shield"
], xt = ["forge", "loom"];
function H(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function U(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function St(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(N("key-unknown", { key: i }, ...n));
}
function W(e, t, n, r, i, a) {
	let o = e[t];
	(!U(o) || o < n || o > r) && a.push(N("whole-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function Ct(e, t) {
	let n = [];
	if (!H(e)) return [N("items-file-not-object")];
	St(e, ["format", "items"], [["items-file"]], n), e.format !== 1 && n.push(N("items-format"));
	let r = e.items;
	if (!Array.isArray(r)) return n.push(N("items-list")), n;
	let i = /* @__PURE__ */ new Set();
	if (r.forEach((e, r) => {
		if (!H(e)) {
			n.push(N("item-entry-not-object", { index: r }));
			return;
		}
		let a = e.id, o = typeof a == "string" ? ["item", a] : ["item-entry", r];
		St(e, /* @__PURE__ */ "id.name.stackLimit.kind.weight.tool.heal.fedMs.fullMs.poisonMs.mana.recipe.station.value.slot.armour.attack.skill.shot.ammoBreakPercent.keepsBackpack.light.visibility.houseBound.base.grade.thing.raises.slots.opens".split("."), [o], n), typeof a != "string" || !/^[a-z0-9-]+$/.test(a) ? n.push(N("id-format", void 0, o)) : i.has(a) ? n.push(N("id-repeated", void 0, o)) : i.add(a), (typeof e.name != "string" || e.name === "") && n.push(N("name-required", void 0, o)), W(e, "stackLimit", 1, 999, [o], n), W(e, "weight", 0, 1e5, [o], n);
		let s = e.kind;
		ht.some((e) => e === s) || n.push(N("item-one-of", {
			field: "kind",
			list: ht.join(", ")
		}, o)), s === "tool" ? gt.some((t) => t === e.tool) || n.push(N("item-tool-needed", { list: gt.join(", ") }, o)) : e.tool !== void 0 && n.push(N("item-only-kind", {
			field: "tool",
			kind: "tool"
		}, o)), (e.heal !== void 0 || s === "potion-health") && W(e, "heal", 1, 1e5, [o], n), e.heal !== void 0 && s !== "food" && s !== "potion-health" && n.push(N("item-heal-kinds", void 0, o));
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
				te * 1e3
			],
			[
				"poisonMs",
				1e3,
				1e3,
				6e5
			]
		]) {
			let c = e[t];
			c !== void 0 && (!U(c) || c < i || c > a || c % r !== 0) ? n.push(N(r === 1e3 ? "ms-whole-seconds" : "ms-whole-minutes", {
				field: t,
				min: i,
				max: a
			}, o)) : c !== void 0 && s !== "food" && n.push(N("item-only-kind", {
				field: t,
				kind: "food"
			}, o));
		}
		(e.mana !== void 0 || s === "potion-mana") && W(e, "mana", 1, 1e5, [o], n), e.mana !== void 0 && s !== "potion-mana" && n.push(N("item-only-kind", {
			field: "mana",
			kind: "potion-mana"
		}, o)), e.value !== void 0 && Mt(e, o, n), kt(e, o, n), Et(e, o, n), Dt(e, o, n), At(e, o, t, n), jt(e, o, n), e.raises !== void 0 && e.raises !== 1 ? n.push(N("item-raises", void 0, o)) : e.raises !== void 0 && e.thing !== void 0 && n.push(N("item-thing-raises", void 0, o));
	}), t !== void 0) {
		let e = new Map(t.tiles.map((e) => [e.id, e]));
		for (let i of t.tiles) {
			let t = r.find((e) => H(e) && e.id === i.item);
			i.item === void 0 || H(t) && typeof t.thing == "number" && mt(e, t.thing, i.id) || n.push(N("tile-item-thing", { id: String(i.id) }, ["tile-type", String(i.id)]));
		}
	}
	return r.forEach((e) => {
		H(e) && (Ot(e, r, n), e.recipe === void 0 ? e.station !== void 0 && n.push(N("item-station-recipe", void 0, ["item", String(e.id)])) : Tt(e, i, n));
	}), wt(r, n), n;
}
function wt(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) H(t) && typeof t.id == "string" && n.set(t.id, t);
	let r = /* @__PURE__ */ new Map();
	for (let e of n.values()) {
		let i = ["item", String(e.id)], a = e.base, o = e.grade;
		if (a === void 0 && o === void 0) continue;
		if (a === void 0 || o === void 0) {
			t.push(N("item-base-grade-together", void 0, i));
			continue;
		}
		if (!U(o) || o < 1 || o > 5) {
			t.push(N("whole-range", {
				field: "grade",
				min: 1,
				max: 5
			}, i));
			continue;
		}
		let s = typeof a == "string" ? n.get(a) : void 0;
		if (s === void 0) {
			t.push(N("item-field-in-file", { field: "base" }, i));
			continue;
		}
		if (s.base !== void 0 || s.grade !== void 0) {
			t.push(N("item-base-ungraded", void 0, i));
			continue;
		}
		(e.slot === void 0 || e.slot !== s.slot) && t.push(N("item-grade-slot", void 0, i)), e.stackLimit !== 1 && t.push(N("item-grade-stack", void 0, i)), e.visibility !== void 0 && s.visibility !== void 0 && e.visibility !== s.visibility && t.push(N("item-grade-visibility", void 0, i)), (e.tool !== void 0 || e.heal !== void 0 || e.houseBound !== void 0 || e.keepsBackpack !== void 0) && t.push(N("item-grade-fields", void 0, i));
		let c = `${String(a)}#${o}`;
		r.has(c) ? t.push(N("item-grade-twice", {
			grade: o,
			base: String(a)
		}, i)) : r.set(c, e);
	}
	for (let [e, i] of r) {
		let a = ["item", String(i.id)], o = Number(e.slice(e.lastIndexOf("#") + 1)), s = String(i.base), c = o === 1 ? n.get(s) : r.get(`${s}#${o - 1}`);
		if (c === void 0) {
			t.push(N("item-grade-gap", {
				below: o - 1,
				base: s
			}, a));
			continue;
		}
		let l = i.armour, u = c.armour, d = typeof u == "number" ? u : 0;
		(!U(l) || l <= d) && t.push(N("item-grade-armour", void 0, a));
		let f = i.value, p = c.value;
		(!U(f) || typeof p == "number" && f < 2 * p) && t.push(N("item-grade-value", void 0, a));
	}
}
function Tt(e, t, n) {
	let r = e.id, i = typeof r == "string" ? ["item", r] : ["item-unnamed"], a = e.recipe;
	if (e.kind !== "potion-health" && e.kind !== "potion-mana" && e.slot === void 0 && n.push(N("item-recipe-kind", void 0, i)), e.station !== void 0 && !xt.some((t) => t === e.station) && n.push(N("item-one-of", {
		field: "station",
		list: xt.join(", ")
	}, i)), !Array.isArray(a) || a.length < 1 || a.length > 4) {
		n.push(N("item-recipe-list", void 0, i));
		return;
	}
	let o = /* @__PURE__ */ new Set();
	a.forEach((e, a) => {
		let s = [i, ["item-recipe-input", a]];
		if (!H(e)) {
			n.push(N("is-not-object", void 0, ...s));
			return;
		}
		St(e, ["item", "count"], s, n);
		let c = e.item;
		typeof c != "string" || !t.has(c) ? n.push(N("item-field-in-file", { field: "item" }, ...s)) : c === r ? n.push(N("item-recipe-self", void 0, ...s)) : o.has(c) ? n.push(N("item-recipe-twice", { item: c }, ...s)) : o.add(c), W(e, "count", 1, 20, s, n);
	});
}
function Et(e, t, n) {
	let r = e.attack, i = e.skill;
	(r !== void 0 || i !== void 0) && (e.kind === "weapon" ? ((r === void 0 || i === void 0) && n.push(N("item-attack-skill-together", void 0, t)), r !== void 0 && (!H(r) || Object.keys(r).length !== 2 || !U(r.min) || !U(r.max) || r.min < 1 || r.max > 20 || r.min > r.max) && n.push(N("item-attack-shape", void 0, t)), i !== void 0 && !vt.some((e) => e === i) && n.push(N("item-weapon-skill", void 0, t)), e.stackLimit !== 1 && n.push(N("item-weapon-stack", void 0, t)), (e.base !== void 0 || e.grade !== void 0) && n.push(N("item-weapon-graded", void 0, t)), _t.some((t) => t === e.slot) && n.push(N("item-weapon-slot", void 0, t))) : (r !== void 0 && n.push(N("item-only-kind", {
		field: "attack",
		kind: "weapon"
	}, t)), i !== void 0 && n.push(N("item-only-kind", {
		field: "skill",
		kind: "weapon"
	}, t))));
}
function Dt(e, t, n) {
	let r = e.ammoBreakPercent;
	r !== void 0 && ((!U(r) || r < 0 || r > 100) && n.push(N("whole-range", {
		field: "ammoBreakPercent",
		min: 0,
		max: 100
	}, t)), e.kind !== "other" && n.push(N("item-only-kind", {
		field: "ammoBreakPercent",
		kind: "other"
	}, t)));
	let i = e.shot;
	if (i === void 0) return;
	if (!H(i)) {
		n.push(N("item-shot-object", void 0, t));
		return;
	}
	let a = [t, ["item-shot"]];
	St(i, [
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
	o !== void 0 && !s && n.push(N("item-shot-target", void 0, ...a)), (e.attack !== void 0 || e.skill !== void 0) && n.push(N("item-shot-with-attack", void 0, t)), e.kind !== (s ? "other" : "weapon") && n.push(N("item-shot-kind", void 0, t)), s || (e.stackLimit !== 1 && n.push(N("item-shot-stack", void 0, t)), _t.some((t) => t === e.slot) && n.push(N("item-shot-slot", void 0, t))), W(i, "range", s ? 0 : 3, s ? 0 : 8, a, n), W(i, "min", 1, 1e5, a, n), W(i, "max", 1, 1e5, a, n), U(i.min) && U(i.max) && i.min > i.max && n.push(N("item-shot-min-max", void 0, ...a)), W(i, "intervalMs", 50, 6e5, a, n);
	let c = i.skill;
	yt.some((e) => e === c) || n.push(N("item-one-of", {
		field: "skill",
		list: yt.join(", ")
	}, ...a)), i.mana === void 0 ? (c === "magic" || c === "healing") && n.push(N("item-shot-mana", void 0, ...a)) : W(i, "mana", 1, 1e5, a, n), s && (c !== "healing" || i.ammo !== void 0 || i.min !== i.max) && n.push(N("item-shot-self", void 0, ...a)), !s && c === "healing" && n.push(N("item-shot-healing", void 0, ...a));
}
function Ot(e, t, n) {
	let r = e.shot, i = H(r) ? r.ammo : void 0;
	if (i === void 0) return;
	let a = [["item", String(e.id)], ["item-shot"]], o = typeof i == "string" ? t.find((e) => H(e) && e.id === i) : void 0;
	H(o) ? o === e ? n.push(N("item-ammo-self", void 0, ...a)) : o.kind !== "other" && n.push(N("item-ammo-kind", void 0, ...a)) : n.push(N("item-field-in-file", { field: "ammo" }, ...a));
}
function kt(e, t, n) {
	let r = e.slot;
	r !== void 0 && (_t.some((e) => e === r) || n.push(N("item-one-of", {
		field: "slot",
		list: _t.join(", ")
	}, t)), e.stackLimit !== 1 && n.push(N("item-slot-stack", void 0, t)));
	let i = e.armour;
	i !== void 0 && (r === void 0 && n.push(N("item-armour-slot", void 0, t)), (!U(i) || i < 0) && n.push(N("whole-zero-or-more", { field: "armour" }, t)));
	let a = e.houseBound;
	a !== void 0 && (a !== !0 && n.push(N("true-when-written", { field: "houseBound" }, t)), (e.stackLimit !== 1 || r !== void 0 || e.heal !== void 0 || e.tool !== void 0) && n.push(N("item-house-bound", void 0, t)));
	let o = e.light;
	o !== void 0 && (o !== !0 || r === void 0) && n.push(N("item-light", void 0, t));
	let s = e.visibility;
	s !== void 0 && !bt.some((e) => e === r) && n.push(N("item-visibility-slot", void 0, t)), s !== void 0 && W(e, "visibility", 1, 100, [t], n);
	let c = e.keepsBackpack;
	c !== void 0 && (r === "amulet" ? c !== !0 && n.push(N("true-when-written", { field: "keepsBackpack" }, t)) : n.push(N("item-keeps-slot", void 0, t)));
	let l = e.opens;
	l === void 0 || typeof l == "string" && /^[a-z0-9-]+$/.test(l) || n.push(N("item-opens", void 0, t));
}
function At(e, t, n, r) {
	let i = e.thing;
	if (i === void 0) return;
	if (!U(i) || i < 1) {
		r.push(N("item-thing-id", void 0, t));
		return;
	}
	e.value !== void 0 && e.value !== 0 && r.push(N("item-thing-value", void 0, t));
	let a = n?.tiles.find((e) => e.id === i);
	n !== void 0 && (a === void 0 || a.layer !== 1 || a.item !== void 0 && a.item !== e.id) && r.push(N("item-thing-tile", void 0, t));
}
function jt(e, t, n) {
	if (e.slots === void 0) return;
	let r = e.id;
	r !== "backpack" && r !== "parcel" && r !== "chest" && !(typeof r == "string" && r.endsWith("-corpse")) ? n.push(N("item-slots-kind", void 0, t)) : W(e, "slots", r === "chest" ? 5 + d.length : 1, 50, [t], n);
}
function Mt(e, t, n) {
	let r = e.value;
	(!U(r) || r < 0) && n.push(N("whole-zero-or-more", { field: "value" }, t));
}
function Nt(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = [n, ["monster-loot-line", i]];
		if (!H(e)) {
			r.push(N("is-not-object", void 0, ...a));
			return;
		}
		St(e, [
			"item",
			"chance",
			"count",
			"countMax"
		], a, r);
		let o = e.item;
		if (typeof o != "string" || o === "" ? r.push(N("string-required", { field: "item" }, ...a)) : t !== void 0 && !t.items.some((e) => e.id === o) && r.push(N("monster-item-unknown", { item: o }, ...a)), W(e, "chance", 1, 100, a, r), W(e, "count", 1, 999, a, r), e.countMax !== void 0) {
			let t = e.count;
			W(e, "countMax", U(t) && t >= 1 ? t : 1, 999, a, r);
		}
	}) : r.push(N("list-required", { field: "loot" }, n));
}
function Pt(e) {
	let t = e.loot, n = [];
	if (Array.isArray(t)) for (let e of t) H(e) && typeof e.item == "string" && n.push(e.item);
	return n;
}
function Ft(e, t, n, r, i) {
	let a = e.rare;
	if (!H(a)) {
		i.push(N("monster-rare-object", { field: "rare" }, r));
		return;
	}
	let o = [r, ["monster-rare"]];
	St(a, ["item"], o, i);
	let s = a.item;
	if (typeof s != "string" || s === "") i.push(N("string-required", { field: "item" }, ...o));
	else {
		n !== void 0 && !n.items.some((e) => e.id === s) && i.push(N("monster-item-unknown", { item: s }, ...o)), Pt(e).includes(s) || i.push(N("monster-rare-not-loot", { item: s }, ...o));
		for (let n of t) H(n) && n !== e && Pt(n).includes(s) && i.push(N("monster-rare-other-loot", {
			item: s,
			monster: String(n.id)
		}, ...o));
	}
	let c = e.respawnMs, l = e.respawnMaxMs;
	(!U(c) || !U(l) || l <= c) && i.push(N("monster-rare-respawn", void 0, r));
}
function It(e, t) {
	let n = [];
	if (!H(e)) return [N("monsters-file-not-object")];
	St(e, ["format", "monsters"], [["monsters-file"]], n), e.format !== 1 && n.push(N("monsters-format"));
	let r = e.monsters;
	if (!Array.isArray(r)) return n.push(N("monsters-list")), n;
	let i = /* @__PURE__ */ new Set();
	return r.forEach((e, a) => {
		if (!H(e)) {
			n.push(N("monster-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["monster", o] : ["monster-entry", a];
		"speedTilesPerSecond" in e && n.push(N("monster-speed-old", void 0, s)), St(Object.fromEntries(Object.entries(e).filter(([e]) => e !== "speedTilesPerSecond")), /* @__PURE__ */ "id.name.health.speed.body.damage.attackIntervalMs.passive.flees.leashTiles.respawnMs.respawnMaxMs.experience.loot.rare.boss.hide.nameColour.critChance.noticeTiles.single.poison.homeWait.pushesParcels.switchesTarget.still.slots.wears".split("."), [s], n), typeof o != "string" || !/^[a-z0-9-]+$/.test(o) ? n.push(N("id-format", void 0, s)) : i.has(o) ? n.push(N("id-repeated", void 0, s)) : i.add(o), (typeof e.name != "string" || e.name === "") && n.push(N("name-required", void 0, s)), W(e, "health", 1, 1e5, [s], n), W(e, "speed", 1, pt, [s], n);
		let c = e.body;
		(!U(c) || c < 2 || c > 256 || c % 2 != 0) && n.push(N("monster-body", {
			field: "body",
			min: 2,
			max: 256
		}, s));
		let l = e.damage;
		if (!H(l)) n.push(N("monster-damage-object", { field: "damage" }, s));
		else {
			let e = [s, ["monster-damage"]];
			St(l, ["min", "max"], e, n), W(l, "min", 0, 1e5, e, n), W(l, "max", 0, 1e5, e, n), U(l.min) && U(l.max) && l.min > l.max && n.push(N("monster-damage-order", void 0, s));
		}
		if (W(e, "attackIntervalMs", 50, 6e5, [s], n), e.passive !== void 0 && e.passive !== !0 && n.push(N("true-when-written", { field: "passive" }, s)), e.flees !== void 0 && e.flees !== "always" && e.flees !== "hurt" && n.push(N("monster-flees", { field: "flees" }, s)), W(e, "leashTiles", 1, 100, [s], n), W(e, "respawnMs", 0, 864e5, [s], n), e.respawnMaxMs !== void 0) {
			let t = e.respawnMs;
			W(e, "respawnMaxMs", U(t) && t >= 0 ? t : 0, 864e5, [s], n);
		}
		if (W(e, "experience", 0, 1e6, [s], n), e.critChance !== void 0 && W(e, "critChance", 0, 100, [s], n), e.single !== void 0 && e.single !== !0 && n.push(N("true-when-written", { field: "single" }, s)), e.switchesTarget !== void 0 && e.switchesTarget !== !0 && n.push(N("true-when-written", { field: "switchesTarget" }, s)), e.still !== void 0 && e.still !== !0 && n.push(N("true-when-written", { field: "still" }, s)), e.slots !== void 0 && (e.slots === 0 ? (Array.isArray(e.loot) && e.loot.length > 0 || e.rare !== void 0) && n.push(N("monster-slots-no-drop", void 0, s)) : n.push(N("monster-slots-zero", { field: "slots" }, s))), e.pushesParcels !== void 0 && typeof e.pushesParcels != "boolean" && n.push(N("monster-pushes-parcels", { field: "pushesParcels" }, s)), e.homeWait !== void 0) {
			if (e.homeWait !== !0) n.push(N("true-when-written", { field: "homeWait" }, s));
			else for (let t of [
				"rare",
				"boss",
				"single",
				"respawnMaxMs",
				"still"
			]) e[t] !== void 0 && n.push(N("monster-home-wait-with", {
				field: "homeWait",
				other: t
			}, s));
		}
		if (e.noticeTiles !== void 0 && W(e, "noticeTiles", 1, 7, [s], n), e.poison !== void 0) {
			let t = e.poison;
			if (!H(t)) n.push(N("monster-poison-object", { field: "poison" }, s));
			else {
				let e = [s, ["monster-poison"]];
				St(t, ["ms", "chance"], e, n);
				let r = t.ms;
				(!U(r) || r < 1e3 || r > 6e5 || r % 1e3 != 0) && n.push(N("ms-whole-seconds", {
					field: "ms",
					min: 1e3,
					max: 6e5
				}, ...e));
			}
		}
		e.loot !== void 0 && Nt(e.loot, t, s, n), e.rare !== void 0 && Ft(e, r, t, s, n), t !== void 0 && Rt(e, t, s, n), e.hide !== void 0 && zt(e.hide, t, [s, ["monster-hide"]], n), e.nameColour !== void 0 && e.nameColour !== "red" && e.nameColour !== "gold" && e.nameColour !== "amber" && n.push(N("monster-name-colour", { field: "nameColour" }, s)), e.wears !== void 0 && Lt(e, r, s, n), e.boss !== void 0 && ft(e.boss, [s, ["monster-boss"]], n);
	}), n;
}
function Lt(e, t, n, r) {
	let i = e.wears;
	if (typeof i != "string" || i === "") {
		r.push(N("string-required", { field: "wears" }, n));
		return;
	}
	if (i === e.id) {
		r.push(N("monster-wears-self", { field: "wears" }, n));
		return;
	}
	let a = t.find((e) => H(e) && e.id === i);
	H(a) ? a.wears !== void 0 && r.push(N("monster-wears-chain", {
		field: "wears",
		monster: i
	}, n)) : r.push(N("monster-wears-unknown", {
		field: "wears",
		monster: i
	}, n));
}
function Rt(e, t, n, r) {
	let i = e.loot;
	if (!Array.isArray(i) || e.slots === 0) return;
	let a = (t.items.find((t) => t.id === `${String(e.id)}-corpse`) ?? t.items.find((e) => e.id === "chest"))?.slots;
	a !== void 0 && i.length > a && r.push(N("monster-loot-fit", {
		count: i.length,
		size: a
	}, n));
}
function zt(e, t, n, r) {
	if (!H(e)) {
		r.push(N("monster-hide-object", void 0, ...n));
		return;
	}
	St(e, ["item", "count"], n, r);
	let i = e.item;
	(typeof i != "string" || t !== void 0 && !t.items.some((e) => e.id === i)) && r.push(N("monster-hide-item", { field: "item" }, ...n)), W(e, "count", 1, 3, n, r);
}
// ../../packages/shared/src/house-floors.ts
var Bt = {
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
[...we.map((e) => Bt[e])];
// ../../packages/shared/src/taming.ts
function Vt(e, t) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= 100;
}
function Ht(e, t, n) {
	let r = [];
	n.has(e.item) || r.push(`The taming item "${e.item}" is not an item.`), Vt(e.chance, 1) || r.push("taming: \"chance\" must be a whole number from 1 to 100."), Vt(e.usedUpChance, 0) || r.push("taming: \"usedUpChance\" must be a whole number from 0 to 100.");
	for (let [n, i] of Object.entries(e.kinds)) {
		let e = `taming kind "${n}"`;
		t.has(n) || r.push(`${e}: no monster has this id.`), i.bonus.type !== "experience" && i.bonus.type !== "regen" && r.push(`${e}: the bonus type must be "experience" or "regen".`), Vt(i.bonus.amount, 1) || r.push(`${e}: the bonus "amount" must be a whole number from 1 to 100.`);
	}
	return r;
}
// ../../packages/shared/src/quest.ts
var Ut = ["village", "guard"], Wt = -100;
function Gt(e, t) {
	return (e.stories ?? []).find((e) => e.quests.includes(t));
}
function Kt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function qt(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function Jt(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(N("key-unknown", { key: i }, ...n));
}
function Yt(e) {
	return typeof e == "string" && Ut.includes(e);
}
function Xt(e, t, n, r, i) {
	if (!Kt(e)) {
		r.push(N("not-object", void 0, ...t));
		return;
	}
	Jt(e, ["item", "count"], t, r);
	let a = e.item;
	typeof a != "string" || !n.has(a) ? r.push(N("item-not-in-file", void 0, ...t)) : i?.has(a) === !0 && r.push(N("quest-item-container", void 0, ...t));
	let o = e.count;
	(typeof o != "number" || !Number.isInteger(o) || o < 1) && r.push(N("whole-one-or-more", { field: "count" }, ...t));
}
function Zt(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 100;
}
function Qt(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 1;
}
function $t(e, t, n, r, i, a) {
	if (!Array.isArray(e) || e.length === 0) {
		a.push(N("list-non-empty", { field: "stages" }, ...t));
		return;
	}
	let o = /* @__PURE__ */ new Set();
	e.forEach((e, s) => {
		let c = [...t, ["quest-stage", s]];
		if (!Kt(e)) {
			a.push(N("is-not-object", void 0, ...c));
			return;
		}
		Jt(e, ["want", "works"], c, a), Xt(e.want, [...c, ["stage-field", "want"]], r, a, i);
		let l = e.works;
		if (l !== void 0) {
			if (!Array.isArray(l) || l.length === 0 || l.some((e) => !an(e)) || new Set(l).size !== l.length) a.push(N("quest-works-list", { field: "works" }, ...c));
			else for (let e of l) n.includes(e) ? o.has(e) && a.push(N("quest-lesson-twice", { lesson: String(e) }, ...c)) : a.push(N("quest-works-unknown", {
				field: "works",
				lesson: String(e)
			}, ...c)), o.add(e);
		}
	});
}
function en(e, t, n) {
	if (!Array.isArray(e)) {
		n.push(N("list-required", { field: "stories" }, ["quests-file"]));
		return;
	}
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	e.forEach((e, a) => {
		if (!Kt(e)) {
			n.push(N("story-entry-not-object", { index: a }));
			return;
		}
		let o = e.id, s = typeof o == "string" ? ["story", o] : ["story-entry", a];
		Jt(e, [
			"id",
			"name",
			"zone",
			"opensAtLevel",
			"quests",
			"xpPercent"
		], [s], n);
		let c = e.xpPercent;
		c !== void 0 && !(typeof c == "number" && Number.isInteger(c) && c >= 0 && c <= 100) && n.push(N("whole-range", {
			field: "xpPercent",
			min: 0,
			max: 100
		}, s)), qt(o) ? r.has(o) ? n.push(N("id-repeated", void 0, s)) : r.add(o) : n.push(N("id-format", void 0, s));
		let l = e.name;
		(typeof l != "string" || l.trim() === "") && n.push(N("text-required", { field: "name" }, s)), qt(e.zone) || n.push(N("story-zone", void 0, s));
		let u = e.opensAtLevel;
		Qt(u) || n.push(N("whole-one-or-more", { field: "opensAtLevel" }, s));
		let d = e.quests;
		if (!Array.isArray(d)) n.push(N("story-quests-list", void 0, s));
		else for (let e of d) {
			let r = typeof e == "string" ? t.get(e) : void 0;
			if (typeof e != "string" || r === void 0) {
				n.push(N("story-quests-unknown", void 0, s));
				continue;
			}
			let c = i.get(e);
			c === void 0 ? (i.set(e, typeof o == "string" ? o : a), Qt(u) && r < u && n.push(N("story-quest-level", {
				quest: e,
				level: r,
				opens: u
			}, s))) : n.push(typeof c == "string" ? N("story-quest-twice", {
				quest: e,
				story: c
			}, s) : N("story-quest-twice-entry", {
				quest: e,
				index: c
			}, s));
		}
	});
}
function tn(e, t) {
	if (!Array.isArray(e)) {
		t.push(N("list-required", { field: "pacing" }, ["quests-file"]));
		return;
	}
	let n = /* @__PURE__ */ new Set();
	e.forEach((e, r) => {
		let i = ["pacing-entry", r];
		if (!Kt(e)) {
			t.push(N("is-not-object", void 0, i));
			return;
		}
		Jt(e, ["level", "minutes"], [i], t);
		let a = e.level;
		Qt(a) ? n.has(a) ? t.push(N("pacing-level-twice", { level: a }, i)) : n.add(a) : t.push(N("whole-one-or-more", { field: "level" }, i)), Qt(e.minutes) || t.push(N("whole-one-or-more", { field: "minutes" }, i));
	});
}
function nn(e, t) {
	if (!Kt(e)) return [N("quests-file-not-object")];
	let n = [];
	Jt(e, [
		"format",
		"xpPercent",
		"quests",
		"stories",
		"pacing"
	], [["quests-file"]], n), e.format !== 1 && n.push(N("quests-format")), e.xpPercent !== void 0 && !Zt(e.xpPercent) && n.push(N("whole-range", {
		field: "xpPercent",
		min: 1,
		max: 100
	}, ["quests-file"]));
	let r = e.quests;
	if (!Array.isArray(r)) return n.push(N("quests-list")), n;
	let i = new Set(t.items.map((e) => e.id)), a = new Set(t.items.filter((e) => e.slots !== void 0).map((e) => e.id)), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
	return r.forEach((e, t) => {
		if (!Kt(e)) {
			n.push(N("quest-entry-not-object", { index: t }));
			return;
		}
		let r = e.id, c = typeof r == "string" ? ["quest", r] : ["quest-entry", t];
		Jt(e, [
			"id",
			"name",
			"giver",
			"want",
			"stages",
			"minLevel",
			"reward"
		], [c], n), qt(r) ? o.has(r) ? n.push(N("id-repeated", void 0, c)) : o.add(r) : n.push(N("id-format", void 0, c));
		let l = e.name;
		if ((typeof l != "string" || l.trim() === "") && n.push(N("text-required", { field: "name" }, c)), qt(e.giver) || n.push(N("quest-giver", void 0, c)), Xt(e.want, [c, ["quest-field", "want"]], i, n, a), e.stages !== void 0) {
			let t = e.reward, r = Kt(t) && Array.isArray(t.teaches) ? t.teaches : [];
			$t(e.stages, [c], r, i, a, n);
		}
		let u = e.minLevel;
		u !== void 0 && !Qt(u) && n.push(N("whole-one-or-more", { field: "minLevel" }, c)), typeof r == "string" && s.set(r, Qt(u) ? u : 1);
		let d = e.reward;
		if (!Kt(d)) {
			n.push(N("field-object", { field: "reward" }, c));
			return;
		}
		Jt(d, [
			"items",
			"standing",
			"xpPercent",
			"teaches"
		], [c, ["quest-field", "reward"]], n), d.xpPercent !== void 0 && !Zt(d.xpPercent) && n.push(N("whole-range", {
			field: "reward.xpPercent",
			min: 1,
			max: 100
		}, c));
		let f = d.teaches;
		f !== void 0 && (!Array.isArray(f) || f.length === 0 || f.some((e) => !an(e)) || new Set(f).size !== f.length) && n.push(N("quest-teaches-list", void 0, c));
		let p = d.items;
		Array.isArray(p) ? p.forEach((e, t) => {
			Xt(e, [c, ["quest-reward-item", t]], i, n);
		}) : n.push(N("list-required", { field: "reward.items" }, c));
		let m = d.standing;
		Array.isArray(m) ? m.forEach((e, t) => {
			let r = [c, ["quest-reward-standing", t]];
			if (!Kt(e)) {
				n.push(N("not-object", void 0, ...r));
				return;
			}
			Jt(e, ["faction", "amount"], r, n), Yt(e.faction) || n.push(N("faction-unknown", { list: Ut.join(", ") }, ...r));
			let i = e.amount;
			(typeof i != "number" || !Number.isInteger(i) || i === 0 || i < -100 || i > 100) && n.push(N("quest-amount", {
				min: Wt,
				max: 100
			}, ...r));
		}) : n.push(N("list-required", { field: "reward.standing" }, c));
	}), e.stories !== void 0 && en(e.stories, s, n), e.pacing !== void 0 && tn(e.pacing, n), n;
}
// ../../packages/shared/src/lessons.ts
var rn = [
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
function an(e) {
	return typeof e == "string" && rn.includes(e);
}
// ../../packages/shared/src/achievements.ts
var on = [
	"shirt",
	"sleeve",
	"legs",
	"belt",
	"boots",
	"hair"
], sn = "default", cn = [
	"kills",
	"level",
	"chests",
	"deaths",
	"skill"
];
function ln(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function un(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function dn(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function fn(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function pn(e) {
	return typeof e == "string" && e.trim() !== "";
}
function mn(e, t, n) {
	if (!ln(e)) {
		n.push(`${t}: "condition" must be an object.`);
		return;
	}
	let r = e.type;
	typeof r != "string" || !cn.includes(r) ? n.push(`${t}: the condition "type" must be one of ${cn.join(", ")}.`) : (dn(e, [
		"type",
		"min",
		...r === "kills" ? ["monster"] : r === "skill" ? ["skill"] : []
	], `${t} condition`, n), (!un(e.min) || e.min < 1) && n.push(`${t}: the condition "min" must be a whole number of at least 1.`), r === "kills" && !fn(e.monster) && n.push(`${t}: a "kills" condition needs a "monster" id of lower case letters, digits and hyphens.`), r === "skill" && !M.includes(e.skill) && n.push(`${t}: a "skill" condition needs a "skill" of ${M.join(", ")}.`));
}
function hn(e, t, n, r) {
	if (!ln(e)) {
		r.push(`Outfit entry ${t} is not an object.`);
		return;
	}
	let i = e.id, a = typeof i == "string" ? `outfit "${i}"` : `outfit entry ${t}`;
	dn(e, [
		"id",
		"name",
		"colours"
	], a, r), fn(i) ? n.has(i) ? r.push(`${a}: the id is used more than once.`) : n.add(i) : r.push(`${a}: the id must be a non-empty string of lower case letters, digits and hyphens.`), pn(e.name) || r.push(`${a}: "name" must be a non-empty string.`);
	let o = e.colours;
	if (!ln(o)) r.push(`${a}: "colours" must be an object with ${on.join(", ")}.`);
	else {
		dn(o, on, `${a} "colours"`, r);
		for (let e of on) {
			let t = Object.hasOwn(o, e) ? o[e] : void 0;
			Array.isArray(t) && t.length === 4 && t.every((e) => typeof e == "string" && /^[A-Za-z]$/.test(e)) || r.push(`${a}: the colour "${e}" must be a list of four palette keys (one letter each): light, mid, dark, darkest.`);
		}
	}
}
function gn(e, t, n, r, i) {
	if (!ln(e)) {
		i.push(`Achievement entry ${t} is not an object.`);
		return;
	}
	let a = e.id, o = typeof a == "string" ? `achievement "${a}"` : `achievement entry ${t}`;
	dn(e, [
		"id",
		"name",
		"description",
		"condition",
		"outfit",
		"retired"
	], o, i), e.retired !== void 0 && e.retired !== !0 && i.push(`${o}: "retired" must be true or absent.`), fn(a) ? n.has(a) ? i.push(`${o}: the id is used more than once.`) : n.add(a) : i.push(`${o}: the id must be a non-empty string of lower case letters, digits and hyphens.`), pn(e.name) || i.push(`${o}: "name" must be a non-empty string.`), pn(e.description) || i.push(`${o}: "description" must be a non-empty string.`), mn(e.condition, o, i);
	let s = e.outfit;
	typeof s != "string" || !r.has(s) ? i.push(`${o}: "outfit" must be the id of an outfit of the file.`) : s === "default" && i.push(`${o}: "outfit" must not be "${sn}", which needs no achievement.`);
}
function _n(e) {
	let t = [];
	if (!ln(e)) return ["The achievements file is not an object."];
	dn(e, [
		"format",
		"outfits",
		"achievements"
	], "The achievements file", t), e.format !== 1 && t.push("The achievements file must have format 1.");
	let n = e.outfits, r = e.achievements;
	if (Array.isArray(n) || t.push("The achievements file must have an \"outfits\" list."), Array.isArray(r) || t.push("The achievements file must have an \"achievements\" list."), !Array.isArray(n) || !Array.isArray(r)) return t;
	let i = /* @__PURE__ */ new Set();
	n.forEach((e, n) => hn(e, n, i, t)), i.has("default") || t.push(`The achievements file must have the outfit "${sn}".`);
	let a = /* @__PURE__ */ new Set();
	r.forEach((e, n) => gn(e, n, a, i, t));
	let o = /* @__PURE__ */ new Set();
	for (let e of r) {
		let n = ln(e) ? e.outfit : void 0;
		typeof n == "string" && i.has(n) && n !== "default" && (o.has(n) && t.push(`The outfit "${n}" is unlocked by more than one achievement.`), o.add(n));
	}
	return t;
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
var vn = 1e5;
// ../../packages/shared/src/stall-data.ts
function yn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function bn(e, t, n = 2 ** 53 - 1) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= n;
}
var xn = (e, t) => Object.keys(e).every((e) => t.includes(e));
function Sn(e, t, n) {
	if (!yn(e)) return ["The stalls file is not an object."];
	if (e.format !== 1) return ["The stalls file must have \"format\": 1."];
	let r = e.standIns;
	if (!Array.isArray(r)) return ["The stalls file needs a \"standIns\" list."];
	let i = [], a = [];
	return r.forEach((e, r) => {
		let o = `Stand-in ${r}`;
		if (!yn(e) || !xn(e, [
			"x",
			"y",
			"level",
			"owner",
			"lines"
		])) {
			i.push(`${o} is not an object of x, y, level, owner and lines.`);
			return;
		}
		let { x: s, y: c, level: l, owner: u, lines: d } = e;
		if (!bn(s, 0) || !bn(c, 0) || !bn(l, 0)) {
			i.push(`${o}: the stand must be made of whole numbers.`);
			return;
		}
		if (typeof u != "string" || D(u) !== u) {
			i.push(`${o}: the owner must be a character name.`);
			return;
		}
		if (!Array.isArray(d) || d.length < 1 || d.length > 8) {
			i.push(`${o}: "lines" must be a list of 1 to 8.`);
			return;
		}
		let f = !0;
		d.forEach((e, n) => {
			let r = `${o} line ${n}`;
			if (!yn(e) || !xn(e, [
				"item",
				"count",
				"price"
			]) || typeof e.item != "string" || typeof e.count != "number") {
				i.push(`${r} must be an item, a count and a price.`), f = !1;
				return;
			}
			let a = ee(t, e.item);
			x([{
				kind: e.item,
				count: e.count
			}], t).length > 0 || e.item === "gold-coin" ? (i.push(`${r}: "${e.item}" must be a known item that may be set out, in a count of 1 up to its stack limit.`), f = !1) : bn(e.price, a?.value ?? 1, 1e5) || (i.push(`${r}: the price must be whole, from the item's value (${a?.value ?? 1}) to ${vn}.`), f = !1);
		}), f && (n !== void 0 && je(n, l, s, c) !== 11 && i.push(`${o} at (${s}, ${c}) on level ${l} is not a stall stand.`), a.some((e) => e.x === s && e.y === c && e.level === l) ? i.push(`${o} is on the stand (${s}, ${c}) on level ${l}, which another holds.`) : a.some((e) => e.owner === u) && i.push(`${o} is the second of ${u}.`), a.push({
			x: s,
			y: c,
			level: l,
			owner: u
		}));
	}), i;
}
// ../../packages/shared/src/house-agent.ts
var Cn = "home-maker", wn = [
	...Object.values({
		helmet: "straw-hat",
		armour: "plain-shirt",
		legs: "plain-trousers",
		boots: "plain-boots"
	}),
	"hood",
	"full-helm",
	"plate-armour"
], Tn = [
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
}, En = {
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
}, Dn = [
	"shop",
	"smith",
	"houseAgent",
	"houseMaker",
	"houseHandyman",
	"houseGuide"
], On = ["stairs", "bed"], kn = 1e6, An = {
	quest: { valid: (e) => typeof e == "string" },
	lesson: {
		valid: an,
		choices: rn
	},
	price: { valid: (e) => typeof e == "number" && Number.isInteger(e) && e >= 1 && e <= 1e6 },
	arrival: { valid: (e) => typeof e == "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(e) },
	service: {
		valid: (e) => typeof e == "string" && On.includes(e),
		choices: On
	}
}, jn = [
	"ask",
	"cheeky",
	"yes",
	"no"
], Mn = 2;
function Nn(e) {
	return e.effect === "say" && e.reply !== void 0;
}
function Pn(e) {
	return e.effect !== "end" && !Nn(e);
}
var Fn = jn.filter((e) => e !== "no"), In = "extend", Ln = "wake", Rn = "scene-";
function zn(e) {
	return e.startsWith(Rn);
}
var Bn = 1e3;
function Vn(e, t, n) {
	return typeof e != "number" || !Number.isInteger(e) || e < 1 ? N("whole-one-or-more", { field: t }, ...n) : e > 1e6 ? N("npc-price-max", {
		field: t,
		max: kn
	}, ...n) : null;
}
var Hn = "a little while", Un = "1000000";
function Wn(e) {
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
	for (let i of Object.keys(e)) t.includes(i) || r.push(N("key-unknown", { key: i }, ...n));
}
function Gn(e, t, n, r) {
	typeof e != "string" || !/^[a-z0-9-]+$/.test(e) ? r.push(N("id-format", void 0, ...t)) : n.has(e) ? r.push(N("id-repeated", void 0, ...t)) : n.add(e);
}
function Kn(e) {
	return Math.max(0, ...Wn(e.split("{departure}").join(Hn).split("{price}").join(Un)).map((e) => e.length));
}
function qn(e) {
	return e.replace("{price}", Un).length;
}
function Jn(e, t, n) {
	let r = e.line;
	typeof r == "string" && Kn(r) > 140 && n.push(N("npc-line-long", { max: 140 }, ...t));
}
function Yn(e, t, n, r) {
	let i = e[t];
	(typeof i != "string" || i.trim() === "") && r.push(N("text-required", { field: t }, ...n));
}
var Xn = [
	"house-floor-up",
	"house-floor-down",
	"house-give-up"
], Zn = ["house-floor-drop-up", "house-floor-drop-down"], Qn = On, $n = Object.keys(En);
function er(e) {
	return typeof e == "string" && $n.includes(e) ? En[e] : void 0;
}
function tr(e, t) {
	return e?.allowed.includes(t) === !0;
}
function nr(e, t) {
	return e.by.length === 0 || e.by.some((e) => t.roles.includes(e));
}
function rr(e, t, n) {
	return nr(e, t) && (!e.first || n === void 0);
}
function ir(e) {
	return {
		list: e.slice(0, -1).join(", "),
		last: e[e.length - 1]
	};
}
function ar(e, t, n, r, i) {
	return n.length === 1 ? N(e, {
		...r,
		kind: n[0]
	}, ...i) : N(t, {
		...r,
		...ir(n)
	}, ...i);
}
var or = {
	quest: (e, t) => N("npc-need-quest", void 0, ...t),
	lesson: (e, t) => N("npc-need-lesson", {
		effect: e,
		list: rn.join(", ")
	}, ...t),
	price: (e, t) => N("npc-need-price", { effect: e }, ...t),
	arrival: (e, t) => N("npc-need-arrival", { effect: e }, ...t),
	service: (e, t) => N("npc-need-service", {
		effect: e,
		list: Qn.join(", ")
	}, ...t)
}, sr = ir($n.filter((e) => En[e].textPrice && e !== "house-maker-visit")), cr = Dn.filter((e) => Xn.some((t) => En[t].by.includes(e))), lr = (() => {
	let e = [];
	for (let t of Tn) {
		let n = $n.filter((e) => tr(er(e), t)), r = e.find((e) => e.effects.join() === n.join());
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
})(), ur = [
	"none",
	"active",
	"done"
], dr = 40;
function fr(e, t, n, r) {
	Array.isArray(e) ? e.forEach((e, i) => {
		let a = [...t, ["condition", i]];
		if (!K(e)) r.push(N("is-not-object", void 0, ...a));
		else if (e.type === "quest") {
			q(e, [
				"type",
				"quest",
				"state"
			], a, r);
			let t = e.quest;
			(typeof t != "string" || n !== void 0 && !n.quests.some((e) => e.id === t)) && r.push(N("npc-condition-quest", void 0, ...a)), typeof e.state == "string" && ur.includes(e.state) || r.push(N("npc-condition-state", void 0, ...a));
		} else if (e.type === "standing") {
			q(e, [
				"type",
				"faction",
				"min"
			], a, r), typeof e.faction == "string" && Ut.includes(e.faction) || r.push(N("faction-unknown", { list: Ut.join(", ") }, ...a));
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < -100 || t > 100) && r.push(N("whole-range", {
				field: "min",
				min: Wt,
				max: 100
			}, ...a));
		} else if (e.type === "level") {
			q(e, ["type", "min"], a, r);
			let t = e.min;
			(typeof t != "number" || !Number.isInteger(t) || t < 1) && r.push(N("whole-one-or-more", { field: "min" }, ...a));
		} else e.type === "lesson" ? (q(e, ["type", "lesson"], a, r), an(e.lesson) || r.push(N("npc-condition-lesson", { list: rn.join(", ") }, ...a))) : e.type === "gender" ? (q(e, ["type", "gender"], a, r), e.gender !== "male" && e.gender !== "female" && r.push(N("npc-condition-gender", void 0, ...a))) : r.push(N("npc-condition-type", void 0, ...a));
	}) : r.push(N("npc-requires-list", void 0, ...t));
}
function pr(e, t) {
	return Array.isArray(e) && e.some((e) => K(e) && e.type === "level" && typeof e.min == "number" && e.min >= t);
}
function mr(e, t, n, r) {
	let i = e.reply;
	i !== void 0 && ((t !== "say" || e.next !== void 0) && r.push(N("npc-reply", void 0, ...n)), t === "say" && (e.tone === void 0 || e.tone === "no") && r.push(N("npc-tone-list", { list: Fn.join(", ") }, ...n)), typeof i != "string" || i.trim() === "" ? r.push(N("text-required", { field: "reply" }, ...n)) : Kn(i) > 140 && r.push(N("npc-line-long", { max: 140 }, ...n)));
}
function hr(e, t, n, r) {
	let i = e.comeBack;
	i !== void 0 && (tr(er(t), "comeBack") && !pr(e.requires, 2) && r.push(N("npc-comeback-level", void 0, ...n)), typeof i != "string" || i.trim() === "" ? r.push(N("text-required", { field: "comeBack" }, ...n)) : i.includes("{level}") || r.push(N("npc-comeback-placeholder", void 0, ...n)));
}
function gr(e, t, n, r, i, a) {
	let o = e.stageNext, s = typeof e.quest == "string" ? i.quests?.quests.find((t) => t.id === e.quest) : void 0, c = s === void 0 || s.giver !== i.npc ? void 0 : s.stages?.length ?? 0;
	t === "quest-done" && c !== void 0 && c > 0 && o === void 0 ? a.push(_r(n, s?.id ?? "", c)) : o !== void 0 && tr(er(t), "stageNext") && (!Array.isArray(o) || o.length === 0 || o.some((e) => typeof e != "string") ? a.push(N("npc-stage-next-list", void 0, ...n)) : (c === 0 ? a.push(N("npc-stage-next-none", { quest: s?.id ?? "" }, ...n)) : c !== void 0 && o.length !== c && a.push(_r(n, s?.id ?? "", c)), o.forEach((e, t) => {
		i.nexts.push({
			target: e,
			where: [...n, ["stage-next", t]],
			from: r
		});
	})));
}
function _r(e, t, n) {
	return N(n === 1 ? "npc-stage-next-one" : "npc-stage-next-many", {
		quest: t,
		count: n
	}, ...e);
}
function vr(e, t, n, r, i) {
	let a = er(t);
	if (a !== void 0 && nr(a, n)) {
		for (let n of a.required) if (!An[n].valid(e[n]) && (t !== "teach" || n !== "price" || e[n] !== 0)) {
			let a = n === "price" && typeof e[n] == "number" && Number.isInteger(e[n]) && e[n] > 1e6;
			i.push(a ? N("npc-need-price-max", {
				effect: t,
				max: kn
			}, ...r) : or[n](t, r));
		}
	}
	for (let { fields: n, effects: a, code: o, values: s } of lr) !(typeof t == "string" && a.includes(t)) && n.some((t) => e[t] !== void 0) && i.push(N(o, s, ...r));
}
function yr(e, t, n, r) {
	let i = e.tone;
	i !== void 0 && (typeof i != "string" || !jn.includes(i) ? r.push(N("npc-tone-list", { list: jn.join(", ") }, ...n)) : (t === "end" && i !== "no" && r.push(N("npc-tone-end", void 0, ...n)), (t === "trade" || t === "merge") && i !== "yes" && r.push(N("npc-tone-trade", void 0, ...n))));
}
function br(e) {
	let t = e.requires;
	return Array.isArray(t) && t.some((t) => K(t) && t.type === "quest" && t.quest === e.quest && t.state === "none");
}
function xr(e, t, n, r) {
	let i = e.openings;
	Array.isArray(i) ? i.forEach((e, i) => {
		let a = [...t, ["opening", i]];
		if (!K(e)) {
			r.push(N("is-not-object", void 0, ...a));
			return;
		}
		q(e, ["node", "requires"], a, r);
		let o = e.node;
		typeof o == "string" ? n.nexts.push({
			target: o,
			where: a,
			from: void 0
		}) : r.push(N("npc-next-id", void 0, ...a)), fr(e.requires, a, n.quests, r);
	}) : r.push(N("list-required", { field: "openings" }, ...t));
}
function Sr(e, t, n, r, i) {
	let a = e.choices, o = Array.isArray(a) ? a.map((e) => K(e) ? e : {}) : [];
	if (!Array.isArray(a) || o.every(Nn) || o.filter(Pn).length > 4) {
		i.push(N("npc-choices-list", { max: 4 }, ...t));
		return;
	}
	a.forEach((e, a) => {
		if (!K(e)) {
			i.push(N("is-not-object", void 0, ...t, ["choice-entry", a]));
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
			...Tn
		], s, i), Gn(o, s, r.choiceIds, i), Yn(e, "text", s, i);
		let c = e.text;
		typeof c == "string" && qn(c) > 48 && i.push(N("npc-answer-long", { max: 48 }, ...s));
		let l = e.effect, u = er(l);
		if (u === void 0 && i.push(N("npc-effect-list", { list: $n.join(", ") }, ...s)), yr(e, l, s, i), l === "trade" && (r.hasTrade = !0), l === "merge" && (r.hasMerge = !0), u !== void 0 && l === "house-maker-visit" && (nr(u, r) ? (r.houseVisits += 1, r.houseVisits > 1 && i.push(N("npc-effect-twice", { effect: "house-maker-visit" }, ...s))) : i.push(ar("npc-effect-kind", "npc-effect-kinds", u.by, { effect: "house-maker-visit" }, s))), u !== void 0 && typeof l == "string" && Xn.includes(l) && (rr(u, r, n) ? r.houseEffects.has(l) ? i.push(N("npc-effect-twice", { effect: l }, ...s)) : r.houseEffects.add(l) : i.push(r.isHouseMaker && l === "house-give-up" ? N("npc-maker-no-give-up", void 0, ...s) : r.isHouseAgent && l !== "house-give-up" ? N("npc-agent-no-effect", { effect: l }, ...s) : ar("npc-house-kind", "npc-house-kinds", cr, {}, s))), u !== void 0 && typeof l == "string" && Zn.includes(l) && (nr(u, r) ? r.houseEffects.has(l) ? i.push(N("npc-effect-twice", { effect: l }, ...s)) : r.houseEffects.add(l) : i.push(ar("npc-drop-kind", "npc-drop-kinds", u.by, { effect: l }, s))), u !== void 0 && l === "house-move") {
			let t = e.service;
			nr(u, r) ? typeof t == "string" && Qn.includes(t) && (r.moves.has(t) ? i.push(N("npc-service-twice", { service: t }, ...s)) : r.moves.add(t)) : i.push(ar("npc-effect-kind", "npc-effect-kinds", u.by, { effect: "house-move" }, s));
		}
		vr(e, l, r, s, i);
		let d = e.text;
		u !== void 0 && l === "house-buy" && (rr(u, r, n) ? (r.houseBuys += 1, r.houseBuys > 1 && i.push(N("npc-effect-twice", { effect: "house-buy" }, ...s))) : i.push(ar("npc-buy-kind", "npc-buy-kinds", u.by, {}, s))), typeof d == "string" && d.includes("{price}") && u?.textPrice !== !0 && i.push(N("npc-price-text", sr, ...s)), u?.first === !0 && u.by.length === 0 && n !== void 0 && i.push(N("npc-first-only", { effect: l }, ...s)), l === "depart" && !pr(e.requires, 8) && i.push(N("npc-depart-level", { level: 8 }, ...s)), typeof e.quest == "string" && (l === "quest-start" || l === "quest-done" && br(e)) && r.startedQuests.add(e.quest);
		let f = e.quest;
		if (tr(u, "quest") && typeof f == "string" && r.quests !== void 0) {
			let t = r.quests.quests.find((e) => e.id === f);
			(t === void 0 || t.giver !== r.npc) && i.push(N("npc-quest-giver", void 0, ...s));
			let n = l === "quest-start" ? Gt(r.quests, f) : void 0;
			n !== void 0 && !pr(e.requires, n.opensAtLevel) && i.push(N("npc-story-level", {
				quest: f,
				level: String(n.opensAtLevel)
			}, ...s));
		}
		let p = e.next;
		p !== void 0 && (typeof p == "string" ? r.nexts.push({
			target: p,
			where: s,
			from: n
		}) : i.push(N("npc-next-id", void 0, ...s))), gr(e, l, s, n, r, i), hr(e, l, s, i), mr(e, l, s, i), e.requires !== void 0 && fr(e.requires, s, r.quests, i);
	});
	let s = a.map((e) => K(e) ? e.effect : void 0);
	s.filter((e) => e === "end").length > 1 && i.push(N("npc-end-twice", void 0, ...t)), s.filter((e) => e === "trade" || e === "merge").length > 1 && i.push(N("npc-trade-merge-twice", void 0, ...t)), s.includes("house-maker-visit") && o.filter((e) => Pn(e) && e.effect !== "house-maker-visit").length > Mn && i.push(N("npc-visit-room", { max: Mn }, ...t));
	for (let e of Fn) o.filter((t) => Nn(t) && t.tone === e).length > 1 && i.push(N("npc-filler-twice", { tone: e }, ...t));
}
function Cr(e, t, n, r) {
	let i = e.nodes;
	if (!Array.isArray(i)) {
		r.push(N("list-required", { field: "nodes" }, ...t));
		return;
	}
	let a = /* @__PURE__ */ new Set();
	i.forEach((e, i) => {
		if (!K(e)) {
			r.push(N("is-not-object", void 0, ...t, ["node-entry", i]));
			return;
		}
		let o = e.id, s = [...t, typeof o == "string" ? ["node", o] : ["node-entry", i]];
		q(e, [
			"id",
			"line",
			"choices"
		], s, r), Gn(o, s, a, r), Yn(e, "line", s, r), Jn(e, s, r), typeof o == "string" && zn(o) && Array.isArray(e.choices) && e.choices.length === 0 || Sr(e, s, typeof o == "string" ? o : void 0, n, r);
	});
	for (let { target: e, where: t } of n.nexts) a.has(e) || r.push(N("npc-next-unknown", { target: e }, ...t));
	let o = /* @__PURE__ */ new Set(), s = [void 0];
	n.isHouseAgent && a.has("extend") && (o.add(In), s.push(In)), a.has("wake") && (o.add(Ln), s.push(Ln));
	for (let e of a) zn(e) && (o.add(e), s.push(e));
	for (; s.length > 0;) {
		let e = n.nexts.filter((e) => s.includes(e.from) && a.has(e.target) && !o.has(e.target));
		s = [];
		for (let t of e) o.has(t.target) || (o.add(t.target), s.push(t.target));
	}
	for (let e of a) o.has(e) || r.push(N("npc-node-unreached", void 0, ...t, ["node", e]));
}
function wr(e, t, n, r) {
	let i = e.houseAgent, a = [...t, ["house-agent"]];
	if (!K(i)) {
		r.push(N("not-object", void 0, ...a));
		return;
	}
	q(i, ["rent"], a, r);
	let o = i.rent;
	if (o !== void 0) {
		if (!K(o)) r.push(N("field-object", { field: "rent" }, ...a));
		else {
			let e = [...a, ["house-rent"]];
			q(o, ["gold", "reminderDays"], e, r);
			let t = Vn(o.gold, "gold", e);
			t !== null && r.push(t);
			let n = o.reminderDays;
			(typeof n != "number" || !Number.isSafeInteger(n) || n < 1) && r.push(N("whole-one-or-more", { field: "reminderDays" }, ...e));
		}
	}
	n.houseEffects.has("house-give-up") || r.push(N("npc-agent-needs-give-up", void 0, ...a));
}
var Tr = [
	"visit",
	"stairs",
	"bed",
	"dropUp",
	"dropDown"
];
function Er(e, t, n, r) {
	let i = e.houseMaker, a = [...t, ["house-maker"]];
	if (!K(i)) {
		r.push(N("not-object", void 0, ...a));
		return;
	}
	q(i, ["prices"], a, r);
	let o = i.prices;
	if (!K(o)) r.push(N("field-object", { field: "prices" }, ...a));
	else {
		let e = [...a, ["house-prices"]];
		q(o, [
			"floorUp",
			"floorDown",
			...Tr
		], e, r);
		for (let t of [
			"floorUp",
			"floorDown",
			...Tr
		]) {
			let n = o[t], i = n === void 0 && Tr.includes(t) ? null : Vn(n, t, e);
			i !== null && r.push(i);
		}
	}
	n.isHouseAgent && r.push(N("npc-agent-and-maker", void 0, ...a));
	for (let e of n.moves) K(o) && o[e] !== void 0 || r.push(N("npc-move-price", { service: e }, ...a));
	for (let e of ["house-floor-up", "house-floor-down"]) n.houseEffects.has(e) || r.push(N("npc-maker-needs-effect", { effect: e }, ...a));
}
function Dr(e, t, n, r) {
	e.houseHandyman !== !0 && r.push(N("npc-handyman-true", void 0, ...t)), (n.isHouseAgent || n.isHouseMaker || n.isHouseGuide) && r.push(N("npc-handyman-exclusive", void 0, ...t)), n.houseVisits === 0 && r.push(N("npc-handyman-needs-visit", void 0, ...t));
}
function Or(e, t, n) {
	let r = [...t, ["smith"]];
	if (!K(e)) {
		n.push(N("not-object", void 0, ...r));
		return;
	}
	q(e, ["feePercent"], r, n);
	let i = e.feePercent;
	(typeof i != "number" || !Number.isInteger(i) || i < 1 || i > 1e3) && n.push(N("whole-range", {
		field: "feePercent",
		min: 1,
		max: Bn
	}, ...r));
}
function kr(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map(), o = e[t];
	if (!Array.isArray(o) || o.length > dr) return i.push(N("npc-shop-list", {
		field: t,
		max: dr
	}, ...n)), a;
	let s = /* @__PURE__ */ new Set();
	return o.forEach((e, o) => {
		let c = [...n, [t === "sells" ? "shop-sells" : "shop-buys", o]];
		if (!K(e)) {
			i.push(N("is-not-object", void 0, ...c));
			return;
		}
		q(e, t === "buys" ? [
			"item",
			"price",
			"freshOnly"
		] : ["item", "price"], c, i);
		let l = e.item, u = e.price;
		typeof l != "string" || r !== void 0 && !r.items.some((e) => e.id === l) ? i.push(N("item-not-in-file", void 0, ...c)) : l === "gold-coin" ? i.push(N("npc-shop-coin", { item: l }, ...c)) : s.has(l) ? i.push(N("npc-shop-item-twice", { item: l }, ...c)) : (s.add(l), typeof u == "number" && a.set(l, u));
		let d = Vn(u, "price", c);
		d !== null && i.push(d);
		let f = e.freshOnly;
		f === void 0 || f === !0 && typeof l == "string" && l.endsWith("-corpse") || i.push(N("npc-shop-fresh", void 0, ...c));
	}), a;
}
function Ar(e, t, n, r) {
	if (!K(e)) {
		r.push(N("not-object", void 0, ...t));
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
		r.push(N("whole-range", {
			field: n,
			min: i,
			max: a
		}, ...t));
	}, a = i("cap", 1, 1e5);
	if (a !== void 0) {
		i("refillGold", 1, a);
		for (let [e, i] of n) i > a && r.push(N("npc-purse-cap", { item: e }, ...t));
	} else i("refillGold", 1, 1e5);
	i("refillEveryMs", 50, 864e5);
}
function jr(e, t, n, r, i) {
	let a = e.shop, o = [...t, ["shop"]];
	if (!K(a)) {
		i.push(N("not-object", void 0, ...o));
		return;
	}
	n.hasTrade || i.push(N("npc-shop-needs-trade", void 0, ...o)), q(a, [
		"sells",
		"buys",
		"purse"
	], o, i);
	let s = kr(a, "sells", o, r, i), c = kr(a, "buys", o, r, i);
	a.purse !== void 0 && Ar(a.purse, [...o, ["purse"]], c, i);
	for (let [e, t] of s) {
		let n = c.get(e);
		n !== void 0 && t <= n && i.push(N("npc-shop-margin", { item: e }, ...o));
	}
}
function Mr(e, t, n, r) {
	if (!K(e)) {
		r.push(N("npc-look-object", void 0, ...t));
		return;
	}
	let i = [...t, ["look"]];
	q(e, [
		"body",
		"picture",
		"parts",
		"colours"
	], i, r), e.body !== "man" && e.body !== "woman" && r.push(N("npc-look-body", void 0, ...t));
	let a = e.picture;
	a !== void 0 && (typeof a != "string" || a === "") && r.push(N("npc-look-picture", void 0, ...t));
	let o = e.parts;
	if (o !== void 0) {
		if (!Array.isArray(o)) r.push(N("npc-look-parts", void 0, ...t));
		else {
			let e = /* @__PURE__ */ new Set();
			for (let i of o) {
				if (e.has(i)) r.push(N("npc-look-part-twice", { part: String(i) }, ...t));
				else if (typeof i != "string" || !wn.includes(i)) {
					let e = typeof i == "string" && n?.items.some((e) => e.id === i) === !0;
					r.push(N(e ? "npc-look-part-equipment" : "npc-look-part-unknown", { part: String(i) }, ...t));
				}
				e.add(i);
			}
		}
	}
	let s = e.colours;
	if (s !== void 0) {
		if (!K(s)) r.push(N("npc-look-colours-object", void 0, ...t));
		else {
			q(s, on, [...i, ["look-colours"]], r);
			for (let [e, n] of Object.entries(s)) !on.some((t) => t === e) || Array.isArray(n) && n.length === 4 && n.every((e) => typeof e == "string" && /^[A-Za-z]$/.test(e)) || r.push(N("npc-look-colour", { material: e }, ...t));
		}
	}
}
function Nr(e, t, n) {
	let r = [];
	if (!K(e)) return [N("npcs-file-not-object")];
	q(e, ["format", "npcs"], [["npcs-file"]], r), e.format !== 1 && r.push(N("npcs-format"));
	let i = e.npcs;
	if (!Array.isArray(i)) return r.push(N("npcs-list")), r;
	let a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = [], c;
	if (i.forEach((e, i) => {
		if (!K(e)) {
			r.push(N("is-not-object", void 0, ["npc-entry", i]));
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
		], d, r), e.houseGuide !== void 0 && e.houseGuide !== !0 && r.push(N("npc-guide-true", void 0, u)), Gn(l, d, a, r), Yn(e, "name", d, r), Yn(e, "line", d, r), Jn(e, d, r);
		let f = {
			npc: typeof l == "string" ? l : "",
			quests: t,
			choiceIds: /* @__PURE__ */ new Set(),
			nexts: [],
			hasTrade: !1,
			hasMerge: !1,
			roles: Dn.filter((t) => t === "houseGuide" ? e[t] === !0 : e[t] !== void 0),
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
		if (Sr(e, d, void 0, f, r), e.openings !== void 0 && xr(e, d, f, r), e.nodes !== void 0) Cr(e, d, f, r);
		else for (let { target: e, where: t } of f.nexts) r.push(N("npc-next-unknown", { target: e }, ...t));
		e.shop === void 0 ? f.hasTrade && r.push(N("npc-trade-needs-shop", void 0, u)) : jr(e, d, f, n, r), e.smith === void 0 ? f.hasMerge && r.push(N("npc-merge-needs-smith", void 0, u)) : (Or(e.smith, d, r), f.hasMerge || r.push(N("npc-smith-needs-merge", void 0, u))), e.look !== void 0 && Mr(e.look, d, n, r), f.isHouseAgent && wr(e, d, f, r), f.isHouseMaker && Er(e, d, f, r), f.isHandyman && Dr(e, d, f, r), f.houseVisits > 0 && s.push(s.length === 0 ? u : [typeof l == "string" ? "npc-more" : "npc-entry-more", u[1]]), l === "home-maker" && K(e.houseMaker) && K(e.houseMaker.prices) && (c = e.houseMaker.prices.visit), f.isHouseGuide && f.houseBuys !== 1 && r.push(N("npc-guide-needs-buy", void 0, u)), o.set(f.npc, f.startedQuests);
	}), s.length > 0 && c === void 0 && r.push(N("npc-visit-needs-fee", { npc: Cn }, ...s)), t !== void 0) for (let e of t.quests) {
		let t = o.get(e.giver);
		t === void 0 ? r.push(N("npc-giver-unknown", { giver: String(e.giver) }, ["quest", String(e.id)])) : t.has(e.id) || r.push(N("npc-giver-no-start", { giver: String(e.giver) }, ["quest", String(e.id)]));
	}
	return r;
}
d.indexOf("amulet"), m(12e4, 20);
// ../../packages/shared/src/daily.ts
var Pr = /^[a-z0-9-]+$/;
function Fr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ir(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function Lr(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Rr(e, t, n, r, i, a) {
	let o = e[t];
	(!Ir(o) || o < n || o > r) && a.push(`${i}: "${t}" must be a whole number from ${n} to ${r}.`);
}
function zr(e, t, n, r) {
	Lr(e, ["items", "xpPercent"], `${t} reward`, r), e.xpPercent !== void 0 && Rr(e, "xpPercent", 1, 100, `${t} reward`, r);
	let i = e.items;
	i !== void 0 && (Array.isArray(i) ? i.forEach((e, i) => {
		let a = `${t} reward item ${i}`;
		if (!Fr(e)) {
			r.push(`${a} is not an object.`);
			return;
		}
		Lr(e, ["item", "count"], a, r);
		let o = e.item;
		typeof o != "string" || !Pr.test(o) ? r.push(`${a}: "item" must be a non-empty id.`) : n !== void 0 && !n.includes(o) && r.push(`${a}: the item "${o}" does not exist.`), Rr(e, "count", 1, 100, a, r);
	}) : r.push(`${t} reward: "items" must be a list of { "item", "count" }.`));
}
function Br(e, t, n, r) {
	let i = [];
	if (!Fr(e)) return ["The daily file is not an object."];
	Lr(e, ["format", "tasks"], "The daily file", i), e.format !== 1 && i.push("The daily file must have format 1.");
	let a = e.tasks;
	if (!Array.isArray(a) || a.length === 0) return i.push("The daily file must have a non-empty \"tasks\" list."), i;
	a.every((e) => Fr(e) && e.retired === !0) && i.push("The daily file must keep at least one task that is not retired.");
	let o = [];
	return a.forEach((e, a) => {
		let s = `Daily task ${a}`;
		if (!Fr(e)) {
			i.push(`${s} is not an object.`);
			return;
		}
		Lr(e, [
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
		typeof c != "string" || !Pr.test(c) ? i.push(`${s}: "id" must be a non-empty string of lower case letters, digits and hyphens.`) : o.includes(c) ? i.push(`${s}: the id "${c}" is used more than once.`) : o.push(c), (typeof e.text != "string" || e.text.length === 0) && i.push(`${s}: "text" must be a non-empty string.`), Rr(e, "count", 1, 100, s, i);
		let l = e.kind;
		if (l !== "kill" && l !== "bring") i.push(`${s}: "kind" must be "kill" or "bring".`);
		else {
			let a = l === "kill" ? "monster" : "item", o = l === "kill" ? "item" : "monster", c = e[a];
			if (typeof c != "string" || !Pr.test(c)) i.push(`${s}: a "${l}" task needs "${a}" as a non-empty id.`);
			else {
				let e = l === "kill" ? t : n;
				e !== void 0 && !e.includes(c) ? i.push(`${s}: the ${a} "${c}" does not exist.`) : l === "bring" && r?.includes(c) === !0 && i.push(`${s}: the item "${c}" is a container (an item with slots) and cannot be handed in.`);
			}
			e[o] !== void 0 && i.push(`${s}: a "${l}" task must not have "${o}".`);
		}
		let u = e.reward;
		Fr(u) ? zr(u, s, n, i) : i.push(`${s}: "reward" must be an object.`);
	}), i;
}
// ../../packages/shared/src/store.ts
var Vr = 1e6, Hr = ["outfits"], Ur = ["gender", "name"];
function Wr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Gr(e, t, n = 2 ** 53 - 1) {
	return typeof e == "number" && Number.isInteger(e) && e >= t && e <= n;
}
function Kr(e) {
	return typeof e == "string" && /^[a-z0-9-]+$/.test(e);
}
function qr(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(`${n}: the key "${i}" is not part of the format.`);
}
function Jr(e, t, n, r) {
	if (!Wr(e)) {
		r.push(`Pack entry ${t} is not an object.`);
		return;
	}
	let i = e.id, a = typeof i == "string" ? `pack "${i}"` : `pack entry ${t}`;
	qr(e, [
		"id",
		"name",
		"diamonds",
		"bonusPercent",
		"eurCents",
		"plnGrosze"
	], a, r), Kr(i) ? n.has(i) ? r.push(`${a}: the id is used more than once.`) : n.add(i) : r.push(`${a}: the id must be a non-empty string of lower case letters, digits and hyphens.`), (typeof e.name != "string" || e.name.trim() === "") && r.push(`${a}: "name" must be a non-empty string.`), Gr(e.diamonds, 1, 1e6) || r.push(`${a}: "diamonds" must be a whole number from 1 to ${Vr}.`), Gr(e.bonusPercent, 0) || r.push(`${a}: "bonusPercent" must be a whole number of 0 or more.`);
	for (let t of ["eurCents", "plnGrosze"]) Gr(e[t], 1) || r.push(`${a}: "${t}" must be a whole number of at least 1.`);
}
function Yr(e, t, n, r, i) {
	if (!Wr(e)) {
		i.push(`Offer entry ${t} is not an object.`);
		return;
	}
	let a = e.outfit, o = typeof a == "string" ? `offer "${a}"` : `offer entry ${t}`;
	qr(e, [
		"outfit",
		"price",
		"category"
	], o, i), typeof a != "string" || !r.has(a) ? i.push(`${o}: "outfit" must be the id of an outfit of the file.`) : n.has(a) ? i.push(`${o}: the outfit is offered more than once.`) : n.add(a), Gr(e.price, 1) || i.push(`${o}: "price" must be a whole number of at least 1.`), Hr.includes(e.category) || i.push(`${o}: "category" must be one of ${Hr.join(", ")}.`);
}
function Xr(e, t, n, r) {
	if (!Wr(e)) {
		r.push(`Service entry ${t} is not an object.`);
		return;
	}
	let i = e.id, a = typeof i == "string" ? `service "${i}"` : `service entry ${t}`;
	qr(e, ["id", "price"], a, r), typeof i != "string" || !Ur.includes(i) ? r.push(`${a}: "id" must be one of ${Ur.join(", ")}.`) : n.has(i) ? r.push(`${a}: the id is used more than once.`) : n.add(i), Gr(e.price, 1) || r.push(`${a}: "price" must be a whole number of at least 1.`);
}
function Zr(e, t) {
	if (!Wr(e)) return ["The store file is not an object."];
	let n = [];
	qr(e, [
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
	r.forEach((e, t) => Jr(e, t, o, n));
	let s = new Set(t.outfits.map((e) => e.id));
	i.forEach((e, t) => hn(e, t, s, n));
	let c = new Set(i.flatMap((e) => Wr(e) && typeof e.id == "string" ? [e.id] : [])), l = /* @__PURE__ */ new Set();
	a.forEach((e, t) => Yr(e, t, l, c, n));
	let u = e.services;
	if (u !== void 0) {
		if (!Array.isArray(u)) n.push("The store file \"services\" must be a list.");
		else {
			let e = /* @__PURE__ */ new Set();
			u.forEach((t, r) => Xr(t, r, e, n));
		}
	}
	return n;
}
// ../../packages/shared/src/professions.ts
var Qr = [
	"warrior",
	"rogue",
	"mage",
	"villager"
];
function $r(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function ei(e) {
	return typeof e == "number" && Number.isInteger(e);
}
function ti(e, t, n, r) {
	for (let i of Object.keys(e)) t.includes(i) || r.push(N("key-unknown", { key: i }, ...n));
}
function ni(e, t, n, r, i, a) {
	let o = e[t];
	(!ei(o) || o < n || o > r) && a.push(N("profession-range", {
		field: t,
		min: n,
		max: r
	}, ...i));
}
function ri(e, t, n, r) {
	let i = e[t];
	if (!$r(i)) {
		r.push(N("profession-gain-object", { field: t }, ...n));
		return;
	}
	let a = [...n, ["profession-group", t]];
	ti(i, ["base", "perLevel"], a, r), ni(i, "base", 1, 1e5, a, r), ni(i, "perLevel", 0, 1e4, a, r);
}
function ii() {
	return {
		list: M.slice(0, -1).join(", "),
		last: M[M.length - 1]
	};
}
function ai(e, t) {
	if (!$r(e)) t.push(N("profession-file-skills-object", ii()));
	else {
		ti(e, M, [["professions-file"], ["professions-section", "skills"]], t);
		for (let n of M) {
			let r = e[n], i = [["skill-constant", n]];
			$r(r) ? (ti(r, ["first", "start"], i, t), ni(r, "first", 1, 1e4, i, t), ni(r, "start", 0, 99, i, t)) : t.push(N("profession-constant-object", void 0, ...i));
		}
	}
}
function oi(e, t, n) {
	let r = e.classSkills;
	if (!Array.isArray(r) || r.length !== 2) n.push(N("profession-class-skills-list", { field: "classSkills" }, ...t));
	else {
		for (let e of r) M.some((t) => t === e) || n.push(N("profession-class-skill-unknown", {
			field: "classSkills",
			name: String(e)
		}, ...t));
		r[0] === r[1] && n.push(N("profession-class-skills-same", { field: "classSkills" }, ...t));
	}
}
function si(e, t, n, r, i) {
	let a = e[t], o = [...r, ["skill", t]];
	if (!$r(a)) {
		i.push(N("profession-skill-object", void 0, ...o));
		return;
	}
	ti(a, ["percent", "cap"], o, i), ni(a, "percent", 0, 1e3, o, i);
	let { cap: s } = a;
	s !== void 0 && (!ei(s) || s > 100 || ei(n) && s <= n) && i.push(N("profession-cap", {
		field: "cap",
		max: 100
	}, ...o));
}
function ci(e) {
	let t = [];
	if (!$r(e)) return [N("profession-file-not-object")];
	ti(e, [
		"format",
		"skills",
		"professions"
	], [["professions-file"]], t), e.format !== 1 && t.push(N("profession-format"));
	let n = e.skills;
	ai(n, t);
	let r = e.professions;
	if (!Array.isArray(r)) return t.push(N("profession-list")), t;
	let i = /* @__PURE__ */ new Set();
	r.forEach((e, r) => {
		if (!$r(e)) {
			t.push(N("profession-entry-not-object", { index: r }));
			return;
		}
		let a = e.id, o = [typeof a == "string" ? ["profession", a] : ["profession-entry", r]];
		ti(e, [
			"id",
			"health",
			"mana",
			"capacity",
			"classSkills",
			"skills",
			"critChance"
		], o, t), typeof a != "string" || !/^[a-z0-9-]+$/.test(a) ? t.push(N("id-format", void 0, ...o)) : i.has(a) ? t.push(N("id-repeated", void 0, ...o)) : i.add(a), ri(e, "health", o, t), ri(e, "mana", o, t), ri(e, "capacity", o, t), e.critChance !== void 0 && ni(e, "critChance", 0, 100, o, t), oi(e, o, t);
		let s = e.skills;
		if (!$r(s)) t.push(N("profession-skills-object", {
			field: "skills",
			...ii()
		}, ...o));
		else {
			ti(s, M, [...o, ["profession-group", "skills"]], t);
			for (let e of M) {
				let r = $r(n) ? n[e] : void 0;
				si(s, e, $r(r) ? r.start : void 0, o, t);
			}
		}
	});
	for (let e of Qr) i.has(e) || t.push(N("profession-required", { id: e }));
	return t;
}
// ../../packages/shared/src/route.ts
var li = 2e4;
li * 250 * li;
// ../../packages/shared/src/problem-en.ts
var ui = {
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
}, di = {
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
function fi(e, t) {
	return e.replace(/\{([\w-]+)\}/g, (e, n) => {
		let r = t[n];
		return r === void 0 ? e : String(r);
	});
}
function pi(e, t, n) {
	let r = e.at === void 0 ? {} : { at: e.at.map(([e, t]) => fi(n[e], { key: t })).join("") };
	return fi(t[e.code], {
		...e.values,
		...r
	});
}
function mi(e) {
	return pi(e, ui, di);
}
// ../../packages/shared/src/protocol.ts
var hi = 2147483647, gi = 1e6, _i = 1048574, vi = 1023, yi = ["local", "global"], bi = [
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
], xi = /^[A-Za-z0-9_-]+$/;
function J(e, t) {
	return {
		ok: !1,
		problem: e,
		path: t
	};
}
function Si(e, t) {
	return e === "" ? String(t) : `${e}.${t}`;
}
function Ci(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var wi = () => null;
function Y(e, t) {
	return (n, r) => typeof n != "number" || !Number.isInteger(n) ? J("wrong-type", r) : n < e || n > t ? J("out-of-range", r) : null;
}
function Ti(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n < 32 || n >= 127 && n <= 159) return !0;
	}
	return !1;
}
function Ei(e, t) {
	return (n, r) => typeof n == "string" ? n.length > e ? J("too-long", r) : n.length === 0 || Ti(n) || t !== void 0 && !t.test(n) ? J("bad-text", r) : null : J("wrong-type", r);
}
function X(e) {
	return (t, n) => e.includes(t) ? null : e.some((e) => typeof e == typeof t) ? J("out-of-range", n) : J("wrong-type", n);
}
function Di(e) {
	return (t, n) => t === null ? null : e(t, n);
}
function Oi(e) {
	return (t, n) => {
		if (!Array.isArray(t)) return J("wrong-type", n);
		for (let r = 0; r < t.length; r += 1) {
			let i = e(t[r], Si(n, r));
			if (i !== null) return i;
		}
		return null;
	};
}
var ki = (e, t) => Ci(e) ? null : J("wrong-type", t), Ai = (e, t) => typeof e == "string" ? null : J("wrong-type", t), ji = (e, t) => typeof e == "boolean" ? null : J("wrong-type", t);
function Mi(e, t) {
	return (n, r) => {
		if (!Ci(n)) return J(r === "" ? "not-object" : "wrong-type", r);
		for (let i of Object.keys(n)) if (!Object.hasOwn(e, i) && !Object.hasOwn(t, i)) return J("extra-field", Si(r, i));
		for (let [t, i] of Object.entries(e)) {
			if (!Object.hasOwn(n, t)) return J("missing-field", Si(r, t));
			let e = i(n[t], Si(r, t));
			if (e !== null) return e;
		}
		for (let [e, i] of Object.entries(t)) {
			let t = Object.hasOwn(n, e) ? i(n[e], Si(r, e)) : null;
			if (t !== null) return t;
		}
		return null;
	};
}
function Ni(e) {
	return Object.assign((t, n) => e(t, n), { optional: !0 });
}
function Pi(e, t) {
	return Mi(e, t);
}
function Fi(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of Object.entries(t)) {
		let t = Object.entries(i), a = ([, e]) => "optional" in e;
		n.set(r, Mi({
			[e]: wi,
			...Object.fromEntries(t.filter((e) => !a(e)))
		}, Object.fromEntries(t.filter(a))));
	}
	return (t, r) => {
		if (!Ci(t)) return J(r === "" ? "not-object" : "wrong-type", r);
		let i = t[e], a = typeof i == "string" ? n.get(i) : void 0;
		return a === void 0 ? J("unknown-type", Si(r, e)) : a(t, r);
	};
}
var Ii = Y(1, _i), Z = Y(0, vi), Li = Y(0, 54), Ri = Y(0, 49), Q = Ei(64), zi = Ei(64, /^[a-z0-9-]+$/), Bi = Ei(64, /^[a-z0-9-]+$/), Vi = Mi({
	x: Z,
	y: Z
}, {}), Hi = Y(1, 100), Ui = Y(0, 16), Wi = Fi("type", {
	corpse: {
		kind: Q,
		x: Z,
		y: Z,
		level: Ui,
		born: Y(0, hi)
	},
	chest: {
		x: Z,
		y: Z,
		level: Ui
	},
	quest: {
		x: Z,
		y: Z,
		level: Ui
	},
	item: {
		kind: Q,
		id: Y(0, hi),
		x: Z,
		y: Z,
		level: Ui
	},
	depot: {
		x: Z,
		y: Z,
		level: Ui,
		page: Y(0, h - 1),
		town: Bi
	}
}), Gi = Ni(Wi), Ki = Fi("side", {
	backpack: { slot: Li },
	container: { slot: Ri },
	worn: { slot: Y(0, d.length - 1) },
	ground: {
		x: Z,
		y: Z,
		level: Ni(Ui)
	}
}), qi = Fi("type", {
	move: {
		from: Li,
		to: Li
	},
	active: { slot: Y(0, 4) },
	eat: { slot: Li },
	withdraw: {
		from: Ri,
		to: Li,
		ref: Gi
	},
	deposit: {
		from: Li,
		to: Ri,
		ref: Gi
	},
	arrange: {
		from: Ri,
		to: Ri,
		ref: Gi
	},
	quickLoot: { ref: Gi },
	close: { ref: Gi },
	page: {
		page: Y(0, h - 1),
		ref: Gi
	},
	put: {
		from: Ki,
		to: Ki,
		ref: Gi
	},
	transfer: {
		from: Ri,
		to: Ri,
		ref: Wi,
		toRef: Wi
	},
	enter: { place: Ki },
	leave: {}
}), Ji = Fi("type", {
	buy: {
		npc: Ii,
		item: Q,
		count: Hi
	},
	sell: {
		npc: Ii,
		item: Q,
		count: Hi
	}
}), Yi = Fi("op", {
	put: {
		slot: Li,
		count: Hi,
		price: Y(1, vn)
	},
	price: {
		line: Y(0, 7),
		price: Y(1, vn)
	},
	take: { line: Y(0, 7) },
	close: {},
	buy: {
		line: Y(0, 7),
		kind: Q,
		price: Y(1, vn),
		count: Hi
	}
}), Xi = Fi("kind", {
	item: {
		from: Vi,
		to: Vi
	},
	npc: {
		npc: Ii,
		to: Vi
	},
	thing: {
		from: Vi,
		to: Vi
	},
	corpse: {
		from: Vi,
		to: Vi
	}
}), Zi = Pi({
	seq: Y(1, hi),
	dir: Y(0, 16)
}, {
	face: Y(0, 3),
	oneStep: X([!0]),
	action: Q,
	choice: Q,
	at: Vi,
	room: Y(1, 8),
	target: Di(Ii),
	stance: X(["sword", "shield"]),
	sneak: X([!0, !1]),
	inventory: qi,
	label: Pi({
		name: Q,
		town: Bi
	}, {}),
	profession: Q,
	talk: Pi({
		npc: Ii,
		choice: Q
	}, { house: zi }),
	trade: Ji,
	merge: Pi({
		npc: Ii,
		kind: Q
	}, {}),
	houseList: Pi({
		op: X(["add", "remove"]),
		list: X(f),
		name: Q
	}, {}),
	houseEdit: Pi({ kind: X([
		"wall",
		"door",
		"window",
		"remove"
	]) }, {}),
	homeMaker: Fi("service", {
		stairs: { joint: Y(0, 5) },
		bed: { from: Vi }
	}),
	stall: Yi,
	shove: Xi,
	respawn: X([!0])
}), Qi = Fi("type", {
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
	trackQuest: { id: Di(Q) },
	buyOutfit: { offer: Q },
	buyGender: { gender: X(["male", "female"]) },
	buyName: { name: Q },
	tradeAsk: { player: Ii },
	tradeAnswer: {
		player: Ii,
		yes: X([!0, !1])
	},
	tradeOffer: {
		item: Q,
		count: Y(0, gi)
	},
	tradeAccept: { rev: Y(1, hi) },
	tradeClose: {}
});
Fi("type", {
	hello: {
		token: Ei(128, xi),
		protocol: Y(1, hi)
	},
	input: { input: Zi },
	say: {
		channel: X(yi),
		text: Ei(200)
	},
	ping: {},
	command: { command: Qi },
	bye: {}
});
var $i = Y(0, 2 ** 53 - 1);
Fi("type", {
	welcome: {
		protocol: $i,
		content: Ai,
		playerId: $i,
		tick: $i,
		tickHz: $i
	},
	snapshot: {
		ack: $i,
		state: ki,
		whole: ji,
		creatures: Oi(ki),
		gone: Oi($i),
		view: Ni(ki),
		mapParts: Ni(ki)
	},
	chat: {
		from: Ai,
		channel: X(yi),
		text: Ai
	},
	pong: {},
	refused: { problem: X(bi) }
});
// src/live/live-read.ts
var ea = 3;
function ta(e, t) {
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
function na(e, t) {
	return `${e} cannot be used: ${t.slice(0, ea).join(" ")}`;
}
function ra(e, t) {
	return e.achievements.flatMap(({ id: e, condition: n }) => n.type === "kills" && !t.includes(n.monster) ? [`Achievement "${e}": no monster has the id "${n.monster}".`] : []);
}
function ia(e, n) {
	let r = {};
	for (let n of t) {
		let t = ta(n, e[n]);
		if (!t.ok) return t;
		r[n] = t.value;
	}
	let i = r["items.json"], a = r["monsters.json"], o = r["quests.json"], s = r["npcs.json"], c = r["achievements.json"], l = r["tiles.json"], u = () => a.monsters.map((e) => e.id), d = () => i.items.map((e) => e.id), f = [
		["items.json", () => Ct(i).map(mi)],
		["professions.json", () => ci(r["professions.json"]).map(mi)],
		["monsters.json", () => It(a, i).map(mi)],
		["quests.json", () => nn(o, i).map(mi)],
		["npcs.json", () => Nr(s, o, i).map(mi)],
		["achievements.json", () => _n(c)],
		["achievements.json", () => ra(c, u())],
		["store.json", () => Zr(r["store.json"], c)],
		["daily.json", () => Br(r["daily.json"], u(), d(), i.items.filter((e) => e.slots !== void 0).map((e) => e.id))],
		["stalls.json", () => Sn(n.stalls, i.items)],
		["taming.json", () => Ht(n.taming, new Set(u()), new Set(d()))],
		["The live map", () => Ze(r["maps/test.json"], l, u(), s.npcs.map((e) => e.id), i.items, a.monsters.filter((e) => e.homeWait === !0).map((e) => e.id)).map(mi)],
		["items.json", () => Ct(i, l).map(mi)]
	];
	for (let [e, t] of f) {
		let n = t();
		if (n.length > 0) return {
			ok: !1,
			reason: na(e, n)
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
var aa = "test", oa = "Live map save ", sa = /^gravia-live-save 1 sha256=([0-9a-f]{64})$/, ca = /^gravia-live-save 2 part ([1-9]\d?)\/([1-9]\d?) sha256=([0-9a-f]{64})$/, la = /^[A-Za-z0-9+/]+={0,2}$/, ua = /^[0-9a-f]{16}$/, da = /^[0-9A-Za-z._-]{1,64}$/, fa = /[\p{C}\p{Zl}\p{Zp}]/u, pa = /^[0-9a-f]{64}$/, ma = [
	"format",
	"expectedRev",
	"build",
	"savedAt",
	"nonce",
	"note",
	"base",
	"files"
], ha = "the save is too big for one GitHub issue", ga = [
	"maps/test.json",
	"tiles.json",
	"monsters.json",
	"npcs.json",
	"quests.json"
], _a = [...t, ...n];
function va(e) {
	return Uint8Array.from(atob(e), (e) => e.charCodeAt(0));
}
function $(e) {
	return {
		ok: !1,
		verdict: "malformed",
		reason: e
	};
}
function ya(e) {
	if (e.length > 65200) return $(ha);
	let t = e.split("\n");
	if (t.length !== 2) return $("the body must be a header line and one data line");
	let n = sa.exec(t[0]);
	if (n === null) return $("the header line is not \"gravia-live-save 1 sha256=<hex>\"");
	let r = t[1];
	return !la.test(r) || r.length % 4 != 0 ? $("the data line is not base64") : {
		ok: !0,
		sha256: n[1],
		base64: r
	};
}
function ba(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var xa = (e) => ba(e) && Object.keys(e).length === ga.length && ga.every((t) => Object.hasOwn(e, t));
function Sa(e) {
	let r;
	try {
		r = JSON.parse(e);
	} catch {
		return $("the payload is not valid JSON");
	}
	if (!ba(r)) return $("the payload is not a JSON object");
	for (let e of Object.keys(r)) if (!ma.includes(e)) return $(`unknown key "${e}"`);
	if (r.format !== 1 && r.format !== 2) return $("format must be 1 or 2");
	if (r.format === 1 && Object.hasOwn(r, "base")) return $("unknown key \"base\"");
	let { expectedRev: i, build: a, savedAt: s, nonce: c, files: l } = r;
	if (typeof i != "number" || !Number.isInteger(i) || i < 1) return $("expectedRev must be a positive whole number");
	if (typeof a != "string" || !da.test(a)) return $("build is not a build id");
	if (typeof s != "string" || !o.test(s) || Number.isNaN(Date.parse(s))) return $("savedAt must be an ISO 8601 UTC time");
	if (typeof c != "string" || !ua.test(c)) return $("nonce must be 16 hex characters");
	if (Object.hasOwn(r, "note")) {
		let e = r.note;
		if (typeof e != "string") return $("note must be a string");
		if (Array.from(e).length > 200) return $("note is over 200 characters");
		if (fa.test(e)) return $("note has a character that cannot be shown");
	}
	if (!ba(l)) return $("files must be an object");
	if (xa(r.format === 1 ? l : r.base)) return {
		ok: !1,
		verdict: "oldbuild",
		reason: "the save holds the five live files of an older page"
	};
	for (let e of Object.keys(l)) if (!t.includes(e)) return $(`unknown file "${e}"`);
	let u = {};
	for (let e of t) {
		let t = l[e];
		if (t !== void 0 || r.format !== 2) {
			if (typeof t != "string") return $(`file "${e}" must be a text`);
			u[e] = t;
		}
	}
	let d;
	if (r.format === 1) d = {
		format: 1,
		expectedRev: i,
		build: a,
		savedAt: s,
		nonce: c,
		files: u
	};
	else {
		if (Object.keys(u).length === 0) return $("files must hold at least one file");
		let e = r.base;
		if (!ba(e)) return $("base must be an object");
		let o = {};
		for (let t of Object.keys(e)) if (!_a.includes(t)) return $(`unknown base file "${t}"`);
		for (let r of [...t, ...n]) {
			let n = e[r];
			if (n !== void 0 || t.includes(r)) {
				if (typeof n != "string" || !pa.test(n)) return $(`base of "${r}" must be a sha-256`);
				o[r] = n;
			}
		}
		d = {
			format: 2,
			expectedRev: i,
			build: a,
			savedAt: s,
			nonce: c,
			base: o,
			files: u
		};
	}
	return typeof r.note == "string" && (d.note = r.note), {
		ok: !0,
		payload: d
	};
}
function Ca(e) {
	if (e.length > 65200) return null;
	let t = ca.exec(e.split("\n", 1)[0]);
	if (t === null) return null;
	let n = Number(t[1]), r = Number(t[2]);
	return r < 2 || r > 20 || n > r ? null : {
		index: n,
		total: r,
		sha256: t[3]
	};
}
async function wa(e, t, n, r) {
	let i;
	try {
		let e = await n(va(t));
		i = new TextDecoder("utf-8", {
			fatal: !0,
			ignoreBOM: !0
		}).decode(e);
	} catch {
		return $("the data is not valid compressed text");
	}
	return await r(i) === e ? Sa(i) : $("the sha-256 of the payload differs from the header");
}
async function Ta(e, t, n = l) {
	let r = ya(e);
	return r.ok ? wa(r.sha256, r.base64, t, n) : r;
}
async function Ea(e, t, n = l) {
	let r = Ca(e[0] ?? "");
	if (r === null) return $("the issue body is not the first part of a split save");
	let i = [], a = "";
	for (let [t, n] of e.entries()) {
		let e = Ca(n), o = n.split("\n");
		if (e === null || o.length !== 2) return $(`part ${t + 1} is not a header line and one data line`);
		if (e.total !== r.total || e.sha256 !== r.sha256) return $(`part ${t + 1} belongs to another save`);
		let s = o[1];
		if (!la.test(s)) return $(`the data line of part ${e.index} is not base64`);
		if (e.index < e.total && s.length !== 65e3) return $(`part ${e.index} is not full`);
		i.push(e.index), a += s;
	}
	for (let e = 1; e <= r.total; e++) {
		let t = i.filter((t) => t === e).length;
		if (t === 0) return $(`part ${e} of ${r.total} is missing`);
		if (t > 1) return $(`part ${e} was sent twice`);
	}
	if (i.some((e, t) => e !== t + 1)) return $("the parts are out of order");
	if (!la.test(a) || a.length % 4 != 0) return $("the joined data is not base64");
	let o = await wa(r.sha256, a, t, n);
	return o.ok ? {
		...o,
		sha256: r.sha256
	} : o;
}
function Da(e, t) {
	let n = t.getTime() - Date.parse(e);
	return Number.isNaN(n) || n > 18e5 ? {
		ok: !1,
		verdict: "late",
		reason: "the save waited too long for the checker and is not applied"
	} : { ok: !0 };
}
async function Oa(e, n, r = l) {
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
var ka = [
	["items.json", "items"],
	["achievements.json", "achievements"],
	["achievements.json", "outfits"],
	["store.json", "outfits"],
	["daily.json", "tasks"]
];
function Aa(e, t) {
	let n;
	try {
		n = JSON.parse(e ?? "null");
	} catch {
		n = null;
	}
	let r = ba(n) && Array.isArray(n[t]) ? n[t] : [];
	return new Map(r.flatMap((e) => ba(e) && typeof e.id == "string" ? [[e.id, e]] : []));
}
function ja(e, t) {
	let n = [];
	for (let [r, i] of ka) {
		let a = Aa(e[r], i);
		for (let e of Aa(t[r], i).keys()) a.has(e) || n.push(`${r}: "${e}" of "${i}" cannot be removed.`);
	}
	let r = Aa(e["items.json"], "items");
	for (let [e, i] of Aa(t["items.json"], "items")) {
		let t = r.get(e);
		if (t !== void 0) {
			Number(t.stackLimit) < Number(i.stackLimit) && n.push(`items.json: the stackLimit of "${e}" cannot be lowered.`);
			for (let r of ["slot", "slots"]) t[r] !== i[r] && n.push(`items.json: "${r}" of "${e}" cannot be changed.`);
			t.houseBound === !0 != (i.houseBound === !0) && n.push(`items.json: "houseBound" of "${e}" cannot be changed.`);
		}
	}
	return n;
}
async function Ma(e, n, r, i = l) {
	if (e.format === 2) for (let n of t) {
		let t = e.files[n], a = r[n];
		if (t !== void 0 && t !== a && (a === void 0 || await i(a) !== e.base[n])) return {
			ok: !1,
			verdict: "stale",
			reason: `the live copy of "${n}" is not the file the editor opened`
		};
	}
	let a = ja(n, r);
	return a.length === 0 ? { ok: !0 } : {
		ok: !1,
		verdict: "invalid",
		reason: a.slice(0, 3).join(" ")
	};
}
function Na(e, t) {
	let n = ia(e.files, t);
	return n.ok ? n.files.map.name === "test" ? {
		ok: !0,
		...n.files
	} : {
		ok: !1,
		verdict: "invalid",
		reason: `The live map is named "${aa}" and cannot be renamed.`
	} : {
		ok: !1,
		verdict: "invalid",
		reason: n.reason
	};
}
async function Pa(e, r, i, a = l) {
	let o = {};
	for (let n of t) o[n] = await a(e.files[n]);
	if (t.every((e) => o[e] === r.files[e])) return {
		kind: "identical",
		rev: r.rev
	};
	if (r.rev !== e.expectedRev) return {
		kind: "stale",
		live: {
			rev: r.rev,
			savedAt: r.savedAt,
			by: r.by
		}
	};
	for (let e of n) {
		let t = r.files[e];
		t !== void 0 && (o[e] = t);
	}
	let s = {
		format: 4,
		rev: r.rev + 1,
		savedAt: i.toISOString(),
		by: "mapmaker",
		files: o
	};
	return e.note !== void 0 && (s.note = e.note), {
		kind: "next",
		manifest: s
	};
}
// src/live/live-check-entry.ts
var Fa = e;
export { t as LIVE_FILES, oa as LIVE_TITLE_PREFIX, Ma as checkAgainstCopy, Na as checkLivePayload, Da as checkLivePayloadAge, Oa as completeLivePayload, Ea as decodeLiveParts, Ta as decodeLivePayload, Fa as known, Ca as livePartOf, Pa as nextManifest, c as parseLiveManifest, ya as splitLiveBody };
