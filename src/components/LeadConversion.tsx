"use client";

import { useEffect } from "react";
import { consumeInquirySent } from "@/lib/attribution";

type Gtag = (...args: unknown[]) => void;

// Rendered on the thank-you page. Sends one `generate_lead` event, only when
// the form has just been accepted by the server (flag set by QuoteForm after a
// 2xx response). The flag is cleared before sending, so a reload, a back
// navigation or a direct visit to the page doesn't count a second lead.
//
// gtag is defined by an afterInteractive script (Consent Mode v2: without
// consent the event is a cookieless ping), so it may not exist yet when this
// effect runs — wait briefly for it instead of dropping the event.
export function LeadConversion() {
  useEffect(() => {
    const lead = consumeInquirySent();
    if (!lead) return;

    let attempts = 0;
    const timer = window.setInterval(() => {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag === "function") {
        window.clearInterval(timer);
        // No personal data: the form's name, email, phone and message never
        // leave the inquiry API; GA4 only learns that a lead happened.
        gtag("event", "generate_lead", {
          contact_method: "form",
          form_name: "quote_form",
          service: lead.service || undefined,
          page_location: window.location.origin + window.location.pathname,
        });
      } else if (++attempts >= 40) {
        window.clearInterval(timer);
      }
    }, 250);
    // No cleanup on purpose: the flag is already consumed, so a dev-mode
    // StrictMode remount must not cancel the only attempt to send the event.
    // The interval stops itself after ~10 s at most.
  }, []);

  return null;
}
