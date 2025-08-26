/* global URL, fetch, FormData, URLSearchParams */
/* eslint-env browser */
/**
 * Simple API client for Notes backend
 * All methods use the base URL defined by environment variables (VITE_API_BASE_URL).
 */
import { getEnv } from "./env";

/**
 * Internal helper to build full URL with query params.
 */
function buildUrl(path, params) {
  const { API_BASE_URL } = getEnv();
  const url = new URL(
    path.replace(/^\/+/, ""),
    API_BASE_URL.endsWith("/") ? API_BASE_URL : API_BASE_URL + "/"
  );
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, v);
    });
  }
  return url.toString();
}

/**
 * Internal fetch wrapper with error normalization.
 */
async function request(path, options = {}) {
  const headers = options.headers || {};
  const isJson =
    options.body && typeof options.body === "object" && !(options.body instanceof FormData);
  const finalOptions = {
    ...options,
    headers: {
      Accept: "application/json",
      ...(isJson ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: isJson ? JSON.stringify(options.body) : options.body,
  };

  const res = await fetch(buildUrl(path), finalOptions);
  const isNoContent = res.status === 204;
  let data = null;
  try {
    if (!isNoContent) {
      data = await res.json();
    }
  } catch {
    // ignore JSON parse errors for endpoints that may not return JSON
  }
  if (!res.ok) {
    const message = (data && (data.message || data.error)) || `HTTP ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

// PUBLIC_INTERFACE
export async function listNotes() {
  /** List notes with optional search query and category filter. */
  return request("notes", { method: "GET" });
}

// PUBLIC_INTERFACE
export async function searchNotes({ q = "", category = "" } = {}) {
  /** Search notes by text and optional category. */
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  const qs = params.toString();
  return request(`notes/search${qs ? `?${qs}` : ""}`, { method: "GET" });
}

// PUBLIC_INTERFACE
export async function getCategories() {
  /** Retrieve available categories for sidebar. */
  return request("categories", { method: "GET" });
}

// PUBLIC_INTERFACE
export async function createNote(payload) {
  /**
   * Create a new note.
   * payload: { title: string, content: string, category?: string }
   */
  return request("notes", { method: "POST", body: payload });
}

// PUBLIC_INTERFACE
export async function updateNote(id, payload) {
  /**
   * Update an existing note.
   * payload: { title?: string, content?: string, category?: string }
   */
  return request(`notes/${encodeURIComponent(id)}`, { method: "PUT", body: payload });
}

// PUBLIC_INTERFACE
export async function deleteNote(id) {
  /** Delete note by id. */
  return request(`notes/${encodeURIComponent(id)}`, { method: "DELETE" });
}

// PUBLIC_INTERFACE
export async function getNotes({ q = "", category = "" } = {}) {
  /**
   * Get notes using either search endpoint (if q provided) or list endpoint.
   * This provides one unified path for UI to consume.
   */
  if (q || category) {
    return searchNotes({ q, category });
  }
  // default list
  return request("notes", { method: "GET" });
}
