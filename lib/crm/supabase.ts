import type { CrmAdapter, LeadInput, LeadResult } from './types';
import { DELIVERED_MESSAGE, NOT_CONFIGURED_MESSAGE } from './types';

/**
 * Supabase adapter. Writes to the `leads` table via the REST API.
 *
 * Required env (server-side):
 *   SUPABASE_URL                  e.g. https://xxxx.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY     preferred (server only, bypasses RLS)
 *   or SUPABASE_ANON_KEY          if an insert policy exists for anon
 */
const url = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(
  /\/+$/,
  '',
);
const key =
  process.env.SUPABASE_SERVICE_ROLE_KEY ??
  process.env.SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  '';

function toRow(lead: LeadInput) {
  return {
    type: lead.type,
    name: lead.name ?? null,
    email: lead.email,
    phone: lead.phone ?? null,
    organization: lead.organization ?? null,
    message: lead.message ?? null,
    youth_name: lead.youthName ?? null,
    youth_age: lead.youthAge ?? null,
    source: lead.source ?? 'website',
    consent_version: lead.consentVersion ?? null,
    consent_at: lead.consentAt ?? null,
  };
}

export const supabaseAdapter: CrmAdapter = {
  name: 'supabase',
  configured: Boolean(url && key),

  async submit(lead: LeadInput): Promise<LeadResult> {
    if (!url || !key) {
      return { ok: false, delivered: false, message: NOT_CONFIGURED_MESSAGE };
    }

    try {
      const response = await fetch(`${url}/rest/v1/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: key,
          Authorization: `Bearer ${key}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(toRow(lead)),
      });

      if (!response.ok) {
        const detail = await response.text().catch(() => '');
        console.error('[crm:supabase] insert failed', response.status, detail);
        return { ok: false, delivered: false, message: NOT_CONFIGURED_MESSAGE };
      }

      return { ok: true, delivered: true, message: DELIVERED_MESSAGE };
    } catch (error) {
      console.error('[crm:supabase] request error', error);
      return { ok: false, delivered: false, message: NOT_CONFIGURED_MESSAGE };
    }
  },
};
