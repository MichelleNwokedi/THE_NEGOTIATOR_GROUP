// Centralised site config (contact details, brands) for reuse across pages.
export const SITE = {
  url: import.meta.env.VITE_SITE_URL ?? "https://www.thenegotiatorgroup.com",
  backendUrl: import.meta.env.VITE_BACKEND_URL ?? "https://api.thenegotiatorgroup.com/api/v1",
  tenant: import.meta.env.VITE_TENANT ?? "the-negotiator-group",
  whatsapp: import.meta.env.VITE_WHATSAPP ?? "2347039842222",
  emails: {
    general: "info@thenegotiatorgroup.com",
    sales: "sales@thenegotiatorgroup.com",
    concierge: "concierge@thenegotiatorgroup.com",
    careers: "careers@thenegotiatorgroup.com",
    legal: "legal@thenegotiatorgroup.com",
  },
  phones: ["07039842222", "08117735525", "09058550669"],
  houses: ["Mobility", "Residence", "Concierge", "Capital"],
} as const;
