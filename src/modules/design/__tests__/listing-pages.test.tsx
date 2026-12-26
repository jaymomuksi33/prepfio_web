import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { REAL_CATALOG } from '@/modules/catalog/__fixtures__';
import type { LiveCatalog } from '@/modules/catalog/types';
import type { AffiliatesPage, ForSchoolsPage } from '@/modules/pages/types';
import { CoursesView, PreNursingView, PricingView } from '../components/listing/catalog-views';
import { AffiliatesView, SchoolsView } from '../components/listing/partner-views';
import { QuestionsView } from '../components/listing/questions-view';

vi.mock('@/modules/core/lib/env', () => ({ SITE_URL: 'https://prepfio.com', ENV: {} }));
vi.mock('@/modules/core/lib/routes', () => ({ appUrls: { register: 'https://study.example.test/register' }, routes: { freeDiagnostic: '/free-diagnostic' } }));

const UNPROVEN = /94%|120k|120,000|412,000|students passed|money-back|first-try|4\.8★/i;
const TEAS = REAL_CATALOG.programs.filter((program) => program.slug === 'ati-teas-7');
const PLAN = { name: 'Monthly', description: null, price: '$29.00', features: [], interval: '1 month', checkout_url: 'https://study.example.test/checkout/1' };
const catalog = (plans: LiveCatalog['programs'][number]['plans']): LiveCatalog => ({ ...REAL_CATALOG, programs: TEAS.map((program) => ({ ...program, plans })) });

const SCHOOLS: ForSchoolsPage = {
  meta: { title: 't', description: 'd' },
  hero: { eyebrow: 'e', h1: 'For nursing', h1Accent: 'programs.', lead: 'Cohort preparation.', primaryLabel: 'Talk to us', primaryHref: '#contact', secondaryLabel: 'Pilot', secondaryHref: '#pilot', stats: [{ value: '94%', label: 'first-try pass' }] },
  valueProps: { eyebrow: 'e', headline: 'What a', headlineAccent: 'program gets', items: [{ icon: 'chart', title: 'Cohort view', body: 'See progress.' }] },
  process: { eyebrow: 'e', headline: 'How a', headlineAccent: 'pilot runs', lead: 'Three steps.', steps: [{ step: '1', title: 'Scope', body: 'Agree the cohort.' }] },
  trust: { items: [{ icon: 'shield', tone: 'success', title: 'Privacy', body: 'Data stays yours.' }] },
  contact: { eyebrow: 'e', headline: 'Start a', headlineAccent: 'pilot', body: 'Write to us.', footnote: 'We reply.', emailLabel: 'Email us', emailHref: 'mailto:schools@example.test', secondaryLabel: 'Home', secondaryHref: '/' },
};

const AFFILIATES: AffiliatesPage = {
  meta: { title: 't', description: 'd' },
  hero: { eyebrow: 'e', h1: 'Share', h1Accent: 'PrepFio.', lead: 'Recommend what you use.', primaryLabel: 'Apply', primaryHref: '#apply', secondaryLabel: 'How', secondaryHref: '#how-it-works', perks: [{ icon: 'mail', label: 'Support', body: 'Real people.' }] },
  whoFor: { eyebrow: 'e', headline: 'Who it is', headlineAccent: 'for', personas: [{ icon: 'users', title: 'Creators', body: 'Nursing creators.' }] },
  how: { eyebrow: 'e', headline: 'How it', headlineAccent: 'works', steps: [{ step: '1', title: 'Apply', body: 'Tell us about you.' }] },
  fairPrint: { heading: 'Fair print', items: [{ bold: 'No spam.', body: 'Ever.' }] },
  final: { headline: 'Ready to', headlineAccent: 'apply', body: 'Write to us.', emailLabel: 'Email us', emailHref: 'mailto:partners@example.test', secondaryLabel: 'Home', secondaryHref: '/' },
};

const pages = {
  pricing: <PricingView catalog={catalog([PLAN])} />,
  courses: <CoursesView catalog={catalog([])} />,
  preNursing: <PreNursingView catalog={catalog([])} />,
  schools: <SchoolsView page={SCHOOLS} />,
  affiliates: <AffiliatesView page={AFFILIATES} />,
  questions: <QuestionsView catalog={catalog([])} />,
};

describe('the hidden pages, in the approved design', () => {
  it.each(Object.entries(pages))('%s is laid out as the design lays out a page', (_name, page) => {
    const html = renderToStaticMarkup(page);

    expect(html).toContain('class="pfd-exam"');
    expect(html).toContain('aria-label="Breadcrumb"');
    expect(html).toContain('<h1>');
    expect(html).toContain('class="final"');
    expect(html).not.toMatch(UNPROVEN);
  });

  it.each([pages.pricing, pages.courses, pages.preNursing, pages.questions])('markets only the exams the app publishes', (page) => {
    const html = renderToStaticMarkup(page);

    expect(html).toContain('TEAS');
    expect(html).not.toMatch(/NCLEX|HESI/);
  });

  it('prices only the plans on sale in the app', () => {
    const html = renderToStaticMarkup(pages.pricing);

    expect(html).toContain('href="https://study.example.test/checkout/1"');
    expect(html).toContain('$29');
    expect(renderToStaticMarkup(<PricingView catalog={catalog([])} />)).not.toContain('id="pricing"');
  });

  it('gives the trust points no made-up heading', () => {
    expect(renderToStaticMarkup(pages.schools)).not.toContain('·');
  });

  it('teaches Find, Identify, Optimize on the questions page', () => {
    const html = renderToStaticMarkup(pages.questions);

    for (const step of ['>Find<', '>Identify<', '>Optimize<']) expect(html).toContain(step);
    expect(html).not.toContain('Interpret');
  });
});
