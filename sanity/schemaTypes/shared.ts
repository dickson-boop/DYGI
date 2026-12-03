// Shared object schemas. Plain objects with no imports so the app can typecheck
// and build before the Sanity Studio package is added.

export const seoObject = {
  name: 'seoObject',
  title: 'SEO',
  type: 'object',
  options: { collapsible: true },
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'ogImage', title: 'Social image', type: 'image' },
    {
      name: 'noindex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
    },
  ],
};

export const address = {
  name: 'address',
  title: 'Address',
  type: 'object',
  fields: [
    { name: 'line1', title: 'Line 1', type: 'string' },
    { name: 'line2', title: 'Line 2', type: 'string' },
    { name: 'city', title: 'City', type: 'string' },
    { name: 'region', title: 'State / region', type: 'string' },
    { name: 'postalCode', title: 'Postal code', type: 'string' },
    { name: 'country', title: 'Country', type: 'string', initialValue: 'US' },
  ],
};

export const formField = {
  name: 'formField',
  title: 'Form field',
  type: 'object',
  fields: [
    { name: 'name', title: 'Field name', type: 'string' },
    { name: 'label', title: 'Label', type: 'string' },
    {
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          'text',
          'email',
          'phone',
          'textarea',
          'select',
          'checkbox',
          'number',
          'date',
        ],
      },
    },
    { name: 'required', title: 'Required', type: 'boolean', initialValue: false },
    { name: 'options', title: 'Options (select only)', type: 'array', of: [{ type: 'string' }] },
  ],
};
