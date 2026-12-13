'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowUpRight, FiCheck, FiMinus } from 'react-icons/fi';
import KeyTunnel from '../visuals/KeyTunnel';
import KeyPath from '../visuals/KeyPath';
import { Eyebrow, ScrubText, reveal } from '../ui';
import { EREBRUS, EREBRUS_TOOLS } from '../../lib/site';

const steps = [
    {
        title: 'Choose a node',
        body: 'Each PQ-capable node publishes a public sealing key, signed with its identity and WireGuard key, and replaces it every week. The Erebrus app checks that signature for the node you picked.',
    },
    {
        title: 'Seal a fresh key',
        body: 'Your device makes a random 32-byte preshared key and seals it to that node with age hybrid encryption: ML-KEM-768 + X25519. The gateway passes the sealed message along. It has no key to open it.',
    },
    {
        title: 'Install it at both ends',
        body: 'The node opens the message, checks that it names your device, this node and an expiry minutes away, then installs it. It confirms without ever sending the key back.',
    },
    {
        title: 'Use the tunnel',
        body: 'WireGuard mixes the key into every handshake. Once traffic passes through the sealed tunnel, the app shows pq_psk.',
    },
];

const sealed = [
    'Key delivery for the tunnel between your device and the node',
    'Recorded tunnel traffic, against future decryption',
    "The gateway's public TLS, with clients that offer hybrid key exchange",
];

const classical = [
    'WireGuard identity keys and node signatures (Ed25519)',
    'TLS certificates that authenticate the gateway and nodes',
    "Traffic after the exit node, which the site's own HTTPS protects",
    'For now: configs downloaded from the web, Windows and Linux apps, Drop and Private AI',
];

const sovereignty = [
    {
        tag: 'Run it',
        title: 'Host the exit yourself',
        body: 'Run a node in your office or your cloud, or pick one from the community network. The gateway arranges access without ever holding the tunnel key.',
        link: { label: 'Become an operator', href: EREBRUS.operators },
    },
    {
        tag: 'Require it',
        title: 'Required means required',
        body: 'Set your workspace quantum policy to Required. Classical connections are refused and recorded, not quietly downgraded, and only an owner can relax it.',
        link: { label: 'Erebrus for teams', href: EREBRUS.business },
    },
    {
        tag: 'Prove it',
        title: "Don't take our word for it",
        body: 'A PQ-capable badge on the node, a sealed confirmation from WireGuard on the node, and pq_psk in your app. The node source and its tests are public.',
        link: { label: 'Read the node source', href: EREBRUS.source },
    },
];

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section ref={ref} aria-labelledby="erebrus-hero" className="relative flex min-h-[760px] items-end overflow-hidden md:min-h-screen">
            <motion.div style={{ y }} className="absolute inset-0">
                <KeyTunnel />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />

            <motion.div style={{ opacity: fade }} className="relative mx-auto w-full max-w-[1440px] px-6 pb-16 pt-32 md:px-14 md:pb-20">
                <Eyebrow className="text-erebrus-hi">A NetSepio product · Post-quantum ready</Eyebrow>
                <h1 id="erebrus-hero" className="mt-4 font-display text-[clamp(84px,19vw,300px)] uppercase leading-[0.8]">
                    <span className="footage-ember">Erebrus</span>
                </h1>
                <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                    <div>
                        <p className="text-3xl font-semibold tracking-tight md:text-4xl">{EREBRUS.tagline}</p>
                        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fog">
                            A privacy toolkit on a community-run node network: VPN, Firewall, Drop and Private AI. Each VPN tunnel key is
                            sealed on your phone with <span className="whitespace-nowrap">ML-KEM-768</span> + X25519, so traffic recorded today stays sealed later.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href={EREBRUS.googlePlay} target="_blank" rel="noreferrer" className="btn-erebrus">
                            Get it on Google Play <FiArrowUpRight />
                        </a>
                        <a href={EREBRUS.testflight} target="_blank" rel="noreferrer" className="btn-line">
                            iPhone (TestFlight) <FiArrowUpRight />
                        </a>
                    </div>
                </div>
                <p className="mt-6 text-sm text-fog/80">{EREBRUS.pqAvailability}</p>
            </motion.div>
        </section>
    );
};

const ErebrusPage = () => (
    <>
        <Hero />

        <section id="quantum" aria-labelledby="harvest-title" className="scroll-mt-20 px-6 py-28 md:px-14 md:py-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-erebrus-hi">01 · Harvest now, decrypt later</Eyebrow>
                <h2 id="harvest-title" className="sr-only">Harvest now, decrypt later</h2>
                <div className="mt-8 space-y-5">
                    <ScrubText text="Encrypted traffic can be copied as it crosses the internet." className="text-3xl font-semibold leading-tight tracking-tight md:text-6xl" />
                    <ScrubText text="Copies can be stored for as long as someone cares to keep them." className="text-3xl font-semibold leading-tight tracking-tight md:text-6xl" />
                    <ScrubText text="Quantum computers are expected to break the key exchange that protects most of it." className="text-3xl font-semibold leading-tight tracking-tight md:text-6xl" />
                </div>
                <motion.p {...reveal} className="mt-12 max-w-2xl text-xl leading-relaxed text-fog">
                    No one needs a quantum computer to start this attack, only patience.{' '}
                    <span className="text-white">Erebrus seals your tunnel key now, so what is recorded today stays sealed later.</span>
                </motion.p>
            </div>
        </section>

        <section aria-labelledby="key-title" className="px-6 pb-28 md:px-14 md:pb-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-erebrus-hi">02 · Follow the key</Eyebrow>
                <h2 id="key-title" className="mt-5 max-w-4xl font-display text-5xl uppercase leading-[0.92] md:text-7xl">
                    Four hops. One key only your node can open.
                </h2>
                <motion.div {...reveal} className="panel mt-12 p-6 md:p-10">
                    <KeyPath />
                </motion.div>
                <ol className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {steps.map((step, i) => (
                        <motion.li key={step.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="rounded-3xl border border-line p-7">
                            <span className="font-mono text-sm text-erebrus-hi">0{i + 1}</span>
                            <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-fog">{step.body}</p>
                        </motion.li>
                    ))}
                </ol>
            </div>
        </section>

        <section aria-labelledby="boundary-title" className="px-6 pb-28 md:px-14 md:pb-40">
            <div className="mx-auto max-w-[1440px]">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Eyebrow className="text-erebrus-hi">03 · Where protection ends</Eyebrow>
                        <h2 id="boundary-title" className="mt-5 font-display text-5xl uppercase leading-[0.92] md:text-7xl">
                            What&apos;s sealed. What&apos;s still classical.
                        </h2>
                    </div>
                    <p className="max-w-md text-lg leading-relaxed text-fog">
                        Erebrus seals the part that can be harvested today, and is open about exactly where that line sits.
                    </p>
                </div>
                <div className="mt-12 grid gap-4 md:grid-cols-2">
                    <motion.div {...reveal} className="rounded-3xl bg-erebrus p-8 text-[#170700] md:p-10">
                        <p className="eyebrow">Post-quantum</p>
                        <ul className="mt-6 space-y-4">
                            {sealed.map((item) => (
                                <li key={item} className="flex gap-3 text-lg font-semibold">
                                    <FiCheck aria-hidden="true" className="mt-1 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                    <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="panel p-8 md:p-10">
                        <p className="eyebrow text-fog">Still classical</p>
                        <ul className="mt-6 space-y-4">
                            {classical.map((item) => (
                                <li key={item} className="flex gap-3 text-lg text-white/85">
                                    <FiMinus aria-hidden="true" className="mt-1 shrink-0 text-fog" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
                <p className="mt-6 max-w-3xl text-sm leading-relaxed text-fog/80">
                    Erebrus makes no FIPS or compliance claim. ML-KEM-768 is the post-quantum algorithm NIST standardized in 2024; paired with
                    X25519, the key stays protected unless both are broken.
                </p>
            </div>
        </section>

        <section aria-labelledby="sovereign-title" className="border-y border-line bg-ink-2/50 px-6 py-28 md:px-14 md:py-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-erebrus-hi">04 · Sovereignty</Eyebrow>
                <h2 id="sovereign-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
                    Your exit. Your policy. <span className="text-erebrus">Your proof.</span>
                </h2>
                <div className="mt-14 grid gap-4 lg:grid-cols-3">
                    {sovereignty.map((card, i) => (
                        <motion.div key={card.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="flex flex-col rounded-3xl border border-line bg-ink p-8">
                            <p className="eyebrow text-erebrus-hi">{card.tag}</p>
                            <h3 className="mt-6 text-2xl font-semibold">{card.title}</h3>
                            <p className="mt-3 leading-relaxed text-fog">{card.body}</p>
                            <a href={card.link.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-erebrus-hi hover:text-white">
                                {card.link.label} <FiArrowUpRight />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        <section aria-labelledby="tools-title" className="px-6 py-28 md:px-14 md:py-40">
            <div className="mx-auto max-w-[1440px]">
                <Eyebrow className="text-erebrus-hi">05 · The toolkit</Eyebrow>
                <h2 id="tools-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">One app. Four tools.</h2>
                <div className="mt-14 grid gap-4 md:grid-cols-2">
                    {EREBRUS_TOOLS.map((tool, i) => (
                        <motion.a
                            key={tool.code}
                            href={tool.url}
                            target="_blank"
                            rel="noreferrer"
                            {...reveal}
                            transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }}
                            className={`group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border p-8 transition-colors md:p-10 ${
                                tool.pq ? 'border-erebrus/60 bg-[radial-gradient(ellipse_at_top_left,rgba(255,107,53,0.18),transparent_60%)]' : 'border-line hover:border-erebrus/50'
                            }`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <span className="font-display text-6xl uppercase md:text-7xl">{tool.code}</span>
                                {tool.pq ? (
                                    <span className="rounded-full bg-erebrus px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#170700]">PQ ready</span>
                                ) : (
                                    <FiArrowUpRight className="text-2xl text-fog transition-colors group-hover:text-white" />
                                )}
                            </div>
                            <h3 className="mt-auto pt-12 text-2xl font-semibold">{tool.title}</h3>
                            <p className="mt-2 max-w-md leading-relaxed text-fog">{tool.text}</p>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>

        <section aria-labelledby="erebrus-cta" className="px-6 pb-28 md:px-14 md:pb-36">
            <motion.div {...reveal} className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[40px] border border-erebrus/30 bg-ink-2 px-6 py-20 text-center md:px-16 md:py-28">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(255,107,53,0.28),transparent_60%)]" />
                <div className="relative">
                    <h2 id="erebrus-cta" className="mx-auto max-w-4xl font-display text-5xl uppercase leading-[0.92] md:text-8xl">
                        Leave nothing readable for later.
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog">
                        Connect through a PQ-capable node in the Erebrus app, or bring post-quantum key delivery to your whole team.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                        <a href={EREBRUS.googlePlay} target="_blank" rel="noreferrer" className="btn-erebrus">Get it on Google Play <FiArrowUpRight /></a>
                        <a href={EREBRUS.testflight} target="_blank" rel="noreferrer" className="btn-line">iPhone (TestFlight) <FiArrowUpRight /></a>
                        <a href={EREBRUS.site} target="_blank" rel="noreferrer" className="btn-line">Visit erebrus.io <FiArrowUpRight /></a>
                        <a href={EREBRUS.docs} target="_blank" rel="noreferrer" className="btn-line">Read the docs <FiArrowUpRight /></a>
                    </div>
                </div>
            </motion.div>
        </section>
    </>
);

export default ErebrusPage;
