import { describe, expect, it, vi } from 'vitest';
import { REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import { buildServiceAvailability } from '@/modules/courses/lib/service-availability';
import { withAvailability } from '@/modules/globals/lib/with-availability';
import type { SiteGlobals } from '@/modules/globals/types';
import { HIDDEN_PAGES, hiddenPageRedirects, isHiddenPage, standInFor } from '../hidden-pages';

const HIDDEN = ['/pricing', '/courses', '/pre-nursing', '/for-schools', '/questions', '/affiliates', '/ccrn', '/nclex', '/nclex-pn', '/nurse-practitioner', '/nursing-school'];

/** Every address the design links to, as the site writes it, and those kept for reasons of their own. */
const SHOWN = ['/', '/about', '/fio-method', '/pre-nursing/teas-7', '/pre-nursing/teas-7/free-practice-test', '/pre-nursing/teas-7/science-curriculum', '/pre-nursing/hesi-a2', '/pre-nursing/hesi-a2/practice', '/nclex-rn', '/nclex-rn/practice', '/blog', '/free-diagnostic', '/privacy', '/terms', '/refund', '/cookie-policy', '/accessibility'];

describe('the pages the approved design does not include', () => {
  it('are these, each with a shown page to send people to', () => {
    expect(HIDDEN_PAGES.map((page) => page.path)).toEqual(HIDDEN);
    for (const page of HIDDEN_PAGES) expect(isHiddenPage(page.instead)).toBe(false);
  });

  it('are matched exactly, so the pages beneath them stay shown', () => {
    expect(isHiddenPage('/pricing#plans')).toBe(true);
    expect(isHiddenPage('/courses/?ref=nav')).toBe(true);
    expect(isHiddenPage('/for-schools#ccrn-reimbursement')).toBe(true);
    expect(isHiddenPage('/nurse-practitioner/fnp')).toBe(true);
    for (const shown of [...SHOWN, '#pricing', 'https://study.prepfio.com/register']) {
      expect(isHiddenPage(shown)).toBe(false);
    }
  });

  it('redirect only for now, so search engines keep them for the day they return', () => {
    expect(hiddenPageRedirects()).toContainEqual({ source: '/pricing', destination: '/#pricing', permanent: false });
    expect(hiddenPageRedirects()).toContainEqual({ source: '/nurse-practitioner/:path+', destination: '/', permanent: false });
    expect(hiddenPageRedirects()).toHaveLength(HIDDEN.length + 1);
  });

  it('are replaced as the destination of older addresses', () => {
    expect(standInFor('/questions')).toBe('/free-diagnostic');
    expect(standInFor('/blog')).toBe('/blog');
  });

  it('are left out of the navigation and footer', () => {
    const links = [...HIDDEN, '/pre-nursing/teas-7'].map((href) => ({ label: href, href }));
    const globals: SiteGlobals = {
      brand: { name: 'PrepFio', mark: 'P', tagline: '', contactEmail: '' },
      nav: links,
      courseMenu: {
        groups: [{ label: 'Pre-Nursing', icon: 'book', hubHref: '/pre-nursing', links: links.map((link) => ({ ...link, meta: '' })) }],
        featured: { eyebrow: '', href: '', title: '', titleAccent: '', description: '', ctaLabel: '' },
      },
      hero: { eyebrow: '', headline: '', headlineAccent: '', subheadline: '', primaryCta: '', secondaryCta: '', secondaryHref: '', trust: [] },
      footer: { description: '', legal: '', social: [], columns: [{ title: 'More', links }] },
      tracking: { gtmId: '', ga4Id: '', metaPixelId: '' },
    };
    const shown = withAvailability(globals, buildServiceAvailability(REAL_CATALOG));

    expect(shown.nav.map((link) => link.href)).toEqual(['/pre-nursing/teas-7']);
    expect(shown.footer.columns[0].links.map((link) => link.href)).toEqual(['/pre-nursing/teas-7']);
    expect(shown.courseMenu.groups[0].hubHref).toBe('');
  });

  it('are what no older address leads to', async () => {
    vi.stubEnv('STATAMIC_BASE', 'https://cms.example.test');
    vi.stubEnv('NEXT_PUBLIC_APP_URL', 'https://study.example.test');
    const config = (await import('../../../../../next.config')).default;
    const redirects = (await config.redirects?.()) ?? [];

    for (const rule of redirects.filter((entry) => !isHiddenPage(entry.source.replace(/\/:.*$/, '')))) {
      expect(isHiddenPage(rule.destination)).toBe(false);
    }
    expect(redirects).toContainEqual({ source: '/affiliates', destination: '/about', permanent: false });
    vi.unstubAllEnvs();
  });
});
