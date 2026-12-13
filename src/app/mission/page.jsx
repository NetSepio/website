'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import Subscribe from '../../components/Subscribe';
import NetworkGlobe from '../../components/visuals/NetworkGlobe';
import { Eyebrow, ScrubText, reveal } from '../../components/ui';
import { HEADLINE, MISSION, PILLARS, VISION } from '../../lib/site';

const principles = [
    {
        pillar: 'Privacy',
        title: 'Privacy by default',
        text: 'Privacy is not a premium tier or a checkbox. Every tool we build starts private and stays private.',
    },
    {
        pillar: 'Privacy',
        title: 'Local-first',
        text: 'Data that can stay on your device should stay on your device. The cloud is an option, never a requirement.',
    },
    {
        pillar: 'Sovereignty',
        title: 'Censorship-resistant',
        text: 'Access to the open internet should not depend on the permission of any government, ISP or platform.',
    },
    {
        pillar: 'Sovereignty',
        title: 'User-owned',
        text: 'Your connection, your files, your knowledge, your intelligence. Ownership is the product, not the user.',
    },
    {
        pillar: 'Security',
        title: 'Resilient by design',
        text: 'Decentralized infrastructure with no single choke point to block, surveil, breach or switch off.',
    },
    {
        pillar: 'Security',
        title: 'Open by conviction',
        text: 'We build in the open and answer to our users, not to advertisers, data brokers or gatekeepers.',
    },
];

const products = [
    {
        name: 'Erebrus',
        href: '/erebrus',
        color: 'text-erebrus',
        border: 'hover:border-erebrus/60',
        role: 'Connect',
        text: 'Private, censorship-resistant connectivity on a community-run node network, post-quantum ready, with DNS protection, local-first file sharing and private AI.',
    },
    {
        name: 'Sotreus',
        href: '/sotreus',
        color: 'text-sotreus',
        border: 'hover:border-sotreus/60',
        role: 'Sense',
        text: 'A private instrument for the signals around you, which keeps what it sees on your device, not in someone else’s cloud.',
    },
];

export default function MissionPage() {
    return (
        <>
            <NavBar />
            <main className="min-h-screen w-full overflow-x-clip bg-ink">
                <section aria-labelledby="mission-hero" className="bg-ink-radial relative overflow-hidden">
                    <div aria-hidden="true" className="absolute -right-[40%] top-10 h-[560px] w-[120%] opacity-50 md:-right-[12%] md:top-0 md:h-full md:w-[60%] md:opacity-80">
                        <NetworkGlobe anchorX={0.55} anchorY={0.5} scale={0.4} />
                    </div>
                    <div className="relative mx-auto flex max-w-[1440px] flex-col justify-end px-6 pb-20 pt-40 md:min-h-[88vh] md:px-14 md:pb-24">
                        <Eyebrow>Our mission</Eyebrow>
                        <h1 id="mission-hero" className="mt-6 max-w-6xl font-display text-[clamp(56px,9.6vw,150px)] uppercase leading-[0.86]">
                            {HEADLINE[0]} <span className="footage-text">{HEADLINE[1]}</span>
                        </h1>
                        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-fog">
                            Sovereignty, security and privacy for the people who use the open internet.
                        </p>
                    </div>
                </section>

                <section aria-labelledby="statements-title" className="px-6 py-28 md:px-14 md:py-40">
                    <div className="mx-auto max-w-[1440px]">
                        <h2 id="statements-title" className="sr-only">Mission and vision</h2>
                        <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-12">
                            <Eyebrow>Mission</Eyebrow>
                            <ScrubText text={MISSION} className="max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl" />
                        </div>
                        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-[220px_1fr] md:gap-12">
                            <Eyebrow>Vision</Eyebrow>
                            <ScrubText text={VISION} className="max-w-4xl text-2xl leading-snug tracking-tight md:text-4xl" />
                        </div>
                    </div>
                </section>

                <section aria-labelledby="manifesto-title" className="border-y border-line bg-ink-2/50 px-6 py-28 md:px-14 md:py-40">
                    <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
                        <h2 id="manifesto-title" className="font-display text-6xl uppercase leading-[0.9] md:text-8xl">
                            The promise is being <span className="text-brand-cyan">repossessed.</span>
                        </h2>
                        <motion.div {...reveal} className="space-y-6 text-lg leading-relaxed text-fog md:text-xl">
                            <p className="text-white">
                                The internet made a promise: open access, free expression, and a level field for anyone with a connection. That
                                promise is being repossessed by surveillance economics, platform gatekeepers, and infrastructure with a single off
                                switch.
                            </p>
                            <p>
                                NetSepio exists to return agency to the people who use the network. We build privacy-first, censorship-resistant
                                tools that put your connection, your data and your awareness of the world around you back under your control.
                            </p>
                            <p>
                                Erebrus delivers private, resilient connectivity through decentralized infrastructure, post-quantum ready, along
                                with DNS protection, local-first file sharing and private AI. Sotreus
                                extends that sovereignty to the physical world: a private instrument for the signals around you.
                            </p>
                        </motion.div>
                    </div>
                </section>

                <section aria-labelledby="build-title" className="px-6 py-28 md:px-14 md:py-40">
                    <div className="mx-auto max-w-[1440px]">
                        <Eyebrow>What we build</Eyebrow>
                        <h2 id="build-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">Two products. One promise.</h2>
                        <div className="mt-14 grid gap-4 md:grid-cols-2">
                            {products.map((product) => (
                                <Link
                                    key={product.name}
                                    href={product.href}
                                    className={`group flex min-h-[320px] flex-col rounded-3xl border border-line p-8 transition-colors md:p-10 ${product.border}`}
                                >
                                    <span className="eyebrow text-fog">{product.role}</span>
                                    <span className={`mt-auto font-display text-7xl uppercase md:text-8xl ${product.color}`}>{product.name}</span>
                                    <p className="mt-4 max-w-lg leading-relaxed text-fog">{product.text}</p>
                                    <span className="mt-6 inline-flex items-center gap-2 font-semibold text-white">
                                        Explore {product.name} <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="principles-title" className="px-6 pb-28 md:px-14 md:pb-40">
                    <div className="mx-auto max-w-[1440px]">
                        <Eyebrow>Operating principles</Eyebrow>
                        <h2 id="principles-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
                            {PILLARS.map((p) => p.word).join(' · ')}
                        </h2>
                        <div className="mt-14 grid overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3" style={{ gap: '1px' }}>
                            {principles.map((p, i) => (
                                <motion.div key={p.title} {...reveal} transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }} className="bg-ink p-8">
                                    <p className="eyebrow text-brand-cyan">{p.pillar}</p>
                                    <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
                                    <p className="mt-3 leading-relaxed text-fog">{p.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <Subscribe />
            </main>
            <Footer />
        </>
    );
}
