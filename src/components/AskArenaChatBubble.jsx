import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot } from 'lucide-react';

/**
 * AskArenaChatBubble — Visual UI only for the Ask Arena helper widget.
 * Uses --ai (#4CC9F0) strictly for AI chat accents. Uses scripted sample replies (no backend AI).
 *
 * Props:
 * - initialOpen: boolean — start opened (helpful in style guide demos; default: false)
 * - greeting: string — first AI message shown in the thread
 */
const QUICK_PROMPTS = [
  'How do I get my QR pass?',
  'Can outside universities join?',
  'What is the Tekken 8 fee?',
];

const SCRIPTED_REPLIES = {
  'How do I get my QR pass?':
    'Register for any event, upload your entry fee proof, and once verified your pass turns Paid with a personal QR gate code!',
  'Can outside universities join?':
    'Yes! Students from any university in Gujrat and nearby cities can register. Just bring your Student ID + CNIC alongside your QR pass.',
  'What is the Tekken 8 fee?':
    'Tekken 8: Iron Fist Clash is PKR 800 per player with a PKR 45,000 prize pool in the GIMS Main Auditorium.',
};

export default function AskArenaChatBubble({
  initialOpen = false,
  greeting = 'Hey challenger! Ask me about events, entry fees, or your GIMS campus QR pass.',
}) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    { id: 'msg-1', sender: 'ai', text: greeting },
  ]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply =
        SCRIPTED_REPLIES[trimmed] ||
        'This is a front-end UI preview of Ask Arena. In the live app, I will answer live schedule & bracket questions!';
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, sender: 'ai', text: reply },
      ]);
      setTyping(false);
    }, 650);
  };

  return (
    <div
      className="position-fixed bottom-0 end-0 p-3 p-md-4 d-flex flex-column align-items-end gap-3"
      style={{ zIndex: 1045, pointerEvents: 'none' }}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Ask Arena AI assistant preview"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="arena-surface d-flex flex-column"
            style={{
              pointerEvents: 'auto',
              width: 'min(350px, calc(100vw - 2rem))',
              borderColor: 'rgba(76, 201, 240, 0.45)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.72), 0 0 28px rgba(76, 201, 240, 0.16)',
            }}
          >
            {/* Header */}
            <div
              className="p-3 d-flex align-items-center justify-content-between"
              style={{
                borderBottom: '1px solid var(--border)',
                background: 'linear-gradient(90deg, rgba(76, 201, 240, 0.12) 0%, var(--surface) 100%)',
              }}
            >
              <div className="d-flex align-items-center gap-2">
                <span
                  className="d-inline-flex align-items-center justify-content-center p-1"
                  style={{
                    color: 'var(--ai)',
                    border: '1px solid rgba(76, 201, 240, 0.5)',
                    background: 'rgba(76, 201, 240, 0.1)',
                  }}
                >
                  <Bot size={16} />
                </span>
                <div>
                  <div className="font-display fw-bold" style={{ fontSize: '0.94rem' }}>
                    Ask Arena
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--ai)' }}>
                    UI PREVIEW • EVENT GUIDE
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Ask Arena chat"
                className="arena-btn arena-btn--ghost arena-btn--sm p-1"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Thread */}
            <div
              className="p-3 d-flex flex-column gap-2 overflow-auto"
              style={{ maxHeight: '260px', minHeight: '190px' }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-2 px-3 ${
                    msg.sender === 'ai'
                      ? 'arena-ai-bubble-bot align-self-start'
                      : 'arena-ai-bubble-user align-self-end'
                  }`}
                  style={{ maxWidth: '86%', fontSize: '0.88rem' }}
                >
                  {msg.text}
                </div>
              ))}

              {typing && (
                <div className="arena-ai-bubble-bot align-self-start p-2 px-3 d-inline-flex gap-1 align-items-center">
                  <span className="arena-typing-dot" />
                  <span className="arena-typing-dot" />
                  <span className="arena-typing-dot" />
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 pb-2 d-flex flex-wrap gap-1">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="bg-transparent font-mono px-2 py-1"
                  style={{
                    fontSize: '0.68rem',
                    color: 'var(--ai)',
                    border: '1px solid rgba(76, 201, 240, 0.35)',
                    cursor: 'pointer',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-2 d-flex gap-2"
              style={{ borderTop: '1px solid var(--border)', background: 'var(--surface-2)' }}
            >
              <label htmlFor="ask-arena-input" className="visually-hidden">
                Ask a question
              </label>
              <input
                id="ask-arena-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about fees, rules, QR..."
                className="form-control arena-control py-1 px-2"
                style={{ fontSize: '0.86rem' }}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="px-3 border-0 d-inline-flex align-items-center justify-content-center"
                style={{
                  background: 'var(--ai)',
                  color: '#07070B',
                  cursor: 'pointer',
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="arena-ai-fab px-3 py-2 d-inline-flex align-items-center gap-2 font-display fw-bold"
        style={{
          pointerEvents: 'auto',
          cursor: 'pointer',
          transition: 'transform 180ms ease, box-shadow 180ms ease',
        }}
        aria-expanded={isOpen}
      >
        <Sparkles size={17} />
        <span style={{ fontSize: '0.86rem', letterSpacing: '0.04em' }}>ASK ARENA</span>
      </button>
    </div>
  );
}
