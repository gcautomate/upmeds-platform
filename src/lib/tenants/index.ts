import type { TenantData } from "../tenant-types";
import { aarogya } from "./aarogya";
import { citycare } from "./citycare";

const tenants: Record<string, TenantData> = {
  aarogya,
  citycare,
};

// Custom customer domains map here as pharmacies onboard — one row per domain.
const domainMap: Record<string, string> = {};

// Parent domains whose first subdomain label is the tenant slug.
const parentDomains = ["meds.overdo.ai", "sites.overdo.ai"];

export const defaultTenant = "aarogya";

export function tenantExists(slug: string): boolean {
  return slug in tenants;
}

export function getTenant(slug: string): TenantData {
  return tenants[slug] ?? tenants[defaultTenant];
}

export function tenantSlugFromHost(host: string): string {
  const h = host.split(":")[0].toLowerCase();
  if (domainMap[h]) return domainMap[h];
  for (const parent of parentDomains) {
    if (h.endsWith("." + parent)) {
      const label = h.slice(0, h.length - parent.length - 1).split(".")[0];
      if (tenants[label]) return label;
    }
  }
  // apex / unknown host = marketing funnel, not a store
  return "";
}
