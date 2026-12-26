"use client";

import { useEffect, useRef, useState } from "react";
import { Seal } from "@/components/scenes/Envelope";
import { Mail, WhatsApp } from "@/components/ui/Icons";
import { LIMITS, validEmail } from "@/lib/note";
import { openEmail, openWhatsApp } from "@/lib/send";

const START = "I'd like to talk about a project.";

// The letter box on the home page. It sends straight to Samridhi's inbox, or opens in the visitor's
// own WhatsApp or email app, already filled in.
export function Letter({ canSend = false }: { canSend?: boolean }) {
  const [text, setText] = useState(START);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<"writing" | "wrong" | "sending" | "sent" | "failed">("writing");
  const started = useRef(0);
  const message = `Hi Samridhi, ${text.trim() || START}`;

  // the server turns away notes sent the instant a page opens, which only robots manage
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSend) return openEmail("Project enquiry", message);
    if (status === "sending") return;
    if (!validEmail(email.trim())) return setStatus("wrong");
    setStatus("sending");
    try {
      const response = await fetch("/api/note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "letter", email, about: text.trim() || START, fax_only: trap, elapsed: Date.now() - started.current }),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="letter" onSubmit={send} noValidate>
      <p className="dear">Dear Samridhi,</p>
      {status === "sent" ? (
        <div className="letter-sent" role="status">
          <Seal className="letter-seal" />
          <p>Sent! It&apos;s on its way to my inbox.</p>
          <button type="button" className="link" onClick={() => (setText(START), setStatus("writing"))}>
            Write another
          </button>
        </div>
      ) : (
        <>
          <textarea data-clarity-mask="true" aria-label="Your message" rows={3} value={text} maxLength={LIMITS.about} onChange={(e) => setText(e.target.value)} />
          {canSend && (
            <label className="letter-from">
              <span>Write back to</span>
              <input
                data-clarity-mask="true"
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                placeholder="your email address"
                value={email}
                maxLength={LIMITS.email}
                onChange={(e) => (setEmail(e.target.value), setStatus("writing"))}
                aria-invalid={status === "wrong"}
              />
              <span className="send-trap" aria-hidden>
                <input name="fax_only" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </span>
            </label>
          )}
          {status === "wrong" && (
            <p role="alert" className="letter-wrong">
              Add your email so I can write back.
            </p>
          )}
          {status === "failed" && (
            <p role="alert" className="letter-wrong">
              That didn&apos;t go through.{" "}
              <button type="button" className="link" onClick={() => openEmail("Project enquiry", message)}>
                Open it in your email app
              </button>
            </p>
          )}
          <div className="letter-send">
            <button type="submit" className="toy toy-pink toy-small" disabled={status === "sending"} data-burst>
              <Mail /> {status === "sending" ? "Sending…" : canSend ? "Send it" : "Send by email"}
            </button>
            <button type="button" onClick={() => openWhatsApp(message)} className="toy toy-lemon toy-small" data-burst>
              <WhatsApp /> Send on WhatsApp
            </button>
          </div>
        </>
      )}
    </form>
  );
}
