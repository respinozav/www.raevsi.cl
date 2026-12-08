import { env } from "../config/env";

/**
 * Cliente HTTP base preparado para conectar con el backend futuro.
 */
export async function apiRequest(endpoint, options = {}) {
  if (!env.apiBaseUrl) {
    throw new Error("VITE_API_BASE_URL no configurada");
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${env.apiBaseUrl}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      },
      signal: controller.signal,
      ...options
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } finally {
    window.clearTimeout(timeoutId);
  }
}
