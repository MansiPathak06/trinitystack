'use client';

import dynamic from 'next/dynamic';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Team from '@/components/Team';
import Stack from '@/components/Stack';
import Work from '@/components/Work';
import Process from '@/components/Process';
import Contact from '@/components/Contact';

// 3D scene only renders client-side because Three.js needs the browser.
const HeroScene = dynamic(() => import('@/components/HeroScene'), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative">
      <HeroScene />
      <Nav />
      <Hero />
      <Team />
      <Stack />
      <Work />
      <Process />
      <Contact />
    </main>
  );
}
