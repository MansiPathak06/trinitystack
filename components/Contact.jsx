'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail, MessageSquareText } from 'lucide-react';

const checklist = ['Project goal', 'Timeline', 'Budget range'];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-5 md:px-10 image-band">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="clay-panel rounded-[2rem] p-6 md:p-10 lg:p-12 overflow-hidden relative shadow-[0_0_90px_rgb(var(--color-accent)/0.14)]"
        >
          <div className="absolute inset-0 mesh-grid opacity-20" />
          <div className="relative grid lg:grid-cols-[1fr_360px] gap-10 items-center">
            <div>
              <p className="font-mono text-xs text-accent mb-4">05 / contact</p>
              <h2 className="font-display text-4xl md:text-6xl font-semibold mb-6 text-balance">
                Have a project that needs to look sharp and actually work?
              </h2>
              <p className="text-muted text-lg leading-relaxed max-w-2xl">
                Send the rough idea. We will reply with the cleanest path to build it, a realistic timeline, and the first questions worth answering.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="mailto:team@example.com?subject=Project inquiry for Trinity Stack"
                  className="soft-button inline-flex items-center gap-2 px-7 py-4 bg-accent text-[rgb(var(--color-base))] text-base font-semibold rounded-xl hover:bg-accent/90 transition-all hover:-translate-y-0.5"
                >
                  <Mail size={20} />
                  team@example.com
                  <ArrowUpRight size={18} />
                </a>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-7 py-4 border border-line/80 bg-surface/40 text-text rounded-xl hover:border-accent/50 hover:bg-accent/10 transition-all hover:-translate-y-0.5 font-medium"
                >
                  View proof
                </a>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-line/70 bg-base/70 p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-coral/12 text-coral">
                <MessageSquareText size={24} />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-4">What to include</h3>
              <div className="space-y-3">
                {checklist.map((item) => (
                  <div key={item} className="rounded-2xl border border-line/70 bg-surface/45 px-4 py-3 text-sm text-muted">
                    {item}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm text-faint leading-relaxed">
                A short message is enough. We can help shape the scope once we understand the outcome you want.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-faint font-mono text-xs">
          <p>Copyright {new Date().getFullYear()} Trinity Stack Studio. Built by the three of us.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-accent transition-colors" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href="#" className="hover:text-accent transition-colors" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
