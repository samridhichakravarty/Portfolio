import { MARK_PATH } from "@/lib/glasses";

type P = { className?: string };

const base = (className?: string) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: className ?? "h-5 w-5",
  "aria-hidden": true,
});

export const Mark = ({ className }: P) => (
  <svg viewBox="0 0 48 24" className={className ?? "h-5 w-10"} aria-hidden>
    <path d={MARK_PATH} fill="#ff2d8d" stroke="#181818" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M7 10c3-2 7-2.6 10-2.6" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

export const Phone = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

export const Mail = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

export const WhatsApp = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="m3 21 1.65-3.8A9 9 0 1 1 8 20.3z" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

export const Calendar = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M8 3v4M16 3v4M3 10h18" />
    <path d="m9 15.5 2 2 4-4" />
  </svg>
);

export const Copy = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="8" y="8" width="13" height="13" rx="3" />
    <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
  </svg>
);

export const Sun = ({ className }: P) => (
  <svg {...base(className ?? "h-5 w-5")}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const Moon = ({ className }: P) => (
  <svg {...base(className ?? "h-5 w-5")}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
  </svg>
);

export const Play = ({ className }: P) => (
  <svg {...base(className ?? "h-4 w-4")}>
    <path d="M7 5.5v13a1 1 0 0 0 1.5.87l10.5-6.5a1 1 0 0 0 0-1.74L8.5 4.63A1 1 0 0 0 7 5.5Z" />
  </svg>
);

export const Pause = ({ className }: P) => (
  <svg {...base(className ?? "h-4 w-4")}>
    <path d="M8.5 5v14M15.5 5v14" />
  </svg>
);

export const Menu = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const Close = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Instagram = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17 7h.01" />
  </svg>
);

export const LinkedIn = ({ className }: P) => (
  <svg {...base(className)}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" />
  </svg>
);

export const GitHub = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </svg>
);

export const Check = ({ className }: P) => (
  <svg {...base(className ?? "h-4 w-4")}>
    <path d="m4 12.5 5 5L20 6.5" />
  </svg>
);
