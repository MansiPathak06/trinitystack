'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';

const links = [
  { label: 'Services', href: '#team' },
  { label: 'Stack', href: '#stack' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem('trinity-stack-theme');
    const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    const nextTheme = saved || preferred;
    setTheme(nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    window.localStorage.setItem('trinity-stack-theme', nextTheme);
    document.documentElement.classList.toggle('light', nextTheme === 'light');
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-base/72 backdrop-blur-2xl border-b border-line/70 shadow-lg shadow-black/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10 min-h-16 py-3 flex items-center justify-between gap-3">
        <a href="#top" className="font-mono text-sm text-text flex items-center gap-3 shrink-0">
          <img
            src="/favicon.svg"
            alt="Trinity Stack logo"
            className="h-10 w-10 rounded-2xl border border-line/70 bg-black object-cover shadow-[0_0_24px_rgb(var(--color-accent)/0.18)]"
          />
          <span className="hidden sm:inline tracking-wide">Trinity Stack</span>
        </a>

        <div className="hidden md:flex items-center gap-1 font-mono text-[13px] rounded-2xl border border-line/70 bg-surface/48 px-1.5 py-1.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-muted hover:text-text transition-colors rounded-xl hover:bg-accent/10"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-line/70 bg-surface/65 text-text backdrop-blur-xl transition-colors hover:border-accent/60 hover:text-accent"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-[13px] px-4 py-2.5 border border-accent/50 text-accent rounded-2xl bg-accent/10 hover:bg-accent hover:text-[rgb(var(--color-base))] transition-colors"
          >
            Hire us
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
