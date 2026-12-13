
import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Send } from 'lucide-react'
import { personal } from '../data/personal'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const mailtoLink = `mailto:${personal.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`

    window.location.href = mailtoLink
  }

  return (
    <section
      id="contact"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get In Touch
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Let's Work <span className="text-violet-400">Together</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Have an opportunity, project idea, or just want to connect?
            Feel free to reach out. I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-4 text-2xl font-bold">
              Let's Connect
            </h3>

            <p className="mb-8 leading-7 text-slate-400">
              I'm always open to discussing AI/ML opportunities,
              collaborations, and interesting projects.
            </p>

            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="mb-8 flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-violet-500"
            >
              <div className="rounded-lg bg-violet-500/10 p-3 text-violet-400">
                <Mail size={24} />
              </div>

              <div>
                <p className="text-sm text-slate-400">Email</p>
                <p className="font-medium">{personal.email}</p>
              </div>
            </a>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4">

              <a
                href="https://github.com/Gautam-bedi"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:border-violet-500 hover:text-violet-400"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/contact-gautam-bedi/"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:border-violet-500 hover:text-violet-400"
              >
                LinkedIn ↗
              </a>

            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 md:p-8"
          >

            <div className="mb-5">
              <label className="mb-2 block text-sm text-slate-300">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm text-slate-300">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-sm text-slate-300">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm text-slate-300">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-violet-600 px-6 py-3 font-semibold transition hover:-translate-y-1 hover:bg-violet-500"
            >
              <Send size={18} />
              Send Message
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              Your default email application will open to send the message.
            </p>

          </motion.form>

        </div>
      </div>
    </section>
  )
}
