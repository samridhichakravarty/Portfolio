"use client";

import { useId, useRef, useState } from "react";
import { Calendar, Close } from "@/components/ui/Icons";
import { SITE } from "@/lib/site";

/*
  "Book a time" opens the Cal.com calendar in a window on the page.
  Cal.com is only contacted once someone presses the button.
*/
export function BookCall({ className = "btn btn-pink", label = "Book a free call" }: { className?: string; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const [ready, setReady] = useState(false);
  const title = useId();

  const open = () => {
    setOpened(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className={className} onClick={open} aria-haspopup="dialog" data-burst>
        <Calendar /> {label}
      </button>
      <dialog ref={dialog} className="booking" aria-labelledby={title} data-lenis-prevent onClick={(e) => e.target === dialog.current && close()}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 bg-yellow px-5 py-3">
          <p id={title} className="font-display text-xl">
            Pick a time that suits you
          </p>
          <div className="flex items-center gap-6">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="act !text-base">
              Open in a new tab
            </a>
            <button type="button" className="act !text-base" onClick={close}>
              <Close /> Close
            </button>
          </div>
        </div>
        {opened && (
          // Cal.com can take a while, so say so instead of showing an empty window
          <div className="relative flex-1 bg-white">
            {!ready && (
              <p role="status" className="booking-wait">
                Loading the calendar. If it is slow, use “Open in a new tab” above.
              </p>
            )}
            <iframe src={SITE.bookingUrl} title="Choose a time for a free call on Cal.com" onLoad={() => setReady(true)} className="relative h-full w-full border-0" />
          </div>
        )}
      </dialog>
    </>
  );
}
