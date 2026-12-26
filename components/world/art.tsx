// The drawings that make up the world. All original, all shaded like glossy toys.

// Gradients shared by every drawing. Rendered once, at the top of the world.
export function Defs() {
  const linear = (id: string, stops: [number, string][], across = false) => (
    <linearGradient id={id} x1="0" y1="0" x2={across ? "1" : "0"} y2={across ? "0" : "1"}>
      {stops.map(([at, colour]) => (
        <stop key={at} offset={at} stopColor={colour} />
      ))}
    </linearGradient>
  );
  return (
    <svg width="0" height="0" aria-hidden focusable="false" className="absolute">
      <defs>
        {linear("g-cloud", [[0.3, "#ffffff"], [1, "#e7d9ff"]])}
        {linear("g-wall", [[0, "#ffffff"], [1, "#f1e8ff"]])}
        {linear("g-blue", [[0, "#7b8dff"], [1, "#4561ff"]])}
        {linear("g-pink", [[0, "#ff7ab8"], [1, "#ff2d8d"]])}
        {linear("g-lemon", [[0, "#fff1a0"], [1, "#ffd23f"]])}
        {linear("g-top", [[0, "#c9e6ff"], [1, "#79b4ee"]])}
        {linear("g-jeans", [[0, "#5f8fe0"], [1, "#3a63b0"]])}
        {linear("g-skin", [[0, "#ffd9c2"], [1, "#eeb08f"]])}
        {linear("g-hair", [[0, "#4a2f36"], [1, "#22141a"]])}
        {linear("g-stick", [[0, "#ffffff"], [1, "#cfc4e6"]], true)}
        <radialGradient id="g-gloss" cx="0.34" cy="0.28" r="0.62">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg className={`cloud ${className}`} viewBox="0 0 240 132" aria-hidden focusable="false">
      <path
        fill="url(#g-cloud)"
        d="M42 128C19 128 2 113 2 93c0-18 14-32 34-34 3-23 23-40 48-38C95 8 111 2 128 4c23 3 41 19 45 41 5-2 10-3 15-3 19 0 34 14 36 32 9 4 14 13 14 24 0 17-13 30-30 30Z"
      />
    </svg>
  );
}

const TREE = { pink: "url(#g-pink)", lemon: "url(#g-lemon)", lilac: "#b98cff", blue: "url(#g-blue)" } as const;

// A lollipop tree. It sways from the foot of its stick.
export function Tree({ colour = "pink", className = "" }: { colour?: keyof typeof TREE; className?: string }) {
  return (
    <span className={`tree ${className}`} aria-hidden>
      <svg viewBox="0 0 100 172" focusable="false">
        <rect x="45" y="80" width="10" height="90" rx="5" fill="url(#g-stick)" />
        <circle cx="50" cy="50" r="46" fill={TREE[colour]} />
        <path d="M50 22a28 28 0 1 1-28 28 20 20 0 0 1 40 0 12 12 0 0 1-24 0" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
        <circle cx="50" cy="50" r="46" fill="url(#g-gloss)" />
      </svg>
    </span>
  );
}

// A ring of balloons over the road.
export function BalloonArch() {
  const colours = ["url(#g-pink)", "url(#g-lemon)", "url(#g-blue)", "#b98cff"];
  return (
    <svg className="arch-art" viewBox="0 0 400 260" aria-hidden focusable="false">
      {Array.from({ length: 19 }, (_, i) => {
        const turn = Math.PI * (1 - i / 18);
        const x = 200 + Math.cos(turn) * 168;
        const y = 232 - Math.sin(turn) * 196;
        const r = i % 2 ? 25 : 31;
        return (
          <g key={i} className="balloon" style={{ animationDelay: `${(i % 5) * -0.7}s` }}>
            <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} fill={colours[i % 4]} />
            <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} fill="url(#g-gloss)" />
          </g>
        );
      })}
    </svg>
  );
}

export function HotAirBalloon({ body, stripe }: { body: string; stripe: string }) {
  return (
    <svg viewBox="0 0 120 170" aria-hidden focusable="false">
      <path d="M60 4C27 4 6 29 6 60c0 33 30 52 42 74h24c12-22 42-41 42-74C114 29 93 4 60 4Z" fill={body} />
      <path d="M60 4c-18 0-29 25-29 56 0 34 15 54 21 74h16c6-20 21-40 21-74 0-31-11-56-29-56Z" fill={stripe} />
      <path d="M60 4c-7 0-11 25-11 56 0 34 6 54 8 74h6c2-20 8-40 8-74 0-31-4-56-11-56Z" fill={body} />
      <circle cx="60" cy="58" r="52" fill="url(#g-gloss)" />
      <path d="m49 134 3 16m19-16-3 16" stroke="#6b4b8a" strokeWidth="2.5" />
      <rect x="47" y="147" width="26" height="19" rx="6" fill="#c98f52" />
    </svg>
  );
}

// Three balloons to jump with.
export function BalloonBunch() {
  return (
    <svg viewBox="0 0 130 170" aria-hidden focusable="false">
      <path d="M32 72 65 166M65 56v110M100 76 65 166" fill="none" stroke="#6b4b8a" strokeWidth="2" />
      {[
        [32, 46, "url(#g-pink)"],
        [100, 50, "url(#g-blue)"],
        [65, 30, "url(#g-lemon)"],
      ].map(([x, y, colour]) => (
        <g key={`${x}`}>
          <ellipse cx={x} cy={y} rx="27" ry="30" fill={colour as string} />
          <ellipse cx={x} cy={y} rx="27" ry="30" fill="url(#g-gloss)" />
        </g>
      ))}
    </svg>
  );
}

export function Flower({ colour }: { colour: string }) {
  return (
    <svg viewBox="-22 -22 44 44" aria-hidden focusable="false">
      {[0, 72, 144, 216, 288].map((turn) => (
        <ellipse key={turn} cy="-10" rx="8" ry="11" fill={colour} transform={`rotate(${turn})`} />
      ))}
      <circle r="7" fill="#ffe66d" />
    </svg>
  );
}

// A band of rounded hills. It stretches to any width.
export function Hills({ back, front, className = "" }: { back: string; front: string; className?: string }) {
  return (
    <svg className={`hills ${className}`} viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden focusable="false">
      <path fill={back} d="M0 190C190 60 420 40 650 130s470 150 790-40v230H0Z" />
      <path fill={front} d="M0 250c260-110 470-70 720-10s480 30 720-70v150H0Z" />
    </svg>
  );
}

// Stand-in for the real character until the clips arrive.
export function Figure({ className = "" }: { className?: string }) {
  return (
    <svg className={`figure ${className}`} viewBox="0 0 140 236" aria-hidden focusable="false">
      <g className="bob">
        {/* hair behind */}
        <path
          fill="url(#g-hair)"
          d="M70 12C35 12 21 40 22 70c0 20-12 30-10 48 1 17 19 23 29 14 5 9 19 8 23 0h12c4 8 18 9 23 0 10 9 28 3 29-14 2-18-10-28-10-48 1-30-13-58-48-58Z"
        />
        <g className="leg leg-l">
          <rect x="50" y="154" width="18" height="62" rx="8" fill="url(#g-jeans)" />
          <path d="M45 214c0-5 5-8 12-8h6c5 0 7 4 7 8v7c0 3-2 5-5 5H50c-3 0-5-2-5-5Z" fill="#fff" />
          <path d="M46 219h23" stroke="#ff2d8d" strokeWidth="3" />
        </g>
        <g className="leg leg-r">
          <rect x="72" y="154" width="18" height="62" rx="8" fill="url(#g-jeans)" />
          <path d="M70 214c0-4 2-8 7-8h6c7 0 12 3 12 8v7c0 3-2 5-5 5H75c-3 0-5-2-5-5Z" fill="#fff" />
          <path d="M71 219h23" stroke="#ff2d8d" strokeWidth="3" />
        </g>
        <g className="arm arm-l">
          <path d="M50 114 38 141" stroke="#8cc2f2" strokeWidth="16" strokeLinecap="round" />
          <path d="M37 142 32 164" stroke="url(#g-skin)" strokeWidth="11" strokeLinecap="round" />
          <circle cx="31" cy="167" r="7" fill="url(#g-skin)" />
        </g>
        <path d="M46 111c5-10 14-14 24-14s19 4 24 14l5 49c-9 6-20 8-29 8s-20-2-29-8Z" fill="url(#g-top)" />
        <rect x="61" y="86" width="18" height="18" rx="7" fill="url(#g-skin)" />
        <g className="arm arm-r">
          <path d="m90 114 12 27" stroke="#8cc2f2" strokeWidth="16" strokeLinecap="round" />
          <path d="m103 142 5 22" stroke="url(#g-skin)" strokeWidth="11" strokeLinecap="round" />
          <circle cx="109" cy="167" r="7" fill="url(#g-skin)" />
        </g>
        {/* face */}
        <ellipse cx="70" cy="62" rx="32" ry="35" fill="url(#g-skin)" />
        <ellipse cx="50" cy="76" rx="7" ry="4" fill="#ff7aa8" opacity="0.45" />
        <ellipse cx="90" cy="76" rx="7" ry="4" fill="#ff7aa8" opacity="0.45" />
        <circle cx="56" cy="64" r="3.6" fill="#2b1b22" />
        <circle cx="84" cy="64" r="3.6" fill="#2b1b22" />
        <path d="M59 80q11 12 22 0Z" fill="#a8285a" />
        <path d="M61 81h18" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        {/* hair in front, parted in the middle */}
        <path fill="url(#g-hair)" d="M70 22c-27 0-41 19-38 46 13-6 27-17 32-31 2 4 4 6 6 6s4-2 6-6c5 14 19 25 32 31 3-27-11-46-38-46Z" />
        <path fill="url(#g-hair)" d="M36 56c-8 18 4 26-2 42-4 10 2 18 8 16-6-14 6-22 2-36-2-8-6-12-8-22Zm68 0c8 18-4 26 2 42 4 10-2 18-8 16 6-14-6-22-2-36 2-8 6-12 8-22Z" />
        {/* pink glasses */}
        <g fill="#ff2d8d" fillOpacity="0.36" stroke="#ff2d8d" strokeWidth="4">
          <rect x="41" y="56" width="27" height="17" rx="7" />
          <rect x="72" y="56" width="27" height="17" rx="7" />
        </g>
        <path d="M68 61h4" stroke="#ff2d8d" strokeWidth="4" />
        <path d="M45 60h9M76 60h9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        {/* clips: star, bow, heart */}
        <path d="m95 30 3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" fill="#ff5ca8" />
        <path d="M101 51c-4-5-10-5-10 0s6 5 10 0c4 5 10 5 10 0s-6-5-10 0Z" fill="#ffefc7" />
        <path d="M103 69c-8-5-8-12-4-12 2 0 3 1 4 3 1-2 2-3 4-3 4 0 4 7-4 12Z" fill="#ff5ca8" />
      </g>
    </svg>
  );
}

// The paper plane is drawn in two layers so that someone can sit between them.
export function PlaneBack() {
  return (
    <svg className="plane-back" viewBox="0 0 320 170" aria-hidden focusable="false">
      <path d="M314 78 24 18l74 76Z" fill="#c7a4ff" stroke="#7d55d6" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function PlaneFront() {
  return (
    <svg className="plane-front" viewBox="0 0 320 170" aria-hidden focusable="false">
      <g stroke="#7d55d6" strokeWidth="3" strokeLinejoin="round">
        <path d="M314 78 6 58l114 46Z" fill="url(#g-cloud)" />
        <path d="M314 78 120 104l-42 52Z" fill="#d6c2ff" />
        <path d="m120 104-42 52 12-58Z" fill="#a983f0" />
      </g>
      <path d="M306 78 10 60l30 11Z" fill="#ff2d8d" />
    </svg>
  );
}

// The websites house: a browser window you can walk into. The big window is left
// empty so a video can sit in it (56,236 to 456,461 in this 640 by 600 drawing).
export function House() {
  return (
    <svg className="house-art" viewBox="0 0 640 600" aria-hidden focusable="false">
      <ellipse cx="320" cy="586" rx="304" ry="13" fill="#3a1f66" opacity="0.14" />
      <path d="M120 52V8" stroke="url(#g-stick)" strokeWidth="7" strokeLinecap="round" />
      <path className="house-flag" d="M122 10c22-8 30 10 54 2v24c-24 8-32-10-54-2Z" fill="url(#g-pink)" />
      <path d="M52 150h536v420c0 9-6 14-14 14H66c-8 0-14-5-14-14Z" fill="url(#g-wall)" />
      <path d="M560 150h28v420c0 9-6 14-14 14h-14Z" fill="#dccdf7" />
      {/* the browser bar is the roof */}
      <path d="M32 96c0-25 20-46 46-46h484c26 0 46 21 46 46v58H32Z" fill="url(#g-blue)" />
      <circle cx="78" cy="103" r="13" fill="#ff5ca8" />
      <circle cx="116" cy="103" r="13" fill="#ffe66d" />
      <circle cx="154" cy="103" r="13" fill="#fff" />
      <rect x="192" y="82" width="376" height="43" rx="21.5" fill="#fff" />
      <path d="M217 101v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#4561ff" strokeWidth="3.5" />
      <rect x="214" y="100" width="20" height="15" rx="4" fill="#4561ff" />
      <text x="248" y="111" className="house-url">
        yourbusiness.com
      </text>
      {/* scalloped awning */}
      <g>
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} d={`M${32 + i * 57.6} 152h57.6v34a28.8 28.8 0 0 1-57.6 0Z`} fill={i % 2 ? "#fff" : "url(#g-pink)"} />
        ))}
      </g>
      {/* frame of the big window, the video covers its middle */}
      <rect x="44" y="224" width="424" height="249" rx="22" fill="#fff" />
      <rect x="44" y="224" width="424" height="249" rx="22" fill="none" stroke="#c7a4ff" strokeWidth="5" />
      {/* window box with flowers */}
      <path d="M40 486h432l-14 42H54Z" fill="url(#g-lemon)" />
      {[74, 128, 182, 236, 290, 344, 398, 446].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 480 : 486})`}>
          {[0, 72, 144, 216, 288].map((turn) => (
            <ellipse key={turn} cx="0" cy="-10" rx="7" ry="10" fill={i % 3 === 0 ? "#ff5ca8" : i % 3 === 1 ? "#b98cff" : "#6a80ff"} transform={`rotate(${turn})`} />
          ))}
          <circle r="6" fill="#fff6c2" />
        </g>
      ))}
      {/* the door */}
      <path d="M488 584V342a48 48 0 0 1 96 0v242Z" fill="#fff" />
      <path d="M496 584V344a40 40 0 0 1 80 0v240Z" fill="url(#g-pink)" />
      <circle cx="536" cy="358" r="22" fill="#cfe9ff" stroke="#fff" strokeWidth="6" />
      <circle cx="560" cy="470" r="8" fill="#ffe66d" />
    </svg>
  );
}
