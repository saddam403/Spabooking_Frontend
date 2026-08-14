/**
 * Backend API configuration.
 *
 * NEXT_PUBLIC_API_URL points at the Express/Socket.io service
 * (http://localhost:5000 in dev, the VPS URL in production).
 * Only ever put PUBLIC values here — no secret keys.
 */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';
