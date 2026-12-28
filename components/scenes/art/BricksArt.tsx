import { Defs } from "@/components/world/art";

type BrickProps = { x: number; y: number; w: number; h: number; fill: string; edge: string; studs?: number };

// A toy brick: studs on top, a darker foot and a shine down one side.
function Brick({ x, y, w, h, fill, edge, studs = 2 }: BrickProps) {
  const gap = w / studs;
  return (
    <>
      {Array.from({ length: studs }, (_, i) => (
        <rect key={i} x={x + gap * i + gap / 2 - 13} y={y - 9} width="26" height="18" rx="7" fill={fill} />
      ))}
      <rect x={x} y={y + 7} width={w} height={h} rx="15" fill={edge} />
      <rect x={x} y={y} width={w} height={h} rx="15" fill={fill} />
      <rect x={x + 7} y={y + 10} width="6" height={h - 22} rx="3" fill="#fff" opacity="0.4" />
    </>
  );
}

// A web app put together brick by brick. Each part is one thing that comes with it.
export function BricksArt() {
  return (
    <>
      <Defs />
      <svg className="build-art" viewBox="0 0 500 460" focusable="false">
        <defs>
          <pattern id="studs" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="22" r="11" fill="#9a7fe8" opacity="0.28" />
            <circle cx="20" cy="20" r="11" fill="#fff" opacity="0.3" />
          </pattern>
        </defs>
        <rect x="8" y="8" width="484" height="444" rx="40" fill="#cbb2ff" />
        <rect x="8" y="8" width="484" height="444" rx="40" fill="url(#studs)" stroke="#fff" strokeWidth="11" />

        {/* 4: pipes, the server's part in all this, drawn under the bricks they join */}
        <g data-part="3">
          <path d="M124 190v50h222v-18M168 322h94v-82" fill="none" stroke="#fff" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M124 190v50h222v-18M168 322h94v-82" fill="none" stroke="#7d55d6" strokeWidth="5" strokeDasharray="1 13" strokeLinecap="round" strokeLinejoin="round" />
          <Brick x={229} y={268} w={66} h={42} fill="url(#g-pink)" edge="#b80f62" />
          <text x="262" y="297" textAnchor="middle" fontSize="20" fill="#fff" className="art-word">
            API
          </text>
        </g>

        {/* 1: signing in */}
        <g data-part="0">
          <Brick x={40} y={64} w={172} h={118} fill="url(#g-wall)" edge="#a893e0" studs={3} />
          <circle cx="82" cy="104" r="22" fill="url(#g-pink)" />
          <circle cx="82" cy="98" r="7.5" fill="#fff" />
          <path d="M68 117c3-13 25-13 28 0" fill="#fff" />
          <path d="M116 96h72M116 115h52" stroke="#cdbff3" strokeWidth="11" strokeLinecap="round" />
          <rect x="60" y="140" width="132" height="26" rx="13" fill="url(#g-blue)" />
          <path d="M108 153h36" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* 2: the team's dashboard */}
        <g data-part="1">
          <Brick x={234} y={64} w={226} h={154} fill="url(#g-blue)" edge="#253fc7" studs={4} />
          <rect x="250" y="80" width="194" height="122" rx="12" fill="#fff" />
          <path d="M266 97h66" stroke="#cdbff3" strokeWidth="9" strokeLinecap="round" />
          {[
            [266, 36, "#ff2d8d"],
            [309, 60, "#ffd23f"],
            [352, 48, "#5fcf93"],
            [395, 80, "#a983f0"],
          ].map(([x, h, colour]) => (
            <g key={`${x}`} fill={colour as string}>
              <rect x={(x as number) + 9} y={182 - (h as number)} width="15" height="11" rx="4" />
              <rect x={x} y={190 - (h as number)} width="33" height={h} rx="6" />
            </g>
          ))}
        </g>

        {/* 3: the database */}
        <g data-part="2">
          {[
            [356, "#e0ad10", "url(#g-lemon)", "#fff1a0"],
            [316, "#b80f62", "url(#g-pink)", "#ff9dca"],
            [276, "#253fc7", "url(#g-blue)", "#aab6ff"],
          ].map(([y, side, face, top]) => (
            <g key={`${y}`}>
              <path d={`M40 ${y}v24c0 10 29 18 64 18s64-8 64-18v-24Z`} fill={side as string} />
              <path d={`M40 ${y}v18c0 10 29 18 64 18s64-8 64-18v-18Z`} fill={face as string} />
              <ellipse cx="104" cy={y} rx="64" ry="18" fill={top as string} />
            </g>
          ))}
        </g>

        {/* 5: emails that send themselves */}
        <g data-part="4">
          <path d="M306 286h16M298 302h24M308 318h14" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
          <rect x="330" y="262" width="132" height="90" rx="16" fill="#b80f62" />
          <rect x="330" y="256" width="132" height="90" rx="16" fill="url(#g-pink)" />
          <path d="m340 266 56 44 56-44" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="396" cy="314" r="13" fill="url(#g-lemon)" />
        </g>

        {/* 6: file uploads */}
        <g data-part="5">
          <path d="M190 366a13 13 0 0 1 13-13h34l15 15h46a13 13 0 0 1 13 13v44a13 13 0 0 1-13 13h-95a13 13 0 0 1-13-13Z" fill="#e0ad10" />
          <path d="M190 362a13 13 0 0 1 13-13h34l15 15h46a13 13 0 0 1 13 13v42a13 13 0 0 1-13 13h-95a13 13 0 0 1-13-13Z" fill="url(#g-lemon)" />
          <path d="M250 414v-32m-16 15 16-16 16 16" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* 7: launch */}
        <g data-part="6">
          <path d="M392 420q10 30 14 20 4 10 14-20Z" fill="#ffd23f" />
          <path d="M385 392q-22 8-20 34l24-10ZM427 392q22 8 20 34l-24-10Z" fill="url(#g-pink)" />
          <path d="M406 354c26 18 32 46 19 68h-38c-13-22-7-50 19-68Z" fill="url(#g-wall)" stroke="#a893e0" strokeWidth="3" />
          <circle cx="406" cy="388" r="11" fill="url(#g-blue)" stroke="#fff" strokeWidth="4" />
          <path d="m450 366 3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM362 362l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#fff" />
        </g>
      </svg>
    </>
  );
}
