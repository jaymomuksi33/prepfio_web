import { describe, expect, it } from 'vitest';
import { catalogWithPrograms, REAL_CATALOG, REAL_TEAS } from '@/modules/catalog/__fixtures__';
import {
  buildServiceAvailability,
  programForService,
  serviceOfSlug,
  SERVICE_PROGRAM_SLUGS,
} from '../service-availability';

/** The app today: ATI TEAS 7 is the only published program. */
const today = buildServiceAvailability(REAL_CATALOG);

describe('what the app runs today (only ATI TEAS 7)', () => {
  it('sells TEAS and its pre-nursing hub, and nothing else', () => {
    expect(today.source).toBe('live');
    expect(today.isCourseLive('teas-7')).toBe(true);
    expect(today.isCourseLive('pre-nursing')).toBe(true);
    for (const slug of ['hesi-a2', 'nursing-school', 'nclex-rn', 'nclex-pn', 'fnp', 'agnp', 'pmhnp', 'ccrn', 'nurse-practitioner'] as const) {
      expect(today.isCourseLive(slug)).toBe(false);
    }
  });

  it('hides the routes of the services it does not run, and only those', () => {
    expect(today.isHiddenServicePath('/nclex-rn')).toBe(true);
    expect(today.isHiddenServicePath('/nclex-pn/')).toBe(true);
    expect(today.isHiddenServicePath('/nclex')).toBe(true);
    expect(today.isHiddenServicePath('/pre-nursing/hesi-a2')).toBe(true);
    expect(today.isHiddenServicePath('/nurse-practitioner/anything-new')).toBe(true);
    expect(today.isHiddenServicePath('/ccrn?ref=nav#top')).toBe(true);

    expect(today.isHiddenServicePath('/pre-nursing')).toBe(false);
    expect(today.isHiddenServicePath('/pre-nursing/teas-7')).toBe(false);
    expect(today.isHiddenServicePath('/pricing')).toBe(false);
    expect(today.isHiddenServicePath('/blog/nclex-rn-study-plan')).toBe(false);
    expect(today.isHiddenServicePath('/')).toBe(false);
  });

  it('hides the exam entries of the CMS for services it does not run', () => {
    expect(today.isHiddenServiceSlug('teas')).toBe(false);
    for (const slug of ['nclex', 'hesi', 'fnp', 'ccrn', 'nclex-rn']) {
      expect(today.isHiddenServiceSlug(slug)).toBe(true);
    }
    expect(today.isHiddenServiceSlug('some-new-exam')).toBe(false);
  });

  it('hides testimonials that name a service it does not run', () => {
    for (const label of ['NCLEX-RN', 'NCLEX RN', 'NCLEX-PN', 'NCLEX', 'HESI A2', 'FNP Boards', 'CCRN', 'Nurse Practitioner']) {
      expect(today.isHiddenServiceExamLabel(label), label).toBe(true);
    }
    for (const label of ['TEAS 7', 'ATI TEAS', 'Pre-nursing', '']) {
      expect(today.isHiddenServiceExamLabel(label), label).toBe(false);
    }
  });
});

describe('when programs are published in the app', () => {
  it('brings a service back the moment its program is published', () => {
    const availability = buildServiceAvailability(catalogWithPrograms('ati-teas-7', 'nclex-rn'));

    expect(availability.isCourseLive('nclex-rn')).toBe(true);
    expect(availability.isHiddenServicePath('/nclex-rn')).toBe(false);
    expect(availability.isHiddenServiceExamLabel('NCLEX-RN')).toBe(false);
    expect(availability.isCourseLive('nclex-pn')).toBe(false);
  });

  it('lights the NCLEX hub only when both its exams are live', () => {
    expect(buildServiceAvailability(catalogWithPrograms('nclex-rn')).isCourseLive('nclex-rn')).toBe(true);
    expect(buildServiceAvailability(catalogWithPrograms('nclex-rn')).isHiddenServicePath('/nclex')).toBe(true);
    expect(buildServiceAvailability(catalogWithPrograms('nclex-rn', 'nclex-pn')).isHiddenServicePath('/nclex')).toBe(false);
  });

  it('hides everything when the app runs nothing', () => {
    const none = buildServiceAvailability({ ...REAL_CATALOG, programs: [] });

    expect(none.source).toBe('live');
    expect(none.isCourseLive('teas-7')).toBe(false);
    expect(none.isCourseLive('pre-nursing')).toBe(false);
    expect(none.isHiddenServicePath('/pre-nursing/teas-7')).toBe(true);
  });

  it('does not take a program with a different slug for a service', () => {
    expect(buildServiceAvailability(catalogWithPrograms('ati-teas-8')).isCourseLive('teas-7')).toBe(false);
  });

  it('knows a program slug for every service that has a page of its own', () => {
    const leaves = Object.entries(SERVICE_PROGRAM_SLUGS).filter(([service]) => !['pre-nursing', 'nurse-practitioner', 'nclex'].includes(service));

    expect(leaves.every(([, slugs]) => slugs.length > 0)).toBe(true);
  });
});

describe('when the app has never been reachable', () => {
  const unknown = buildServiceAvailability(null);

  it('keeps showing what the site showed before it asked: only the nurse practitioner and CCRN services are hidden', () => {
    expect(unknown.source).toBe('fallback');
    for (const slug of ['nurse-practitioner', 'fnp', 'agnp', 'pmhnp', 'ccrn'] as const) {
      expect(unknown.isCourseLive(slug)).toBe(false);
    }
    for (const slug of ['teas-7', 'hesi-a2', 'nclex-rn', 'nclex-pn', 'pre-nursing', 'nursing-school'] as const) {
      expect(unknown.isCourseLive(slug)).toBe(true);
    }
    expect(unknown.isHiddenServicePath('/ccrn')).toBe(true);
    expect(unknown.isHiddenServicePath('/nclex-rn')).toBe(false);
    expect(unknown.isHiddenServiceExamLabel('FNP Boards')).toBe(true);
    expect(unknown.isHiddenServiceExamLabel('NCLEX-RN')).toBe(false);
  });
});

describe('programForService', () => {
  it('finds the program behind a service, and behind the hub that holds it', () => {
    expect(programForService(REAL_CATALOG, 'teas-7')).toBe(REAL_TEAS);
    expect(programForService(REAL_CATALOG, 'pre-nursing')).toBe(REAL_TEAS);
  });

  it('is null for a service with no published program, and when the app is unknown', () => {
    expect(programForService(REAL_CATALOG, 'nclex-rn')).toBeNull();
    expect(programForService(REAL_CATALOG, 'nclex')).toBeNull();
    expect(programForService(null, 'teas-7')).toBeNull();
  });
});

describe('serviceOfSlug', () => {
  it('maps the short slugs of CMS exams and passes course slugs through', () => {
    expect(serviceOfSlug('teas')).toBe('teas-7');
    expect(serviceOfSlug('hesi')).toBe('hesi-a2');
    expect(serviceOfSlug('nclex')).toBe('nclex');
    expect(serviceOfSlug('ccrn')).toBe('ccrn');
    expect(serviceOfSlug('unheard-of')).toBeNull();
  });
});
