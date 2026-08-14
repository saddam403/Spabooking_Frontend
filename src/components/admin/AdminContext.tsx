'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loginRequest } from '@/lib/adminApi';

/**
 * Admin session state.
 *
 * The JWT lives in a plain cookie (NOT localStorage/sessionStorage, which
 * are unavailable in some deployment contexts). The cookie only makes the
 * session survive refreshes — auth itself is always enforced server-side
 * on every API call.
 */

const COOKIE_NAME = 'ws_admin_token';

export interface AdminUserInfo {
  email: string;
  name?: string;
  role: string;
}

interface AdminContextValue {
  /** null until the cookie has been checked — prevents a login-form flash. */
  ready: boolean;
  token: string | null;
  user: AdminUserInfo | null;
  isDemo: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

function readCookie(name: string): string | null {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

function writeCookie(name: string, value: string, maxAgeSeconds: number) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

/**
 * Decode a JWT payload WITHOUT verifying it. Fine here: this only restores
 * UI state (email/role badge). The backend verifies the signature on every
 * request, so a tampered cookie gets you a 401, not access.
 */
function decodeJwtPayload(
  token: string
): (AdminUserInfo & { exp?: number }) | null {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64)) as {
      email?: string;
      name?: string;
      role?: string;
      exp?: number;
    };
    if (!payload.email || !payload.role) return null;
    return {
      email: payload.email,
      name: payload.name,
      role: payload.role,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AdminUserInfo | null>(null);

  // Restore the session from the cookie on first mount.
  useEffect(() => {
    const stored = readCookie(COOKIE_NAME);
    if (stored) {
      const payload = decodeJwtPayload(stored);
      if (payload && (!payload.exp || payload.exp * 1000 > Date.now())) {
        setToken(stored);
        setUser({ email: payload.email, name: payload.name, role: payload.role });
      } else {
        clearCookie(COOKIE_NAME);
      }
    }
    setReady(true);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { token: newToken, user: newUser } = await loginRequest(
      email,
      password
    );
    writeCookie(COOKIE_NAME, newToken, 12 * 60 * 60);
    setToken(newToken);
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    clearCookie(COOKIE_NAME);
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      ready,
      token,
      user,
      isDemo: user?.role === 'demo',
      login,
      logout,
    }),
    [ready, token, user, login, logout]
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin(): AdminContextValue {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used inside <AdminProvider>');
  }
  return context;
}
