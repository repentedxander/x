export const DISCORD_ID = "1430606122007396563";
export const GITHUB = "repentedxander";
// free hosted counter (abacus.jasoncameron.dev). it starts at the first visit;
// change the last part to start over from 0
export const COUNTER = "repentedxander-x/views";

// the pfp comes from discord. lanyard sends the current hash; this one is only
// for the first paint, before it answers
export const AVATAR_HASH = "a0536bb4b0463017d19a9dc05d9ef430";
export const avatar = (hash: string | null = AVATAR_HASH, size = 256) =>
  hash
    ? `https://cdn.discordapp.com/avatars/${DISCORD_ID}/${hash}.${hash.startsWith("a_") ? "gif" : "png"}?size=${size}`
    : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(DISCORD_ID) >> 22n) % 6n)}.png`;

// written by .github/workflows/last-played.yml, on its own branch
export const LAST_PLAYED = `https://raw.githubusercontent.com/${GITHUB}/x/status/last-played.json`;

// "playing" presences that aren't games. keep in sync with scripts/last-played.mjs
export const IGNORED_GAMES = new Set(["cherrion.top"]);

export const STACK = ["html", "css", "javascript", "typescript", "react", "c", "c#", "c++", "lua", "luau"];
export const LEARNING = ["python", "rust"];

// the lists themselves live in the github readme (see lib/github.ts). these
// just dress them up: logos and cover art, matched by name
export const LOGOS: Record<string, string> = {
  cheddaros: "/img/logos/cheddaros.png",
  cherri: "/img/logos/cherri.png",
  quasar: "/img/logos/quasar.png",
  toustream: "/img/logos/toustream.png",
  "nocturne.lol": "/img/logos/nocturne.svg",
  prismarine: "/img/logos/prismarine.png",
  vortex: "/img/vtx.png",
  nautilusos: "/img/logos/nautilus.png",
  gust: "/img/logos/nautilus.png",
  fern: "/img/logos/fern.svg",
  lucide: "/img/logos/lucide.png",
  "wasm.rip": "/img/logos/wasm.png",
  gmshelf: "/img/logos/gmshelf.png",
  "stratus-api": "/img/stratus.svg",
  "nimbus-api": "/img/stratus.svg",
  sapphire: "/img/logos/sapphire.png",
  "zaryan.icu": "/img/logos/zaryan.svg",
};

// webport cover art, by name: steam's header images
const steam = (id: number) => `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/header.jpg`;
export const PORT_ART: Record<string, string> = {
  postal: steam(232770),
  "postal 2": steam(223470),
  "human fall flat": steam(477160),
  "gta 3": steam(12100),
  "half life": steam(70),
  "half life 2": steam(220),
  "half life blue shift": steam(130),
  "half life opposing force": steam(50),
  rounds: steam(1557740),
};

// playtime, shown in this order. edit the hours here
export const GAMES: { name: string; time: string; icon: string }[] = [
  { name: "Postal 2", time: "621h 11m", icon: "/img/logos/postal2.png" },
  { name: "Fortnite", time: "83h 46m", icon: "https://dcdn.dstn.to/app-icons/432980957394370572" },
  { name: "GTA V Enhanced", time: "47h 54m", icon: "https://dcdn.dstn.to/app-icons/356876176465199104" },
  { name: "Roblox", time: "4h 1m", icon: "https://dcdn.dstn.to/app-icons/363445589247131668" },
];

// discord doesn't share these with other sites, so they're set by hand
export const BADGES: { label: string; icon: string }[] = [
  { label: "discord badge", icon: "/img/badges/triangle.png" },
  { label: "discord badge", icon: "/img/badges/controller.png" },
  { label: "primordial, 10+ years", icon: "/img/badges/primordial.png" },
  { label: "discord badge", icon: "/img/badges/computer.png" },
  { label: "discord badge", icon: "/img/badges/sword.png" },
  { label: "hypesquad balance", icon: "/img/badges/balance.png" },
  { label: "discord badge", icon: "/img/badges/laurel.png" },
  { label: "discord badge", icon: "/img/badges/gem.png" },
  { label: "active developer", icon: "/img/badges/active-developer.png" },
  { label: "last meadow online", icon: "/img/badges/last-meadow.png" },
];

// "prismarine (formerly breeze)" -> ["prismarine", "formerly breeze"]
export const splitName = (name: string): [string, string?] => {
  const m = name.match(/^(.*?)\s*\((.+)\)$/);
  return m ? [m[1], m[2]] : [name];
};

export const logoFor = (name: string) => LOGOS[splitName(name)[0].toLowerCase()];

export type Social = { key: "discord" | "github" | "email"; label: string; href: string };

export const SOCIALS: Social[] = [
  { key: "discord", label: "discord", href: `https://discord.com/users/${DISCORD_ID}` },
  { key: "github", label: "github", href: `https://github.com/${GITHUB}` },
  { key: "email", label: "email", href: "mailto:me@diddy.pics" },
];

// 88x31 buttons at the bottom of the page. put the image in public/img/buttons
// and add a line here; href is optional
export const BUTTONS: { src: string; alt: string; href?: string }[] = [
  // my own: opens the image, so people can grab it for their site
  { src: "/img/buttons/xander.png", alt: "xander", href: "/img/buttons/xander.png" },
  { src: "/img/buttons/zaryan.png", alt: "zaryan.icu", href: "https://zaryan.icu/" },
];
