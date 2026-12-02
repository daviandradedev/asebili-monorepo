export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="auth-shell page-shell"
      style={{ alignItems: "center", justifyContent: "center", minHeight: "65dvh" }}
    >
      <p className="muted">Carregando...</p>
    </main>
  );
}
