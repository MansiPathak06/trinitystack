'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CheckCircle2, Clock3, Sparkles } from 'lucide-react';

const proof = [
  { value: '3', label: 'focused engineers' },
  { value: '2-8 wk', label: 'typical launches' },
  { value: '100%', label: 'build to deploy' },
];

const promises = ['Product strategy', 'Clean UI systems', 'Production deployment'];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center px-5 md:px-10 pt-28 pb-12 overflow-hidden image-band">
      <div className="absolute inset-x-0 top-0 h-[72vh] mesh-grid opacity-35" />
      <div className="absolute inset-0 topo-lines opacity-35 [mask-image:linear-gradient(120deg,black,transparent_68%)]" />

      <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-[1.02fr_0.98fr] gap-8 xl:gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/12 px-4 py-2 font-mono text-xs text-accent mb-6 shadow-[0_0_32px_rgb(var(--color-accent)/0.14)] backdrop-blur-xl"
          >
            <Sparkles size={14} />
            Available for client projects
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-[3.35rem] md:text-7xl lg:text-[5.6rem] font-semibold leading-[0.94] text-balance tracking-normal"
          >
            We design and ship
            <br />
            <span className="gradient-text">web products</span>
            <br />
            clients can sell.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-7 max-w-2xl text-muted text-lg leading-relaxed"
          >
            Trinity Stack is a compact full-stack studio for founders, agencies, and growing teams that need a sharp website, SaaS dashboard, automation tool, or MVP built with taste and discipline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="soft-button inline-flex items-center gap-2 px-6 py-3 bg-accent text-[rgb(var(--color-base))] text-base font-semibold rounded-xl hover:bg-accent/90 transition-all hover:-translate-y-0.5"
            >
              Start a project
              <ArrowUpRight size={18} />
            </a>
            <a
              href="#work"
              className="px-6 py-3 border border-line/80 bg-surface/45 text-text rounded-xl hover:border-accent/50 hover:bg-accent/10 transition-all hover:-translate-y-0.5 font-medium backdrop-blur-xl"
            >
              View work
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-3 text-sm text-muted"
          >
            {promises.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 size={16} className="text-accent" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="clay-panel rounded-[1.75rem] p-4 md:p-5 shadow-[0_0_80px_rgb(var(--color-coral)/0.12)]"
        >
          <div className="rounded-[1.35rem] border border-line/70 bg-base/62 overflow-hidden">
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </div>
              <span className="font-mono text-[11px] text-faint">launch-plan.json</span>
            </div>

            <div className="p-5 md:p-6 space-y-5">
              <div>
                <p className="font-mono text-xs text-accent mb-2">Current offer</p>
                <h2 className="font-display text-2xl md:text-3xl font-semibold leading-tight">Client-ready web app in focused sprints</h2>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {proof.map((item) => (
                  <div key={item.label} className="clay-panel rounded-2xl p-4">
                    <p className="font-display text-2xl text-text">{item.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {['Discovery call and roadmap', 'Weekly demo links', 'Deployment and handover'].map((item, i) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-surface/45 px-4 py-3 border border-line/50">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 text-xs font-mono text-accent">
                      0{i + 1}
                    </span>
                    <span className="text-sm text-muted">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-gold/20 bg-gold/10 px-4 py-3 text-sm font-medium text-gold">
                <Clock3 size={17} />
                Reply within 24 hours on new project requests
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#team"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="relative max-w-6xl mx-auto w-full mt-14 flex items-center gap-3 text-faint font-mono text-xs"
      >
        <ArrowDown size={14} className="animate-bounce" />
        Explore services
      </motion.a>
    </section>
  );
}
