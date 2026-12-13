import React from 'react';
import LegalDocument, { CompanyDetails, SupportEmailLink } from '../../components/LegalDocument';
import { PRIVACY_META, pageMetadata } from '../../lib/seo';
import { COMPANY } from '../../lib/site';

export const metadata = pageMetadata(PRIVACY_META);

const mail = <SupportEmailLink />;

const summary = [
    'netsepio.com sets no cookies and runs no analytics, tracking pixels or third-party scripts.',
    'We only receive personal information when you choose to send it, such as an email to support.',
    'We do not sell or rent personal information, and we never use it for advertising profiles.',
    'Erebrus and Sotreus have their own privacy policies for their apps and services.',
];

const sections = [
    {
        id: 'who-we-are',
        title: 'Who we are',
        body: (
            <>
                <p>
                    netsepio.com is published by <strong>{COMPANY.name}</strong>{' '}(&ldquo;NetSepio&rdquo;, &ldquo;we&rdquo;,
                    &ldquo;us&rdquo;). We build Erebrus, private connectivity that is post-quantum ready, and Sotreus,
                    situational awareness that stays on your device. Our mission is to return agency to the people who use
                    the network.
                </p>
                <p>NetSepio is responsible for the personal information described in this policy. You can reach us here:</p>
                <CompanyDetails />
            </>
        ),
    },
    {
        id: 'scope',
        title: 'What this policy covers',
        body: (
            <>
                <p>
                    This policy covers the netsepio.com website, emails you exchange with us, and the NetSepio newsletter
                    and community channels we run (together, the &ldquo;Services&rdquo;).
                </p>
                <p>
                    It does not cover the Erebrus or Sotreus apps, devices and services. Those have their own policies at{' '}
                    <a href="https://erebrus.io/privacy">erebrus.io/privacy</a> and{' '}
                    <a href="https://sotreus.com/privacy">sotreus.com/privacy</a>.
                </p>
            </>
        ),
    },
    {
        id: 'website',
        title: 'The netsepio.com website',
        body: (
            <>
                <p>
                    netsepio.com is a static website. It uses no analytics, no cookies, no tracking pixels and no
                    third-party scripts, and its fonts and images are served from netsepio.com itself. There are no forms
                    on the site, and you never need an account to read it.
                </p>
                <p>
                    The site is hosted on GitHub Pages. Like any web host, GitHub processes technical information such as
                    your IP address, browser details and the pages requested to deliver the site and protect its service,
                    under the GitHub Privacy Statement. NetSepio does not use that information to identify or profile
                    visitors.
                </p>
            </>
        ),
    },
    {
        id: 'you-provide',
        title: 'Information you choose to send us',
        body: (
            <>
                <p>We only receive personal information from you when you decide to share it:</p>
                <ul>
                    <li>
                        <strong>Email:</strong> if you write to {mail}, we receive your email address and whatever you
                        include in your message.
                    </li>
                    <li>
                        <strong>Newsletter:</strong> if you subscribe on Substack, Substack collects your email address and
                        shares it with us as the publisher so we can send you updates.
                    </li>
                    <li>
                        <strong>Community:</strong> if you join our Discord, Telegram, X, LinkedIn or GitHub spaces, those
                        platforms show us your public profile and the messages you post there.
                    </li>
                </ul>
                <p>Please share only what is needed for your question.</p>
            </>
        ),
    },
    {
        id: 'not-collected',
        title: 'What we do not collect',
        body: (
            <ul>
                <li>Website analytics, cookies, advertising identifiers or cross-site tracking data.</li>
                <li>Browsing history, location or device fingerprints from visitors to netsepio.com.</li>
                <li>Payment details: nothing is sold on netsepio.com.</li>
            </ul>
        ),
    },
    {
        id: 'use',
        title: 'How we use information',
        body: (
            <>
                <p>We use the limited information we receive to:</p>
                <ul>
                    <li>Answer your questions and provide support</li>
                    <li>Send the newsletter you subscribed to</li>
                    <li>Run and moderate our community channels</li>
                    <li>Keep the Services secure and prevent abuse</li>
                    <li>Meet legal obligations</li>
                </ul>
                <p>We do not sell or rent personal information, and we do not use it to build advertising profiles.</p>
            </>
        ),
    },
    {
        id: 'sharing',
        title: 'How we share information',
        body: (
            <>
                <p>We share personal information only:</p>
                <ul>
                    <li>
                        With service providers that help us run the Services, such as GitHub (hosting), Substack
                        (newsletter) and our email provider, acting under their own terms and privacy policies.
                    </li>
                    <li>When the law requires it, or to protect the rights and safety of our users, the public or NetSepio.</li>
                    <li>
                        As part of a merger, acquisition or similar transaction, with the information remaining under this
                        policy&apos;s protections.
                    </li>
                </ul>
            </>
        ),
    },
    {
        id: 'legal-bases',
        title: 'Legal bases for processing',
        body: (
            <>
                <p>Where laws such as the GDPR apply, we rely on:</p>
                <ul>
                    <li>
                        <strong>Consent:</strong> for the newsletter. You can unsubscribe at any time.
                    </li>
                    <li>
                        <strong>Legitimate interests:</strong> to answer support requests, run our community and keep the
                        Services secure.
                    </li>
                    <li>
                        <strong>Legal obligation:</strong> where the law requires us to keep or disclose information.
                    </li>
                </ul>
            </>
        ),
    },
    {
        id: 'retention',
        title: 'Data retention',
        body: (
            <ul>
                <li>
                    <strong>Support emails</strong> are kept as long as needed to resolve your request and meet legal
                    obligations.
                </li>
                <li>
                    <strong>Newsletter subscriptions</strong> are kept until you unsubscribe or ask us to delete them.
                </li>
                <li>
                    <strong>Community posts</strong> stay on the platform where you posted them, under that
                    platform&apos;s rules, until you or a moderator remove them.
                </li>
            </ul>
        ),
    },
    {
        id: 'security',
        title: 'Security',
        body: (
            <p>
                netsepio.com is served only over HTTPS and collects nothing through the browser. We limit who at NetSepio
                can see support and newsletter data. No system is perfectly secure, so we cannot guarantee absolute
                security. Report suspected vulnerabilities to {mail}.
            </p>
        ),
    },
    {
        id: 'rights',
        title: 'Your choices and rights',
        body: (
            <>
                <p>
                    Depending on where you live, you may have rights to access, correct, delete, restrict or object to the
                    processing of personal information we hold about you, and to receive a copy of it. California residents
                    have rights under the CCPA/CPRA; people in the EEA, UK and similar regions have GDPR-style rights,
                    including withdrawing consent and lodging a complaint with a supervisory authority.
                </p>
                <p>To make a request, email {mail}. We may need to verify your request before acting on it.</p>
            </>
        ),
    },
    {
        id: 'transfers',
        title: 'International transfers',
        body: (
            <p>
                NetSepio and our service providers may process the limited information we receive in the United States,
                Georgia and other countries, whose data-protection laws may differ from yours. Where required, we use
                appropriate safeguards for these transfers.
            </p>
        ),
    },
    {
        id: 'children',
        title: 'Children',
        body: (
            <p>
                The Services are not directed to children under 13, and we do not knowingly collect personal information
                from them. If you believe a child has given us personal information, contact us and we will delete it.
            </p>
        ),
    },
    {
        id: 'third-parties',
        title: 'Links to other sites',
        body: (
            <p>
                netsepio.com links to our product sites (erebrus.io and sotreus.com), app stores (Google Play and
                TestFlight), our documentation, GitHub, Substack and social platforms. Their own privacy policies govern
                how they handle information once you follow a link.
            </p>
        ),
    },
    {
        id: 'changes',
        title: 'Changes to this policy',
        body: (
            <p>
                We may update this policy from time to time. We will change the &ldquo;Last updated&rdquo; date above, and
                for material changes we will take reasonable steps to tell you, such as a notice on this page.
            </p>
        ),
    },
    {
        id: 'contact',
        title: 'Contact',
        body: (
            <>
                <p>Questions and privacy requests: {mail}.</p>
                <p>Postal contact, if required: {COMPANY.postalAddress}</p>
            </>
        ),
    },
];

export default function PrivacyPolicyPage() {
    return (
        <LegalDocument
            current="privacy"
            title="Privacy Policy"
            intro={
                <p>
                    Privacy is the default, not a setting. This policy explains the little information NetSepio receives
                    through netsepio.com, why, and the control you have over it.
                </p>
            }
            summary={summary}
            sections={sections}
        />
    );
}
