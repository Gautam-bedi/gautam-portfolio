
import { motion } from 'motion/react'
import { personal } from '../data/personal'
import {
  BrainCircuit,
  Network,
  MessageSquareText,
  Code2,
} from 'lucide-react'

const highlights = [
  {
    icon: BrainCircuit,
    title: 'Machine Learning & Deep Learning',
    description:
      'Exploring ML algorithms, Deep Learning concepts and Neural Networks.',
  },
  {
    icon: Network,
    title: 'Neural Networks',
    description:
      'Understanding neural network architectures and deep learning fundamentals.',
  },
  {
    icon: MessageSquareText,
    title: 'NLP & Generative AI',
    description:
      'Exploring Natural Language Processing, LLMs and Generative AI applications.',
  },
  {
    icon: Code2,
    title: 'Python & Data Science',
    description:
      'Working with Python, NumPy, Pandas, Data Analysis and ML projects.',
  },
]

export default function About() {
  return (
    <section id="about" className="bg-slate-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="text-violet-400">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="mb-5 text-2xl font-semibold">
              Hello, I'm {personal.name}!
            </h3>

            <p className="mb-5 leading-8 text-slate-300">
              {personal.intro}
            </p>

            {personal.about.map((paragraph, index) => (
              <p
                key={index}
                className="mb-4 leading-8 text-slate-400"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center rounded-lg bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500"
              >
                Let's Connect
              </a>
            </div>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-violet-500"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <Icon size={25} />
                  </div>

                  <h4 className="mb-2 font-semibold">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

