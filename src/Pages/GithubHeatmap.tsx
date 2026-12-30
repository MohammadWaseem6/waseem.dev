
import React from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import {
  GitHubCalendar,
  type Activity
} from 'react-github-calendar'
import type { BlockElement } from 'react-activity-calendar'
import 'react-github-calendar/tooltips.css'

const EASE = [0.22, 1, 0.36, 1] as const

const group: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

const rise: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: 'blur(6px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE }
  }
}

const line: Variants = {
  hidden: {
    scaleX: 0,
    opacity: 0
  },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: EASE }
  }
}

const card: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.97
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE }
  }
}

const GithubHeatmap: React.FC = () => {
  const reduce = !!useReducedMotion()
  const initial = reduce ? false : 'hidden'

  return (
    <section
      id="github"
      className="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 px-4 py-20 md:py-28"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="container relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          variants={group}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-14 text-center"
        >
          <motion.h2
            variants={rise}
            className="mb-4 text-3xl font-bold text-white md:text-4xl"
          >
            Days I <span className="text-cyan-400">Code</span>
          </motion.h2>

          <motion.div
            variants={line}
            aria-hidden="true"
            className="mx-auto h-1 w-20 origin-center rounded-full bg-gradient-to-r from-cyan-400 to-sky-500"
          />
        </motion.div>

        {/* GitHub Heatmap Card */}
        <motion.div
          variants={card}
          initial={initial}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
            margin: '0px 0px -60px 0px'
          }}
          className="cursor-pointer rounded-3xl border border-cyan-500/20 bg-gray-800/50 p-6 shadow-lg backdrop-blur-md transition-shadow duration-300 hover:shadow-cyan-500/20 md:p-8"
        >
          <div className="flex justify-center overflow-x-auto py-6">
            <GitHubCalendar
              username="MohammadWaseem6"
              blockSize={13}
              blockMargin={4}
              fontSize={14}
              colorScheme="dark"
              theme={{
                dark: [
                  '#161b22',
                  '#0e4429',
                  '#006d32',
                  '#26a641',
                  '#39d353'
                ]
              }}
              tooltips={{
                activity: {
                  text: (activity: Activity) =>
                    `${activity.count} ${
                      activity.count === 1
                        ? 'contribution'
                        : 'contributions'
                    } on ${activity.date}`
                }
              }}
              renderBlock={(
                block: BlockElement,
                activity: Activity
              ) =>
                React.cloneElement(
                  block,
                  {},
                  <title>
                    {`${activity.count} ${
                      activity.count === 1
                        ? 'contribution'
                        : 'contributions'
                    } on ${activity.date}`}
                  </title>
                )
              }
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default GithubHeatmap
