import { ALL_PAGES, SITE_URL } from '../lib/seo';

export const dynamic = 'force-static';

const LEGAL = new Set(['/privacy.html', '/terms.html']);

export default function sitemap() {
    const lastModified = new Date();
    return ALL_PAGES.map(({ path }) => ({
        url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
        lastModified,
        changeFrequency: LEGAL.has(path) ? 'yearly' : 'monthly',
        priority: path === '/' ? 1 : LEGAL.has(path) ? 0.3 : 0.8,
    }));
}
