import { createContext, useContext, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";

interface DialogContextType {
  confirmDelete: (taskTitle: string, onConfirm: () => void) => void;
}

const DialogContext = createContext<DialogContextType | null>(null);

export function useDialog() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("useDialog doit être utilisé dans DialogProvider");
  return ctx;
}

interface PendingConfirm {
  taskTitle: string;
  onConfirm: () => void;
}

export function DialogProvider({ children }: { children: React.ReactNode }) {
  const [pending, setPending] = useState<PendingConfirm | null>(null);

  function confirmDelete(taskTitle: string, onConfirm: () => void) {
    setPending({ taskTitle, onConfirm });
  }

  return (
    <DialogContext.Provider value={{ confirmDelete }}>
      {children}
      {pending && (
        <ConfirmDialog
          message={`Veux-tu vraiment supprimer "${pending.taskTitle}" ?`}
          onConfirm={() => {
            pending.onConfirm();
            setPending(null);
          }}
          onCancel={() => setPending(null)}
        />
      )}
    </DialogContext.Provider>
  );
}
