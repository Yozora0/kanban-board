import { useEffect, useState } from "react";
import KanbanBoard from "./components/KanbanBoard";
import { DialogProvider } from "./context/DialogContext";

export default function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "dark" : "light",
    );
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <DialogProvider>
      <div style={{ minHeight: "100vh", background: "var(--bg-page)" }}>
        <header
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid var(--border)",
            background: "var(--bg-header)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            Kanban Board
          </h1>
          <button
            onClick={() => setDark((d) => !d)}
            title={dark ? "Passer en mode clair" : "Passer en mode sombre"}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid var(--border)",
              background: "var(--bg-column)",
              cursor: "pointer",
              fontSize: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.4s ease, background 0.3s ease",
              transform: dark ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            {dark ? "🌙" : "☀️"}
          </button>
        </header>
        <main>
          <KanbanBoard />
        </main>
      </div>
    </DialogProvider>
  );
}
