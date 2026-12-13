import './globals.css';
import { HOME_META, SITE_URL, pageMetadata } from '../lib/seo';

const { alternates: _homeCanonical, ...defaults } = pageMetadata(HOME_META);

/* Site-wide defaults. Each page sets its own canonical URL and Open Graph image. */
export const metadata = {
    metadataBase: new URL(SITE_URL),
    ...defaults,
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
            <body className="bg-ink text-white antialiased font-sans">{children}</body>
        </html>
    );
}
