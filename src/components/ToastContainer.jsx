import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-item" role="status">
          <div className="toast-left">
            <CheckCircle2 size={16} className="toast-icon" aria-hidden="true" />
            <span>{toast.message}</span>
          </div>
          <button
            type="button"
            className="task-icon-btn"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
