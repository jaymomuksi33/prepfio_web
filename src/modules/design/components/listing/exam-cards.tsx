import Link from 'next/link';
import type { LiveCatalog } from '@/modules/catalog/types';
import { programForService } from '@/modules/courses/lib/service-availability';
import { EXAM_PAGES, type ExamKey } from '../../lib/exams';
import { isReleased } from '../../lib/released';
import { Heading } from './page-shell';

/** One card for each of the given exams the app publishes, naming the subjects it teaches. */
export function ExamCards({ catalog, exams }: { catalog: LiveCatalog | null; exams: readonly ExamKey[] }) {
  const released = exams.map((key) => EXAM_PAGES[key]).filter((page) => isReleased(catalog, page.service));

  return (
    <section id="exams" className="section wrap">
      <Heading title="Which exam are you preparing for?" />
      <div className="plans">
        {released.map((page) => (
          <article key={page.key}>
            <h3>{page.name}</h3>
            <p>{programForService(catalog, page.service)?.subjects.map((subject) => subject.name).join(', ')}</p>
            <Link className="btn secondary" href={page.path}>Explore {page.short}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
