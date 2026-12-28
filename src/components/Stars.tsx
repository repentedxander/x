import { useEffect, useRef } from "react";

// a few dim dots falling slowly behind the page
const AREA_PER_STAR = 17_000; // px². about 60 on a laptop screen
const COLOR = "255, 255, 255";

type Star = { x: number; y: number; r: number; alpha: number; vx: number; vy: number };

const rand = (min: number, max: number) => min + Math.random() * (max - min);

const makeStar = (w: number, h: number): Star => ({
  x: rand(0, w),
  y: rand(0, h),
  r: rand(0.5, 1.4),
  alpha: rand(0.12, 0.5),
  // px per second
  vx: rand(-6, 6),
  vy: rand(15, 32),
});

export default function Stars() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        ctx.fillStyle = `rgba(${COLOR}, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const [pw, ph] = [w, h];
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // stretch the ones already there, then add or drop to fit the new size
      for (const s of stars) {
        s.x *= w / (pw || w);
        s.y *= h / (ph || h);
      }
      const count = Math.round((w * h) / AREA_PER_STAR);
      stars.length = Math.min(stars.length, count);
      while (stars.length < count) stars.push(makeStar(w, h));
      draw();
    };

    const frame = (now: number) => {
      // capped, so coming back to the tab doesn't make them jump
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      for (const s of stars) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.y > h + 2) Object.assign(s, makeStar(w, h), { y: -2 });
        if (s.x < -2) s.x = w + 2;
        else if (s.x > w + 2) s.x = -2;
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    const play = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      if (!still.matches) raf = requestAnimationFrame(frame);
    };

    resize();
    play();
    addEventListener("resize", resize);
    still.addEventListener("change", play);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      still.removeEventListener("change", play);
    };
  }, []);

  // lvh, so a phone's address bar sliding away doesn't resize it
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 -z-10 h-lvh w-full" />;
}
