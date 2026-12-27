import { Defs } from "@/components/world/art";

// A house drawn on a blueprint. Each part is one thing that comes with a website.
export function HouseArt() {
  return (
    <>
      <Defs />
      <svg className="blueprint" viewBox="0 0 500 460" focusable="false">
        <defs>
          <pattern id="bp-grid" width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M25 0H0v25" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect x="8" y="8" width="484" height="444" rx="40" fill="#3f5cf0" />
        <rect x="8" y="8" width="484" height="444" rx="40" fill="url(#bp-grid)" stroke="#fff" strokeWidth="11" />

        {/* the plan */}
        <g className="bp-plan" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" strokeDasharray="9 8" strokeLinejoin="round">
          <rect x="74" y="368" width="352" height="40" rx="12" />
          <rect x="110" y="212" width="280" height="156" rx="10" />
          <path d="M76 228 250 90l174 138Z" />
          <path d="M222 368v-58a28 28 0 0 1 56 0v58" />
          <rect x="134" y="250" width="62" height="58" rx="12" />
          <rect x="304" y="250" width="62" height="58" rx="12" />
        </g>

        {/* 1: the foundation */}
        <g data-part="0">
          <rect x="74" y="368" width="352" height="40" rx="12" fill="url(#g-stick)" />
          <path d="M74 388h352M134 368v20M254 368v20M374 368v20M194 388v20M314 388v20" stroke="#b9a8e6" strokeWidth="3" />
        </g>

        {/* 2: the walls */}
        <g data-part="1">
          <rect x="110" y="212" width="280" height="156" rx="10" fill="url(#g-wall)" />
          <rect x="110" y="212" width="280" height="24" fill="#e3d9fb" />
        </g>

        {/* 3: the roof and chimney */}
        <g data-part="2">
          <rect x="330" y="104" width="38" height="78" rx="9" fill="#b80f62" />
          <rect x="324" y="98" width="50" height="16" rx="8" fill="#ff7ab8" />
          <path d="M80 226 250 92l170 134Z" fill="url(#g-pink)" stroke="#ff4f9f" strokeWidth="18" strokeLinejoin="round" />
          <path d="m122 196 128-101" stroke="#fff" strokeOpacity="0.5" strokeWidth="9" strokeLinecap="round" />
          <circle cx="250" cy="170" r="22" fill="#bfe0ff" stroke="#fff" strokeWidth="7" />
          <path d="M250 150v40M230 170h40" stroke="#fff" strokeWidth="5" />
        </g>

        {/* 4: the door, and a post box for enquiries */}
        <g data-part="3">
          <path d="M222 368v-58a28 28 0 0 1 56 0v58Z" fill="url(#g-lemon)" />
          <circle cx="265" cy="336" r="5" fill="#a97c00" />
          <path d="M440 372v-44" stroke="url(#g-stick)" strokeWidth="10" strokeLinecap="round" />
          <path d="M414 332v-22a20 20 0 0 1 20-20h12a20 20 0 0 1 20 20v22Z" fill="url(#g-pink)" />
          <path d="M424 312h24" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <path d="M462 300v-24h16v12h-14" fill="#ffd23f" />
        </g>

        {/* 5: the windows */}
        <g data-part="4">
          {[134, 304].map((x) => (
            <g key={x}>
              <rect x={x} y="250" width="62" height="58" rx="12" className="bp-glass" stroke="#fff" strokeWidth="7" />
              <path d={`M${x + 31} 250v58M${x} 279h62`} stroke="#fff" strokeWidth="5" />
              <rect x={x - 4} y="310" width="70" height="14" rx="6" fill="#5fcf93" />
              <circle cx={x + 10} cy="309" r="6.5" fill="#ff5ca8" />
              <circle cx={x + 31} cy="307" r="6.5" fill="#ffd23f" />
              <circle cx={x + 52} cy="309" r="6.5" fill="#ff5ca8" />
            </g>
          ))}
        </g>

        {/* 6: it goes live */}
        <g data-part="5">
          <path d="M250 90V38" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          <path d="M253 38h86l-15 19 15 19h-86Z" fill="#ffe66d" />
          <text x="291" y="64" textAnchor="middle" className="bp-live">
            LIVE
          </text>
          <rect x="56" y="330" width="10" height="44" rx="5" fill="#c98f52" />
          <circle cx="61" cy="306" r="36" fill="url(#g-mint)" />
          <circle cx="61" cy="306" r="36" fill="url(#g-gloss)" />
          <path d="M392 78c-11-7-15-12-15-17 0-5 3-8 8-8 3 0 6 2 7 5 2-3 4-5 8-5 4 0 7 3 7 8 0 5-4 10-15 17Z" fill="#ff7ab8" />
          <path d="M424 46c-8-5-11-9-11-13 0-4 3-6 6-6 2 0 4 1 5 3 1-2 3-3 5-3 3 0 6 2 6 6 0 4-3 8-11 13Z" fill="#ffc2dc" />
        </g>
      </svg>
    </>
  );
}
