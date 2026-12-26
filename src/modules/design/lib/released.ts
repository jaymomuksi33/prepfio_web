import type { LiveCatalog } from '@/modules/catalog/types';
import { programForService, type ServiceKey } from '@/modules/courses/lib/service-availability';

/** The exams that have been released, assumed while the app has never been reachable. */
const RELEASED_WITHOUT_AN_ANSWER: ReadonlySet<ServiceKey> = new Set<ServiceKey>(['teas-7', 'hesi-a2']);

/** Whether a designed page may market a service: the app publishes its program. */
export function isReleased(catalog: LiveCatalog | null, service: ServiceKey): boolean {
  return catalog === null ? RELEASED_WITHOUT_AN_ANSWER.has(service) : programForService(catalog, service) !== null;
}
