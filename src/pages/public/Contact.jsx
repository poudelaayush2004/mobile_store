import { useState, useId } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
  Globe,
  MessageCircle,
  Camera,
  Briefcase,
  Headphones,
  ArrowRight,
} from 'lucide-react'
import InputField from '../../components/auth/InputField'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['AP Store HQ', 'Kalanki', 'Kathmandu, Nepal'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+977 9801234567', 'Mon–Fri, 9AM–7PM NPT'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['support@apstore.com', 'press@apstore.com'],
  },
  {
    icon: Clock,
    title: 'Store Hours',
    lines: ['Mon–Fri: 9:00–19:00', 'Sat–Sun: 10:00–17:00'],
  },
]

const supportChannels = [
  {
    icon: Headphones,
    title: 'Live Chat',
    description: 'Get instant answers from our support team',
    time: 'Available 24/7',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    description: 'Quick support via instant messaging',
    time: '10AM - 10PM daily',
  },
  {
    icon: Mail,
    title: 'Email Support',
    description: 'Detailed help for complex issues',
    time: 'Response within 24h',
  },
]

const socialLinks = [
  { icon: Globe, label: 'Website', url: '#' },
  { icon: MessageCircle, label: 'Twitter', url: '#' },
  { icon: Camera, label: 'Instagram', url: '#' },
  { icon: Briefcase, label: 'LinkedIn', url: '#' },
]

function Contact() {
  const subjectId = useId()
  const messageId = useId()

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!form.email.trim()) next.email = 'Please enter your email'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address'
    if (!form.subject.trim()) next.subject = 'Please enter a subject'
    if (!form.message.trim()) next.message = 'Please enter a message'
    else if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading')
    // Simulate async submission
    setTimeout(() => {
      const failed = Math.random() < 0.08
      if (failed) {
        setStatus('error')
      } else {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      }
    }, 1400)
  }

  const inputClass = (hasError) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 transition-all focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:bg-neutral-50 ${
      hasError
        ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
        : 'border-neutral-200 focus:border-brand-600 focus:ring-brand-500/20'
    }`

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="bg-gradient-to-b from-neutral-50 via-white to-neutral-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 via-transparent to-brand-700/20" />
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 80%, rgba(59,130,246,0.1) 0, transparent 40%), radial-gradient(circle at 80% 20%, rgba(139,92,246,0.1) 0, transparent 40%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <motion.div 
            className="max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold text-brand-700 mb-4">
              <MessageSquare className="size-3.5" aria-hidden="true" />
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight">
              We're Here to <span className="bg-gradient-to-r from-brand-600 to-blue-600 bg-clip-text text-transparent">Help You</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 max-w-2xl leading-relaxed">
              Have questions about our products, orders, or just want to say hello? Our friendly team is ready to assist you. Reach out through any channel that works best for you.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        {/* Support Channels */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-neutral-900">Choose Your Preferred Channel</h2>
            <p className="mt-3 text-neutral-600">Quick support options available right now</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {supportChannels.map(({ icon: Icon, title, description, time }) => (
              <motion.div
                key={title}
                variants={itemVariants}
                className="group relative rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:shadow-lg hover:border-brand-300"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-50 to-blue-50 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 group-hover:scale-110 transition-transform">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <ArrowRight className="size-5 text-neutral-300 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-neutral-900">{title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{description}</p>
                  <p className="mt-3 text-xs font-medium text-brand-600">{time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          {/* Contact info cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-neutral-900">Contact Information</h2>
              <p className="mt-2 text-neutral-600">
                Reach out through any channel — we typically respond within one business day.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 mb-8">
              {contactInfo.map(({ icon: Icon, title, lines }) => (
                <motion.div
                  key={title}
                  variants={itemVariants}
                  className="rounded-xl border border-neutral-200 bg-white p-5 transition-all hover:shadow-md hover:border-brand-300"
                >
                  <div className="flex size-10 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-bold text-neutral-900 text-sm">{title}</h3>
                  <div className="mt-2 space-y-1">
                    {lines.map((line) => (
                      <p key={line} className="text-xs text-neutral-600">
                        {line}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div
              variants={itemVariants}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
            >
              <div className="relative h-64 bg-gradient-to-br from-brand-50 to-blue-50">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="flex size-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg">
                      <MapPin className="size-7" aria-hidden="true" />
                    </div>
                  </motion.div>
                  <p className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-900 shadow-md">
                    📍 Kalanki, Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="mt-8">
              <h3 className="text-sm font-bold text-neutral-900 mb-4">Connect With Us</h3>
              <div className="flex gap-3">
                {socialLinks.map(({ icon: Icon, label, url }) => (
                  <a
                    key={label}
                    href={url}
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600 transition-all hover:bg-brand-600 hover:text-white hover:shadow-md"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm sticky top-20"
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center py-12 text-center" role="status">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="flex size-16 items-center justify-center rounded-full bg-green-100 text-green-600"
                >
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </motion.div>
                <h3 className="mt-4 text-xl font-bold text-neutral-900">Message Sent Successfully!</h3>
                <p className="mt-2 text-sm text-neutral-600">
                  Thanks for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-brand-600 px-6 text-sm font-semibold text-white transition-all hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:outline-none"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-neutral-900">Send us a Message</h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    We'll respond as quickly as possible.
                  </p>
                </div>

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3"
                    role="alert"
                  >
                    <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-red-700">Something went wrong. Please try again.</span>
                  </motion.div>
                )}

                <InputField
                  label="Full Name"
                  required
                  placeholder="Ramesh Karki"
                  value={form.name}
                  onChange={update('name')}
                  error={errors.name}
                  disabled={status === 'loading'}
                />

                <InputField
                  label="Email Address"
                  type="email"
                  required
                  placeholder="ramesh@example.com"
                  value={form.email}
                  onChange={update('email')}
                  error={errors.email}
                  disabled={status === 'loading'}
                />

                <div>
                  <label htmlFor={subjectId} className="mb-2 block text-sm font-semibold text-neutral-900">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <input
                    id={subjectId}
                    type="text"
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={update('subject')}
                    disabled={status === 'loading'}
                    aria-invalid={errors.subject ? true : undefined}
                    className={inputClass(!!errors.subject)}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={messageId} className="mb-2 block text-sm font-semibold text-neutral-900">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id={messageId}
                    rows={5}
                    placeholder="Tell us more about your question or feedback..."
                    value={form.message}
                    onChange={update('message')}
                    disabled={status === 'loading'}
                    aria-invalid={errors.message ? true : undefined}
                    className={`${inputClass(!!errors.message)} resize-none leading-relaxed`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-600 to-blue-600 px-6 text-sm font-bold text-white transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:outline-none"
                >
                  {status === 'loading' ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
