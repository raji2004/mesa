import { profileTabOptions } from '@/lib/options/profile.options';
import { parseAsInteger, parseAsString, parseAsStringLiteral } from 'nuqs';

/** Every piece of state kept in a route's params, so screens and links agree on it. */
export const searchParams = {
  q: parseAsString.withDefault(''),
  week: parseAsInteger.withDefault(0),
  day: parseAsInteger,
  step: parseAsStringLiteral(['details', 'guide']).withDefault('details'),
  tab: parseAsStringLiteral(profileTabOptions.map((o) => o.value)).withDefault('recipes'),
};
