import React, { useEffect, useRef, useState } from "react";
import { INVITATION } from "./invitation";
import { PREFIXES, buildDisplayName, buildGreeting, buildLink, buildMessage, type PrefixId } from "./guest";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Older browsers and non-HTTPS pages
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("Copy failed");
  }
}

const field =
  "w-full bg-white border border-gold/35 rounded-xl px-4 py-3 text-lg text-ink focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold";
const copyButton =
  "flex-1 rounded-xl border border-gold/50 bg-white px-4 py-3 text-lg text-gold-deep transition-colors enabled:hover:bg-gold-pale/50 disabled:opacity-45 disabled:cursor-not-allowed";

export default function Admin() {
  const [prefix, setPrefix] = useState<PrefixId>("obata");
  const [guestName, setGuestName] = useState("");
  const [link, setLink] = useState("");
  const [toast, setToast] = useState<{ text: string; failed?: boolean } | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const displayName = buildDisplayName(prefix, guestName);
  const message = link ? buildMessage(displayName, link) : "";

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName) setLink(buildLink(window.location.origin, prefix, guestName));
  };

  const handleCopy = async (text: string, success: string) => {
    let next: { text: string; failed?: boolean } = { text: success };
    try {
      await copyText(text);
    } catch {
      next = { text: "Could not copy. Please try again.", failed: true };
    }
    setToast(next);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };

  return (
    // The page body never scrolls, so this container has to
    <div className="h-[100dvh] overflow-y-auto bg-paper text-ink px-4 py-8 md:py-14">
      <main className="mx-auto max-w-xl space-y-6">
        <header className="text-center">
          <h1 className="text-3xl md:text-4xl text-gold-deep">Invitation Link Generator</h1>
          <p className="mt-2 text-lg text-ink/70">
            {INVITATION.couple.groom} සහ {INVITATION.couple.bride}
          </p>
        </header>

        <form onSubmit={handleGenerate} className="paper-card space-y-5 rounded-2xl border border-gold/30 p-5 md:p-7">
          <div className="space-y-2">
            <label htmlFor="prefix" className="text-lg text-gold-deep">Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value as PrefixId);
                setLink("");
              }}
              className={field}
            >
              {PREFIXES.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="guest" className="text-lg text-gold-deep">Guest Name</label>
            <input
              id="guest"
              type="text"
              placeholder="e.g. Sanjaya"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setLink("");
              }}
              className={field}
              autoComplete="off"
              required
            />
          </div>

          {displayName && (
            <p id="greeting" className="rounded-xl bg-gold-pale/40 px-4 py-3 text-lg [overflow-wrap:anywhere]">
              {buildGreeting(displayName)}
            </p>
          )}

          <button type="submit" disabled={!displayName} className="btn-gold w-full rounded-xl py-3.5 text-lg text-ivory disabled:opacity-50">
            Generate Link
          </button>
        </form>

        <section className="paper-card space-y-5 rounded-2xl border border-gold/30 p-5 md:p-7">
          {link ? (
            <>
              <div>
                <h2 className="text-lg text-gold-deep">Generated Link</h2>
                <a id="link" href={link} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all text-base underline decoration-gold/50 underline-offset-4">
                  {link}
                </a>
              </div>
              <div>
                <h2 className="text-lg text-gold-deep">Message Preview</h2>
                <p id="message" className="mt-2 whitespace-pre-wrap rounded-xl border border-gold/20 bg-white p-4 text-lg leading-relaxed [overflow-wrap:anywhere]">
                  {message}
                </p>
              </div>
            </>
          ) : (
            <p className="text-center text-lg text-ink/65">Enter a name, then press "Generate Link".</p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" disabled={!link} onClick={() => handleCopy(link, "Link copied!")} className={copyButton}>
              Copy Link Only
            </button>
            <button type="button" disabled={!link} onClick={() => handleCopy(message, "Message copied!")} className={copyButton}>
              Copy Full Message
            </button>
          </div>
        </section>
      </main>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-4">
        {toast && (
          <span className={`rounded-full px-6 py-3 text-lg text-ivory shadow-lg ${toast.failed ? "bg-red-800" : "bg-cocoa"}`}>{toast.text}</span>
        )}
      </div>
    </div>
  );
}
