
import { Download, Mail, Rocket } from 'lucide-react'
import { motion } from 'motion/react'
import { personal } from '../data/personal'

export default function Hero() {
  const initials = personal.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)

  return (
    <section id="home" className="min-h-screen flex items-center px-6 py-20">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <p className="mt-4 text-xl text-slate-300">
            AI Engineer | Building Intelligent Solutions
          </p>
          <h1 className="mt-3 text-4xl font-bold break-words sm:text-6xl">
            {personal.name}
          </h1>

          
          <p className="mt-4 text-slate-400">
            {personal.intro}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 font-semibold transition hover:-translate-y-1 hover:bg-violet-500"
            >
              <Mail size={18} aria-hidden="true" />
              Email me
            </a>

            {personal.resume && (
              <a
                href={personal.resume}
                download
                className="flex items-center gap-2 rounded-full border border-slate-600 px-6 py-3 font-semibold transition hover:-translate-y-1 hover:border-violet-400"
              >
                <Download size={18} aria-hidden="true" />
                Download resume
              </a>
            )}
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto size-64 sm:size-80"
        >
          {/* Background Glow */}
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-blue-500 to-violet-600 opacity-50 blur-3xl" />

          {personal.photo ? (
            <img
              src={personal.photo}
              alt={`Photo of ${personal.name}`}
              className="relative size-full rounded-full border-2 border-violet-400 object-cover"
              style={{ objectPosition: 'center 20%' }}
            />
          ) : (
            <div className="relative flex size-full items-center justify-center rounded-full border-2 border-violet-400 bg-slate-900 text-6xl font-bold">
              {initials}
            </div>
          )}

          {/* Floating Rocket Icon */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute right-2 bottom-2 rounded-full bg-violet-600 p-4"
            aria-hidden="true"
          >
            <Rocket size={28} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
