"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Seal } from "@/components/scenes/Seal";
import { Close, WhatsApp } from "@/components/ui/Icons";
import { openWhatsApp } from "@/lib/send";

// A short script, not a person: it writes the visitor's first WhatsApp message and opens WhatsApp.
// The site sends and stores nothing. The only thing remembered is that the hello has been seen.
const KEY = "sc-post-hello";

const PICKS = [
  ["A website", "Hi Samridhi, I'd like help with a website."],
  ["A SaaS app", "Hi Samridhi, I'd like help with a SaaS app."],
  ["Blogs", "Hi Samridhi, I'd like help with blog writing."],
  ["SEO", "Hi Samridhi, I'd like help with SEO."],
  ["AI features", "Hi Samridhi, I'd like help adding AI features."],
  ["Just saying hi", "Hi Samridhi, just saying hi!"],
] as const;

type Met = "" | "peeked" | "opened";

function remembered(): Met {
  try {
    return (localStorage.getItem(KEY) as Met | null) ?? "";
  } catch {
    return "";
  }
}

function remember(met: Met) {
  try {
    localStorage.setItem(KEY, met);
  } catch {
    /* nothing to remember it with */
  }
}

// An envelope, shut with its seal, or open with the letter peeking out.
function Art() {
  return (
    <svg viewBox="0 0 80 66" className="post-art" aria-hidden focusable="false">
      <g className="post-shut">
        <rect x="4" y="14" width="72" height="50" rx="10" fill="#ff77b4" />
        <path d="M9 59 32 39M71 59 48 39" stroke="#e24c93" strokeWidth="3" strokeLinecap="round" />
        <path d="M5 20q1-6 7-6h56q6 0 7 6L44 45q-4 3-8 0Z" fill="#ff3d97" />
      </g>
      <g className="post-flap">
        <path d="M6 24 36 3q4-3 8 0l30 21Z" fill="#ff3d97" />
        <rect x="13" y="10" width="54" height="42" rx="5" fill="#fff" />
        <path d="M22 21h36M22 29h36M22 37h20" stroke="#d3c8ef" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M4 24 40 46l36-22v30q0 10-10 10H14Q4 64 4 54Z" fill="#ff77b4" />
        <path d="M9 60 31 41M71 60 49 41" stroke="#e24c93" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Post() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(path);
  const [met, setMet] = useState(remembered);
  const [hello, setHello] = useState(false);
  const [said, setSaid] = useState<{ label: string; message: string } | null>(null);
  const [words, setWords] = useState("");
  const box = useRef<HTMLElement>(null);
  const envelope = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const back = useRef(false);

  // going to another page shuts the chat, so it never covers what was asked for
  if (page !== path) {
    setPage(path);
    setOpen(false);
  }

  // the hello, once: a few seconds in, and only after the cookie note is out of the way
  useEffect(() => {
    if (met) return;
    let timer = 0;
    const peek = () => {
      if (document.querySelector(".cookie")) {
        timer = window.setTimeout(peek, 2000);
        return;
      }
      setHello(true);
      setMet("peeked");
      remember("peeked");
    };
    timer = window.setTimeout(peek, 6000);
    return () => clearTimeout(timer);
  }, [met]);

  useEffect(() => {
    if (!hello) return;
    const timer = setTimeout(() => setHello(false), 9000);
    return () => clearTimeout(timer);
  }, [hello]);

  // keyboard focus follows the conversation in, and goes back to the envelope when the chat is shut
  useEffect(() => {
    if (open) box.current?.querySelector<HTMLElement>("[data-first]")?.focus();
    else if (back.current) {
      back.current = false;
      envelope.current?.focus({ preventScroll: true });
    }
  }, [open, said]);

  const openBox = () => {
    setOpen(true);
    setHello(false);
    setMet("opened");
    remember("opened");
  };

  const shutBox = () => {
    back.current = true;
    setOpen(false);
  };

  // opened straight from the tap, or the browser would block the new window
  const say = (label: string, message: string) => {
    openWhatsApp(message);
    setSaid({ label, message });
    setWords("");
  };

  const write = (e: FormEvent) => {
    e.preventDefault();
    const typed = words.trim();
    if (!typed) return input.current?.focus();
    say(typed, /^(hi|hey|hello|dear|namaste)\b/i.test(typed) ? typed : `Hi Samridhi, ${typed}`);
  };

  const fresh = met !== "opened";

  return (
    <div className="post no-print" onKeyDown={(e) => open && e.key === "Escape" && shutBox()}>
      {open && (
        <section ref={box} id="post-box" className="post-box" role="dialog" aria-labelledby="post-title" data-lenis-prevent>
          <div className="post-head">
            <Image src="/media/face.webp" alt="" width={48} height={48} loading="eager" className="post-face" />
            <div>
              <h2 id="post-title">Samridhi&apos;s post box</h2>
              <p>Auto hello, real replies on WhatsApp</p>
            </div>
            <button type="button" className="post-x" aria-label="Close" onClick={shutBox}>
              <Close />
            </button>
          </div>
          <div className="post-body">
            {/* what a visitor types shows up here, so the visit recordings are told to hide it */}
            <div className="post-log" aria-live="polite" data-clarity-mask="true">
              <p className="post-them">Hi, thanks for stopping by. What are you after?</p>
              {said && (
                <>
                  <p className="post-me">{said.label}</p>
                  <p className="post-them">Lovely. Opening WhatsApp so we can talk.</p>
                  <p className="post-letter">
                    <b>To Samridhi</b>
                    {said.message}
                  </p>
                </>
              )}
            </div>
            {said ? (
              <div className="post-next">
                <button type="button" className="btn btn-pink" data-first onClick={() => openWhatsApp(said.message)}>
                  <WhatsApp />
                  Open WhatsApp
                </button>
                <button type="button" className="post-again" onClick={() => setSaid(null)}>
                  Say something else
                </button>
              </div>
            ) : (
              <>
                <div className="post-picks">
                  {PICKS.map(([label, message], i) => (
                    <button key={label} type="button" className="chip" data-first={i === 0 || undefined} onClick={() => say(label, message)}>
                      {label}
                    </button>
                  ))}
                </div>
                <form className="post-write" onSubmit={write}>
                  <input
                    ref={input}
                    className="field"
                    value={words}
                    onChange={(e) => setWords(e.target.value)}
                    aria-label="Your message"
                    placeholder="Or type here"
                    maxLength={300}
                    autoComplete="off"
                    enterKeyHint="send"
                  />
                  <button type="submit" className="post-send" aria-label="Send on WhatsApp">
                    <WhatsApp />
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      )}
      {hello && !open && (
        <button type="button" className="post-psst" onClick={openBox}>
          Psst, you&apos;ve got mail
        </button>
      )}
      <button
        ref={envelope}
        type="button"
        className="post-env"
        data-open={open}
        onClick={open ? shutBox : openBox}
        aria-expanded={open}
        aria-controls={open ? "post-box" : undefined}
        aria-label={open ? "Close the post box" : fresh ? "Open the post box, 1 new message" : "Open the post box"}
      >
        <Art />
        <Seal className="post-seal" />
        {fresh && (
          <span className="post-dot" aria-hidden>
            1
          </span>
        )}
      </button>
    </div>
  );
}

const never = () => () => {};

// Drawn in the browser only: it needs JavaScript, and remembers things on the visitor's device.
export function PostBox() {
  const ready = useSyncExternalStore(never, () => true, () => false);
  return ready ? <Post /> : null;
}
