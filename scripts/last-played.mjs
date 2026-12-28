// records the last game seen on discord, for the "last played" line on the site.
// run every few minutes by .github/workflows/last-played.yml
//
//   node scripts/last-played.mjs path/to/last-played.json
//
// only rewrites the file when a game starts or stops.

import { existsSync, readFileSync, writeFileSync } from "node:fs";

const DISCORD_ID = "1430606122007396563";
// keep in sync with IGNORED_GAMES in src/data.ts
const IGNORED = new Set(["cherrion.top"]);

const file = process.argv[2];
const prev = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null;

const api = process.env.LANYARD_API ?? "https://api.lanyard.rest";
const r = await fetch(`${api}/v1/users/${DISCORD_ID}`);
if (!r.ok) throw new Error(`lanyard answered ${r.status}`);
const { data } = await r.json();

const game = data.activities.find((a) => a.type === 0 && !IGNORED.has(a.name));
const going = prev && prev.end === null;
let next = null;
if (game && !(going && prev.name === game.name)) next = { name: game.name, start: game.timestamps?.start ?? Date.now(), end: null };
else if (!game && going) next = { ...prev, end: Date.now() };

if (next) writeFileSync(file, JSON.stringify(next) + "\n");
console.log(next ? `wrote ${JSON.stringify(next)}` : "no change");
