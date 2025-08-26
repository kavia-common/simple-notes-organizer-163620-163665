/* global console */
/* eslint-env browser */
/**
 * PUBLIC_INTERFACE
 * getEnv reads environment variables exposed by Vite (import.meta.env) and provides
 * typed access to our app configuration. All configuration must be set through .env.
 *
 * Required variables:
 * - VITE_API_BASE_URL: Base URL of the notes backend (e.g., https://api.example.com)
 */
export function getEnv() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!apiBaseUrl) {
    // We don't throw to allow preview without backend but log a clear error.
    console.warn(
      "[env] VITE_API_BASE_URL is not defined. Set it in your .env. Requests will use a fallback of '/api'."
    );
  }

  return {
    // Fallback to '/api' to allow proxy in dev if configured.
    API_BASE_URL: apiBaseUrl || "/api",
  };
}
