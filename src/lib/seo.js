import { COMPANY, EREBRUS, SOCIALS, SOTREUS } from './site';

export const SITE_URL = 'https://netsepio.com';

/**
 * Per-page metadata with its own canonical URL, Open Graph card and Twitter card.
 * Next.js replaces (not merges) a parent's openGraph, so every page sets the full object.
 */
export function pageMetadata({ path, title, description, image, imageAlt }) {
    const images = [{ url: image, width: 1200, height: 630, alt: imageAlt, type: 'image/png' }];
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: path,
            siteName: 'NetSepio',
            locale: 'en_US',
            type: 'website',
            images,
        },
        twitter: {
            card: 'summary_large_image',
            site: '@netsepio',
            creator: '@netsepio',
            title,
            description,
            images: [{ url: image, alt: imageAlt }],
        },
    };
}

/* Descriptions stay under ~160 characters so search results show them whole. */
export const HOME_META = {
    path: '/',
    title: 'NetSepio — Sovereignty, security and privacy for the open internet',
    description:
        'NetSepio builds Erebrus, private connectivity that is post-quantum ready, and Sotreus, situational awareness that stays on your device.',
    image: '/images/og/home.png',
    imageAlt: 'NetSepio — Sovereignty. Security. Privacy.',
};

export const MISSION_META = {
    path: '/mission',
    title: 'Our mission — Sovereignty is the foundation | NetSepio',
    description:
        'NetSepio exists to return agency to the people who use the network. Our mission, vision and the principles behind everything we build.',
    image: '/images/og/mission.png',
    imageAlt: 'NetSepio mission — Sovereignty is not a feature. It is the foundation.',
};

export const EREBRUS_META = {
    path: '/erebrus',
    title: 'Erebrus by NetSepio — Private connectivity, post-quantum ready',
    description:
        'VPN, Firewall, Drop and Private AI on a community-run node network. The Erebrus app seals each VPN tunnel key with ML-KEM-768 + X25519.',
    image: '/images/og/erebrus.png',
    imageAlt: 'Erebrus — Private connectivity. Post-quantum ready.',
};

export const SOTREUS_META = {
    path: '/sotreus',
    title: 'Sotreus by NetSepio — Protect the self. Perceive the world.',
    description:
        'See what nearby electronics broadcast, remember what you have encountered, and add airspace and orbital context. All on your device.',
    image: '/images/og/sotreus.png',
    imageAlt: 'Sotreus — Protect the self. Perceive the world.',
};

export const PRIVACY_META = {
    path: '/privacy.html',
    title: 'Privacy Policy | NetSepio',
    description:
        'How NetSepio LLC handles information on netsepio.com: no cookies, no analytics, no trackers. What we receive when you contact us, and your rights.',
    image: '/images/og/privacy.png',
    imageAlt: 'NetSepio Privacy Policy',
};

export const TERMS_META = {
    path: '/terms.html',
    title: 'Terms of Use | NetSepio',
    description:
        'The terms for using netsepio.com, published by NetSepio LLC: acceptable use, intellectual property, disclaimers, liability and governing law.',
    image: '/images/og/terms.png',
    imageAlt: 'NetSepio Terms of Use',
};

export const ALL_PAGES = [HOME_META, MISSION_META, EREBRUS_META, SOTREUS_META, PRIVACY_META, TERMS_META];

/* ---------- Structured data (schema.org JSON-LD) ---------- */

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': ORG_ID,
            name: COMPANY.shortName,
            legalName: COMPANY.name,
            url: SITE_URL,
            logo: `${SITE_URL}/logo512.png`,
            email: COMPANY.email,
            address: { '@type': 'PostalAddress', ...COMPANY.address },
            sameAs: [SOCIALS.x, SOCIALS.linkedin, SOCIALS.github, SOCIALS.discord, SOCIALS.telegram, SOCIALS.substack],
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: 'NetSepio',
            url: SITE_URL,
            inLanguage: 'en',
            publisher: { '@id': ORG_ID },
        },
    ],
};

const app = ({ name, meta, url, operatingSystem, category, downloadUrl }) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description: meta.description,
    url,
    image: `${SITE_URL}${meta.image}`,
    applicationCategory: category,
    operatingSystem,
    downloadUrl,
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: `${SITE_URL}${meta.path}`,
});

export const erebrusJsonLd = app({
    name: 'Erebrus',
    meta: EREBRUS_META,
    url: EREBRUS.site,
    operatingSystem: 'Android, iOS, Windows, Linux',
    category: 'SecurityApplication',
    downloadUrl: EREBRUS.googlePlay,
});

export const sotreusJsonLd = app({
    name: 'Sotreus',
    meta: SOTREUS_META,
    url: SOTREUS.site,
    operatingSystem: 'Android',
    category: 'UtilitiesApplication',
    downloadUrl: SOTREUS.download,
});

/* Renders JSON-LD safely inside a <script> tag. */
export const JsonLd = ({ data }) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
);
