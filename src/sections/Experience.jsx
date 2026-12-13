
import { motion } from 'motion/react'
import {
  BriefcaseBusiness,
  CalendarDays,
  GraduationCap,
  MapPin,
} from 'lucide-react'

const journey = [
  {
    type: 'Professional Training',
    workMode: 'On-site',
    title: 'AI/ML Industrial Trainee',
    organization: 'Antier Solutions',
    duration: '2026 – Present',
    location: 'Mohali, India',
    icon: BriefcaseBusiness,
    description:
      'Currently undergoing offline industrial training in Artificial Intelligence and Machine Learning, gaining practical exposure to industry-oriented concepts, tools and real-world applications.',
    skills: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Machine Learning',
      'EDA',
      'Feature Engineering',
      'Model Evaluation',
    ],
  },
  {
    type: 'Education',
    title: 'B.Tech – Computer Science & Engineering',
    organization: 'Maharaja Agrasen University',
    duration: '2022 – 2026',
    location: 'Baddi, Himachal Pradesh',
    icon: GraduationCap,
    description:
      'Completed Bachelor of Technology in Computer Science and Engineering, building a strong foundation in programming, computer science and software development.',
    skills: [
      'Computer Science',
      'Python',
      'Data Structures',
      'Machine Learning',
    ],
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My Background
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Experience <span className="text-violet-400">& Education</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            My academic foundation and professional training
            journey in Computer Science, Artificial Intelligence
            and Machine Learning.
          </p>
        </motion.div>

        {/* Journey Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {journey.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.article
                key={item.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -7 }}
                className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors hover:border-violet-500 md:p-8"
              >

                {/* Card Header */}
                <div className="mb-7 flex items-center justify-between gap-3">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                    <Icon size={28} />
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap items-center justify-end gap-2">

                    <span className="rounded-lg border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-400">
                      {item.type}
                    </span>

                    {item.workMode && (
                      <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
                        {item.workMode}
                      </span>
                    )}

                  </div>

                </div>

                {/* Information */}
                <h3 className="mb-3 text-xl font-bold transition group-hover:text-violet-300 md:text-2xl">
                  {item.title}
                </h3>

                <p className="mb-5 text-lg font-medium text-violet-400">
                  {item.organization}
                </p>

                {/* Duration and Location */}
                <div className="mb-6 flex flex-wrap gap-4 text-sm text-slate-400">

                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {item.duration}
                  </span>

                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {item.location}
                  </span>

                </div>

                {/* Description */}
                <p className="mb-7 leading-7 text-slate-400">
                  {item.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs text-slate-300 transition hover:border-violet-500 hover:text-violet-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </motion.article>
            )
          })}

        </div>

      </div>
    </section>
  )
}
