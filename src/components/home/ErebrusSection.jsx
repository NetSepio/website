'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { DriftWord, Eyebrow, reveal } from '../ui';
import KeyPath from '../visuals/KeyPath';
import { EREBRUS, EREBRUS_TOOLS } from '../../lib/site';

const ErebrusSection = () => (
    <section id="erebrus" aria-labelledby="erebrus-title" className="relative scroll-mt-20 overflow-hidden py-24 md:py-36">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(255,107,53,0.13),transparent_55%)]" />

        <DriftWord className="text-[30vw] text-transparent [-webkit-text-stroke:1.5px_rgba(255,107,53,0.55)]">
            Erebrus
        </DriftWord>

        <div className="relative mx-auto -mt-[6vw] max-w-[1440px] px-6 md:px-14">
            <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
                <motion.div {...reveal}>
                    <Eyebrow className="text-erebrus-hi">Product 01 · Erebrus</Eyebrow>
                    <h2 id="erebrus-title" className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
                        Private connectivity.
                        <br />
                        <span className="text-erebrus">Post-quantum ready.</span>
                    </h2>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-fog">
                        A privacy toolkit on a community-run node network. Connect through nodes you choose or run yourself,
                        block threats before they load, share files without a cloud, and run AI on hardware you trust.
                    </p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link href="/erebrus" className="btn-erebrus">
                            Explore Erebrus <FiArrowRight />
                        </Link>
                    </div>
                </motion.div>

                <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.15 }} className="panel relative overflow-hidden p-7 md:p-9">
                    <Eyebrow className="text-erebrus-hi">Harvest now, decrypt later</Eyebrow>
                    <p className="mt-4 font-display text-4xl uppercase leading-[0.95] md:text-5xl">
                        Recorded today.
                        <br />
                        <span className="text-erebrus">Unreadable tomorrow.</span>
                    </p>
                    <p className="mt-5 leading-relaxed text-fog">
                        The Erebrus app seals each VPN tunnel key with <span className="whitespace-nowrap">ML-KEM-768</span> + X25519 to the exact node you chose. The
                        gateway relays it and can&apos;t open it, so traffic recorded today stays sealed later.
                    </p>
                    <KeyPath className="mt-8" />
                    <p className="mt-6 text-xs leading-relaxed text-fog/80">{EREBRUS.pqAvailability}</p>
                    <Link href="/erebrus#quantum" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-erebrus-hi hover:text-white">
                        How sealing works <FiArrowRight />
                    </Link>
                </motion.div>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {EREBRUS_TOOLS.map((tool, i) => (
                    <motion.a
                        key={tool.code}
                        href={tool.url}
                        target="_blank"
                        rel="noreferrer"
                        {...reveal}
                        transition={{ ...reveal.transition, delay: i * 0.08 }}
                        className="group flex min-h-[230px] flex-col rounded-3xl border border-line bg-ink-2/60 p-7 transition-colors hover:border-erebrus/60"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-display text-3xl uppercase tracking-wide">{tool.code}</span>
                            {tool.pq ? (
                                <span className="rounded-full bg-erebrus px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#170700]">PQ ready</span>
                            ) : (
                                <FiArrowUpRight className="text-fog transition-colors group-hover:text-white" />
                            )}
                        </div>
                        <h3 className="mt-auto pt-10 text-lg font-semibold">{tool.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-fog">{tool.text}</p>
                    </motion.a>
                ))}
            </div>
        </div>
    </section>
);

export default ErebrusSection;
