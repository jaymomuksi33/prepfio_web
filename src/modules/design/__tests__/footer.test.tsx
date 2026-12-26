import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import { REAL_PRACTICE } from '@/modules/practice/__fixtures__';
import { DesignFooter } from '../components/design-footer';
import { footerColumns } from '../lib/footer-links';

const hrefs = (columns: ReturnType<typeof footerColumns>) => columns.flatMap((column) => column.links.map((link) => link.href));

describe('the footer links', () => {
  const live = footerColumns({ catalog: REAL_CATALOG, practice: REAL_PRACTICE, contactEmail: 'help@prepfio.com' });

  it('has the four columns of the design', () => {
    expect(live.map((column) => column.title)).toEqual(['Exam Preparation', 'Learning', 'Company', 'Legal']);
  });

  it('markets only the exams the app has published', () => {
    expect(hrefs(live)).toContain('/pre-nursing/teas-7');
    expect(hrefs(live)).not.toContain('/pre-nursing/hesi-a2');
    expect(hrefs(live)).not.toContain('/nclex-rn');

    const all = hrefs(footerColumns({ catalog: catalogWithPrograms('ati-teas-7', 'hesi-a2', 'nclex-rn'), practice: [], contactEmail: '' }));
    expect(all).toEqual(expect.arrayContaining(['/pre-nursing/teas-7', '/pre-nursing/hesi-a2', '/nclex-rn']));
  });

  it('does not guess that an unreleased exam is open while the app cannot be reached', () => {
    const unknown = hrefs(footerColumns({ catalog: null, practice: [], contactEmail: '' }));

    expect(unknown).toContain('/pre-nursing/teas-7');
    expect(unknown).not.toContain('/nclex-rn');
  });

  it('offers free practice and pricing only while there are some', () => {
    expect(hrefs(live)).toContain('/pre-nursing/teas-7/free-practice-test');
    expect(hrefs(live)).toContain('/#pricing');

    const without = hrefs(footerColumns({ catalog: catalogWithPrograms('hesi-a2'), practice: [], contactEmail: '' }));
    expect(without).not.toContain('/pre-nursing/teas-7/free-practice-test');
  });

  it('writes to the site contact address, and drops the contact links without one', () => {
    expect(hrefs(live)).toContain('mailto:help@prepfio.com');
    expect(hrefs(footerColumns({ catalog: REAL_CATALOG, practice: [], contactEmail: '' })).join()).not.toContain('mailto:');
  });
});

describe('the footer', () => {
  const markup = renderToStaticMarkup(<DesignFooter columns={footerColumns({ catalog: REAL_CATALOG, practice: [], contactEmail: '' })} year="2026" />);

  it('reads as designed', () => {
    expect(markup).toContain('A complete nursing exam preparation academy built around understanding, practice, and reasoning.');
    expect(markup).toContain('© 2026 PrepFio');
    expect(markup).toContain('ATI and HESI are trademarks of their respective owners. PrepFio is independent.');
    expect(markup).not.toContain('Private design prototype');
    expect(markup).toContain('class="pfd"');
  });

  it('heads its columns one level under the page title, so a page with no section of its own skips none', () => {
    expect(markup.match(/<h[1-6]/g)).toEqual(Array(footerColumns({ catalog: REAL_CATALOG, practice: [], contactEmail: '' }).length).fill('<h2'));
  });
});
