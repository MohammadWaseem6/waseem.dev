import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { FaBars, FaTimes, FaDownload } from 'react-icons/fa'

interface NavbarProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const RESUME_URL = '/WASEEM-RESUME-MERN-org.pdf'
const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'GitHub', id: 'github' }
]

// the glass material: blur + colour boost + bright top edge + soft depth
const glass =
  'border border-white/15 bg-white/[0.07] backdrop-blur-xl backdrop-saturate-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(255,255,255,0.12),0_12px_40px_rgba(0,0,0,0.35)]'
const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80'

const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = !!useReducedMotion()
  const headerRef = useRef<HTMLElement>(null)
  const lockUntil = useRef(0) // ignore scroll-spy during a click-scroll
  const setActiveRef = useRef(setActiveSection)
  setActiveRef.current = setActiveSection

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (Date.now() < lockUntil.current) return
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveRef.current(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    setActiveSection(id)
    setOpen(false)
    lockUntil.current = Date.now() + 900
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  // light reflection that follows the pointer
  const shine = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
  }

  return (
    <motion.header
      ref={headerRef}
      initial={reduce ? false : { y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className='fixed inset-x-0 top-0 z-50 px-4 pt-3'
    >
      <nav
        aria-label='Primary'
        onMouseMove={shine}
        className={`group relative mx-auto flex items-center justify-between overflow-hidden rounded-full px-3 transition-all duration-500 ${glass} ${
          isScrolled ? 'h-14 max-w-2xl' : 'h-16 max-w-4xl'
        }`}
      >
        <span
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
          style={{ background: 'radial-gradient(140px circle at var(--x, 50%) 0%, rgba(255,255,255,0.22), transparent 70%)' }}
        />
        <motion.span
          aria-hidden='true'
          style={{ scaleX: progress }}
          className='absolute inset-x-8 bottom-0 h-px origin-left bg-gradient-to-r from-emerald-300 to-cyan-300'
        />

        <a href='#home' onClick={e => go(e, 'home')} className={`relative rounded-full px-3 py-1 text-lg font-bold text-white ${ring}`}>
          Waseem<span className='text-emerald-300'>.Dev</span>
        </a>

        <ul className='relative hidden items-center md:flex'>
          {navItems.map(({ label, id }) => {
            const active = activeSection === id
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={e => go(e, id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${ring} ${
                    active ? 'text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId='glass-lens'
                      className='absolute inset-0 rounded-full bg-gradient-to-b from-white/25 to-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.7),0_4px_14px_rgba(0,0,0,0.25)]'
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 22, mass: 0.8 }}
                    />
                  )}
                  <span className='relative'>{label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <motion.a
          href={RESUME_URL}
          download
          whileTap={reduce ? undefined : { scale: 0.92 }}
          className={`relative hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white md:inline-flex ${glass} ${ring}`}
        >
          Resume <FaDownload className='text-xs' aria-hidden='true' />
        </motion.a>

        <button
          type='button'
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls='mobile-menu'
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`relative flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden ${glass} ${ring}`}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id='mobile-menu'
            initial={reduce ? false : { opacity: 0, y: -16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className={`mx-auto mt-2 max-w-4xl origin-top rounded-[2rem] p-2 md:hidden ${glass}`}
          >
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={e => go(e, id)}
                  aria-current={activeSection === id ? 'page' : undefined}
                  className={`block rounded-full px-5 py-3 font-medium text-white ${ring} ${activeSection === id ? 'bg-white/15' : ''}`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={RESUME_URL} download onClick={() => setOpen(false)} className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-emerald-300 ${ring}`}>
                Resume <FaDownload className='text-xs' aria-hidden='true' />
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar