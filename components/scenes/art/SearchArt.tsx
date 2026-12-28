import { Defs } from "@/components/world/art";

// A search page that comes together as the site gets seen to.
export function SearchArt() {
  return (
    <>
      <Defs />
      <svg className="build-art" viewBox="0 0 500 460" focusable="false">
        <rect x="8" y="8" width="484" height="444" rx="40" fill="#8edeb8" />
        <rect x="8" y="8" width="484" height="444" rx="40" fill="none" stroke="#fff" strokeWidth="11" />

        <rect x="34" y="50" width="432" height="374" rx="26" fill="#2f9e68" opacity="0.35" />
        <rect x="34" y="42" width="432" height="374" rx="26" fill="#fff" />
        <circle cx="60" cy="62" r="5" fill="#ff2d8d" />
        <circle cx="78" cy="62" r="5" fill="#ffd23f" />
        <circle cx="96" cy="62" r="5" fill="#5fcf93" />
        <rect x="58" y="80" width="290" height="38" rx="19" fill="#fff" stroke="#cfc4e6" strokeWidth="4" />

        {/* 1: the audit, starting with what is slow */}
        <g data-part="0">
          <path d="M80 99h132" stroke="#4561ff" strokeWidth="9" strokeLinecap="round" />
          <path d="m329 105 11 11" stroke="#4561ff" strokeWidth="6" strokeLinecap="round" />
          <circle cx="320" cy="96" r="12" fill="none" stroke="#4561ff" strokeWidth="6" />
          <circle cx="413" cy="100" r="34" fill="#fff" stroke="#e3d9fb" strokeWidth="4" />
          <path d="M392 111a24 24 0 0 1 8-30" fill="none" stroke="#ff2d8d" strokeWidth="8" />
          <path d="M404 79a24 24 0 0 1 19 0" fill="none" stroke="#ffd23f" strokeWidth="8" />
          <path d="M427 81a24 24 0 0 1 7 30" fill="none" stroke="#5fcf93" strokeWidth="8" />
          <path d="m413 102 14-14" stroke="#2a1e4f" strokeWidth="5" strokeLinecap="round" />
          <circle cx="413" cy="102" r="6" fill="#2a1e4f" />
        </g>

        {/* 2: the title and description people see */}
        <g data-part="1">
          <circle cx="68" cy="146" r="9" fill="url(#g-pink)" />
          <path d="M86 146h90" stroke="#2f9e68" strokeWidth="7" strokeLinecap="round" />
          <path d="M62 170h232" stroke="#253fc7" strokeWidth="13" strokeLinecap="round" />
          <path d="M62 192h270M62 208h214" stroke="#c5b6ee" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* 3: writing worth finding */}
        <g data-part="2">
          <rect x="60" y="228" width="58" height="52" rx="12" fill="url(#g-lemon)" />
          <path d="m66 272 16-18 10 10 8-8 12 16Z" fill="#fff" />
          <path d="M132 236h170" stroke="#253fc7" strokeWidth="11" strokeLinecap="round" />
          <path d="M132 257h190M132 272h140" stroke="#c5b6ee" strokeWidth="7" strokeLinecap="round" />
          <circle cx="288" cy="272" r="7" fill="url(#g-blue)" />
          <circle cx="306" cy="272" r="7" fill="url(#g-blue)" />
        </g>

        {/* 4: watching it in Search Console */}
        <g data-part="3">
          <rect x="58" y="298" width="188" height="100" rx="16" fill="#f4f0ff" />
          <path d="M76 380h152" stroke="#c5b6ee" strokeWidth="4" strokeLinecap="round" />
          <path d="m80 366 34-14 30 6 34-26 40-16" fill="none" stroke="#4561ff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [114, 352],
            [178, 332],
            [218, 316],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="7" fill="#fff" stroke="#ff2d8d" strokeWidth="5" />
          ))}
        </g>

        {/* 5: the business on the map */}
        <g data-part="4">
          <rect x="262" y="298" width="182" height="100" rx="16" fill="#dcebff" />
          <path d="M262 364h182M322 298v100M394 298l-34 100" stroke="#fff" strokeWidth="10" />
          <path d="M360 372c-16-20-25-30-25-41a25 25 0 0 1 50 0c0 11-9 21-25 41Z" fill="url(#g-pink)" stroke="#fff" strokeWidth="4" />
          <circle cx="360" cy="330" r="9" fill="#fff" />
        </g>

        {/* 6: the report: what changed and what moved */}
        <g data-part="5" transform="rotate(7 420 214)">
          <rect x="374" y="150" width="98" height="132" rx="14" fill="url(#g-lemon)" stroke="#e0ad10" strokeWidth="3" />
          <rect x="384" y="164" width="78" height="108" rx="7" fill="#fff" />
          <rect x="405" y="141" width="36" height="20" rx="8" fill="#8e7bc4" />
          {[188, 214, 240].map((y) => (
            <g key={y}>
              <path d={`m394 ${y} 6 6 11-12`} fill="none" stroke="#2f9e68" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d={`M420 ${y}h30`} stroke="#c5b6ee" strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
        </g>
      </svg>
    </>
  );
}
