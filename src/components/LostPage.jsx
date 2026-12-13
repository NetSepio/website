'use client';

import React, { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiCornerDownRight } from 'react-icons/fi';
import { SmartLink } from './ui';
import { DOCS_URL } from '../lib/site';
import { resolveLostPath, sealPath } from '../lib/notFound';

const DESTINATIONS = [
    { label: 'Erebrus', href: '/erebrus', tone: 'text-erebrus' },
    { label: 'Sotreus', href: '/sotreus', tone: 'text-sotreus' },
    { label: 'Mission', href: '/mission', tone: 'text-brand-cyan' },
    { label: 'Docs', href: DOCS_URL, tone: 'text-white' },
];

const MAX_SHOWN = 40;

/* The address that was asked for. Read in the browser only: the 404 page is built once, ahead of time. */
const noSubscribe = () => () => {};
const useRequestedPath = () =>
    useSyncExternalStore(noSubscribe, () => window.location.pathname, () => null);

/* Replaces the address with hex, a few characters at a time, after a short pause. */
const useSealing = (length, still) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (still || !length || count >= length) return undefined;
        const step = Math.max(1, Math.ceil(length / 24));
        const id = setTimeout(() => setCount((c) => Math.min(length, c + step)), count === 0 ? 900 : 55);
        return () => clearTimeout(id);
    }, [count, length, still]);
    return still ? length : count;
};

const Redacted = ({ label, width = 'w-36' }) => (
    <>
        <span aria-hidden="true" className={`inline-block h-4 ${width} max-w-full rounded-sm bg-white/80 align-middle`} />
        <span className="sr-only">{label}</span>
    </>
);

export default function LostPage() {
    const reduce = useReducedMotion();
    const requested = useRequestedPath();
    const route = useMemo(() => (requested ? resolveLostPath(requested) : {}), [requested]);

    useEffect(() => {
        if (route.redirect) window.location.replace(route.redirect);
    }, [route.redirect]);

    const shown = requested && requested.length > MAX_SHOWN ? `${requested.slice(0, MAX_SHOWN - 1)}…` : requested;
    const sealed = useSealing(shown?.length ?? 0, Boolean(reduce));
    const done = Boolean(shown) && sealed >= shown.length;

    const enter = (delay = 0) =>
        reduce
            ? {}
            : {
                  initial: { opacity: 0, y: 18 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
              };

    const rows = [
        {
            term: 'Requested',
            value: shown ? (
                <>
                    <span aria-hidden="true" className="font-mono text-brand-cyan">{sealPath(shown, sealed)}</span>
                    <span className="sr-only">{shown}</span>
                </>
            ) : (
                <span aria-hidden="true" className="inline-block h-4 w-2 animate-blink bg-brand-cyan align-middle" />
            ),
        },
        { term: 'Visitor', value: <Redacted label="Not identified" /> },
        { term: 'Cookies', value: 'None' },
        { term: 'Analytics', value: 'None' },
        { term: 'Trackers', value: 'None' },
        {
            term: 'Status',
            value: route.redirect ? (
                <span className="text-brand-cyan">Rerouting to {route.redirect}</span>
            ) : (
                <span className="text-erebrus">Page not found</span>
            ),
        },
    ];

    return (
        <div className="relative mx-auto grid min-h-[100svh] max-w-[1440px] items-center gap-14 px-6 pb-20 pt-32 md:px-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <motion.div {...enter()}>
                <p className="eyebrow text-brand-cyan">Error 404 · No logs</p>
                <h1 id="not-found-title" className="mt-5 font-display text-[clamp(52px,7.5vw,112px)] uppercase leading-[0.9]">
                    Nothing here. <br />
                    <span className="footage-text">Not even logs.</span>
                </h1>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-fog">
                    We don&apos;t track visits, so we can&apos;t tell you where this page went. We can tell you where
                    everything else is.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                    <Link href="/" className="btn-light">
                        Back to home <FiArrowRight aria-hidden="true" />
                    </Link>
                    {route.suggestion && (
                        <Link
                            href={route.suggestion}
                            aria-label={`Did you mean ${route.suggestion}?`}
                            className="btn-line"
                        >
                            <FiCornerDownRight aria-hidden="true" />
                            <span>
                                Did you mean <span className="font-mono text-brand-cyan">{route.suggestion}</span>?
                            </span>
                        </Link>
                    )}
                </div>
                <nav aria-label="Popular pages" className="mt-10">
                    <p className="eyebrow text-fog">Or go straight to</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {DESTINATIONS.map((d) => (
                            <li key={d.label}>
                                <SmartLink
                                    href={d.href}
                                    className={`inline-flex min-h-[40px] items-center rounded-full border border-line bg-ink-2/70 px-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:border-white/40 ${d.tone}`}
                                >
                                    {d.label}
                                </SmartLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </motion.div>

            <motion.div {...enter(0.15)} className="relative">
                <div className="panel relative p-6 md:p-9">
                    <p className="eyebrow pr-24 text-fog">Access record · netsepio.com</p>
                    <dl aria-label="What we know about this visit" className="mt-5 divide-y divide-line">
                        {rows.map(({ term, value }) => (
                            <div key={term} className="flex items-center justify-between gap-6 py-4">
                                <dt className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-fog">{term}</dt>
                                <dd className="min-w-0 truncate text-right text-white">{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-5 border-t border-line pt-5 text-sm leading-relaxed text-fog">
                        This record exists only in your browser. Nothing on this page was sent anywhere.
                    </p>
                </div>
                <motion.p
                    aria-hidden="true"
                    initial={reduce ? false : { opacity: 0, scale: 1.8, rotate: -4 }}
                    animate={done || reduce ? { opacity: 1, scale: 1, rotate: -12 } : { opacity: 0, scale: 1.8, rotate: -4 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    className="pointer-events-none absolute -right-2 -top-6 rounded-lg border-2 border-erebrus/85 bg-ink px-4 py-1 font-display text-4xl uppercase tracking-wide text-erebrus md:-right-5 md:-top-7 md:text-5xl"
                >
                    404
                </motion.p>
            </motion.div>
        </div>
    );
}
