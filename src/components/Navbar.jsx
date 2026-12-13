import { useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { personal } from '../data/personal'

// Remove the // in front of a line after that section is built
const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  // { label: 'Education', href: '#education' },
  // { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const items = (
    <>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} onClick={close} className="block py-2 text-slate-300 transition hover:text-violet-400">
            {link.label}
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${personal.email}`} onClick={close} className="flex items-center gap-2 py-2 text-slate-300 transition hover:text-violet-400">
          <Mail size={18} aria-hidden="true" /> Email
        </a>
      </li>
    </>
  )

  return (
    <header
      onKeyDown={(e) => e.key === 'Escape' && close()}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/95 text-white backdrop-blur"
    >
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <a href="#home" onClick={close} className="truncate text-lg font-bold">
          {personal.name}
        </a>

        <ul className="hidden items-center gap-6 lg:flex">{items}</ul>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded-lg p-2 hover:bg-slate-800 lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="border-t border-slate-800 px-6 py-3 lg:hidden"
          >
            {items}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}