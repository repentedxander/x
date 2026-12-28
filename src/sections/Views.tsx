import Digits from "../components/Digits";
import { useViewCount } from "../lib/hooks";

export default function Views() {
  const views = useViewCount();
  return (
    <footer>
      <p className="flex items-center gap-1.5">{views === null ? "…" : <Digits value={views} className="text-fg" />} views</p>
    </footer>
  );
}
