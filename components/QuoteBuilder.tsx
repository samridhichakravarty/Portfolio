"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { BookCall } from "@/components/BookCall";
import { Envelope } from "@/components/scenes/Envelope";
import { fold } from "@/components/scenes/fold";
import { moving } from "@/components/scenes/useScene";
import { CallButton } from "@/components/ui/CallButton";
import { Check, Copy, Mail, Mark, WhatsApp } from "@/components/ui/Icons";
import { useDeferredPoster } from "@/components/useDeferredPoster";
import { useSegmentVideo } from "@/components/useSegmentVideo";
import { Defs } from "@/components/world/art";
import {
  ACTIONS,
  AUDIENCE,
  HAVE,
  LIMITS,
  NO_CHOICES,
  REPLY_BY,
  SITE_NOW,
  TIME_OF_DAY,
  featureOptions,
  plainNote,
  sentences,
  summary,
  validEmail,
  validPhone,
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
  phone: "Add your number with the country code, like +44 7700 900123.",
  empty: "Tap at least one choice or write a line, so I know what you need.",
};
type Problem = keyof typeof PROBLEMS;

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
  const [phone, setPhone] = useState("");
  const [about, setAbout] = useState("");
  const [trap, setTrap] = useState("");
  const [problem, setProblem] = useState<Problem | "">("");
  const [status, setStatus] = useState<"writing" | "sending" | "sent" | "failed">("writing");
  const [copy, setCopy] = useState(false);
  const [copied, setCopied] = useState(false);
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const envelope = useRef<HTMLDivElement>(null);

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
  const single = (key: "audience" | "siteNow" | "timing" | "timeOfDay") => (value: string) => change((now) => ({ [key]: now[key] === value ? "" : value }));
  const many = (key: "features" | "actions") => (value: string) => change((now) => ({ [key]: toggle(now[key], value) }));
  const have = (value: string) =>
    change((now) => ({ have: value === "nothing" ? (now.have.includes(value) ? [] : [value]) : toggle(now.have, value).filter((x) => x !== "nothing") }));

  const options = featureOptions(choices);
  const lines = sentences(choices);
  const chosen = choices.services.length > 0;
  const ready = chosen && choices.timing !== "";
  const whole = plainNote({ ...choices, name, about });
  const subject = chosen ? `Project note: ${summary(choices)}` : "Project enquiry";
  const byPhone = choices.replyBy !== "email";
  const sent = status === "sent";

  const { ref: video, play } = useSegmentVideo({ start: 0, end: 2, loop: true });
  useDeferredPoster(video, "/media/character.webp");
  const cheered = useRef(false);
  useEffect(() => {
    if ((ready || sent) && !cheered.current) play({ start: 5.6, end: 7.9 });
    if (!ready && !sent && cheered.current) play({ start: 0, end: 2, loop: true });
    cheered.current = ready || sent;
  }, [ready, sent, play]);

  // after Send, the note folds itself up and flies off
  useGSAP(
    () => {
      const el = envelope.current?.querySelector<HTMLElement>(".mailer");
      if (!sent || !el) return;
      // on a phone the preview sits above the Send button, so bring it into view
      const box = envelope.current!.getBoundingClientRect();
      if (box.top < 0 || box.bottom > innerHeight) envelope.current!.scrollIntoView({ block: "center", behavior: moving() ? "smooth" : "auto" });
      if (!moving()) return;
      const flight = fold(el, { fly: true }).delay(0.4);
      gsap.from(envelope.current!.querySelector("p"), { autoAlpha: 0, scale: 0.6, duration: 0.5, ease: "back.out(2)", delay: flight.duration() });
    },
    { dependencies: [sent] },
  );

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(`${whole}\n\nTo: ${SITE.email}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const check = (): Problem | "" => {
    if (!name.trim()) return "name";
    if (!validEmail(email.trim())) return "email";
    if (byPhone && !validPhone(phone.trim())) return "phone";
    return !lines.length && !about.trim() ? "empty" : "";
  };

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSend) return openEmail(subject, whole);
    if (status === "sending") return;
    const wrong = check();
    setProblem(wrong);
    if (wrong) return form.current?.querySelector<HTMLElement>(wrong === "empty" ? ".chip" : `[name="${wrong}"]`)?.focus();

    setStatus("sending");
    try {
      const response = await fetch("/api/note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...choices, name, email, phone, about, fax_only: trap, elapsed: Date.now() - started.current }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; copy?: boolean };
      setCopy(!!result.copy);
      setStatus(response.ok && result.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const again = () => {
    setChoices({ ...NO_CHOICES, services: preselect ? [preselect] : [] });
    setAbout("");
    setProblem("");
    setStatus("writing");
  };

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

      <aside className="note-view">
        <div className="rim overflow-clip rounded-[30px]">
          <div className="relative aspect-[2/1] overflow-clip rounded-t-[20px]">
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

          <div className="p-5 md:p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl">Your note to me</h3>
              <Mark className="h-5 w-10" />
            </div>

            {sent ? (
              <div ref={envelope} className="note-flown">
                <p aria-hidden>Off it went!</p>
                <Envelope />
              </div>
            ) : (
              // what the visitor types is shown here, so visit recordings must not see it
              <div className="note-paper" data-clarity-mask="true">
                <p className="note-head">
                  <span>To: Samridhi</span>
                  <span>{summary(choices)}</span>
                </p>
                <p className="dear">Dear Samridhi,</p>
                <p className="note-body">
                  {lines.map((l) => (
                    <span key={l.key + l.text} className="note-line">
                      {l.text}{" "}
                    </span>
                  ))}
                  {about.trim() && <span className="note-about">{about.trim()}</span>}
                  {!lines.length && !about.trim() && <span className="text-dim">Tap a few choices and your note writes itself here.</span>}
                </p>
                <p className="note-sign">{name.trim() || "your name"}</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <div className="note-you card space-y-6 p-6 md:p-9">
        {sent ? (
          <div className="note-done" role="status">
            <h3 className="text-3xl">Sent! It&apos;s in my inbox.</h3>
            <p className="mt-3 text-muted" data-clarity-mask="true">
              {copy ? `A copy is on its way to ${email.trim()}. ` : ""}I&apos;ll reply {choices.replyBy === "whatsapp" ? "on WhatsApp" : byPhone ? "to arrange a call" : "by email"}.
            </p>
            <button type="button" className="btn btn-line mt-5" onClick={again}>
              Write another note
            </button>
          </div>
        ) : (
          <>
            {canSend && (
              <Chips
                title="How should I reply?"
                options={REPLY_BY}
                on={(v) => choices.replyBy === v}
                pick={(v) => change(() => ({ replyBy: v as Choices["replyBy"] }))}
              />
            )}
            {canSend && byPhone && <Chips title="Best time?" hint="Optional" options={TIME_OF_DAY} on={(v) => choices.timeOfDay === v} pick={single("timeOfDay")} />}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block" htmlFor={`${id}-name`}>
                <span className="mb-2 block font-medium">Your name</span>
                <input
                  data-clarity-mask="true"
                  id={`${id}-name`}
                  name="name"
                  value={name}
                  maxLength={LIMITS.name}
                  autoComplete="name"
                  onChange={(e) => (setName(e.target.value), setProblem(""))}
                  className="field"
                  aria-invalid={problem === "name"}
                  aria-describedby={problem === "name" ? `${id}-problem` : undefined}
                />
              </label>
              {canSend && (
                <label className="block" htmlFor={`${id}-email`}>
                  <span className="mb-2 block font-medium">Your email</span>
                  <input
                    data-clarity-mask="true"
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    inputMode="email"
                    value={email}
                    maxLength={LIMITS.email}
                    autoComplete="email"
                    onChange={(e) => (setEmail(e.target.value), setProblem(""))}
                    className="field"
                    aria-invalid={problem === "email"}
                    aria-describedby={problem === "email" ? `${id}-problem` : undefined}
                  />
                </label>
              )}
              {canSend && byPhone && (
                <label className="block sm:col-span-2" htmlFor={`${id}-phone`}>
                  <span className="mb-2 block font-medium">Your number, with country code</span>
                  <input
                    data-clarity-mask="true"
                    id={`${id}-phone`}
                    name="phone"
                    type="tel"
                    value={phone}
                    maxLength={LIMITS.phone}
                    autoComplete="tel"
                    onChange={(e) => (setPhone(e.target.value), setProblem(""))}
                    className="field"
                    aria-invalid={problem === "phone"}
                    aria-describedby={problem === "phone" ? `${id}-problem` : undefined}
                  />
                </label>
              )}
              <label className="block sm:col-span-2" htmlFor={`${id}-about`}>
                <span className="mb-2 block font-medium">
                  Anything else? <span className="text-sm font-normal text-dim">Optional</span>
                </span>
                <textarea
                  data-clarity-mask="true"
                  id={`${id}-about`}
                  rows={2}
                  value={about}
                  maxLength={LIMITS.about}
                  onChange={(e) => (setAbout(e.target.value), setProblem(""))}
                  className="field"
                />
              </label>
              {/* people never see this one; form-filling robots do */}
              <label className="send-trap" aria-hidden>
                Leave this empty
                <input name="fax_only" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </label>
            </div>

            {problem && (
              <p id={`${id}-problem`} role="alert" className="note-problem">
                {PROBLEMS[problem]}
              </p>
            )}
            {status === "failed" && (
              <div role="alert" className="note-problem">
                <p>That didn&apos;t go through. Your note is safe, so send it from your own email or WhatsApp instead.</p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button type="button" className="btn btn-pink" onClick={() => openEmail(subject, whole)}>
                    <Mail /> Open my email app
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2.5">
              <button type="submit" className="btn btn-pink" disabled={status === "sending"} data-burst>
                <Mail /> {status === "sending" ? "Sending…" : canSend ? "Send my note" : "Send by email"}
              </button>
              <button type="button" onClick={() => openWhatsApp(whole)} className="btn btn-line" data-burst>
                <WhatsApp /> WhatsApp
              </button>
              <button type="button" onClick={copyNote} className="btn btn-line">
                {copied ? <Check /> : <Copy />} <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center gap-2.5 border-t-2 border-dashed border-ink/15 pt-6">
          <p className="mr-1 font-medium">Rather talk?</p>
          <BookCall className="btn btn-line" />
          <CallButton />
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
          {TERM_LINES.map((t) => (
            <li key={t.label}>
              <span className="block font-bold">{t.label}</span>
              <span className="text-muted">{t.value}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-dim">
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
