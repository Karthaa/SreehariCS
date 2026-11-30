"use client";

import { dishById } from "@/content/menu";
import type { KeyboardEvent } from "react";

/**
 * Illustrated banana-leaf Sadya.
 *
 * This is an illustration, not a photograph. Dish positions follow the
 * common Kerala convention (leaf tip to the diner's left, accompaniments
 * at the tip end, curries along the upper edge, rice in the lower half).
 * Positions are data below so the owner's exact serving layout can be
 * reflected by editing numbers only.
 *
 * `stage` controls the serving sequence:
 *   0 nothing, 1 leaf, 2 rice and parippu, 3 curries and sides,
 *   4 pickles, crisps, banana and pappadam, 5 payasam and drinks.
 */

type Props = {
  stage?: number;
  interactive?: boolean;
  selected?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
  title?: string;
};

// Seeded blob path for natural-looking servings.
function blob(cx: number, cy: number, r: number, seed: number, squash = 0.8, points = 14) {
  const pts: [number, number][] = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const t = (i / points) * Math.PI * 2;
    const j = 1 + 0.07 * Math.sin(seed * 1.3 + t * 2) + 0.045 * Math.sin(seed * 2.1 + t * 3) + 0.02 * Math.sin(seed + t * 5);
    pts.push([cx + Math.cos(a) * r * j, cy + Math.sin(a) * r * j * squash]);
  }
  let d = "";
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % points];
    const p3 = pts[(i + 2) % points];
    if (i === 0) d += `M${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

// Deterministic speckles inside a serving.
function speckles(cx: number, cy: number, r: number, n: number, seed: number, colors: string[], size = 4) {
  return Array.from({ length: n }, (_, i) => {
    const a = (Math.sin(seed + i * 1.7) * 0.5 + 0.5) * Math.PI * 2;
    const d = Math.sqrt(Math.abs(Math.sin(seed * 2 + i * 3.3))) * r * 0.75;
    const x = cx + Math.cos(a) * d;
    const y = cy + Math.sin(a) * d * 0.75;
    const rot = (i * 47 + seed * 13) % 180;
    return (
      <ellipse
        key={i}
        cx={x}
        cy={y}
        rx={size / 2}
        ry={Math.max(1.4, size / 3.2)}
        fill={colors[i % colors.length]}
        transform={`rotate(${rot} ${x} ${y})`}
      />
    );
  });
}

type Item = { id: string; stage: number; x: number; y: number; r: number; render: () => React.ReactNode };

const items: Item[] = [
  // Stage 2: rice and parippu
  {
    id: "choru", stage: 2, x: 610, y: 392, r: 120,
    render: () => (
      <g>
        <path d={blob(610, 392, 150, 3, 0.52, 11)} fill="#000" opacity="0.10" transform="translate(6 10)" />
        <path d={blob(610, 392, 150, 3, 0.52, 11)} fill="url(#rice)" />
        {speckles(610, 392, 140, 160, 5, ["#ffffff", "#e9e2cf", "#f8f4ea"], 8)}
      </g>
    ),
  },
  {
    id: "neyy-parippu", stage: 2, x: 520, y: 380, r: 40,
    render: () => (
      <g>
        <path d={blob(520, 380, 44, 8, 0.6)} fill="#e9b93f" />
        <path d={blob(514, 374, 22, 9, 0.5)} fill="#f6d77a" opacity="0.8" />
        <ellipse cx="530" cy="372" rx="9" ry="4" fill="#fff6d4" opacity="0.85" />
      </g>
    ),
  },
  // Stage 3: curries and sides along the upper edge, sambar on rice
  {
    id: "sambar", stage: 3, x: 690, y: 410, r: 48,
    render: () => (
      <g>
        <path d={blob(690, 410, 54, 11, 0.62)} fill="#c8662a" />
        <path d={blob(684, 404, 34, 12, 0.6)} fill="#d97a34" opacity="0.9" />
        {speckles(690, 410, 44, 10, 13, ["#7a3a14", "#e9a24a", "#5b7f2f"], 9)}
      </g>
    ),
  },
  {
    id: "kichadi", stage: 3, x: 420, y: 190, r: 42,
    render: () => (
      <g>
        <path d={blob(420, 190, 43, 21)} fill="#f1ede0" />
        {speckles(420, 190, 32, 14, 22, ["#5f9a3a", "#e3d7a8", "#2f6b2a"], 6)}
      </g>
    ),
  },
  {
    id: "pachadi", stage: 3, x: 502, y: 172, r: 42,
    render: () => (
      <g>
        <path d={blob(502, 172, 43, 31)} fill="#e7b9c9" />
        <path d={blob(498, 168, 25, 32, 0.6)} fill="#f2cfda" opacity="0.8" />
        {speckles(502, 172, 30, 10, 33, ["#b44a73", "#f6e3a3"], 6)}
      </g>
    ),
  },
  {
    id: "thoran", stage: 3, x: 585, y: 160, r: 43,
    render: () => (
      <g>
        <path d={blob(585, 160, 45, 41)} fill="#c6c35a" />
        {speckles(585, 160, 36, 34, 42, ["#f5f0d8", "#6f9a2c", "#9bb648", "#fffbe8"], 5)}
      </g>
    ),
  },
  {
    id: "avial", stage: 3, x: 668, y: 156, r: 44,
    render: () => (
      <g>
        <path d={blob(668, 156, 47, 51)} fill="#eee2bf" />
        {speckles(668, 156, 36, 22, 52, ["#e08a2e", "#6c9d3a", "#f4f0e2", "#c9a347"], 11)}
      </g>
    ),
  },
  {
    id: "olan", stage: 3, x: 752, y: 156, r: 44,
    render: () => (
      <g>
        <path d={blob(752, 156, 47, 61)} fill="#f4f1e6" />
        <path d={blob(752, 156, 34, 62, 0.7)} fill="#ffffff" opacity="0.6" />
        {speckles(752, 156, 34, 12, 63, ["#d97b3a", "#88b65a", "#b9cf8a"], 12)}
      </g>
    ),
  },
  {
    id: "kaalan", stage: 3, x: 836, y: 162, r: 44,
    render: () => (
      <g>
        <path d={blob(836, 162, 47, 71)} fill="#e2a92c" />
        <path d={blob(830, 156, 27, 72, 0.6)} fill="#f0c351" opacity="0.8" />
        {speckles(836, 162, 34, 8, 73, ["#9a6a12", "#f6dc8a"], 10)}
      </g>
    ),
  },
  {
    id: "koottukari", stage: 3, x: 912, y: 214, r: 42,
    render: () => (
      <g>
        <path d={blob(912, 214, 47, 81)} fill="#c98a3d" />
        {speckles(912, 214, 36, 18, 82, ["#8a4f1d", "#e8c27c", "#a8632a"], 8)}
      </g>
    ),
  },
  // Stage 4: pickles, crisps, banana, pappadam at the tip end
  {
    id: "puli-inji", stage: 4, x: 258, y: 262, r: 20,
    render: () => <path d={blob(258, 262, 22, 91, 0.7)} fill="#5a2a14" />,
  },
  {
    id: "manga-achar", stage: 4, x: 304, y: 228, r: 22,
    render: () => (
      <g>
        <path d={blob(304, 228, 24, 92, 0.72)} fill="#b8331f" />
        {speckles(304, 228, 18, 6, 93, ["#f0c14b", "#7a1d0f"], 8)}
      </g>
    ),
  },
  {
    id: "naranga-achar", stage: 4, x: 358, y: 204, r: 22,
    render: () => (
      <g>
        <path d={blob(358, 204, 24, 94, 0.72)} fill="#c5521f" />
        {speckles(358, 204, 18, 6, 95, ["#f2d36a", "#8b2a10"], 8)}
      </g>
    ),
  },
  {
    id: "kaaya-upperi", stage: 4, x: 176, y: 306, r: 34,
    render: () => (
      <g>
        {Array.from({ length: 9 }, (_, i) => {
          const a = i * 0.7;
          const x = 176 + Math.cos(a) * (i % 3) * 13;
          const y = 306 + Math.sin(a) * (i % 3) * 9;
          return (
            <g key={i}>
              <ellipse cx={x} cy={y} rx="15" ry="12" fill="#e9be3c" stroke="#c99a24" strokeWidth="1.2" />
              <ellipse cx={x - 3} cy={y - 2} rx="5" ry="3" fill="#f7dc77" opacity="0.8" />
            </g>
          );
        })}
      </g>
    ),
  },
  {
    id: "sharkara-upperi", stage: 4, x: 226, y: 362, r: 30,
    render: () => (
      <g>
        {Array.from({ length: 7 }, (_, i) => {
          const x = 226 + ((i * 17) % 40) - 20;
          const y = 362 + ((i * 11) % 26) - 13;
          return <rect key={i} x={x - 9} y={y - 7} width="19" height="14" rx="6" fill="#8b4a1b" stroke="#5e2d0c" strokeWidth="1" transform={`rotate(${i * 31} ${x} ${y})`} />;
        })}
      </g>
    ),
  },
  {
    id: "pazham", stage: 4, x: 196, y: 430, r: 40,
    render: () => (
      <g>
        <path d="M128,440 C160,404 236,398 276,420 C266,432 250,438 236,436 C200,430 166,440 140,452 Z" fill="#000" opacity="0.1" transform="translate(3 6)" />
        <path d="M128,440 C160,404 236,398 276,420 C266,432 250,438 236,436 C200,430 166,440 140,452 Z" fill="#f2cf4a" stroke="#c9a02a" strokeWidth="1.5" />
        <path d="M150,432 C180,414 226,410 258,418" stroke="#fbe78f" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M272,414 l12,-4" stroke="#6b5a1f" strokeWidth="5" strokeLinecap="round" />
        <circle cx="132" cy="444" r="4" fill="#4d3a12" />
      </g>
    ),
  },
  {
    id: "pappadam", stage: 4, x: 330, y: 418, r: 62,
    render: () => (
      <g>
        <circle cx="334" cy="426" r="64" fill="#000" opacity="0.08" />
        <path d={blob(330, 418, 62, 101, 0.97, 18)} fill="#f3e2b6" stroke="#dcc388" strokeWidth="1.5" />
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={i} cx={330 + Math.cos(i * 2.4) * (12 + (i % 4) * 11)} cy={418 + Math.sin(i * 2.4) * (12 + (i % 4) * 11)} r={3 + (i % 3)} fill="#fbf1d2" stroke="#e1c88f" strokeWidth="0.8" />
        ))}
      </g>
    ),
  },
  // Stage 5: payasam and drinks
  {
    id: "gothambu-pradhaman", stage: 5, x: 840, y: 470, r: 40,
    render: () => (
      <g>
        <path d={blob(840, 470, 44, 111, 0.6)} fill="#a8682c" />
        <path d={blob(836, 464, 28, 112, 0.55)} fill="#c58945" opacity="0.85" />
        <circle cx="828" cy="462" r="4" fill="#f1e3b5" />
        <circle cx="850" cy="474" r="3.5" fill="#f1e3b5" />
        <circle cx="842" cy="458" r="3" fill="#e8c24a" />
      </g>
    ),
  },
  {
    id: "palada-pradhaman", stage: 5, x: 922, y: 430, r: 38,
    render: () => (
      <g>
        <path d={blob(922, 430, 40, 121, 0.6)} fill="#f0dcc0" />
        <path d={blob(918, 424, 26, 122, 0.55)} fill="#fbeedd" opacity="0.9" />
        {speckles(922, 430, 30, 10, 123, ["#e7cfa6", "#ffffff"], 9)}
      </g>
    ),
  },
  {
    id: "rasam", stage: 5, x: 1046, y: 168, r: 30,
    render: () => tumbler(1046, 168, "#b5491f", "#d0642c"),
  },
  {
    id: "moru", stage: 5, x: 1046, y: 300, r: 30,
    render: () => tumbler(1046, 300, "#f3efe2", "#ffffff"),
  },
  {
    id: "chukku-vellam", stage: 5, x: 1046, y: 432, r: 30,
    render: () => tumbler(1046, 432, "#c9a36a", "#ddbd88"),
  },
];

function tumbler(cx: number, cy: number, fill: string, top: string) {
  return (
    <g>
      <ellipse cx={cx + 4} cy={cy + 44} rx="30" ry="8" fill="#000" opacity="0.12" />
      <path d={`M${cx - 28},${cy - 40} L${cx + 28},${cy - 40} L${cx + 22},${cy + 40} L${cx - 22},${cy + 40} Z`} fill="url(#steel)" stroke="#9aa3a6" strokeWidth="1.2" />
      <ellipse cx={cx} cy={cy - 40} rx="28" ry="8" fill={fill} stroke="#9aa3a6" strokeWidth="1.2" />
      <ellipse cx={cx - 6} cy={cy - 41} rx="10" ry="3" fill={top} opacity="0.7" />
      <path d={`M${cx - 18},${cy - 30} L${cx - 14},${cy + 32}`} stroke="#ffffff" strokeWidth="3" opacity="0.55" strokeLinecap="round" />
    </g>
  );
}

const veins = Array.from({ length: 26 }, (_, i) => {
  const t = i / 25;
  const x = 90 + t * 880;
  const yBase = 336 + t * 168 - Math.pow(1 - t, 3) * 40;
  return `M${x.toFixed(0)},${yBase.toFixed(0)} C${(x + 40).toFixed(0)},${(yBase - 120).toFixed(0)} ${(x + 70).toFixed(0)},${(yBase - 260).toFixed(0)} ${(x + 90).toFixed(0)},${(yBase - 420).toFixed(0)}`;
});

export default function SadyaLeaf({ stage = 5, interactive = false, selected = null, onSelect, className, title }: Props) {
  const handleKey = (id: string) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect?.(id);
    }
  };

  return (
    <svg
      viewBox="10 50 1090 530"
      className={className}
      role={interactive ? "group" : "img"}
      aria-label={title ?? "Illustration of a Kerala Sadya served on a banana leaf"}
    >
      <defs>
        <linearGradient id="leafGrad" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#5aa84e" />
          <stop offset="0.55" stopColor="#3f8f45" />
          <stop offset="1" stopColor="#2c7337" />
        </linearGradient>
        <linearGradient id="leafSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.10" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="rice" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f6f2e7" />
          <stop offset="1" stopColor="#e7e0cc" />
        </radialGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9d0d2" />
          <stop offset="0.35" stopColor="#f3f6f6" />
          <stop offset="0.7" stopColor="#b9c1c4" />
          <stop offset="1" stopColor="#dfe4e5" />
        </linearGradient>
        <clipPath id="leafClip">
          <path d="M30,330 C150,170 380,96 640,88 L985,80 L985,516 L640,522 C400,520 170,470 30,330 Z" />
        </clipPath>
      </defs>

      {/* Leaf */}
      <g className={`leaf-base ${stage >= 1 ? "" : "is-hidden"}`}>
        <path d="M30,330 C150,170 380,96 640,88 L985,80 L985,516 L640,522 C400,520 170,470 30,330 Z" fill="#000" opacity="0.14" transform="translate(10 16)" />
        <path d="M30,330 C150,170 380,96 640,88 L985,80 L985,516 L640,522 C400,520 170,470 30,330 Z" fill="url(#leafGrad)" />
        <g clipPath="url(#leafClip)">
          {veins.map((d, i) => (
            <path key={i} d={d} stroke="#ffffff" strokeOpacity={i % 2 ? 0.08 : 0.13} strokeWidth={i % 3 ? 1.2 : 2} fill="none" />
          ))}
          <rect x="0" y="0" width="1000" height="600" fill="url(#leafSheen)" />
        </g>
        {/* Midrib along the lower edge */}
        <path d="M30,330 C170,468 420,512 985,512" stroke="#9fcf86" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.9" />
        <path d="M30,330 C170,468 420,512 985,512" stroke="#e1f0cf" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M985,80 L985,516" stroke="#2a6a33" strokeWidth="3" />
      </g>

      {/* Servings */}
      {items.map((it) => {
        const dish = dishById[it.id];
        const served = stage >= it.stage;
        const isSel = selected === it.id;
        const flat = it.id === "choru" || it.id === "pazham" || it.id === "pappadam" || it.x > 1000 || it.r < 24;
        const content = (
          <>
            {!flat && <ellipse cx={it.x + 3} cy={it.y + it.r * 0.45} rx={it.r * 1.02} ry={it.r * 0.42} fill="#06301c" opacity="0.18" />}
            {it.render()}
            {interactive && (
              <circle className="dish-ring" cx={it.x} cy={it.y} r={it.r + 14} fill="none" stroke="#e3cf98" strokeWidth="4" strokeDasharray="2 7" strokeLinecap="round" />
            )}
          </>
        );
        if (!interactive) {
          return (
            <g key={it.id} className={`leaf-item ${served ? "is-served" : ""}`}>
              {content}
            </g>
          );
        }
        return (
          <g
            key={it.id}
            className={`leaf-item dish-hit ${served ? "is-served" : ""}`}
            role="button"
            tabIndex={0}
            aria-pressed={isSel}
            aria-label={`${dish.number}. ${dish.en}`}
            onClick={() => onSelect?.(it.id)}
            onKeyDown={handleKey(it.id)}
          >
            {content}
            <g transform={`translate(${it.x + it.r * 0.7} ${it.y - it.r * 0.75})`} pointerEvents="none">
              <circle r="15" fill={isSel ? "#a9852f" : "#083d27"} stroke="#faf7ef" strokeWidth="2.5" />
              <text textAnchor="middle" y="5" fontSize="14" fontWeight="700" fill="#faf7ef" fontFamily="system-ui, sans-serif">
                {dish.number}
              </text>
            </g>
          </g>
        );
      })}

      {/* Steam over the rice once served */}
      {stage >= 2 && (
        <g opacity="0.7" pointerEvents="none" aria-hidden="true">
          <path className="steam" d="M590,300 c-10,-18 10,-30 0,-48" stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path className="steam steam-2" d="M630,306 c-10,-18 10,-30 0,-48" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path className="steam steam-3" d="M560,316 c-10,-18 10,-30 0,-48" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export const leafDishIds = items.map((i) => i.id);
