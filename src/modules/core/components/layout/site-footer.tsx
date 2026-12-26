import { fetchLiveCatalog } from '@/modules/catalog/lib/api-client';
import { replaceCurrentYear } from '@/modules/core/lib/year';
import { DesignFooter } from '@/modules/design/components/design-footer';
import { footerColumns } from '@/modules/design/lib/footer-links';
import { fetchSiteGlobals } from '@/modules/globals/lib/api-client';
import { fetchPracticeList } from '@/modules/practice/lib/api-client';

export async function SiteFooter() {
  const [globals, catalog, practice] = await Promise.all([fetchSiteGlobals(), fetchLiveCatalog(), fetchPracticeList()]);

  return (
    <DesignFooter
      columns={footerColumns({ catalog, practice, contactEmail: globals.brand.contactEmail })}
      year={replaceCurrentYear('{year}')}
    />
  );
}
