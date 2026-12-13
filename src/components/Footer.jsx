import React from "react";
import Link from "next/link";
import { FaDiscord, FaTelegramPlane, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { DOCS_URL, MISSION, SOCIALS } from "../lib/site";

const columns = [
  {
    title: "Products",
    links: [
      { name: "Erebrus", path: "/erebrus" },
      { name: "Sotreus", path: "/sotreus" },
      { name: "Docs", path: DOCS_URL, external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Mission", path: "/mission" },
      { name: "Privacy Policy", path: "/privacy.html" },
      { name: "Terms of Use", path: "/terms.html" },
    ],
  },
];

const socials = [
  { icon: FaXTwitter, url: SOCIALS.x, label: "X" },
  { icon: FaDiscord, url: SOCIALS.discord, label: "Discord" },
  { icon: FaTelegramPlane, url: SOCIALS.telegram, label: "Telegram" },
  { icon: FaGithub, url: SOCIALS.github, label: "GitHub" },
  { icon: FaLinkedinIn, url: SOCIALS.linkedin, label: "LinkedIn" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-20">
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="NetSepio home">
              <img src="/images/Logo.png" alt="NetSepio Logo" className="h-10 w-10" />
              <img src="/assets/NetSepio.svg" alt="NetSepio" className="h-6" />
            </Link>
            <p className="max-w-sm leading-relaxed text-fog">{MISSION}</p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-fog transition-colors hover:border-brand-cyan hover:text-white"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="eyebrow mb-6 text-brand-cyan">{column.title}</h3>
              <ul className="space-y-4">
                {column.links.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.path}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="text-fog transition-colors hover:text-white"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none font-display text-[22vw] uppercase leading-[0.78] text-white/[0.04] md:text-[17vw]"
        >
          NetSepio
        </p>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line py-8 md:flex-row md:items-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-fog/80">
            © {currentYear} NetSepio LLC · All rights reserved
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-fog/80">Sovereignty · Security · Privacy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
