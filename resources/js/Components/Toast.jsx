import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
    useEffect(() => {
        if (!message) return;
        const timer = setTimeout(() => {
            onClose?.();
        }, 4000);
        return () => clearTimeout(timer);
    }, [message, onClose]);

    const icon =
        type === 'success'
            ? 'fa-circle-check'
            : type === 'error'
              ? 'fa-circle-exclamation'
              : 'fa-info-circle';

    return (
        <div className={`toast-box ${message ? 'show' : ''}`} role="status" aria-live="polite">
            <i className={`fas ${icon}`} style={{ color: type === 'error' ? '#f87171' : 'var(--teal-primary)' }} />
            <span>{message}</span>
        </div>
    );
}
