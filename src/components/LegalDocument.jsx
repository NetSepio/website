import React from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import Footer from './Footer';
import NavBar from './NavBar';
import { COMPANY, LEGAL_UPDATED, PRODUCT_POLICIES } from '../lib/site';

export const SupportEmailLink = () => <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;

const DOCUMENTS = [
    { id: 'privacy', label: 'Privacy Policy', href: '/privacy.html' },
    { id: 'terms', label: 'Terms of Use', href: '/terms.html' },
];

const pad = (n) => String(n).padStart(2, '0');

/* The company card used in each document's "Who we are" section. */
export const CompanyDetails = () => {
    const { address } = COMPANY;
    const rows = [
        ['Company', COMPANY.name],
        ['Products', 'Erebrus and Sotreus'],
        ['Email', <SupportEmailLink key="email" />],
        ['Website', <a key="web" href={COMPANY.website}>netsepio.com</a>],
    ];
    return (
        <div className="!mt-7 overflow-hidden rounded-2xl border border-line bg-ink-2/70">
            <dl className="grid sm:grid-cols-2">
                {rows.map(([term, value]) => (
                    <div key={term} className="border-b border-line p-5 sm:[&:nth-child(odd)]:border-r">
                        <dt className="eyebrow text-[11px] text-fog">{term}</dt>
                        <dd className="mt-2 text-white">{value}</dd>
                    </div>
                ))}
                <div className="p-5 sm:col-span-2">
                    <dt className="eyebrow text-[11px] text-fog">Postal address</dt>
                    <dd className="mt-2 not-italic text-white">
                        <address className="not-italic">
                            {COMPANY.name}
                            <br />
                            {address.streetAddress}
                            <br />
                            {address.addressRegion}, {address.addressLocality}, Georgia
                        </address>
                    </dd>
                </div>
            </dl>
        </div>
    );
};

const Contents = ({ sections }) => (
    <ol className="mt-4 space-y-1 border-l border-line">
        {sections.map((section, i) => (
            <li key={section.id}>
                <a
                    href={`#${section.id}`}
                    className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm text-fog transition-colors hover:border-brand-cyan hover:text-white"
                >
                    <span className="font-mono text-xs text-fog/60">{pad(i + 1)}</span>
                    {section.title}
                </a>
            </li>
        ))}
    </ol>
);

export default function LegalDocument({ current, title, intro, summary = [], sections }) {
    const [first, ...rest] = title.split(' ');
    return (
        <>
            <NavBar />
            <main className="min-h-screen w-full overflow-x-clip bg-ink">
                <header className="bg-ink-radial relative overflow-hidden">
                    <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-36 md:px-14 md:pb-20 md:pt-44">
                        <nav aria-label="Legal documents" className="flex flex-wrap gap-2">
                            {DOCUMENTS.map((doc) => {
                                const active = doc.id === current;
                                return (
                                    <Link
                                        key={doc.id}
                                        href={doc.href}
                                        aria-current={active ? 'page' : undefined}
                                        className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                                            active ? 'border-white bg-white text-ink' : 'border-line text-fog hover:border-white/50 hover:text-white'
                                        }`}
                                    >
                                        {doc.label}
                                    </Link>
                                );
                            })}
                        </nav>

                        <p className="eyebrow mt-12 text-brand-cyan">Legal · {COMPANY.name}</p>
                        <h1 className="mt-5 font-display text-[clamp(56px,10vw,150px)] uppercase leading-[0.86]">
                            {first} <span className="footage-text">{rest.join(' ')}</span>
                        </h1>

                        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                            <div className="max-w-2xl text-lg leading-relaxed text-fog md:text-xl">{intro}</div>
                            <p className="eyebrow text-fog lg:text-right">
                                Last updated <time dateTime="2026-12-13">{LEGAL_UPDATED}</time>
                            </p>
                        </div>
                    </div>
                </header>

                {summary.length > 0 && (
                    <section aria-labelledby="summary-title" className="px-6 md:px-14">
                        <div className="panel mx-auto max-w-[1440px] p-7 md:p-10">
                            <h2 id="summary-title" className="eyebrow text-brand-cyan">
                                At a glance
                            </h2>
                            <ul className="mt-6 grid gap-x-12 gap-y-4 md:grid-cols-2">
                                {summary.map((item) => (
                                    <li key={item} className="flex gap-3 text-[17px] leading-relaxed text-white/90">
                                        <FiCheck aria-hidden="true" className="mt-1 shrink-0 text-brand-cyan" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                )}

                <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:px-14 md:py-28 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-24">
                    <details className="panel group p-5 lg:hidden">
                        <summary className="eyebrow cursor-pointer list-none text-fog">
                            On this page <span className="text-brand-cyan group-open:hidden">+</span>
                            <span className="hidden text-brand-cyan group-open:inline">−</span>
                        </summary>
                        <Contents sections={sections} />
                    </details>
                    <nav aria-label="On this page" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
                        <p className="eyebrow text-fog">On this page</p>
                        <Contents sections={sections} />
                    </nav>

                    <div className="max-w-3xl">
                        {sections.map((section, i) => (
                            <section
                                key={section.id}
                                id={section.id}
                                aria-labelledby={`${section.id}-title`}
                                className="scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0"
                            >
                                <p className="eyebrow text-brand-cyan/80">{pad(i + 1)}</p>
                                <h2 id={`${section.id}-title`} className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                                    {section.title}
                                </h2>
                                <div className="legal-prose mt-6">{section.body}</div>
                            </section>
                        ))}

                        <aside aria-labelledby="product-policies" className="panel mt-6 p-7 md:p-9">
                            <h2 id="product-policies" className="text-xl font-semibold">
                                Using Erebrus or Sotreus?
                            </h2>
                            <p className="mt-3 text-fog">Each product has its own privacy policy and terms, which apply to its apps and services.</p>
                            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                                {PRODUCT_POLICIES.flatMap((p) => [
                                    [`${p.name} Privacy Policy`, p.privacy],
                                    [`${p.name} Terms`, p.terms],
                                ]).map(([label, href]) => (
                                    <li key={href}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center justify-between rounded-2xl border border-line px-5 py-4 text-white transition-colors hover:border-white/50"
                                        >
                                            {label} <FiArrowUpRight aria-hidden="true" className="text-fog" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
