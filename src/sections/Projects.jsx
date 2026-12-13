
import { motion } from 'motion/react'
import { GitBranch, ExternalLink, FolderGit2 } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'California House Price Prediction',
    category: 'Machine Learning · Regression',
    description:
      'An end-to-end machine learning project that predicts house prices using the California Housing dataset. Includes data preprocessing, feature engineering, model training and evaluation.',
    technologies: [
      'Python',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'Joblib',
    ],
    github: 'https://github.com/Gautam-bedi/california_house_price_prediction',
  },
  {
    number: '02',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning · Classification',
    description:
      'A customer churn prediction project using the Telco dataset. Compares multiple classification models and handles class imbalance using class weights, undersampling and SMOTE. Includes model explainability using SHAP.',
    technologies: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'XGBoost',
      'SMOTE',
      'SHAP',
    ],
    github: 'https://github.com/Gautam-bedi/customer-churn-prediction',
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My Work
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Featured <span className="text-violet-400">Projects</span>
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            A selection of practical projects where I apply
            machine learning, data analysis and Python to
            solve real-world problems.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -7 }}
              className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors hover:border-violet-500"
            >

              {/* Project Header */}
              <div className="mb-7 flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                  <FolderGit2 size={25} />
                </div>

                <span className="text-3xl font-bold text-slate-700 transition group-hover:text-violet-500/50">
                  {project.number}
                </span>

              </div>

              {/* Project Information */}
              <p className="mb-3 text-sm font-medium text-violet-400">
                {project.category}
              </p>

              <h3 className="mb-4 text-2xl font-bold transition group-hover:text-violet-300">
                {project.title}
              </h3>

              <p className="mb-7 flex-grow leading-7 text-slate-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-8 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs text-slate-300 transition hover:border-violet-500 hover:text-violet-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* GitHub Button */}
              <div className="flex items-center border-t border-slate-800 pt-5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-violet-400"
                >
                  <GitBranch size={19} />
                  View on GitHub
                  <ExternalLink size={15} />
                </a>
              </div>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  )
}
