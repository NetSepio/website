'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
    useTransform,
} from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import NetworkGlobe from '../visuals/NetworkGlobe';
import { HEADLINE, PILLARS } from '../../lib/site';

const products = [
    { name: 'Erebrus', href: '/erebrus', line: 'Private connectivity, post-quantum ready', color: 'text-erebrus' },
    { name: 'Sotreus', href: '/sotreus', line: 'Situational awareness, privately yours', color: 'text-sotreus' },
];

const activeFor = (progress) => (progress < 0.3 ? 0 : progress < 0.62 ? 1 : 2);

const ManifestoHero = () => {
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
    useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(activeFor(v)));

    const globeY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
    const globeScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
    const drift0 = useTransform(scrollYProgress, [0, 1], [0, -40]);
    const drift1 = useTransform(scrollYProgress, [0, 1], [0, 50]);
    const drift2 = useTransform(scrollYProgress, [0, 1], [0, -24]);
    const drift = [drift0, drift1, drift2];
    const cueOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

    return (
        <section ref={ref} aria-labelledby="hero-title" className="relative md:h-[250vh]">
            <div className="bg-ink-radial relative overflow-hidden md:sticky md:top-0 md:h-screen md:min-h-[680px]">
                <motion.div
                    style={{ y: globeY, scale: globeScale }}
                    className="absolute -right-[45%] top-16 h-[520px] w-[130%] opacity-70 md:left-[30%] md:right-0 md:top-0 md:h-full md:w-auto md:opacity-100"
                >
                    <NetworkGlobe anchorX={0.5} anchorY={0.56} scale={0.38} />
                </motion.div>

                <div className="relative mx-auto flex h-full max-w-[1440px] flex-col px-6 pb-12 pt-28 md:px-14 md:pb-10 md:pt-28">
                    <div className="relative text-[clamp(52px,14.2vw,214px)]">
                        <h1 id="hero-title" className="font-display uppercase leading-[0.86]">
                            <span className="sr-only">Sovereignty. Security. Privacy.</span>
                            {PILLARS.map((pillar, i) => (
                                <motion.span
                                    key={pillar.word}
                                    aria-hidden="true"
                                    style={{ x: drift[i] }}
                                    className="relative block w-fit"
                                >
                                    <span className="stroke-text block">{pillar.word}</span>
                                    <motion.span
                                        initial={false}
                                        animate={{ opacity: i <= active ? 1 : 0 }}
                                        transition={{ duration: 0.7, ease: 'easeOut' }}
                                        className="footage-text absolute inset-0 block max-md:!opacity-100"
                                    >
                                        {pillar.word}
                                    </motion.span>
                                </motion.span>
                            ))}
                        </h1>

                        <div className="mt-10 w-full md:absolute md:right-0 md:top-[0.9em] md:mt-0 md:w-[min(420px,31vw)]">
                            <div className="rounded-3xl border border-white/10 bg-ink/45 p-6 backdrop-blur-[6px] md:p-7">
                                <p className="eyebrow text-brand-cyan">Our mission</p>
                                <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-white">
                                    {HEADLINE[0]} <span className="text-[#7FF5EA]">{HEADLINE[1]}</span>
                                </p>
                                <p className="mt-3 text-base leading-relaxed text-fog">
                                    NetSepio builds tools that put your connection, your data and your awareness back under your control.
                                </p>
                                <ul className="mt-6 border-t border-white/10">
                                    {products.map((product) => (
                                        <li key={product.name}>
                                            <Link
                                                href={product.href}
                                                className="group flex items-center justify-between gap-4 border-b border-white/10 py-4"
                                            >
                                                <span>
                                                    <span className={`block font-display text-3xl uppercase tracking-wide ${product.color}`}>
                                                        {product.name}
                                                    </span>
                                                    <span className="mt-1 block text-sm text-fog">{product.line}</span>
                                                </span>
                                                <FiArrowRight className="shrink-0 text-xl transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 hidden min-h-[28px] items-center gap-5 md:flex">
                        <span className="font-mono text-xs tracking-[0.2em] text-brand-cyan">0{active + 1} / 03</span>
                        <span className="h-px w-12 bg-white/25" />
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={active}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.35 }}
                                className="text-lg text-white/85"
                            >
                                {PILLARS[active].line}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    <motion.a
                        href="#mission"
                        style={{ opacity: cueOpacity }}
                        className="absolute bottom-8 right-14 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] text-fog md:flex"
                    >
                        Scroll
                        <span className="relative block h-10 w-px overflow-hidden bg-white/15">
                            <span className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-brand-cyan" />
                        </span>
                    </motion.a>
                </div>
            </div>
        </section>
    );
};

export default ManifestoHero;
