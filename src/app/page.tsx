import HeroWithReel from "@/components/hero-with-reel";
import { NavbarSection } from "@/components/navbar";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <NavbarSection />
      <main className="flex flex-col min-h-screen bg-white dark:bg-neutral-950 transition-colors duration-300 relative">
        <HeroWithReel />
      </main>
      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-zinc-500 dark:text-zinc-400">

          <div className="flex items-start gap-3 text-left">
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              className='shrink-0 w-6 h-6 md:w-7 md:h-7 text-black dark:text-white'
            >
              <path
                fill='currentColor'
                d='M5.999 17a3 3 0 0 1-1.873-.658a2.98 2.98 0 0 1-1.107-2.011a2.98 2.98 0 0 1 .639-2.206l4-5c.978-1.225 2.883-1.471 4.143-.523l1.674 1.254l2.184-2.729a3 3 0 1 1 4.682 3.747l-4 5c-.977 1.226-2.882 1.471-4.143.526l-1.674-1.256l-2.184 2.729A2.98 2.98 0 0 1 5.999 17M10 8a1 1 0 0 0-.781.374l-4 5.001a1 1 0 0 0-.213.734c.03.266.161.504.369.67a.996.996 0 0 0 1.406-.155l3.395-4.244L13.4 12.8c.42.316 1.056.231 1.381-.176l4-5.001a1 1 0 0 0 .213-.734a1 1 0 0 0-.369-.67a.996.996 0 0 0-1.406.156l-3.395 4.242L10.6 8.2A1 1 0 0 0 10 8m9 13H5a1 1 0 1 1 0-2h14a1 1 0 1 1 0 2'
              />
            </svg>

            <div>
              <p className="font-medium text-zinc-800 dark:text-zinc-200">
                ScrollX UI Auth Template
              </p>
              <p className="mt-1 text-zinc-500 dark:text-zinc-400">
                Production-ready authentication system for modern apps.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition">
              Home
            </Link>
            <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-white transition">
              Dashboard
            </Link>
            <Link
              href="https://github.com/Adityakishore0/scrollxuidesign-auth_template"
              target="_blank"
              className="hover:text-zinc-900 dark:hover:text-white transition"
            >
              GitHub
            </Link>
          </div>

          <div className="text-xs text-center md:text-right">
            © {new Date().getFullYear()} ScrollX UI. All rights reserved.
          </div>

        </div>
      </footer>
    </>
  );
}