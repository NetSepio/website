import React from 'react';
import LegalDocument, { CompanyDetails, SupportEmailLink } from '../../components/LegalDocument';
import { TERMS_META, pageMetadata } from '../../lib/seo';
import { COMPANY } from '../../lib/site';

export const metadata = pageMetadata(TERMS_META);

const mail = <SupportEmailLink />;

const summary = [
    'These Terms cover netsepio.com and the NetSepio community channels we run.',
    'Erebrus and Sotreus apps and services are covered by their own terms.',
    'Read, link to and quote the site freely with attribution; ask before republishing it.',
    'The site is provided as is, and these Terms are governed by United States law.',
];

const sections = [
    {
        id: 'who-we-are',
        title: 'Who we are',
        body: (
            <>
                <p>
                    netsepio.com is published by <strong>{COMPANY.name}</strong>{' '}(&ldquo;NetSepio&rdquo;, &ldquo;we&rdquo;,
                    &ldquo;us&rdquo;), the company behind Erebrus and Sotreus. In these Terms, &ldquo;you&rdquo; means the
                    person using the Services.
                </p>
                <CompanyDetails />
            </>
        ),
    },
    {
        id: 'agreement',
        title: 'Agreement to these Terms',
        body: (
            <>
                <p>
                    These Terms govern your access to and use of the netsepio.com website, its content, and the NetSepio
                    newsletter and community channels we run (together, the &ldquo;Services&rdquo;).
                </p>
                <p>By using the Services, you agree to these Terms. If you do not agree, do not use them.</p>
                <p>
                    The Erebrus and Sotreus apps, devices and services have their own terms at{' '}
                    <a href="https://erebrus.io/terms">erebrus.io/terms</a> and{' '}
                    <a href="https://sotreus.com/terms">sotreus.com/terms</a>. If those terms conflict with these, the
                    product terms apply to that product.
                </p>
            </>
        ),
    },
    {
        id: 'eligibility',
        title: 'Eligibility',
        body: (
            <p>
                You must be legally able to agree to these Terms where you live. If you use the Services on behalf of an
                organization, you confirm that you have authority to accept these Terms for it.
            </p>
        ),
    },
    {
        id: 'acceptable-use',
        title: 'Acceptable use',
        body: (
            <>
                <p>When you use the Services, you must not:</p>
                <ul>
                    <li>Break the law, or help anyone else break it</li>
                    <li>Attempt to disrupt, overload, probe or gain unauthorized access to the Services or their hosting</li>
                    <li>Scrape or copy the site in a way that burdens it or bypasses technical limits</li>
                    <li>Impersonate NetSepio, or suggest that we endorse you or your product when we do not</li>
                    <li>Harass, threaten or spam other people in our community channels</li>
                </ul>
            </>
        ),
    },
    {
        id: 'intellectual-property',
        title: 'Intellectual property',
        body: (
            <>
                <p>
                    NetSepio and its licensors own the content, design, names and logos on netsepio.com, including the
                    NetSepio, Erebrus and Sotreus names and marks. All rights not expressly granted are reserved.
                </p>
                <p>
                    You may read the site, share links to it and quote reasonable excerpts with attribution. Do not
                    republish, sell, sublicense or redistribute the site&apos;s content, or use our names and logos, without
                    our written permission.
                </p>
                <p>
                    Source code we publish on GitHub is governed by the licence stated in each repository. Where no licence
                    is stated, all rights are reserved.
                </p>
            </>
        ),
    },
    {
        id: 'community',
        title: 'Community channels',
        body: (
            <p>
                Our Discord, Telegram and other community spaces are also governed by the rules of those platforms. Content
                you post is your responsibility and reflects your own views. We may moderate, remove content, or remove
                members who break these Terms or the channel rules.
            </p>
        ),
    },
    {
        id: 'information',
        title: 'Information on the site',
        body: (
            <p>
                We describe our products as accurately as we can, but features, availability and supported platforms
                change. Details on netsepio.com are general information, not a promise of a specific feature, and not
                legal, security or financial advice. The product sites and documentation describe what each product does
                today.
            </p>
        ),
    },
    {
        id: 'third-parties',
        title: 'Third-party links',
        body: (
            <p>
                The Services link to sites and services we do not control, including app stores, GitHub, Substack and
                social platforms, as well as our own products on separate domains. Each is governed by its own terms and
                privacy policy, and we are not responsible for third-party content or practices.
            </p>
        ),
    },
    {
        id: 'disclaimers',
        title: 'Disclaimers',
        body: (
            <p>
                The Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any
                kind, express or implied, including warranties of merchantability, fitness for a particular purpose and
                non-infringement. We do not promise that the Services will be uninterrupted, error-free or always
                available.
            </p>
        ),
    },
    {
        id: 'liability',
        title: 'Limitation of liability',
        body: (
            <>
                <p>
                    To the maximum extent permitted by law, NetSepio, its affiliates, directors, employees and licensors
                    will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any
                    loss of profits, data, use or goodwill, resulting from:
                </p>
                <ul>
                    <li>Your access to, use of, or inability to use the Services</li>
                    <li>Any conduct or content of any third party on or linked from the Services</li>
                    <li>Any unauthorized access to or alteration of your communications with us</li>
                </ul>
                <p>Some jurisdictions do not allow these limitations, so they may not all apply to you.</p>
            </>
        ),
    },
    {
        id: 'indemnification',
        title: 'Indemnification',
        body: (
            <p>
                You agree to defend, indemnify and hold harmless NetSepio and its affiliates, officers, directors,
                employees and agents from claims, damages, losses, liabilities and expenses, including reasonable
                legal fees, arising from your misuse of the Services or your breach of these Terms.
            </p>
        ),
    },
    {
        id: 'changes',
        title: 'Changes to these Terms',
        body: (
            <p>
                We may update the Services and these Terms. We will change the &ldquo;Last updated&rdquo; date above, and
                for material changes we will take reasonable steps to give notice, such as on this page. Continuing to use
                the Services after an update means you accept the updated Terms.
            </p>
        ),
    },
    {
        id: 'law',
        title: 'Governing law and disputes',
        body: (
            <p>
                These Terms are governed by the laws of the United States and, where applicable, the laws of the state or
                jurisdiction in which NetSepio or its operating entity is established, without regard to conflict-of-law
                principles. Courts located in the United States have jurisdiction unless applicable consumer-protection law
                requires otherwise.
            </p>
        ),
    },
    {
        id: 'contact',
        title: 'Contact',
        body: (
            <>
                <p>Questions about these Terms: {mail}.</p>
                <p>Postal contact, if required: {COMPANY.postalAddress}</p>
            </>
        ),
    },
];

export default function TermsOfUsePage() {
    return (
        <LegalDocument
            current="terms"
            title="Terms of Use"
            intro={
                <p>
                    Plain rules for using netsepio.com and the community channels we run: what you can expect from us, and
                    what we ask of you.
                </p>
            }
            summary={summary}
            sections={sections}
        />
    );
}
