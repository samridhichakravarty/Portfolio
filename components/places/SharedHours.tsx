"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

// A working day, in minutes after midnight, used for both sides so the comparison is fair.
const OPEN = 9 * 60;
const CLOSE = 18 * 60;
const DAY = 24 * 60;

// How far a time zone is from UTC right now, so daylight saving is always correct.
function offsetMinutes(zone: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(at);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)!.value);
  const local = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((local - at.getTime()) / 60000);
}

const wrap = (m: number) => ((m % DAY) + DAY) % DAY;

function clock(minutes: number) {
  const m = wrap(minutes);
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  return `${h % 12 || 12}${mm === "00" ? "" : `:${mm}`} ${h < 12 ? "am" : "pm"}`;
}

const timeIn = (zone: string, at: Date) => new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "numeric", minute: "2-digit", hour12: true }).format(at);

// Splits a span that runs past midnight so it can be drawn on one 24 hour bar.
const pieces = (start: number, length: number) => {
  const from = wrap(start);
  return from + length <= DAY ? [[from, from + length]] : [[from, DAY], [0, from + length - DAY]];
};

function Bar({ label, spans, tone }: { label: string; spans: number[][]; tone: string }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-bold">{label}</p>
      <div className="relative h-8 overflow-clip rounded-full bg-surface shadow-[inset_0_3px_0_rgb(40_10_90_/_0.1),0_4px_0_#d8cdf3]">
        {spans.map(([a, b]) => (
          <span key={a} className={`absolute inset-y-0 ${tone}`} style={{ left: `${(a / DAY) * 100}%`, width: `${((b - a) / DAY) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}

export function SharedHours({ zone, place }: { zone: string; place: string }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return <p className="min-h-64 text-muted">Working out the hours we share…</p>;

  const same = offsetMinutes(zone, now) === offsetMinutes(SITE.timeZone, now);
  // The client's working day, written on the India clock.
  const theirStart = OPEN - offsetMinutes(zone, now) + offsetMinutes(SITE.timeZone, now);
  const theirs = pieces(theirStart, CLOSE - OPEN);
  const shared = theirs
    .map(([a, b]) => [Math.max(a, OPEN), Math.min(b, CLOSE)])
    .filter(([a, b]) => b > a);
  const hours = shared.reduce((sum, [a, b]) => sum + (b - a), 0) / 60;
  // The same India day, as the client reads it.
  const mineThere = `${clock(OPEN + offsetMinutes(zone, now) - offsetMinutes(SITE.timeZone, now))} to ${clock(CLOSE + offsetMinutes(zone, now) - offsetMinutes(SITE.timeZone, now))}`;

  return (
    <div>
      <p className="font-display text-2xl font-bold tracking-tight md:text-3xl">
        It&apos;s <span className="hl">{timeIn(SITE.timeZone, now)}</span> in {SITE.base} and <span className="hl-pink">{timeIn(zone, now)}</span> in {place}.
      </p>
      <p className="mt-3 text-muted">
        {same
          ? "We're on the same clock, so any time in your working day suits both of us."
          : `A 9 am to 6 pm day in ${SITE.base} is ${mineThere} in ${place}. ${
              hours > 0
                ? `If you keep 9 to 6 as well, we share about ${hours % 1 ? hours.toFixed(1) : hours} ${hours === 1 ? "hour" : "hours"} a day for calls and quick questions.`
                : "Those hours don't overlap, so we'd plan calls early or late for one of us, and use messages in between."
            }`}
      </p>
      {!same && (
        <div className="mt-6 space-y-4" role="img" aria-label={`Working hours compared on ${SITE.base} time. Shared hours: ${hours}.`}>
          <Bar label={`My day, 9 to 6 in ${SITE.base}`} spans={[[OPEN, CLOSE]]} tone="bg-pink" />
          <Bar label={`Your day, 9 to 6 in ${place}`} spans={theirs} tone="bg-blue" />
          <p className="flex justify-between text-xs text-dim" aria-hidden>
            <span>12 am</span>
            <span>6 am</span>
            <span>12 pm</span>
            <span>6 pm</span>
            <span>12 am</span>
          </p>
          <p className="text-xs text-dim">Both bars are drawn on {SITE.base} time.</p>
        </div>
      )}
    </div>
  );
}
