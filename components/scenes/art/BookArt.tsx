import { Defs } from "@/components/world/art";

const LEFT = "M46 108c64-14 140-10 204 12v274c-64-20-140-22-204-8Z";
const RIGHT = "M454 108c-64-14-140-10-204 12v274c64-20 140-22 204-8Z";

// A small numbered mark, the way a citation points at its source.
function Mark({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <>
      <circle cx={x} cy={y} r="9" fill="url(#g-blue)" />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize="12" fill="#fff" className="art-word">
        {n}
      </text>
    </>
  );
}

// A giant book that fills itself in, from the first question to the published article.
export function BookArt() {
  return (
    <>
      <Defs />
      <svg className="build-art" viewBox="0 0 500 460" focusable="false">
        <rect x="8" y="8" width="484" height="444" rx="40" fill="#ffe27c" />
        <path d="M30 70h150M330 44h120M36 432h180M300 440h150M24 250h14M462 250h14" stroke="#f3c63f" strokeWidth="6" strokeLinecap="round" />
        <rect x="8" y="8" width="484" height="444" rx="40" fill="none" stroke="#fff" strokeWidth="11" />

        <rect x="28" y="98" width="444" height="320" rx="24" fill="#b80f62" />
        <rect x="28" y="90" width="444" height="320" rx="24" fill="url(#g-pink)" />
        <path d={LEFT} fill="#fff" />
        <path d={RIGHT} fill="#fff" />
        <path d="M250 120v274" stroke="#e3d9fb" strokeWidth="5" />

        {/* 1: what people are asking */}
        <g data-part="0">
          <path d="M82 134h104a20 20 0 0 1 20 20v30a20 20 0 0 1-20 20h-62l-26 22 5-22H82a20 20 0 0 1-20-20v-30a20 20 0 0 1 20-20Z" fill="url(#g-blue)" />
          <text x="134" y="187" textAnchor="middle" fontSize="52" fill="#fff" className="art-word">
            ?
          </text>
          <path d="m214 216 14 14" stroke="#6b4b8a" strokeWidth="8" strokeLinecap="round" />
          <circle cx="204" cy="206" r="16" fill="#dcebff" stroke="url(#g-pink)" strokeWidth="6" />
        </g>

        {/* 2: the sources */}
        <g data-part="1">
          <g transform="rotate(-9 116 308)">
            <rect x="76" y="254" width="82" height="108" rx="8" fill="url(#g-wall)" stroke="#c5b6ee" strokeWidth="3" />
            <path d="M90 276h54M90 294h54M90 312h38" stroke="#c5b6ee" strokeWidth="6" strokeLinecap="round" />
          </g>
          <g transform="rotate(7 172 310)">
            <rect x="132" y="252" width="82" height="110" rx="8" fill="#fff" stroke="#a893e0" strokeWidth="3" />
            <path d="M146 276h54M146 294h54M146 312h32" stroke="#c5b6ee" strokeWidth="6" strokeLinecap="round" />
            <path d="m180 340-6 24 10-6 8 8 2-24Z" fill="#ff2d8d" />
            <circle cx="186" cy="336" r="14" fill="url(#g-lemon)" stroke="#e0ad10" strokeWidth="3" />
            <path d="M160 246v30a7 7 0 0 0 14 0v-38a11 11 0 0 0-22 0v34" fill="none" stroke="#4561ff" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>

        {/* 3: the article, with numbered citations and a source list */}
        <g data-part="2">
          <path d="M272 214h132M272 234h158M272 254h108M272 274h150" stroke="#c5b6ee" strokeWidth="8" strokeLinecap="round" />
          <Mark x={421} y={214} n={1} />
          <Mark x={397} y={254} n={2} />
          <path d="M272 298h158" stroke="#e3d9fb" strokeWidth="3" strokeDasharray="7 7" />
          <Mark x={280} y={320} n={1} />
          <Mark x={280} y={344} n={2} />
          <path d="M298 320h112M298 344h88" stroke="#a893e0" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* 4: a headline written for search */}
        <g data-part="3">
          <rect x="270" y="132" width="160" height="22" rx="11" fill="url(#g-pink)" />
          <path d="M272 168h118" stroke="#2a1e4f" strokeWidth="9" strokeLinecap="round" />
          <rect x="270" y="181" width="132" height="20" rx="10" fill="#fff" stroke="#4561ff" strokeWidth="3" />
          <path d="M282 191h58" stroke="#4561ff" strokeWidth="5" strokeLinecap="round" />
          <circle cx="388" cy="191" r="4.5" fill="#4561ff" />
        </g>

        {/* 5: links to your pages */}
        <g data-part="4">
          <path d="M180 372c40 28 70 26 108-4" fill="none" stroke="#4561ff" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
          <g fill="none" strokeWidth="11" transform="rotate(-24 250 300)">
            <rect x="222" y="286" width="42" height="28" rx="14" stroke="url(#g-blue)" />
            <rect x="244" y="286" width="42" height="28" rx="14" stroke="#ffb400" />
          </g>
        </g>

        {/* 6: revised, then published */}
        <g data-part="5">
          <g transform="rotate(-42 412 370)">
            <rect x="352" y="356" width="112" height="28" rx="6" fill="url(#g-lemon)" stroke="#e0ad10" strokeWidth="3" />
            <path d="M352 356v28l-32-14Z" fill="#ffd9c2" />
            <path d="m331 365-11 5 11 5Z" fill="#2a1e4f" />
            <rect x="464" y="356" width="24" height="28" rx="9" fill="url(#g-pink)" />
            <rect x="456" y="356" width="10" height="28" fill="#c5b6ee" />
          </g>
          <path d="M132 34h236l-18 26 18 26H132l18-26Z" fill="#2f9e68" />
          <text x="250" y="69" textAnchor="middle" fontSize="25" fill="#fff" className="art-word">
            PUBLISHED
          </text>
        </g>

        {/* the page that turns as each line arrives */}
        <g data-flip>
          <path d={RIGHT} fill="url(#g-wall)" stroke="#c5b6ee" strokeWidth="2" />
          <path d="M276 160h150M276 190h130M276 220h150M276 250h104M276 280h140" stroke="#d9cdf7" strokeWidth="8" strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
}
