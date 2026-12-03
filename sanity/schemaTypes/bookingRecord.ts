// Booking records. Written by the booking API, not by hand.
// Capacity rule (design.md §4): a record is created with status=pending_payment
// BEFORE any Stripe session exists, and expires after 15 minutes if unpaid.

export const booking = {
  name: 'booking',
  title: 'Booking',
  type: 'document',
  fields: [
    { name: 'reference', title: 'Reference', type: 'string', readOnly: true },
    { name: 'package', title: 'Package', type: 'reference', to: [{ type: 'bookingPackage' }] },
    {
      name: 'packageSnapshot',
      title: 'Package snapshot',
      type: 'object',
      description: 'Name, price and deposit captured at booking time so later edits do not rewrite history.',
      fields: [
        { name: 'name', title: 'Name', type: 'string' },
        { name: 'price', title: 'Price', type: 'number' },
        { name: 'depositAmount', title: 'Deposit', type: 'number' },
      ],
    },
    { name: 'location', title: 'Location', type: 'reference', to: [{ type: 'location' }] },
    { name: 'window', title: 'Availability window', type: 'reference', to: [{ type: 'availabilityWindow' }] },
    { name: 'date', title: 'Date', type: 'date' },
    { name: 'startTime', title: 'Start time', type: 'string' },
    { name: 'endTime', title: 'End time', type: 'string' },
    {
      name: 'guardian',
      title: 'Guardian',
      type: 'object',
      fields: [
        { name: 'name', title: 'Name', type: 'string' },
        { name: 'email', title: 'Email', type: 'email' },
        { name: 'phone', title: 'Phone', type: 'string' },
      ],
    },
    {
      name: 'youth',
      title: 'Youth participants',
      type: 'array',
      description: 'Minimum data only: first name and age (NFR-03, data minimisation).',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'First name', type: 'string' },
            { name: 'age', title: 'Age', type: 'number' },
          ],
        },
      ],
    },
    { name: 'notes', title: 'Notes from guardian', type: 'text', rows: 2 },
    {
      name: 'consent',
      title: 'Consent',
      type: 'object',
      fields: [
        { name: 'accepted', title: 'Accepted', type: 'boolean' },
        { name: 'version', title: 'Policy version', type: 'string' },
        { name: 'acceptedAt', title: 'Accepted at', type: 'datetime' },
      ],
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      readOnly: true,
      options: {
        list: ['pending_payment', 'confirmed', 'completed', 'cancelled', 'no_show', 'expired'],
        layout: 'radio',
      },
      initialValue: 'pending_payment',
    },
    { name: 'stripeSessionId', title: 'Stripe session ID', type: 'string', readOnly: true },
    { name: 'stripePaymentIntentId', title: 'Stripe payment intent', type: 'string', readOnly: true },
    { name: 'depositPaid', title: 'Deposit paid', type: 'number', readOnly: true },
    { name: 'balanceDue', title: 'Balance due', type: 'number', readOnly: true },
    { name: 'hubspotDealId', title: 'HubSpot deal ID', type: 'string', readOnly: true },
    { name: 'internalNotes', title: 'Internal notes', type: 'text', rows: 3 },
    { name: 'holdExpiresAt', title: 'Hold expires at', type: 'datetime', readOnly: true },
  ],
  preview: {
    select: { title: 'reference', subtitle: 'status' },
  },
};
