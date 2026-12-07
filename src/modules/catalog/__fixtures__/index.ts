import { CatalogResponseSchema, type LiveCatalog, type LiveProgram } from '../types';
import response from './catalog.json';

/**
 * The answer of the real PrepFio app (`GET /api/v1/catalog`, captured from the app running on the production
 * content), parsed by the same schema the site uses.
 */
export const REAL_CATALOG: LiveCatalog = CatalogResponseSchema.parse(response).data;

const teas = REAL_CATALOG.programs[0];
if (!teas) throw new Error('The captured catalog fixture holds no program.');

/** The real ATI TEAS 7 program of that answer. */
export const REAL_TEAS: LiveProgram = teas;

/** A catalog in which the given program slugs are the published ones, each a copy of the real program. */
export function catalogWithPrograms(...slugs: readonly string[]): LiveCatalog {
  return { ...REAL_CATALOG, programs: slugs.map((slug) => ({ ...REAL_TEAS, slug })) };
}
