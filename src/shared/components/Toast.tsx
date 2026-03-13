import React, { createContext, useContext, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '../utils/cn';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
    id: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    toast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((message: string, type: ToastType = 'info') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((t) => [...t, { id, message, type }]);

        setTimeout(() => {
            setToasts((t) => t.filter((toast) => toast.id !== id));
        }, 5000);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((t) => t.filter((toast) => toast.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ toast: addToast }}>
            {children}
            {createPortal(
                <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
                    {toasts.map((t) => (
                        <div
                            key={t.id}
                            className={cn(
                                "flex items-center gap-3 w-80 rounded-lg p-4 shadow-lg ring-1 ring-black/5 animate-in slide-in-from-right-full backdrop-blur-md",
                                {
                                    'bg-zinc-900/90 text-zinc-100 border border-zinc-800': t.type === 'info',
                                    'bg-emerald-950/90 text-emerald-100 border border-emerald-900/50': t.type === 'success',
                                    'bg-red-950/90 text-red-100 border border-red-900/50': t.type === 'error',
                                }
                            )}
                        >
                            <div className="flex-shrink-0">
                                {t.type === 'success' && <CheckCircle size={20} className="text-emerald-500" />}
                                {t.type === 'error' && <AlertCircle size={20} className="text-red-500" />}
                                {t.type === 'info' && <Info size={20} className="text-zinc-400" />}
                            </div>
                            <p className="flex-1 text-sm">{t.message}</p>
                            <button
                                onClick={() => removeToast(t.id)}
                                className="flex-shrink-0 rounded-md p-1 opacity-50 hover:opacity-100 focus:outline-none"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    ))}
                </div>,
                document.body
            )}
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}
