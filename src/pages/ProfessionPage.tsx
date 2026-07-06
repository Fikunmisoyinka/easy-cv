import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { useCv } from '../context/CvContext'
import StepIndicator from '../components/StepIndicator'
import { professions, type Profession } from '../types/cv'

const STEPS = ['Details', 'Profession', 'Template', 'Preview']

export default function ProfessionPage() {
  const { profession, setProfession } = useCv()
  const navigate = useNavigate()

  const handleContinue = () => {
    if (profession) navigate('/create/template')
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <StepIndicator currentStep={2} steps={STEPS} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">What's your profession?</h1>
          <p className="text-neutral-400 mb-10 text-sm">
            Our AI tailors your CV language and structure based on your field.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {professions.map((p, i) => (
              <motion.button
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setProfession(p.id as Profession)}
                className={`text-left p-5 rounded-2xl border transition-all ${
                  profession === p.id
                    ? 'border-indigo-500/50 bg-indigo-500/10 glow'
                    : 'border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                <span className="text-2xl mb-3 block">{p.icon}</span>
                <h3 className="font-semibold mb-1">{p.label}</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{p.description}</p>
              </motion.button>
            ))}
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => navigate('/create')}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            >
              <ArrowLeft size={18} /> Back
            </button>
            <button
              onClick={handleContinue}
              disabled={!profession}
              className="group flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Choose Template
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
