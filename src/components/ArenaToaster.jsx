import { Toaster } from 'sonner';

/**
 * ArenaToaster — Customized Sonner toast container styled for Dark Red Arena.
 * Place once at the root of App.jsx and trigger notifications with `arenaToast` from src/utils/toast.js.
 *
 * Props:
 * - position: 'top-right' | 'bottom-right' | 'bottom-left' | 'top-center' (default: 'top-right')
 */
export default function ArenaToaster({ position = 'top-right' }) {
  return (
    <Toaster
      position={position}
      theme="dark"
      toastOptions={{
        style: {
          background: '#181822',
          color: '#F4F4F7',
          border: '1px solid #2A2A38',
          borderLeft: '3px solid #FF2D3F',
          borderRadius: '0px',
          fontFamily: "'Barlow', sans-serif",
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55), 0 0 20px rgba(255, 45, 63, 0.16)',
        },
        classNames: {
          title: 'font-display fw-bold',
          description: 'text-muted-arena',
        },
      }}
    />
  );
}
