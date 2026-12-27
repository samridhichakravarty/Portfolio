import Image from "next/image";
import type { KeyboardEvent } from "react";
import { WhatsApp } from "@/components/ui/Icons";
import { LIMITS } from "@/lib/note";

type Props = { value: string; opened: boolean; onChange: (text: string) => void; onSend: () => void; onBlur: () => void };

// Write here, press send, and WhatsApp opens with the words in place. A website can't send from
// someone else's number, so the last press is theirs, inside WhatsApp.
export function WhatsAppChat({ value, opened, onChange, onSend, onBlur }: Props) {
  // on a keyboard Enter sends, as in any chat; on a phone it starts a new line
  const enter = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || matchMedia("(pointer: coarse)").matches) return;
    e.preventDefault();
    onSend();
  };

  return (
    // what the visitor types is shown here, so visit recordings must not see it
    <div className="wa" data-clarity-mask="true">
      <div className="wa-head">
        <Image src="/media/face.webp" alt="" width={44} height={44} className="wa-face" />
        <p>
          <strong>Samridhi</strong>
          <span>Replies on WhatsApp</span>
        </p>
      </div>
      <div className="wa-log" aria-live="polite">
        <p className="wa-them">Hi! Write to me here, then press send.</p>
        {opened && <p className="wa-them">WhatsApp should be open now. Press send there and it reaches me.</p>}
      </div>
      <div className="wa-write">
        <textarea
          name="chat"
          aria-label="Your WhatsApp message"
          rows={5}
          value={value}
          maxLength={LIMITS.message}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={enter}
          onBlur={onBlur}
        />
        <button type="button" className="wa-send" aria-label="Send on WhatsApp" onClick={onSend} data-burst>
          <WhatsApp />
        </button>
      </div>
    </div>
  );
}
