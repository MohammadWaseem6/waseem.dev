import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FaReact, FaNodeJs, FaGitAlt, FaCss3Alt, FaJs, FaHtml5, FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa'
import { SiTypescript, SiExpress, SiMongodb, SiPostgresql } from 'react-icons/si'
import { RiTailwindCssFill } from 'react-icons/ri'

const tech = [
  { name: 'HTML5', Icon: FaHtml5, color: '#E34F26' },
  { name: 'CSS3', Icon: FaCss3Alt, color: '#1572B6' },
  { name: 'JavaScript', Icon: FaJs, color: '#F7DF1E' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
  { name: 'React', Icon: FaReact, color: '#61DAFB' },
  { name: 'Tailwind', Icon: RiTailwindCssFill, color: '#06B6D4' },
  { name: 'Node.js', Icon: FaNodeJs, color: '#339933' },
  { name: 'Express', Icon: SiExpress, color: '#E5E7EB' },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'Git', Icon: FaGitAlt, color: '#F05032' }
]

const learning = [
  { title: 'MERN stack', note: 'MongoDB, Express, React and Node.js, put together in Smart Store Keeper.', done: true },
  { title: 'TypeScript with React', note: 'Typed components and props across CreditWise and Crypto Market Cap.', done: true },
  { title: 'Auth and REST APIs', note: 'JWT login, role-based access and CRUD APIs that the frontend can rely on.', done: true },
  { title: 'FastAPI and PostgreSQL', note: 'Built the CreditWise backend and deployed it on Render with Neon.', done: true },
  { title: 'Sigma Batch (Apna College)', note: 'Working through the full course alongside my projects, a few lectures every day.', done: false },
  { title: 'AWS', note: 'Learning cloud basics so I can deploy and run apps beyond free hosting tiers.', done: false }
]

// bento tile with a glow that follows the cursor
const Tile: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => {
  const reduce = !!useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 ${className}`}
    >
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100'
        style={{ background: 'radial-gradient(300px circle at var(--x) var(--y), rgba(52,211,153,0.16), transparent 70%)' }}
      />
      <div className='relative h-full'>{children}</div>
    </motion.div>
  )
}

const gradientText = 'bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent'

const About: React.FC<{ id: string }> = ({ id }) => {
  const reduce = !!useReducedMotion()

  return (
    <section id={id} className='relative overflow-hidden bg-[#0d1117] px-4 py-24'>
      <div aria-hidden='true' className='pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-emerald-500/10 blur-[120px]' />
      <div aria-hidden='true' className='pointer-events-none absolute -right-40 bottom-10 h-[30rem] w-[30rem] rounded-full bg-violet-500/10 blur-[120px]' />

      <div className='relative mx-auto max-w-6xl'>
        <h2 className='mb-12 text-4xl font-bold tracking-tight text-white md:text-6xl'>About me</h2>

        <div className='grid gap-4 md:grid-cols-4'>
          <Tile className='md:col-span-2 md:row-span-2 md:p-10'>
            <h3 className='mb-6 text-3xl font-bold leading-tight text-white md:text-4xl'>
              Building tools that <span className={gradientText}>people actually use.</span>
            </h3>
            <p className='mb-4 text-lg leading-relaxed text-gray-300'>
              I’m a MERN stack developer building internal tools for inventory, expiry tracking and menu nutrition
              labels, all aimed at removing manual work.
            </p>
            <p className='leading-relaxed text-gray-400'>
              Outside work I build and deploy full-stack projects, and I keep learning so each one is cleaner and
              more reliable than the last.
            </p>
          </Tile>

          <Tile className='md:col-span-2'>
            <FaMapMarkerAlt className='mb-4 text-2xl text-emerald-400' />
            <p className='text-2xl font-semibold text-white'>SABIC STC, Riyadh</p>
            <p className='text-gray-400'>Full Stack Developer since March 2025</p>
          </Tile>

          <Tile>
            <p className={`text-7xl font-bold ${gradientText}`}>5</p>
            <p className='text-gray-400'>live projects to try</p>
          </Tile>

          <Tile>
            <FaGraduationCap className='mb-4 text-3xl text-violet-400' />
            <p className='text-2xl font-semibold text-white'>MCA</p>
            <p className='text-gray-400'>NIELIT</p>
          </Tile>

          {/* moving tech strip */}
          <Tile className='md:col-span-4'>
            <div className='overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]'>
              <motion.div
                className='flex w-max'
                animate={reduce ? undefined : { x: ['0%', '-50%'] }}
                transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
              >
                {[...tech, ...tech].map(({ name, Icon, color }, i) => (
                  <span key={i} aria-hidden={i >= tech.length} className='mr-10 flex items-center gap-3 text-lg font-medium text-gray-200'>
                    <Icon className='text-3xl' style={{ color }} />
                    {name}
                  </span>
                ))}
              </motion.div>
            </div>
          </Tile>
        </div>

        <h3 className='mb-10 mt-24 text-3xl font-bold tracking-tight text-white md:text-4xl'>
          What I’ve <span className={gradientText}>learned</span>
        </h3>

        {/* timeline */}
        <ul className='relative space-y-6 before:absolute before:bottom-0 before:left-[7px] before:top-0 before:w-px before:bg-gradient-to-b before:from-emerald-400 before:to-amber-400'>
          {learning.map(({ title, note, done }) => (
            <li key={title} className='relative pl-10'>
              <span
                aria-hidden='true'
                className={`absolute left-0 top-8 h-4 w-4 rounded-full ring-4 ring-[#0d1117] ${done ? 'bg-emerald-400' : 'animate-pulse bg-amber-400 motion-reduce:animate-none'}`}
              />
              <Tile>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <h4 className='text-xl font-semibold text-white'>{title}</h4>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${done ? 'bg-emerald-400/10 text-emerald-300' : 'bg-amber-400/10 text-amber-300'}`}>
                    {done ? 'Learned' : 'In progress'}
                  </span>
                </div>
                <p className='mt-2 text-gray-400'>{note}</p>
              </Tile>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About