import { toast } from 'sonner';

/**
 * Helper functions for triggering Dark Red Arena toast pop-ups cleanly.
 * Uses the `sonner` library configured in <ArenaToaster />.
 */
export const arenaToast = {
  success: (title, description) =>
    toast.success(title, {
      description,
    }),
  error: (title, description) =>
    toast.error(title, {
      description,
    }),
  info: (title, description) =>
    toast(title, {
      description,
    }),
};
