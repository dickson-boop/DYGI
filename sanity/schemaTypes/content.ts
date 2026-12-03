// Core content documents: pages, the page-builder block, programs, locations.

export const page = {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule: any) => rule.required(),
    },
    { name: 'seo', title: 'SEO', type: 'seoObject' },
    { name: 'sections', title: 'Sections', type: 'array', of: [{ type: 'sectionBlock' }] },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['draft', 'published', 'archived'], layout: 'radio' },
      initialValue: 'draft',
    },
    { name: 'publishedAt', title: 'Published at', type: 'datetime' },
  ],
  preview: {
    select: { title: 'title', subtitle: 'status' },
  },
};

export const sectionBlock = {
  name: 'sectionBlock',
  title: 'Section',
  type: 'object',
  fields: [
    {
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: ['hero', 'richText', 'cardGrid', 'metrics', 'cta', 'gallery', 'faq'],
      },
    },
    { name: 'heading', title: 'Heading', type: 'string' },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] },
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    { name: 'items', title: 'Items', type: 'array', of: [{ type: 'object', fields: [
      { name: 'heading', title: 'Heading', type: 'string' },
      { name: 'body', title: 'Body', type: 'text' },
    ] }] },
  ],
  preview: {
    select: { title: 'heading', subtitle: 'type' },
  },
};

export const program = {
  name: 'program',
  title: 'Program',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    },
    {
      name: 'type',
      title: 'Type',
      type: 'string',
      options: { list: ['academy', 'bootcamp', 'tech_hub', 'drive'] },
    },
    { name: 'summary', title: 'Summary', type: 'text', rows: 2 },
    { name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'ageRange', title: 'Age range', type: 'string' },
    {
      name: 'locations',
      title: 'Locations',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'location' }] }],
    },
    { name: 'schedule', title: 'Schedule', type: 'string' },
    { name: 'registrationUrl', title: 'Registration URL', type: 'url' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['active', 'coming_soon', 'archived'], layout: 'radio' },
      initialValue: 'active',
    },
    { name: 'heroImage', title: 'Hero image', type: 'image', options: { hotspot: true } },
  ],
};

export const location = {
  name: 'location',
  title: 'Location',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
    },
    { name: 'partner', title: 'Partner organisation', type: 'string' },
    { name: 'address', title: 'Address', type: 'address' },
    { name: 'hours', title: 'Hours', type: 'string' },
    {
      name: 'programs',
      title: 'Programs',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'program' }] }],
    },
    { name: 'mapUrl', title: 'Map URL', type: 'url' },
    { name: 'coordinates', title: 'Coordinates', type: 'geopoint' },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['active', 'coming_soon', 'archived'], layout: 'radio' },
      initialValue: 'active',
    },
  ],
};
