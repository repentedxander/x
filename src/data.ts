export const DISCORD_ID = "1430606122007396563";
export const GITHUB = "repentedxander";
export const COUNTER = "https://counter.x8r.dev";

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

export const STACK = ["html", "css", "javascript", "typescript", "react", "node", "bun", "fastify"];
export const LEARNING = ["python", "c++"];

// the lists themselves live in the github readme (see lib/github.ts). these
// just dress them up: logos and cover art, matched by name
export const LOGOS: Record<string, string> = {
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

export type ButtonItem = { src: string; alt: string; href?: string };

// 88x31s of sites/tools i like
export const BUTTONS: ButtonItem[] = [
  { src: "/img/buttons/geeked.png", alt: "geeked.wtf", href: "https://geeked.wtf/" },
  { src: "/img/buttons/github.png", alt: "GitHub", href: "https://github.com/" },
  { src: "/img/buttons/discord.png", alt: "Discord", href: "https://discord.com/" },
  { src: "/img/buttons/spotify.png", alt: "Spotify", href: "https://spotify.com/" },
  { src: "/img/buttons/steam.png", alt: "Steam", href: "https://store.steampowered.com/" },
  { src: "/img/buttons/vscode.png", alt: "VS Code", href: "https://code.visualstudio.com/" },
  { src: "/img/buttons/ublock.png", alt: "uBlock Origin", href: "https://ublockorigin.com/" },
  { src: "/img/buttons/endeavour.png", alt: "EndeavourOS", href: "https://endeavouros.com/" },
  { src: "/img/buttons/minecraft.png", alt: "Minecraft", href: "https://minecraft.net/" },
  { src: "/img/buttons/gd.png", alt: "Geometry Dash", href: "https://store.steampowered.com/app/322170/Geometry_Dash/" },
  { src: "/img/buttons/hollowknight.png", alt: "Hollow Knight", href: "https://store.steampowered.com/app/367520/Hollow_Knight/" },
  { src: "/img/buttons/slqnt.png", alt: "slqnt", href: "https://slqnt.dev" },
  { src: "/img/buttons/rogo.png", alt: "rogo.best", href: "https://rogo.best/" },
  { src: "/img/buttons/spark.png", alt: "spark", href: "https://github.com/problematicdesire" },
  { src: "/img/buttons/proudparrot.png", alt: "proudparrot2", href: "https://github.com/proudparrot2" },
  { src: "/img/buttons/technonyte.png", alt: "technonyte" },
  { src: "/img/buttons/starlight.jpg", alt: "starlight" },
  { src: "/img/buttons/react.png", alt: "React", href: "https://react.dev" },
  { src: "/img/buttons/helium.png", alt: "Helium", href: "https://helium.computer/" },
  { src: "/img/buttons/linux.png", alt: "GNU/Linux", href: "https://www.linux.org/" },
];
