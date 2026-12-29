import { useState, type ReactNode } from "react";
import { List, Row } from "../components/List";
import Logo from "../components/Logo";
import { GAMES, GITHUB, PORT_ART, splitName } from "../data";
import { useGithub, type Entry, type Repo } from "../lib/github";
import { useLanyard } from "../lib/lanyard";

function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={title}>
      <div className="mb-2 flex flex-wrap justify-between gap-x-6">
        <h2>{title}</h2>
        {aside && <p>{aside}</p>}
      </div>
      {children}
    </section>
  );
}

// what to say next to a project: its role and old name, else where it lives
function about(e: Entry, name: string, alias?: string) {
  if (e.role || alias) return [e.role, alias].filter(Boolean).join(", ");
  if (!e.href) return "";
  const host = new URL(e.href).hostname.replace(/^www\./, "");
  return host === name || /^(github\.com|cdn\.jsdelivr\.net)$/.test(host) ? "" : host;
}

export function Projects() {
  const { projects } = useGithub().readme;
  return (
    <Section title="projects">
      <List className="grid sm:grid-cols-2">
        {projects.map((e) => {
          const [name, alias] = splitName(e.name);
          return (
            <Row key={e.name + e.href} href={e.href}>
              <Logo name={e.name} href={e.href} />
              <span className="shrink-0 font-medium text-fg">{name}</span>
              <span className="truncate">{about(e, name, alias)}</span>
            </Row>
          );
        })}
      </List>
    </Section>
  );
}

function RepoRow({ e, repo }: { e: Entry; repo?: Repo }) {
  const flag = repo?.archived ? "archived" : /deprecat/i.test(e.blurb ?? "") ? "deprecated" : null;
  const desc = [flag, repo?.description || e.blurb].filter(Boolean).join(", ");
  return (
    <Row href={e.href}>
      <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:gap-2.5">
        <span className="shrink-0 font-medium text-fg">{e.name}</span>
        <span className="line-clamp-2 sm:line-clamp-1" title={desc}>
          {desc}
        </span>
      </span>
      {repo && (
        <span className="shrink-0 self-start tabular-nums" aria-label={`${repo.stargazers_count} stars`}>
          {repo.stargazers_count} ★
        </span>
      )}
    </Row>
  );
}

const FIRST = 6;

export function Code() {
  const { readme, repos, extra, followers } = useGithub();
  const [more, setMore] = useState(false);
  const byName = new Map([...repos, ...extra].map((r) => [r.name.toLowerCase(), r]));
  const listed = new Set(readme.apis.map((e) => e.name.toLowerCase()));
  const own = repos.filter((r) => !r.fork);
  const rest = own
    .filter((r) => !listed.has(r.name.toLowerCase()) && r.name.toLowerCase() !== GITHUB)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .map((r): Entry => ({ name: r.name, href: r.html_url }));
  const all = [...readme.apis, ...rest];
  const stars = own.reduce((a, r) => a + r.stargazers_count, 0);

  return (
    <Section title="code" aside={repos.length > 0 && `${stars} stars${followers === null ? "" : `, ${followers} followers`}`}>
      <List>
        {(more ? all : all.slice(0, FIRST)).map((e) => (
          <RepoRow key={e.href ?? e.name} e={e} repo={byName.get(e.name.toLowerCase())} />
        ))}
      </List>
      {all.length > FIRST && (
        <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="link mt-3 cursor-pointer">
          {more ? "show less" : `show all ${all.length}`}
        </button>
      )}
    </Section>
  );
}

// from vite.config.ts: public/ports/<name> -> true once it's a real game
declare const __PORTS__: Record<string, boolean>;

// "human fall flat" -> "humanfallflat"
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

export function Ports() {
  const { ports } = useGithub().readme;
  if (!ports.length) return null;
  return (
    <Section title="webports">
      <div className="mt-4 grid gap-x-4 gap-y-6 sm:grid-cols-2">
        {ports.map((e) => {
          const art = PORT_ART[e.name.toLowerCase()];
          const id = slug(splitName(e.name)[0]);
          const href = e.href ?? (id in __PORTS__ ? `/ports/${id}/` : undefined);
          const ready = !!e.href || __PORTS__[id];
          const Tag = href ? "a" : "div";
          return (
            <Tag key={e.name} href={href} target="_blank" rel="noreferrer" className="group">
              {art && (
                <span className="block overflow-hidden rounded-lg">
                  <img
                    src={art}
                    alt=""
                    loading="lazy"
                    className="aspect-[460/215] w-full object-cover transition-transform duration-500 ease-out group-[a]:group-hover:scale-[1.04]"
                  />
                </span>
              )}
              <span className="mt-2.5 flex justify-between gap-4">
                <span className="font-medium text-fg">{splitName(e.name)[0]}</span>
                <span className="group-[a]:group-hover:text-fg">{ready ? "play" : href ? "soon" : e.role}</span>
              </span>
            </Tag>
          );
        })}
      </div>
    </Section>
  );
}

export function Games() {
  const { games } = useLanyard();
  return (
    <Section title="games">
      <List>
        {GAMES.map((g) => (
          <Row key={g.name}>
            <Logo name={g.name} src={g.icon} />
            <span className="truncate font-medium text-fg">{g.name}</span>
            {games.some((x) => x.name.toLowerCase() === g.name.toLowerCase()) && <span className="shrink-0 text-[#3ddc84]">playing</span>}
            <span className="ml-auto shrink-0 tabular-nums">{g.time}</span>
          </Row>
        ))}
      </List>
    </Section>
  );
}
