import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'
import { useCv } from '../context/CvContext'
import StepIndicator from '../components/StepIndicator'
import { templates, type TemplateId } from '../types/cv'

const STEPS = ['Details', 'Profession', 'Template', 'Preview']

const templatePreviews: Record<TemplateId, { bg: string; accent: string; layout: string }> = {
  classic: { bg: 'bg-white', accent: 'border-t-4 border-gray-800', layout: 'Single column, header bar' },
  modern: { bg: 'bg-white', accent: 'border-l-8 border-indigo-600', layout: 'Sidebar + content' },
  minimal: { bg: 'bg-white', accent: 'border-b border-gray-200', layout: 'Ultra clean whitespace' },
  executive: { bg: 'bg-gray-900', accent: 'border-b-4 border-amber-500', layout: 'Dark header, gold accents' },
  creative: { bg: 'bg-gradient-to-br from-violet-100 to-indigo-100', accent: 'rounded-2xl shadow', layout: 'Cards with gradient' },
}

export default function TemplatePage() {
  const { templateId, setTemplateId } = useCv()
  const navigate = useNavigate()

  const handleContinue = () => {
    if (templateId) navigate('/create/preview')
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <StepIndicator currentStep={3} steps={STEPS} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Choose your CV layout</h1>
          <p className="text-neutral-400 mb-10 text-sm">Pick a design that matches your professional style.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {templates.map((t, i) => {
              const preview = templatePreviews[t.id]
              const selected = templateId === t.id
              return (
                <motion.button
                  key={t.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setTemplateId(t.id)}
                  className={`text-left rounded-2xl overflow-hidden border transition-all ${
                    selected ? 'border-indigo-500/50 ring-2 ring-indigo-500/20 glow' : 'border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className={`h-48 ${preview.bg} ${preview.accent} p-4 relative`}>
                    <div className="space-y-2">
                      <div className={`h-3 w-2/3 rounded ${t.id === 'executive' ? 'bg-white/80' : 'bg-gray-800'}`} />
                      <div className={`h-2 w-1/2 rounded ${t.id === 'executive' ? 'bg-white/40' : 'bg-gray-300'}`} />
                      <div className="mt-4 space-y-1.5">
                        <div className={`h-1.5 w-full rounded ${t.id === 'executive' ? 'bg-white/30' : 'bg-gray-200'}`} />
                        <div className={`h-1.5 w-4/5 rounded ${t.id === 'executive' ? 'bg-white/20' : 'bg-gray-200'}`} />
                        <div className={`h-1.5 w-3/5 rounded ${t.id === 'executive' ? 'bg-white/20' : 'bg-gray-200'}`} />
                      </div>
                    </div>
                    {selected && (
                      <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 bg-neutral-950">
                    <h3 className="font-semibold text-sm">{t.name}</h3>
                    <p className="text-neutral-500 text-xs mt-1">{t.description}</p>
                  </div>
                </motion.button>
              )
            })}
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => navigate('/create/profession')}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:border-white/20 transition-all"
            >
              <ArrowLeft size={18} /> Back
            </button>
            <button
              onClick={handleContinue}
              disabled={!templateId}
              className="group flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-neutral-200 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Generate CV with AI
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
