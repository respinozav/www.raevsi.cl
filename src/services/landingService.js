import {
  services,
  technologies,
  clients,
  workflow,
  faqs
} from "../data/siteData";
import { env } from "../config/env";
import { apiRequest } from "./apiClient";

/**
 * Capa de servicios del dominio Landing.
 * Usa datos locales por defecto y permite hidratar desde API cuando VITE_API_BASE_URL esté activa.
 */
export const landingService = {
  getStaticContent() {
    return { services, technologies, clients, workflow, faqs };
  },

  async submitContactLead(payload) {
    if (!env.apiBaseUrl) {
      return { ok: true, mode: "static", payload };
    }
    return apiRequest("/leads", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  }
};
