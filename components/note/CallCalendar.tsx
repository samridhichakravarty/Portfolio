"use client";

import { useState } from "react";
import { CallButton } from "@/components/ui/CallButton";
import { SITE } from "@/lib/site";

const CALENDAR = `${SITE.bookingUrl}${SITE.bookingUrl.includes("?") ? "&" : "?"}theme=light`;

// The Cal.com calendar, right on the page. Nothing is asked of Cal.com until `load` is true.
export function CallCalendar({ load }: { load: boolean }) {
  const [ready, setReady] = useState(false);

  return (
    <>
      <div className="cal-frame">
        {!ready && (
          <p role="status" className="booking-wait">
            Loading the calendar…
          </p>
        )}
        {load && <iframe src={CALENDAR} title="Choose a time for a free call on Cal.com" onLoad={() => setReady(true)} />}
      </div>
      <div className="cal-foot">
        <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="act !text-base">
          Open in a new tab
        </a>
        <CallButton className="act !text-base" label="Or call me" />
      </div>
    </>
  );
}
