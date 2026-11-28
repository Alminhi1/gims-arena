import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

/**
 * FAQAccordion — Accessible expandable list of common questions with Motion transitions.
 * Animates only transform and opacity.
 *
 * Props:
 * - items: array of { id: string, question: string, answer: string }
 * - defaultOpenId: string — optional id of the item open initially
 */
export default function FAQAccordion({ items = [], defaultOpenId = '' }) {
  const [openId, setOpenId] = useState(defaultOpenId || items[0]?.id || '');

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="d-flex flex-column gap-3">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="arena-surface"
            style={{
              borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
              transition: 'border-color 240ms ease',
            }}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              className="w-100 text-start bg-transparent border-0 p-3 p-md-4 d-flex align-items-center justify-content-between gap-3"
              style={{ color: 'var(--text)', cursor: 'pointer' }}
            >
              <span className="d-flex align-items-center gap-3">
                <span className="font-mono text-accent" style={{ fontSize: '0.8rem' }}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display fw-semibold" style={{ fontSize: '1.05rem' }}>
                  {item.question}
                </span>
              </span>

              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.22 }}
                className="flex-shrink-0 text-accent"
                aria-hidden="true"
              >
                <ChevronDown size={19} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="px-3 px-md-4 pb-3 pb-md-4 pt-0"
                >
                  <div
                    className="pt-3 text-muted-arena"
                    style={{ borderTop: '1px solid var(--border)', fontSize: '0.96rem' }}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
