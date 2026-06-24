'use client';

import { motion } from 'framer-motion';
import { ClipboardCheck, Rocket, Search, Wrench } from 'lucide-react';
import { SectionHeader } from './Team';

const steps = [
  {
    step: '01',
    title: 'Discover',
    desc: 'We clarify the goal, users, must-have features, timeline, and what success should look like after launch.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'You get a clear scope, milestones, stack recommendation, and delivery estimate before development begins.',
    icon: ClipboardCheck,
  },
  {
    step: '03',
    title: 'Build',
    desc: 'We ship in visible increments with staging links, progress updates, and quick feedback loops.',
    icon: Wrench,
  },
  {
    step: '04',
    title: 'Launch',
    desc: 'We deploy, document the handover, monitor the release, and support the first improvements.',
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-28 px-5 md:px-10 overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent hidden md:block" />
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="04"
          title="A process clients can trust"
          path="workflow"
          eyebrow="No disappearing act. You always know what is being built, why it matters, and what comes next."
        />

        <div className="relative grid md:grid-cols-4 gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative clay-panel rounded-2xl p-6 hover:-translate-y-1 hover:border-coral/50 transition-all duration-300"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="font-mono text-sm text-accent">{s.step}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-coral/12 text-coral border border-line/70">
                    <Icon size={19} />
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
