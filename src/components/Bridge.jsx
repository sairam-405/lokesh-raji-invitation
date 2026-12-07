import { useLayoutEffect, useRef, useState } from "react";
import { content } from "../content.js";

// Lamp-light colours follow the colour theme in content.js
const ROSE = content.theme.startsWith("rose");
const CONE = ROSE ? "#ffd9cf" : "#ffe28a";
const HALO = ROSE ? "#ffe8ee" : "#fff3b0";

export function Truss() {
  // Steel truss bridge silhouette (fallback if /images/bridge-bg.jpg is missing)
  const N = 16;
  const top = (i) => [i * 80, i * 36];
  const bot = (i) => [i * 80 + 20, i * 36 + 240];
  const lines = [];
  for (let i = 0; i < N; i++) {
    const [tx, ty] = top(i), [bx, by] = bot(i), [nx, ny] = top(i + 1);
    lines.push([tx, ty, bx, by], [bx, by, nx, ny]);
  }
  return (
    <svg className="truss" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
      <g strokeWidth="7" strokeLinecap="square">
        <line x1="0" y1="0" x2={N * 80} y2={N * 36} />
        <line x1="20" y1="240" x2={N * 80 + 20} y2={N * 36 + 240} />
        {lines.map((l, i) => <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}
      </g>
    </svg>
  );
}

const DECK = 215; // deck top (viewBox height is 300; width adapts to the screen)
const SPEED = 160;  // train speed in screen pixels per second (same feel on phone and desktop)

// Point on an arch (quadratic curve from a to b at deck level, control point at height cy)
const archY = (t, cy) => (1 - t) * (1 - t) * DECK + 2 * (1 - t) * t * cy + t * t * DECK;

export default function Bridge() {
  // Measure the drawing so the bridge always shows whole arches, whatever the screen width
  const ref = useRef(null);
  const [box, setBox] = useState({ W: 1600, scale: 1 });
  useLayoutEffect(() => {
    const el = ref.current;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      setBox({ W: Math.max(600, Math.round((300 * r.width) / r.height)), scale: r.height / 300 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { W, scale } = box;

  // arches: 2 on phones, 4 on wide screens
  const n = Math.max(2, Math.round(W / 400));
  const m = 20;
  const span = (W - 2 * m) / n;
  const arches = Array.from({ length: n }, (_, i) => {
    const a = m + i * span + 7;
    return { a, b: a + span - 14 };
  });

  // vertical hangers from each arch down to the deck, with a light dot on the arch
  const hangers = [];
  arches.forEach(({ a, b }) => {
    const h = Math.max(5, Math.round((b - a) / 42));
    for (let k = 1; k < h; k++) {
      const t = k / h;
      hangers.push({ x: a + (b - a) * t, y: archY(t, -75) });
    }
  });

  const lampCount = Math.round(W / 100);
  const lamps = Array.from({ length: lampCount }, (_, i) => ((i + 0.5) * W) / lampCount);
  const piers = Array.from({ length: n + 1 }, (_, i) => Math.min(W - 24, Math.max(24, m + i * span)));
  // steel truss: diagonals + upright posts every panel, drawn in front of the train
  const P = 40;
  const panels = Math.ceil(W / P) + 1;
  const truss =
    `M0 ${DECK + 8} ` + "l20 30 l20 -30 ".repeat(panels) +
    Array.from({ length: panels + 1 }, (_, i) => `M${i * P} ${DECK + 8} v30`).join(" ");
  const dots = Array.from({ length: Math.ceil(W / 80) }, (_, i) => 40 + i * 80); // deck lights

  // train: shorter on phones; loops right after it leaves the screen
  const coaches = W < 600 ? 2 : W < 1000 ? 3 : 5;
  const len = coaches * 118 + 130; // coaches + engine
  const from = -(len + 120);
  const to = W + 20;
  const dur = ((to - from) * scale) / SPEED;

  return (
    <svg ref={ref} className="bridge" viewBox={`0 0 ${W} 300`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={CONE} stopOpacity=".75" />
          <stop offset="1" stopColor={CONE} stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={HALO} stopOpacity=".9" />
          <stop offset="1" stopColor={HALO} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* hangers with light dots, switching on one after another */}
      {hangers.map((c, i) => (
        <g key={i} className="cable" style={{ "--d": `${(i * 2.2) / hangers.length}s` }}>
          <line x1={c.x} y1={DECK} x2={c.x} y2={c.y} />
          <circle cx={c.x} cy={c.y} r="3.5" />
        </g>
      ))}

      {/* arches, lit left -> right */}
      {arches.map(({ a, b }, i) => (
        <g key={i} style={{ "--d": `${(i * 1.8) / Math.max(1, n - 1)}s` }}>
          <path className="arch" d={`M${a} ${DECK} Q${(a + b) / 2} -75 ${b} ${DECK}`} />
          <path className="arch2" d={`M${a + 24} ${DECK} Q${(a + b) / 2} -25 ${b - 24} ${DECK}`} />
        </g>
      ))}

      {/* lamp posts, lit one after the other */}
      {lamps.map((x, i) => (
        <g key={i} className="lamp" style={{ "--d": `${(i * 2.4) / lampCount}s` }}>
          <polygon className="cone" points={`${x},140 ${x - 40},${DECK} ${x + 40},${DECK}`} />
          <line className="pole" x1={x} y1="140" x2={x} y2={DECK} />
          <circle className="halo" cx={x} cy="136" r="9" />
          <circle className="bulb" cx={x} cy="136" r="3.5" />
        </g>
      ))}

      {/* deck */}
      <rect className="deck-top" x="0" y={DECK} width={W} height="6" />
      <rect className="deck" x="0" y={DECK + 6} width={W} height="34" />

      {/* moving train (visible when lit) */}
      <g className="train">
        <g style={{ "--from": `${from}px`, "--to": `${to}px`, animationDuration: `${dur}s` }}>
          {Array.from({ length: coaches }, (_, k) => (
            <g key={k} transform={`translate(${k * 118} 0)`}>
              <rect x="0" y={DECK + 7} width="110" height="26" rx="5" className="coach" />
              {[0, 1, 2, 3, 4].map((w) => (
                <rect key={w} x={10 + w * 19} y={DECK + 15} width="11" height="8" rx="1.5" className="win" />
              ))}
            </g>
          ))}
          {/* engine with rounded nose + headlight */}
          <g transform={`translate(${coaches * 118} 0)`}>
            <path className="coach" d={`M0 ${DECK + 12} q0 -5 5 -5 h78 q22 0 30 20 v1 q0 5 -5 5 h-103 q-5 0 -5 -5 z`} />
            <rect x="12" y={DECK + 14} width="26" height="9" rx="1.5" className="win" />
            <path d={`M86 ${DECK + 13} h12 l6 10 h-18 z`} className="win" />
            <circle cx="110" cy={DECK + 27} r="2.5" className="win" />
          </g>
          <polygon points={`${len - 18},${DECK + 27} ${len + 110},${DECK + 10} ${len + 110},${DECK + 40}`} fill="url(#beam)" />
        </g>
      </g>

      {/* steel truss in front of the train, bottom rail, deck lights */}
      <path className="zig" d={truss} />
      <rect className="rail" x="0" y={DECK + 38} width={W} height="3" />
      {dots.map((x, i) => (
        <circle key={i} className="dot" cx={x} cy={DECK + 3} r="2.2" style={{ "--d": `${(i * 2.4) / dots.length}s` }} />
      ))}

      {/* piers under the arch joints */}
      {piers.map((x, i) => (
        <rect key={i} className="pier" x={x - 22} y={DECK + 40} width="44" height="60" />
      ))}
    </svg>
  );
}

export function Water() {
  const xs = Array.from({ length: 11 }, (_, i) => i * 180);
  const rows = [
    { y: 22, rx: 62, ry: 6, dur: 9 },
    { y: 50, rx: 48, ry: 5, dur: 12 },
    { y: 78, rx: 34, ry: 4, dur: 15 },
    { y: 102, rx: 22, ry: 3, dur: 18 },
  ];
  return (
    <div className="water">
      <svg viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true">
        {rows.map((r, k) => (
          <g key={k} className="flow" style={{ animationDuration: `${r.dur}s` }}>
            {xs.map((x) => (
              <ellipse key={x} className="ripple" cx={x + (k % 2) * 90} cy={r.y} rx={r.rx} ry={r.ry} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
