# x

xander's personal site. based on [x8rr/x8rsite](https://github.com/x8rr/x8rsite). vite + react + tailwind + motion.

```sh
bun install
bun dev        # http://localhost:5173
bun run build  # -> dist/
```

- **pfp, status, spotify, current game**: live from discord through [lanyard](https://github.com/Phineas/lanyard)
- **badges, playtime, webport art**: set by hand in `src/data.ts`
- **projects and webports**: `src/readme.fallback.md`, or the README of a `repentedxander/repentedxander` repo if there is one
- **last played**: `.github/workflows/last-played.yml` checks discord every few minutes and saves the last game to the `status` branch
- **views**: counted by [abacus](https://abacus.jasoncameron.dev), once per tab session. localhost isn't counted
