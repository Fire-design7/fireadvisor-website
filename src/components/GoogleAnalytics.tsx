"use client";

import { useEffect } from "react";
import Script from "next/script";
import { CONSENT_EVENT, CONSENT_STORAGE_KEY, type ConsentValue } from "./CookieConsent";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

type Gtag = (...args: unknown[]) => void;

function consentState(value: ConsentValue) {
  const v = value === "granted" ? "granted" : "denied";
  return {
    analytics_storage: v,
    ad_storage: v,
    ad_user_data: v,
    ad_personalization: v,
  };
}

// Google tag with Consent Mode v2 (advanced). The tag loads for every visitor,
// but everything starts as "denied": until the visitor clicks "Приемам" no
// cookies are set and Google only receives cookieless pings, which it uses to
// model conversions in aggregate. Clicking "Приемам" switches the consent to
// "granted"; "Само необходими" keeps it denied. The choice is read from
// localStorage before the first `config`, so returning visitors are measured
// with their stored choice from the first hit.
export function GoogleAnalytics() {
  useEffect(() => {
    function onChange(e: Event) {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag !== "function") return;
      gtag("consent", "update", consentState((e as CustomEvent<ConsentValue>).detail));
    }
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!GA_ID) return null;

  const denied = JSON.stringify(consentState("denied"));
  const granted = JSON.stringify(consentState("granted"));

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', ${denied});
          gtag('set', 'ads_data_redaction', true);
          var stored = null;
          try { stored = window.localStorage.getItem('${CONSENT_STORAGE_KEY}'); } catch (e) {}
          if (stored === 'granted') gtag('consent', 'update', ${granted});
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
