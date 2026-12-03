// Form definitions. Consent text and routing live here so a form's behaviour is
// content, not code (FR-06, FR-13).

export const form = {
  name: 'form',
  title: 'Form',
  type: 'document',
  fields: [
    {
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: ['business_inquiry', 'youth_signup', 'sponsor_inquiry', 'drive_inquiry'],
      },
      validation: (rule: any) => rule.required(),
    },
    { name: 'fields', title: 'Fields', type: 'array', of: [{ type: 'formField' }] },
    {
      name: 'destinationMailbox',
      title: 'Destination mailbox',
      type: 'email',
      validation: (rule: any) => rule.required(),
    },
    { name: 'hubspotPipeline', title: 'HubSpot pipeline', type: 'string' },
    { name: 'consentText', title: 'Consent text', type: 'text', rows: 3 },
    { name: 'privacyUrl', title: 'Privacy policy URL', type: 'url' },
  ],
  preview: {
    select: { title: 'type', subtitle: 'destinationMailbox' },
  },
};
