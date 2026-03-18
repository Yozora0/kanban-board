import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import { useDialog } from "../context/DialogContext";
import type { Priority, Task } from "../utils/initialData";
import TaskDialog from "./TaskDialog";

interface TaskCardProps {
  task: Task;
  onDelete: (taskId: string) => void;
  onEdit: (
    taskId: string,
    title: string,
    priority: Priority,
    description?: string,
  ) => void;
}

const priorityConfig: Record<
  Priority,
  { label: string; color: string; text: string }
> = {
  high: { label: "Haute", color: "#FCEBEB", text: "#A32D2D" },
  medium: { label: "Normale", color: "#FAEEDA", text: "#854F0B" },
  low: { label: "Basse", color: "#EAF3DE", text: "#3B6D11" },
};

export default function TaskCard({ task, onDelete, onEdit }: TaskCardProps) {
  const p = priorityConfig[task.priority];
  const [showEdit, setShowEdit] = useState(false);
  const { confirmDelete } = useDialog();

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
      disabled: showEdit,
    });

  return (
    <>
      {showEdit && (
        <TaskDialog
          mode="edit"
          initialTitle={task.title}
          initialDescription={task.description}
          initialPriority={task.priority}
          onConfirm={(title, priority, description) => {
            onEdit(task.id, title, priority, description);
            setShowEdit(false);
          }}
          onCancel={() => setShowEdit(false)}
        />
      )}

      <div
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "12px",
          marginBottom: "8px",
          cursor: isDragging ? "grabbing" : "grab",
          opacity: isDragging ? 0.35 : 1,
          transform: CSS.Translate.toString(transform),
          transition: "opacity 0.2s",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "8px",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              fontWeight: 500,
              color: "var(--text-primary)",
            }}
          >
            {task.title}
          </p>
          <div style={{ display: "flex", gap: "4px", flexShrink: 0 }}>
            <button
              onClick={() => setShowEdit(true)}
              onPointerDown={(e) => e.stopPropagation()}
              title="Modifier"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "13px",
                color: "var(--text-secondary)",
                padding: "0 2px",
              }}
            >
              ✎
            </button>
            <button
              onClick={() => confirmDelete(task.title, () => onDelete(task.id))}
              onPointerDown={(e) => e.stopPropagation()}
              title="Supprimer"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                color: "var(--text-secondary)",
                padding: "0 2px",
              }}
            >
              ×
            </button>
          </div>
        </div>

        {task.description && (
          <p
            style={{
              margin: "6px 0 0",
              fontSize: "12px",
              color: "var(--text-secondary)",
            }}
          >
            {task.description}
          </p>
        )}

        <div style={{ marginTop: "10px" }}>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 500,
              padding: "2px 8px",
              borderRadius: "20px",
              background: p.color,
              color: p.text,
            }}
          >
            {p.label}
          </span>
        </div>
      </div>
    </>
  );
}
