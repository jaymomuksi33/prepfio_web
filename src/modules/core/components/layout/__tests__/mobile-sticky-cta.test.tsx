import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { MobileStickyCTA } from '../mobile-sticky-cta';

const location = vi.hoisted(() => ({ pathname: '/' }));

vi.mock('next/navigation', () => ({ usePathname: () => location.pathname }));
vi.mock('@/modules/landing/components/signup-modal/signup-trigger', () => ({
  SignupTrigger: () => <button type="button">Get started free</button>,
}));

function at(pathname: string): string {
  location.pathname = pathname;

  return renderToStaticMarkup(<MobileStickyCTA />);
}

describe('the floating signup button', () => {
  it('floats on an ordinary page', () => {
    expect(at('/pricing')).toContain('Get started free');
  });

  it.each(['/', '/about', '/fio-method'])('stays off the designed page %s, which has its own calls to action', (pathname) => {
    expect(at(pathname)).toBe('');
  });

  it('stays off the diagnostic, where it would cover the answers and lose them on a tap', () => {
    expect(at('/free-diagnostic')).toBe('');
  });
});
