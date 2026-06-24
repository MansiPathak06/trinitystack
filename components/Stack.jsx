'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeader } from './Team';

const stackGroups = [
  {
    label: 'MERN',
    nodes: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    detail: 'Used for scalable full-stack apps, protected APIs, dashboards, streaming platforms, reusable UI systems, and production-ready client delivery.',
    outcomes: ['JWT auth', 'REST APIs', 'Reusable UI'],
  },
  {
    label: 'Next.js',
    nodes: ['Next.js', 'Tailwind', 'React Router', 'Vercel'],
    detail: 'Ideal for polished interfaces, responsive product pages, admin dashboards, service websites, and modern client-facing platforms.',
    outcomes: ['Responsive UI', 'Admin dashboards', 'Fast deployment'],
  },
  {
    label: 'Commerce',
    nodes: ['MySQL', 'PostgreSQL', 'Razorpay', 'Orders'],
    detail: 'E-commerce and booking systems with product catalogs, checkout flows, user dashboards, admin panels, order tracking, and payment integrations.',
    outcomes: ['Cart checkout', 'Order history', 'Booking flows'],
  },
  {
    label: 'AI + Data',
    nodes: ['Python', 'OpenCV', 'Gemini AI', 'Recharts'],
    detail: 'Practical AI, machine learning, computer vision, automation, and data visualization work for insight-heavy products and dashboards.',
    outcomes: ['Gesture control', 'AI insights', 'Chart dashboards'],
  },
  {
    label: 'Backend + Cloud',
    nodes: ['Node.js', 'Express.js', 'PostgreSQL', 'AWS EC2'],
    detail: 'Reliable backend APIs, secure databases, cloud deployments, and operational systems for retail, healthcare, robotics, and business workflows.',
    outcomes: ['REST APIs', 'PostgreSQL', 'Cloud deployment'],
  },
];

export default function Stack() {
  const [active, setActive] = useState(0);
  const selected = stackGroups[active];

  return (
    <section id="stack" className="relative py-28 px-5 md:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="02"
          title="Modern stack, chosen for outcomes"
          path="stack"
          eyebrow="We use familiar, production-ready tools so your product is easy to host, maintain, and improve."
        />

        <div className="grid lg:grid-cols-[300px_1fr] gap-7">
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {stackGroups.map((group, i) => (
              <button
                key={group.label}
                onClick={() => setActive(i)}
                className={`shrink-0 text-left px-5 py-4 rounded-2xl border font-mono text-sm transition-all duration-300 ${
                  active === i
                    ? 'border-accent/60 bg-accent/15 text-accent shadow-[0_0_30px_rgb(var(--color-accent)/0.13)]'
                    : 'border-line/70 bg-surface/40 text-muted hover:border-faint hover:bg-surface/60'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="relative clay-panel rounded-[1.75rem] p-6 md:p-10 min-h-[360px] overflow-hidden">
            <div className="absolute inset-0 mesh-grid opacity-20" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="relative grid md:grid-cols-[1fr_280px] gap-8 items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    {selected.nodes.map((node, i) => (
                      <motion.div
                        key={node}
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.06 }}
                        className="relative px-5 py-3 bg-base/80 border border-accent/30 rounded-2xl font-mono text-sm text-text shadow-[0_10px_28px_rgb(var(--color-accent)/0.08)]"
                      >
                        {node}
                      </motion.div>
                    ))}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">{selected.label} builds</h3>
                  <p className="text-muted leading-relaxed max-w-xl">{selected.detail}</p>
                </div>

                <div className="rounded-2xl border border-line/70 bg-base/60 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
                  <p className="font-mono text-xs text-faint mb-4">Typical deliverables</p>
                  <div className="space-y-3">
                    {selected.outcomes.map((outcome) => (
                      <div key={outcome} className="flex items-center gap-3 text-sm text-muted">
                        <CheckCircle2 size={16} className="text-accent" />
                        {outcome}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
