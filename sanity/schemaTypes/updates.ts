// Updates: events and posts. Event.status is DERIVED at read time, never stored
// (FR-08) — that is what stops past events appearing under "Upcoming".

export const event = {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (rule: any) => rule.required() },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
    },
    { name: 'start', title: 'Starts at', type: 'datetime', validation: (rule: any) => rule.required() },
    {
      name: 'end',
      title: 'Ends at',
      type: 'datetime',
      // REQUIRED. The live site has an event reading "8:28 AM -" with no end time;
      // making this mandatory in the schema prevents that class of bug.
      validation: (rule: any) => rule.required(),
    },
    { name: 'location', title: 'Location', type: 'reference', to: [{ type: 'location' }] },
    { name: 'program', title: 'Program', type: 'reference', to: [{ type: 'program' }] },
    { name: 'description', title: 'Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'registrationUrl', title: 'Registration URL', type: 'url' },
    { name: 'heroImage', title: 'Hero image', type: 'image', options: { hotspot: true } },
  ],
  preview: {
    select: { title: 'title', subtitle: 'start' },
  },
};

export const post = {
  name: 'post',
  title: 'Post',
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
    { name: 'excerpt', title: 'Excerpt', type: 'text', rows: 2 },
    { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] },
    { name: 'author', title: 'Author', type: 'reference', to: [{ type: 'teamMember' }] },
    { name: 'categories', title: 'Categories', type: 'array', of: [{ type: 'string' }] },
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      validation: (rule: any) => rule.required(),
    },
    { name: 'heroImage', title: 'Hero image', type: 'image', options: { hotspot: true } },
    { name: 'seo', title: 'SEO', type: 'seoObject' },
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'newest',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'publishedAt' },
  },
};
