import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { BoardState, Priority, Task } from "../utils/initialData";
import { initialData } from "../utils/initialData";
import Column from "./Column";
import TaskCard from "./TaskCard";

export default function KanbanBoard() {
  const [columns, setColumns] = useLocalStorage<BoardState>(
    "kanban-columns",
    initialData,
  );
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  function findColumnByTaskId(taskId: string): string | undefined {
    return Object.keys(columns).find((colId) =>
      columns[colId].tasks.some((t) => t.id === taskId),
    );
  }

  function handleDragStart(event: DragStartEvent) {
    const colId = findColumnByTaskId(String(event.active.id));
    if (!colId) return;
    const task = columns[colId].tasks.find((t) => t.id === event.active.id);
    setActiveTask(task ?? null);
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveTask(null);
    const { active, over } = event;
    if (!over) return;
    const sourceColId = findColumnByTaskId(String(active.id));
    const destColId = String(over.id);
    if (!sourceColId || sourceColId === destColId) return;
    setColumns((prev) => {
      const task = prev[sourceColId].tasks.find((t) => t.id === active.id);
      if (!task) return prev;
      return {
        ...prev,
        [sourceColId]: {
          ...prev[sourceColId],
          tasks: prev[sourceColId].tasks.filter((t) => t.id !== active.id),
        },
        [destColId]: {
          ...prev[destColId],
          tasks: [...prev[destColId].tasks, task],
        },
      };
    });
  }

  function handleAddTask(
    columnId: string,
    title: string,
    priority: Priority,
    description?: string,
  ) {
    setColumns((prev) => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        tasks: [
          ...prev[columnId].tasks,
          {
            id: uuidv4(),
            title,
            priority,
            description,
            createdAt: new Date().toISOString(),
          },
        ],
      },
    }));
  }

  function handleDeleteTask(taskId: string) {
    setColumns((prev) => {
      const next = { ...prev };
      for (const colId in next) {
        next[colId] = {
          ...next[colId],
          tasks: next[colId].tasks.filter((t) => t.id !== taskId),
        };
      }
      return next;
    });
  }

  function handleEditTask(
    taskId: string,
    title: string,
    priority: Priority,
    description?: string,
  ) {
    setColumns((prev) => {
      const next = { ...prev };
      for (const colId in next) {
        next[colId] = {
          ...next[colId],
          tasks: next[colId].tasks.map((t) =>
            t.id === taskId ? { ...t, title, priority, description } : t,
          ),
        };
      }
      return next;
    });
  }

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div
        style={{
          display: "flex",
          gap: "16px",
          padding: "24px",
          overflowX: "auto",
        }}
      >
        {Object.values(columns).map((column) => (
          <Column
            key={column.id}
            column={column}
            onDeleteTask={handleDeleteTask}
            onAddTask={handleAddTask}
            onEditTask={handleEditTask}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask && (
          <div style={{ transform: "rotate(2deg)", opacity: 0.95 }}>
            <TaskCard task={activeTask} onDelete={() => {}} onEdit={() => {}} />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
