// Commerce and the metric model. Sanity has no "money" type; prices are numbers
// in whole cents avoided deliberately — store integer dollars and note currency.

export const product = {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (rule: any) => rule.required(),
    },
    { name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'price',
      title: 'Price (USD)',
      type: 'number',
      validation: (rule: any) => rule.required().min(0),
    },
    { name: 'compareAtPrice', title: 'Compare-at price (USD)', type: 'number' },
    { name: 'images', title: 'Images', type: 'array', of: [{ type: 'image' }] },
    {
      name: 'shippingProfile',
      title: 'Fulfilment',
      type: 'string',
      options: { list: ['standard', 'pickup_only', 'digital'], layout: 'radio' },
      initialValue: 'standard',
      description: 'Drives whether Stripe Checkout collects a shipping address.',
    },
    { name: 'taxCode', title: 'Tax code', type: 'string' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['draft', 'active', 'archived'], layout: 'radio' },
      initialValue: 'draft',
    },
    // v2 only (D-01): variants and inventory. Stripe Checkout has no stock counts.
  ],
  preview: {
    select: { title: 'name', subtitle: 'status' },
  },
};

export const metric = {
  name: 'metric',
  title: 'Metric',
  type: 'document',
  fields: [
    { name: 'label', title: 'Label', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'value',
      title: 'Value',
      type: 'string',
      description: 'Displayed verbatim, e.g. "168+". Never rendered when unset.',
      validation: (rule: any) => rule.required(),
    },
    { name: 'period', title: 'Period', type: 'string', description: 'e.g. "in 12 months"' },
    {
      name: 'definition',
      title: 'Definition',
      type: 'text',
      rows: 2,
      description: 'Exactly what is being counted (unique youth vs enrollments, etc.).',
    },
    { name: 'source', title: 'Source', type: 'string', description: 'System the number comes from.' },
    {
      name: 'verified',
      title: 'Verified',
      type: 'boolean',
      initialValue: false,
      description: 'Only verified metrics render (FR-16).',
    },
    { name: 'display', title: 'Display', type: 'boolean', initialValue: true },
  ],
  preview: {
    select: { title: 'value', subtitle: 'label' },
  },
};
