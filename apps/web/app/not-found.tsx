"use client";

import Link from "next/link";
import { AppHeader } from "../components/app-header";
import { useLanguage } from "../lib/contexts/language-context";

export default function NotFound() {
  const { language } = useLanguage();
  const pt = language === "pt";

  return (
    <main className="auth-shell page-shell" id="main-content">
      <AppHeader />
      <div className="page-frame">
        <section className="auth-panel" style={{ maxWidth: "34rem", marginInline: "auto", textAlign: "center" }}>
          <div className="auth-panel-header">
            <p className="eyebrow">404</p>
            <h1>{pt ? "Página não encontrada" : "Page not found"}</h1>
            <p className="muted">
              {pt
                ? "O endereço que você abriu não existe ou foi movido. Volte para o início do Asebili."
                : "The address you opened does not exist or has moved. Return to the Asebili home page."}
            </p>
          </div>
          <Link href="/" className="primary-action">
            {pt ? "Voltar ao início" : "Back to home"}
          </Link>
        </section>
      </div>
    </main>
  );
}
