'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { DOCS_URL } from "../lib/site";

export const NAV_LINKS = [
  { name: "Mission", url: "/mission" },
  { name: "Erebrus", url: "/erebrus" },
  { name: "Sotreus", url: "/sotreus" },
  { name: "Docs", url: DOCS_URL, external: true },
];

const isActive = (pathname, url) => pathname === url || pathname === `${url}/`;

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || isOpen ? "border-line bg-ink/80 py-3 backdrop-blur-md" : "border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-14">
        <Link href="/" className="flex items-center gap-3" aria-label="NetSepio home">
          <img src="/images/Logo.png" alt="NetSepio Logo" className="h-9 w-9" />
          <img src="/assets/NetSepio.svg" alt="NetSepio" className="h-5 md:h-6" />
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => {
            const active = !link.external && isActive(pathname, link.url);
            return (
              <li key={link.name}>
                <a
                  href={link.url}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`group relative font-mono text-[13px] uppercase tracking-[0.16em] transition-colors ${
                    active ? "text-white" : "text-fog hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-brand-cyan transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="min-h-[44px] rounded-full border border-white/20 px-5 font-mono text-xs uppercase tracking-[0.2em] text-white md:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[68px] bg-ink px-6 pt-10 md:hidden"
          >
            <ul className="flex flex-col gap-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={link.url}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noreferrer" : undefined}
                    onClick={() => setIsOpen(false)}
                    className="block font-display text-6xl uppercase text-white"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default NavBar;
