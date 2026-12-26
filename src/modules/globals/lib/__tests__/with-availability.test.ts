import { describe, expect, it } from 'vitest';
import { REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import { buildServiceAvailability } from '@/modules/courses/lib/service-availability';
import type { SiteGlobals } from '../../types';
import { withAvailability } from '../with-availability';

const link = (label: string, href: string) => ({ label, href });

const GLOBALS = {
  brand: { name: 'PrepFio', mark: 'P', tagline: '', contactEmail: '' },
  nav: [link('Courses', '/courses'), link('NCLEX', '/nclex'), link('Pricing', '/pricing'), link('About', '/about')],
  courseMenu: {
    groups: [
      { label: 'NCLEX', icon: 'book', hubHref: '/nclex', links: [{ ...link('NCLEX-RN', '/nclex-rn'), meta: '' }] },
      {
        label: 'Pre-Nursing',
        icon: 'book',
        hubHref: '/pre-nursing',
        links: [
          { ...link('TEAS 7', '/pre-nursing/teas-7'), meta: '' },
          { ...link('HESI A2', '/pre-nursing/hesi-a2'), meta: '' },
        ],
      },
      { label: 'Hub only', icon: 'book', hubHref: '/pre-nursing/teas-7', links: [] },
    ],
    featured: { eyebrow: '', href: '', title: '', titleAccent: '', description: '', ctaLabel: '' },
  },
  hero: { eyebrow: '', headline: '', headlineAccent: '', subheadline: '', primaryCta: '', secondaryCta: '', secondaryHref: '', trust: [] },
  footer: {
    description: '',
    legal: '',
    social: [],
    columns: [
      { title: 'NCLEX', links: [link('NCLEX-RN', '/nclex-rn'), link('NCLEX-PN', '/nclex-pn')] },
      { title: 'Pre-Nursing', links: [link('TEAS 7', '/pre-nursing/teas-7'), link('HESI A2', '/pre-nursing/hesi-a2')] },
    ],
  },
  tracking: { gtmId: '', ga4Id: '', metaPixelId: '' },
} satisfies SiteGlobals;

describe('withAvailability (the app runs only ATI TEAS 7)', () => {
  const shown = withAvailability(GLOBALS, buildServiceAvailability(REAL_CATALOG));

  it('leaves links to services the app does not run out of the navigation', () => {
    expect(shown.nav.map((l) => l.label)).toEqual(['About']);
  });

  it('drops a menu group once its links are gone and its hub is hidden, and keeps one whose hub is live', () => {
    expect(shown.courseMenu.groups.map((g) => g.label)).toEqual(['Pre-Nursing', 'Hub only']);
    expect(shown.courseMenu.groups[0]?.links.map((l) => l.label)).toEqual(['TEAS 7']);
  });

  it('drops a footer column left with no link', () => {
    expect(shown.footer.columns.map((c) => c.title)).toEqual(['Pre-Nursing']);
    expect(shown.footer.columns[0]?.links.map((l) => l.label)).toEqual(['TEAS 7']);
  });

  it('changes nothing else', () => {
    expect(shown.brand).toBe(GLOBALS.brand);
    expect(shown.hero).toBe(GLOBALS.hero);
    expect(shown.tracking).toBe(GLOBALS.tracking);
  });

  it('keeps everything the site showed before when the app is unknown, except the nurse practitioner and CCRN services', () => {
    const unknown = withAvailability(GLOBALS, buildServiceAvailability(null));

    expect(unknown.nav.map((l) => l.label)).toEqual(['About']);
    expect(unknown.footer.columns).toHaveLength(2);
  });
});
