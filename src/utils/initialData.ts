export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  createdAt: string;
}

export interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

export interface BoardState {
  [key: string]: Column;
}

export const initialData: BoardState = {
  todo: {
    id: "todo",
    title: "À faire",
    tasks: [
      {
        id: "1",
        title: "Créer les maquettes",
        description: "Figma ou papier",
        priority: "high",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Rédiger le README",
        priority: "medium",
        createdAt: new Date().toISOString(),
      },
    ],
  },
  inProgress: {
    id: "inProgress",
    title: "En cours",
    tasks: [
      {
        id: "3",
        title: "Développer le Kanban",
        priority: "high",
        createdAt: new Date().toISOString(),
      },
    ],
  },
  done: {
    id: "done",
    title: "Terminé",
    tasks: [
      {
        id: "4",
        title: "Initialiser le projet",
        priority: "low",
        createdAt: new Date().toISOString(),
      },
    ],
  },
};
