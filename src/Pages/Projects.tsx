import React from 'react'
import { FaBoxes, FaCreditCard, FaBitcoin, FaCar, FaBuilding, FaCheck, FaExternalLinkAlt } from 'react-icons/fa'

interface Project {
  title: string
  type: string
  summary: string
  features: string[]
  technologies: string[]
  link: string
  image?: string // screenshot path, e.g. '/shots/leaseflow.png' (put the file in public/)
  icon: React.ComponentType<{ className?: string }>
  color: string
}

const projects: Project[] = [
  {
    title: 'Smart Store Keeper',
    type: 'Full-stack inventory system',
    summary: 'Keeps track of stock and shows what is close to expiring.',
    features: ['Real-time expiry tracking', 'AI-powered item extraction', 'Analytics dashboard', 'Role-based sign in'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Recharts', 'JWT'],
    link: 'https://smart-storekeeper.vercel.app',
    icon: FaBoxes,
    color: '#fbbf24'
  },
  {
    title: 'LeaseFlow',
    type: 'Property management platform',
    summary: 'Brings properties, tenants, leases and rent into one place.',
    features: ['Property and tenant management', 'Lease and rent payment tracking', 'Analytics dashboard', 'Secure login and landing page'],
    technologies: ['React', 'TypeScript', 'shadcn/ui', 'Tailwind CSS', 'Recharts', 'Framer Motion'],
    link: 'https://leaseflow-pt4f-six.vercel.app/',
    icon: FaBuilding,
    color: '#a3e635'
  },
  {
    title: 'CreditWise',
    type: 'Gamified finance app',
    summary: 'Makes managing credit cards feel like progress in a game.',
    features: ['Add and manage cards', 'Payment tracking and payoff simulator', 'XP, badges and leaderboard', 'Charts and JWT sign in'],
    technologies: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'Recharts', 'JWT'],
    link: 'https://dev-waseem-credit-wise.vercel.app',
    icon: FaCreditCard,
    color: '#c084fc'
  },
  {
    title: 'Crypto Market Cap',
    type: 'Market tracker',
    summary: 'Follows cryptocurrency prices and your portfolio.',
    features: ['Real-time data visualisation', 'Portfolio management', 'Live API data'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://devwacryptocap.vercel.app/',
    icon: FaBitcoin,
    color: '#facc15'
  },
  {
    title: 'Car Rental Platform',
    type: 'Full-stack booking app',
    summary: 'Lets customers find a car, book it and pay.',
    features: ['Search and filtering', 'Booking flow', 'Payment processing'],
    technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    link: 'https://mycarrent-seven.vercel.app/',
    icon: FaCar,
    color: '#f87171'
  }
]

const Projects: React.FC<{ id: string }> = ({ id }) => (
  <section id={id} className='bg-gray-950 px-4 py-24'>
    <div className='mx-auto max-w-6xl'>
      <h2 className='mb-4 text-5xl font-bold tracking-tight text-white md:text-7xl'>Selected work</h2>
      <p className='mb-16 max-w-md text-lg text-gray-400'>
        {projects.length} live web apps. Open any of them and try it.
      </p>

      {projects.map((p, i) => {
        const Icon = p.icon
        return (
          <article
            key={p.title}
            className='mb-8 grid overflow-hidden rounded-[2rem] border border-white/10 bg-gray-900 shadow-2xl shadow-black/60 md:sticky md:min-h-[28rem] md:grid-cols-2'
            style={{ top: `${88 + i * 18}px` }}
          >
            <div className='flex flex-col p-8 md:p-12'>
              <p className='mb-3 text-sm font-medium' style={{ color: p.color }}>{p.type}</p>
              <h3 className='mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl'>{p.title}</h3>
              <p className='mb-6 text-gray-400'>{p.summary}</p>
              <ul className='mb-6 space-y-2'>
                {p.features.map(f => (
                  <li key={f} className='flex items-center gap-3 text-sm text-gray-200'>
                    <span style={{ color: p.color }}><FaCheck className='text-xs' /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <p className='mb-8 text-xs leading-6 text-gray-500'>{p.technologies.join(', ')}</p>
              <a
                href={p.link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Open ${p.title} live site (new tab)`}
                className='mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-950 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400 motion-reduce:transition-none'
              >
                Open live site
                <FaExternalLinkAlt className='text-xs' />
              </a>
            </div>

            <div
              className='order-first flex min-h-[14rem] items-center justify-center md:order-none'
              style={{ background: `linear-gradient(145deg, ${p.color}40, ${p.color}08)` }}
            >
              {p.image ? (
                <img src={p.image} alt={`${p.title} screenshot`} className='h-full w-full object-cover object-top' />
              ) : (
                <span style={{ color: p.color }}><Icon className='text-9xl' /></span>
              )}
            </div>
          </article>
        )
      })}
    </div>
  </section>
)

export default Projects