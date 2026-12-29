import Digits from "../components/Digits";
import { BUTTONS } from "../data";
import { useViewCount } from "../lib/hooks";

export default function Views() {
  const views = useViewCount();
  return (
    <footer>
      {BUTTONS.length > 0 && (
        <ul className="mb-10 flex flex-wrap gap-1.5">
          {BUTTONS.map((b) => {
            const img = <img src={b.src} alt={b.alt} width={88} height={31} loading="lazy" className="block h-[31px] w-[88px] max-w-none [image-rendering:pixelated]" />;
            return (
              <li key={b.src} title={b.alt}>
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noreferrer" className="block transition-transform duration-200 ease-out hover:-translate-y-0.5">
                    {img}
                  </a>
                ) : (
                  img
                )}
              </li>
            );
          })}
        </ul>
      )}
      <p className="flex items-center gap-1.5">{views === null ? "…" : <Digits value={views} className="text-fg" />} views</p>
    </footer>
  );
}
