import { siteSettings } from './site';
import { page, sectionBlock, program, location } from './content';
import { event, post } from './updates';
import { teamMember, sponsor, testimonial } from './people';
import { product, metric } from './commerce';
import { bookingPackage, availabilityWindow } from './booking';
import { booking } from './bookingRecord';
import { form } from './form';
import { seoObject, address, formField } from './shared';

/**
 * All schema types. Mirrors spec/content-model.yaml (19 types).
 * These are plain objects — add the Studio packages (`sanity`, `@sanity/vision`)
 * and a sanity.config.ts to run the Studio against project pz57gj4b.
 */
export const schemaTypes = [
  // singletons + documents
  siteSettings,
  page,
  program,
  location,
  event,
  post,
  teamMember,
  sponsor,
  testimonial,
  product,
  metric,
  bookingPackage,
  availabilityWindow,
  booking,
  form,
  // objects
  sectionBlock,
  seoObject,
  address,
  formField,
];
