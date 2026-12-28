import { Defs } from "@/components/world/art";

// A little robot that gets a new skill with each line.
export function RobotArt() {
  return (
    <>
      <Defs />
      <svg className="build-art" viewBox="0 0 500 460" focusable="false">
        <rect x="8" y="8" width="484" height="444" rx="40" fill="#bfe0ff" />
        <path
          d="m52 64 4 12 12 4-12 4-4 12-4-12-12-4 12-4ZM196 46l3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM468 232l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"
          fill="#fff"
        />
        <rect x="8" y="8" width="484" height="444" rx="40" fill="none" stroke="#fff" strokeWidth="11" />

        {/* the robot is there from the start */}
        <ellipse cx="128" cy="430" rx="92" ry="10" fill="#3a1f66" opacity="0.16" />
        <path d="M128 172v-32" stroke="#a983f0" strokeWidth="8" strokeLinecap="round" />
        <circle cx="128" cy="132" r="13" fill="url(#g-pink)" />
        <path d="M74 318c-30-6-44-26-44-52" fill="none" stroke="#a983f0" strokeWidth="18" strokeLinecap="round" />
        <circle cx="30" cy="260" r="15" fill="url(#g-wall)" />
        <path d="M184 322c22 2 34 14 36 32" fill="none" stroke="#a983f0" strokeWidth="18" strokeLinecap="round" />
        <circle cx="221" cy="358" r="15" fill="url(#g-wall)" />
        <rect x="70" y="292" width="118" height="108" rx="42" fill="url(#g-blue)" />
        <path d="M129 366c-14-9-20-16-20-23 0-6 4-10 10-10 4 0 8 3 10 6 2-3 6-6 10-6 6 0 10 4 10 10 0 7-6 14-20 23Z" fill="#ff7ab8" />
        <rect x="86" y="396" width="34" height="32" rx="14" fill="#3a2466" />
        <rect x="138" y="396" width="34" height="32" rx="14" fill="#3a2466" />
        <rect x="110" y="276" width="38" height="24" rx="10" fill="#b9a8e6" />
        <rect x="54" y="172" width="150" height="112" rx="48" fill="url(#g-wall)" />
        <circle cx="54" cy="228" r="14" fill="#b98cff" />
        <circle cx="204" cy="228" r="14" fill="#b98cff" />
        <rect x="74" y="196" width="110" height="66" rx="30" fill="#2a1e4f" />
        <ellipse cx="108" cy="224" rx="10" ry="12" fill="#ffe66d" />
        <ellipse cx="150" cy="224" rx="10" ry="12" fill="#ffe66d" />
        <path d="M116 243q13 11 26 0" fill="none" stroke="#ffe66d" strokeWidth="5" strokeLinecap="round" />
        <rect x="54" y="172" width="150" height="112" rx="48" fill="url(#g-gloss)" />

        {/* 1: it chats */}
        <g data-part="0">
          <path d="M270 46h170a24 24 0 0 1 24 24v14a24 24 0 0 1-24 24h-6l10 24-34-24H270a24 24 0 0 1-24-24V70a24 24 0 0 1 24-24Z" fill="#fff" />
          <text x="355" y="87" textAnchor="middle" fontSize="27" fill="#2a1e4f" className="art-word">
            Hi there!
          </text>
          <path d="M238 126h108a24 24 0 0 1 24 24v6a24 24 0 0 1-24 24H246l-34 20 10-30a24 24 0 0 1-8-18v-2a24 24 0 0 1 24-24Z" fill="url(#g-pink)" />
          {[268, 296, 324].map((x) => (
            <circle key={x} cx={x} cy="153" r="9" fill="#fff" />
          ))}
        </g>

        {/* 2: it drafts, and a person checks */}
        <g data-part="1">
          <rect x="246" y="210" width="116" height="134" rx="12" fill="#fff" stroke="#c5b6ee" strokeWidth="3" />
          <path d="M264 236h80M264 256h70M264 276h80M264 296h46" stroke="#c5b6ee" strokeWidth="7" strokeLinecap="round" />
          <circle cx="354" cy="330" r="26" fill="#2f9e68" stroke="#fff" strokeWidth="5" />
          <path d="m342 330 9 9 16-18" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* 3: limits and fallbacks, set like dials */}
        <g data-part="2">
          <rect x="386" y="202" width="82" height="144" rx="18" fill="url(#g-wall)" stroke="#a983f0" strokeWidth="3" />
          {[
            [404, 250, "url(#g-pink)"],
            [427, 300, "url(#g-lemon)"],
            [450, 270, "url(#g-blue)"],
          ].map(([x, y, colour]) => (
            <g key={`${x}`}>
              <path d={`M${x} 222v104`} stroke="#d9cdf7" strokeWidth="7" strokeLinecap="round" />
              <circle cx={x} cy={y} r="11" fill={colour as string} stroke="#fff" strokeWidth="3" />
            </g>
          ))}
        </g>

        {/* 4: the key stays on the server, locked */}
        <g data-part="3">
          {[360, 394].map((y) => (
            <g key={y}>
              <rect x="246" y={y} width="104" height="28" rx="9" fill="#3a2466" />
              <circle cx="262" cy={y + 14} r="5" fill="#5fcf93" />
              <circle cx="278" cy={y + 14} r="5" fill="#ffe66d" />
              <path d={`M298 ${y + 14}h36`} stroke="#8e7bc4" strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
          <path d="M351 386v-12a17 17 0 0 1 34 0v12" fill="none" stroke="url(#g-stick)" strokeWidth="9" />
          <rect x="342" y="384" width="52" height="42" rx="11" fill="url(#g-lemon)" stroke="#e0ad10" strokeWidth="3" />
          <circle cx="368" cy="401" r="6" fill="#6b4b8a" />
          <path d="M368 404v11" stroke="#6b4b8a" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* 5: a usage meter and a plain note */}
        <g data-part="4">
          <path d="M406 424a34 34 0 0 1 68 0Z" fill="#fff" stroke="#c5b6ee" strokeWidth="3" />
          <path d="M415 424a25 25 0 0 1 11-21" fill="none" stroke="#5fcf93" strokeWidth="9" />
          <path d="M429 401a25 25 0 0 1 22 0" fill="none" stroke="#ffd23f" strokeWidth="9" />
          <path d="M454 403a25 25 0 0 1 11 21" fill="none" stroke="#ff2d8d" strokeWidth="9" />
          <path d="m440 423-9-18" stroke="#2a1e4f" strokeWidth="5" strokeLinecap="round" />
          <circle cx="440" cy="424" r="6" fill="#2a1e4f" />
          <g transform="rotate(7 433 158)">
            <rect x="394" y="128" width="78" height="62" rx="6" fill="#fff1a0" />
            <path d="M406 146h54M406 160h46M406 174h30" stroke="#c99a10" strokeWidth="5" strokeLinecap="round" />
            <rect x="420" y="120" width="26" height="14" fill="#fff" opacity="0.8" />
          </g>
        </g>
      </svg>
    </>
  );
}
