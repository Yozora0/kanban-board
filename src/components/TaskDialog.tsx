import { useEffect, useState } from "react";
import type { Priority } from "../utils/initialData";
import Portal from "./Portal";

interface TaskDialogProps {
  mode: "add" | "edit";
  initialTitle?: string;
  initialDescription?: string;
  initialPriority?: Priority;
  onConfirm: (title: string, priority: Priority, description?: string) => void;
  onCancel: () => void;
}

export default function TaskDialog({
  mode,
  initialTitle = "",
  initialDescription = "",
  initialPriority = "medium",
  onConfirm,
  onCancel,
}: TaskDialogProps) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDesc] = useState(initialDescription);
  const [priority, setPriority] = useState<Priority>(initialPriority);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    setTitle(initialTitle);
    setDesc(initialDescription);
    setPriority(initialPriority);
  }, [initialTitle, initialDescription, initialPriority]);

  function handleClose() {
    setClosing(true);
    setTimeout(onCancel, 170);
  }

  function handleConfirm() {
    if (!title.trim()) return;
    onConfirm(title.trim(), priority, description.trim() || undefined);
  }

  const inputStyle: React.CSSProperties = {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid var(--border)",
    background: "var(--bg-column)",
    color: "var(--text-primary)",
    fontSize: "13px",
    width: "100%",
    outline: "none",
  };

  return (
    <Portal>
      <div
        className={`dialog-backdrop${closing ? " closing" : ""}`}
        onClick={handleClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 50,
          background: "rgba(0,0,0,0.4)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className={`dialog-panel${closing ? " closing" : ""}`}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "24px",
            width: "360px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "16px",
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            {mode === "add" ? "Nouvelle tâche" : "Modifier la tâche"}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                fontWeight: 500,
              }}
            >
              Titre
            </label>
            <input
              autoFocus
              placeholder="Titre de la tâche"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleConfirm();
                if (e.key === "Escape") handleClose();
              }}
              style={inputStyle}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                fontWeight: 500,
              }}
            >
              Description{" "}
              <span style={{ fontWeight: 400, opacity: 0.6 }}>
                (optionnelle)
              </span>
            </label>
            <textarea
              placeholder="Ajoute une description..."
              value={description}
              onChange={(e) => setDesc(e.target.value)}
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                fontWeight: 500,
              }}
            >
              Priorité
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              style={inputStyle}
            >
              <option value="high">Haute</option>
              <option value="medium">Normale</option>
              <option value="low">Basse</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
            <button
              onClick={handleClose}
              style={{
                flex: 1,
                padding: "9px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: "none",
                color: "var(--text-primary)",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              Annuler
            </button>
            <button
              onClick={handleConfirm}
              disabled={!title.trim()}
              style={{
                flex: 1,
                padding: "9px",
                borderRadius: "8px",
                border: "none",
                background: title.trim() ? "var(--accent)" : "var(--border)",
                color: title.trim() ? "#fff" : "var(--text-secondary)",
                cursor: title.trim() ? "pointer" : "not-allowed",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              {mode === "add" ? "Ajouter" : "Sauvegarder"}
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
}
