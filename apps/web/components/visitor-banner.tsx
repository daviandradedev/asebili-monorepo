"use client";

import { Info, X } from "lucide-react";
import { useSyncExternalStore } from "react";
import { useLanguage } from "../lib/contexts/language-context";

const DISMISS_KEY = "asebili-visitor-banner";
const DISMISS_EVENT = "asebili-visitor-banner";

function subscribeDismiss(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}

export function VisitorBanner() {
  const { language } = useLanguage();
  const dismissed = useSyncExternalStore(
    subscribeDismiss,
    () => sessionStorage.getItem(DISMISS_KEY) === "1",
    () => false,
  );

  if (dismissed) return null;

  function dismiss() {
    sessionStorage.setItem(DISMISS_KEY, "1");
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }

  const message =
    language === "en"
      ? "Visitor mode: you can try everything now, but changes are cleared if you refresh or close the tab."
      : "Modo visitante: você pode testar tudo agora, mas os dados somem ao atualizar ou fechar a aba.";
  const dismissLabel = language === "en" ? "Dismiss notice" : "Fechar aviso";

  return (
    <div role="status" aria-live="polite" className="visitor-banner">
      <div className="visitor-banner-inner">
        <div className="visitor-banner-copy">
          <Info size={14} className="visitor-banner-icon" aria-hidden="true" />
          <p className="visitor-banner-text">{message}</p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label={dismissLabel}
          className="visitor-banner-dismiss"
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
