// Singleton site settings. Hosts the metrics master switch (D-07) — the reason
// the About page can no longer render "0+".
export const siteSettings = {
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  // Singleton: restrict creation in the Studio structure.
  __experimental_actions: ['update', 'publish'],
  fields: [
    {
      name: 'publicName',
      title: 'Public organisation name',
      type: 'string',
      initialValue: 'Disinvested Youth Gaming Initiative',
      description:
        'Pending the 501(c)(3) letter. See spec/day0-signoff.md item 3 before changing.',
    },
    {
      name: 'legalName',
      title: 'Legal organisation name',
      type: 'string',
      description: 'Shown in the footer. Must match the determination letter.',
    },
    {
      name: 'metricsSectionToggle',
      title: 'Show the metrics section',
      type: 'boolean',
      initialValue: false,
      description:
        'FR-16: metrics render only when this is on AND at least one metric is marked verified. Off means the section is absent, never zero.',
    },
    { name: 'contactEmail', title: 'General contact email', type: 'email' },
    {
      name: 'social',
      title: 'Social profiles',
      type: 'array',
      of: [{ type: 'url' }],
      description: 'Used for schema.org sameAs.',
    },
    { name: 'defaultSeo', title: 'Default SEO', type: 'seoObject' },
  ],
};
