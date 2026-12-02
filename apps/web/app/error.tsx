"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AppHeader } from "../components/app-header";
import { useLanguage } from "../lib/contexts/language-context";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { language } = useLanguage();
  const pt = language === "pt";

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="auth-shell page-shell" id="main-content">
      <AppHeader />
      <div className="page-frame">
        <section className="auth-panel" style={{ maxWidth: "34rem", marginInline: "auto", textAlign: "center" }}>
          <div className="auth-panel-header">
            <p className="eyebrow">500</p>
            <h1>{pt ? "Algo deu errado" : "Something went wrong"}</h1>
            <p className="muted">
              {pt
                ? "Ocorreu um erro inesperado ao abrir esta tela. Tente novamente ou volte ao início."
                : "An unexpected error occurred while opening this page. Try again or return home."}
            </p>
          </div>
          <div className="explore-modal-actions" style={{ justifyContent: "center" }}>
            <button type="button" onClick={reset} className="primary-action">
              {pt ? "Tentar novamente" : "Try again"}
            </button>
            <Link href="/" className="secondary-action">
              {pt ? "Voltar ao início" : "Back to home"}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
