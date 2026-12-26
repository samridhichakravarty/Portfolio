// Drawings for the lands after the websites house. All original, shaded like glossy toys.
// Gradients (url(#g-...)) come from <Defs /> in art.tsx.

const n = (v: number) => v.toFixed(1);

// A toothed wheel around 0,0.
function gearPath(r: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const at = (angle: number, radius: number) => `${n(Math.cos(angle) * radius)} ${n(Math.sin(angle) * radius)}`;
  return (
    Array.from({ length: teeth }, (_, i) => {
      const a = i * step;
      return `${i ? "L" : "M"}${at(a - step * 0.3, r * 0.78)} L${at(a - step * 0.17, r)} L${at(a + step * 0.17, r)} L${at(a + step * 0.3, r * 0.78)}`;
    }).join(" ") + "Z"
  );
}

const Gear = ({ x, y, r, fill, back }: { x: number; y: number; r: number; fill: string; back?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={back ? "cog cog-back" : "cog"}>
      <path d={gearPath(r, 10)} fill={fill} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <circle r={r * 0.34} fill="#fff" />
      <circle r={r * 0.14} fill="#3a2466" />
    </g>
  </g>
);

// The gadget factory: chimneys that puff, cogs that turn and a hatch the belt comes out of.
export function Factory() {
  const puff = (x: number, y: number, delay: number) => (
    <g className="puffing" style={{ animationDelay: `${delay}s` }}>
      <circle cx={x} cy={y} r="17" fill="url(#g-cloud)" />
      <circle cx={x + 16} cy={y + 5} r="12" fill="url(#g-cloud)" />
      <circle cx={x - 15} cy={y + 6} r="11" fill="url(#g-cloud)" />
    </g>
  );
  return (
    <svg viewBox="0 0 520 460" aria-hidden focusable="false">
      <ellipse cx="260" cy="446" rx="244" ry="11" fill="#3a1f66" opacity="0.14" />
      {puff(98, 46, 0)}
      {puff(98, 46, -1.4)}
      {puff(172, 92, -0.7)}
      <rect x="72" y="66" width="52" height="180" rx="10" fill="url(#g-pink)" />
      <path d="M72 96h52v20H72Zm0 46h52v20H72Z" fill="#fff" />
      <rect x="64" y="58" width="68" height="20" rx="10" fill="#b80f62" />
      <rect x="152" y="112" width="42" height="134" rx="9" fill="url(#g-lemon)" />
      <rect x="145" y="104" width="56" height="17" rx="8.5" fill="#dcab1c" />
      {/* sawtooth roof */}
      <path d="M40 232 140 166v66ZM140 232l100-66v66Zm100 0 100-66v66Z" fill="url(#g-blue)" />
      <path d="M40 228h440v194c0 7-5 12-12 12H52c-7 0-12-5-12-12Z" fill="url(#g-wall)" />
      <path d="M452 228h28v194c0 7-5 12-12 12h-16Z" fill="#dccdf7" />
      <rect x="32" y="222" width="456" height="18" rx="9" fill="#4561ff" />
      {[66, 148, 230].map((x) => (
        <g key={x}>
          <rect x={x} y="264" width="62" height="58" rx="15" fill="#bfe0ff" stroke="#fff" strokeWidth="6" />
          <path d={`M${x + 31} 266v54`} stroke="#fff" strokeWidth="5" />
        </g>
      ))}
      <rect x="336" y="178" width="152" height="54" rx="15" fill="url(#g-lemon)" stroke="#fff" strokeWidth="5" />
      <text x="412" y="215" className="factory-sign">
        SaaS
      </text>
      <Gear x={404} y={300} r={50} fill="url(#g-lemon)" />
      <Gear x={338} y={354} r={30} fill="url(#g-pink)" back />
      <path d="M66 434v-60a40 40 0 0 1 80 0v60Z" fill="#fff" />
      <path d="M72 434v-58a34 34 0 0 1 68 0v58Z" fill="url(#g-pink)" />
      <circle cx="132" cy="370" r="5" fill="#ffe66d" />
      {/* the hatch */}
      <rect x="178" y="362" width="136" height="72" rx="14" fill="#3a2466" />
      {[186, 210, 234, 258, 282].map((x) => (
        <path key={x} d={`M${x} 366h20v42a10 10 0 0 1-20 0Z`} fill="#8a78c4" opacity="0.85" />
      ))}
    </svg>
  );
}

// One toy for each thing that rolls off the belt, in the order the service lists them.
export function Gadget({ kind }: { kind: number }) {
  const art = [
    // login: a key
    <g key="k">
      <circle cx="34" cy="50" r="25" fill="url(#g-lemon)" />
      <circle cx="34" cy="50" r="9" fill="#fff" />
      <path d="M56 44h36a6 6 0 0 1 6 6v0a6 6 0 0 1-6 6h-3v12H77V56h-6v9H59V56h-3Z" fill="url(#g-lemon)" />
      <circle cx="34" cy="50" r="25" fill="url(#g-gloss)" />
    </g>,
    // dashboard: a screen with a dial
    <g key="d">
      <rect x="8" y="16" width="84" height="62" rx="14" fill="url(#g-blue)" />
      <path d="M22 62a22 22 0 0 1 44 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <path d="m44 62 13-15" stroke="#ff2d8d" strokeWidth="5" strokeLinecap="round" />
      <circle cx="44" cy="62" r="5" fill="#ffe66d" />
      <path d="M74 62V44m9 18V34" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M38 78h24l5 12H33Z" fill="#c7a4ff" />
      <rect x="8" y="16" width="84" height="62" rx="14" fill="url(#g-gloss)" />
    </g>,
    // database: stacked drums
    <g key="b">
      {[64, 44, 24].map((y, i) => (
        <g key={y}>
          <path d={`M18 ${y}v16c0 7 14 12 32 12s32-5 32-12V${y}Z`} fill={i === 1 ? "url(#g-pink)" : "#b98cff"} />
          <ellipse cx="50" cy={y} rx="32" ry="11" fill={i === 1 ? "#ffb3d4" : "#dcc8ff"} />
        </g>
      ))}
      <circle cx="50" cy="52" r="42" fill="url(#g-gloss)" />
    </g>,
    // APIs: a plug
    <g key="p">
      <path d="M50 70c0 14-6 20-22 20H8" fill="none" stroke="#4561ff" strokeWidth="9" strokeLinecap="round" />
      <path d="M34 8v18m32-18v18" stroke="#8a78c4" strokeWidth="9" strokeLinecap="round" />
      <path d="M22 26h56v16c0 16-12 30-28 30S22 58 22 42Z" fill="url(#g-pink)" />
      <path d="M52 34 40 50h9l-3 12 14-18h-10Z" fill="#fff" />
      <circle cx="50" cy="42" r="28" fill="url(#g-gloss)" />
    </g>,
    // emails: a letter with wings
    <g key="m">
      <path d="M22 40C6 34 2 20 6 14c10 0 22 8 24 20Zm56 0c16-6 20-20 16-26-10 0-22 8-24 20Z" fill="url(#g-cloud)" />
      <rect x="18" y="34" width="64" height="46" rx="10" fill="#fff" stroke="#ff2d8d" strokeWidth="4" />
      <path d="m22 40 28 22 28-22" fill="none" stroke="#ff2d8d" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="50" cy="64" r="8" fill="url(#g-pink)" />
    </g>,
    // uploads: a cloud with an arrow
    <g key="u">
      <path d="M24 74a19 19 0 0 1-2-38c3-15 15-24 30-22 13 1 22 10 24 22a19 19 0 0 1-2 38Z" fill="#cfe6ff" />
      <path d="M50 92V50m-15 14 15-16 15 16" fill="none" stroke="#4561ff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="44" r="34" fill="url(#g-gloss)" />
    </g>,
    // deployment: a rocket
    <g key="r">
      <path className="flame" d="M40 74h20c0 10-6 18-10 22-4-4-10-12-10-22Z" fill="url(#g-lemon)" />
      <path d="M34 50 16 66v12l20-8Zm32 0 18 16v12l-20-8Z" fill="url(#g-pink)" />
      <path d="M50 4c14 10 20 26 18 44l-4 28H36l-4-28C30 30 36 14 50 4Z" fill="url(#g-wall)" />
      <path d="M50 4c8 6 13 13 16 22H34C37 17 42 10 50 4Z" fill="url(#g-pink)" />
      <circle cx="50" cy="42" r="10" fill="#79b4ee" stroke="#4561ff" strokeWidth="4" />
    </g>,
  ];
  return (
    <svg viewBox="0 0 100 100" aria-hidden focusable="false">
      {art[kind % art.length]}
    </svg>
  );
}

// The gardener: a small robot with a watering can.
export function Robot() {
  return (
    <svg className="robot" viewBox="0 0 240 300" aria-hidden focusable="false">
      <ellipse cx="116" cy="288" rx="84" ry="9" fill="#3a1f66" opacity="0.16" />
      <g className="bobbing">
        <path d="M116 48V22" stroke="url(#g-stick)" strokeWidth="7" strokeLinecap="round" />
        <circle className="blip" cx="116" cy="16" r="11" fill="url(#g-pink)" />
        {/* left arm, waving */}
        <g className="hello-arm">
          <path d="M66 184c-26-4-38-22-40-44" fill="none" stroke="#c7a4ff" strokeWidth="17" strokeLinecap="round" />
          <circle cx="26" cy="132" r="14" fill="url(#g-wall)" />
        </g>
        <rect x="58" y="156" width="116" height="98" rx="40" fill="url(#g-blue)" />
        <path d="M116 218c-14-9-20-16-20-23 0-6 4-10 10-10 4 0 8 3 10 6 2-3 6-6 10-6 6 0 10 4 10 10 0 7-6 14-20 23Z" fill="#ff7ab8" />
        <rect x="98" y="140" width="36" height="22" rx="9" fill="#b9a8e6" />
        <rect x="46" y="48" width="140" height="102" rx="44" fill="url(#g-wall)" />
        <circle cx="46" cy="100" r="13" fill="#b98cff" />
        <circle cx="186" cy="100" r="13" fill="#b98cff" />
        <rect x="64" y="68" width="104" height="62" rx="28" fill="#2a1e4f" />
        <g className="blink">
          <ellipse cx="96" cy="94" rx="10" ry="12" fill="#ffe66d" />
          <ellipse cx="136" cy="94" rx="10" ry="12" fill="#ffe66d" />
        </g>
        <path d="M104 112q12 10 24 0" fill="none" stroke="#ffe66d" strokeWidth="5" strokeLinecap="round" />
        <rect x="46" y="48" width="140" height="102" rx="44" fill="url(#g-gloss)" />
        {/* right arm and the can */}
        <path d="M168 190c18 0 26 8 28 20" fill="none" stroke="#c7a4ff" strokeWidth="17" strokeLinecap="round" />
        <g transform="rotate(20 196 226)">
          <path d="M176 210h42v34a10 10 0 0 1-10 10h-22a10 10 0 0 1-10-10Z" fill="url(#g-lemon)" />
          <path d="M217 222l22-16 6 7-28 24Z" fill="url(#g-lemon)" />
          <path d="M182 210c0-16 30-16 30 0" fill="none" stroke="#dcab1c" strokeWidth="6" />
        </g>
        <g fill="#6ab0ff">
          {[0, 1, 2].map((i) => (
            <circle key={i} className="drip" style={{ animationDelay: `${i * -0.45}s` }} cx={232 + i * 3} cy={228 + i * 2} r="4" />
          ))}
        </g>
        <rect x="70" y="250" width="34" height="30" rx="14" fill="#3a2466" />
        <rect x="128" y="250" width="34" height="30" rx="14" fill="#3a2466" />
      </g>
    </svg>
  );
}

const BLOOMS = [
  { petal: "#ff5ca8", heart: "#ffe66d", count: 6, long: 24 },
  { petal: "#8593ff", heart: "#fff", count: 8, long: 22 },
  { petal: "#ffd23f", heart: "#ff2d8d", count: 10, long: 25 },
  { petal: "#b98cff", heart: "#fff1a0", count: 5, long: 27 },
  { petal: "#ff8a5c", heart: "#fff", count: 7, long: 23 },
] as const;

// A tall flower that grows from the soil: stem first, then the head opens.
export function Bloom({ kind }: { kind: number }) {
  const b = BLOOMS[kind % BLOOMS.length];
  return (
    <svg viewBox="0 0 100 190" aria-hidden focusable="false">
      <g data-stem>
        <path d="M50 186C46 146 56 108 50 62" fill="none" stroke="#3fb377" strokeWidth="7" strokeLinecap="round" />
        <path d="M50 134C34 134 22 124 18 108c18-2 30 8 32 26Zm2-26c14 2 28-6 32-22-18-4-30 6-32 22Z" fill="url(#g-mint)" />
      </g>
      <g data-head>
        <g className="nod">
          {Array.from({ length: b.count }, (_, i) => (
            <ellipse key={i} cx="50" cy={56 - b.long} rx={b.count > 8 ? 8 : 12} ry={b.long - 6} fill={b.petal} transform={`rotate(${(360 / b.count) * i} 50 56)`} />
          ))}
          <circle cx="50" cy="56" r="15" fill={b.heart} />
          <circle cx="50" cy="56" r="40" fill="url(#g-gloss)" opacity="0.6" />
        </g>
      </g>
    </svg>
  );
}

// The climb: a zigzag trail from the foot of the mountain to the flag, with a camp for each job done.
export const CAMPS: { x: number; y: number; side: "l" | "r" }[] = [
  { x: 190, y: 508, side: "r" },
  { x: 560, y: 432, side: "r" },
  { x: 262, y: 356, side: "l" },
  { x: 500, y: 278, side: "r" },
  { x: 332, y: 200, side: "l" },
  { x: 400, y: 84, side: "r" },
];

const TRAIL = "M190 508C300 500 520 480 560 432S300 392 262 356 470 318 500 278 360 232 332 200 440 150 400 84";

export function Mountain() {
  return (
    <svg viewBox="0 0 800 560" aria-hidden focusable="false">
      <path d="M430 560 626 214q10-15 20 0l150 346Z" fill="#ffc9e1" />
      <path d="M0 560 160 300q12-18 24 0l150 260Z" fill="#dcc8ff" />
      <path d="M16 560 382 76q18-24 36 0l366 484Z" fill="url(#g-mount)" />
      <path d="M418 76l366 484H640L470 190Z" fill="#3a2a8f" opacity="0.14" />
      <path d="M382 76q18-24 36 0l62 82-28-8-22 24-26-26-24 18-26-10Z" fill="#fff" />
      <path d={TRAIL} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="6" strokeDasharray="2 16" strokeLinecap="round" />
      <path data-trail d={TRAIL} fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      {[
        [78, 548],
        [120, 540],
        [690, 546],
        [734, 540],
        [636, 552],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y - 46}l20 34h-12l16 22h-48l16-22h-12Z`} fill="url(#g-mint)" />
          <rect x={x - 4} y={y + 8} width="8" height="10" fill="#8a5a3c" />
        </g>
      ))}
      <path d="M400 70V6" stroke="url(#g-stick)" strokeWidth="7" strokeLinecap="round" />
      <path data-peak-flag className="peak-flag" d="M403 8c20-9 30 9 54 1v30c-23 9-34-9-54-1Z" fill="url(#g-pink)" />
    </svg>
  );
}

// A little pink car for work street.
export function Car() {
  return (
    <svg viewBox="0 0 150 80" aria-hidden focusable="false">
      <ellipse cx="76" cy="74" rx="68" ry="5" fill="#3a1f66" opacity="0.16" />
      <path d="M10 60c-4 0-7-3-7-7V42c0-6 4-9 10-10l16-3 13-17c3-4 7-6 12-6h34c6 0 10 2 13 6l15 19 21 5c6 1 9 5 9 11v6c0 4-3 7-7 7Z" fill="url(#g-pink)" />
      <path d="M46 16h18v17H33Zm26 0h19c3 0 6 1 8 4l10 13H72Z" fill="#cfe9ff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      {[36, 112].map((x) => (
        <g key={x} transform={`translate(${x} 60)`}>
          <circle r="14" fill="#2a1e4f" />
          <g className="hub">
            <circle r="6" fill="#fff" />
            <path d="M-10 0h20M0-10v20" stroke="#fff" strokeWidth="2.5" />
          </g>
        </g>
      ))}
      <circle cx="138" cy="44" r="4" fill="#ffe66d" />
    </svg>
  );
}
