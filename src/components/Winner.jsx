'use client';

import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { Eyebrow, reveal } from "./ui";

const partners = [
  { img: "radarthack", name: "Radar Hackathon" },
  { img: "ethsea", name: "ETH SEA" },
  { img: "ivscrypto", name: "IVS Crypto" },
  { img: "aptos", name: "Aptos" },
  { img: "soonami", name: "Soonami" },
  { img: "akindo", name: "Akindo" },
];

const highlights = [
  {
    tag: "4th place",
    text: "4th Place Solana Radarhack DePIN",
    url: "https://arena.colosseum.org/projects/explore/netsepio",
  },
  {
    tag: "Grand prize",
    text: "Grand Prize at ETH SEA Demoday, Bali",
    url: "https://netsepio.substack.com/p/erebrus-protocol-by-netsepio-wins",
  },
  {
    tag: "Grand prize",
    text: "Grand Prize at IVS Crypto Demoday, Japan",
    url: "https://x.com/NetSepio/status/1810538904186982587",
  },
  {
    tag: "Grand prize",
    text: "Grand Prize at Aptos Hackathon, Singapore",
    url: "https://x.com/overmind_xyz/status/1701980625128071375",
  },
  {
    tag: "Fast track",
    text: "On the Fast Track Prize at Soonami Venturethon",
    url: "https://soonami.io/post/soonami-cohort-4-winners",
  },
  {
    tag: "Multiple wins",
    text: "Several Prizes at Akindo WaveHack",
    url: "https://app.akindo.io/communities/0n1VBlaXvCRPQVDG/products/La4OvOMglhWdMwjp",
  },
];

const Winners = () => {
  return (
    <section id="winners" aria-labelledby="winners-title" className="relative scroll-mt-20 px-6 py-24 md:px-14 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <motion.div {...reveal} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Track record</Eyebrow>
            <h2 id="winners-title" className="mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
              Join the <span className="footage-text">Winners</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-fog">
            Tested in front of the judges at hackathons and demo days around the world, and on the record.
          </p>
        </motion.div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <motion.ul {...reveal} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {partners.map((partner) => (
              <li
                key={partner.img}
                className="group flex aspect-square items-center justify-center rounded-2xl border border-line bg-ink-2/60 p-6 transition-colors hover:border-brand-cyan/50"
              >
                <img
                  src={`/images/${partner.img}.png`}
                  alt={partner.name}
                  className="h-full w-full object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                />
              </li>
            ))}
          </motion.ul>

          <motion.ul {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="border-t border-line">
            {highlights.map((item) => (
              <li key={item.text}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-6 border-b border-line py-5 transition-colors hover:border-brand-cyan/50"
                >
                  <span className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                    <span className="w-32 shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-brand-cyan">{item.tag}</span>
                    <span className="text-lg text-white/90 transition-colors group-hover:text-white">{item.text}</span>
                  </span>
                  <FiArrowUpRight className="shrink-0 text-xl text-fog transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
};

export default Winners;
