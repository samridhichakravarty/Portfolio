"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CallCalendar } from "@/components/note/CallCalendar";
import { WhatsAppChat } from "@/components/note/WhatsAppChat";
import { Envelope } from "@/components/scenes/Envelope";
import { fold } from "@/components/scenes/fold";
import { Calendar, Check, Mail, WhatsApp } from "@/components/ui/Icons";
import { useDeferredPoster } from "@/components/useDeferredPoster";
import { useSegmentVideo } from "@/components/useSegmentVideo";
import { Defs } from "@/components/world/art";
import { moving } from "@/lib/motion";
import {
  ACTIONS,
  AUDIENCE,
  HAVE,
  LIMITS,
  NO_CHOICES,
  SITE_NOW,
  featureOptions,
  plainNote,
  summary,
  validEmail,
  written,
  type Choices,
} from "@/lib/note";
import { openEmail, openWhatsApp } from "@/lib/send";
import { SERVICES, type ServiceSlug } from "@/lib/services";
import { SITE } from "@/lib/site";
import { TERM_LINES, TIMINGS } from "@/lib/terms";

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

const PROBLEMS = {
  name: "Add your name, so I know who I'm answering.",
  email: "Check your email address, something looks off.",
  empty: "Tap at least one choice or write a line, so I know what you need.",
};
type Problem = keyof typeof PROBLEMS;

const WAYS = [
  { id: "mail", label: "Mail", Icon: Mail },
  { id: "whatsapp", label: "WhatsApp", Icon: WhatsApp },
  { id: "call", label: "Book a call", Icon: Calendar },
] as const;
type Way = (typeof WAYS)[number]["id"];

type Option = { id: string; label: string };

function Chips({ title, hint, options, on, pick }: { title: string; hint?: string; options: readonly Option[]; on: (id: string) => boolean; pick: (id: string) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 font-display text-2xl font-bold">
        {title} {hint && <span className="font-sans text-sm font-normal text-dim">{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" className="chip" aria-pressed={on(o.id)} onClick={() => pick(o.id)}>
            {on(o.id) && <Check />}
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const asOptions = (list: readonly string[]) => list.map((x) => ({ id: x, label: x }));

type Props = { preselect?: ServiceSlug; canSend?: boolean };

export function QuoteBuilder({ preselect, canSend = false }: Props) {
  const [choices, setChoices] = useState<Choices>({ ...NO_CHOICES, services: preselect ? [preselect] : [] });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // null while the words are still written by the taps; once the visitor types, their words are kept
  const [message, setMessage] = useState<string | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  const [trap, setTrap] = useState("");
  const [way, setWay] = useState<Way>("mail");
  const [calendar, setCalendar] = useState(false);
  const [opened, setOpened] = useState(false);
  const [problem, setProblem] = useState<Problem | "">("");
  const [status, setStatus] = useState<"writing" | "sending" | "sent" | "failed">("writing");
  const [copy, setCopy] = useState(false);
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const envelope = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLTextAreaElement>(null);

  // the server turns away notes sent the instant a page opens, which only robots manage
  useEffect(() => {
    started.current = Date.now();
  }, []);
  const id = useId();

  // each tap works from the latest choices, so quick taps are never lost
  const change = (update: (now: Choices) => Partial<Choices>) => {
    setChoices((now) => ({ ...now, ...update(now) }));
    setProblem("");
  };
  const single = (key: "audience" | "siteNow" | "timing") => (value: string) => change((now) => ({ [key]: now[key] === value ? "" : value }));
  const many = (key: "features" | "actions") => (value: string) => change((now) => ({ [key]: toggle(now[key], value) }));
  const have = (value: string) =>
    change((now) => ({ have: value === "nothing" ? (now.have.includes(value) ? [] : [value]) : toggle(now.have, value).filter((x) => x !== "nothing") }));

  const options = featureOptions(choices);
  const auto = written(choices);
  const body = message ?? auto;
  const note = plainNote(choices, name, body);
  const chosen = choices.services.length > 0;
  const ready = chosen && choices.timing !== "";
  const subject = chosen ? `Project note: ${summary(choices)}` : "Project enquiry";
  const sent = status === "sent";

  const { ref: video, play } = useSegmentVideo({ start: 0, end: 2, loop: true });
  useDeferredPoster(video, "/media/character.webp");
  const cheered = useRef(false);
  useEffect(() => {
    if ((ready || sent) && !cheered.current) play({ start: 5.6, end: 7.9 });
    if (!ready && !sent && cheered.current) play({ start: 0, end: 2, loop: true });
    cheered.current = ready || sent;
  }, [ready, sent, play]);

  // a lemon flash shows where a tap has just rewritten the message
  useEffect(() => {
    if (auto && message === null && moving()) paper.current?.animate([{ backgroundColor: "#fff3b4" }, { backgroundColor: "transparent" }], 1100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);

  // after Send, the note folds itself up and flies off
  useGSAP(
    () => {
      const el = envelope.current?.querySelector<HTMLElement>(".mailer");
      if (!sent || !el) return;
      // the Send button was below the envelope, so bring the envelope into view
      const box = envelope.current!.getBoundingClientRect();
      if (box.top < 0 || box.bottom > innerHeight) envelope.current!.scrollIntoView({ block: "center", behavior: moving() ? "smooth" : "auto" });
      if (!moving()) return;
      const flight = fold(el, { fly: true }).delay(0.4);
      gsap.from(envelope.current!.querySelector("p"), { autoAlpha: 0, scale: 0.6, duration: 0.5, ease: "back.out(2)", delay: flight.duration() });
    },
    { dependencies: [sent] },
  );

  const choose = (to: Way) => {
    setWay(to);
    // Cal.com is only contacted once someone asks for the calendar
    if (to === "call") setCalendar(true);
  };

  // left and right arrows move along the three buttons
  const turn = (e: KeyboardEvent) => {
    const at = WAYS.findIndex((w) => w.id === way);
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: WAYS.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = WAYS[(next + WAYS.length) % WAYS.length].id;
    choose(to);
    document.getElementById(`${id}-way-${to}`)?.focus();
  };

  const check = (): Problem | "" => {
    if (!name.trim()) return "name";
    if (!validEmail(email.trim())) return "email";
    return body.trim() ? "" : "empty";
  };

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSend) return openEmail(subject, note);
    if (status === "sending") return;
    const wrong = check();
    setProblem(wrong);
    if (wrong) return form.current?.querySelector<HTMLElement>(`[name="${wrong === "empty" ? "message" : wrong}"]`)?.focus();

    setStatus("sending");
    try {
      const response = await fetch("/api/note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...choices, name, email, message: body, fax_only: trap, elapsed: Date.now() - started.current }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; copy?: boolean };
      setCopy(!!result.copy);
      setStatus(response.ok && result.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const whatsApp = () => {
    openWhatsApp((chat ?? note).trim() || note);
    setOpened(true);
  };

  const again = () => {
    setChoices({ ...NO_CHOICES, services: preselect ? [preselect] : [] });
    setMessage(null);
    setChat(null);
    setOpened(false);
    setProblem("");
    setStatus("writing");
  };

  const panel = (to: Way) => ({ role: "tabpanel", id: `${id}-panel-${to}`, "aria-labelledby": `${id}-way-${to}`, hidden: way !== to });

  return (
    <form ref={form} className="note-grid" onSubmit={send} noValidate>
      <Defs />
      <div className="note-ask card space-y-8 p-6 md:p-9">
        <Chips
          title="What do you need?"
          options={SERVICES.map((s) => ({ id: s.slug, label: s.name }))}
          on={(v) => choices.services.includes(v as ServiceSlug)}
          pick={(v) => {
            change((now) => ({ services: toggle(now.services, v as ServiceSlug) }));
            if (!ready) play({ start: 2, end: 3.2, then: { start: 0, end: 2, loop: true } });
          }}
        />

        {/* the rest unfolds once there is something to ask about */}
        <div className={`unfold ${chosen ? "is-open" : ""}`} inert={!chosen}>
          <div>
            <div className="space-y-8">
              {options.length > 0 && (
                <Chips title="What should it include?" hint="Pick any" options={asOptions(options)} on={(v) => choices.features.includes(v)} pick={many("features")} />
              )}
              <Chips title="Who is it for?" options={AUDIENCE} on={(v) => choices.audience === v} pick={single("audience")} />
              <Chips title="What should people do there?" hint="Pick any" options={ACTIONS} on={(v) => choices.actions.includes(v)} pick={many("actions")} />
              <Chips title="Do you have a website?" options={SITE_NOW} on={(v) => choices.siteNow === v} pick={single("siteNow")} />
              <Chips title="What do you have already?" hint="Pick any" options={HAVE} on={(v) => choices.have.includes(v)} pick={have} />
            </div>
          </div>
        </div>

        <Chips title="When do you need it?" options={asOptions(TIMINGS)} on={(v) => choices.timing === v} pick={single("timing")} />
      </div>

      <aside className="note-view" data-tab={way}>
        <div className="rim overflow-clip rounded-[30px]">
          <div className="note-host">
            <video
              ref={video}
              className="h-full w-full object-cover object-[50%_30%]"
              src="/media/character.mp4"
              muted
              playsInline
              preload="none"
              aria-label="A 3D character of Samridhi waving and adjusting pink glasses"
            />
            <p className="absolute bottom-3 left-3 rounded-full bg-yellow px-3.5 py-1 font-display text-sm shadow-[0_4px_0_#dcab1c]">
              {sent ? "Yay, off it goes!" : ready ? "Ooh, I like this one!" : chosen ? "Good choice. When do you need it?" : "Pick what you need"}
            </p>
          </div>

          <div className="p-4 md:p-5">
            <h3 className="sr-only">Your note to me</h3>
            <div className="sendby" role="tablist" aria-label="How would you like to reach me?" onKeyDown={turn}>
              {WAYS.map(({ id: to, label, Icon }) => (
                <button
                  key={to}
                  type="button"
                  role="tab"
                  id={`${id}-way-${to}`}
                  aria-controls={`${id}-panel-${to}`}
                  aria-selected={way === to}
                  tabIndex={way === to ? 0 : -1}
                  className={`sendby-tab sendby-${to}`}
                  onClick={() => choose(to)}
                >
                  <Icon /> {label}
                </button>
              ))}
            </div>

            <div {...panel("mail")}>
              {sent ? (
                <>
                  <div ref={envelope} className="note-flown">
                    <p aria-hidden>Off it went!</p>
                    <Envelope />
                  </div>
                  <div className="note-done" role="status">
                    <h3 className="text-2xl">Sent! It&apos;s in my inbox.</h3>
                    <p className="mt-2 text-muted" data-clarity-mask="true">
                      {copy ? `A copy is on its way to ${email.trim()}. ` : ""}I&apos;ll reply by email.
                    </p>
                    <button type="button" className="btn btn-line mt-4" onClick={again}>
                      Write another note
                    </button>
                  </div>
                </>
              ) : (
                // what the visitor types is shown here, so visit recordings must not see it
                <div className="compose" data-clarity-mask="true">
                  <p className="compose-row">
                    <span className="compose-label">To</span>
                    <span className="compose-to">
                      <Image src="/media/face.webp" alt="" width={26} height={26} />
                      {SITE.short}
                    </span>
                  </p>
                  <div className="compose-row">
                    <span className="compose-label">From</span>
                    <div className="compose-from">
                      <input
                        name="name"
                        aria-label="Your name"
                        placeholder="Your name"
                        value={name}
                        maxLength={LIMITS.name}
                        autoComplete="name"
                        onChange={(e) => (setName(e.target.value), setProblem(""))}
                        aria-invalid={problem === "name"}
                        aria-describedby={problem === "name" ? `${id}-problem` : undefined}
                      />
                      {canSend && (
                        <input
                          name="email"
                          type="email"
                          inputMode="email"
                          aria-label="Your email"
                          placeholder="Your email"
                          value={email}
                          maxLength={LIMITS.email}
                          autoComplete="email"
                          onChange={(e) => (setEmail(e.target.value), setProblem(""))}
                          aria-invalid={problem === "email"}
                          aria-describedby={problem === "email" ? `${id}-problem` : undefined}
                        />
                      )}
                    </div>
                  </div>
                  <p className="compose-row">
                    <span className="compose-label">Subject</span>
                    <span className="font-bold">{summary(choices)}</span>
                  </p>
                  <div className="compose-body">
                    <p className="dear">Dear Samridhi,</p>
                    <textarea
                      ref={paper}
                      name="message"
                      aria-label="Your message"
                      aria-invalid={problem === "empty"}
                      aria-describedby={problem === "empty" ? `${id}-problem` : undefined}
                      rows={5}
                      placeholder="Tap a few choices and this writes itself. Or just type here."
                      value={body}
                      maxLength={LIMITS.message}
                      onChange={(e) => (setMessage(e.target.value), setProblem(""))}
                      // emptied and left: the taps write it again
                      onBlur={() => message !== null && !message.trim() && setMessage(null)}
                    />
                    <p className="note-sign">{name.trim() || "your name"}</p>
                  </div>
                  {/* people never see this one; form-filling robots do */}
                  <label className="send-trap" aria-hidden>
                    Leave this empty
                    <input name="fax_only" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
                  </label>

                  <div className="compose-foot">
                    {problem && (
                      <p id={`${id}-problem`} role="alert" className="note-problem">
                        {PROBLEMS[problem]}
                      </p>
                    )}
                    {status === "failed" && (
                      <div role="alert" className="note-problem">
                        <p>That didn&apos;t go through. Your note is safe, so send it from your own email or WhatsApp instead.</p>
                        <button type="button" className="btn btn-line mt-3" onClick={() => openEmail(subject, note)}>
                          <Mail /> Open my email app
                        </button>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                      <button type="submit" className="btn btn-pink" disabled={status === "sending"} data-burst>
                        <Mail /> {status === "sending" ? "Sending…" : canSend ? "Send" : "Open in my email app"}
                      </button>
                      {message !== null && auto && message !== auto && (
                        <button type="button" className="act !text-sm" onClick={() => setMessage(null)}>
                          Write it from my taps
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div {...panel("whatsapp")}>
              <WhatsAppChat value={chat ?? note} opened={opened} onChange={setChat} onSend={whatsApp} onBlur={() => chat !== null && !chat.trim() && setChat(null)} />
            </div>

            <div {...panel("call")}>
              <CallCalendar load={calendar} />
            </div>
          </div>
        </div>
      </aside>

      <div className="note-more card p-6 md:p-7">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-3">
          {TERM_LINES.map((t) => (
            <li key={t.label}>
              <span className="block font-bold">{t.label}</span>
              <span className="text-muted">{t.value}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs text-dim">
          {canSend ? "Nothing leaves this page until you press send, and the site keeps no copy." : "Nothing you type is saved. It stays in your browser until you send it."}{" "}
          <Link href="/privacy" className="underline">
            Privacy
          </Link>
          {SITE.callHours ? `. Calls: ${SITE.callHours}.` : ""}
        </p>
      </div>
    </form>
  );
}
