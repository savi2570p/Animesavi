import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { takeReturnPath } from '@/lib/authReturn';

/**
 * Google/Apple sign-in returns to the homepage. If the visitor started sign-in
 * from another page (e.g. a locked episode), send them back there once signed in.
 */
export function AuthReturnRedirect() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!user || (pathname !== '/' && pathname !== '/welcome')) return;
    const path = takeReturnPath();
    if (path) navigate(path, { replace: true });
  }, [user, pathname, navigate]);

  return null;
}
