import { SITE_URL } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap() {
    return ['', '/mission', '/erebrus', '/sotreus', '/privacy.html', '/terms.html'].map((path) => ({
        url: `${SITE_URL}${path}`,
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : path.endsWith('.html') ? 0.3 : 0.8,
    }));
}
