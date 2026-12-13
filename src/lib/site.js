/* Shared copy and links for netsepio.com. Product copy follows each product's own site. */

export const MISSION =
    'NetSepio exists to return agency to the people who use the network.';

export const VISION =
    'An internet where privacy is the default, security can be verified, and every person stays sovereign over their connection and data.';

export const HEADLINE = ['Sovereignty is not a feature.', 'It is the foundation.'];

export const PILLARS = [
    {
        word: 'Sovereignty',
        line: 'Your connection, your data and your rules. No single off switch.',
        text: 'Access to the open internet should not depend on the permission of any government, ISP or platform. You own the tools, the keys and the exit.',
    },
    {
        word: 'Security',
        line: 'Open source and verifiable, not trust-me.',
        text: 'We build in the open so anyone can check the work, and we design for the threats that are coming, not only the ones already here.',
    },
    {
        word: 'Privacy',
        line: 'Private by default. What can stay on your device, stays.',
        text: 'Privacy is not a premium tier or a checkbox. Every tool we build starts private and stays private, with the cloud as an option, never a requirement.',
    },
];

export const DOCS_URL = 'https://docs.netsepio.com/latest';

export const SOCIALS = {
    x: 'https://x.com/netsepio',
    discord: 'https://discordapp.com/invite/5uaFhNpRF6',
    telegram: 'https://t.me/NetSepio',
    github: 'https://github.com/Netsepio',
    linkedin: 'https://www.linkedin.com/company/netsepio/',
    substack: 'https://netsepio.substack.com/',
};

export const EREBRUS = {
    site: 'https://erebrus.io/',
    quantum: 'https://erebrus.io/quantum',
    business: 'https://erebrus.io/business',
    operators: 'https://erebrus.io/#operators',
    docs: 'https://docs.netsepio.com/erebrus/',
    source: 'https://github.com/NetSepio/erebrus',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.erebrus.vpn',
    testflight: 'https://testflight.apple.com/join/URzZf6JH',
    tagline: 'Private connectivity. Post-quantum ready.',
    pqAvailability: 'Post-quantum sealing is in the Erebrus app for Android and iPhone, on nodes marked PQ-capable.',
};

export const EREBRUS_TOOLS = [
    {
        code: 'VPN',
        title: 'Private, resilient connectivity',
        text: 'WireGuard, VLESS REALITY and Hysteria2 over a community-run node network.',
        url: 'https://erebrus.io/vpn',
        pq: true,
    },
    {
        code: 'Firewall',
        title: 'DNS and network protection',
        text: 'Block malware, phishing and trackers with policies for individuals, families and teams.',
        url: 'https://erebrus.io/firewall',
    },
    {
        code: 'Drop',
        title: 'Local-first file transfer',
        text: 'Send files, photos or text to nearby devices over Wi-Fi or hotspot. No cloud in the middle.',
        url: 'https://erebrus.io/drop',
    },
    {
        code: 'Private AI',
        title: 'Models on trusted hardware',
        text: 'Run models from 0.5B to 32B parameters on your own computer, server or private node.',
        url: 'https://erebrus.io/ai',
    },
];

export const SOTREUS = {
    site: 'https://sotreus.com/',
    download: 'https://sotreus.com/#download',
    edge: 'https://sotreus.com/#edge',
    about: 'https://sotreus.com/about/',
    source: 'https://github.com/NetSepio/sotreus',
    tagline: 'Protect the self. Perceive the world.',
    summary:
        'A private instrument for the space around you. An Android app, with a pocket Edge companion, that shows what nearby electronics are broadcasting, remembers what you have encountered before, and adds airspace and orbital context.',
};

export const SOTREUS_ANSWERS = [
    ['What is here?', 'How many radios and device families are visible right now.'],
    ['What is familiar?', 'What matches this place, or devices you have already tagged as yours or expected.'],
    ['What changed?', 'What is new, unusually persistent, or different from your previous visits.'],
    ['What have I seen before?', 'Which tagged or fingerprinted entities have appeared somewhere else.'],
    ['What is around or above me?', 'Nearby aircraft, drone Remote ID broadcasts and satellite passes, when you turn context on.'],
];

/* The company behind netsepio.com, Erebrus and Sotreus. Matches the product sites' legal pages. */
export const COMPANY = {
    name: 'NetSepio LLC',
    shortName: 'NetSepio',
    email: 'support@netsepio.com',
    website: 'https://netsepio.com',
    postalAddress:
        'NetSepio LLC, Georgia, Tbilisi, Krtsanisi District, Nino and Ilia Nakashidzeebi Str., N1, (formerly Avlev), Bl. N3, Apt. N3.',
    address: {
        streetAddress: 'Nino and Ilia Nakashidzeebi Str., N1 (formerly Avlev), Bl. N3, Apt. N3',
        addressLocality: 'Tbilisi',
        addressRegion: 'Krtsanisi District',
        addressCountry: 'GE',
    },
};

export const LEGAL_UPDATED = 'December 13, 2026';

export const PRODUCT_POLICIES = [
    { name: 'Erebrus', privacy: 'https://erebrus.io/privacy', terms: 'https://erebrus.io/terms' },
    { name: 'Sotreus', privacy: 'https://sotreus.com/privacy', terms: 'https://sotreus.com/terms' },
];
