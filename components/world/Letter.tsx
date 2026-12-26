"use client";

import { useState } from "react";
import { Mail, WhatsApp } from "@/components/ui/Icons";
import { openEmail, openWhatsApp } from "@/lib/send";

const START = "I'd like to talk about a project.";

// The visitor writes here; it opens in their own WhatsApp or email app, already filled in.
export function Letter() {
  const [text, setText] = useState(START);
  const message = `Hi Samridhi, ${text.trim() || START}`;
  return (
    <div className="letter">
      <p className="dear">Dear Samridhi,</p>
      <textarea data-clarity-mask="true" aria-label="Your message" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      <div className="letter-send">
        <button type="button" onClick={() => openWhatsApp(message)} className="toy toy-pink toy-small" data-burst>
          <WhatsApp /> Send on WhatsApp
        </button>
        <button type="button" onClick={() => openEmail("Project enquiry", message)} className="toy toy-lemon toy-small" data-burst>
          <Mail /> Send by email
        </button>
      </div>
    </div>
  );
}
