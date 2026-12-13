import { ALIASES, normalizePath, resolveLostPath, sealPath } from '../notFound';
import { ALL_PAGES } from '../seo';

describe('normalizePath', () => {
  it('lower-cases, collapses slashes and drops trailing slashes', () => {
    expect(normalizePath('/Erebrus/')).toBe('/erebrus');
    expect(normalizePath('//privacy.html//')).toBe('/privacy.html');
    expect(normalizePath('/')).toBe('/');
  });

  it('decodes escaped characters and survives bad escapes', () => {
    expect(normalizePath('/Sotreus%2F')).toBe('/sotreus');
    expect(normalizePath('/%E0%A4%A')).toBe('/%e0%a4%a');
  });
});

describe('resolveLostPath', () => {
  it('sends a different case or a trailing slash to the real page', () => {
    expect(resolveLostPath('/Erebrus')).toEqual({ redirect: '/erebrus' });
    expect(resolveLostPath('/sotreus/')).toEqual({ redirect: '/sotreus' });
    expect(resolveLostPath('/privacy.html/')).toEqual({ redirect: '/privacy.html' });
  });

  it('sends old and common addresses to the page they mean', () => {
    expect(resolveLostPath('/privacy')).toEqual({ redirect: '/privacy.html' });
    expect(resolveLostPath('/terms')).toEqual({ redirect: '/terms.html' });
    expect(resolveLostPath('/tos')).toEqual({ redirect: '/terms.html' });
    expect(resolveLostPath('/about')).toEqual({ redirect: '/mission' });
  });

  it('never redirects a page to itself', () => {
    expect(resolveLostPath('/erebrus')).toEqual({});
  });

  it('suggests the page a deeper address starts with', () => {
    expect(resolveLostPath('/erebrus/download')).toEqual({ suggestion: '/erebrus' });
    expect(resolveLostPath('/privacy/cookies')).toEqual({ suggestion: '/privacy.html' });
  });

  it('suggests the closest page for a typo', () => {
    expect(resolveLostPath('/erebus')).toEqual({ suggestion: '/erebrus' });
    expect(resolveLostPath('/sotrues')).toEqual({ suggestion: '/sotreus' });
    expect(resolveLostPath('/misson/team')).toEqual({ suggestion: '/mission' });
  });

  it('suggests nothing when no page is close, and never guesses home', () => {
    expect(resolveLostPath('/clawbrick')).toEqual({});
    expect(resolveLostPath('/some/old-link')).toEqual({});
  });

  it('only points at pages that exist', () => {
    const paths = ALL_PAGES.map((page) => page.path);
    Object.values(ALIASES).forEach((target) => expect(paths).toContain(target));
  });
});

describe('sealPath', () => {
  it('replaces the first characters with hex and keeps the rest', () => {
    const sealed = sealPath('/missing', 3);
    expect(sealed).toHaveLength(8);
    expect(sealed.slice(0, 3)).toMatch(/^[0-9a-f]{3}$/);
    expect(sealed.slice(3)).toBe('ssing');
  });

  it('seals the whole address by default, the same way every time', () => {
    expect(sealPath('/missing')).toMatch(/^[0-9a-f]{8}$/);
    expect(sealPath('/missing')).toBe(sealPath('/missing'));
  });
});
