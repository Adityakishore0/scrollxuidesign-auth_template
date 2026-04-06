'use client';

import { motion } from 'motion/react';
import { Reel, ReelItem } from '@/components/ui/reel';
import { OrbButton } from '@/components/ui/orb-button';
import Link from 'next/link';

const reelItems: ReelItem[] = [
  { id: 'reel-0', type: 'image', src: 'https://scrollxui.dev/assets/blocks/hero-sections.png' },
  { id: 'reel-1', type: 'image', src: 'https://scrollxui.dev/assets/blocks/footers.png' },
  { id: 'reel-2', type: 'image', src: 'https://scrollxui.dev/assets/blocks/bento.png' },
  { id: 'reel-3', type: 'image', src: 'https://scrollxui.dev/assets/blocks/pricing-sections.png' },
  { id: 'reel-4', type: 'image', src: 'https://scrollxui.dev/assets/blocks/contact-sections.png' },
  { id: 'reel-5', type: 'image', src: 'https://scrollxui.dev/assets/blocks/testimonials.png' },
];

export default function HeroWithReel() {
  return (
    <div className='min-h-screen w-full bg-zinc-50 dark:bg-zinc-950 flex flex-col pt-16 overflow-hidden transition-colors duration-500'>
      <div className='flex-1 flex flex-col items-center pt-10 pb-16 text-center px-4'>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className='text-4xl md:text-6xl font-bold text-zinc-900 dark:text-white max-w-2xl leading-tight tracking-tight'
        >
          Production-Ready{' '}
          <em className='font-bold italic text-zinc-700 dark:text-zinc-300'>
            Authentication
          </em>
          <br />
          System for Next.js
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38, ease: 'easeOut' }}
          className='mt-5 text-base text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed'
        >
          A complete fullstack auth system with OTP, Google OAuth, and secure sessions — ready to ship.
        </motion.p>

        <Link href='/dashboard'>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.52 }}
            className='mt-8'
          >
            <OrbButton>Get Started</OrbButton>
          </motion.div>
        </Link>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className='mt-3 text-xs text-zinc-400'
        >
          Built with Next.js 16, TypeScript, Tailwind CSS v4, MongoDB, and ScrollX UI
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className='mt-12 w-full'
        >
          <Reel
            items={reelItems}
            rows={2}
            pauseOnHover={false}
            direction='alternate'
          />
        </motion.div>
      </div>
    </div>
  );
}