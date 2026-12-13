'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/* Device → gateway → node → web, with a sealed key travelling the first two hops. */

const stations = [
    { label: 'Your phone', note: 'seals the key', tone: 'border-white/40 text-white' },
    { label: 'Gateway', note: "relays it, can't open it", tone: 'border-dashed border-white/25 text-fog' },
    { label: 'Your node', note: 'opens it', tone: 'border-erebrus text-white' },
    { label: 'The web', note: 'over the sealed tunnel', tone: 'border-white/15 text-fog' },
];

const Hop = ({ delay, sealed = true }) => {
    const reduce = useReducedMotion();
    return (
        <div className="relative h-8 w-px self-center md:h-px md:w-auto md:flex-1 md:self-auto" aria-hidden="true">
            <span className={`absolute inset-0 ${sealed ? 'bg-erebrus/35' : 'bg-brand-cyan/70'}`} />
            {sealed && !reduce && (
                <motion.span
                    className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-erebrus shadow-[0_0_16px_#FF6B35] md:left-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-0"
                    animate={{ top: ['0%', '100%'], left: ['0%', '100%'] }}
                    transition={{ duration: 2.6, delay, repeat: Infinity, ease: [0.65, 0, 0.35, 1] }}
                />
            )}
        </div>
    );
};

const KeyPath = ({ className = '' }) => (
    <div className={`flex flex-col items-stretch gap-0 md:flex-row md:items-center ${className}`}>
        {stations.map((station, i) => (
            <React.Fragment key={station.label}>
                <div className={`rounded-2xl border bg-ink/60 px-4 py-3 text-center ${station.tone}`}>
                    <div className="font-mono text-xs uppercase tracking-[0.16em]">{station.label}</div>
                    <div className="mt-1 text-xs text-fog">{station.note}</div>
                </div>
                {i < stations.length - 1 && <Hop delay={i * 1.3} sealed={i < 2} />}
            </React.Fragment>
        ))}
    </div>
);

export default KeyPath;
