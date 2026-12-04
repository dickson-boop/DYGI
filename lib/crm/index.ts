import { supabaseAdapter } from './supabase';
import type { CrmAdapter, LeadInput, LeadResult } from './types';
import { NOT_CONFIGURED_MESSAGE } from './types';

/** No-op adapter used until a CRM is configured — never fakes a delivery. */
const nullAdapter: CrmAdapter = {
  name: 'none',
  configured: false,
  async submit(): Promise<LeadResult> {
    return { ok: false, delivered: false, message: NOT_CONFIGURED_MESSAGE };
  },
};

/**
 * Active CRM adapter. Swap or extend here when HubSpot is added:
 *   const adapters = [supabaseAdapter, hubspotAdapter];
 *   return adapters.find((a) => a.configured) ?? nullAdapter;
 */
export function getCrmAdapter(): CrmAdapter {
  return supabaseAdapter.configured ? supabaseAdapter : nullAdapter;
}

export type { CrmAdapter, LeadInput, LeadResult } from './types';
