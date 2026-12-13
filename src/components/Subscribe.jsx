'use client';

import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import { Eyebrow, reveal } from "./ui";
import { SOCIALS } from "../lib/site";

const channels = [
  { name: "Discord", url: SOCIALS.discord },
  { name: "Telegram", url: SOCIALS.telegram },
  { name: "X", url: SOCIALS.x },
];

const Subscribe = () => {
  return (
    <section aria-labelledby="community-title" className="px-6 pb-24 md:px-14 md:pb-36">
      <motion.div
        {...reveal}
        className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[40px] border border-line bg-ink-2 px-6 py-20 text-center md:px-20 md:py-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(8,217,197,0.22),transparent_60%)]"
        />
        <div className="relative">
          <Eyebrow>Community</Eyebrow>
          <h2 id="community-title" className="mx-auto mt-6 max-w-4xl font-display text-5xl uppercase leading-[0.92] md:text-8xl">
            Build the sovereign internet <span className="footage-text">with us</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog">
            Follow NetSepio for launches and updates across Erebrus and Sotreus.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={SOCIALS.substack} target="_blank" rel="noreferrer" className="btn-light">
              Subscribe <FiArrowUpRight />
            </a>
            {channels.map((channel) => (
              <a key={channel.name} href={channel.url} target="_blank" rel="noreferrer" className="btn-line">
                {channel.name} <FiArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Subscribe;
