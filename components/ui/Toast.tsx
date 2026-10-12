"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";

interface Toast { id: number; message: string; }
interface ToastCtx { toasts: Toast[]; addToast: (message: string) => void; removeToast: (id: number) => void; }

const Ctx = createContext<ToastCtx | null>(null);

export function useToast() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const removeToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const addToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => removeToast(id), 3000);
  }, [removeToast]);

  return (
    <Ctx.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="mb-2 flex items-center gap-2 rounded-full bg-[var(--teal)] px-5 py-3 text-sm font-medium text-white shadow-lg"
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              {t.message}
              <button onClick={() => removeToast(t.id)} className="ml-2 opacity-60 hover:opacity-100" aria-label="Dismiss">
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}