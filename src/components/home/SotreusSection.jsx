'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { DriftWord, Eyebrow, reveal } from '../ui';
import SignalRadar from '../visuals/SignalRadar';
import { SOTREUS, SOTREUS_ANSWERS } from '../../lib/site';

const SotreusSection = () => (
    <section id="sotreus" aria-labelledby="sotreus-title" className="relative scroll-mt-20 overflow-hidden py-24 md:py-36">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(242,179,61,0.1),transparent_55%)]" />

        <DriftWord from="-30%" to="4%" className="text-right text-[30vw] text-transparent [-webkit-text-stroke:1.5px_rgba(242,179,61,0.5)]">
            Sotreus
        </DriftWord>

        <div className="relative mx-auto -mt-[6vw] grid max-w-[1440px] items-center gap-12 px-6 md:px-14 lg:grid-cols-2 lg:gap-20">
            <motion.div {...reveal} className="relative mx-auto aspect-square w-full max-w-[560px]">
                <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(242,179,61,0.08),transparent_70%)]" />
                <SignalRadar />
                <ul className="absolute bottom-0 left-0 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                    <li className="flex items-center gap-2 text-sotreus"><span className="h-2 w-2 rounded-full bg-sotreus" />Sensed</li>
                    <li className="flex items-center gap-2 text-sotreus-network"><span className="h-2 w-2 rounded-full bg-sotreus-network" />Network-reported</li>
                    <li className="flex items-center gap-2 text-sotreus-predicted"><span className="h-2 w-2 rounded-full bg-sotreus-predicted" />Predicted</li>
                </ul>
            </motion.div>

            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }}>
                <Eyebrow className="text-sotreus">Product 02 · Sotreus</Eyebrow>
                <h2 id="sotreus-title" className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight md:text-6xl">
                    Protect the self.
                    <br />
                    <span className="text-sotreus">Perceive the world.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-fog">{SOTREUS.summary}</p>

                <ol className="mt-8 border-t border-line">
                    {SOTREUS_ANSWERS.map(([question], i) => (
                        <li key={question} className="flex items-baseline gap-5 border-b border-line py-3.5">
                            <span className="font-mono text-xs text-sotreus">0{i + 1}</span>
                            <span className="text-white/90">{question}</span>
                        </li>
                    ))}
                </ol>

                <div className="mt-9 flex flex-wrap gap-3">
                    <Link href="/sotreus" className="btn-sotreus">
                        Explore Sotreus <FiArrowRight />
                    </Link>
                </div>
            </motion.div>
        </div>
    </section>
);

export default SotreusSection;
