'use client';

import { motion } from 'framer-motion';
import { Code2, Database, Github, Linkedin, Mail, Palette, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: Palette,
    title: 'Conversion-focused websites',
    desc: 'Polished portfolio, brand, and service websites with crisp messaging, responsive layouts, and fast page speed.',
  },
  {
    icon: Code2,
    title: 'MVPs and web apps',
    desc: 'From auth and dashboards to admin panels and payment-ready flows, built with maintainable full-stack foundations.',
  },
  {
    icon: Database,
    title: 'Automation and data tools',
    desc: 'Python scripts, internal tools, reports, and workflows that remove repetitive manual work from your team.',
  },
];

const team = [
  {
    name: 'Devang Rajput',
    role: 'Development Expert / MERN, Next.js and ML',
    bio: 'Builds scalable, data-driven web apps with React, Next.js, Node.js, MongoDB, Firebase, and ML tooling. Experienced in client MERN/Next.js delivery, REST APIs, performance optimization, and AWS EC2 deployments.',
    github: 'https://github.com/rdevang71',
    linkedin: 'https://linkedin.com/in/devang-rajput',
    email: 'rdevang71@gmail.com',
  },
  {
    name: 'Mohd Riyaz',
    role: 'Full-Stack Developer / React, Next.js and PostgreSQL',
    bio: 'Builds responsive modern web apps, AI-powered dashboards, data visualization systems, and full-stack platforms with React, Next.js, Node.js, Express, PostgreSQL, Supabase, and Firebase. Also brings digital marketing, video content, and social media optimization experience.',
    github: 'https://github.com/Moriyaz25',
    linkedin: 'https://linkedin.com/in/mohd-riyaz',
    email: 'moriyaz933@gmail.com',
  },
  {
    name: 'Mansi Pathak',
    role: 'Full-Stack Developer / Next.js, React and E-commerce',
    bio: 'Creates scalable responsive web apps with React, Next.js, Node.js, Express, Tailwind, MySQL, PostgreSQL, and MongoDB. Experienced in clean UI systems, API integration, authentication, dashboards, e-commerce workflows, and production web delivery at Trinity Stack Infotech.',
    github: 'https://github.com/MansiPathak06',
    linkedin: 'https://linkedin.com/in/mansi-pathak-8516b72ba',
    email: 'pathakmansi608@gmail.com',
  },
];

export default function Team() {
  return (
    <section id="team" className="section-shell image-band relative py-28 px-5 md:px-10">
      <div className="relative max-w-6xl mx-auto">
        <SectionHeader
          index="01"
          title="What clients hire us for"
          path="services"
          eyebrow="Small team, senior attention, practical delivery."
        />

        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="clay-panel rounded-2xl p-6 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/12 text-accent border border-accent/15">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-[1.75rem] border border-line/70 bg-surface/35 p-4 md:p-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 px-1">
            <h3 className="font-display text-2xl font-semibold">Meet the builders</h3>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-xs text-accent">
              <ShieldCheck size={14} />
              Direct access, no handoff maze
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group relative clay-panel rounded-2xl p-6 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-accent/18 via-indigo/14 to-coral/18 opacity-80" />
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/35 via-indigo/22 to-coral/30 border border-line/70 flex items-center justify-center font-display text-xl mb-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.16)]">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>

                <h3 className="relative font-display text-xl mb-1">{member.name}</h3>
                <p className="font-mono text-xs text-accent mb-4">{member.role}</p>
                <p className="text-muted text-sm leading-relaxed mb-6">{member.bio}</p>

                <div className="flex items-center gap-3 pt-4 border-t border-line/70">
                  <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} GitHub`} className="text-faint hover:text-accent transition-colors">
                    <Github size={18} />
                  </a>
                  <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} LinkedIn`} className="text-faint hover:text-accent transition-colors">
                    <Linkedin size={18} />
                  </a>
                  <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className="text-faint hover:text-accent transition-colors">
                    <Mail size={18} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ index, title, path, eyebrow }) {
  return (
    <div className="mb-14 flex items-end justify-between flex-wrap gap-4">
      <div className="max-w-2xl">
        <p className="font-mono text-xs text-accent mb-3 tracking-wide">{index} / {path}</p>
        <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight text-balance">{title}</h2>
        {eyebrow && <p className="mt-4 text-muted leading-relaxed">{eyebrow}</p>}
      </div>
      <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-line via-accent/40 to-transparent min-w-32" />
    </div>
  );
}
