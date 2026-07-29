'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastVariant = 'default' | 'success' | 'error';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Optional inline action, e.g. "Undo" after an optimistic change. */
  action?: { label: string; onClick: () => void };
  durationMs?: number;
}

interface ToastItem extends Required<Pick<ToastOptions, 'title'>>, ToastOptions {
  id: number;
}

const ToastContext = createContext<{ toast: (o: ToastOptions) => void }>({ toast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

const ICONS: Record<ToastVariant, typeof Info> = {
  default: Info,
  success: Check,
  error: AlertCircle,
};

const ACCENTS: Record<ToastVariant, string> = {
  default: 'text-ink-500',
  success: 'text-sage-600',
  error: 'text-terracotta-600',
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((options: ToastOptions) => {
    const id = nextId.current++;
    // Cap the stack so rapid adds don't bury the page.
    setItems((prev) => [...prev.slice(-2), { id, ...options }]);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}

      {/* Polite region: announces without interrupting the current task. */}
      <div
        role="status"
        aria-live="polite"
        aria-relevant="additions text"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex flex-col items-center gap-3 p-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end sm:p-0"
      >
        {items.map((item) => (
          <Toast key={item.id} item={item} onDismiss={() => dismiss(item.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function Toast({ item, onDismiss }: { item: ToastItem; onDismiss: () => void }) {
  const Icon = ICONS[item.variant ?? 'default'];

  useEffect(() => {
    const id = setTimeout(onDismiss, item.durationMs ?? 5000);
    return () => clearTimeout(id);
  }, [item.durationMs, onDismiss]);

  return (
    <div
      className={cn(
        'glass-strong pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 rounded-card px-4 py-3.5 sm:w-80'
      )}
    >
      <Icon
        size={18}
        strokeWidth={2.25}
        className={cn('mt-0.5 flex-none', ACCENTS[item.variant ?? 'default'])}
      />

      <div className="min-w-0 flex-1">
        <p className="text-[0.9375rem] font-semibold leading-snug text-ink-900">{item.title}</p>
        {item.description && <p className="mt-0.5 text-sm text-ink-600">{item.description}</p>}
        {item.action && (
          <button
            type="button"
            onClick={() => {
              item.action?.onClick();
              onDismiss();
            }}
            className="mt-2 text-sm font-semibold text-terracotta-700 underline-offset-4 hover:underline"
          >
            {item.action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="-mr-1 -mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-ink-900/[0.08] hover:text-ink-700"
      >
        <X size={15} strokeWidth={2.25} />
      </button>
    </div>
  );
}
