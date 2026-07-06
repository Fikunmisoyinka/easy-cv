import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, Zap, Layout, Eye, ArrowRight, CheckCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCv } from '../context/CvContext'
import { useState } from 'react'

const features = [
  { icon: Sparkles, title: 'AI-Powered Formatting', desc: 'Transform raw details into polished, business-ready CV content.' },
  { icon: Layout, title: '5 Professional Templates', desc: 'Choose from classic, modern, minimal, executive, and creative layouts.' },
  { icon: Zap, title: 'Instant Preview', desc: 'See your CV come to life in real time before you download.' },
  { icon: Eye, title: 'Export Ready', desc: 'Save as PDF or image — perfect for job applications and LinkedIn.' },
]

const steps = [
  'Fill in your CV details',
  'Select your profession',
  'Choose a template design',
  'Preview & download',
]

export default function LandingPage() {
  const { setUserEmail } = useCv()
  const [email, setEmail] = useState('')
  const [signedUp, setSignedUp] = useState(false)

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setUserEmail(email.trim())
      setSignedUp(true)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-16 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center relative z-10 max-w-5xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-6"
          >
            AI-Powered CV Builder
          </motion.p>

          <h1 className="text-7xl sm:text-8xl md:text-9xl font-black tracking-tighter leading-none mb-6">
            <motion.span
              className="block shimmer-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Easy
            </motion.span>
            <motion.span
              className="block text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              CV
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Create well-informed, precise CVs for the business sector.
            Put yourself out there with professional resumes powered by AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/create"
              className="group px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:bg-neutral-200 transition-all flex items-center justify-center gap-2"
            >
              Start Building
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-full border border-white/10 text-neutral-300 font-medium hover:border-white/30 hover:text-white transition-all"
            >
              See how it works
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="absolute bottom-10 text-neutral-600 text-xs tracking-widest uppercase"
        >
          Scroll to explore
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">AI for every part of your CV</h2>
            <p className="text-neutral-400 max-w-xl mx-auto">You stay in control. We make it professional.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-white/10 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                  <f.icon size={20} className="text-indigo-400" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">How it works</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4 text-indigo-300 font-bold">
                  {i + 1}
                </div>
                <p className="text-sm text-neutral-300">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sign up */}
      <section id="signup" className="py-24 px-6">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gradient-border rounded-2xl p-8 glow text-center"
          >
            <h2 className="text-3xl font-bold mb-3">Get started for free</h2>
            <p className="text-neutral-400 mb-8 text-sm">Sign up to save your CVs and unlock premium features.</p>

            {signedUp ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center justify-center gap-2 text-emerald-400"
              >
                <CheckCircle size={20} />
                <span>You're signed up! Start building your CV.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSignup} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-neutral-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-colors whitespace-nowrap"
                >
                  Sign up free
                </button>
              </form>
            )}

            <Link
              to="/create"
              className="inline-block mt-6 text-indigo-400 text-sm hover:text-indigo-300 transition-colors"
            >
              Or skip and start building →
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
