// People and partners.

export const teamMember = {
  name: 'teamMember',
  title: 'Team member',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Archive shows Hal Reynolds as President & CEO (v1 doc said Founder & CEO).',
    },
    { name: 'bio', title: 'Bio', type: 'array', of: [{ type: 'block' }] },
    { name: 'headshot', title: 'Headshot', type: 'image', options: { hotspot: true } },
    {
      name: 'altText',
      title: 'Headshot alt text',
      type: 'string',
      description: 'Written by whoever knows the photo — not generated.',
    },
    {
      name: 'photoPermission',
      title: 'Photo permission',
      type: 'string',
      options: { list: ['approved', 'pending', 'not_required', 'missing'], layout: 'radio' },
      initialValue: 'pending',
      description: 'FR-07: no headshot may publish while this is pending or missing.',
    },
    { name: 'order', title: 'Display order', type: 'number' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['current', 'former'], layout: 'radio' },
      initialValue: 'current',
    },
  ],
  orderings: [
    { title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] },
  ],
};

export const sponsor = {
  name: 'sponsor',
  title: 'Sponsor',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (rule: any) => rule.required() },
    { name: 'logo', title: 'Logo', type: 'image' },
    {
      name: 'tier',
      title: 'Tier',
      type: 'string',
      options: { list: ['executive', 'platinum', 'gold', 'community'] },
    },
    { name: 'url', title: 'Website', type: 'url' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['active', 'past'], layout: 'radio' },
      initialValue: 'active',
    },
  ],
};

export const testimonial = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'quote', title: 'Quote', type: 'text', rows: 4, validation: (rule: any) => rule.required() },
    { name: 'name', title: 'Name', type: 'string' },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'photo', title: 'Photo', type: 'image' },
    {
      name: 'consentOnFile',
      title: 'Consent on file',
      type: 'boolean',
      initialValue: false,
      description: 'Testimonials without consent must not publish.',
    },
  ],
};
