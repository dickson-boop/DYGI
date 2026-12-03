// Booking content: packages and the staff-gated availability windows (D-06).
// Booking records themselves live in bookingRecord.ts.

export const bookingPackage = {
  name: 'bookingPackage',
  title: 'Booking package',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    },
    { name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'price',
      title: 'Price (USD)',
      type: 'number',
      validation: (rule: any) => rule.required().min(0),
    },
    {
      name: 'depositAmount',
      title: 'Deposit (USD)',
      type: 'number',
      description: 'Collected at booking via Stripe Checkout (D-04).',
      validation: (rule: any) => rule.required().min(0),
    },
    { name: 'durationMinutes', title: 'Duration (minutes)', type: 'number' },
    { name: 'includes', title: 'What is included', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'locationPricing',
      title: 'Per-location pricing (D-03)',
      type: 'array',
      description: 'Overrides the base price and deposit for specific locations.',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'location', title: 'Location', type: 'reference', to: [{ type: 'location' }] },
            { name: 'price', title: 'Price (USD)', type: 'number' },
            { name: 'depositAmount', title: 'Deposit (USD)', type: 'number' },
          ],
        },
      ],
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['active', 'coming_soon', 'archived'], layout: 'radio' },
      initialValue: 'active',
    },
    { name: 'order', title: 'Display order', type: 'number' },
  ],
};

export const availabilityWindow = {
  name: 'availabilityWindow',
  title: 'Availability window',
  type: 'document',
  fields: [
    {
      name: 'location',
      title: 'Location',
      type: 'reference',
      to: [{ type: 'location' }],
      validation: (rule: any) => rule.required(),
    },
    { name: 'date', title: 'Date', type: 'date', validation: (rule: any) => rule.required() },
    {
      name: 'startTime',
      title: 'Start time',
      type: 'string',
      description: '24h "09:00" — free-form windows, no fixed durations.',
      validation: (rule: any) => rule.required(),
    },
    { name: 'endTime', title: 'End time', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'capacity',
      title: 'Capacity (parties)',
      type: 'number',
      initialValue: 1,
      validation: (rule: any) => rule.required().min(1),
    },
    {
      name: 'packages',
      title: 'Packages offered',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'bookingPackage' }] }],
    },
    { name: 'notes', title: 'Internal notes', type: 'text', rows: 2 },
  ],
  preview: {
    select: { title: 'date', subtitle: 'location.name' },
  },
};
