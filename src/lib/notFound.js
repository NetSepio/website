import { ALL_PAGES } from './seo';

/*
 * Helps the 404 page find where a visitor meant to go. GitHub Pages serves 404.html for any unknown
 * address, so this runs in the browser with the address that was asked for.
 */

const ROUTES = ALL_PAGES.map((page) => page.path);

/* Old or common addresses that clearly mean one page: the 404 page sends visitors straight there. */
export const ALIASES = {
    '/home': '/',
    '/about': '/mission',
    '/privacy': '/privacy.html',
    '/privacy-policy': '/privacy.html',
    '/privacypolicy': '/privacy.html',
    '/terms': '/terms.html',
    '/terms-of-use': '/terms.html',
    '/termsofuse': '/terms.html',
    '/terms-of-service': '/terms.html',
    '/tos': '/terms.html',
    '/mobile': '/erebrus',
    '/nodeform': '/erebrus',
};

const decode = (value) => {
    try {
        return decodeURIComponent(value);
    } catch {
        return value;
    }
};

/* Lower case, single slashes, no trailing slash. */
export const normalizePath = (pathname = '/') => {
    const clean = decode(pathname).toLowerCase().replace(/\/{2,}/g, '/').replace(/\/+$/, '');
    return clean.startsWith('/') ? clean : `/${clean}`;
};

const distance = (a, b) => {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
        let prev = row[0];
        row[0] = i;
        for (let j = 1; j <= b.length; j++) {
            const keep = row[j];
            row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
            prev = keep;
        }
    }
    return row[b.length];
};

const exactTarget = (path) => {
    if (ROUTES.includes(path)) return path;
    return ALIASES[path] ?? ALIASES[path.replace(/\.html$/, '')] ?? null;
};

/*
 * Returns { redirect } when the address clearly means one page (a different case, a trailing slash or
 * an old address), { suggestion } when it looks like a typo of one, or {} when nothing is close.
 */
export function resolveLostPath(pathname) {
    const clean = normalizePath(pathname);
    const exact = exactTarget(clean);
    if (exact) return exact === pathname ? {} : { redirect: exact };

    const first = `/${clean.split('/')[1] ?? ''}`.replace(/\.html$/, '');
    if (first === '/') return {};
    const fromFirst = exactTarget(first);
    if (fromFirst) return { suggestion: fromFirst };

    const candidates = [
        ...ROUTES.filter((route) => route !== '/').map((route) => [route.replace(/\.html$/, ''), route]),
        // "Back to home" is always offered, so home is never suggested as a guess.
        ...Object.entries(ALIASES).filter(([, target]) => target !== '/'),
    ];
    let best = null;
    for (const [key, target] of candidates) {
        const d = distance(first, key);
        if (!best || d < best.d) best = { d, target };
    }
    const allowed = Math.max(1, Math.floor(first.length / 4));
    return best && best.d <= allowed ? { suggestion: best.target } : {};
}

const HEX = '0123456789abcdef';

/* A fake ciphertext for the address: the first `count` characters are replaced with hex. */
export const sealPath = (path, count = path.length) =>
    Array.from(path, (ch, i) => (i < count ? HEX[(ch.charCodeAt(0) * 7 + i * 13) % 16] : ch)).join('');
