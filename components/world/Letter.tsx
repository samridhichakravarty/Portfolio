"use client";

import { useState } from "react";
import { Mail, WhatsApp } from "@/components/ui/Icons";
import { mailLink, waLink } from "@/lib/site";

const START = "I'd like to talk about a project.";

// The visitor writes here; it opens in their own WhatsApp or email app, already filled in.
export function Letter() {
  const [text, setText] = useState(START);
  const message = `Hi Samridhi, ${text.trim() || START}`;
  return (
    <div className="letter">
      <p className="dear">Dear Samridhi,</p>
      <textarea aria-label="Your message" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      <div className="letter-send">
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="toy toy-pink toy-small" data-burst>
          <WhatsApp /> Send on WhatsApp
        </a>
        <a href={mailLink("Project enquiry", message)} className="toy toy-lemon toy-small" data-burst>
          <Mail /> Send by email
        </a>
      </div>
    </div>
  );
}
