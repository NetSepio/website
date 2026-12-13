'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Eyebrow, ScrubText, reveal } from '../ui';
import { MISSION, PILLARS, VISION } from '../../lib/site';

const MissionVision = () => (
    <section id="mission" aria-labelledby="mission-title" className="relative scroll-mt-20 px-6 py-28 md:px-14 md:py-44">
        <div className="mx-auto max-w-[1440px]">
            <h2 id="mission-title" className="sr-only">Our mission and vision</h2>

            <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-12">
                <Eyebrow>Our mission</Eyebrow>
                <ScrubText
                    text={MISSION}
                    className="max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-7xl"
                />
            </div>

            <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-[220px_1fr] md:gap-12">
                <Eyebrow>Our vision</Eyebrow>
                <ScrubText
                    text={VISION}
                    className="max-w-4xl text-2xl leading-snug tracking-tight text-white md:text-4xl"
                />
            </div>

            <div className="mt-24 grid overflow-hidden rounded-3xl border border-line bg-line md:mt-32 md:grid-cols-3" style={{ gap: '1px' }}>
                {PILLARS.map((pillar, i) => (
                    <motion.div key={pillar.word} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="bg-ink p-8 md:p-10">
                        <span className="font-mono text-sm text-brand-cyan">0{i + 1}</span>
                        <h3 className="mt-8 font-display text-5xl uppercase md:text-6xl">{pillar.word}</h3>
                        <p className="mt-4 leading-relaxed text-fog">{pillar.text}</p>
                    </motion.div>
                ))}
            </div>

            <Link href="/mission" className="btn-line mt-12">
                Read the full mission <FiArrowRight />
            </Link>
        </div>
    </section>
);

export default MissionVision;
