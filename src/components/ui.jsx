'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/* Small mono label above headings. */
export const Eyebrow = ({ children, className = 'text-brand-cyan' }) => (
    <p className={`eyebrow ${className}`}>{children}</p>
);

/* Opens in a new tab when the URL leaves netsepio.com. */
export const SmartLink = ({ href, children, ...rest }) => {
    const external = /^https?:\/\//.test(href);
    return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...rest}>
            {children}
        </a>
    );
};

const ScrubWord = ({ children, progress, range }) => {
    const opacity = useTransform(progress, range, [0.16, 1]);
    return (
        <motion.span style={{ opacity }} className="inline-block whitespace-pre">
            {children}
        </motion.span>
    );
};

/* A sentence whose words light up as it scrolls through the viewport. */
export const ScrubText = ({ text, as: Tag = 'p', className = '' }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.45'] });
    const words = text.split(' ');
    return (
        <Tag ref={ref} className={className} aria-label={text}>
            <span aria-hidden="true">
                {words.map((word, i) => (
                    <ScrubWord key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                        {i < words.length - 1 ? `${word} ` : word}
                    </ScrubWord>
                ))}
            </span>
        </Tag>
    );
};

/* An oversized product word that drifts sideways while its section scrolls by. */
export const DriftWord = ({ children, from = '6%', to = '-28%', className = '' }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const x = useTransform(scrollYProgress, [0, 1], [from, to]);
    return (
        <div ref={ref} aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
            <motion.div style={{ x }} className={`whitespace-nowrap font-display uppercase leading-[0.8] ${className}`}>
                {children}
            </motion.div>
        </div>
    );
};

export const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] },
};
