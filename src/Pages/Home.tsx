import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import image from '../assets/IMG_2283-Photoroom.png'

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/MohammadWaseem6',
    icon: FaGithub
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/waseem-ahmad-ba1308203/',
    icon: FaLinkedin
  },
  { label: 'X (Twitter)', href: 'https://x.com/MWaseem0110', icon: FaXTwitter },
  {
    label: 'Email',
    href: 'mailto:mohammadwaseem001100@gmail.com',
    icon: FaEnvelope
  }
]

// colours for the code window
const K = ({ children }: { children: React.ReactNode }) => (
  <span className='text-fuchsia-400'>{children}</span>
)
const S = ({ children }: { children: React.ReactNode }) => (
  <span className='text-emerald-300'>'{children}'</span>
)
const P = ({ children }: { children: React.ReactNode }) => (
  <span className='text-sky-300'>{children}</span>
)

const code: React.ReactNode[] = [
  <>
    <K>const</K> developer = {'{'}
  </>,
  <>
    {' '}
    <P>name</P>: <S>Waseem Ahmad</S>,
  </>,
  <>
    {' '}
    <P>role</P>: <S>Full Stack (MERN) Developer</S>,
  </>,
  <>
    {' '}
    <P>languages</P>: [
  </>,
  <>
    {' '}
    <S>JavaScript</S>, <S>TypeScript</S>, <S>Java</S>,
  </>,
  <>
    {' '}
    <S>HTML5</S>, <S>CSS3</S>,
  </>,
  <> ],</>,
  <>
    {' '}
    <P>frameworks</P>: [
  </>,
  <>
    {' '}
    <S>React</S>, <S>Node.js</S>, <S>Express</S>,
  </>,
  <>
    {' '}
    <S>FastAPI</S>, <S>Tailwind CSS</S>, <S>shadcn/ui</S>,
  </>,
  <>
    {' '}
    <S>Zustand</S>, <S>Chart.js</S>,
  </>,
  <> ],</>,
  <>
    {' '}
    <P>databases</P>: [
  </>,
  <>
    {' '}
    <S>MongoDB</S>, <S>PostgreSQL</S>,
  </>,
  <> ],</>,
  <>
    {' '}
    <P>tools</P>: [
  </>,
  <>
    {' '}
    <S>Git</S>, <S>GitHub</S>, <S>Docker</S>,
  </>,
  <>
    {' '}
    <S>Kubernetes</S>, <S>Vercel</S>, <S>Netlify</S>,
  </>,
  <>
    {' '}
    <S>Postman</S>, <S>VS Code</S>,
  </>,
  <> ],</>,
  <>{'}'}</>
]

const ring =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300'

const Home: React.FC<{ id: string }> = ({ id }) => {
  const reduce = !!useReducedMotion()

  return (
    <section
      id={id}
      className='flex min-h-screen items-center bg-[#0d1117] px-4 pb-16 pt-28'
      style={{
        backgroundImage:
          'radial-gradient(rgba(148,163,184,0.12) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}
    >
      <div className='mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2'>
        <div className='min-w-0'>
          <div className='mb-6 flex items-center gap-4'>
            <img
              src={image}
              alt='Portrait of Waseem'
              className='h-25 w-20 rounded-2xl border border-emerald-400/40 bg-gray-800 object-cover'
            />
            <p className='font-mono text-sm text-emerald-400'>
              ~/waseem $ whoami
            </p>
          </div>
          <h1 className='mb-5 text-4xl font-bold leading-tight text-white sm:text-6xl'>
            I’m Waseem, a full stack developer.
          </h1>
          <p className='mb-8 max-w-lg text-lg leading-relaxed text-gray-400'>
            I have an MCA and work at SABIC STC in Riyadh, where I turn manual,
            paper-based processes into web applications used on-site.
          </p>
          <div className='mb-8 flex flex-wrap gap-3'>
            <a
              href='#projects'
              className={`rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-gray-950 hover:bg-emerald-300 ${ring}`}
            >
              View my work
            </a>
            <a
              href='#contact'
              className={`rounded-lg border border-gray-700 px-6 py-3 font-semibold text-gray-200 hover:border-emerald-400 ${ring}`}
            >
              Contact me
            </a>
          </div>
          <ul className='flex gap-5'>
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel='noopener noreferrer'
                  aria-label={label}
                  className={`block text-2xl text-gray-500 hover:text-emerald-400 ${ring}`}
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* code window */}
        <div className='min-w-0 overflow-hidden rounded-xl border border-gray-700 bg-[#161b22] shadow-2xl shadow-emerald-500/10'>
          <div
            className='flex items-center gap-2 border-b border-gray-700 px-4 py-3'
            aria-hidden='true'
          >
            <span className='h-3 w-3 rounded-full bg-red-400' />
            <span className='h-3 w-3 rounded-full bg-amber-400' />
            <span className='h-3 w-3 rounded-full bg-emerald-400' />
            <span className='ml-3 font-mono text-xs text-gray-400'>
              developer.ts
            </span>
          </div>
          <pre className='overflow-x-auto p-5 font-mono text-xs leading-7 text-gray-300 sm:text-sm'>
            {code.map((line, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
              >
                <span
                  className='mr-5 inline-block w-4 select-none text-right text-gray-600'
                  aria-hidden='true'
                >
                  {i + 1}
                </span>
                {line}
              </motion.div>
            ))}
          </pre>
        </div>
      </div>
    </section>
  )
}

export default Home
