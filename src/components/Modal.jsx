import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

/**
 * Modal — Accessible Dark Red Arena dialog overlay with Motion transform/opacity transitions.
 *
 * Props:
 * - isOpen: boolean — controls visibility
 * - onClose: function — called on backdrop click, close button, or Escape key
 * - title: string — modal header title
 * - subtitle: string — optional small monospace eyebrow above title
 * - footer: ReactNode — optional footer actions row
 * - maxWidth: string — CSS max-width (default: '540px')
 * - children: ReactNode — modal body content
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle = '',
  footer = null,
  maxWidth = '540px',
  children,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="arena-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
          style={{
            zIndex: 1055,
            background: 'rgba(5, 5, 8, 0.82)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="arena-surface arena-hud-brackets w-100"
            style={{
              maxWidth,
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.7), 0 0 36px rgba(255, 45, 63, 0.2)',
            }}
          >
            {/* Header */}
            <div
              className="p-3 p-md-4 d-flex align-items-start justify-content-between gap-3"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <div>
                {subtitle && (
                  <div
                    className="font-mono text-uppercase text-accent mb-1"
                    style={{ fontSize: '0.72rem', letterSpacing: '0.12em' }}
                  >
                    {subtitle}
                  </div>
                )}
                <h3 id="arena-modal-title" className="h5 mb-0">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="arena-btn arena-btn--ghost arena-btn--sm p-1"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-3 p-md-4">{children}</div>

            {/* Optional Footer */}
            {footer && (
              <div
                className="p-3 p-md-4 d-flex align-items-center justify-content-end gap-2"
                style={{ borderTop: '1px solid var(--border)', background: 'var(--surface-2)' }}
              >
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
