import './globals.css';
import { HOME_META, JsonLd, SITE_URL, organizationJsonLd, pageMetadata } from '../lib/seo';
import { COMPANY } from '../lib/site';

const { alternates: _homeCanonical, ...defaults } = pageMetadata(HOME_META);

/* Site-wide defaults. Each page sets its own title, description, canonical URL and Open Graph card. */
export const metadata = {
    metadataBase: new URL(SITE_URL),
    ...defaults,
    applicationName: 'NetSepio',
    authors: [{ name: COMPANY.name, url: SITE_URL }],
    creator: COMPANY.name,
    publisher: COMPANY.name,
    manifest: '/manifest.json',
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    icons: {
        icon: '/images/Logo.png',
        apple: '/logo192.png',
    },
};

export const viewport = {
    themeColor: '#040915',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-ink text-white antialiased font-sans">
                <JsonLd data={organizationJsonLd} />
                {children}
            </body>
        </html>
    );
}
