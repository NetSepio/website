export const SITE_URL = 'https://netsepio.com';

/**
 * Per-page metadata with its own Open Graph and Twitter card.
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
            title,
            description,
            images: [image],
        },
    };
}

export const HOME_META = {
    path: '/',
    title: 'NetSepio — Sovereignty, security and privacy for the open internet',
    description:
        'Sovereignty is not a feature. It is the foundation. NetSepio builds Erebrus, private connectivity that is post-quantum ready, and Sotreus, situational awareness that stays on your device.',
    image: '/images/og/home.png',
    imageAlt: 'NetSepio — Sovereignty. Security. Privacy.',
};

export const EREBRUS_META = {
    path: '/erebrus',
    title: 'Erebrus by NetSepio — Private connectivity, post-quantum ready',
    description:
        'Erebrus seals each VPN tunnel key with ML-KEM-768 + X25519, so traffic recorded today stays sealed later. VPN, Firewall, Drop and Private AI on a community-run node network you can run yourself.',
    image: '/images/og/erebrus.png',
    imageAlt: 'Erebrus — Private connectivity. Post-quantum ready.',
};

export const SOTREUS_META = {
    path: '/sotreus',
    title: 'Sotreus by NetSepio — Protect the self. Perceive the world.',
    description:
        'Sotreus is a private instrument for the space around you: see what nearby electronics broadcast, remember what you have encountered, and add airspace and orbital context. On your device, not in a cloud.',
    image: '/images/og/sotreus.png',
    imageAlt: 'Sotreus — Protect the self. Perceive the world.',
};

export const MISSION_META = {
    path: '/mission',
    title: 'Mission | NetSepio',
    description:
        'Sovereignty is not a feature. It is the foundation. Why NetSepio builds for sovereignty, security and privacy on the open internet, and the principles behind it.',
    image: '/images/og/mission.png',
    imageAlt: 'NetSepio mission — Sovereignty is not a feature. It is the foundation.',
};
