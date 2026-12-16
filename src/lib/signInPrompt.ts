import { toast } from 'sonner';
import { signInUrlHere } from '@/lib/authReturn';

/**
 * "Please sign in…" notice with a Sign In button that brings the visitor back
 * to the same page afterwards. Use instead of a bare toast for signed-out taps.
 */
export function promptSignIn(message: string): void {
  toast.error(message, {
    action: { label: 'Sign In', onClick: () => window.location.assign(signInUrlHere()) },
  });
}
