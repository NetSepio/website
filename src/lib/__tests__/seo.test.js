import fs from 'node:fs';
import path from 'node:path';
import { EREBRUS_META, HOME_META, MISSION_META, SOTREUS_META, pageMetadata } from '../seo';
import sitemap from '../../app/sitemap';

const pages = [HOME_META, MISSION_META, EREBRUS_META, SOTREUS_META];

describe('pageMetadata', () => {
  it('builds a full Open Graph and Twitter card for a page', () => {
    const meta = pageMetadata(EREBRUS_META);
    expect(meta.openGraph).toMatchObject({
      title: EREBRUS_META.title,
      url: '/erebrus',
      siteName: 'NetSepio',
      type: 'website',
      images: [{ url: '/images/og/erebrus.png', width: 1200, height: 630 }],
    });
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image', site: '@netsepio', images: ['/images/og/erebrus.png'] });
  });

  it('gives every page its own image, and each image file exists', () => {
    const images = pages.map((p) => p.image);
    expect(new Set(images).size).toBe(pages.length);
    images.forEach((image) => {
      expect(fs.existsSync(path.join(process.cwd(), 'public', image))).toBe(true);
    });
  });

  it('keeps descriptions within search snippet length', () => {
    pages.forEach((p) => expect(p.description.length).toBeLessThanOrEqual(230));
  });
});

describe('sitemap', () => {
  it('lists the home, mission and product pages', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toEqual(expect.arrayContaining([
      'https://netsepio.com',
      'https://netsepio.com/mission',
      'https://netsepio.com/erebrus',
      'https://netsepio.com/sotreus',
    ]));
  });
});
