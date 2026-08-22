import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data'
import { Menu, Close, ArrowUpRight } from './icons'

const hrefMap = {
  Home:   '#home',
  About:  '#about',
  Skills: '#services',
  Work:   '#work',
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 section-pad flex items-center justify-between pt-8 pb-6 pointer-events-none">
      <div className="pointer-events-auto relative">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
          className="w-9 h-9 flex items-center justify-center text-paper"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.3 }}>
                <Close />
              </motion.span>
            ) : (
              <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.3 }}>
                <Menu />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-14 flex flex-col gap-1 min-w-[10rem]"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href={hrefMap[link] ?? `#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="flex items-center justify-between gap-6 text-sm text-paper/85 hover:text-paper py-1 group"
                >
                  {link}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <a href="#home" className="pointer-events-auto text-center leading-[0.95] absolute left-1/2 -translate-x-1/2 w-max">
        <p className="font-display font-semibold text-sm tracking-wide">
          NIGHAT FAROOQ
        </p>
        <p className="text-xs md:text-sm text-paper/60 uppercase tracking-wider font-mono mt-1">
          MERN stack Developer | AI-Infused Software Engineer
        </p>
      </a>

      <div className="pointer-events-auto flex items-center gap-6">
        <div className="hidden md:block text-right leading-tight">
          <p className="text-sm text-paper/90">Rawalpindi, PK</p>
          <p className="text-xs text-muted">[ Open To Work ]</p>
        </div>
        <a href="#contact" className="pill pill-solid">Let&apos;s Talk</a>
      </div>
    </header>
  )
}
