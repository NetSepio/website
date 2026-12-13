'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import SignalRadar from '../visuals/SignalRadar';
import { Eyebrow, ScrubText, reveal } from '../ui';
import { SOTREUS, SOTREUS_ANSWERS } from '../../lib/site';

const sources = [
    {
        kind: 'Sensed',
        dot: 'bg-sotreus',
        tone: 'text-sotreus',
        text: 'Observed directly by your phone or Sotreus Edge: Bluetooth LE, Wi-Fi and compatible Remote ID broadcasts.',
    },
    {
        kind: 'Network-reported',
        dot: 'bg-sotreus-network',
        tone: 'text-sotreus-network',
        text: 'Reported by an external provider over the internet, such as nearby aircraft. Always shown with its source and data age.',
    },
    {
        kind: 'Predicted',
        dot: 'bg-sotreus-predicted',
        tone: 'text-sotreus-predicted',
        text: 'Computed on your device from public orbital elements, like satellite passes. Your location never leaves the phone.',
    },
];

const memory = [
    ['Familiar', 'Matches this place’s baseline, or a device you have marked as yours or expected.'],
    ['New', 'Not seen in this place before. Most new things are ordinary. Sotreus simply notes them.'],
    ['Persistent', 'Present for an unusually long stretch of a session, rather than passing through.'],
    ['Re-encountered', 'A distinctive fingerprint seen again in a different, unrelated place.'],
];

const specs = [
    ['Compute', 'ESP32-S3', 'Runs Edge firmware, scan scheduling and secure app sync.'],
    ['Bluetooth', 'Bluetooth 5 LE', 'Observes advertisements and pairs with the app.'],
    ['Location', 'Optional GNSS', 'Anchors observations when your phone isn’t there.'],
    ['Storage', '8 MB flash', 'Append-only observation log with bounded retention.'],
    ['Display', '0.96″ OLED', 'Mode, sensor health, battery and scan counts at a glance.'],
    ['Power', 'Own battery', 'Field power profiles, so your phone pays nothing.'],
];

const trust = [
    ['No account required', 'Scanning, memory, tagging and reports work without signing up for anything.'],
    ['Local database first', 'No mandatory cloud. Your radio history and places stay on your device, with optional encryption at rest.'],
    ['Context is opt-in', 'Aircraft and orbital feeds are modules you switch on. Local sensing works fully offline.'],
    ['Share safely', 'Exports default to coarse coordinates, time buckets and hashed identifiers.'],
];

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const radarY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
    const radarScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

    return (
        <section ref={ref} aria-labelledby="sotreus-hero" className="relative overflow-hidden md:min-h-screen">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(242,179,61,0.12),transparent_55%)]" />
            <motion.div
                style={{ y: radarY, scale: radarScale }}
                className="absolute -right-[30%] top-24 aspect-square w-[120%] opacity-60 md:-right-[4%] md:top-[8%] md:w-[min(56vw,860px)] md:opacity-100"
            >
                <SignalRadar />
            </motion.div>

            <div className="relative mx-auto flex max-w-[1440px] flex-col justify-end px-6 pb-16 pt-[440px] md:min-h-screen md:px-14 md:pb-20 md:pt-32">
                <Eyebrow className="text-sotreus">A NetSepio product · Situational awareness, privately yours</Eyebrow>
                <h1 id="sotreus-hero" className="mt-4 font-display text-[clamp(84px,19vw,300px)] uppercase leading-[0.8]">
                    <span className="footage-amber">Sotreus</span>
                </h1>
                <p className="mt-8 text-3xl font-semibold tracking-tight md:text-4xl">{SOTREUS.tagline}</p>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fog">{SOTREUS.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <a href={SOTREUS.download} target="_blank" rel="noreferrer" className="btn-sotreus">
                        Download for Android <FiArrowUpRight />
                    </a>
                    <a href={SOTREUS.site} target="_blank" rel="noreferrer" className="btn-line">
                        Visit sotreus.com <FiArrowUpRight />
                    </a>
                </div>
            </div>
        </section>
    );
};

const SotreusPage = () => (
    <>
        <Hero />

        <section aria-labelledby="gap-title" className="px-6 py-28 md:px-14 md:py-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-sotreus">01 · The visibility gap</Eyebrow>
                <h2 id="gap-title" className="sr-only">The visibility gap</h2>
                <div className="mt-8 space-y-5">
                    <ScrubText text="Infrastructure can sense, log and correlate." className="text-3xl font-semibold leading-tight tracking-tight md:text-6xl" />
                    <ScrubText text="The person moving through it usually has no comparable view." className="text-3xl font-semibold leading-tight tracking-tight md:text-6xl" />
                </div>
                <motion.p {...reveal} className="mt-12 max-w-2xl text-xl leading-relaxed text-fog">
                    Beacons, drones, vehicle electronics, building sensors and aircraft all broadcast around you.{' '}
                    <span className="text-white">Sotreus closes part of that gap, honestly, and only with what your devices can observe.</span>
                </motion.p>
            </div>
        </section>

        <section aria-labelledby="answers-title" className="px-6 pb-28 md:px-14 md:pb-40">
            <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
                <div>
                    <Eyebrow className="text-sotreus">02 · How it works</Eyebrow>
                    <h2 id="answers-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
                        Walk into any space. <span className="text-sotreus">Get five answers.</span>
                    </h2>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-fog">
                        Your Android phone is the first sensor. Sotreus observes nearby Bluetooth LE and visible Wi-Fi, learns what is normal
                        for a place, and keeps the evidence on your device.
                    </p>
                </div>
                <ol className="border-t border-line">
                    {SOTREUS_ANSWERS.map(([question, answer], i) => (
                        <motion.li key={question} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-6">
                            <span className="font-mono text-sm text-sotreus">0{i + 1}</span>
                            <div>
                                <h3 className="text-2xl font-semibold">{question}</h3>
                                <p className="mt-2 leading-relaxed text-fog">{answer}</p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>

        <section aria-labelledby="sources-title" className="border-y border-line bg-ink-2/50 px-6 py-28 md:px-14 md:py-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-sotreus">03 · Context fusion</Eyebrow>
                <h2 id="sources-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">One timeline. Three kinds of source.</h2>
                <div className="mt-14 grid gap-4 lg:grid-cols-3">
                    {sources.map((source, i) => (
                        <motion.div key={source.kind} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="rounded-3xl border border-line bg-ink p-8">
                            <span className={`flex items-center gap-3 font-mono text-sm uppercase tracking-[0.14em] ${source.tone}`}>
                                <span className={`h-3 w-3 rounded-full ${source.dot}`} />
                                {source.kind}
                            </span>
                            <p className="mt-6 text-lg leading-relaxed text-white/85">{source.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        <section aria-labelledby="memory-title" className="px-6 py-28 md:px-14 md:py-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-sotreus">04 · Encounter memory</Eyebrow>
                <h2 id="memory-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">Sotreus remembers.</h2>
                <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {memory.map(([title, text], i) => (
                        <motion.div key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="flex min-h-[240px] flex-col rounded-3xl border border-line p-7">
                            <span className="font-mono text-sm text-sotreus">0{i + 1}</span>
                            <h3 className="mt-auto pt-10 font-display text-4xl uppercase">{title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-fog">{text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        <section aria-labelledby="edge-title" className="px-6 pb-28 md:px-14 md:pb-40">
            <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[40px] border border-[#3B3220] bg-[#0B0A07] p-8 md:p-16">
                <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                    <div>
                        <Eyebrow className="text-sotreus">05 · Sotreus Edge</Eyebrow>
                        <h2 id="edge-title" className="mt-5 font-display text-5xl uppercase leading-[0.92] text-sotreus-bone md:text-7xl">
                            Keeps observing <span className="text-sotreus">when your phone can&apos;t.</span>
                        </h2>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#C9CBCF]">
                            A pocket companion that scans, timestamps and stores on its own battery, then syncs to the app over Bluetooth. The
                            app stays the brain. Edge becomes the always-on sensing layer, and the same node can switch to Meshtastic for
                            off-grid comms.
                        </p>
                        <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#A3A7AE]">
                            Honest boundary: Edge is not an ADS-B or satellite receiver. Aircraft context stays network-reported and orbital
                            context stays predicted.
                        </p>
                        <a href={SOTREUS.edge} target="_blank" rel="noreferrer" className="btn-sotreus mt-8">
                            Explore Edge on sotreus.com <FiArrowUpRight />
                        </a>
                    </div>
                    <dl className="grid gap-px overflow-hidden rounded-3xl border border-[#3B3220] bg-[#3B3220] sm:grid-cols-2">
                        {specs.map(([label, value, note]) => (
                            <div key={label} className="bg-[#0B0A07] p-6">
                                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-[#A3A7AE]">{label}</dt>
                                <dd className="mt-3">
                                    <span className="block text-xl font-semibold text-sotreus-bone">{value}</span>
                                    <span className="mt-1 block text-sm leading-relaxed text-[#A3A7AE]">{note}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>

        <section aria-labelledby="trust-title" className="px-6 pb-28 md:px-14 md:pb-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-sotreus">06 · Privacy and trust</Eyebrow>
                <h2 id="trust-title" className="mt-5 max-w-5xl font-display text-6xl uppercase leading-[0.9] md:text-8xl">
                    What is yours stays <span className="text-sotreus">on your devices.</span>
                </h2>
                <div className="mt-14 grid gap-4 md:grid-cols-2">
                    {trust.map(([title, text], i) => (
                        <motion.div key={title} {...reveal} transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }} className="rounded-3xl border border-line p-8">
                            <h3 className="text-2xl font-semibold">{title}</h3>
                            <p className="mt-3 leading-relaxed text-fog">{text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        <section aria-labelledby="sotreus-cta" className="px-6 pb-28 md:px-14 md:pb-36">
            <motion.div {...reveal} className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[40px] border border-[#3B3220] bg-ink-2 px-6 py-20 text-center md:px-16 md:py-28">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(242,179,61,0.25),transparent_60%)]" />
                <div className="relative">
                    <h2 id="sotreus-cta" className="mx-auto max-w-4xl font-display text-5xl uppercase leading-[0.92] md:text-8xl">
                        See the signals around you.
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog">
                        Download Sotreus for Android, and add Edge when you want sensing that keeps going on its own battery.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                        <a href={SOTREUS.download} target="_blank" rel="noreferrer" className="btn-sotreus">Download for Android <FiArrowUpRight /></a>
                        <a href={SOTREUS.site} target="_blank" rel="noreferrer" className="btn-line">Visit sotreus.com <FiArrowUpRight /></a>
                        <a href={SOTREUS.source} target="_blank" rel="noreferrer" className="btn-line">Source on GitHub <FiArrowUpRight /></a>
                    </div>
                </div>
            </motion.div>
        </section>
    </>
);

export default SotreusPage;
