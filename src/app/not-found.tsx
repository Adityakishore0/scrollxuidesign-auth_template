"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-white dark:bg-neutral-950 overflow-hidden px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-neutral-100 dark:bg-neutral-900 blur-3xl opacity-60" />
        <div className="absolute top-1/3 left-1/3 w-75 h-75 rounded-full bg-neutral-200 dark:bg-neutral-800 blur-2xl opacity-30" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative select-none mb-2"
        >
          <span className="text-[180px] leading-none font-black tracking-tighter text-neutral-100 dark:text-neutral-900 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-sm">
            404
          </span>
          <span className="relative text-[180px] leading-none font-black tracking-tighter text-neutral-900 dark:text-white">
            404
          </span>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="h-px w-48 bg-neutral-300 dark:bg-neutral-700 mb-6 origin-left"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-3"
        >
          Page Not Found
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-sm text-neutral-500 dark:text-neutral-400 max-w-xs mb-8"
        >
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/">
            <Button
              variant="outline"
              className="gap-2 cursor-pointer dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:border-neutral-600 transition-all duration-200"
            >
              <Home className="h-4 w-4" />
              Go to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}