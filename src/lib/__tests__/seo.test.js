import fs from 'node:fs';
import path from 'node:path';
import { ALL_PAGES, EREBRUS_META, erebrusJsonLd, organizationJsonLd, pageMetadata, sotreusJsonLd } from '../seo';
import sitemap from '../../app/sitemap';

describe('pageMetadata', () => {
  it('builds a full Open Graph and Twitter card for a page', () => {
    const meta = pageMetadata(EREBRUS_META);
    expect(meta.alternates.canonical).toBe('/erebrus');
    expect(meta.openGraph).toMatchObject({
      title: EREBRUS_META.title,
      url: '/erebrus',
      siteName: 'NetSepio',
      type: 'website',
      images: [{ url: '/images/og/erebrus.png', width: 1200, height: 630 }],
    });
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image', site: '@netsepio', creator: '@netsepio' });
    expect(meta.twitter.images[0]).toEqual({ url: '/images/og/erebrus.png', alt: EREBRUS_META.imageAlt });
  });

  it('covers every page with a unique title, URL and image that exists', () => {
    expect(ALL_PAGES.map((p) => p.path)).toEqual(['/', '/mission', '/erebrus', '/sotreus', '/privacy.html', '/terms.html']);
    ['title', 'path', 'image'].forEach((key) => {
      expect(new Set(ALL_PAGES.map((p) => p[key])).size).toBe(ALL_PAGES.length);
    });
    ALL_PAGES.forEach((p) => {
      expect(fs.existsSync(path.join(process.cwd(), 'public', p.image))).toBe(true);
      expect(p.imageAlt).toBeTruthy();
    });
  });

  it('keeps titles and descriptions within search-result lengths', () => {
    ALL_PAGES.forEach((p) => {
      expect(p.title.length).toBeLessThanOrEqual(70);
      expect(p.description.length).toBeGreaterThanOrEqual(90);
      expect(p.description.length).toBeLessThanOrEqual(160);
    });
  });

  it('never mentions ClawBrick', () => {
    expect(JSON.stringify(ALL_PAGES)).not.toMatch(/clawbrick/i);
  });
});

describe('structured data', () => {
  it('describes NetSepio LLC with its address and profiles', () => {
    const [org, site] = organizationJsonLd['@graph'];
    expect(org).toMatchObject({ '@type': 'Organization', legalName: 'NetSepio LLC', url: 'https://netsepio.com' });
    expect(org.address).toMatchObject({ '@type': 'PostalAddress', addressLocality: 'Tbilisi', addressCountry: 'GE' });
    expect(org.sameAs).toContain('https://x.com/netsepio');
    expect(site['@type']).toBe('WebSite');
  });

  it('describes each product as a software application published by NetSepio', () => {
    expect(erebrusJsonLd).toMatchObject({ '@type': 'SoftwareApplication', name: 'Erebrus', url: 'https://erebrus.io/' });
    expect(sotreusJsonLd).toMatchObject({ '@type': 'SoftwareApplication', name: 'Sotreus', operatingSystem: 'Android' });
    expect(erebrusJsonLd.publisher['@id']).toBe(organizationJsonLd['@graph'][0]['@id']);
  });
});

describe('sitemap', () => {
  it('lists every page with a last-modified date', () => {
    const entries = sitemap();
    expect(entries.map((e) => e.url)).toEqual([
      'https://netsepio.com',
      'https://netsepio.com/mission',
      'https://netsepio.com/erebrus',
      'https://netsepio.com/sotreus',
      'https://netsepio.com/privacy.html',
      'https://netsepio.com/terms.html',
    ]);
    entries.forEach((e) => expect(e.lastModified).toBeInstanceOf(Date));
  });
});
