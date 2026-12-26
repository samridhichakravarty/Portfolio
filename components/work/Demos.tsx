// Animated interface sketches for the two projects. Illustrations, not screenshots.

const Bubble = ({ mine, delay, children }: { mine?: boolean; delay: number; children: React.ReactNode }) => (
  <div className={`demo-pop flex ${mine ? "justify-end" : ""}`} style={{ animationDelay: `${delay}s` }}>
    <p className={`max-w-[75%] rounded-2xl border-[1.5px] border-ink px-3.5 py-2 text-[13px] ${mine ? "rounded-br-sm bg-pink text-ink" : "rounded-bl-sm bg-sky-soft text-ink"}`}>
      {children}
    </p>
  </div>
);

export function ChatDemo() {
  return (
    <div className="flex h-full w-full bg-surface text-text" role="img" aria-label="Illustration of the chat app: a group conversation with typing and delivery indicators">
      <div className="hidden w-[30%] shrink-0 flex-col gap-3 border-r-2 border-ink bg-lilac p-3 sm:flex">
        {["Design team", "Priya", "Arjun", "Launch crew"].map((n, i) => (
          <div key={n} className={`flex items-center gap-2 rounded-xl p-2 ${i === 0 ? "border-[1.5px] border-ink bg-surface" : ""}`}>
            <span className="relative h-7 w-7 rounded-full border-[1.5px] border-ink bg-pink">
              <span className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface ${i === 2 ? "bg-dim" : "bg-[#1fb866]"}`} />
            </span>
            <span className="text-[12px]">{n}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="border-b-2 border-ink pb-2 text-[13px] font-bold">
          Design team <span className="font-normal text-dim">· 3 online</span>
        </p>
        <div className="flex flex-1 flex-col justify-end gap-2 py-3">
          <Bubble delay={0.2}>The new landing page is up for review.</Bubble>
          <Bubble mine delay={1.6}>Opening it now.</Bubble>
          <Bubble delay={3}>Sharing the file too: hero-v3.png</Bubble>
          <Bubble mine delay={4.6}>
            Love it. Ship it! <span className="ml-1 text-[10px] opacity-70">✓✓ delivered</span>
          </Bubble>
          <div className="demo-typing flex gap-1 px-2" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-pink-deep" style={{ animationDelay: `${i * 0.14}s` }} />
            ))}
          </div>
        </div>
        <div className="rounded-full border-[1.5px] border-ink px-3 py-2 text-[12px] text-dim">Message the team</div>
      </div>
    </div>
  );
}

export function PlatformDemo() {
  return (
    <div className="flex h-full w-full bg-surface text-text" role="img" aria-label="Illustration of the admin dashboard: a hiring pipeline, a cost calculator and an AI blog draft">
      <div className="flex w-11 shrink-0 flex-col items-center gap-3 border-r-2 border-ink bg-butter py-4">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-5 w-5 rounded-lg border-[1.5px] border-ink ${i === 0 ? "bg-pink" : "bg-surface"}`} />
        ))}
      </div>
      <div className="grid flex-1 grid-cols-2 grid-rows-[1.15fr_1fr] gap-3 p-3">
        <div className="col-span-2 rounded-2xl border-[1.5px] border-ink p-3">
          <p className="text-[12px] font-semibold">Hiring pipeline</p>
          <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] text-dim">
            {["Applied", "Interview", "Offer"].map((c, col) => (
              <div key={c} className="space-y-1.5">
                <p>{c}</p>
                {Array.from({ length: 3 - col }).map((_, i) => (
                  <div key={i} className="rounded-lg bg-sky-soft p-1.5">
                    <span className="block h-1.5 w-3/4 rounded bg-ink/30" />
                    <span className="mt-1 block h-1.5 w-1/2 rounded bg-ink/15" />
                  </div>
                ))}
                {col === 0 && <div className="demo-move rounded-lg border-[1.5px] border-ink bg-pink p-1.5 text-ink">New candidate</div>}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border-[1.5px] border-ink p-3">
          <p className="text-[12px] font-semibold">EOR cost estimate</p>
          <div className="mt-3 flex h-14 items-end gap-1.5">
            {[55, 80, 38, 92, 64].map((h, i) => (
              <span key={i} className="demo-bar w-full rounded-t border-[1.5px] border-ink bg-blue" style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border-[1.5px] border-ink p-3">
          <p className="text-[12px] font-semibold">
            AI draft <span className="font-normal text-pink-deep">· review</span>
          </p>
          <div className="mt-3 space-y-2">
            {[92, 78, 86, 50].map((w, i) => (
              <span key={i} className="demo-line block h-1.5 rounded bg-ink/25" style={{ width: `${w}%`, animationDelay: `${i * 0.5}s` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export const DEMOS: Record<string, () => React.JSX.Element> = {
  "enterprise-web-platform": PlatformDemo,
  "real-time-chat-application": ChatDemo,
};
