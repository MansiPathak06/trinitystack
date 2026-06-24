'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Building2, Cloud, FileText, GraduationCap, HeartPulse, Home, MousePointer2, PackageCheck, ShoppingCart, Store, Video } from 'lucide-react';
import { SectionHeader } from './Team';

const projects = [
  {
    title: 'Video Streaming Web App',
    tag: 'MERN / JWT / Cloudinary',
    description:
      'A full-stack video streaming platform with secure JWT authentication, protected API routes, user channels, video uploads, streaming workflows, and optimized media delivery.',
    stack: ['React.js', 'Express.js', 'MongoDB Atlas', 'Multer', 'Cloudinary'],
    result: 'Scalable media platform',
    icon: Video,
    link: '#',
  },
  {
    title: 'Blogging Web App',
    tag: 'React.js / Firebase',
    description:
      'A responsive blogging platform with Firebase Authentication, Firestore-backed CRUD operations, real-time post synchronization, and dynamic commenting.',
    stack: ['React.js', 'Firebase Auth', 'Firestore', 'Realtime UI'],
    result: 'Live content publishing',
    icon: FileText,
    link: '#',
  },
  {
    title: 'Gesture Mouse',
    tag: 'Python / OpenCV',
    description:
      'A computer-vision gesture control system for real-time cursor interaction, including click, scroll, navigation, adaptive thresholding, and multi-gesture support.',
    stack: ['Python', 'OpenCV', 'PyAutoGUI', 'Computer Vision'],
    result: 'Hands-free interaction',
    icon: MousePointer2,
    link: '#',
  },
  {
    title: 'ROS on AWS',
    tag: 'ROS Noetic / AWS EC2',
    description:
      'A cloud robotics setup deploying ROS Noetic on AWS EC2 with Linux networking, stable node communication, IAM-secured resources, and automated deployment configuration.',
    stack: ['ROS Noetic', 'AWS EC2', 'IAM', 'Linux', 'Automation'],
    result: 'Cloud simulation ready',
    icon: Cloud,
    link: '#',
  },
  {
    title: 'VizAssistance',
    tag: 'React / Supabase / Gemini AI',
    description:
      'An AI-powered data visualization platform that turns CSV and Excel datasets into interactive dashboards with automated chart generation, AI insights, user history, and secure Supabase authentication.',
    stack: ['React.js', 'Supabase', 'Gemini AI', 'Recharts', 'Tailwind'],
    result: 'AI dashboard generation',
    icon: BarChart3,
    link: '#',
  },
  {
    title: 'RetailFlow',
    tag: 'Next.js / Node.js / PostgreSQL',
    description:
      'A billing and inventory management system for retail businesses with product management, real-time stock tracking, low-stock monitoring, invoice generation, sales records, and analytics dashboards.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
    result: 'Retail operations platform',
    icon: PackageCheck,
    link: '#',
  },
  {
    title: 'MTBOSS Construction Website',
    tag: 'Next.js / Node.js / PostgreSQL',
    description:
      'A modern construction company website with infrastructure services, featured projects, achievements, client feedback, inquiry management, admin dashboard, and responsive optimized pages.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Admin Dashboard'],
    result: 'Service website with admin',
    icon: Building2,
    link: '#',
  },
  {
    title: 'Muft Madad Healthcare Platform',
    tag: 'Next.js / Express / PostgreSQL',
    description:
      'A full-stack healthcare support platform for patient assistance and treatment support, with responsive UI, backend APIs, secure database integration, and smooth navigation.',
    stack: ['Next.js', 'Express.js', 'Node.js', 'PostgreSQL'],
    result: 'Healthcare assistance flow',
    icon: HeartPulse,
    link: '#',
  },
  {
    title: 'EduFlex',
    tag: 'React.js / Frontend',
    description:
      'A responsive e-learning frontend with course listings, learning dashboards, clean UI structure, and intuitive navigation across devices.',
    stack: ['React.js', 'Responsive UI', 'Course Dashboard'],
    result: 'Online learning interface',
    icon: GraduationCap,
    link: '#',
  },
  {
    title: 'Kara Homes',
    tag: 'Next.js / Tailwind / MySQL',
    description:
      'A brass products e-commerce platform with admin and user dashboards, product management, order tracking, secure backend APIs, cart, checkout, and user data workflows.',
    stack: ['Next.js', 'Tailwind CSS', 'Node.js', 'MySQL'],
    result: 'Full e-commerce system',
    icon: ShoppingCart,
    link: '#',
  },
  {
    title: 'HerbsFox',
    tag: 'React / Node.js / MySQL',
    description:
      'A full-featured e-commerce web app with product listings, user authentication, order history, Razorpay and COD payment flows, and responsive navigation with React Router.',
    stack: ['React.js', 'Node.js', 'MySQL', 'Razorpay'],
    result: 'Commerce checkout flow',
    icon: Store,
    link: '#',
  },
  {
    title: 'HomeEase',
    tag: 'Next.js / Express / PostgreSQL',
    description:
      'An on-demand home services platform with user authentication, booking management, admin dashboard, Razorpay integration, and full-stack service workflows.',
    stack: ['Next.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    result: 'Service booking platform',
    icon: Home,
    link: '#',
  },
  {
    title: 'Jigyasa Hospital',
    tag: 'Next.js / Express / PostgreSQL',
    description:
      'A full-stack hospital management website with responsive UI, smooth navigation, backend APIs, and database integration for efficient, scalable data handling.',
    stack: ['Next.js', 'Express.js', 'Node.js', 'PostgreSQL'],
    result: 'Hospital management site',
    icon: HeartPulse,
    link: '#',
  },
];

export default function Work() {
  return (
    <section id="work" className="section-shell image-band relative py-28 px-5 md:px-10">
      <div className="relative max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          title="Development work shaped around real builds"
          path="case-studies"
          eyebrow="Selected projects from the team portfolio, covering full-stack platforms, AI dashboards, real-time apps, computer vision, and cloud systems."
        />

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group clay-panel rounded-[1.5rem] p-6 md:p-7 hover:border-accent/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-7 flex items-start justify-between gap-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-accent border border-line/70 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
                    <Icon size={23} />
                  </div>
                  <ArrowUpRight
                    size={24}
                    className="text-faint group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0"
                  />
                </div>

                <p className="font-mono text-xs text-accent mb-3">{project.tag}</p>
                <h3 className="font-display text-2xl font-semibold mb-4 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-6 min-h-[88px]">
                  {project.description}
                </p>

                <div className="mb-6 rounded-2xl border border-gold/20 bg-gold/10 px-4 py-3 text-sm font-medium text-gold">
                  {project.result}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[11px] px-3 py-1.5 bg-base/70 border border-line/70 rounded-xl text-faint"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
