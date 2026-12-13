
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Code2,
  Database,
  BrainCircuit,
  BarChart3,
  Wrench,
  Layers,
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Programming',
    icon: Code2,
    skills: [
      'Python',
      'Object-Oriented Programming (OOP)',
    ],
  },
  {
    title: 'Data Analysis & Visualization',
    icon: Database,
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Exploratory Data Analysis',
      'Statistical Analysis',
      'Data Visualization',
      'Correlation Analysis',
    ],
  },
  {
    title: 'Machine Learning',
    icon: BrainCircuit,
    skills: [
      'Supervised Learning',
      'Predictive Modeling',
      'Classification',
      'Linear Regression',
      'Multiple Regression',
      'Polynomial Regression',
      'Logistic Regression',
      'Random Forest',
      'Gradient Boosting',
      'XGBoost',
    ],
  },
  {
    title: 'Data Preprocessing & Engineering',
    icon: Database,
    skills: [
      'Data Cleaning',
      'Data Preparation',
      'Feature Engineering',
      'Feature Selection',
      'Missing Value Imputation',
      'SimpleImputer',
      'One-Hot Encoding',
      'Categorical Data Encoding',
      'StandardScaler',
      'Feature Scaling',
      'ColumnTransformer',
      'Outlier Detection',
      'Numerical Data Processing',
    ],
  },
  {
    title: 'Model Evaluation & Optimization',
    icon: BarChart3,
    skills: [
      'Model Evaluation',
      'Model Training',
      'RMSE',
      'R² Score',
      'ROC-AUC',
      'Residual Analysis',
      'Feature Importance',
      'Cross-Validation',
      'K-Fold Cross-Validation',
      'Stratified K-Fold',
      'RandomizedSearchCV',
      'Hyperparameter Tuning',
      'Overfitting & Underfitting',
      'Regularization',
      'Lasso Regression (L1)',
      'Ridge Regression (L2)',
      'Threshold Selection',
    ],
  },
  {
    title: 'ML Tools & Techniques',
    icon: Wrench,
    skills: [
      'Scikit-learn',
      'Scikit-learn Pipelines',
      'Imbalanced-learn',
      'SMOTE',
      'Imbalanced Data Handling',
      'Joblib',
      'Model Persistence',
    ],
  },
]

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', ...skillCategories.map((item) => item.title)]

  const filteredCategories =
    activeCategory === 'All'
      ? skillCategories
      : skillCategories.filter(
          (item) => item.title === activeCategory
        )

  return (
    <section
      id="skills"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            My Technical Expertise
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Skills &{' '}
            <span className="text-violet-400">
              Technologies
            </span>
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            My technical toolkit includes programming,
            data analysis, machine learning algorithms,
            model optimization and data science tools.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition duration-300 ${
                activeCategory === category
                  ? 'border-violet-500 bg-violet-600 text-white shadow-lg shadow-violet-500/20'
                  : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-violet-500 hover:text-violet-400'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Skills Cards */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category, index) => {
              const Icon = category.icon

              return (
                <motion.div
                  layout
                  key={category.title}
                  initial={{ opacity: 0, y: 25, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.97 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                  }}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition-colors hover:border-violet-500"
                >
                  <div className="mb-6 flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-lg font-semibold">
                      {category.title}
                    </h3>

                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.25,
                          delay: skillIndex * 0.025,
                        }}
                        whileHover={{
                          scale: 1.06,
                          y: -2,
                        }}
                        className="cursor-default rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm text-slate-300 transition-colors hover:border-violet-500 hover:bg-violet-500/10 hover:text-violet-300"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 flex items-center gap-3 text-sm text-slate-400"
        >
          <Layers size={18} className="text-violet-400" />
          Continuously learning and expanding my technical skills.
        </motion.div>

      </div>
    </section>
  )
}
