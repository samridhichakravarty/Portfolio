"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BookCall } from "@/components/BookCall";
import { CallButton } from "@/components/ui/CallButton";
import { Check, Copy, Mail, Mark, WhatsApp } from "@/components/ui/Icons";
import { openEmail, openWhatsApp } from "@/lib/send";
import { SERVICES, type ServiceSlug } from "@/lib/services";
import { SITE } from "@/lib/site";
import { TERM_LINES, TIMINGS } from "@/lib/terms";
import { useDeferredPoster } from "@/components/useDeferredPoster";
import { useSegmentVideo } from "@/components/useSegmentVideo";

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export function QuoteBuilder({ preselect }: { preselect?: ServiceSlug }) {
  const [services, setServices] = useState<ServiceSlug[]>(preselect ? [preselect] : []);
  const [features, setFeatures] = useState<string[]>([]);
  const [timing, setTiming] = useState("");
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [copied, setCopied] = useState(false);
  const id = useId();

  const chosen = useMemo(() => SERVICES.filter((s) => services.includes(s.slug)), [services]);
  const options = chosen.flatMap((s) => s.features);
  const picked = features.filter((f) => options.includes(f));
  const ready = chosen.length > 0 && timing !== "";

  const { ref: video, play } = useSegmentVideo({ start: 0, end: 2, loop: true });
  useDeferredPoster(video, "/media/character.webp");
  const wasReady = useRef(false);
  useEffect(() => {
    if (ready && !wasReady.current) play({ start: 5.6, end: 7.9 });
    if (!ready && wasReady.current) play({ start: 0, end: 2, loop: true });
    wasReady.current = ready;
  }, [ready, play]);

  const brief = [
    chosen.length ? "Hi Samridhi, I'd like a quote." : "Hi Samridhi, I'd like to talk about a project.",
    "",
    chosen.length ? `Services: ${chosen.map((s) => s.name).join(", ")}` : "",
    picked.length ? `Needs: ${picked.join(", ")}` : "",
    timing ? `Timing: ${timing}` : "",
    about.trim() ? `About the project: ${about.trim()}` : "",
    name.trim() ? `Name: ${name.trim()}` : "",
  ]
    .filter((line, i) => line || i === 1)
    .join("\n")
    .trim();

  const subject = chosen.length ? `Quote request: ${chosen.map((s) => s.name).join(" + ")}` : "Project enquiry";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${brief}\n\nTo: ${SITE.email}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const rows = [
    { label: "Service", value: chosen.map((s) => s.name).join(" + ") },
    { label: "Needs", value: picked.join(", ") },
    { label: "Timing", value: timing },
  ].filter((r) => r.value);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
      <form className="card space-y-8 p-6 md:p-9" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend className="mb-3 font-display text-2xl font-bold">What do you need?</legend>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <button
                key={s.slug}
                type="button"
                className="chip"
                aria-pressed={services.includes(s.slug)}
                onClick={() => {
                  setServices((v) => toggle(v, s.slug));
                  if (!ready) play({ start: 2, end: 3.2, then: { start: 0, end: 2, loop: true } });
                }}
              >
                {services.includes(s.slug) && <Check />}
                {s.name}
              </button>
            ))}
          </div>
        </fieldset>

        {options.length > 0 && (
          <fieldset>
            <legend className="mb-3 font-display text-2xl font-bold">
              What should it include? <span className="font-sans text-sm font-normal text-dim">Optional</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {options.map((f) => (
                <button key={f} type="button" className="chip" aria-pressed={picked.includes(f)} onClick={() => setFeatures((v) => toggle(v, f))}>
                  {f}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset>
          <legend className="mb-3 font-display text-2xl font-bold">When do you need it?</legend>
          <div className="flex flex-wrap gap-2">
            {TIMINGS.map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={timing === t} onClick={() => setTiming(timing === t ? "" : t)}>
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4">
          <label className="block" htmlFor={`${id}-about`}>
            <span className="mb-2 block font-medium">The project in a sentence or two</span>
            <textarea
              data-clarity-mask="true"
              id={`${id}-about`}
              rows={3}
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="field"
              placeholder="A website for my clinic with online booking"
            />
          </label>
          <label className="block" htmlFor={`${id}-name`}>
            <span className="mb-2 block font-medium">Your name</span>
            <input
              data-clarity-mask="true"
              id={`${id}-name`}
              value={name}
              autoComplete="name"
              onChange={(e) => setName(e.target.value)}
              className="field"
            />
          </label>
        </div>
      </form>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="rim overflow-clip rounded-[30px]">
          <div className="relative aspect-[16/10] overflow-clip rounded-t-[20px]">
            <video
              ref={video}
              className="h-full w-full object-cover"
              src="/media/character.mp4"
              muted
              playsInline
              preload="none"
              aria-label="A 3D character of Samridhi waving and adjusting pink glasses"
            />
            <p className="absolute bottom-3 left-3 rounded-full bg-yellow px-3.5 py-1 font-display text-sm shadow-[0_4px_0_#dcab1c]">
              {ready ? "Ooh, I like this one!" : chosen.length ? "Good choice. When do you need it?" : "Pick what you need"}
            </p>
          </div>

          <div className="p-6 md:p-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl">Your note to me</h3>
              <Mark className="h-5 w-10" />
            </div>

            <dl className="mt-4 min-h-24 space-y-2.5">
              <AnimatePresence initial={false}>
                {rows.map((r) => (
                  <motion.div
                    key={r.label}
                    layout
                    initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: -24 }}
                    className="grid grid-cols-[5.5rem_1fr] gap-3 border-b-2 border-dashed border-ink/20 pb-2.5"
                  >
                    <dt className="text-sm font-bold">{r.label}</dt>
                    <dd className="text-[0.95rem]">{r.value}</dd>
                  </motion.div>
                ))}
              </AnimatePresence>
              {!rows.length && <p className="text-sm text-dim">Your choices appear here as you go.</p>}
            </dl>

            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {TERM_LINES.map((t) => (
                <li key={t.label}>
                  <span className="block font-bold">{t.label}</span>
                  <span className="text-muted">{t.value}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <BookCall className="btn btn-pink sm:col-span-2" />
              <CallButton />
              <button type="button" onClick={() => openWhatsApp(brief)} className="btn btn-line" data-burst>
                <WhatsApp /> WhatsApp
              </button>
              <button type="button" onClick={() => openEmail(subject, brief)} className="btn btn-line" data-burst>
                <Mail /> Email
              </button>
              <button type="button" onClick={copy} className="btn btn-line">
                {copied ? <Check /> : <Copy />} <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <p className="mt-4 text-xs text-dim">
              Nothing you type is saved. It stays in your browser until you send it.
              {SITE.callHours ? ` Calls: ${SITE.callHours}.` : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
