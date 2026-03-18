import { useState } from "react";
import type { Priority } from "../utils/initialData";
import TaskDialog from "./TaskDialog";

interface AddTaskFormProps {
  columnId: string;
  onAdd: (
    columnId: string,
    title: string,
    priority: Priority,
    description?: string,
  ) => void;
}

export default function AddTaskForm({ columnId, onAdd }: AddTaskFormProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <TaskDialog
          mode="add"
          onConfirm={(title, priority, description) => {
            onAdd(columnId, title, priority, description);
            setOpen(false);
          }}
          onCancel={() => setOpen(false)}
        />
      )}

      <button
        onClick={() => setOpen(true)}
        style={{
          width: "100%",
          padding: "8px",
          marginTop: "8px",
          background: "none",
          border: "1px dashed var(--border)",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "13px",
          color: "var(--text-secondary)",
          transition: "border-color 0.2s, color 0.2s",
        }}
        onMouseEnter={(e) => {
          (e.target as HTMLButtonElement).style.borderColor = "var(--accent)";
          (e.target as HTMLButtonElement).style.color = "var(--accent)";
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLButtonElement).style.borderColor = "var(--border)";
          (e.target as HTMLButtonElement).style.color = "var(--text-secondary)";
        }}
      >
        + Ajouter une tâche
      </button>
    </>
  );
}
