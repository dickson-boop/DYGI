/**
 * CRM adapter contract (build-kit): Supabase is the system of record for the
 * preview; HubSpot plugs in later without touching form code.
 */
export type LeadType =
  | 'family'
  | 'organisation'
  | 'sponsor'
  | 'donor'
  | 'drive_inquiry'
  | 'newsletter'
  | 'volunteer';

export type LeadInput = {
  type: LeadType;
  name?: string;
  email: string;
  phone?: string;
  organization?: string;
  message?: string;
  youthName?: string;
  youthAge?: string;
  source?: string;
  consentVersion?: string;
  consentAt?: string;
};

export type LeadResult = {
  ok: boolean;
  delivered: boolean;
  message: string;
};

export interface CrmAdapter {
  readonly name: string;
  readonly configured: boolean;
  submit(lead: LeadInput): Promise<LeadResult>;
}

export const NOT_CONFIGURED_MESSAGE =
  'Form delivery is not switched on yet. Please email hello@dygi.org and we will route it to the right person — we reply within two business days.';

export const DELIVERED_MESSAGE =
  'Thanks — we have your message and will reply within two business days.';
