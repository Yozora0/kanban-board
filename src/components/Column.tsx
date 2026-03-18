import { useDroppable } from "@dnd-kit/core";
import { useState } from "react";
import type {
  Column as ColumnType,
  Priority,
  Task,
} from "../utils/initialData";
import AddTaskForm from "./AddTaskForm";
import TaskCard from "./TaskCard";

interface ColumnProps {
  column: ColumnType;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (
    columnId: string,
    title: string,
    priority: Priority,
    description?: string,
  ) => void;
  onEditTask: (
    taskId: string,
    title: string,
    priority: Priority,
    description?: string,
  ) => void;
}

const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

export default function Column({
  column,
  onDeleteTask,
  onAddTask,
  onEditTask,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [sortByPriority, setSortByPriority] = useState(false);

  const tasks: Task[] = sortByPriority
    ? [...column.tasks].sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
      )
    : column.tasks;

  return (
    <div
      style={{
        background: isOver ? "rgba(99,102,241,0.08)" : "var(--bg-column)",
        borderRadius: "12px",
        padding: "16px",
        width: "300px",
        minHeight: "400px",
        flexShrink: 0,
        transition: "background 0.2s, border-color 0.2s",
        border: isOver ? "2px solid var(--accent)" : "2px solid transparent",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <h3
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color: "var(--text-primary)",
            margin: 0,
          }}
        >
          {column.title}
        </h3>
        <span
          style={{
            fontSize: "12px",
            fontWeight: 500,
            background: "var(--border)",
            color: "var(--text-secondary)",
            padding: "2px 8px",
            borderRadius: "20px",
          }}
        >
          {column.tasks.length}
        </span>
      </div>

      <button
        onClick={() => setSortByPriority((s) => !s)}
        style={{
          width: "100%",
          marginBottom: "12px",
          padding: "5px 10px",
          borderRadius: "6px",
          border: `1px solid ${sortByPriority ? "var(--accent)" : "var(--border)"}`,
          background: sortByPriority ? "rgba(99,102,241,0.1)" : "none",
          color: sortByPriority ? "var(--accent)" : "var(--text-secondary)",
          cursor: "pointer",
          fontSize: "12px",
        }}
      >
        {sortByPriority ? "Tri : priorité active" : "Trier par priorité"}
      </button>

      <div ref={setNodeRef} style={{ minHeight: "200px" }}>
        {tasks.map((task: Task, index) => (
          <div
            key={`${task.id}-${sortByPriority ? priorityOrder[task.priority] : index}`}
            className="task-card-animated"
            style={{ animationDelay: `${index * 40}ms` }}
          >
            <TaskCard task={task} onDelete={onDeleteTask} onEdit={onEditTask} />
          </div>
        ))}
      </div>

      <AddTaskForm columnId={column.id} onAdd={onAddTask} />
    </div>
  );
}
