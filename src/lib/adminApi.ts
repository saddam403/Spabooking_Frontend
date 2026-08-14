import { API_URL } from '@/config/api';

/**
 * Tiny fetch wrapper for the admin REST API.
 * Every call carries the JWT as a Bearer token; errors become ApiError so
 * the UI can show the backend's human-readable message (e.g. the demo
 * read-only 403).
 */

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function adminFetch<T>(
  path: string,
  token: string,
  options: { method?: string; body?: unknown } = {}
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: options.method ?? 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.body !== undefined
          ? { 'Content-Type': 'application/json' }
          : {}),
      },
      body:
        options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Is the backend running?');
  }

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
  } & T;

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data.error ?? `Request failed (${response.status})`
    );
  }
  return data;
}

/** Login is the one unauthenticated call. */
export async function loginRequest(
  email: string,
  password: string
): Promise<{
  token: string;
  user: { email: string; name?: string; role: string };
}> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Is the backend running?');
  }

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    token?: string;
    user?: { email: string; name?: string; role: string };
  };

  if (!response.ok || !data.token || !data.user) {
    throw new ApiError(
      response.status,
      data.error ?? 'Login failed. Please try again.'
    );
  }
  return { token: data.token, user: data.user };
}
